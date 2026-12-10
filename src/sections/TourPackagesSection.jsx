import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, ArrowRight, Phone } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { TOUR_PACKAGES } from '../data/packages';
import { BUSINESS_INFO } from '../data/business';

export default function TourPackagesSection({ onEnquirePackage }) {
  return (
    <section id="tour-packages" className="py-16 sm:py-20 lg:py-24 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          eyebrow="Tirupati & Tirumala Tour Packages"
          title="Sacred Pilgrimage Circuits Designed Around Your Schedule"
          subtitle="Private, per-vehicle temple tour packages for families, elders, and pilgrim groups. Choose a circuit or customize your itinerary."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOUR_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
              className="rounded-2xl bg-navy-800/80 border border-white/10 hover:border-gold-400/40 p-6 flex flex-col justify-between transition-all duration-300 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-gold-500/15 text-gold-400 border border-gold-400/25 text-xs font-bold">
                    {pkg.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-gold-400" />
                    {pkg.duration}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {pkg.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {pkg.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-400">
                    Key Places Covered
                  </span>
                  <ul className="mt-2.5 space-y-2">
                    {pkg.places.map((place) => (
                      <li key={place} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                        <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span>{place}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="mb-4">
                  <span className="block font-display text-lg font-extrabold text-gold-400">
                    {pkg.referencePrice}
                  </span>
                  <span className="block text-[11px] text-slate-300 mt-0.5">
                    {pkg.priceNote}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onEnquirePackage(pkg.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span>Book Package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/15 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-400" />
                    <span>Call for Quote</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
