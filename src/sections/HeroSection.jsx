import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Wallet,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Phone,
} from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { BUSINESS_INFO } from '../data/business';

const TRUST_INDICATORS = [
  { icon: ShieldCheck, label: 'Comfortable Vehicles' },
  { icon: Wallet, label: 'Affordable Pricing' },
  { icon: Award, label: 'Professional Travel Service' },
  { icon: CheckCircle2, label: 'Easy Booking' },
];

export default function HeroSection({ onOpenBooking }) {
  const scrollToFleet = () => {
    const fleetEl = document.getElementById('vehicles');
    if (fleetEl) {
      fleetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative bg-navy-950">
      {/* Cinematic Background */}
      <div className="relative min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden">
        <img
          src="/images/hero-tirumala-ghat.jpg"
          alt="Tirumala Sri Venkateswara Swamy Temple and sacred Tirumala hills"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle navy gradient overlay to keep text readable while showcasing the hero image */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/65 via-navy-900/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/35 text-gold-400 text-xs font-bold uppercase tracking-wider mb-5">
              <span>Tirupati • Tirumala • South India Travel</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12]">
              Your Journey to Tirumala Begins with Comfort
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Reliable, Affordable &amp; Comfortable Cab Services for Tirupati, Tirumala Darshan and Outstation Travel.
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all"
              >
                <span>Book Your Cab</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToFleet}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all"
              >
                <span>Explore Our Fleet</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <a
                href={BUSINESS_INFO.telLink}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-royal-600/90 hover:bg-royal-600 text-white font-semibold text-sm sm:text-base transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
              {TRUST_INDICATORS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-navy-900/75 border border-white/10 backdrop-blur-sm"
                  >
                    <Icon className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="text-xs font-medium text-slate-100 leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Compact Booking Enquiry Panel overlapping bottom of Hero */}
      <div className="relative z-20 bg-surface-50 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="-mt-10 sm:-mt-14 bg-white rounded-3xl shadow-card-hover border border-slate-200/90 p-5 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-slate-100">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-navy-900">
                  Quick Cab Booking Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Enter your travel plan for instant fare confirmation on WhatsApp.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-700 bg-royal-50 px-3 py-1.5 rounded-full self-start sm:self-auto">
                Direct Dispatch: +91 {BUSINESS_INFO.phoneDisplay}
              </span>
            </div>

            <BookingForm compact />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
