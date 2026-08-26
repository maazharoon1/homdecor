import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Building2, ArrowRight, MessageCircle, Check } from 'lucide-react';

export const BulkInquirySection: React.FC = () => {
  const { setIsBulkModalOpen, setCurrentPage } = useShop();

  return (
    <section id="homepage-bulk-inquiry" className="py-12 sm:py-16 bg-[#152924] text-white relative overflow-hidden">
      {/* Subtle geometric pattern background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#1E3A34] border border-[#2d524a] rounded-2xl p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Details */}
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#D4A373] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>B2B, Offices & Commercial Interior Projects</span>
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
              Buying Furniture For Your Business, Cafe, or Project?
            </h2>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Equip your office, restaurant, hotel, or residential project with commercial-grade furniture. Enjoy wholesale tier discounts, custom finishes, GST invoices, and dedicated turnkey project logistics.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4A373]" />
                <span>Up to 25% B2B Margin</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4A373]" />
                <span>Custom Material & Sizes</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#D4A373]" />
                <span>NTN / GST Compliant</span>
              </div>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => setIsBulkModalOpen(true)}
              className="px-6 py-3.5 rounded-md font-bold text-xs sm:text-sm uppercase tracking-wider bg-[#D4A373] hover:bg-[#c29363] text-[#152924] flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98 cursor-pointer"
            >
              <span>Request Bulk Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setCurrentPage('bulk')}
              className="px-6 py-3.5 rounded-md font-bold text-xs sm:text-sm uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>View B2B Programs & Tiers</span>
            </button>

            <a
              href="https://wa.me/923000442742"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-xs font-semibold text-emerald-300 hover:text-white text-center flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Direct WhatsApp Desk: 0300-0442742</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
