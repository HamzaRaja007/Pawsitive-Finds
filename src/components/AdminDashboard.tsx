import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Edit3,
  Eye,
  EyeOff,
  ImagePlus,
  Lock,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import type { CategoryId, Product } from '../data/catalog';
import type { Order } from '../types/cart';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onBackToShop: () => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const PRESET_IMAGES = [
  { label: 'Natural Treats', url: './images/cat-treats.jpg' },
  { label: 'Eco Toys', url: './images/cat-toys.jpg' },
  { label: 'Personalised', url: './images/cat-personalised.jpg' },
  { label: 'Coats & Gifts', url: './images/cat-accessories.jpg' },
  { label: 'Eco Mission', url: './images/mission-eco.jpg' },
];

const CATEGORY_LABELS: Record<Exclude<CategoryId, 'all'>, string> = {
  treats: 'Natural Treats',
  toys: 'Eco Toys',
  personalised: 'Personalised',
  accessories: 'Coats & Gifts',
};

function createEmptyProduct(): Product {
  return {
    id: `prod-${Date.now()}`,
    name: '',
    category: 'treats',
    categoryLabel: 'Natural Treats',
    price: 9.99,
    badge: '',
    image: './images/cat-treats.jpg',
    shortDesc: '',
    fullDesc: '',
    variants: ['Standard'],
    personalizable: false,
    personalisationFee: 8.5,
    ecoNote: 'Packed in 100% recyclable & compostable mailers.',
    inStock: true,
    stock: 15,
  };
}

const ADMIN_SESSION_KEY = 'pawsitive_finds_admin_auth_v1';
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'pawsitive2026';

