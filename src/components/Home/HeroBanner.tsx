import React from 'react';
import { useShop } from '../../context/ShopContext';
import {
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  Wrench,
  BadgePercent,
  CheckCircle
} from 'lucide-react';
import { motion } from 'motion/react';

export const HeroBanner: React.FC = () => {
  const { navigateToShopWithFilter, setCurrentPage } = useShop();

  return (
    <section id="hero-promotional-banner" className="relative overflow-hidden bg-[#F0EFEA] pt-8 pb-12 sm:pb-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 xl:col-span-6 space-y-6"
          >
            {/* Promo Tag */}
            <span className="inline-block text-[#D4A373] font-bold uppercase tracking-[0.3em] text-xs sm:text-sm">
              New Collection 2026
            </span>

            {/* Main Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl xl:text-6xl text-[#1E3A34] leading-[1.1] tracking-tight">
              Modern Comfort <br />
              For Your Home.
            </h1>

            {/* Subtitle */}
            <p className="text-neutral-600 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
              Upgrade your space with our premium handcrafted furniture. Designed for better living and lasting durability with solid Sheesham wood and free nationwide delivery.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigateToShopWithFilter()}
                className="bg-[#1E3A34] text-white px-8 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-[#152924] transition-colors flex items-center gap-2 shadow-md cursor-pointer"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage('deals')}
                className="border-2 border-[#1E3A34] text-[#1E3A34] px-8 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider hover:bg-[#1E3A34] hover:text-white transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Deals</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-black bg-red-600 text-white">
                  40% OFF
                </span>
              </button>
            </div>

            {/* Mini Trust Checklist */}
            <div className="pt-4 grid grid-cols-2 gap-3 text-xs text-neutral-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#1E3A34] shrink-0" />
                <span>Cash on Delivery (COD)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#1E3A34] shrink-0" />
                <span>Free Assembly in Major Cities</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#1E3A34] shrink-0" />
                <span>10-Year Wood Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#1E3A34] shrink-0" />
                <span>7-Day Hassle-Free Returns</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 xl:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-neutral-100 aspect-[4/3] sm:aspect-[16/11]">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1400&q=85"
                alt="GharHaus Modern Living Room Furniture"
                className="w-full h-full object-cover"
              />

              {/* Gradient Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Floating Highlight Card on Hero Image */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-xl border border-white/40">
              
              </div>

              {/* Floating Discount Badge matching Design */}
              <div className="absolute top-6 right-6 bg-[#D4A373] text-white h-24 w-24 rounded-full flex flex-col items-center justify-center z-20 shadow-xl border-4 border-white/20">
                <span className="text-[10px] font-bold uppercase tracking-wider">UP TO</span>
                <span className="text-2xl font-black leading-none">40%</span>
                <span className="text-[9px] font-bold uppercase">OFF</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Badges Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-gray-100 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34]/10 text-[#1E3A34] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-[#1E3A34]">
                Nationwide Delivery
              </h5>
              <p className="text-[11px] text-neutral-500">
                Free above Rs. 15,000 in PK
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-gray-100 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34]/10 text-[#1E3A34] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-[#1E3A34]">
                10-Year Wood Warranty
              </h5>
              <p className="text-[11px] text-neutral-500">
                Termite & borer protected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-gray-100 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34]/10 text-[#1E3A34] flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-[#1E3A34]">
                Free Assembly Service
              </h5>
              <p className="text-[11px] text-neutral-500">
                Lahore, Karachi, Islamabad
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-gray-100 shadow-2xs">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34]/10 text-[#1E3A34] flex items-center justify-center shrink-0">
              <BadgePercent className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-[#1E3A34]">
                Cash on Delivery
              </h5>
              <p className="text-[11px] text-neutral-500">
                Inspect before doorstep pay
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
