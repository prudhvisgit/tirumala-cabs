import { BUSINESS_INFO } from '../data/business';

/**
 * Formats booking details into a clean, structured WhatsApp enquiry message
 * and returns the wa.me URL using international format (918886707046).
 */
export function buildBookingWhatsAppMessage(booking) {
  const lines = [
    `*New Cab Booking Enquiry - ${BUSINESS_INFO.name}*`,
    '',
    `*Customer Name:* ${booking.customerName.trim()}`,
    `*Mobile Number:* ${booking.mobileNumber.trim()}`,
    `*Trip Type:* ${booking.tripType}`,
    `*Pickup Location:* ${booking.pickupLocation.trim()}`,
    `*Destination:* ${booking.destination.trim()}`,
    `*Journey Date:* ${booking.journeyDate}`,
    `*Journey Time:* ${booking.journeyTime}`,
    `*Number of Passengers:* ${booking.passengers}`,
    `*Preferred Vehicle:* ${booking.vehicle}`,
  ];

  if (booking.notes && booking.notes.trim()) {
    lines.push(`*Additional Notes:* ${booking.notes.trim()}`);
  }

  lines.push('', 'Please confirm vehicle availability and total fare details.');
  return lines.join('\n');
}

export function buildBookingWhatsAppUrl(booking) {
  const message = buildBookingWhatsAppMessage(booking);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(customText) {
  const text =
    customText ||
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about booking a cab in Tirupati.`;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function validateBookingForm(form) {
  const errors = {};

  if (!form.customerName || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  const digits = (form.mobileNumber || '').replace(/\D/g, '');
  if (!digits || digits.length < 10 || digits.length > 13) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
  }

  if (!form.pickupLocation || form.pickupLocation.trim().length < 2) {
    errors.pickupLocation = 'Please enter a pickup location.';
  }

  if (!form.destination || form.destination.trim().length < 2) {
    errors.destination = 'Please enter a destination.';
  }

  if (!form.journeyDate) {
    errors.journeyDate = 'Please select your journey date.';
  }

  if (!form.journeyTime) {
    errors.journeyTime = 'Please select your journey time.';
  }

  const passengerCount = Number(form.passengers);
  if (!form.passengers || Number.isNaN(passengerCount) || passengerCount < 1) {
    errors.passengers = 'Enter at least 1 passenger.';
  }

  if (!form.vehicle) {
    errors.vehicle = 'Please choose a vehicle option.';
  }

  if (!form.tripType) {
    errors.tripType = 'Please select a trip type.';
  }

  return errors;
}
