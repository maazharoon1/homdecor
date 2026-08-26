import React from 'react';
import { useShop } from '../../context/ShopContext';
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  Armchair,
  PackageCheck,
  Building2
} from 'lucide-react';
import { motion } from 'motion/react';

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlistCount,
    subtotal,
    setIsCartDrawerOpen,
    setIsMobileNavOpen,
    setIsSearchModalOpen,
    setIsBulkModalOpen,
    setCurrentPage,
    navigateToShopWithFilter
  } = useShop();

  return (
    <header
      id="main-ecommerce-header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-nav-toggle"
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              className="p-2 rounded-xl text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() => setIsSearchModalOpen(true)}
              className="p-2 rounded-xl text-neutral-700 hover:bg-neutral-100 transition-colors sm:hidden"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Logo & Tagline */}
          <div
            id="brand-logo"
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#1E3A34] text-white flex items-center justify-center shadow-md group-hover:bg-[#152924] transition-colors">
              <Armchair className="w-6 h-6 text-[#D4A373]" strokeWidth={2.2} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center">
                <span className="font-heading font-bold text-2xl tracking-tighter text-[#1E3A34] leading-none">
                  GharHaus
                </span>
                <span className="ml-1 text-[10px] uppercase font-bold text-[#D4A373] tracking-widest hidden sm:inline">
                  .pk
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-400 leading-none hidden sm:block mt-1">
                Smart Living
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden sm:flex flex-1 max-w-xl mx-4 lg:mx-8">
            <div
              onClick={() => setIsSearchModalOpen(true)}
              className="w-full flex items-center bg-[#F5F5F5] hover:bg-neutral-200/60 border border-transparent rounded-full px-5 py-2.5 cursor-pointer transition-all duration-200 text-neutral-500 text-xs sm:text-sm group focus-within:ring-2 focus-within:ring-[#1E3A34]/10"
            >
              <Search className="w-4 h-4 text-neutral-400 group-hover:text-[#1E3A34] mr-2.5 shrink-0" />
              <span className="truncate">
                Search for sofas, beds, or decor...
              </span>
              <kbd className="ml-auto hidden md:inline-flex items-center px-2 py-0.5 text-[10px] font-medium text-neutral-400 bg-white border border-neutral-200 rounded-full shadow-2xs">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Action Icons: B2B, Track, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Bulk / Business Furniture Inquiry */}
            <button
              type="button"
              onClick={() => setIsBulkModalOpen(true)}
              className="hidden xl:flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-[#1E3A34] hover:bg-[#1E3A34]/5 border border-[#1E3A34]/20 transition-colors"
            >
              <Building2 className="w-4 h-4 text-[#D4A373]" />
              <span>Bulk Orders</span>
            </button>

            {/* Track Order for tablet */}
            <button
              type="button"
              onClick={() => setCurrentPage('track-order')}
              className="hidden sm:flex lg:hidden items-center p-2 rounded-xl text-neutral-700 hover:bg-neutral-100 transition-colors"
              title="Track Order"
            >
              <PackageCheck className="w-5 h-5 text-[#1E3A34]" />
            </button>

            {/* Wishlist Button */}
            <button
              id="header-wishlist-btn"
              type="button"
              onClick={() => setCurrentPage('wishlist')}
              className="flex flex-col items-center gap-1 p-1 text-neutral-600 hover:text-[#1E3A34] transition-colors cursor-pointer group"
              aria-label="Wishlist"
            >
              <div className="relative">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-105 transition-transform text-[#1E3A34]" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-2 bg-[#D4A373] text-white text-[10px] font-bold px-1.5 rounded-full shadow-xs"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </div>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-500 group-hover:text-[#1E3A34] hidden sm:block">
                Wishlist
              </span>
            </button>

            {/* Cart Button */}
            <button
              id="header-cart-btn"
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              className="flex items-center gap-2.5 p-2 sm:px-4 sm:py-2.5 rounded-lg bg-[#1E3A34] hover:bg-[#152924] text-white transition-all duration-200 shadow-sm active:scale-98 cursor-pointer"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-white" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2.5 min-w-[1.2rem] h-4 px-1 rounded-full bg-[#D4A373] text-white text-[9px] font-black flex items-center justify-center shadow-xs"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>

              <div className="hidden sm:flex flex-col text-left text-xs leading-none">
                <span className="text-emerald-200/80 text-[9px] font-bold uppercase tracking-wider">
                  Cart
                </span>
                <span className="font-heading font-bold text-white text-xs mt-0.5">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
