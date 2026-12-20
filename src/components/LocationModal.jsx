import React, { useEffect, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const POPULAR_CITIES = [
  { city: 'Bengaluru', pincode: '560038' },
  { city: 'Mumbai', pincode: '400001' },
  { city: 'New Delhi', pincode: '110001' },
  { city: 'Hyderabad', pincode: '500034' },
  { city: 'Chennai', pincode: '600001' },
  { city: 'Pune', pincode: '411001' },
];

const LocationModal = ({ isOpen, onClose }) => {
  const { location, updateLocation } = useAuth();
  const { showToast } = useToast();
  const [city, setCity] = useState(location.city);
  const [pincode, setPincode] = useState(location.pincode);

  useEffect(() => {
    if (!isOpen) return;
    setCity(location.city);
    setPincode(location.pincode);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, location.city, location.pincode, onClose]);

  if (!isOpen) return null;

  const handleApply = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      showToast('Please enter a valid 6-digit pincode.', 'error');
      return;
    }
    updateLocation({ city: city || 'India', pincode });
    showToast(`Delivery location updated to ${city || 'India'} ${pincode}.`, 'success');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
    >
      <div
        className="w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-200 bg-gray-100 px-5 py-3">
          <h2 id="location-modal-title" className="text-sm font-bold text-[#0f1111]">
            Choose your location
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location modal"
            className="text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-xs text-gray-600">
            Select a delivery location to see product availability and delivery
            options.
          </p>

          <form onSubmit={handleApply} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#0f1111] mb-1">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Bengaluru"
                className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#007185] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0f1111] mb-1">
                Pincode
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="6-digit pincode"
                  className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-[#007185] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg border border-gray-300 bg-white hover:bg-gray-50 px-4 py-1.5 text-sm font-medium text-[#0f1111] cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>
          </form>

          <div className="mt-4 border-t border-gray-200 pt-3">
            <p className="text-xs font-semibold text-gray-700 mb-2">
              Quick select city
            </p>
            <div className="grid grid-cols-2 gap-2">
              {POPULAR_CITIES.map((preset) => (
                <button
                  key={preset.pincode}
                  type="button"
                  onClick={() => {
                    updateLocation(preset);
                    showToast(
                      `Delivery location set to ${preset.city} ${preset.pincode}.`,
                      'success'
                    );
                    onClose();
                  }}
                  className="flex items-center gap-1.5 rounded border border-gray-200 px-2.5 py-1.5 text-left text-xs text-[#0f1111] hover:border-[#007185] hover:bg-[#f7fdff] cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#007185] shrink-0" />
                  <span className="truncate">{preset.city}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
