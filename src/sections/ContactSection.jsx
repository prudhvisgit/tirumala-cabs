import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  MessageCircle,
  ExternalLink,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO } from '../data/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sentUrl, setSentUrl] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter your enquiry message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const msg = [
      `*Contact Enquiry - ${BUSINESS_INFO.name}*`,
      '',
      `*Name:* ${form.name.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      form.email.trim() ? `*Email:* ${form.email.trim()}` : null,
      `*Message:* ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildQuickWhatsAppUrl(msg);
    setSentUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-600 transition-all';

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact Us"
          title="Get in Touch With TIRUMALA TIRUPATI CABS"
          subtitle="Reach out by phone, WhatsApp, email, or visit our Tirupati office for local cabs, Tirumala Darshan travel, and outstation bookings."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info + Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-surface-50 border border-slate-200/80 p-6 sm:p-8 space-y-5 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone &amp; WhatsApp
                  </span>
                  <a
                    href={BUSINESS_INFO.telLink}
                    className="block font-display text-lg font-bold text-navy-900 hover:text-royal-700 mt-0.5"
                  >
                    +91 {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={BUSINESS_INFO.secondaryTelLink}
                    className="block font-display text-base font-semibold text-slate-700 hover:text-royal-700 mt-0.5"
                  >
                    +91 {BUSINESS_INFO.secondaryPhoneDisplay}{' '}
                    <span className="text-xs font-medium text-slate-500">(Secondary)</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </span>
                  <a
                    href={BUSINESS_INFO.emailLink}
                    className="block font-display text-base sm:text-lg font-bold text-navy-900 hover:text-royal-700 mt-0.5 break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office Address
                  </span>
                  <p className="text-sm font-medium text-navy-900 mt-0.5 leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                    <br />
                    {BUSINESS_INFO.addressCity}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.telLink}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-royal-700 text-white font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildQuickWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-royal-600/40 text-navy-900 font-semibold text-sm transition-colors"
                >
                  <Instagram className="w-4 h-4 text-royal-700" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-slate-100">
              <div className="px-5 py-3.5 bg-navy-900 text-white flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-semibold">
                  Korlagunta, Maruthi Nagar, Tirupati
                </span>
                <a
                  href={BUSINESS_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-gold-400 hover:underline"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title="TIRUMALA TIRUPATI CABS Location Map"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-64 sm:h-72 border-0"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-surface-50 border border-slate-200/80 p-6 sm:p-8 shadow-card">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-900">
                Send Us a Quick Message
              </h3>
              <p className="text-sm text-slate-600 mt-1.5">
                Have a custom route, multi-day package question, or group transport requirement? Message us below.
              </p>

              {sentUrl ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display font-bold text-navy-900">
                        Enquiry Prepared for WhatsApp
                      </h4>
                      <p className="text-sm text-slate-700 mt-1">
                        Your message has been formatted for {BUSINESS_INFO.name}. Click below if WhatsApp did not open automatically.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSentUrl('');
                        setForm({ name: '', phone: '', email: '', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-navy-900"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`${inputClass} ${errors.name ? 'border-red-500' : 'border-slate-200'}`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`${inputClass} ${errors.phone ? 'border-red-500' : 'border-slate-200'}`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className={`${inputClass} ${errors.email ? 'border-red-500' : 'border-slate-200'}`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Travel Enquiry / Message *
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Share your pickup point, dates, number of passengers, or package enquiry..."
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className={`${inputClass} ${errors.message ? 'border-red-500' : 'border-slate-200'}`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
