import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { showrooms } from '../../data/content';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Home,
  ChevronRight
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { setCurrentPage, showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Message sent! Our customer experience team will reply shortly.', 'success');
  };

  return (
    <div id="contact-experience-centers-page" className="bg-[#FAF9F6] min-h-screen pb-20">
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
          <span className="font-semibold text-neutral-900">Showrooms & Contact</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#EEDFCB] text-[#A87445] text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-4 h-4 text-[#C28E5C]" />
            <span>Visit Us In Person Or Reach Out</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900">
            Showrooms & Customer Support
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Experience the comfort of our sofas, feel the seasoned solid wood grains, or discuss customized furniture blueprints at any of our flagship design studios.
          </p>
        </div>

        {/* 3 Physical Showroom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {showrooms.map((showroom) => (
            <div
              key={showroom.city}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-200/80 shadow-2xs space-y-4 hover:border-[#C28E5C] transition-all"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A87445]">
                  Experience Center
                </span>
                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200">
                  Open Today
                </span>
              </div>

              <h2 className="font-heading font-extrabold text-xl text-neutral-900">
                {showroom.city} Studio
              </h2>

              <div className="space-y-3 text-xs text-neutral-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C28E5C] shrink-0 mt-0.5" />
                  <span>{showroom.address}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C28E5C] shrink-0" />
                  <a href={`tel:${showroom.phone}`} className="hover:underline font-semibold text-neutral-900">
                    {showroom.phone}
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#C28E5C] shrink-0" />
                  <span>{showroom.timing || 'Mon - Sat: 11:00 AM - 9:30 PM'}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-100">
                <a
                  href="https://wa.me/923000442742"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-xl border border-neutral-300 hover:border-emerald-500 hover:bg-emerald-50 text-neutral-800 hover:text-emerald-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Book Appointment / Video Tour</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form & Direct Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-2xs">
            <h3 className="font-heading font-extrabold text-2xl text-neutral-900 mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6">
              Have a question regarding custom fabric, delivery to your town, or order modifications?
            </p>

            {submitted ? (
              <div className="py-12 text-center text-emerald-700 space-y-2">
                <CheckCircle2 className="w-16 h-16 mx-auto" />
                <h4 className="font-heading font-bold text-lg text-neutral-900">
                  Message Sent Successfully
                </h4>
                <p className="text-xs text-neutral-500">
                  Our customer care representative will get back to you via WhatsApp or Email within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ayesha Tariq"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ayesha@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    >
                      <option value="General Inquiry">General Product Inquiry</option>
                      <option value="Custom Size / Fabric">Custom Size / Fabric Request</option>
                      <option value="Existing Order Status">Existing Order Status</option>
                      <option value="Architect / Interior Designer">Architect / Interior Designer Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we assist you with your home furnishing?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF6F0] p-6 sm:p-8 rounded-3xl border border-[#EEDFCB] space-y-6">
              <h3 className="font-heading font-bold text-lg text-neutral-900">
                Direct Contact Channels
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-neutral-700">
                <a
                  href="https://wa.me/923000442742"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-neutral-200/80 hover:border-emerald-500 transition-colors shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">WhatsApp Instant Help</p>
                    <p className="text-xs text-neutral-500">0300-0442742 (Daily 9am-10pm)</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#C28E5C] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">Toll Free Helpline</p>
                    <p className="text-xs text-neutral-500">042-35789012 / 021-35890123</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-neutral-200/80 shadow-2xs">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">Email Support</p>
                    <p className="text-xs text-neutral-500">support@gharhaus.pk</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
