/**
 * TOUR PACKAGES CONFIGURATION
 * ---------------------------------------------------------------------------
 * Standard pilgrimage circuits and starting per-vehicle tariffs.
 * Where vehicle-specific or custom multi-day pricing applies, display
 * "Contact for Best Price".
 */

export const TOUR_PACKAGES = [
  {
    id: 'tirumala-darshan',
    badge: 'Most Requested',
    title: 'Tirumala Darshan Drop & Return',
    duration: 'Same Day / Darshan Timed',
    referencePrice: 'Starts from ₹2,700',
    priceNote: 'Reference per-vehicle fare (Sedan) • Final fare confirmed by vehicle & waiting hours',
    places: [
      'Tirupati Pickup (Hotel / Station / Airport)',
      'Alipiri Check Post',
      'Sri Venkateswara Temple, Tirumala',
      'Return Drop to Tirupati',
    ],
    summary:
      'Dedicated private cab timed to your TTD Darshan slot. Travel comfortably up the Seshachalam ghat road with courteous pickup after darshan.',
  },
  {
    id: 'tirupati-local-temple-tour',
    badge: 'Half / Full Day',
    title: 'Tirupati Local Temple Tour',
    duration: '1 Day (Local Circuit)',
    referencePrice: 'Starts from ₹2,500',
    priceNote: 'Reference per-vehicle fare • Contact for SUV / Tempo Traveller rates',
    places: [
      'Sri Padmavathi Ammavari Temple (Tiruchanoor)',
      'Kapila Theertham',
      'ISKCON Tirupati',
      'Sri Govindaraja Swamy Temple',
      'Srinivasa Mangapuram',
    ],
    summary:
      'A relaxed private family circuit covering the sacred shrines in and around Tirupati without rushing between buses or autos.',
  },
  {
    id: 'one-day-temple-tour',
    badge: '1-Day Spiritual Circuit',
    title: 'One-Day Temple Tour (Srikalahasti / Kanipakam / Vellore)',
    duration: 'Full Day Excursion',
    referencePrice: 'Starts from ₹3,000 – ₹5,500',
    priceNote: 'Srikalahasti circuit from ₹3,000 • Kanipakam & Vellore Golden Temple from ₹5,500',
    places: [
      'Option A: Padmavathi Temple – Gudimallam – Srikalahasti',
      'Option B: Srinivasa Mangapuram – Kanipakam – Vellore Golden Temple',
      'Option C: Kanchipuram – Tiruttani (starts ₹5,000 ref.)',
    ],
    summary:
      'Choose your preferred one-day sacred route around Tirupati with private AC transport priced per vehicle for your whole group.',
  },
  {
    id: 'two-day-temple-tour',
    badge: '2-Day Pilgrim Plan',
    title: 'Two-Day Temple Tour',
    duration: '2 Days / 1 Night',
    referencePrice: 'Contact for Best Price',
    priceNote: 'Customized by vehicle type (Sedan, Ertiga, Innova, Tempo Traveller)',
    places: [
      'Day 1: Tirumala Darshan & Tirupati Local Temples',
      'Day 2: Srikalahasti, Kanipakam, Vellore Golden Temple or Tiruttani',
    ],
    summary:
      'An unhurried two-day pilgrimage schedule ideal for families with elders and children wanting comfortable darshan and regional temple visits.',
  },
  {
    id: 'multi-day-pilgrimage',
    badge: '3–4+ Days Yatra',
    title: 'Multi-Day Pilgrimage Tour',
    duration: '3 to 4+ Days (Custom)',
    referencePrice: 'Contact for Best Price',
    priceNote: 'Custom vehicle quote with transparent per-km & driver allowance breakdown',
    places: [
      'Tirumala & Tirupati Local Shrines',
      'Srikalahasti & Kanipakam',
      'Vellore Golden Temple & Kanchipuram',
      'Tiruvannamalai (Arunachalam & Girivalam)',
    ],
    summary:
      'Complete South India temple yatra planned around your dates, group size, and preferred pace across Andhra Pradesh and Tamil Nadu.',
  },
];
