import React from 'react';
import { motion } from 'framer-motion';
import {
  CarFront,
  BadgeIndianRupee,
  CalendarCheck,
  Compass,
  Users,
  MapPinCheck,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const REASONS = [
  {
    icon: CarFront,
    title: 'Comfortable Cab Travel',
    description:
      'Clean, air-conditioned sedans, MPVs, Tempo Travellers, and coaches suited for Tirumala ghat curves and highway journeys.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordable Rental Rates',
    description:
      'Clear per-kilometre and day-rent reference pricing shared openly before your journey begins, with no surprise markups.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Booking Process',
    description:
      'Submit your itinerary directly on WhatsApp or call us in seconds to receive vehicle availability and fare details.',
  },
  {
    icon: Compass,
    title: 'Local Travel Assistance',
    description:
      'Practical route guidance around Tirupati temple timings, Alipiri reporting schedules, and nearby pilgrimage circuits.',
  },
  {
    icon: Users,
    title: 'Family-Friendly Transportation',
    description:
      'Spacious seating options tailored for senior citizens, families with children, and large group pilgrimage yatras.',
  },
  {
    icon: MapPinCheck,
    title: 'Convenient Pickup & Drop',
    description:
      'Doorstep pickups from Tirupati Airport, Railway Station, bus stand, hotels, and Korlagunta / Tirupati city locations.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built Around Pilgrim Comfort & Transparent Service"
          subtitle="Thoughtful local coordination and comfortable vehicles designed to make your Tirupati and Tirumala visit peaceful."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
                className="rounded-2xl p-6 bg-surface-50 border border-slate-200/80 hover:bg-white hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-royal-50 text-royal-700 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
