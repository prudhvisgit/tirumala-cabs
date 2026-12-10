import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Instagram, Star, MessageCircle, Phone } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { VERIFIED_GOOGLE_REVIEWS } from '../data/reviews';
import { BUSINESS_INFO } from '../data/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

export default function ReviewsSection() {
  const hasVerifiedReviews = VERIFIED_GOOGLE_REVIEWS.length > 0;

  return (
    <section id="reviews" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Traveller Trust & Updates"
          title="Authentic Travel Service in Tirupati"
          subtitle="We only publish genuine customer feedback. Connect with us directly via WhatsApp, phone, or Instagram to view trip updates and share your experience."
        />

        {hasVerifiedReviews ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_GOOGLE_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="rounded-2xl bg-surface-50 border border-slate-200/80 p-6 shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-gold-500">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-navy-900">{review.author}</span>
                  <span className="text-slate-500">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="mt-10 max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 text-white p-6 sm:p-10 shadow-card-hover border border-white/10"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md shrink-0">
                    <img
                      src="/images/logo-icon.png"
                      alt="TIRUMALA TIRUPATI CABS Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-400 text-xs font-bold mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Zero Fabricated Reviews</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold">
                      Travel With {BUSINESS_INFO.name}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  We believe in transparent service rather than unverified testimonials. Follow our latest Tirupati &amp; Tirumala travel updates on Instagram or reach our dispatch desk directly for trip assistance and feedback.
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-300 pt-1">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>Korlagunta, Maruthi Nagar, Tirupati, Andhra Pradesh</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 shrink-0">
                <a
                  href={buildQuickWhatsAppUrl('Hello TIRUMALA TIRUPATI CABS, I would like to enquire about a cab booking.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold-400" />
                  <span>Follow {BUSINESS_INFO.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS_INFO.telLink}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-slate-200 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>Call +91 {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
