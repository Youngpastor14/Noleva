export const BRAND_CONFIG = {
  name: 'NŌLEVA',
  fullName: 'NŌLEVA Stays',
  pronunciation: 'noh-LEE-vah',
  descriptor: 'Curated Stays & Hospitality',
  tagline: 'Arrive well. Stay beautifully.',
  headquarters: 'Lagos, Nigeria',
  // Configurable placeholder contact details until production credentials are supplied
  contact: {
    email: 'reservations@nolevastays.example',
    partnershipsEmail: 'partnerships@nolevastays.example',
    phoneDisplay: '+234 (0) 800 000 0000 (Placeholder)',
    whatsappNumberE164: '2348000000000', // Replace with verified NŌLEVA WhatsApp Business number
    whatsappConfigured: false,
    officeAddress: 'Victoria Island, Lagos, Nigeria (Address Pending Official Disclosure)',
  },
  demonstrationNotice:
    'All properties, nightly rates, availability calendars, and enquiries shown on this site are illustrative demonstration records. No live payment or confirmed booking backend is active.',
  backendIntegrationNotes: [
    {
      area: 'Property Management & Live Availability (PMS)',
      detail:
        'Connect to an external PMS or availability API (e.g., Guesty, Hostaway, Opera, or custom Firestore/PostgreSQL inventory) to replace illustrative availability.',
    },
    {
      area: 'Reservation & Payment Gateway',
      detail:
        'Integrate server-side reservation persistence alongside Paystack / Flutterwave (for NGN settlements) and Stripe (for diaspora/international cards) with webhook confirmation.',
    },
    {
      area: 'WhatsApp Business Cloud API & Email Dispatch',
      detail:
        'Configure a verified WhatsApp Business number in BRAND_CONFIG.contact.whatsappNumberE164 and transactional email templates (Resend / Postmark) for automated confirmation updates.',
    },
  ],
};

export const RESERVATION_LIFECYCLE = [
  {
    key: 'enquiry_received',
    label: 'Enquiry received',
    description: 'Your preferred dates, guest count, and residence selection have been recorded for review.',
  },
  {
    key: 'availability_confirmed',
    label: 'Availability confirmed',
    description: 'Our hospitality team verifies calendar readiness and prepares arrival terms.',
  },
  {
    key: 'booking_confirmed',
    label: 'Booking confirmed',
    description: 'Dates are reserved against your guest profile following formal confirmation.',
  },
  {
    key: 'payment_completed',
    label: 'Payment completed',
    description: 'Settlement is processed via an approved payment gateway and final arrival dossier is issued.',
  },
] as const;

export const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Thoughtfully Prepared Spaces',
    description:
      'Every property is presented with attention to atmosphere, cleanliness and comfort.',
    detail:
      'Proposed standard: Crisp pressed linens, balanced ambient lighting, and curated interiors prepared prior to arrival.',
  },
  {
    number: '02',
    title: 'Seamless Arrivals',
    description:
      'Make your arrival simple with clear instructions and an organised check-in experience.',
    detail:
      'Proposed standard: Structured pre-arrival directions, coordinated building access, and unhurried orientation.',
  },
  {
    number: '03',
    title: 'Everyday Convenience',
    description:
      'Enjoy practical amenities that make your stay comfortable, whether you’re visiting for work or leisure.',
    detail:
      'Proposed standard: Reliable connectivity, stocked kitchen essentials, and dedicated spaces to rest or work.',
  },
  {
    number: '04',
    title: 'Attentive Guest Support',
    description:
      'From the first enquiry to departure, our goal is to make every interaction feel considered.',
    detail:
      'Proposed standard: Direct concierge communication via enquiry form or WhatsApp from booking request through check-out.',
  },
] as const;

export const SAMPLE_PLACEHOLDER_TESTIMONIALS = [
  {
    id: 'sample-01',
    label: 'Sample Placeholder — Business Traveller',
    stayContext: 'Meridian Suite, Victoria Island',
    quote:
      '[Placeholder testimonial] A calm, private base between meetings — quiet work setup by morning, soft lighting and genuine comfort by evening.',
    attribution: 'Sample Guest Profile · Corporate Stay (Illustrative)',
  },
  {
    id: 'sample-02',
    label: 'Sample Placeholder — Diaspora Visit',
    stayContext: 'Solace Residence, Ikoyi',
    quote:
      '[Placeholder testimonial] Arriving after a long flight felt effortless. Everything was prepared with restraint and warmth, like stepping into a home already waiting for you.',
    attribution: 'Sample Guest Profile · Family & Diaspora Stay (Illustrative)',
  },
  {
    id: 'sample-03',
    label: 'Sample Placeholder — Weekend Retreat',
    stayContext: 'Maison Courtyard, Lekki Phase 1',
    quote:
      '[Placeholder testimonial] The walled courtyard brought stillness to the city. Thoughtful interiors without unnecessary fuss.',
    attribution: 'Sample Guest Profile · Leisure Stay (Illustrative)',
  },
] as const;
