import React from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export const NewArrivalsSection: React.FC = () => {
  const { navigateToShopWithFilter } = useShop();

  const newProducts = products.filter((p) => p.isNew).slice(0, 8);

  return (
    <section id="homepage-new-arrivals" className="py-12 sm:py-16 bg-[#FDFBF9] border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
              New Arrivals For Contemporary Living
            </h2>
            <div className="w-12 h-1 bg-[#D4A373] mt-2"></div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              Discover our latest minimalist silhouettes, textured bouclé fabrics, and fluted wood designs.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateToShopWithFilter()}
            className="text-sm font-bold text-[#1E3A34] underline decoration-[#D4A373] underline-offset-4 hover:text-[#152924] flex items-center gap-1.5 self-start sm:self-auto group cursor-pointer"
          >
            <span>View All New Additions</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 8-Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
