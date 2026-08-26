import React from 'react';
import {
  Truck,
  ShieldCheck,
  Wrench,
  BadgePercent,
  Palette,
  Headphones,
  CheckCircle2
} from 'lucide-react';

export const ValuePropsSection: React.FC = () => {
  const valueProps = [
    {
      icon: Truck,
      title: 'Nationwide Delivery',
      description:
        'Safe doorstep freight across 250+ Pakistani cities including Lahore, Karachi, Islamabad, Rawalpindi, and Peshawar. Free over Rs. 15,000.',
      color: 'bg-amber-50 text-[#C28E5C]'
    },
    {
      icon: ShieldCheck,
      title: '10-Year Wood Warranty',
      description:
        'Guaranteed seasoned Sheesham and Oak timber protected against termites, wood-borers, and joint warps.',
      color: 'bg-emerald-50 text-emerald-700'
    },
    {
      icon: Wrench,
      title: 'Free Assembly Service',
      description:
        'Our trained technician fleet unpacks and installs beds, wardrobes, and dining sets at your home in major cities.',
      color: 'bg-blue-50 text-blue-700'
    },
    {
      icon: BadgePercent,
      title: 'Cash on Delivery (COD)',
      description:
        'Convenient doorstep payment across Pakistan with prior dispatch call verification and parcel inspection.',
      color: 'bg-rose-50 text-rose-700'
    },
    {
      icon: Palette,
      title: 'Custom Fabric & Finish',
      description:
        'Tailor velvet, bouclé, linen, and wood stain shades to match your home interior themes perfectly.',
      color: 'bg-purple-50 text-purple-700'
    },
    {
      icon: Headphones,
      title: 'Dedicated Pakistani Support',
      description:
        'Friendly support via WhatsApp, phone call, and email 7 days a week from 9 AM to 10 PM PKT.',
      color: 'bg-teal-50 text-teal-700'
    }
  ];

  return (
    <section id="homepage-value-propositions" className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
            Why Thousands of Pakistani Families Trust Us
          </h2>
          <div className="w-12 h-1 bg-[#D4A373] mt-2 mx-auto"></div>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Built from scratch to solve online furniture ordering hassles with honest pricing, reliable logistics, and uncompromising durability.
          </p>
        </div>

        {/* 6 Value Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {valueProps.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={idx}
                className="bg-[#FDFBF9] p-6 rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all duration-200"
              >
                <div
                  className="w-12 h-12 rounded-lg bg-[#1E3A34]/10 text-[#1E3A34] flex items-center justify-center mb-4"
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#1E3A34] mb-1.5">
                  {prop.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {prop.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
