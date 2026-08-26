import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';
import { roomCategories } from '../../data/rooms';
import {
  Flame,
  ChevronDown,
  Sparkles,
  Award,
  Layers,
  ArrowRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    navigateToCategory,
    navigateToRoom,
    navigateToShopWithFilter
  } = useShop();

  const [categoriesDropdown, setCategoriesDropdown] = useState(false);
  const [roomsDropdown, setRoomsDropdown] = useState(false);

  return (
    <nav
      id="main-ecommerce-navbar"
      className="hidden lg:block bg-white border-b border-gray-100 shadow-2xs relative z-30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <ul className="flex items-center gap-6 xl:gap-8 font-bold text-[11px] uppercase tracking-widest text-neutral-500 py-3">
            {/* Home */}
            <li>
              <button
                type="button"
                onClick={() => setCurrentPage('home')}
                className={`transition-colors pb-1 cursor-pointer ${
                  currentPage === 'home'
                    ? 'text-[#1E3A34] border-b-2 border-[#1E3A34]'
                    : 'hover:text-[#1E3A34]'
                }`}
              >
                Home
              </button>
            </li>

            {/* Categories Megamenu Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setCategoriesDropdown(true)}
              onMouseLeave={() => setCategoriesDropdown(false)}
            >
              <button
                type="button"
                onClick={() => {
                  navigateToShopWithFilter();
                  setCategoriesDropdown(false);
                }}
                className={`flex items-center gap-1 transition-colors pb-1 cursor-pointer ${
                  categoriesDropdown || currentPage === 'shop'
                    ? 'text-[#1E3A34] border-b-2 border-[#1E3A34]'
                    : 'hover:text-[#1E3A34]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Categories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    categoriesDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Categories Mega Dropdown Menu */}
              {categoriesDropdown && (
                <div className="absolute top-full left-0 w-[640px] bg-white rounded-xl shadow-2xl border border-gray-100 p-5 grid grid-cols-3 gap-3 animate-in fade-in slide-in-from-top-2 duration-150 normal-case tracking-normal">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        navigateToCategory(cat.name);
                        setCategoriesDropdown(false);
                      }}
                      className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#F0EFEA] transition-colors text-left group cursor-pointer"
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-10 h-10 rounded-md object-cover bg-neutral-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-neutral-800 group-hover:text-[#1E3A34] truncate">
                          {cat.name}
                        </p>
                        <span className="text-[10px] text-neutral-400">
                          {cat.productCount} items
                        </span>
                      </div>
                    </button>
                  ))}

                  <div className="col-span-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs text-neutral-500 font-normal">
                      Explore our full handcrafted collection
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigateToShopWithFilter();
                        setCategoriesDropdown(false);
                      }}
                      className="text-xs font-bold text-[#1E3A34] hover:text-[#152924] flex items-center gap-1 underline decoration-[#D4A373] underline-offset-4"
                    >
                      <span>View All Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </li>

            {/* Living Room */}
            <li>
              <button
                type="button"
                onClick={() => navigateToRoom('Living Room')}
                className="hover:text-[#1E3A34] transition-colors pb-1 cursor-pointer"
              >
                Living Room
              </button>
            </li>

            {/* Bedroom */}
            <li>
              <button
                type="button"
                onClick={() => navigateToRoom('Bedroom')}
                className="hover:text-[#1E3A34] transition-colors pb-1 cursor-pointer"
              >
                Bedroom
              </button>
            </li>

            {/* Dining */}
            <li>
              <button
                type="button"
                onClick={() => navigateToRoom('Dining Room')}
                className="hover:text-[#1E3A34] transition-colors pb-1 cursor-pointer"
              >
                Dining
              </button>
            </li>

            {/* Home Office */}
            <li>
              <button
                type="button"
                onClick={() => navigateToRoom('Home Office')}
                className="hover:text-[#1E3A34] transition-colors pb-1 cursor-pointer"
              >
                Home Office
              </button>
            </li>

            {/* Home Decor */}
            <li>
              <button
                type="button"
                onClick={() => navigateToRoom('Home Decor')}
                className="hover:text-[#1E3A34] transition-colors pb-1 cursor-pointer"
              >
                Decor
              </button>
            </li>

            {/* Flash Sale */}
            <li>
              <button
                type="button"
                onClick={() => setCurrentPage('deals')}
                className={`text-red-600 hover:text-red-700 transition-colors flex items-center gap-1 font-extrabold pb-1 cursor-pointer ${
                  currentPage === 'deals' ? 'border-b-2 border-red-600' : ''
                }`}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>Flash Sale</span>
              </button>
            </li>
          </ul>

          {/* Right quick sub-links */}
          <div className="flex items-center gap-3 text-xs font-semibold text-neutral-500">
            <button
              type="button"
              onClick={() => setCurrentPage('bulk')}
              className={`hover:text-[#1E3A34] transition-colors cursor-pointer ${
                currentPage === 'bulk' ? 'text-[#1E3A34] font-bold' : ''
              }`}
            >
              Wholesale & B2B
            </button>
            <span className="text-neutral-300">•</span>
            <button
              type="button"
              onClick={() => setCurrentPage('blog')}
              className={`hover:text-[#1E3A34] transition-colors cursor-pointer ${
                currentPage === 'blog' ? 'text-[#1E3A34] font-bold' : ''
              }`}
            >
              Design Blog
            </button>
            <span className="text-neutral-300">•</span>
            <button
              type="button"
              onClick={() => setCurrentPage('faq')}
              className={`hover:text-[#1E3A34] transition-colors cursor-pointer ${
                currentPage === 'faq' ? 'text-[#1E3A34] font-bold' : ''
              }`}
            >
              FAQs
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
