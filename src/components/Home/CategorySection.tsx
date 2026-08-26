import React from 'react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';
import { ArrowRight, Layers } from 'lucide-react';

export const CategorySection: React.FC = () => {
  const { navigateToCategory, navigateToShopWithFilter } = useShop();

  return (
    <section id="homepage-category-section" className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
              Curated For Every Corner of Your Home
            </h2>
            <div className="w-12 h-1 bg-[#D4A373] mt-2"></div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              Explore high-quality solid wood, ergonomic mesh, and custom upholstered furniture pieces.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateToShopWithFilter()}
            className="text-sm font-bold text-[#1E3A34] underline decoration-[#D4A373] underline-offset-4 hover:text-[#152924] flex items-center gap-1.5 self-start sm:self-auto group cursor-pointer"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 12 Visual Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              id={`category-card-${cat.slug}`}
              onClick={() => navigateToCategory(cat.name)}
              className="group relative flex flex-col bg-[#FDFBF9] rounded-xl border border-gray-100 hover:border-[#D4A373] hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer p-3"
            >
              {/* Category Image */}
              <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#F5F5F5] mb-2.5">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
              </div>

              {/* Category Details */}
              <div className="text-center">
                <h3 className="font-heading font-bold text-xs sm:text-sm text-neutral-900 group-hover:text-[#1E3A34] transition-colors truncate">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-neutral-400 block mb-1">
                  {cat.productCount} Products
                </span>
                <span className="text-[10px] font-bold text-[#1E3A34] group-hover:text-[#D4A373] flex items-center justify-center gap-1 uppercase tracking-wider">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
