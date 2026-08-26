import React from 'react';
import { useShop } from '../../context/ShopContext';
import { roomCategories } from '../../data/rooms';
import { Compass, ArrowRight, Sparkles } from 'lucide-react';

export const ShopByRoomSection: React.FC = () => {
  const { navigateToRoom } = useShop();

  return (
    <section id="homepage-shop-by-room" className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
            Shop Cohesive Spaces by Room
          </h2>
          <div className="w-12 h-1 bg-[#D4A373] mt-2 mx-auto"></div>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Thoughtfully matched suites and modular collections to style your entire home effortlessly.
          </p>
        </div>

        {/* 4 Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roomCategories.map((room) => (
            <div
              key={room.id}
              id={`room-card-${room.id}`}
              onClick={() => navigateToRoom(room.name)}
              className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-neutral-900 aspect-[4/5] cursor-pointer flex flex-col justify-end p-6 border border-gray-100"
            >
              {/* Background Image */}
              <img
                src={room.image}
                alt={room.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-90"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

              {/* Content Overlay */}
              <div className="relative z-10 space-y-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#D4A373] uppercase tracking-widest">
                  <Sparkles className="w-3 h-3" />
                  <span>{room.itemsIncluded?.length || 4}+ Styles</span>
                </span>

                <h3 className="font-heading font-bold text-xl text-white">
                  {room.name}
                </h3>

                <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                  {room.headline || room.description}
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#D4A373] transition-colors uppercase tracking-wider">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
