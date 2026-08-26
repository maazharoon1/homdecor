import React from 'react';
import { useShop } from '../../context/ShopContext';
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Truck,
  Sparkles,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    subtotal,
    freeDeliveryThreshold,
    amountNeededForFreeDelivery,
    setCurrentPage,
    navigateToProduct
  } = useShop();

  if (!isCartDrawerOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeDeliveryThreshold) * 100)
  );

  const handleGoToCheckout = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('checkout');
  };

  const handleGoToCart = () => {
    setIsCartDrawerOpen(false);
    setCurrentPage('cart');
  };

  return (
    <AnimatePresence>
      <div
        id="cart-drawer-backdrop"
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
        onClick={() => setIsCartDrawerOpen(false)}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          id="cart-drawer-panel"
          className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1E3A34]" />
              <h3 className="font-heading font-bold text-base text-[#1E3A34]">
                Your Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter */}
          <div className="p-3.5 bg-[#FAF6F0] border-b border-[#EEDFCB] text-xs">
            <div className="flex items-center justify-between mb-1.5 font-semibold text-neutral-800">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#1E3A34]" />
                {amountNeededForFreeDelivery > 0 ? (
                  <span>
                    Add <strong>Rs. {amountNeededForFreeDelivery.toLocaleString()}</strong> for Free Delivery
                  </span>
                ) : (
                  <span className="text-emerald-800 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-[#D4A373]" />
                    You unlocked Free Nationwide Delivery!
                  </span>
                )}
              </span>
              <span className="text-neutral-500 font-bold">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1E3A34] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 divide-y divide-gray-100">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div key={item.id} className="py-3.5 flex gap-3">
                  {/* Thumbnail */}
                  <img
                    src={item.product.primaryImage}
                    alt={item.product.name}
                    className="w-18 h-18 rounded-lg object-cover bg-[#F5F5F5] shrink-0 cursor-pointer border border-gray-100"
                    onClick={() => {
                      setIsCartDrawerOpen(false);
                      navigateToProduct(item.product);
                    }}
                  />

                  {/* Item info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            setIsCartDrawerOpen(false);
                            navigateToProduct(item.product);
                          }}
                          className="font-heading font-bold text-xs text-neutral-900 truncate hover:text-[#1E3A34] cursor-pointer"
                        >
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-rose-600 p-0.5 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        {item.selectedColor} • {item.selectedMaterial}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-gray-200 rounded bg-[#F5F5F5] overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity - 1)
                          }
                          className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-200 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-bold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.id, item.quantity + 1)
                          }
                          className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-200 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <span className="font-heading font-bold text-xs text-[#1E3A34]">
                        Rs. {(item.product.currentPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-heading font-bold text-base text-[#1E3A34]">
                  Your cart is empty
                </h4>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  Looks like you haven't added any handcrafted furniture to your cart yet.
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    setCurrentPage('shop');
                  }}
                  className="px-6 py-2.5 rounded-md bg-[#1E3A34] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#152924] cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer Checkout Summary */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-gray-100 bg-[#FDFBF9] space-y-3">
              <div className="flex items-center justify-between text-xs text-neutral-600">
                <span>Subtotal</span>
                <span className="font-heading font-bold text-base text-[#1E3A34]">
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <p className="text-[11px] text-neutral-400">
                Taxes, vouchers & city shipping calculated during checkout.
              </p>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleGoToCheckout}
                  className="w-full py-3.5 rounded-md bg-[#1E3A34] hover:bg-[#152924] text-white font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleGoToCart}
                  className="w-full py-2.5 rounded-md border border-[#1E3A34] hover:bg-neutral-100 text-[#1E3A34] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  View Full Cart & Apply Coupon
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
