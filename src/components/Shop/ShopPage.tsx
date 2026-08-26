import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import { FilterSidebar } from './FilterSidebar';
import {
  SlidersHorizontal,
  ChevronDown,
  X,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Home
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ShopPage: React.FC = () => {
  const {
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    selectedRoomFilter,
    setSelectedRoomFilter,
    searchQuery,
    setSearchQuery,
    setCurrentPage
  } = useShop();

  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 120000]);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [onSaleOnly, setOnSaleOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (
        selectedCategoryFilter !== 'All' &&
        product.category.toLowerCase() !== selectedCategoryFilter.toLowerCase()
      ) {
        return false;
      }

      // Room filter
      if (
        selectedRoomFilter !== 'All' &&
        product.room.toLowerCase() !== selectedRoomFilter.toLowerCase()
      ) {
        return false;
      }

      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesCategory = product.category.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesRoom = product.room.toLowerCase().includes(q);
        if (!matchesName && !matchesCategory && !matchesDesc && !matchesRoom) {
          return false;
        }
      }

      // Price range
      if (product.currentPrice > priceRange[1]) {
        return false;
      }

      // In stock
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // On sale
      if (onSaleOnly && product.discountPercent === 0) {
        return false;
      }

      // Material
      if (selectedMaterial !== 'All') {
        const primaryMat = product.specifications?.material || '';
        if (
          !primaryMat.toLowerCase().includes(selectedMaterial.toLowerCase()) &&
          !product.materialOptions?.some((m) =>
            m.toLowerCase().includes(selectedMaterial.toLowerCase())
          )
        ) {
          return false;
        }
      }

      return true;
    });
  }, [
    selectedCategoryFilter,
    selectedRoomFilter,
    searchQuery,
    priceRange,
    inStockOnly,
    onSaleOnly,
    selectedMaterial
  ]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.currentPrice - b.currentPrice);
      case 'price-desc':
        return list.sort((a, b) => b.currentPrice - a.currentPrice);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'discount':
        return list.sort((a, b) => b.discountPercent - a.discountPercent);
      case 'featured':
      default:
        return list.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }
  }, [filteredProducts, sortBy]);

  const resetAllFilters = () => {
    setSelectedCategoryFilter('All');
    setSelectedRoomFilter('All');
    setSelectedMaterial('All');
    setPriceRange([0, 120000]);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategoryFilter !== 'All' ||
    selectedRoomFilter !== 'All' ||
    selectedMaterial !== 'All' ||
    priceRange[1] < 120000 ||
    inStockOnly ||
    onSaleOnly ||
    searchQuery.trim() !== '';

  return (
    <div id="shop-catalog-page" className="bg-[#FAF9F6] min-h-screen pb-16">
      {/* Breadcrumb Header */}
      <div className="bg-white border-b border-neutral-200/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-neutral-500">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <span>/</span>
          <span className="font-semibold text-neutral-900">
            {selectedCategoryFilter !== 'All'
              ? selectedCategoryFilter
              : selectedRoomFilter !== 'All'
              ? selectedRoomFilter
              : 'All Furniture'}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Page Title & Count Banner */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900 tracking-tight">
              {selectedCategoryFilter !== 'All'
                ? selectedCategoryFilter
                : selectedRoomFilter !== 'All'
                ? `${selectedRoomFilter} Collection`
                : searchQuery
                ? `Search: "${searchQuery}"`
                : 'Furniture & Living Collection'}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Showing {sortedProducts.length} handcrafted pieces • Free nationwide delivery on orders over Rs. 15,000
            </p>
          </div>

          {/* Controls Bar: Mobile filter button & Sort selector */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs font-bold text-neutral-800 shadow-2xs"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#C28E5C]" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-[#B33928]" />
              )}
            </button>

            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-neutral-300 shadow-2xs">
              <span className="text-xs text-neutral-400 font-medium whitespace-nowrap">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-semibold text-neutral-800 focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured / Best Sellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Savings (% OFF)</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-white rounded-xl border border-neutral-200/80">
            <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
              Active:
            </span>

            {selectedCategoryFilter !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF6F0] text-[#A87445] border border-[#EEDFCB]">
                <span>Category: {selectedCategoryFilter}</span>
                <button
                  onClick={() => setSelectedCategoryFilter('All')}
                  className="hover:text-neutral-900"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {selectedRoomFilter !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF6F0] text-[#A87445] border border-[#EEDFCB]">
                <span>Room: {selectedRoomFilter}</span>
                <button
                  onClick={() => setSelectedRoomFilter('All')}
                  className="hover:text-neutral-900"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800">
                <span>Keyword: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-neutral-900">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {onSaleOnly && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-[#B33928] border border-rose-200">
                <span>On Sale Only</span>
                <button onClick={() => setOnSaleOnly(false)} className="hover:text-neutral-900">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {inStockOnly && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span>In Stock Only</span>
                <button onClick={() => setInStockOnly(false)} className="hover:text-neutral-900">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            {priceRange[1] < 120000 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800">
                <span>Under Rs. {priceRange[1].toLocaleString()}</span>
                <button onClick={() => setPriceRange([0, 120000])} className="hover:text-neutral-900">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}

            <button
              onClick={resetAllFilters}
              className="text-xs font-bold text-neutral-500 hover:text-neutral-800 underline ml-auto"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs h-fit sticky top-24">
            <FilterSidebar
              selectedCategory={selectedCategoryFilter}
              setSelectedCategory={setSelectedCategoryFilter}
              selectedRoom={selectedRoomFilter}
              setSelectedRoom={setSelectedRoomFilter}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              inStockOnly={inStockOnly}
              setInStockOnly={setInStockOnly}
              onSaleOnly={onSaleOnly}
              setOnSaleOnly={setOnSaleOnly}
              selectedMaterial={selectedMaterial}
              setSelectedMaterial={setSelectedMaterial}
              resetAllFilters={resetAllFilters}
            />
          </aside>

          {/* Products Grid */}
          <main className="lg:col-span-9">
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-neutral-200/80 shadow-2xs">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF6F0] text-[#C28E5C] flex items-center justify-center mx-auto mb-4">
                  <SlidersHorizontal className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-bold text-xl text-neutral-900 mb-2">
                  No Furniture Matches Your Selected Filters
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mb-6">
                  Try adjusting your price range, clearing category filters, or searching for other interior styles.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="px-6 py-3 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-xs sm:text-sm transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <FilterSidebar
                selectedCategory={selectedCategoryFilter}
                setSelectedCategory={setSelectedCategoryFilter}
                selectedRoom={selectedRoomFilter}
                setSelectedRoom={setSelectedRoomFilter}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                inStockOnly={inStockOnly}
                setInStockOnly={setInStockOnly}
                onSaleOnly={onSaleOnly}
                setOnSaleOnly={setOnSaleOnly}
                selectedMaterial={selectedMaterial}
                setSelectedMaterial={setSelectedMaterial}
                resetAllFilters={resetAllFilters}
                isMobileDrawer
                onCloseMobile={() => setIsMobileFilterOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
