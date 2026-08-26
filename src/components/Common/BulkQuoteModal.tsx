import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Building2, CheckCircle2, Send, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BulkQuoteModal: React.FC = () => {
  const { isBulkModalOpen, setIsBulkModalOpen, showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    productType: 'Office Furniture',
    quantity: '10-25 Units',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isBulkModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(
      'Bulk inquiry received! Our B2B Corporate Specialist will contact you within 2 hours.',
      'success',
      'Inquiry Submitted'
    );
    setTimeout(() => {
      setSubmitted(false);
      setIsBulkModalOpen(false);
      setFormData({
        name: '',
        businessName: '',
        phone: '',
        email: '',
        productType: 'Office Furniture',
        quantity: '10-25 Units',
        message: ''
      });
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div
        id="bulk-modal-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
        onClick={() => setIsBulkModalOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          id="bulk-modal-dialog"
          className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Banner */}
          <div className="bg-[#2B2D2F] text-white p-6 sm:p-7 relative">
            <button
              onClick={() => setIsBulkModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C28E5C]/30 text-[#E6C6A2] text-xs font-semibold uppercase tracking-wider mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>GharHaus B2B & Wholesale</span>
            </div>
            <h3 className="font-heading font-bold text-2xl text-white mb-1">
              Buying for Your Business?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300">
              Get special corporate discounts, custom fabric options, and dedicated project delivery across Pakistan.
            </p>
          </div>

          {/* Form / Submitted State */}
          <div className="p-6 sm:p-7">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
                <h4 className="font-heading font-bold text-xl text-neutral-900 mb-1">
                  Thank You for Your Inquiry!
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 max-w-sm mx-auto">
                  Our Corporate Key Account Manager will contact you via WhatsApp and Email with wholesale tier pricing and catalogs.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Asad Malik"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Business / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                      placeholder="e.g. Systems Ltd / Studio Luxe"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="0300-1234567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="asad@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Products Required
                    </label>
                    <select
                      value={formData.productType}
                      onChange={(e) =>
                        setFormData({ ...formData, productType: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    >
                      <option value="Office Furniture">Office Workstations & Chairs</option>
                      <option value="Cafe / Restaurant Furniture">Cafe & Restaurant Dining</option>
                      <option value="Hotel & Apartment Suites">Hotel & Airbnb Furniture</option>
                      <option value="Living Room Bulk">Sofas & Lounge Packages</option>
                      <option value="Custom Project">Complete Interior Staging</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Estimated Quantity
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData({ ...formData, quantity: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50"
                    >
                      <option value="5-10 Units">5 - 10 Units</option>
                      <option value="10-25 Units">10 - 25 Units (15% Tier)</option>
                      <option value="25-50 Units">25 - 50 Units (22% Tier)</option>
                      <option value="50+ Units">50+ Units (Custom Wholesale Tier)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Project Requirements / Message
                  </label>
                  <textarea
                    rows={2}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Provide details about delivery city, timeline, or specific custom finishes..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 focus:border-[#C28E5C] focus:ring-2 focus:ring-[#C28E5C]/20 text-xs sm:text-sm outline-none bg-neutral-50/50 resize-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-[#C28E5C] hover:bg-[#A87445] text-white flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Bulk Quote Request</span>
                  </button>
                  <a
                    href="https://wa.me/923000442742"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-3 rounded-xl border border-emerald-500 text-emerald-700 hover:bg-emerald-50 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">WhatsApp Us</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
