import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  Truck,
  Search,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  Phone,
  Home,
  ChevronRight
} from 'lucide-react';

export const TrackOrderPage: React.FC = () => {
  const { setCurrentPage, lastPlacedOrder } = useShop();

  const [searchCode, setSearchCode] = useState(
    lastPlacedOrder ? lastPlacedOrder.orderNumber : ''
  );
  const [searched, setSearched] = useState(!!lastPlacedOrder);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCode.trim()) return;
    setSearched(true);
  };

  const orderNumberDisplay = searchCode.trim() || 'GH-74291';
  const trackingNumberDisplay = 'TRX-PK-98241284';

  return (
    <div id="track-order-page" className="bg-[#FAF9F6] min-h-screen pb-20">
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
          <span className="font-semibold text-neutral-900">Track Order</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#EEDFCB] text-[#A87445] text-xs font-bold uppercase tracking-wider mb-3">
            <Truck className="w-4 h-4 text-[#C28E5C]" />
            <span>Courier Dispatch & Freight Tracker</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900">
            Track Your Furniture Delivery
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Enter your GharHaus Order Number (e.g. GH-74291) or Courier Tracking ID to view real-time transit status across Pakistan.
          </p>
        </div>

        {/* Search Input Box */}
        <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Enter Order # (e.g. GH-74291) or Tracking ID"
                className="w-full pl-10 pr-4 py-3 rounded-2xl border border-neutral-300 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0"
            >
              Track Order
            </button>
          </form>
        </div>

        {/* Results Card */}
        {searched && (
          <div className="space-y-6">
            {/* Status overview */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-extrabold text-lg sm:text-xl text-neutral-900">
                      Order #{orderNumberDisplay}
                    </span>
                    <span className="text-[11px] font-bold bg-amber-50 text-[#C28E5C] border border-[#EEDFCB] px-2.5 py-0.5 rounded-full">
                      In Transit / Dispatched
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 font-mono mt-1">
                    Courier Partner: GharHaus Express Freight • Waybill: {trackingNumberDisplay}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-neutral-400 block">Estimated Arrival</span>
                  <span className="font-heading font-bold text-sm text-emerald-700">
                    Tomorrow by 4:00 PM PKT
                  </span>
                </div>
              </div>

              {/* Step Timeline */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs sm:text-sm text-neutral-900">
                        Order Verified & Quality Inspected
                      </h4>
                      <span className="text-[11px] text-neutral-400">Lahore Central Hub</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Timber joints checked, foam density inspected, and 5-layer corrugated packaging applied.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#C28E5C] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 animate-pulse">
                    2
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs sm:text-sm text-neutral-900">
                        Dispatched on Delivery Fleet
                      </h4>
                      <span className="text-[11px] text-[#A87445] font-semibold">Today 09:30 AM</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Parcel loaded onto dedicated city delivery truck with onboard installation carpenters.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 opacity-50">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs sm:text-sm text-neutral-900">
                        Doorstep Delivery & Room Assembly
                      </h4>
                      <span className="text-[11px] text-neutral-400">Scheduled</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Rider will call 30 minutes prior to arrival. Cash on Delivery collected after placement.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Need courier support */}
            <div className="bg-[#FAF6F0] p-5 rounded-2xl border border-[#EEDFCB] flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C28E5C]" />
                <span className="text-neutral-700">
                  Need to change delivery timing? Call dispatch helpline: <strong>042-35789012</strong>
                </span>
              </div>
              <button
                onClick={() => setCurrentPage('contact')}
                className="font-bold text-[#A87445] hover:underline whitespace-nowrap ml-2"
              >
                Help Center →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
