import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/catalog';

interface CategoryShowcaseProps {
  onSelectCategory: (category: CategoryId) => void;
}

export function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  return (
    <section id="collections" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B86B43] mb-2">
            Curated Collections
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24]">
            Shop by Category
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#6E6552] max-w-md">
          Every category is handpicked for dog wellbeing, durability, and a lighter environmental pawprint.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-[#E6DBC6] hover:border-[#B86B43]/50 hover:shadow-xl hover:shadow-[#353025]/8 transition-all duration-300 flex flex-col cursor-pointer"
          >
            <div className="aspect-square overflow-hidden bg-[#F3EBDE] relative">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FAF7F2]/90 backdrop-blur-xs text-[11px] font-semibold text-[#222B24]">
                {cat.itemCount}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-display text-lg font-semibold text-[#222B24] group-hover:text-[#B86B43] transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#6E6552] group-hover:text-[#B86B43] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1" />
                </div>
                <p className="text-sm text-[#6E6552] leading-relaxed">{cat.subtitle}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
