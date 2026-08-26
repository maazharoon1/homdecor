import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  Building2,
  CheckCircle2,
  Send,
  Download,
  MessageCircle,
  Truck,
  FileText,
  BadgePercent,
  Home,
  ChevronRight
} from 'lucide-react';

export const BulkOrdersPage: React.FC = () => {
  const { showToast, setCurrentPage } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    city: 'Lahore',
    category: 'Corporate Office',
    quantity: '10-25 Units',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Corporate inquiry received! Our B2B team will contact you within 2 hours.', 'success');
  };

  return (
    <div id="bulk-orders-page" className="bg-[#FAF9F6] min-h-screen pb-20">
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
          <span className="font-semibold text-neutral-900">B2B & Bulk Wholesale</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Hero Banner */}
        <div className="bg-[#1F2421] text-white rounded-3xl p-8 sm:p-12 shadow-xl mb-12 relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C28E5C]/30 text-[#E6C6A2] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>GharHaus Corporate & Institutional Furnishing</span>
            </div>
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
              Commercial Grade Furniture For Pakistani Businesses
            </h1>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              We design and manufacture high-performance workstations, ergonomic chairs, restaurant dining sets, and hospitality suites tailored to your architects' exact blueprints.
            </p>
          </div>
        </div>

        {/* 4 Value Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#C28E5C] flex items-center justify-center mb-3">
              <BadgePercent className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-neutral-900 mb-1">
              Tiered Wholesale Margins
            </h3>
            <p className="text-xs text-neutral-600">
              Discounts up to 25% for bulk office setups and residential developments.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-neutral-900 mb-1">
              NTN & GST Invoicing
            </h3>
            <p className="text-xs text-neutral-600">
              Fully tax-compliant commercial billing with official company invoices and FBR NTN receipts.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-3">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-neutral-900 mb-1">
              Turnkey Site Delivery
            </h3>
            <p className="text-xs text-neutral-600">
              Dedicated freight and assembly teams handling floor-by-floor logistics across Pakistan.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-3">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-base text-neutral-900 mb-1">
              Custom CAD & Finishes
            </h3>
            <p className="text-xs text-neutral-600">
              Custom laminate colors, metal powder coats, and fabric swatch sampling for interior designers.
            </p>
          </div>
        </div>

        {/* Inquiry Form & WhatsApp Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-2xs">
            <h2 className="font-heading font-extrabold text-2xl text-neutral-900 mb-2">
              Request a Corporate Bulk Quotation
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6">
              Fill out your project details below and our Key Accounts Manager will prepare a customized quotation within 2 business hours.
            </p>

            {submitted ? (
              <div className="py-12 text-center text-emerald-700 space-y-3">
                <CheckCircle2 className="w-16 h-16 mx-auto" />
                <h3 className="font-heading font-bold text-xl text-neutral-900">
                  Bulk Request Submitted!
                </h3>
                <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                  Our Corporate Head will connect with you on WhatsApp and Email shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Tariq Mehmood"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Company / Firm Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Systems Tech / Nexus Studio"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      WhatsApp / Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0300-1234567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="procurement@company.pk"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Project Location
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad / Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Other">Other City in Pakistan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Project Type
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    >
                      <option value="Corporate Office">Corporate Office Workstations</option>
                      <option value="Restaurant/Cafe">Restaurant / Cafe Dining</option>
                      <option value="Hospitality/Hotel">Hotel & Apartment Staging</option>
                      <option value="Educational">School / University</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Estimated Volume
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C]"
                    >
                      <option value="5-10 Units">5 - 10 Units (Standard)</option>
                      <option value="10-25 Units">10 - 25 Units (15% Tier)</option>
                      <option value="25-50 Units">25 - 50 Units (20% Tier)</option>
                      <option value="50+ Units">50+ Units (Custom Wholesale Tier)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Project Requirements / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Mention any custom specifications, wood finish requirements, or target delivery deadlines..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-neutral-50 focus:outline-none focus:border-[#C28E5C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Corporate Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Help */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#EEDFCB] space-y-4">
              <h3 className="font-heading font-bold text-base text-neutral-900">
                Direct Corporate Helpdesk
              </h3>
              <p className="text-xs text-neutral-600">
                Need immediate pricing or have custom architectural drawings to share? Connect directly with our Senior Project Manager.
              </p>

              <a
                href="https://wa.me/923000442742"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: 0300-0442742</span>
              </a>

              <div className="text-xs text-neutral-500 pt-2 space-y-1.5 border-t border-neutral-200">
                <p><strong>Email:</strong> b2b@gharhaus.pk</p>
                <p><strong>Hours:</strong> Mon - Sat: 9:00 AM - 8:00 PM PKT</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
