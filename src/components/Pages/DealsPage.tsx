import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { coupons } from '../../data/content';
import { ProductCard } from '../Common/ProductCard';
import { Flame, Clock, Tag, Check, Copy, Zap, Gift, Home, ChevronRight } from 'lucide-react';

export const DealsPage: React.FC = () => {
  const { setCurrentPage, applyCoupon, showToast } = useShop();

  const [activeTab, setActiveTab] = useState('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Countdown timer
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

  const discountedProducts = products.filter((p) => p.discountPercent > 0);

  const filteredDeals =
    activeTab === 'All'
      ? discountedProducts
      : discountedProducts.filter(
          (p) =>
            p.room.toLowerCase() === activeTab.toLowerCase() ||
            p.category.toLowerCase().includes(activeTab.toLowerCase())
        );

  const handleCopyCoupon = (code: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedCode(code);
      applyCoupon(code);
      setTimeout(() => setCopiedCode(null), 2500);
    }
  };

  return (
    <div id="deals-hub-page" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-neutral-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-neutral-500">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-neutral-900">Deals & Offers</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Big Promotional Banner */}
        <div className="bg-gradient-to-r from-[#802216] via-[#B33928] to-[#972E20] rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-amber-200 text-xs font-black uppercase tracking-wider">
                <Flame className="w-4 h-4 fill-amber-300 text-amber-300" />
                <span>SUMMER HOME UPGRADE PROMOTION</span>
              </div>
              <h1 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
                Up to 40% OFF Modern Furniture
              </h1>
              <p className="text-xs sm:text-sm text-rose-100 max-w-xl leading-relaxed">
                Save big on solid Sheesham wood dining tables, plush velvet lounge chairs, hydraulic storage beds, and minimalist coffee tables.
              </p>
            </div>

            {/* Countdown Box */}
            <div className="bg-black/30 backdrop-blur-md p-5 rounded-2xl border border-white/10 text-center">
              <span className="text-xs font-bold text-amber-200 block mb-2 flex items-center justify-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>FLASH OFFER ENDS IN:</span>
              </span>
              <div className="flex items-center gap-2.5">
                <div className="bg-white text-neutral-900 rounded-xl px-3 py-2 text-center min-w-[3rem]">
                  <span className="font-heading font-black text-lg block leading-none">
                    0{timeLeft.days}
                  </span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">
                    Days
                  </span>
                </div>
                <span className="font-bold text-white">:</span>
                <div className="bg-white text-neutral-900 rounded-xl px-3 py-2 text-center min-w-[3rem]">
                  <span className="font-heading font-black text-lg block leading-none">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">
                    Hours
                  </span>
                </div>
                <span className="font-bold text-white">:</span>
                <div className="bg-white text-neutral-900 rounded-xl px-3 py-2 text-center min-w-[3rem]">
                  <span className="font-heading font-black text-lg block leading-none">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">
                    Mins
                  </span>
                </div>
                <span className="font-bold text-white">:</span>
                <div className="bg-white text-neutral-900 rounded-xl px-3 py-2 text-center min-w-[3rem]">
                  <span className="font-heading font-black text-lg block leading-none">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase">
                    Secs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Discount Vouchers Strip */}
        <div className="mb-10">
          <h3 className="font-heading font-bold text-base text-neutral-900 mb-3 flex items-center gap-2">
            <Gift className="w-5 h-5 text-[#C28E5C]" />
            <span>Available Pakistani Promo Vouchers</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map((c) => (
              <div
                key={c.code}
                className="p-4 rounded-2xl bg-white border border-neutral-200/80 hover:border-[#C28E5C] transition-all flex items-center justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-sm text-neutral-900 tracking-wider bg-neutral-100 px-2 py-0.5 rounded">
                      {c.code}
                    </span>
                    <span className="text-xs font-bold text-emerald-700">
                      {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `Rs. ${c.discountValue} OFF`}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-1">
                    {c.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyCoupon(c.code)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors shrink-0 ${
                    copiedCode === c.code
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#C28E5C] hover:bg-[#A87445] text-white'
                  }`}
                >
                  {copiedCode === c.code ? 'Applied!' : 'Apply'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-neutral-200">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['All', 'Living Room', 'Bedroom', 'Dining Room', 'Home Office'].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
          <span className="text-xs font-semibold text-neutral-500 hidden sm:inline">
            {filteredDeals.length} Products on Sale
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredDeals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
