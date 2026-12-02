import { useState } from 'react';
import { MapPin, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import type { CartItem } from '../types/cart';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'collect'>('delivery');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeShippingRemaining = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / STORE_INFO.freeShippingThreshold) * 100);
  const shippingCost =
    items.length === 0 || fulfillment === 'collect' || freeShippingRemaining === 0
      ? 0
      : STORE_INFO.shippingFee;
  const total = subtotal + shippingCost;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={onClose} />

      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between border-l border-[#E6DBC6]">
        {/* Header */}
        <div className="p-5 border-b border-[#E6DBC6] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#B86B43]" />
            <h2 className="font-display text-xl font-semibold text-[#222B24]">Your Basket</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F3EBDE] text-[#222B24] cursor-pointer"
            aria-label="Close basket"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-14 h-14 rounded-full bg-[#F3EBDE] flex items-center justify-center mx-auto mb-4 text-[#6E6552]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-display text-xl font-semibold text-[#222B24] mb-1">
                Your basket is empty
              </p>
              <p className="text-sm text-[#6E6552] mb-6">
                Explore natural chews, eco toys &amp; personalised gifts for your pup.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#222B24] text-white text-sm font-semibold cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <>
              {/* Fulfillment Switch */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#F3EBDE] border border-[#E6DBC6]">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#222B24] text-white'
                      : 'text-[#353025] hover:text-[#222B24]'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                  Royal Mail 48h
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('collect')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    fulfillment === 'collect'
                      ? 'bg-[#222B24] text-white'
                      : 'text-[#353025] hover:text-[#222B24]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Faversham Collect
                </button>
              </div>

              {/* Free Shipping Progress */}
              {fulfillment === 'delivery' && (
                <div className="bg-white rounded-2xl p-3.5 border border-[#E6DBC6]">
                  <p className="text-xs font-medium text-[#222B24] mb-2">
                    {freeShippingRemaining === 0
                      ? '🎉 You unlocked Free UK 48h Tracked Shipping!'
                      : `Add £${freeShippingRemaining.toFixed(2)} more for Free UK Tracked Shipping`}
                  </p>
                  <div className="h-2 rounded-full bg-[#F3EBDE] overflow-hidden">
                    <div
                      className="h-full bg-[#B86B43] transition-all duration-300 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="bg-white rounded-2xl p-3.5 border border-[#E6DBC6] flex gap-3.5"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-xl object-cover bg-[#F3EBDE] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-semibold text-[#222B24] leading-snug line-clamp-2">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#6E6552] hover:text-red-700 p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6E6552] mt-0.5">{item.variant}</p>
                      {item.customName && (
                        <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B86B43] mt-1">
                          <Sparkles className="w-3 h-3" />
                          Embroidered: &ldquo;{item.customName}&rdquo;
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-[#E6DBC6] rounded-full px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1 text-[#222B24] hover:text-[#B86B43] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1 text-[#222B24] hover:text-[#B86B43] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#222B24]">
                          £{(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E6DBC6] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E6552]">
                <span>Subtotal</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#6E6552]">
                <span>
                  {fulfillment === 'collect' ? 'Faversham Click & Collect' : 'Royal Mail 48h Tracked'}
                </span>
                <span>{shippingCost === 0 ? 'Free' : `£${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#222B24] pt-2 border-t border-[#F3EBDE]">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 rounded-full bg-[#222B24] hover:bg-[#B86B43] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Proceed to Checkout — £{total.toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
