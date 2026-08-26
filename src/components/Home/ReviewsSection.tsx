import React from 'react';
import { useShop } from '../../context/ShopContext';
import { reviewsData } from '../../data/content';
import { RatingStars } from '../Common/RatingStars';
import { Star, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { setCurrentPage } = useShop();

  const previewReviews = reviewsData.slice(0, 4);

  return (
    <section id="homepage-customer-reviews" className="py-12 sm:py-16 bg-[#FDFBF9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
              Real Reviews From Real Pakistani Homes
            </h2>
            <div className="w-12 h-1 bg-[#D4A373] mt-2"></div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              4.9/5 Average Rating across 12,000+ happy furniture deliveries in Lahore, Karachi, Islamabad & nationwide.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage('reviews')}
            className="text-sm font-bold text-[#1E3A34] underline decoration-[#D4A373] underline-offset-4 hover:text-[#152924] flex items-center gap-1.5 self-start sm:self-auto group cursor-pointer"
          >
            <span>Read All Verified Customer Reviews</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Reviews 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {previewReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-5 sm:p-6 rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <RatingStars rating={rev.rating} size="sm" />
                  <span className="text-[10px] text-neutral-400">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-700 italic mb-4 leading-relaxed line-clamp-4">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-heading font-bold text-xs text-[#1E3A34]">
                      {rev.author}
                    </h4>
                    <div className="flex items-center gap-1 text-[11px] text-neutral-500">
                      <MapPin className="w-3 h-3 text-[#D4A373]" />
                      <span>{rev.city}</span>
                    </div>
                  </div>

                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                <div className="mt-2 text-[10px] text-neutral-400 font-medium truncate">
                  Purchased: {rev.productName}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
