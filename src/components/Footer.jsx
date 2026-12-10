import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Vehicles', to: '/vehicles' },
  { label: 'Services', to: '/services' },
  { label: 'Tour Packages', to: '/tour-packages' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Contact Us', to: '/contact' },
];

const VEHICLE_CATEGORIES = [
  'Sedans (4+1) — Etios, Dzire, Amaze',
  'Compact SUV (4+1) — Toyota Taisor',
  'Family MPVs (6+1 / 7+1) — Ertiga, Innova, Crysta, Hycross',
  'Tempo Travellers (12+1 / 17+1) & Force Urbania',
  'SML Mini Bus (22+1)',
];

const SERVICE_LINKS = [
  'Tirupati to Tirumala Cab Booking',
  'Tirupati Airport Pickup & Drop',
  'Tirupati Railway Station Pickup',
  'Tirupati Local Sightseeing',
  'Temple Tour Packages',
  'Outstation Cab Services',
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md shrink-0">
                <img
                  src="/images/logo-icon.png"
                  alt="TIRUMALA TIRUPATI CABS Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-display font-extrabold text-base text-white tracking-tight">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-xs text-gold-400">
                  Tirupati, Andhra Pradesh
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Dedicated cab rental service in Tirupati offering comfortable vehicles for Tirumala Darshan, Airport &amp; Railway Station transfers, local temple sightseeing, and outstation pilgrimage tours.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TIRUMALA TIRUPATI CABS Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold-400" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-400 hover:text-gold-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicle Categories & Services */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Vehicle Categories
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
                {VEHICLE_CATEGORIES.map((cat) => (
                  <li key={cat}>{cat}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Core Services
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-400">
                {SERVICE_LINKS.map((srv) => (
                  <li key={srv}>{srv}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Details
            </h3>
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3 text-slate-300">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <div className="space-y-1">
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="block hover:text-gold-400 transition-colors"
                  >
                    +91 {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryTelLink}
                    className="block text-slate-400 hover:text-gold-400 transition-colors"
                  >
                    +91 {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <a
                href={BUSINESS_INFO.emailLink}
                className="flex items-start gap-3 text-slate-300 hover:text-gold-400 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {BUSINESS_INFO.addressLine1} {BUSINESS_INFO.addressLine2} {BUSINESS_INFO.addressCity}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Tirupati, Andhra Pradesh, India • Cab Rentals &amp; Temple Tour Services
          </p>
        </div>
      </div>
    </footer>
  );
}
