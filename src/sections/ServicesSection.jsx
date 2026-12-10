import React from 'react';
import { motion } from 'framer-motion';
import {
  Mountain,
  Plane,
  TrainFront,
  Compass,
  Sparkles,
  Route,
  Users,
  ArrowRightLeft,
  ArrowRight,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { CAB_SERVICES } from '../data/services';

const ICON_MAP = {
  Mountain,
  Plane,
  TrainFront,
  Compass,
  Sparkles,
  Route,
  Users,
  ArrowRightLeft,
};

export default function ServicesSection({ onEnquireService }) {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Cab Rental Services"
          title="Complete Travel Solutions Across Tirupati & Beyond"
          subtitle="From Tirumala ghat drops and airport pickups to family temple circuits and interstate outstation rentals."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CAB_SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Compass;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                className="group rounded-2xl bg-surface-50 hover:bg-white border border-slate-200/80 hover:border-royal-600/30 p-6 shadow-sm hover:shadow-card-hover flex flex-col transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-navy-900 group-hover:bg-royal-700 text-gold-400 flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-100 text-navy-900">
                    {service.highlight}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-base sm:text-lg font-bold text-navy-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => onEnquireService(service.defaultDestination)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 hover:text-navy-900 transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
