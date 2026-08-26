import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import { Award, ArrowRight } from 'lucide-react';

export const BestSellersSection: React.FC = () => {
  const { navigateToShopWithFilter } = useShop();
  const [activeTab, setActiveTab] = useState<string>('All');

  const bestSellerProducts = products.filter((p) => p.isBestSeller);

  const filtered = activeTab === 'All'
    ? bestSellerProducts.slice(0, 8)
    : bestSellerProducts.filter((p) => p.room.toLowerCase() === activeTab.toLowerCase());

  const tabs = ['All', 'Living Room', 'Bedroom', 'Dining Room', 'Home Office'];

  return (
    <section id="homepage-best-sellers" className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
              Best Sellers & Favorites
            </h2>
            <div className="w-12 h-1 bg-[#D4A373] mt-2"></div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              Proven comfort and verified craftsmanship chosen by thousands of homes across Pakistan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Room Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#1E3A34] text-white shadow-xs'
                      : 'bg-[#F5F5F5] text-neutral-600 hover:bg-neutral-200/70'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigateToShopWithFilter()}
              className="text-sm font-bold text-[#1E3A34] underline decoration-[#D4A373] underline-offset-4 hover:text-[#152924] transition-colors cursor-pointer hidden md:inline-block"
            >
              View All Products
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => navigateToShopWithFilter()}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md border-2 border-[#1E3A34] hover:bg-[#1E3A34] hover:text-white font-bold text-xs sm:text-sm uppercase tracking-wider text-[#1E3A34] transition-all duration-200 cursor-pointer"
          >
            <span>View All {bestSellerProducts.length} Best Sellers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
