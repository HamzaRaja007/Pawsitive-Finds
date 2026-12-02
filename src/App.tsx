import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { CategoryShowcase } from './components/CategoryShowcase';
import { CheckoutPage } from './components/CheckoutPage';
import { FavershamContactSection } from './components/FavershamContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MissionSection } from './components/MissionSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ProductSection } from './components/ProductSection';
import { ReviewsSection } from './components/ReviewsSection';
import { PRODUCTS, type CategoryId, type Product } from './data/catalog';
import type { CartItem, Order } from './types/cart';

const PRODUCTS_STORAGE_KEY = 'pawsitive_finds_products_v1';
const ORDERS_STORAGE_KEY = 'pawsitive_finds_orders_v1';

export function App() {
  const [view, setView] = useState<'storefront' | 'checkout' | 'admin'>('storefront');
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Product[];
    } catch {
      // Ignore storage errors and fall back to default catalog
    }
    return PRODUCTS;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Order[];
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore quota errors
    }
  }, [orders]);

  const scrollToShop = () => {
    if (view !== 'storefront') {
      setView('storefront');
      setTimeout(() => {
        document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateView = (nextView: 'storefront' | 'checkout' | 'admin', sectionId?: string) => {
    setView(nextView);
    if (nextView === 'storefront' && sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    scrollToShop();
  };

  const handleAddToCart = (
    product: Product,
    variant: string,
    quantity: number,
    customName?: string,
  ) => {
    if (product.stock <= 0 || !product.inStock) return;
    const cleanName = customName?.trim() || undefined;
    const fee = cleanName && product.personalizable ? (product.personalisationFee ?? 8.5) : 0;
    const unitPrice = product.price + fee;
    const key = `${product.id}__${variant}__${cleanName ?? ''}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...prev, { key, product, variant, quantity, customName: cleanName, unitPrice }];
    });

    setCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants?.[0] ?? 'Standard';
    handleAddToCart(product, defaultVariant, 1);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = order.items
          .filter((item) => item.product.id === prod.id)
          .reduce((sum, item) => sum + item.quantity, 0);
        if (orderedQty === 0) return prod;
        const nextStock = Math.max(0, prod.stock - orderedQty);
        return { ...prod, stock: nextStock, inStock: nextStock > 0 };
      }),
    );
    setCartItems([]);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleResetCatalog = () => {
    setProducts(PRODUCTS);
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onJumpToShop={scrollToShop}
        currentView={view}
        onNavigateView={handleNavigateView}
      />

      <main className="flex-1">
        {view === 'checkout' ? (
          <CheckoutPage
            items={cartItems}
            onBackToShop={() => handleNavigateView('storefront')}
            onPlaceOrder={handlePlaceOrder}
          />
        ) : view === 'admin' ? (
          <AdminDashboard
            products={products}
            orders={orders}
            onBackToShop={() => handleNavigateView('storefront')}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onResetCatalog={handleResetCatalog}
            onUpdateOrderStatus={handleUpdateOrderStatus}
          />
        ) : (
          <>
            <Hero
              onBrowseAll={() => handleSelectCategory('all')}
              onBrowsePersonalised={() => handleSelectCategory('personalised')}
            />

            <CategoryShowcase onSelectCategory={handleSelectCategory} />

            <ProductSection
              products={products}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onQuickAdd={handleQuickAdd}
              onOpenProduct={setSelectedProduct}
            />

            <MissionSection />

            <ReviewsSection />

            <FavershamContactSection />
          </>
        )}
      </main>

      <Footer />

      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          handleNavigateView('checkout');
        }}
      />
    </div>
  );
}

export default App;
