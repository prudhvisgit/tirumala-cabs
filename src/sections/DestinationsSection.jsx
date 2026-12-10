import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { DESTINATIONS } from '../data/destinations';

export default function DestinationsSection({ onSelectDestination }) {
  return (
    <section id="destinations" className="py-16 sm:py-20 lg:py-24 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Popular Tourist Destinations"
          title="Sacred Temples & Heritage Landmarks Around Tirupati"
          subtitle="Explore revered shrines atop Tirumala hills, local Tirupati temples, and famous spiritual day-trip destinations across Andhra Pradesh and Tamil Nadu."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest, index) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden flex flex-col transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden bg-slate-200">
                <img
                  src={dest.image}
                  alt={`${dest.name} — popular destination from Tirupati`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-navy-900 text-[11px] font-bold shadow-sm">
                    {dest.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-navy-900/85 text-gold-400 text-xs font-semibold backdrop-blur-sm">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{dest.distance}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {dest.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">
                  {dest.description}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectDestination(dest.name)}
                  className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center justify-between text-sm font-bold text-royal-700 hover:text-navy-900 transition-colors"
                >
                  <span>Book Cab to This Place</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
