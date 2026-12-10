import React from 'react';
import { motion } from 'framer-motion';
import { Car, ClipboardList, MessageCircle, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const STEPS = [
  {
    step: '01',
    icon: Car,
    title: 'Select Your Vehicle',
    description:
      'Browse our Sedans, SUVs/MPVs, Tempo Travellers, or 22-seater Mini Bus based on your group size and luggage needs.',
  },
  {
    step: '02',
    icon: ClipboardList,
    title: 'Share Your Journey Details',
    description:
      'Enter your pickup point, destination, travel date, time, passenger count, and trip type in our quick booking form.',
  },
  {
    step: '03',
    icon: MessageCircle,
    title: 'Confirm Your Booking Through WhatsApp or Phone',
    description:
      'Send your formatted enquiry directly to 8886707046 on WhatsApp or call us to lock in your vehicle and fare details.',
  },
];

export default function BookingProcessSection({ onOpenBooking }) {
  return (
    <section className="py-16 sm:py-20 bg-surface-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Simple Booking Process"
          title="Reserve Your Tirupati Cab in Three Easy Steps"
          subtitle="No complicated portals — confirm directly with our Tirupati dispatch team."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-slate-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm hover:shadow transition-all"
          >
            <span>Start Your Booking Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
