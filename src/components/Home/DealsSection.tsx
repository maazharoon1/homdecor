import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import { Flame, Clock, ArrowRight, Zap, Gift } from 'lucide-react';

export const DealsSection: React.FC = () => {
  const { setCurrentPage, applyCoupon, showToast } = useShop();

  // Flash sale countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 42,
    seconds: 18
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const discountedProducts = products
    .filter((p) => p.discountPercent >= 20)
    .slice(0, 4);

  const handleClaimVoucher = () => {
    applyCoupon('GHAR10');
  };

  return (
    <section id="homepage-deals-section" className="py-12 sm:py-16 bg-[#FAF6F0] border-b border-[#EEDFCB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Deal Header Banner */}
        <div className="bg-[#1E3A34] rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8 flex flex-col lg:flex-row items-center justify-between gap-6 border border-[#2d524a]">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-[#D4A373] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-[#D4A373] text-[#D4A373]" />
              <span>LIMITED TIME FLASH OFFER</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Home Upgrade Flash Deals
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-xl">
              Save up to <strong className="text-[#D4A373] font-bold">40% OFF</strong> on premium sofas, beds, coffee tables, and dining furniture. Limited stock available across Pakistan.
            </p>
          </div>

          {/* Countdown Clock & Voucher Box */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#152924]/80 backdrop-blur-md p-4 rounded-xl border border-white/10">
            <div>
              <span className="text-[10px] font-bold text-[#D4A373] block text-center sm:text-left mb-1 flex items-center justify-center sm:justify-start gap-1 uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>OFFER EXPIRES IN:</span>
              </span>
              <div className="flex items-center gap-2">
                <div className="bg-white text-[#1E3A34] rounded-lg px-2.5 py-1.5 text-center min-w-[2.75rem]">
                  <span className="font-heading font-bold text-base sm:text-lg block leading-none">
                    0{timeLeft.days}
                  </span>
                  <span className="text-[9px] font-bold text-neutral-400 uppercase">
                    Days
                  </span>
                </div>
                <span className="font-bold text-[#D4A373]">:</span>
                <div className="bg-white text-[#1E3A34] rounded-lg px-2.5 py-1.5 text-center min-w-[2.75rem]">
                  <span className="font-heading font-bold text-base sm:text-lg block leading-none">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-bold text-neutral-400 uppercase">
                    Hours
                  </span>
                </div>
                <span className="font-bold text-[#D4A373]">:</span>
                <div className="bg-white text-[#1E3A34] rounded-lg px-2.5 py-1.5 text-center min-w-[2.75rem]">
                  <span className="font-heading font-bold text-base sm:text-lg block leading-none">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-bold text-neutral-400 uppercase">
                    Mins
                  </span>
                </div>
                <span className="font-bold text-[#D4A373]">:</span>
                <div className="bg-white text-[#1E3A34] rounded-lg px-2.5 py-1.5 text-center min-w-[2.75rem]">
                  <span className="font-heading font-bold text-base sm:text-lg block leading-none">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[9px] font-bold text-neutral-400 uppercase">
                    Secs
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClaimVoucher}
              className="px-4 py-2.5 rounded-lg bg-[#D4A373] hover:bg-[#c29363] text-[#152924] font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all whitespace-nowrap cursor-pointer uppercase tracking-wider"
            >
              <Gift className="w-4 h-4" />
              <span>Apply GHAR10</span>
            </button>
          </div>
        </div>

        {/* Discounted Product Showcase */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {discountedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Deals CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setCurrentPage('deals')}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md bg-[#1E3A34] hover:bg-[#152924] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all active:scale-98 cursor-pointer"
          >
            <Zap className="w-4 h-4 text-[#D4A373]" />
            <span>Explore All Discounted Furniture & Bundles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
