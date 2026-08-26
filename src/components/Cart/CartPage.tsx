import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { products } from '../../data/products';
import { ProductCard } from '../Common/ProductCard';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Truck,
  ShieldCheck,
  Tag,
  X,
  Check,
  Home,
  ChevronRight
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    appliedCoupon,
    couponCodeInput,
    setCouponCodeInput,
    applyCoupon,
    removeCoupon,
    freeDeliveryThreshold,
    amountNeededForFreeDelivery,
    setCurrentPage,
    navigateToProduct
  } = useShop();

  const [couponError, setCouponError] = useState('');

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeDeliveryThreshold) * 100)
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    const res = applyCoupon(couponCodeInput);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError('');
    }
  };

  // Cross sell items
  const suggestedItems = products.slice(0, 3);

  return (
    <div id="cart-full-page" className="bg-[#FAF9F6] min-h-screen pb-20">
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
          <span className="font-semibold text-neutral-900">Your Shopping Cart</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 mb-2">
          Your Shopping Cart
        </h1>
        <p className="text-xs sm:text-sm text-neutral-500 mb-8">
          Review your furniture items, apply discount vouchers, and proceed to checkout.
        </p>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Items Column */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Delivery Meter Card */}
              <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-800 mb-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#C28E5C]" />
                    {amountNeededForFreeDelivery > 0 ? (
                      <span>
                        Add{' '}
                        <strong className="text-neutral-900">
                          Rs. {amountNeededForFreeDelivery.toLocaleString()}
                        </strong>{' '}
                        more to qualify for <strong>Free Delivery</strong>
                      </span>
                    ) : (
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <Check className="w-4 h-4" />
                        You've unlocked Free Nationwide Shipping!
                      </span>
                    )}
                  </div>
                  <span className="text-neutral-500">{progressPercent}%</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C28E5C] rounded-full transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items List Card */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-2xs overflow-hidden divide-y divide-neutral-100">
                {cart.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    {/* Left: Thumbnail & Details */}
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        onClick={() => navigateToProduct(item.product)}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-neutral-100 shrink-0 cursor-pointer"
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#C28E5C]">
                          {item.product.category}
                        </span>
                        <h3
                          onClick={() => navigateToProduct(item.product)}
                          className="font-heading font-bold text-sm sm:text-base text-neutral-900 hover:text-[#A87445] cursor-pointer truncate"
                        >
                          {item.product.name}
                        </h3>
                        <div className="text-xs text-neutral-500 mt-1">
                          Finish: <span className="font-semibold text-neutral-800">{item.selectedColor}</span> • Material: <span className="font-semibold text-neutral-800">{item.selectedMaterial}</span>
                        </div>
                        <div className="text-xs font-semibold text-neutral-900 mt-1 sm:hidden">
                          Rs. {item.product.currentPrice.toLocaleString()} each
                        </div>
                      </div>
                    </div>

                    {/* Right: Quantity Stepper, Line Total, Remove */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-neutral-100">
                      <div className="flex items-center border border-neutral-300 rounded-xl bg-neutral-50 overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-200 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 py-1.5 text-xs font-bold text-neutral-900 min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-200 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-heading font-extrabold text-sm sm:text-base text-neutral-900 block">
                          Rs. {(item.product.currentPrice * item.quantity).toLocaleString()}
                        </span>
                        {item.product.originalPrice > item.product.currentPrice && (
                          <span className="text-[11px] text-neutral-400 line-through">
                            Rs. {(item.product.originalPrice * item.quantity).toLocaleString()}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 rounded-xl text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Remove from cart"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping Link */}
              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage('shop')}
                  className="text-xs sm:text-sm font-bold text-[#A87445] hover:text-[#8C5D33] flex items-center gap-1.5"
                >
                  <span>← Continue Shopping Furniture</span>
                </button>
              </div>
            </div>

            {/* Right Summary Column */}
            <div className="lg:col-span-4 space-y-6">
              {/* Order Summary Box */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-4">
                <h3 className="font-heading font-bold text-base text-neutral-900 pb-3 border-b border-neutral-100">
                  Order Summary
                </h3>

                {/* Calculation Rows */}
                <div className="space-y-2.5 text-xs sm:text-sm text-neutral-600">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">
                      Rs. {subtotal.toLocaleString()}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex items-center justify-between text-[#B33928]">
                      <span>Voucher Discount ({appliedCoupon?.code})</span>
                      <span className="font-semibold">
                        - Rs. {discountAmount.toLocaleString()}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span>Nationwide Shipping</span>
                    <span className="font-semibold text-neutral-900">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-700 font-bold uppercase">
                          Free
                        </span>
                      ) : (
                        `Rs. ${deliveryFee.toLocaleString()}`
                      )}
                    </span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                  <div>
                    <span className="font-heading font-bold text-sm text-neutral-900 block">
                      Grand Total
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      Includes all PKR duties & GST
                    </span>
                  </div>
                  <span className="font-heading font-extrabold text-2xl text-neutral-900">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>

                {/* Coupon Input Box */}
                <div className="pt-3 border-t border-neutral-100">
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Promo Code / Voucher
                  </label>

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                      <div className="flex items-center gap-2 text-emerald-800 font-bold">
                        <Tag className="w-4 h-4 text-emerald-600" />
                        <span>{appliedCoupon.code} Applied</span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponCodeInput}
                          onChange={(e) => setCouponCodeInput(e.target.value)}
                          placeholder="e.g. GHAR10"
                          className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 text-xs uppercase font-medium focus:outline-none focus:border-[#C28E5C]"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && (
                        <p className="text-[11px] text-rose-600">{couponError}</p>
                      )}
                      <p className="text-[10px] text-neutral-400">
                        Try <strong>GHAR10</strong> (10% Off) or <strong>WELCOME1000</strong>
                      </p>
                    </form>
                  )}
                </div>

                {/* Proceed Button */}
                <button
                  type="button"
                  onClick={() => setCurrentPage('checkout')}
                  className="w-full py-4 rounded-2xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Trust Guarantee */}
                <div className="pt-2 text-center text-[11px] text-neutral-500 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Cash on Delivery & Bank Transfer Accepted</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-16 text-center border border-neutral-200/80 shadow-2xs max-w-lg mx-auto">
            <div className="w-20 h-20 rounded-full bg-[#FAF6F0] text-[#C28E5C] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-neutral-900 mb-2">
              Your Cart is Currently Empty
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6">
              Browse through our collection of premium handcrafted sofas, dining sets, beds, and home accessories.
            </p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-6 py-3.5 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-xs sm:text-sm shadow-md"
            >
              Browse Furniture Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
