import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Clock,
  Users,
  Car,
  MapPin,
  Navigation,
  Phone,
  User,
  CheckCircle2,
  MessageCircle,
  Copy,
  AlertCircle,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { BUSINESS_INFO } from '../data/business';
import {
  buildBookingWhatsAppMessage,
  buildBookingWhatsAppUrl,
  validateBookingForm,
} from '../utils/whatsapp';

const TRIP_TYPES = ['One Way', 'Round Trip', 'Local Rental'];

const todayISO = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export default function BookingForm({
  initialVehicle = '',
  initialDestination = '',
  compact = false,
  onSuccess,
}) {
  const [form, setForm] = useState({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    destination: initialDestination || '',
    journeyDate: todayISO(),
    journeyTime: '08:00',
    passengers: '4',
    vehicle: initialVehicle || VEHICLES[0].name,
    tripType: 'Round Trip',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialVehicle) {
      setForm((prev) => ({ ...prev, vehicle: initialVehicle }));
    }
  }, [initialVehicle]);

  useEffect(() => {
    if (initialDestination) {
      setForm((prev) => ({ ...prev, destination: initialDestination }));
    }
  }, [initialDestination]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const whatsappUrl = buildBookingWhatsAppUrl(form);
    const whatsappMessage = buildBookingWhatsAppMessage(form);
    setSubmittedUrl(whatsappUrl);
    setSubmittedMessage(whatsappMessage);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (onSuccess) onSuccess(whatsappUrl);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (submittedUrl) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-left space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display font-bold text-navy-900 text-lg">
              Booking Enquiry Ready on WhatsApp
            </h3>
            <p className="text-sm text-slate-700 mt-1">
              Your trip details have been formatted for{' '}
              <span className="font-semibold">{BUSINESS_INFO.name}</span> ({BUSINESS_INFO.phoneDisplay}).
              If WhatsApp did not open automatically, click the button below.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200/80 p-3.5 text-xs text-slate-700 whitespace-pre-line font-mono max-h-40 overflow-y-auto">
          {submittedMessage}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Open WhatsApp Enquiry
          </a>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-navy-900 font-medium text-sm transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy Details'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedUrl('');
              setSubmittedMessage('');
            }}
            className="text-sm font-semibold text-royal-700 hover:underline ml-auto"
          >
            Edit / New Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal-500/30 focus:border-royal-600 transition-all';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Trip Type Selector */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
          Trip Type
        </span>
        <div className="grid grid-cols-3 gap-2">
          {TRIP_TYPES.map((type) => {
            const active = form.tripType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleChange('tripType', type)}
                className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`grid gap-3.5 ${compact ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {/* Customer Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Customer Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Your full name"
              value={form.customerName}
              onChange={(e) => handleChange('customerName', e.target.value)}
              className={`${inputBase} pl-9 ${errors.customerName ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.customerName && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.customerName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Mobile Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="tel"
              placeholder="10-digit mobile number"
              value={form.mobileNumber}
              onChange={(e) => handleChange('mobileNumber', e.target.value)}
              className={`${inputBase} pl-9 ${errors.mobileNumber ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.mobileNumber && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.mobileNumber}
            </p>
          )}
        </div>

        {/* Pickup Location */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Pickup Location *
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="e.g. Tirupati Airport / Station"
              value={form.pickupLocation}
              onChange={(e) => handleChange('pickupLocation', e.target.value)}
              className={`${inputBase} pl-9 ${errors.pickupLocation ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.pickupLocation && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.pickupLocation}
            </p>
          )}
        </div>

        {/* Destination */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Destination *
          </label>
          <div className="relative">
            <Navigation className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="e.g. Tirumala / Srikalahasti"
              value={form.destination}
              onChange={(e) => handleChange('destination', e.target.value)}
              className={`${inputBase} pl-9 ${errors.destination ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.destination && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.destination}
            </p>
          )}
        </div>

        {/* Journey Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Journey Date *
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              min={todayISO()}
              value={form.journeyDate}
              onChange={(e) => handleChange('journeyDate', e.target.value)}
              className={`${inputBase} pl-9 ${errors.journeyDate ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.journeyDate && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.journeyDate}
            </p>
          )}
        </div>

        {/* Journey Time */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Journey Time *
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="time"
              value={form.journeyTime}
              onChange={(e) => handleChange('journeyTime', e.target.value)}
              className={`${inputBase} pl-9 ${errors.journeyTime ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.journeyTime && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.journeyTime}
            </p>
          )}
        </div>

        {/* Number of Passengers */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Passengers *
          </label>
          <div className="relative">
            <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="number"
              min="1"
              max="30"
              placeholder="No. of passengers"
              value={form.passengers}
              onChange={(e) => handleChange('passengers', e.target.value)}
              className={`${inputBase} pl-9 ${errors.passengers ? 'border-red-500' : 'border-slate-200'}`}
            />
          </div>
          {errors.passengers && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.passengers}
            </p>
          )}
        </div>

        {/* Vehicle Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Vehicle Selection *
          </label>
          <div className="relative">
            <Car className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={form.vehicle}
              onChange={(e) => handleChange('vehicle', e.target.value)}
              className={`${inputBase} pl-9 ${errors.vehicle ? 'border-red-500' : 'border-slate-200'}`}
            >
              {VEHICLES.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name} ({v.seating} Seats • ₹{v.ratePerKm}/km)
                </option>
              ))}
              <option value="Need Recommendation">Not sure — Suggest Best Vehicle</option>
            </select>
          </div>
          {errors.vehicle && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.vehicle}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-slate-500">
          Instant WhatsApp confirmation via{' '}
          <span className="font-semibold text-navy-900">+91 {BUSINESS_INFO.phoneDisplay}</span>
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm shadow-sm hover:shadow transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Submit Booking on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
