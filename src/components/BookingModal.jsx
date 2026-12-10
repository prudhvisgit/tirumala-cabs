import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Phone, ShieldCheck } from 'lucide-react';
import BookingForm from './BookingForm';
import { BUSINESS_INFO } from '../data/business';

export default function BookingModal({ isOpen, onClose, selectedVehicle, selectedDestination }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden my-auto z-10 border border-slate-200"
          >
            {/* Modal Header */}
            <div className="bg-navy-900 text-white px-6 py-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-sm shrink-0">
                  <img
                    src="/images/logo-icon.png"
                    alt="TIRUMALA TIRUPATI CABS Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400 uppercase tracking-wider mb-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {BUSINESS_INFO.name}
                  </div>
                  <h2 id="booking-modal-title" className="font-display text-lg sm:text-xl font-bold">
                    Book Your Tirupati &amp; Tirumala Cab
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Share your journey details to send an instant WhatsApp booking enquiry.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 max-h-[80vh] overflow-y-auto">
              <BookingForm
                initialVehicle={selectedVehicle}
                initialDestination={selectedDestination}
              />

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>Prefer speaking directly?</span>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="inline-flex items-center gap-1.5 font-bold text-royal-700 hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
