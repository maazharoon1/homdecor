import React from 'react';
import { useShop } from '../../context/ShopContext';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Phone,
  Printer,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Clock,
  Home
} from 'lucide-react';

export const OrderConfirmationPage: React.FC = () => {
  const { lastPlacedOrder, setCurrentPage } = useShop();

  // Fallback demo order if directly accessed
  const order = lastPlacedOrder || {
    orderId: 'ord-sample',
    orderNumber: 'GH-74291',
    createdAt: new Date().toISOString(),
    customerName: 'Bilal Ahmed',
    phone: '0300-1234567',
    email: 'bilal@gmail.com',
    city: 'Lahore',
    address: 'House 42, Street 7, Block B, Phase 5 DHA, Lahore',
    paymentMethod: 'Cash on Delivery (COD)',
    items: [],
    subtotal: 74999,
    discount: 0,
    shippingFee: 0,
    total: 74999,
    trackingNumber: 'TRX-PK-98241284',
    status: 'placed' as const
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="order-confirmation-container" className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Success Card Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200/80 shadow-sm text-center space-y-4 mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <span>Order Successfully Placed</span>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900">
            Thank You, {order.customerName}!
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
            Your furniture order has been received. Our dispatch logistics representative will call your number (<strong>{order.phone}</strong>) within 2-4 hours to confirm your delivery address and schedule assembly.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <div className="px-4 py-2 rounded-xl bg-neutral-100 text-xs text-neutral-800 font-mono">
              Order No: <strong className="text-neutral-900">{order.orderNumber}</strong>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#FAF6F0] border border-[#EEDFCB] text-xs text-[#A87445] font-mono">
              Tracking ID: <strong>{order.trackingNumber}</strong>
            </div>
          </div>
        </div>

        {/* Live Delivery Tracker Timeline */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm mb-6 space-y-6">
          <h3 className="font-heading font-bold text-base text-neutral-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#C28E5C]" />
            <span>Order Fulfillment Timeline</span>
          </h3>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {/* Step 1 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900">Order Placed</h4>
                  <span className="text-[10px] text-neutral-500">Received in system</span>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2">
                <div className="w-10 h-10 rounded-full bg-[#C28E5C] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm animate-pulse">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900">Phone Verification</h4>
                  <span className="text-[10px] text-[#A87445] font-semibold">In Progress</span>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 opacity-60">
                <div className="w-10 h-10 rounded-full bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold text-xs shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900">Packing & QC</h4>
                  <span className="text-[10px] text-neutral-500">Bubble wrap freight</span>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 opacity-60">
                <div className="w-10 h-10 rounded-full bg-neutral-200 text-neutral-600 flex items-center justify-center font-bold text-xs shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-xs text-neutral-900">Doorstep Delivery</h4>
                  <span className="text-[10px] text-neutral-500">Pay on delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Details & Summary Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
            <h3 className="font-heading font-bold text-base text-neutral-900">
              Order Receipt & Details
            </h3>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-semibold text-neutral-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-neutral-600">
            <div>
              <h4 className="font-bold text-neutral-900 uppercase tracking-wider mb-2">
                Delivery Details
              </h4>
              <p className="font-semibold text-neutral-900">{order.customerName}</p>
              <p>{order.address}</p>
              <p className="font-semibold text-neutral-900 mt-1">City: {order.city}</p>
              <p className="flex items-center gap-1 mt-1">
                <Phone className="w-3.5 h-3.5 text-neutral-400" />
                <span>{order.phone}</span>
              </p>
            </div>

            <div>
              <h4 className="font-bold text-neutral-900 uppercase tracking-wider mb-2">
                Payment Info
              </h4>
              <p>
                Method: <strong>{order.paymentMethod}</strong>
              </p>
              <p>
                Status: <span className="text-amber-700 font-bold">Pending Delivery</span>
              </p>
              <p className="text-[11px] text-neutral-400 mt-2">
                Please keep exact cash ready upon delivery rider arrival.
              </p>
            </div>
          </div>

          {/* Items breakdown if present */}
          {order.items && order.items.length > 0 && (
            <div className="pt-4 border-t border-neutral-100">
              <h4 className="font-bold text-xs text-neutral-900 uppercase tracking-wider mb-3">
                Purchased Furniture Items
              </h4>
              <div className="divide-y divide-neutral-100">
                {order.items.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.primaryImage}
                        alt=""
                        className="w-10 h-10 rounded-lg object-cover bg-neutral-100"
                      />
                      <div>
                        <p className="font-bold text-neutral-900">{item.product.name}</p>
                        <p className="text-neutral-500 text-[11px]">
                          Qty: {item.quantity} • {item.selectedColor}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-neutral-900">
                      Rs. {(item.product.currentPrice * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Totals Summary */}
          <div className="pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-neutral-900">
                Rs. {order.subtotal.toLocaleString()}
              </span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#B33928]">
                <span>Discount</span>
                <span className="font-semibold">- Rs. {order.discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-semibold text-emerald-700">
                {order.shippingFee === 0 ? 'FREE' : `Rs. ${order.shippingFee.toLocaleString()}`}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-neutral-100 text-sm">
              <span className="font-bold text-neutral-900">Total Amount Payable</span>
              <span className="font-heading font-extrabold text-lg text-neutral-900">
                Rs. {order.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage('track-order')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-neutral-300 hover:bg-white text-xs sm:text-sm font-bold text-neutral-800 transition-colors"
          >
            Track Delivery Status
          </button>
          <button
            onClick={() => setCurrentPage('shop')}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
          >
            Continue Shopping Furniture
          </button>
        </div>
      </div>
    </div>
  );
};
