import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';
import { roomCategories } from '../../data/rooms';
import {
  X,
  ChevronDown,
  Layers,
  Home,
  Flame,
  Sparkles,
  Award,
  Building2,
  BookOpen,
  HelpCircle,
  Phone,
  PackageCheck,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MobileDrawer: React.FC = () => {
  const {
    isMobileNavOpen,
    setIsMobileNavOpen,
    currentPage,
    setCurrentPage,
    navigateToCategory,
    navigateToRoom,
    navigateToShopWithFilter,
    selectedCity,
    setIsBulkModalOpen
  } = useShop();

  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);

  if (!isMobileNavOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="mobile-drawer-backdrop"
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
        onClick={() => setIsMobileNavOpen(false)}
      >
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          id="mobile-drawer-panel"
          className="relative w-4/5 max-w-sm h-full bg-white flex flex-col shadow-2xl overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-[#FAF9F6]">
            <div>
              <span className="font-heading font-extrabold text-lg text-neutral-900">
                Ghar<span className="text-[#C28E5C]">Haus</span>
              </span>
              <p className="text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                Smart Furniture. Better Living.
              </p>
            </div>
            <button
              onClick={() => setIsMobileNavOpen(false)}
              className="p-2 rounded-xl text-neutral-400 hover:text-neutral-700 hover:bg-neutral-200/50"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* City / Location Pill */}
          <div className="px-4 py-2.5 bg-[#FAF6F0] border-b border-[#EEDFCB] flex items-center justify-between text-xs text-neutral-700">
            <div className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#C28E5C]" />
              <span>Delivering to: <strong>{selectedCity}</strong></span>
            </div>
            <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-1.5 py-0.5 rounded">
              COD Ready
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 py-3 px-3 divide-y divide-neutral-100 text-sm">
            {/* Primary navigation */}
            <div className="space-y-1 pb-3">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage('home');
                  setIsMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold transition-colors text-left ${
                  currentPage === 'home'
                    ? 'bg-[#FAF6F0] text-[#C28E5C]'
                    : 'text-neutral-800 hover:bg-neutral-50'
                }`}
              >
                <Home className="w-4 h-4 text-neutral-500" />
                <span>Home</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  navigateToShopWithFilter();
                  setIsMobileNavOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-semibold transition-colors text-left ${
                  currentPage === 'shop'
                    ? 'bg-[#FAF6F0] text-[#C28E5C]'
                    : 'text-neutral-800 hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 text-neutral-500" />
                  <span>All Furniture Catalog</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage('deals');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-bold bg-[#B33928]/10 text-[#B33928] text-left"
              >
                <div className="flex items-center gap-3">
                  <Flame className="w-4 h-4 text-[#B33928]" />
                  <span>Deals & Flash Offers</span>
                </div>
                <span className="text-[10px] bg-[#B33928] text-white px-2 py-0.5 rounded-full font-extrabold">
                  UP TO 40%
                </span>
              </button>
            </div>

            {/* Accordion: Categories */}
            <div className="py-2">
              <button
                type="button"
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-800"
              >
                <span>Browse Categories ({categories.length})</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    categoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div className="mt-1 space-y-0.5 pl-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => navigateToCategory(cat.name)}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#C28E5C] hover:bg-neutral-50 rounded-lg text-left"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-neutral-400">
                        {cat.productCount} items
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Rooms */}
            <div className="py-2">
              <button
                type="button"
                onClick={() => setRoomsOpen(!roomsOpen)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-800"
              >
                <span>Shop By Room</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    roomsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {roomsOpen && (
                <div className="mt-1 space-y-0.5 pl-2">
                  {roomCategories.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => navigateToRoom(room.name)}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#C28E5C] hover:bg-neutral-50 rounded-lg text-left"
                    >
                      <span>{room.name}</span>
                      <ArrowRight className="w-3 h-3 text-neutral-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary Pages */}
            <div className="py-2 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage('track-order');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-lg text-left"
              >
                <PackageCheck className="w-4 h-4 text-[#C28E5C]" />
                <span>Track My Order</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsMobileNavOpen(false);
                  setIsBulkModalOpen(true);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-lg text-left"
              >
                <Building2 className="w-4 h-4 text-[#C28E5C]" />
                <span>Bulk / Wholesale Quotes</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage('blog');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-lg text-left"
              >
                <BookOpen className="w-4 h-4 text-neutral-500" />
                <span>Furniture Guides & Blog</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage('faq');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-lg text-left"
              >
                <HelpCircle className="w-4 h-4 text-neutral-500" />
                <span>Help & FAQs</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentPage('contact');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 rounded-lg text-left"
              >
                <Phone className="w-4 h-4 text-neutral-500" />
                <span>Contact & Showrooms</span>
              </button>
            </div>
          </div>

          {/* Footer Contact Support */}
          <div className="p-4 bg-neutral-900 text-white text-xs">
            <p className="font-semibold text-neutral-200 mb-1">
              Need Help Choosing Furniture?
            </p>
            <p className="text-[11px] text-neutral-400 mb-3">
              Talk to our interior advisors on WhatsApp
            </p>
            <a
              href="https://wa.me/923000442742"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Chat on WhatsApp (0300-0442742)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
