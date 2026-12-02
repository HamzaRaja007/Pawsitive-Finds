import { SlidersHorizontal, Sparkles, ShoppingBag, Eye, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { type CategoryId, type Product } from '../data/catalog';

interface ProductSectionProps {
  products: Product[];
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Finds' },
  { id: 'treats', label: 'Natural Treats' },
  { id: 'toys', label: 'Eco Toys' },
  { id: 'personalised', label: 'Personalised' },
  { id: 'accessories', label: 'Coats & Gifts' },
];

export function ProductSection({
  products,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onQuickAdd,
  onOpenProduct,
}: ProductSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.shortDesc.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section id="shop" className="py-16 sm:py-20 bg-[#F3EBDE]/55 border-y border-[#E6DBC6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B86B43] mb-2">
              Handpicked For Your Pack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24]">
              Featured Essentials &amp; Gifts
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6E6552] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter products..."
                className="pl-9 pr-8 py-2 rounded-full bg-white border border-[#E6DBC6] text-sm text-[#222B24] placeholder:text-[#6E6552]/70 focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40 w-48 sm:w-56"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6552] hover:text-[#222B24]"
                  aria-label="Clear filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2 bg-white border border-[#E6DBC6] rounded-full px-3.5 py-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#6E6552]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="text-sm bg-transparent text-[#222B24] font-medium focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onCategoryChange(tab.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#222B24] text-[#FAF7F2] shadow-sm'
                    : 'bg-white text-[#353025] border border-[#E6DBC6] hover:border-[#B86B43]/50 hover:text-[#B86B43]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-medium text-[#6E6552]">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E6DBC6] p-12 text-center">
            <p className="font-display text-xl text-[#222B24] mb-2">No matching finds</p>
            <p className="text-sm text-[#6E6552] mb-5">
              Try clearing your search or switching back to All Finds.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onSearchChange('');
              }}
              className="px-5 py-2.5 rounded-full bg-[#222B24] text-white text-sm font-medium hover:bg-[#313E34] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-[#E6DBC6] overflow-hidden hover:shadow-xl hover:shadow-[#353025]/8 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-square bg-[#FAF7F2] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#222B24] text-[#FAF7F2] text-[11px] font-semibold">
                      {product.badge}
                    </span>
                  )}
                  {product.personalizable && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF7F2]/95 text-[#B86B43] text-[11px] font-semibold shadow-xs">
                      <Sparkles className="w-3 h-3" />
                      Customisable
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="absolute inset-x-3 bottom-3 py-2 rounded-xl bg-white/95 backdrop-blur-xs text-[#222B24] text-xs font-semibold flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-md cursor-pointer hover:bg-[#222B24] hover:text-white"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Quick View &amp; Options
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6552] mb-1">
                      {product.categoryLabel}
                    </p>
                    <h3
                      onClick={() => onOpenProduct(product)}
                      className="font-display text-base font-semibold text-[#222B24] leading-snug mb-1.5 cursor-pointer hover:text-[#B86B43] transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#6E6552] line-clamp-2 leading-relaxed mb-4">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F3EBDE] flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#222B24]">
                          £{product.price.toFixed(2)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-[#6E6552] line-through">
                            £{product.compareAtPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {product.stock <= 0 || !product.inStock ? (
                        <span className="text-[11px] font-semibold text-red-700">Out of stock</span>
                      ) : product.stock <= 5 ? (
                        <span className="text-[11px] font-semibold text-[#B86B43]">
                          Only {product.stock} left
                        </span>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      disabled={product.stock <= 0 || !product.inStock}
                      onClick={() =>
                        product.personalizable ? onOpenProduct(product) : onQuickAdd(product)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F3EBDE] hover:bg-[#222B24] text-[#222B24] hover:text-white disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      {product.stock <= 0 || !product.inStock
                        ? 'Sold Out'
                        : product.personalizable
                          ? 'Options'
                          : 'Add'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
