import React from 'react';
import { useShop } from '../../context/ShopContext';
import { pakistaniCities } from '../../data/content';
import { MapPin, X, Check, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CitySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CitySelectorModal: React.FC<CitySelectorModalProps> = ({
  isOpen,
  onClose
}) => {
  const { selectedCity, setSelectedCity, showToast } = useShop();

  if (!isOpen) return null;

  const handleSelect = (cityName: string) => {
    setSelectedCity(cityName);
    showToast(`Delivery location set to ${cityName}`, 'success', 'Location Updated');
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        id="city-selector-backdrop"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          id="city-selector-dialog"
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#C28E5C]/10 flex items-center justify-center text-[#C28E5C]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-neutral-900 leading-tight">
                  Select Your City
                </h3>
                <p className="text-xs text-neutral-500">
                  To view accurate delivery timelines & assembly options
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 sm:p-6 max-h-96 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {pakistaniCities.map((city) => {
              const isSelected = selectedCity.toLowerCase() === city.name.toLowerCase();
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => handleSelect(city.name)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-start justify-between ${
                    isSelected
                      ? 'border-[#C28E5C] bg-[#FAF6F0] ring-1 ring-[#C28E5C]'
                      : 'border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sm text-neutral-900">
                        {city.name}
                      </span>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#C28E5C] stroke-[3]" />
                      )}
                    </div>
                    <span className="text-[11px] text-neutral-500 block">
                      {city.province}
                    </span>
                    <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-medium mt-1">
                      <Truck className="w-3 h-3" />
                      <span>{city.estimateDays}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 bg-neutral-50 border-t border-neutral-100 text-center text-xs text-neutral-500">
            🚚 Free standard delivery on all orders above <strong className="text-neutral-800">Rs. 15,000</strong> across Pakistan.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
