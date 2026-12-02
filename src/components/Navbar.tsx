import { useState } from 'react';
import { LayoutGrid, Leaf, Menu, Phone, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onJumpToShop: () => void;
  currentView: 'storefront' | 'checkout' | 'admin';
  onNavigateView: (view: 'storefront' | 'checkout' | 'admin', sectionId?: string) => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onJumpToShop,
  currentView,
  onNavigateView,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  const navLinks = [
    { label: 'Shop All', href: '#shop' },
    { label: 'Collections', href: '#collections' },
    { label: 'Our Mission', href: '#mission' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Faversham Collect', href: '#contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJumpToShop();
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {bannerVisible && (
        <div className="bg-[#222B24] text-[#FAF7F2] text-xs sm:text-[13px] py-2 px-4 relative">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center pr-6">
            <Sparkles className="w-3.5 h-3.5 text-[#E6DBC6] shrink-0 hidden sm:inline" />
            <span>
              <strong className="font-semibold text-[#E6DBC6]">Free UK 48h Tracked Shipping</strong> over £35 ·{' '}
              <span className="hidden md:inline">7-Day Click &amp; Collect in Faversham · </span>
              100% Plastic-Free Eco Packaging
            </span>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E6DBC6]/80 hover:text-white p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#E6DBC6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Left: Mobile menu + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#222B24] hover:bg-[#F3EBDE]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('storefront')}
              className="flex items-center gap-2.5 group text-left cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#222B24] text-[#FAF7F2] flex items-center justify-center shadow-sm group-hover:bg-[#B86B43] transition-colors">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#222B24] block">
                  Pawsitive Finds
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#6E6552] hidden sm:block">
                  Natural · Eco · Faversham
                </span>
              </div>
            </button>
          </div>

          {/* Center: Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#353025]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (currentView !== 'storefront') {
                    e.preventDefault();
                    onNavigateView('storefront', link.href.slice(1));
                  }
                }}
                className="hover:text-[#B86B43] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Phone, Admin, Search, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={STORE_INFO.phoneHref}
              className="hidden xl:flex items-center gap-1.5 text-xs font-medium text-[#6E6552] hover:text-[#222B24] px-2.5 py-1.5 rounded-full bg-[#F3EBDE]/70"
            >
              <Phone className="w-3.5 h-3.5" />
              {STORE_INFO.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => onNavigateView(currentView === 'admin' ? 'storefront' : 'admin')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                currentView === 'admin'
                  ? 'bg-[#B86B43] text-white border-[#B86B43]'
                  : 'bg-white text-[#222B24] border-[#E6DBC6] hover:border-[#B86B43]'
              }`}
              aria-label="Open admin dashboard"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2 rounded-full text-[#222B24] hover:bg-[#F3EBDE] transition-colors"
              aria-label="Toggle product search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 bg-[#222B24] hover:bg-[#313E34] text-[#FAF7F2] px-3.5 py-2 rounded-full text-sm font-medium transition-colors shadow-sm cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Basket</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold rounded-full bg-[#B86B43] text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E6DBC6] bg-[#F3EBDE]/60 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#6E6552] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search natural treats, buffalo horn, eco toys, coats..."
                  autoFocus
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E6DBC6] text-sm text-[#222B24] placeholder:text-[#6E6552]/70 focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-[#222B24] text-white text-sm font-medium hover:bg-[#313E34]"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  setSearchOpen(false);
                }}
                className="p-2 text-[#6E6552] hover:text-[#222B24]"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-72 bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-xl font-semibold text-[#222B24]">
                  Pawsitive Finds
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[#F3EBDE]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      setMobileOpen(false);
                      if (currentView !== 'storefront') {
                        e.preventDefault();
                        onNavigateView('storefront', link.href.slice(1));
                      }
                    }}
                    className="px-3 py-2.5 rounded-xl text-base font-medium text-[#222B24] hover:bg-[#F3EBDE] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateView('admin');
                  }}
                  className="px-3 py-2.5 rounded-xl text-base font-semibold text-[#B86B43] hover:bg-[#F3EBDE] transition-colors text-left cursor-pointer"
                >
                  Admin &amp; Inventory
                </button>
              </nav>
            </div>
            <div className="pt-6 border-t border-[#E6DBC6] text-xs text-[#6E6552] space-y-2">
              <p className="font-semibold text-[#222B24]">Faversham Click &amp; Collect</p>
              <p>{STORE_INFO.address}</p>
              <a href={STORE_INFO.phoneHref} className="inline-flex items-center gap-1.5 text-[#B86B43] font-medium">
                <Phone className="w-3.5 h-3.5" />
                {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
