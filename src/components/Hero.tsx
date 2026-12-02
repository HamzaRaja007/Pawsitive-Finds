import { ArrowRight, Leaf, MapPin, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onBrowseAll: () => void;
  onBrowsePersonalised: () => void;
}

export function Hero({ onBrowseAll, onBrowsePersonalised }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#222B24] text-[#FAF7F2]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-dog.jpg"
          alt="Golden retriever in an olive waterproof coat walking with owner on the British coast"
          className="w-full h-full object-cover object-center sm:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A211C]/92 via-[#1A211C]/72 to-[#1A211C]/20" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2]/12 border border-[#FAF7F2]/20 backdrop-blur-xs text-xs sm:text-sm font-medium text-[#E6DBC6] mb-6">
            <Leaf className="w-3.5 h-3.5 text-[#E6DBC6]" />
            <span>100% Natural · Ethically Sourced · Eco Packaging</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white mb-5">
            Thoughtful essentials for{' '}
            <span className="italic font-normal text-[#E6DBC6]">happy dogs</span> &amp; their hoomans.
          </h1>

          <p className="text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-xl mb-8">
            From single-ingredient natural chews and durable hemp toys to custom embroidered coats and
            gifts—curated with love in Faversham, Kent and packed in compostable mailers.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex items-center gap-2 bg-[#B86B43] hover:bg-[#9A5532] text-white px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold transition-all shadow-lg shadow-black/20 cursor-pointer"
            >
              Browse Our Collection
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onBrowsePersonalised}
              className="inline-flex items-center gap-2 bg-[#FAF7F2]/12 hover:bg-[#FAF7F2]/22 border border-[#FAF7F2]/30 text-white px-6 py-3.5 rounded-full text-sm sm:text-base font-medium backdrop-blur-xs transition-all cursor-pointer"
            >
              Personalised Gifts
            </button>
          </div>

          {/* Trust Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/15 text-xs sm:text-sm text-[#E6DBC6]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B86B43] shrink-0" />
              <span>Royal Mail 48h Tracked UK</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#B86B43] shrink-0" />
              <span>7-Day Faversham Collect</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#B86B43] shrink-0" />
              <span>Biodegradable Packaging</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
