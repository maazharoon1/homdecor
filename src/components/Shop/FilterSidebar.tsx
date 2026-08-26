import React from 'react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';
import { roomCategories } from '../../data/rooms';
import { X, RotateCcw, Check, Sparkles } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedRoom: string;
  setSelectedRoom: (room: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  inStockOnly: boolean;
  setInStockOnly: (val: boolean) => void;
  onSaleOnly: boolean;
  setOnSaleOnly: (val: boolean) => void;
  selectedMaterial: string;
  setSelectedMaterial: (mat: string) => void;
  resetAllFilters: () => void;
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedRoom,
  setSelectedRoom,
  priceRange,
  setPriceRange,
  inStockOnly,
  setInStockOnly,
  onSaleOnly,
  setOnSaleOnly,
  selectedMaterial,
  setSelectedMaterial,
  resetAllFilters,
  isMobileDrawer = false,
  onCloseMobile
}) => {
  const materials = [
    'All',
    'Solid Sheesham Wood',
    'Oak Wood',
    'Premium Velvet',
    'Bouclé Textured Fabric',
    'Engineered Wood',
    'Powder-Coated Steel'
  ];

  return (
    <div className={`space-y-6 ${isMobileDrawer ? 'p-5' : ''}`}>
      {/* Sidebar Header with Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
        <h3 className="font-heading font-bold text-sm text-neutral-900 uppercase tracking-wider">
          Filter Products
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetAllFilters}
            className="flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-[#C28E5C] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          {isMobileDrawer && onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="p-1 rounded-lg text-neutral-400 hover:text-neutral-700 ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Toggle Checks */}
      <div className="space-y-2.5 pb-4 border-b border-neutral-100">
        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-neutral-800">
          <input
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="w-4 h-4 rounded text-[#B33928] focus:ring-[#B33928] accent-[#B33928]"
          />
          <span className="text-[#B33928] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>On Sale & Discounted Items</span>
          </span>
        </label>

        <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-neutral-800">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded text-[#C28E5C] focus:ring-[#C28E5C] accent-[#C28E5C]"
          />
          <span>In-Stock / Ready to Dispatch</span>
        </label>
      </div>

      {/* Categories */}
      <div className="space-y-2 pb-4 border-b border-neutral-100">
        <h4 className="font-semibold text-xs text-neutral-900 uppercase tracking-wider mb-2">
          Category
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
              selectedCategory === 'All'
                ? 'bg-[#FAF6F0] text-[#C28E5C] font-bold'
                : 'text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            <span>All Categories</span>
            {selectedCategory === 'All' && <Check className="w-3.5 h-3.5" />}
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
                selectedCategory.toLowerCase() === cat.name.toLowerCase()
                  ? 'bg-[#FAF6F0] text-[#C28E5C] font-bold'
                  : 'text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] text-neutral-400">
                {cat.productCount}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Shop by Room */}
      <div className="space-y-2 pb-4 border-b border-neutral-100">
        <h4 className="font-semibold text-xs text-neutral-900 uppercase tracking-wider mb-2">
          Room
        </h4>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedRoom('All')}
            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
              selectedRoom === 'All'
                ? 'bg-[#FAF6F0] text-[#C28E5C] font-bold'
                : 'text-neutral-600 hover:bg-neutral-50'
            }`}
          >
            <span>All Rooms</span>
            {selectedRoom === 'All' && <Check className="w-3.5 h-3.5" />}
          </button>

          {roomCategories.map((room) => (
            <button
              key={room.id}
              type="button"
              onClick={() => setSelectedRoom(room.name)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
                selectedRoom.toLowerCase() === room.name.toLowerCase()
                  ? 'bg-[#FAF6F0] text-[#C28E5C] font-bold'
                  : 'text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              <span>{room.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 pb-4 border-b border-neutral-100">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-xs text-neutral-900 uppercase tracking-wider">
            Price Range
          </h4>
          <span className="text-[11px] font-bold text-neutral-700">
            Up to Rs. {priceRange[1].toLocaleString()}
          </span>
        </div>

        <input
          type="range"
          min="5000"
          max="120000"
          step="5000"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-[#C28E5C] cursor-pointer"
        />

        <div className="flex items-center justify-between text-[11px] text-neutral-400">
          <span>Rs. 5,000</span>
          <span>Rs. 120,000+</span>
        </div>
      </div>

      {/* Material */}
      <div className="space-y-2 pb-4 border-b border-neutral-100">
        <h4 className="font-semibold text-xs text-neutral-900 uppercase tracking-wider mb-2">
          Material & Craft
        </h4>
        <div className="space-y-1">
          {materials.map((mat) => (
            <button
              key={mat}
              type="button"
              onClick={() => setSelectedMaterial(mat)}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${
                selectedMaterial === mat
                  ? 'bg-[#FAF6F0] text-[#C28E5C] font-bold'
                  : 'text-neutral-600 hover:bg-neutral-50'
              }`}
            >
              <span>{mat}</span>
              {selectedMaterial === mat && <Check className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
