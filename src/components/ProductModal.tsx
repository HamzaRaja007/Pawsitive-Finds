import { useState } from 'react';
import { Check, Leaf, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import type { Product } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: string, quantity: number, customName?: string) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0] ?? 'Standard',
  );
  const [quantity, setQuantity] = useState(1);
  const [addEmbroidery, setAddEmbroidery] = useState(false);
  const [customName, setCustomName] = useState('');

  if (!product) return null;

  const variants = product.variants?.length ? product.variants : ['Standard'];
  const activeVariant = variants.includes(selectedVariant) ? selectedVariant : variants[0];
  const embroideryFee =
    product.personalizable && addEmbroidery && customName.trim().length > 0
      ? (product.personalisationFee ?? 8.5)
      : 0;
  const unitPrice = product.price + embroideryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(
      product,
      activeVariant,
      quantity,
      addEmbroidery && customName.trim() ? customName.trim() : undefined,
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative bg-[#FAF7F2] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E6DBC6] grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product modal"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-[#222B24] shadow-sm cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="bg-[#F3EBDE] h-52 sm:h-64 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Details */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B86B43] mb-1.5">
              {product.categoryLabel}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#222B24] leading-snug mb-2">
              {product.name}
            </h3>
            <div className="flex items-baseline gap-2.5 mb-4">
              <span className="text-2xl font-bold text-[#222B24]">£{unitPrice.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#6E6552] line-through">
                  £{product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#353025] leading-relaxed mb-5">{product.fullDesc}</p>

            {/* Variants */}
            <div className="mb-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#6E6552] mb-2">
                Select Option / Size
              </label>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      activeVariant === v
                        ? 'bg-[#222B24] text-white border-[#222B24]'
                        : 'bg-white text-[#353025] border-[#E6DBC6] hover:border-[#B86B43]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Personalisation */}
            {product.personalizable && (
              <div className="mb-5 p-3.5 rounded-2xl bg-[#F3EBDE]/80 border border-[#E6DBC6]">
                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#222B24]">
                    <Sparkles className="w-4 h-4 text-[#B86B43] shrink-0" />
                    <span>
                      Embroider with dog&apos;s name{' '}
                      <span className="whitespace-nowrap">(+£{(product.personalisationFee ?? 8.5).toFixed(2)})</span>
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={addEmbroidery}
                    onChange={(e) => setAddEmbroidery(e.target.checked)}
                    className="w-4 h-4 accent-[#B86B43] rounded"
                  />
                </label>

                {addEmbroidery && (
                  <div className="mt-3">
                    <input
                      type="text"
                      maxLength={12}
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Enter dog's name (e.g. Barnaby)"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DBC6] text-sm text-[#222B24] focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                    />
                    <div className="flex justify-between text-[11px] text-[#6E6552] mt-1">
                      <span>Custom orders ship in 3–7 days</span>
                      <span>{customName.length}/12 chars</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-[#6E6552] bg-white px-3 py-2 rounded-xl border border-[#E6DBC6]">
              <Leaf className="w-4 h-4 text-[#222B24] shrink-0" />
              <span>{product.ecoNote}</span>
            </div>
          </div>

          {/* Quantity + Add */}
          <div className="pt-4 border-t border-[#E6DBC6] flex items-center gap-3">
            <div className="inline-flex items-center border border-[#E6DBC6] bg-white rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-1.5 text-[#222B24] hover:text-[#B86B43] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="p-1.5 text-[#222B24] hover:text-[#B86B43] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#222B24] hover:bg-[#B86B43] text-white py-3 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              Add to Basket — £{(unitPrice * quantity).toFixed(2)}
            </button>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-[#6E6552]">
            <span className="inline-flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-[#B86B43]" /> In Stock
            </span>
            <span>Free Faversham Click &amp; Collect</span>
          </div>
        </form>
      </div>
    </div>
  );
}
