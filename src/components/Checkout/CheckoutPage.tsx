import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { pakistaniCities } from '../../data/content';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Building2,
  Phone,
  CheckCircle2,
  Lock,
  ArrowRight,
  Home,
  ChevronRight,
  Wallet
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    appliedCoupon,
    placeOrder,
    setCurrentPage,
    selectedCity,
    setSelectedCity,
    cityDetails
  } = useShop();

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [province, setProvince] = useState('Punjab');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank_transfer' | 'card' | 'jazzcash'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const provinces = [
    'Punjab',
    'Sindh',
    'Khyber Pakhtunkhwa',
    'Islamabad Capital Territory',
    'Balochistan',
    'Azad Jammu & Kashmir',
    'Gilgit-Baltistan'
  ];

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto py-20 px-4 text-center">
        <h2 className="font-heading font-bold text-xl text-neutral-900 mb-2">
          Your cart is empty
        </h2>
        <p className="text-xs text-neutral-500 mb-6">
          Please add items to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => setCurrentPage('shop')}
          className="px-6 py-3 rounded-xl bg-[#C28E5C] text-white font-bold text-xs"
        >
          Explore Furniture Catalog
        </button>
      </div>
    );
  }

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) return;

    setIsSubmitting(true);

    setTimeout(() => {
      placeOrder({
        items: [...cart],
        customerName: fullName,
        phone,
        email: email || 'customer@gharhaus.pk',
        city: selectedCity,
        address: `${address}${landmark ? `, Near: ${landmark}` : ''}`,
        paymentMethod:
          paymentMethod === 'cod'
            ? 'Cash on Delivery (COD)'
            : paymentMethod === 'bank_transfer'
            ? 'Direct Bank Transfer / Raast'
            : paymentMethod === 'card'
            ? 'Credit / Debit Card'
            : 'JazzCash / EasyPaisa',
        subtotal,
        discount: discountAmount,
        shippingFee: deliveryFee,
        total,
        couponCode: appliedCoupon?.code
      });
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div id="checkout-container" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumb Header */}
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
          <button
            onClick={() => setCurrentPage('cart')}
            className="hover:text-neutral-900"
          >
            Cart
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-neutral-900">Secure Checkout</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex items-center gap-2 mb-2">
          <Lock className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
            256-Bit SSL Encrypted Checkout
          </span>
        </div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 mb-8">
          Complete Your Order
        </h1>

        <form onSubmit={handleSubmitOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Customer & Delivery Details */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Contact Information */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <h3 className="font-heading font-bold text-base text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <span>Customer & Contact Information</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Bilal Ahmed"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-1234567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    />
                    <span className="text-[10px] text-neutral-400 mt-1 block">
                      Required for courier dispatch confirmation call
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Email Address (For Invoice & Tracking)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="bilal@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                  />
                </div>
              </div>

              {/* 2. Delivery Address in Pakistan */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <h3 className="font-heading font-bold text-base text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <span>Doorstep Delivery Address</span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Province *
                    </label>
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    >
                      {provinces.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      City / District *
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    >
                      {pakistaniCities.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} ({c.province})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Street Address / House or Apartment # / Phase / Block *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. House 42, Street 7, Block B, DHA Phase 5 / Gulberg"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Nearest Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g. Near Jalal Sons / Main Mosque"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Delivery Instructions
                    </label>
                    <input
                      type="text"
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      placeholder="e.g. Call before arrival, 2nd floor"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm focus:outline-none focus:border-[#C28E5C] bg-[#FAF9F6]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <h3 className="font-heading font-bold text-base text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-xs font-bold flex items-center justify-center">
                      3
                    </span>
                    <span>Select Payment Method</span>
                  </h3>
                </div>

                <div className="space-y-3">
                  {/* COD */}
                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#C28E5C] bg-[#FAF6F0]'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 accent-[#C28E5C]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-neutral-900">
                          Cash on Delivery (COD)
                        </span>
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Most Popular
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Pay cash to the delivery rider when your parcel arrives. You can inspect parcel packaging before payment.
                      </p>
                    </div>
                  </label>

                  {/* Bank Transfer / Raast */}
                  <label
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-[#C28E5C] bg-[#FAF6F0]'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'bank_transfer'}
                      onChange={() => setPaymentMethod('bank_transfer')}
                      className="mt-1 accent-[#C28E5C]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-neutral-900">
                          Direct Bank Transfer / Raast ID
                        </span>
                        <Building2 className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Transfer to our corporate account (Meezan Bank / HBL / Raast ID). Order confirmed immediately upon sharing screenshot.
                      </p>
                      {paymentMethod === 'bank_transfer' && (
                        <div className="mt-3 p-3 bg-white rounded-xl border border-neutral-200 text-xs space-y-1 font-mono text-neutral-700">
                          <p><strong>Bank:</strong> Meezan Bank Ltd (Gulberg Branch)</p>
                          <p><strong>Title:</strong> GharHaus Furnishing Pvt Ltd</p>
                          <p><strong>IBAN:</strong> PK89MEZN0001092837482910</p>
                          <p><strong>Raast ID:</strong> 03000442742</p>
                        </div>
                      )}
                    </div>
                  </label>

                  {/* Card */}
                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#C28E5C] bg-[#FAF6F0]'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="mt-1 accent-[#C28E5C]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-neutral-900">
                          Debit / Credit Card (Visa / Mastercard)
                        </span>
                        <CreditCard className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Secure Pakistani & International card gateway powered by 3D-Secure OTP.
                      </p>
                    </div>
                  </label>

                  {/* JazzCash / EasyPaisa */}
                  <label
                    onClick={() => setPaymentMethod('jazzcash')}
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'jazzcash'
                        ? 'border-[#C28E5C] bg-[#FAF6F0]'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'jazzcash'}
                      onChange={() => setPaymentMethod('jazzcash')}
                      className="mt-1 accent-[#C28E5C]"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-neutral-900">
                          JazzCash / EasyPaisa Mobile Wallet
                        </span>
                        <Wallet className="w-4 h-4 text-neutral-400" />
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Quick mobile account transfer via wallet PIN or merchant QR scan.
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Order Summary Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-4 sticky top-24">
                <h3 className="font-heading font-bold text-base text-neutral-900 pb-3 border-b border-neutral-100">
                  Your Order Breakdown ({cart.reduce((s, i) => s + i.quantity, 0)} Items)
                </h3>

                {/* Items Mini List */}
                <div className="max-h-64 overflow-y-auto divide-y divide-neutral-100 pr-1 space-y-2">
                  {cart.map((item) => (
                    <div key={item.id} className="pt-2 flex items-center gap-3">
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-xl object-cover bg-neutral-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading font-semibold text-xs text-neutral-900 truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] text-neutral-500">
                          Qty: {item.quantity} • {item.selectedColor}
                        </span>
                      </div>
                      <span className="font-bold text-xs text-neutral-900">
                        Rs. {(item.product.currentPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing summary */}
                <div className="space-y-2 pt-3 border-t border-neutral-100 text-xs text-neutral-600">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">
                      Rs. {subtotal.toLocaleString()}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex items-center justify-between text-[#B33928]">
                      <span>Discount ({appliedCoupon?.code})</span>
                      <span className="font-semibold">
                        - Rs. {discountAmount.toLocaleString()}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span>Delivery to {selectedCity}</span>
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

                {/* Total */}
                <div className="pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                  <span className="font-heading font-bold text-base text-neutral-900">
                    Grand Total
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-neutral-900">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Placing Your Order...</span>
                  ) : (
                    <>
                      <span>Confirm & Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-[11px] text-neutral-500 text-center space-y-1 pt-1">
                  <p>🔒 By clicking Place Order, you agree to our 7-day return policy.</p>
                  <p className="text-emerald-700 font-semibold">
                    Delivery Estimate: {cityDetails.estimateDays} in {selectedCity}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
