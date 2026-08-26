import React, { useState } from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from './RatingStars';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  showCategory?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showCategory = true
}) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    navigateToProduct,
    setQuickViewProduct
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const isSaved = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1, undefined, undefined, true);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
      onClick={() => navigateToProduct(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with secondary hover transition */}
      <div className="relative aspect-[4/3.5] w-full overflow-hidden bg-[#F5F5F5]">
        <img
          src={product.primaryImage}
          alt={product.name}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
            isHovered && product.secondaryImage ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />

        {product.secondaryImage && (
          <img
            src={product.secondaryImage}
            alt={`${product.name} alternate view`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 ${
              isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            loading="lazy"
          />
        )}

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-red-600 text-white shadow-xs uppercase tracking-wider">
              -{product.discountPercent}% Off
            </span>
          )}
          {product.isNew && (
            <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-[#1E3A34] text-white shadow-xs uppercase tracking-wider">
              New
            </span>
          )}
          {product.isBestSeller && !product.isNew && product.discountPercent === 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold bg-[#D4A373] text-white shadow-xs uppercase tracking-wider">
              Best Seller
            </span>
          )}
        </div>

        {/* Wishlist & Quick View Floating Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          <button
            id={`wishlist-btn-${product.id}`}
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all duration-200 cursor-pointer ${
              isSaved
                ? 'bg-rose-50 text-rose-600 border border-rose-200'
                : 'bg-white/90 backdrop-blur-sm text-neutral-600 hover:text-[#1E3A34] hover:bg-white'
            }`}
          >
            <motion.div
              whileTap={{ scale: 0.8 }}
              animate={{ scale: isSaved ? [1, 1.25, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className="w-4 h-4"
                fill={isSaved ? 'currentColor' : 'none'}
                strokeWidth={2}
              />
            </motion.div>
          </button>

          <button
            id={`quickview-btn-${product.id}`}
            type="button"
            onClick={handleQuickView}
            aria-label="Quick view product details"
            className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm text-neutral-600 hover:text-[#1E3A34] hover:bg-white flex items-center justify-center shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100 hidden sm:flex cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add To Cart Button (Desktop Slide Up) */}
        <div className="absolute inset-x-3 bottom-3 z-10 transition-all duration-300 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
          <button
            id={`quick-add-${product.id}`}
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`w-full py-2.5 px-4 rounded-md font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition-all duration-200 cursor-pointer ${
              !product.inStock
                ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-700 text-white'
                : 'bg-[#1E3A34] hover:bg-[#152924] text-white active:scale-95'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Cart</span>
              </>
            ) : !product.inStock ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4">
        {/* Category and Stock */}
        <div className="flex items-center justify-between text-xs text-neutral-500 mb-1">
          {showCategory && (
            <span className="font-semibold text-neutral-400 hover:text-[#1E3A34] transition-colors uppercase tracking-widest text-[9px]">
              {product.category}
            </span>
          )}
          {product.inStock ? (
            <span className="text-emerald-700 font-medium text-[10px] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              In Stock
            </span>
          ) : (
            <span className="text-neutral-400 font-medium text-[10px]">
              Pre-order
            </span>
          )}
        </div>

        {/* Product Title */}
        <h3 className="font-heading font-bold text-neutral-900 text-sm truncate group-hover:text-[#1E3A34] transition-colors mb-1">
          {product.name}
        </h3>

        {/* Rating and Reviews */}
        <div className="mb-2">
          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="sm"
          />
        </div>

        {/* Pricing Block */}
        <div className="mt-auto pt-2 border-t border-gray-100 flex items-baseline justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-base text-[#1E3A34]">
                Rs. {product.currentPrice.toLocaleString()}
              </span>
              {product.originalPrice > product.currentPrice && (
                <span className="text-xs text-gray-400 line-through">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {product.originalPrice > product.currentPrice && (
              <span className="text-[10px] font-semibold text-emerald-700">
                Save Rs. {(product.originalPrice - product.currentPrice).toLocaleString()}
              </span>
            )}
          </div>

          {/* Mobile Direct Add Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label="Add to cart"
            className="sm:hidden p-2 rounded-md bg-[#1E3A34] text-white active:scale-90 transition-transform"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
