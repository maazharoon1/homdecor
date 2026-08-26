import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../Common/ProductCard';
import { Heart, ShoppingBag, ArrowRight, Trash2, Home, ChevronRight } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, moveWishlistToCart, setCurrentPage } = useShop();

  return (
    <div id="wishlist-page" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-neutral-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-neutral-500">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-neutral-900">Your Wishlist</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900">
              Saved For Later ({wishlist.length})
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Keep track of your favorite furniture pieces, compare styles, and move them to your cart when ready.
            </p>
          </div>

          {wishlist.length > 0 && (
            <button
              onClick={() => setCurrentPage('shop')}
              className="text-xs sm:text-sm font-bold text-[#A87445] hover:text-[#8C5D33] flex items-center gap-1 self-start sm:self-auto"
            >
              <span>Explore More Furniture</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {wishlist.map((item) => (
              <div key={item.productId} className="flex flex-col">
                <ProductCard product={item.product} />
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => moveWishlistToCart(item.product)}
                    className="flex-1 py-2 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.productId)}
                    className="p-2 rounded-xl border border-neutral-300 hover:border-rose-300 hover:bg-rose-50 text-neutral-500 hover:text-rose-600 transition-colors"
                    title="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 text-center border border-neutral-200/80 shadow-2xs max-w-lg mx-auto">
            <div className="w-20 h-20 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10" />
            </div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-neutral-900 mb-2">
              Your Wishlist is Empty
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6 leading-relaxed">
              Click the heart icon on any sofa, bed, or table to save it here for later consideration.
            </p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-6 py-3.5 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-xs sm:text-sm shadow-md"
            >
              Explore Living & Bedroom Collections
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
