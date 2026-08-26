import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  Sofa,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Truck,
  ShieldCheck,
  RotateCcw,
  Wrench,
  Send,
  CheckCircle2,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedCategoryFilter, setSelectedRoomFilter, showToast } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    showToast('Subscribed! Voucher code WELCOME1000 sent to your email.', 'success');
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategoryFilter(cat);
    setSelectedRoomFilter('All');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoomClick = (room: string) => {
    setSelectedRoomFilter(room);
    setSelectedCategoryFilter('All');
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="gharhaus-footer" className="bg-[#152924] text-neutral-300 pt-16 pb-12 border-t border-[#1E3A34]">
      {/* Top Value Assurance Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#1E3A34]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34] text-[#D4A373] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Free Nationwide Freight</h4>
              <p className="text-xs text-neutral-400 mt-0.5">On all orders above Rs. 15,000</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34] text-[#D4A373] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">10-Year Wood Warranty</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Kiln-seasoned hardwood core</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34] text-[#D4A373] flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Free Room Assembly</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Lahore, Karachi & Islamabad</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1E3A34] text-[#D4A373] flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm text-white">Cash on Delivery</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Inspect parcel at doorstep</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-lg bg-[#1E3A34] border border-[#D4A373]/30 flex items-center justify-center text-[#D4A373] shadow-sm">
                <Sofa className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-2xl text-white tracking-tighter leading-none">
                  GharHaus
                </span>
                <span className="text-[10px] text-[#D4A373] font-semibold tracking-[0.2em] uppercase mt-0.5">
                  Smart Living
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              GharHaus designs and handcrafts thoughtful, high-durability furniture engineered for modern Pakistani living spaces. Seasoned timber, resilient foam, and seamless nationwide logistics.
            </p>

            <div className="pt-2 space-y-2 text-xs text-neutral-400">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span>Lahore, Karachi & Islamabad Experience Centers</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span>042-35789012 • WhatsApp: 0300-0442742</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span>support@gharhaus.pk</span>
              </p>
            </div>
          </div>

          {/* Furniture Categories */}
          <div>
            <h4 className="font-heading font-bold text-xs text-white uppercase tracking-widest mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              {['Sofas & Sectionals', 'Beds & Mattresses', 'Dining Sets', 'Accent Chairs', 'Coffee Tables', 'TV Units & Consoles', 'Office Chairs'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryClick(cat)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-heading font-bold text-xs text-white uppercase tracking-widest mb-4">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('track-order');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('faq');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Shipping & Delivery FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('faq');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  10-Year Warranty Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Visit Showrooms
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('reviews');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Customer Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentPage('bulk');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Corporate B2B Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-xs text-white uppercase tracking-widest">
              Special Privileges
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Subscribe for new collection drops and receive an instant <strong>Rs. 1,000 discount voucher</strong> for your first order.
            </p>

            {subscribed ? (
              <div className="p-3.5 rounded-lg bg-[#1E3A34] text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D4A373]" />
                <span>Thank you! Code: <strong>WELCOME1000</strong></span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2.5 rounded-lg bg-[#1E3A34] border border-[#1E3A34] text-xs text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-[#D4A373]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2.5 rounded-lg bg-[#D4A373] hover:bg-[#c29363] text-[#152924] text-xs font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-[10px] text-neutral-500 block">
                  No spam. Unsubscribe anytime.
                </span>
              </form>
            )}

            <div className="pt-2">
              <a
                href="https://wa.me/923000442742"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300"
              >
                <MessageCircle className="w-4 h-4 text-[#D4A373]" />
                <span>Join GharHaus WhatsApp VIP Club</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Payment Methods */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#1E3A34] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
        <p className="text-[11px] font-medium tracking-wide">
          © 2026 GharHaus Pakistan. All Rights Reserved.
        </p>

        {/* Pakistani Payment Methods */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] text-neutral-400 font-semibold mr-1">Accepted:</span>
          <span className="px-2.5 py-1 bg-[#1E3A34] text-neutral-300 rounded text-[10px] font-bold">
            Cash on Delivery (COD)
          </span>
          <span className="px-2.5 py-1 bg-[#1E3A34] text-neutral-300 rounded text-[10px] font-bold">
            Bank Transfer / Raast
          </span>
          <span className="px-2.5 py-1 bg-[#1E3A34] text-neutral-300 rounded text-[10px] font-bold">
            Visa / Mastercard
          </span>
          <span className="px-2.5 py-1 bg-[#1E3A34] text-neutral-300 rounded text-[10px] font-bold">
            JazzCash / EasyPaisa
          </span>
        </div>
      </div>
    </footer>
  );
};
