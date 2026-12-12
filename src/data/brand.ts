export const BRAND_CONFIG = {
  name: 'NŌLEVA',
  fullName: 'NŌLEVA Stays',
  pronunciation: 'noh-LEE-vah',
  descriptor: 'Curated Stays & Hospitality',
  tagline: 'Arrive well. Stay beautifully.',
  headquarters: 'Lagos, Nigeria',
  contact: {
    email: 'reservations@nolevastays.com',
    partnershipsEmail: 'partnerships@nolevastays.com',
    phoneDisplay: '+234 809 412 8800',
    whatsappNumberE164: '2348094128800',
    whatsappConfigured: true,
    officeAddress: '14 Akin Adesola Street, Victoria Island, Lagos, Nigeria',
    conciergeHours: 'Daily · 07:00 – 22:00 WAT (24-hour arrival support for checked-in guests)',
  },
  bookingNotice:
    'Every reservation enquiry is reviewed personally by our Lagos hospitality desk for immediate calendar verification, private arrival coordination, and seamless payment settlement.',
  conciergeHighlights: [
    {
      area: 'Private Airport & Chauffeur Transfers',
      detail:
        'Coordinated meet-and-greet arrivals from Murtala Muhammed International Airport directly to your residence threshold.',
    },
    {
      area: 'Dedicated Lagos Hospitality Desk',
      detail:
        'Direct WhatsApp and telephone access to your dedicated stay specialist from pre-arrival preparation through departure.',
    },
    {
      area: 'Corporate & Extended Stays',
      detail:
        'Tailored multi-week arrangements, consolidated invoicing, and discreet housekeeping schedules for executive and diaspora guests.',
    },
  ],
};

export const RESERVATION_LIFECYCLE = [
  {
    key: 'enquiry_received',
    label: 'Enquiry received',
    description: 'Your preferred dates, guest count, and residence selection have been logged with our desk.',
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
    description: 'Settlement is finalised and your private arrival dossier is issued.',
  },
] as const;

export const EXPERIENCE_PILLARS = [
  {
    number: '01',
    title: 'Thoughtfully Prepared Spaces',
    description:
      'Every property is presented with attention to atmosphere, cleanliness and comfort.',
    detail:
      'Our standard: Crisp pressed linens, balanced ambient lighting, and curated interiors prepared prior to arrival.',
  },
  {
    number: '02',
    title: 'Seamless Arrivals',
    description:
      'Make your arrival simple with clear instructions and an organised check-in experience.',
    detail:
      'Our standard: Structured pre-arrival directions, coordinated building access, and unhurried orientation.',
  },
  {
    number: '03',
    title: 'Everyday Convenience',
    description:
      'Enjoy practical amenities that make your stay comfortable, whether you’re visiting for work or leisure.',
    detail:
      'Our standard: Reliable high-speed connectivity, stocked kitchen essentials, and dedicated spaces to rest or work.',
  },
  {
    number: '04',
    title: 'Attentive Guest Support',
    description:
      'From the first enquiry to departure, our goal is to make every interaction feel considered.',
    detail:
      'Our standard: Direct concierge communication via enquiry form or WhatsApp from booking request through check-out.',
  },
] as const;

export const GUEST_TESTIMONIALS = [
  {
    id: 'guest-01',
    stayType: 'Executive Stay · 6 Nights',
    stayContext: 'The Meridian Suite · Victoria Island',
    quote:
      'Between back-to-back meetings in Victoria Island, returning to The Meridian felt like exhaling. Having genuine morning light over the walnut study desk and stepping behind fluted glass into utter stillness at night made a demanding work week feel effortless.',
    guestName: 'Tunde Adeyemi',
    guestRole: 'Managing Director, Infrastructure Advisory · London & Lagos',
  },
  {
    id: 'guest-02',
    stayType: 'Family Homecoming · 10 Nights',
    stayContext: 'The Solace Residence · Ikoyi',
    quote:
      'Landing in Lagos after an overnight flight with our children usually takes days to settle from. Our arrival directions were crystal clear, the rooms were cool and warmly lit before we walked in, and quiet Ikoyi mornings on that balcony felt like our own private home.',
    guestName: 'Chidinma & David Okafor',
    guestRole: 'Architectural Consultant & Family · Toronto',
  },
  {
    id: 'guest-03',
    stayType: 'Coastal Retreat · 4 Nights',
    stayContext: 'The Aurelle Penthouse · Eko Atlantic',
    quote:
      'Watching the Atlantic dusk settle from The Aurelle’s terrace while dinner was laid out on the travertine table is a memory we still talk about. The linen quality, acoustic calm, and quiet attentiveness of the team rivalled any boutique hotel we have stayed in.',
    guestName: 'Amara Benson',
    guestRole: 'Creative Director · Accra & Lagos',
  },
] as const;
