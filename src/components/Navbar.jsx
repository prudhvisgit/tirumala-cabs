import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'vehicles', label: 'Our Vehicles', path: '/vehicles' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'tour-packages', label: 'Tour Packages', path: '/tour-packages' },
  { id: 'contact', label: 'Contact Us', path: '/contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on homepage via IntersectionObserver
  useEffect(() => {
    if (!isHomePage) {
      const matched = NAV_ITEMS.find((item) => item.path === location.pathname);
      if (matched) setActiveSection(matched.id);
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHomePage, location.pathname]);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    setActiveSection(item.id);

    if (isHomePage) {
      if (item.id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(item.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    // Navigate to homepage with hash so section scrolls smoothly on mount
    if (item.id === 'home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(`/#${item.id}`);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-navbar border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      {/* Top utility strip on desktop */}
      <div className="hidden lg:block bg-navy-900 text-slate-200 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              Korlagunta, Maruthi Nagar, Tirupati, Andhra Pradesh
            </span>
            <span className="text-slate-400">|</span>
            <a
              href={BUSINESS_INFO.emailLink}
              className="hover:text-gold-400 transition-colors"
            >
              {BUSINESS_INFO.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gold-400 font-medium">
              Tirupati • Tirumala • Airport • Outstation Cabs
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <img
            src="/images/logo.png"
            alt="TIRUMALA TIRUPATI CABS Logo"
            className="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-xl shrink-0"
          />
          <div className="leading-tight">
            <span className="block font-display font-extrabold text-sm sm:text-base tracking-tight text-navy-900">
              TIRUMALA TIRUPATI CABS
            </span>
            <span className="block text-[11px] font-medium text-royal-700 tracking-wide">
              Tirupati • Tirumala Travel
            </span>
          </div>
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-royal-700 bg-royal-50 font-semibold'
                      : 'text-slate-700 hover:text-navy-900 hover:bg-slate-100/80'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right-Side CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS_INFO.telLink}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-navy-900/15 text-navy-900 font-semibold text-sm hover:bg-slate-100 transition-colors"
          >
            <Phone className="w-4 h-4 text-royal-600" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm hover:shadow transition-all"
          >
            <span>Book a Cab</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={BUSINESS_INFO.telLink}
            aria-label="Call Now"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-royal-50 text-royal-700"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 text-navy-900 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-lg">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-royal-50 text-royal-700 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <a
              href={BUSINESS_INFO.telLink}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-navy-900/20 text-navy-900 font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-royal-600" />
              Call Now
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-500 text-navy-950 font-bold text-sm"
            >
              Book a Cab
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