export function AdminDashboard({
  products,
  orders,
  onBackToShop,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetCatalog,
  onUpdateOrderStatus,
}: AdminDashboardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<'inventory' | 'orders'>('inventory');
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      setPasswordInput('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // Ignore storage errors
      }
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  const handleLock = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="max-w-md mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="bg-white rounded-3xl border border-[#E6DBC6] p-7 sm:p-9 shadow-sm">
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6552] hover:text-[#222B24] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </button>

          <div className="w-12 h-12 rounded-2xl bg-[#222B24] text-[#E6DBC6] flex items-center justify-center mb-4">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#222B24] mb-1.5">
            Admin Access
          </h1>
          <p className="text-sm text-[#6E6552] mb-6">
            Enter your store admin password to manage products, pricing, inventory, and orders.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter admin password"
                  className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm text-[#222B24] focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6552] hover:text-[#222B24] p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authError && (
                <p className="text-xs font-medium text-red-700 mt-2">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#222B24] hover:bg-[#B86B43] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Unlock Admin Dashboard
            </button>
          </form>
        </div>
      </section>
    );
  }

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter((p) => p.stock <= 0 || !p.inStock).length;
  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(search.toLowerCase());
    const matchesStock =
      stockFilter === 'all' ||
      (stockFilter === 'low' && p.stock > 0 && p.stock <= 5) ||
      (stockFilter === 'out' && (p.stock <= 0 || !p.inStock));
    return matchesSearch && matchesStock;
  });

  const openNewModal = () => {
    setIsNewProduct(true);
    setEditingProduct(createEmptyProduct());
  };

  const openEditModal = (product: Product) => {
    setIsNewProduct(false);
    setEditingProduct({ ...product });
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;

    const normalized: Product = {
      ...editingProduct,
      categoryLabel: CATEGORY_LABELS[editingProduct.category],
      inStock: editingProduct.stock > 0 && editingProduct.inStock,
      badge: editingProduct.badge?.trim() || undefined,
      fullDesc: editingProduct.fullDesc.trim() || editingProduct.shortDesc,
    };

    if (isNewProduct) {
      onAddProduct(normalized);
    } else {
      onUpdateProduct(normalized);
    }
    setEditingProduct(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProduct({ ...editingProduct, image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6552] hover:text-[#222B24] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Storefront
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24]">
            Admin &amp; Inventory Dashboard
          </h1>
          <p className="text-sm text-[#6E6552] mt-1">
            Add products, update prices, swap images, manage stock levels &amp; view customer orders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E6DBC6] hover:border-[#222B24] text-xs font-semibold text-[#353025] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Lock Admin
          </button>
          <button
            type="button"
            onClick={onResetCatalog}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E6DBC6] hover:border-[#222B24] text-xs font-semibold text-[#353025] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Catalog
          </button>
          <button
            type="button"
            onClick={openNewModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B86B43] hover:bg-[#9A5532] text-white text-sm font-semibold shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-[#E6DBC6] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6552]">
            Total Products
          </p>
          <p className="font-display text-3xl font-semibold text-[#222B24] mt-1">
            {products.length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E6DBC6] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6552]">
            Units in Stock
          </p>
          <p className="font-display text-3xl font-semibold text-[#222B24] mt-1">{totalUnits}</p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E6DBC6] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B86B43]">
            Low / Out of Stock
          </p>
          <p className="font-display text-3xl font-semibold text-[#222B24] mt-1">
            {lowStockCount + outOfStockCount}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E6DBC6] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6552]">
            Orders Placed
          </p>
          <p className="font-display text-3xl font-semibold text-[#222B24] mt-1">{orders.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setTab('inventory')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
            tab === 'inventory'
              ? 'bg-[#222B24] text-white'
              : 'bg-white border border-[#E6DBC6] text-[#353025]'
          }`}
        >
          <Package className="w-4 h-4" />
          Inventory ({products.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-colors ${
            tab === 'orders'
              ? 'bg-[#222B24] text-white'
              : 'bg-white border border-[#E6DBC6] text-[#353025]'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          Orders ({orders.length})
        </button>
      </div>

      {tab === 'inventory' ? (
        <div className="bg-white rounded-3xl border border-[#E6DBC6] overflow-hidden">
          {/* Toolbar */}
          <div className="p-4 sm:p-5 border-b border-[#E6DBC6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF7F2]">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#6E6552] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search inventory by name or category..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
              />
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'low', 'out'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStockFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                    stockFilter === f
                      ? 'bg-[#222B24] text-white'
                      : 'bg-white border border-[#E6DBC6] text-[#6E6552]'
                  }`}
                >
                  {f === 'all' ? 'All' : f === 'low' ? 'Low Stock (≤5)' : 'Out of Stock'}
                </button>
              ))}
            </div>
          </div>

          {/* Product Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6DBC6] text-[11px] uppercase tracking-wider text-[#6E6552] bg-[#FAF7F2]/60">
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price (£)</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EBDE] text-sm">
                {filteredProducts.map((product) => {
                  const isOut = product.stock <= 0 || !product.inStock;
                  const isLow = !isOut && product.stock <= 5;
                  return (
                    <tr key={product.id} className="hover:bg-[#FAF7F2]/60">
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 rounded-xl object-cover bg-[#F3EBDE] shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-[#222B24] line-clamp-1">
                              {product.name}
                            </p>
                            <p className="text-xs text-[#6E6552] line-clamp-1">
                              {product.shortDesc}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-[#6E6552]">
                        {product.categoryLabel}
                      </td>
                      <td className="py-3.5 px-4">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          aria-label={`Price for ${product.name}`}
                          value={product.price}
                          onChange={(e) =>
                            onUpdateProduct({
                              ...product,
                              price: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-24 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E6DBC6] text-sm font-semibold text-[#222B24]"
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        <input
                          type="number"
                          min="0"
                          aria-label={`Stock for ${product.name}`}
                          value={product.stock}
                          onChange={(e) => {
                            const nextStock = Math.max(0, Number(e.target.value) || 0);
                            onUpdateProduct({
                              ...product,
                              stock: nextStock,
                              inStock: nextStock > 0,
                            });
                          }}
                          className="w-20 px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] border border-[#E6DBC6] text-sm font-semibold text-[#222B24]"
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        {isOut ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold">
                            Out of Stock
                          </span>
                        ) : isLow ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                            <AlertTriangle className="w-3 h-3" />
                            Low Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                            In Stock
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(product)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F3EBDE] hover:bg-[#222B24] text-[#222B24] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="p-2 rounded-full text-[#6E6552] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E6DBC6] p-12 text-center">
              <ShoppingCart className="w-10 h-10 text-[#6E6552] mx-auto mb-3" />
              <p className="font-display text-xl font-semibold text-[#222B24] mb-1">
                No orders placed yet
              </p>
              <p className="text-sm text-[#6E6552]">
                Orders submitted through the Checkout page will appear here with customer delivery
                details.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#E6DBC6] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-lg font-semibold text-[#222B24]">
                      {order.id}
                    </span>
                    <span className="text-xs text-[#6E6552]">{order.createdAt}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3EBDE] text-xs font-semibold text-[#222B24]">
                      {order.fulfillment === 'collect' ? 'Click & Collect' : 'Royal Mail 48h'}
                    </span>
                  </div>
                  <p className="text-sm text-[#353025]">
                    <strong>{order.address.fullName}</strong> · {order.address.addressLine1},{' '}
                    {order.address.city} {order.address.postcode}
                  </p>
                  <p className="text-xs text-[#6E6552]">
                    {order.items
                      .map(
                        (i) =>
                          `${i.quantity}× ${i.product.name}${i.customName ? ` ("${i.customName}")` : ''}`,
                      )
                      .join(', ')}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-[#222B24]">
                    £{order.total.toFixed(2)}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      onUpdateOrderStatus(order.id, e.target.value as Order['status'])
                    }
                    className="px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[#E6DBC6] text-xs font-semibold text-[#222B24]"
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Packed">Packed</option>
                    <option value="Dispatched">Dispatched</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setEditingProduct(null)}
          />
          <form
            role="dialog"
            aria-modal="true"
            aria-label={isNewProduct ? 'Add New Product' : 'Edit Product'}
            onSubmit={handleSaveModal}
            className="relative bg-[#FAF7F2] rounded-3xl border border-[#E6DBC6] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#222B24]">
                {isNewProduct ? 'Add New Product' : 'Edit Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-full hover:bg-[#F3EBDE] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  placeholder="e.g. Organic Peanut Butter Dog Biscuits"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Category
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value as Exclude<CategoryId, 'all'>,
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                >
                  <option value="treats">Natural Treats</option>
                  <option value="toys">Eco Toys</option>
                  <option value="personalised">Personalised</option>
                  <option value="accessories">Coats &amp; Gifts</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Badge (Optional)
                </label>
                <input
                  type="text"
                  value={editingProduct.badge ?? ''}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, badge: e.target.value })
                  }
                  placeholder="e.g. Bestseller, New In, Eco Pick"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Price (£) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  value={editingProduct.stock}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      stock: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              {/* Image URL + Upload + Presets */}
              <div className="sm:col-span-2 space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025]">
                  Product Image (URL, Upload, or Preset)
                </label>
                <div className="flex items-center gap-3">
                  <img
                    src={editingProduct.image}
                    alt="Preview"
                    className="w-16 h-16 rounded-xl object-cover bg-[#F3EBDE] border border-[#E6DBC6] shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, image: e.target.value })
                      }
                      placeholder="/images/cat-treats.jpg or https://..."
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E6DBC6] text-xs"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#222B24] text-white text-[11px] font-medium cursor-pointer">
                        <ImagePlus className="w-3 h-3" />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      {PRESET_IMAGES.map((preset) => (
                        <button
                          key={preset.url}
                          type="button"
                          onClick={() =>
                            setEditingProduct({ ...editingProduct, image: preset.url })
                          }
                          className="px-2.5 py-1 rounded-full bg-white border border-[#E6DBC6] hover:border-[#B86B43] text-[11px] text-[#353025] cursor-pointer"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={editingProduct.shortDesc}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, shortDesc: e.target.value })
                  }
                  placeholder="One-line summary shown on product card"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                  Variants (comma-separated)
                </label>
                <input
                  type="text"
                  value={(editingProduct.variants ?? ['Standard']).join(', ')}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      variants: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Small, Medium, Large"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E6DBC6] text-sm"
                />
              </div>

              <div className="sm:col-span-2 flex items-center gap-2.5 pt-1">
                <input
                  id="customisable-toggle"
                  type="checkbox"
                  checked={Boolean(editingProduct.personalizable)}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, personalizable: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#B86B43]"
                />
                <label htmlFor="customisable-toggle" className="text-sm font-medium text-[#222B24]">
                  Allow custom dog-name embroidery (+£8.50)
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6DBC6] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 rounded-full bg-white border border-[#E6DBC6] text-sm font-semibold text-[#353025] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#222B24] hover:bg-[#B86B43] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isNewProduct ? 'Create Product' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
