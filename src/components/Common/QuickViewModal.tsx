import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from './RatingStars';
import { X, Check, ShoppingBag, ShieldCheck, Truck, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    navigateToProduct,
    selectedCity,
    cityDetails
  } = useShop();

  const [selectedImage, setSelectedImage] = useState<number>(0);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isSaved = isInWishlist(product.id);
  const activeColor = selectedColor || product.colorOptions[0]?.name || 'Standard';
  const activeMaterial = selectedMaterial || product.materialOptions?.[0] || 'Standard';

  const handleAddToCart = () => {
    addToCart(product, quantity, activeColor, activeMaterial, true);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewProduct(null);
    }, 1200);
  };

  const handleViewFullDetails = () => {
    setQuickViewProduct(null);
    navigateToProduct(product);
  };

  return (
    <AnimatePresence>
      <div
        id="quick-view-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="quick-view-modal-content"
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-neutral-100 text-neutral-600 transition-colors shadow-sm"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Column */}
            <div className="p-6 bg-neutral-50 flex flex-col justify-between">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-neutral-200 shadow-inner">
                <img
                  src={product.galleryImages[selectedImage] || product.primaryImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discountPercent > 0 && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-[#B33928] text-white">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.galleryImages.length > 1 && (
                <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
                  {product.galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImage === idx
                          ? 'border-[#C28E5C] shadow-md ring-2 ring-[#C28E5C]/20'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-500 mb-1">
                  <span className="uppercase tracking-wider font-semibold text-[#A87445]">
                    {product.category}
                  </span>
                  <span className="font-mono text-neutral-400">SKU: {product.sku}</span>
                </div>

                <h2 className="font-heading font-bold text-xl sm:text-2xl text-neutral-900 mb-2">
                  {product.name}
                </h2>

                <div className="flex items-center gap-3 mb-4">
                  <RatingStars
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    showNumber
                    size="sm"
                  />
                  <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                    {product.inStock ? 'Ready to Dispatch' : 'Made to Order'}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-4 pb-4 border-b border-neutral-100">
                  <span className="font-heading font-bold text-2xl text-neutral-900">
                    Rs. {product.currentPrice.toLocaleString()}
                  </span>
                  {product.originalPrice > product.currentPrice && (
                    <>
                      <span className="text-sm text-neutral-400 line-through">
                        Rs. {product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-semibold text-[#B33928] bg-rose-50 px-2 py-0.5 rounded">
                        Save Rs. {(product.originalPrice - product.currentPrice).toLocaleString()}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 mb-4 line-clamp-2 leading-relaxed">
                  {product.shortDescription}
                </p>

                {/* Color Selection */}
                {product.colorOptions && product.colorOptions.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                      Finish / Color:{' '}
                      <span className="text-neutral-900 font-normal">{activeColor}</span>
                    </label>
                    <div className="flex items-center gap-2">
                      {product.colorOptions.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          title={c.name}
                          className={`w-7 h-7 rounded-full border-2 transition-transform ${
                            activeColor === c.name
                              ? 'border-[#C28E5C] scale-110 shadow-sm'
                              : 'border-neutral-200 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Delivery Checker Snippet */}
                <div className="p-3 bg-[#FAF8F5] rounded-xl border border-neutral-200/80 mb-5 flex items-center gap-3 text-xs text-neutral-700">
                  <Truck className="w-5 h-5 text-[#C28E5C] shrink-0" />
                  <div>
                    <span className="font-semibold text-neutral-900">
                      Delivery to {selectedCity}:
                    </span>{' '}
                    <span>{cityDetails.estimateDays} • </span>
                    <span className="text-emerald-700 font-medium">Free Above Rs. 15,000</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  {/* Quantity */}
                  <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 text-neutral-600 hover:bg-neutral-100 text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 py-2 text-sm font-semibold text-neutral-900 min-w-[2rem] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 text-neutral-600 hover:bg-neutral-100 text-sm font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#C28E5C] hover:bg-[#A87445] text-white active:scale-95'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>

                  {/* Wishlist */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className={`p-3 rounded-xl border transition-colors ${
                      isSaved
                        ? 'bg-rose-50 border-rose-200 text-rose-600'
                        : 'border-neutral-300 hover:border-neutral-400 text-neutral-600'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleViewFullDetails}
                  className="w-full text-center text-xs font-semibold text-[#A87445] hover:text-[#8C5D33] py-1.5 flex items-center justify-center gap-1 group"
                >
                  <span>View Complete Specifications & Customer Reviews</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
