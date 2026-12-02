import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Leaf,
  Lock,
  MapPin,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import type { CartItem, DeliveryAddress, Order } from '../types/cart';

interface CheckoutPageProps {
  items: CartItem[];
  onBackToShop: () => void;
  onPlaceOrder: (order: Order) => void;
}

export function CheckoutPage({ items, onBackToShop, onPlaceOrder }: CheckoutPageProps) {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'collect'>('delivery');
  const [collectionSlot, setCollectionSlot] = useState('Tomorrow · 10:00 – 13:00');
  const [address, setAddress] = useState<DeliveryAddress>({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    county: 'Kent',
    postcode: '',
    deliveryNotes: '',
  });
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('123');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= STORE_INFO.freeShippingThreshold;
  const shippingCost =
    items.length === 0 || fulfillment === 'collect' || qualifiesFreeShipping
      ? 0
      : STORE_INFO.shippingFee;
  const total = subtotal + shippingCost;

  const updateField = (field: keyof DeliveryAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const newOrder: Order = {
      id: `PF-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString('en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      fulfillment,
      collectionSlot: fulfillment === 'collect' ? collectionSlot : undefined,
      address:
        fulfillment === 'collect'
          ? {
              ...address,
              addressLine1: '3 Standard Square (Click & Collect)',
              city: 'Faversham',
              county: 'Kent',
              postcode: 'ME13 7BZ',
            }
          : address,
      items,
      subtotal,
      shippingCost,
      total,
      status: 'Confirmed',
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="bg-white rounded-3xl border border-[#E6DBC6] p-8 sm:p-10 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-[#222B24] text-[#E6DBC6] flex items-center justify-center mb-5">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-widest text-[#B86B43] mb-1">
            Order Confirmed · {confirmedOrder.id}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24] mb-3">
            Thank you, {confirmedOrder.address.fullName}!
          </h1>
          <p className="text-sm sm:text-base text-[#6E6552] leading-relaxed mb-8">
            {confirmedOrder.fulfillment === 'collect'
              ? `We've reserved your order for Click & Collect in Faversham (${confirmedOrder.collectionSlot}).`
              : `Your plastic-free parcel is being prepared for Royal Mail 48h Tracked delivery to ${confirmedOrder.address.addressLine1}, ${confirmedOrder.address.city} ${confirmedOrder.address.postcode}.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-[#FAF7F2] border border-[#E6DBC6] mb-8 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6552] mb-1">
                {confirmedOrder.fulfillment === 'collect' ? 'Collection Point' : 'Delivery Address'}
              </p>
              <p className="font-semibold text-[#222B24]">{confirmedOrder.address.fullName}</p>
              <p className="text-[#353025]">{confirmedOrder.address.addressLine1}</p>
              {confirmedOrder.address.addressLine2 && (
                <p className="text-[#353025]">{confirmedOrder.address.addressLine2}</p>
              )}
              <p className="text-[#353025]">
                {confirmedOrder.address.city}, {confirmedOrder.address.postcode}
              </p>
              <p className="text-xs text-[#6E6552] mt-1">{confirmedOrder.address.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6552] mb-1">
                Order Summary
              </p>
              <p className="text-[#353025]">Placed: {confirmedOrder.createdAt}</p>
              <p className="text-[#353025]">
                Items: {confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)}
              </p>
              <p className="text-lg font-bold text-[#222B24] mt-2">
                Total Paid: £{confirmedOrder.total.toFixed(2)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#222B24] hover:bg-[#B86B43] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Storefront
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6552] hover:text-[#222B24] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24]">
            Checkout &amp; Delivery
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-[#6E6552] bg-white px-4 py-2 rounded-full border border-[#E6DBC6]">
          <Lock className="w-3.5 h-3.5 text-[#B86B43]" />
          Secure UK Checkout
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E6DBC6] p-12 text-center">
          <ShoppingBag className="w-10 h-10 text-[#6E6552] mx-auto mb-3" />
          <h2 className="font-display text-2xl font-semibold text-[#222B24] mb-2">
            Your basket is empty
          </h2>
          <p className="text-sm text-[#6E6552] mb-6">
            Add some natural treats, eco toys, or personalised gifts before checking out.
          </p>
          <button
            type="button"
            onClick={onBackToShop}
            className="px-6 py-3 rounded-full bg-[#222B24] text-white text-sm font-semibold cursor-pointer"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Delivery & Payment Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Fulfillment */}
            <div className="bg-white rounded-3xl border border-[#E6DBC6] p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#222B24] mb-4">
                1. Delivery or Collection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'border-[#222B24] bg-[#FAF7F2] ring-2 ring-[#222B24]/10'
                      : 'border-[#E6DBC6] hover:border-[#B86B43]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="inline-flex items-center gap-2 font-semibold text-sm text-[#222B24]">
                      <Truck className="w-4 h-4 text-[#B86B43]" />
                      Royal Mail 48h Tracked
                    </span>
                    <span className="text-xs font-bold text-[#222B24]">
                      {qualifiesFreeShipping ? 'Free' : `£${STORE_INFO.shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E6552]">
                    Dispatched in 1–2 working days (3–7 days for custom embroidery).
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment('collect')}
                  className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    fulfillment === 'collect'
                      ? 'border-[#222B24] bg-[#FAF7F2] ring-2 ring-[#222B24]/10'
                      : 'border-[#E6DBC6] hover:border-[#B86B43]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="inline-flex items-center gap-2 font-semibold text-sm text-[#222B24]">
                      <MapPin className="w-4 h-4 text-[#B86B43]" />
                      Faversham Click &amp; Collect
                    </span>
                    <span className="text-xs font-bold text-[#222B24]">Free</span>
                  </div>
                  <p className="text-xs text-[#6E6552]">
                    Collect 7 days a week from 3 Standard Square, ME13 7BZ.
                  </p>
                </button>
              </div>
            </div>

            {/* Step 2: Contact & Address */}
            <div className="bg-white rounded-3xl border border-[#E6DBC6] p-6 sm:p-7 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#222B24]">
                2. {fulfillment === 'collect' ? 'Contact & Collection Slot' : 'Delivery Address'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={address.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Sarah Mitchell"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={address.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="sarah@example.co.uk"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={address.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="07700 900123"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>

                {fulfillment === 'delivery' ? (
                  <>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                        Address Line 1 *
                      </label>
                      <input
                        type="text"
                        required
                        value={address.addressLine1}
                        onChange={(e) => updateField('addressLine1', e.target.value)}
                        placeholder="House number and street name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                        Address Line 2 (Optional)
                      </label>
                      <input
                        type="text"
                        value={address.addressLine2}
                        onChange={(e) => updateField('addressLine2', e.target.value)}
                        placeholder="Flat, apartment, or village"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                        Town / City *
                      </label>
                      <input
                        type="text"
                        required
                        value={address.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="e.g. Faversham"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                        Postcode *
                      </label>
                      <input
                        type="text"
                        required
                        value={address.postcode}
                        onChange={(e) => updateField('postcode', e.target.value.toUpperCase())}
                        placeholder="e.g. ME13 7BZ"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                      />
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                      Preferred Collection Window (3 Standard Square, Faversham)
                    </label>
                    <select
                      value={collectionSlot}
                      onChange={(e) => setCollectionSlot(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                    >
                      <option>Today · 14:00 – 17:00</option>
                      <option>Tomorrow · 10:00 – 13:00</option>
                      <option>Tomorrow · 13:00 – 17:00</option>
                      <option>Weekend · By Appointment (Text 07775 688598)</option>
                    </select>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Delivery / Safe Place Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={address.deliveryNotes}
                    onChange={(e) => updateField('deliveryNotes', e.target.value)}
                    placeholder="e.g. Leave in porch, or dog's name note for gift card"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className="bg-white rounded-3xl border border-[#E6DBC6] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-[#222B24]">
                  3. Payment Details
                </h2>
                <CreditCard className="w-5 h-5 text-[#6E6552]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Card Number
                  </label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    required
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    CVC
                  </label>
                  <input
                    type="text"
                    required
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E6DBC6] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-white rounded-3xl border border-[#E6DBC6] p-6 sm:p-7 sticky top-24 space-y-5">
            <h2 className="font-display text-xl font-semibold text-[#222B24]">Order Summary</h2>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex gap-3 pb-3 border-b border-[#F3EBDE]">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover bg-[#F3EBDE] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-semibold text-[#222B24] line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#6E6552]">
                      {item.variant} · Qty {item.quantity}
                    </p>
                    {item.customName && (
                      <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B86B43] mt-0.5">
                        <Sparkles className="w-3 h-3" />
                        &ldquo;{item.customName}&rdquo;
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-bold text-[#222B24]">
                    £{(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm pt-2">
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
              <div className="flex justify-between text-lg font-bold text-[#222B24] pt-3 border-t border-[#E6DBC6]">
                <span>Total</span>
                <span>£{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6E6552] bg-[#FAF7F2] px-3.5 py-2.5 rounded-xl border border-[#E6DBC6]">
              <Leaf className="w-4 h-4 text-[#222B24] shrink-0" />
              <span>Packed in 100% recyclable &amp; compostable mailers.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#B86B43] hover:bg-[#9A5532] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
            >
              Place Order — £{total.toFixed(2)}
            </button>
          </aside>
        </form>
      )}
    </section>
  );
}
