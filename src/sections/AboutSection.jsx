import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, Plane, Landmark, Route, Users, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO } from '../data/business';

const HIGHLIGHTS = [
  {
    icon: Mountain,
    title: 'Tirupati & Tirumala Transportation',
    desc: 'Smooth uphill and return transfers tailored around your Darshan timings.',
  },
  {
    icon: Plane,
    title: 'Airport & Railway Station Pickups',
    desc: 'Timely pickups from Renigunta Airport and Tirupati / Renigunta stations.',
  },
  {
    icon: Landmark,
    title: 'Local Temple Sightseeing',
    desc: 'Comfortable family tours across Tirupati’s sacred temples and shrines.',
  },
  {
    icon: Route,
    title: 'Outstation Trips',
    desc: 'Direct round-trip and one-way rentals to Srikalahasti, Vellore, Chennai & more.',
  },
  {
    icon: Users,
    title: 'Group Transportation',
    desc: 'Spacious MPVs, Tempo Travellers, Force Urbania, and 22-seater Mini Buses.',
  },
];

export default function AboutSection({ onOpenBooking }) {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover border border-slate-100">
              <img
                src="/images/about-tirupati-travel.jpg"
                alt="Clean white cab parked outside a traditional South Indian temple arch in Tirupati"
                loading="lazy"
                className="w-full h-[340px] sm:h-[420px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-sm text-slate-100 mt-1">
                  Korlagunta, Maruthi Nagar, Tirupati
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <SectionHeader
              align="left"
              eyebrow="About Us"
              title="Your Trusted Travel Partner in Tirupati"
              subtitle="TIRUMALA TIRUPATI CABS is a dedicated cab rental service based in Tirupati, Andhra Pradesh, providing comfortable, convenient, and dependable road transportation for pilgrims, families, tourists, and business travellers."
            />

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Whether you are arriving for Sri Venkateswara Swamy Darshan at Tirumala, landing at Tirupati Airport, stepping off a train at Tirupati Railway Station, or planning a multi-temple spiritual journey across South India, we match your itinerary with clean, air-conditioned vehicles and courteous travel coordination.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-surface-50 border border-slate-200/70 hover:border-royal-600/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-navy-900">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-royal-700 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                <span>Plan Your Trip With Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={BUSINESS_INFO.telLink}
                className="text-sm font-bold text-royal-700 hover:text-navy-900 transition-colors"
              >
                Or call {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
