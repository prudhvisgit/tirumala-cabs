import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Snowflake, Briefcase, Info, ArrowRight, Check } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { VEHICLES, VEHICLE_CATEGORIES, PRICING_NOTES } from '../data/vehicles';

export default function FleetSection({ onBookVehicle }) {
  const [selectedCategory, setSelectedCategory] = useState('All Vehicles');

  const filteredVehicles =
    selectedCategory === 'All Vehicles'
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === selectedCategory);

  return (
    <section id="vehicles" className="py-16 sm:py-20 lg:py-24 bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Vehicle Fleet"
          title="Well-Maintained Cabs, MPVs & Group Coaches"
          subtitle="Choose from economy sedans, spacious family SUVs, luxury Tempo Travellers, Force Urbania, and 22-seater Mini Buses with transparent reference rates."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {VEHICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-royal-600/40 hover:text-navy-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Vehicle Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredVehicles.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
              className="group bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden flex flex-col transition-all duration-300"
            >
              {/* Vehicle Photo */}
              <div className="relative h-52 bg-slate-100 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.name} (${vehicle.seating} seater) rental cab in Tirupati`}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-navy-900/90 text-white text-xs font-semibold backdrop-blur-sm">
                    {vehicle.category}
                  </span>
                </div>
                {vehicle.ac && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-royal-700 text-xs font-bold shadow-sm">
                    <Snowflake className="w-3.5 h-3.5" />
                    <span>AC</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {vehicle.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{vehicle.idealFor}</p>
                  </div>
                  <div className="text-right shrink-0 bg-gold-50 border border-gold-500/30 rounded-xl px-3 py-1.5">
                    <span className="block font-display text-lg font-extrabold text-navy-900 leading-tight">
                      ₹{vehicle.ratePerKm}
                      <span className="text-xs font-semibold text-slate-600">/km</span>
                    </span>
                  </div>
                </div>

                {/* Specs Row */}
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Users className="w-4 h-4 text-royal-600 shrink-0" />
                    <span>
                      Seats: <strong className="text-navy-900">{vehicle.seating}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Briefcase className="w-4 h-4 text-royal-600 shrink-0" />
                    <span className="truncate">{vehicle.luggage}</span>
                  </div>
                </div>

                {/* Pricing Breakdown */}
                <div className="mt-4 rounded-xl bg-surface-50 border border-slate-200/70 p-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Day Rental (Ref.)</span>
                    <span className="font-semibold text-navy-900">
                      {vehicle.dayRent
                        ? `₹${vehicle.dayRent.toLocaleString('en-IN')}`
                        : vehicle.dayRentNote || 'Confirm on enquiry'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Driver Allowance</span>
                    <span className="font-semibold text-navy-900">
                      {vehicle.driverAllowance
                        ? `₹${vehicle.driverAllowance}/day`
                        : vehicle.driverAllowanceNote || 'Confirmed on enquiry'}
                    </span>
                  </div>
                </div>

                {/* Feature Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {vehicle.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium"
                    >
                      <Check className="w-3 h-3 text-royal-600" />
                      {feat}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-5 pt-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => onBookVehicle(vehicle.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy-900 hover:bg-royal-700 text-white font-semibold text-sm transition-colors"
                  >
                    <span>Book This Vehicle</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Transparent Reference Rate Notes */}
        <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-royal-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm text-navy-900">
                Reference Tariff &amp; Trip Policy Notes
              </h3>
              <ul className="mt-2 space-y-1 text-xs sm:text-sm text-slate-600 list-disc list-inside">
                {PRICING_NOTES.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
