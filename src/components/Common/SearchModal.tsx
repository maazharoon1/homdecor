import React, { useState, useEffect, useRef } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { Search, X, TrendingUp, ArrowRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    navigateToProduct,
    navigateToShopWithFilter
  } = useShop();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery('');
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const popularSearches = [
    'Oslo 3-Seater Sofa',
    'Hydraulic Bed',
    'Haven Velvet Chair',
    'Sheesham Dining Table',
    'Forma Writing Desk',
    'Fluted Coffee Table',
    'Shoe Cabinet'
  ];

  const filteredProducts = query.trim() === ''
    ? []
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.room.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsSearchModalOpen(false);
      navigateToShopWithFilter({ search: query });
    }
  };

  const handlePopularClick = (term: string) => {
    setQuery(term);
    setIsSearchModalOpen(false);
    navigateToShopWithFilter({ search: term });
  };

  return (
    <AnimatePresence>
      <div
        id="search-modal-overlay"
        className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsSearchModalOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          id="search-modal-dialog"
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Header */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center px-5 py-4 border-b border-neutral-100 bg-[#FAF9F6]"
          >
            <Search className="w-5 h-5 text-neutral-400 shrink-0 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modern sofas, beds, dining sets, coffee tables..."
              className="w-full bg-transparent text-neutral-900 placeholder-neutral-400 text-base sm:text-lg focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 mr-2"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsSearchModalOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-200/70 hover:bg-neutral-200 text-neutral-700 transition-colors"
            >
              ESC
            </button>
          </form>

          {/* Search Content */}
          <div className="p-5 max-h-[70vh] overflow-y-auto">
            {query.trim() === '' ? (
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  <TrendingUp className="w-4 h-4 text-[#C28E5C]" />
                  <span>Popular Searches in Pakistan</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => handlePopularClick(term)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-100 hover:bg-[#C28E5C] hover:text-white text-neutral-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  Featured Categories
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['Sofas & Couches', 'Beds', 'Dining Tables', 'Office Furniture'].map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setIsSearchModalOpen(false);
                          navigateToShopWithFilter({ category: cat });
                        }}
                        className="p-3 rounded-xl border border-neutral-100 hover:border-[#C28E5C] bg-[#FAF8F5] text-left transition-colors group"
                      >
                        <p className="text-xs font-bold text-neutral-800 group-hover:text-[#A87445]">
                          {cat}
                        </p>
                      </button>
                    )
                  )}
                </div>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  <span>Matching Furniture & Home Products</span>
                  <span className="text-[#A87445]">
                    {filteredProducts.length} Results
                  </span>
                </div>
                <div className="divide-y divide-neutral-100">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => navigateToProduct(p)}
                      className="py-3 flex items-center gap-3.5 hover:bg-neutral-50 rounded-xl px-2 cursor-pointer transition-colors"
                    >
                      <img
                        src={p.primaryImage}
                        alt={p.name}
                        className="w-14 h-14 rounded-lg object-cover bg-neutral-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#C28E5C]">
                            {p.category}
                          </span>
                          {p.discountPercent > 0 && (
                            <span className="text-[10px] font-bold text-[#B33928] bg-rose-50 px-1.5 py-0.2 rounded">
                              {p.discountPercent}% OFF
                            </span>
                          )}
                        </div>
                        <h4 className="font-heading font-semibold text-sm text-neutral-900 truncate">
                          {p.name}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-neutral-500">
                          <span className="font-bold text-neutral-900">
                            Rs. {p.currentPrice.toLocaleString()}
                          </span>
                          {p.originalPrice > p.currentPrice && (
                            <span className="line-through text-neutral-400">
                              Rs. {p.originalPrice.toLocaleString()}
                            </span>
                          )}
                          <span className="flex items-center gap-0.5 text-amber-600 font-medium">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            {p.rating}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 text-center">
                  <button
                    onClick={handleSearchSubmit}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A87445] hover:text-[#8C5D33]"
                  >
                    <span>View all matching items in catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-sm font-semibold text-neutral-800 mb-1">
                  No products found for "{query}"
                </p>
                <p className="text-xs text-neutral-500 mb-4">
                  Try checking for spelling or searching by category like "Sofa", "Chair", or "Table".
                </p>
                <button
                  onClick={() => {
                    setIsSearchModalOpen(false);
                    navigateToShopWithFilter();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#C28E5C] text-white"
                >
                  Browse Full Catalog
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
