import { Star } from 'lucide-react';
import { REVIEWS } from '../data/catalog';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-20 bg-[#222B24] text-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E6DBC6] mb-2">
              Community Love
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Loved by Dogs &amp; Their Hoomans
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full text-sm">
            <div className="flex text-[#E6DBC6]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="font-medium text-white">5.0 Local Kent Favourite</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-[#313E34]/70 border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B86B43] mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-[#FAF7F2]/90 leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="font-semibold text-white text-sm">{review.author}</p>
                <p className="text-xs text-[#E6DBC6]/80">
                  {review.dogName} · {review.location}
                </p>
                <p className="text-[11px] text-[#B86B43] font-medium mt-1">
                  Purchased: {review.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
