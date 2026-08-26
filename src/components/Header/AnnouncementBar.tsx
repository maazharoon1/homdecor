import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { MapPin, Phone, MessageCircle, Truck, PackageCheck, Sparkles } from 'lucide-react';
import { CitySelectorModal } from '../Common/CitySelectorModal';

export const AnnouncementBar: React.FC = () => {
  const { selectedCity, setCurrentPage } = useShop();
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  return (
    <>
      <div
        id="top-announcement-bar"
        className="bg-[#1E3A34] text-white text-xs py-2 px-4 border-b border-[#152924]"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4">
          {/* Left: Location & Delivery info */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCityModalOpen(true)}
              className="flex items-center gap-1 text-emerald-100 hover:text-white transition-colors cursor-pointer"
              title="Click to change your delivery city"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Deliver to:</span>
              <span className="font-semibold text-white underline underline-offset-2">
                {selectedCity}
              </span>
            </button>
            <span className="hidden md:inline text-emerald-800">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-emerald-100">
              <Truck className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Cash on Delivery Available Across Pakistan</span>
            </div>
          </div>

          {/* Center Announcement Highlight */}
          <div className="flex items-center gap-1.5 font-medium text-white text-[11px] sm:text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
            <span>Free Delivery on Orders Above Rs. 15,000</span>
          </div>

          {/* Right: Quick Links */}
          <div className="hidden lg:flex items-center gap-4 text-[11px] text-emerald-100 font-medium">
            <button
              onClick={() => setCurrentPage('track-order')}
              className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            >
              <PackageCheck className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Track Order</span>
            </button>

            <a
              href="https://wa.me/923000442742"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-emerald-200 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>WhatsApp: 0300-0442742</span>
            </a>
          </div>
        </div>
      </div>

      <CitySelectorModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
      />
    </>
  );
};
