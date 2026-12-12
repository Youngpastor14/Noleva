export type PropertyCategory =
  | 'Luxury Penthouse'
  | 'Premium Apartment'
  | 'Executive Suite'
  | 'Private Residence'
  | 'Private Villa';

export type CollectionSlug =
  | 'city-stays'
  | 'penthouse-living'
  | 'private-residences'
  | 'luxury-villas';

export type AmenityKey =
  | 'High-speed Wi-Fi'
  | 'Fully equipped kitchen'
  | 'Kitchenette & espresso bar'
  | 'Air conditioning'
  | 'Smart television'
  | 'Dedicated workspace'
  | 'Secure access'
  | 'Housekeeping'
  | 'Parking'
  | 'Laundry facilities'
  | 'Swimming pool'
  | 'Private courtyard'
  | 'Panoramic terrace';

export interface SpatialStudyPlate {
  id: string;
  title: string;
  caption: string;
  aspectNote: string;
  image: string;
  imageAlt: string;
}

export interface Property {
  id: string;
  slug: string;
  code: string;
  name: string;
  location: string;
  destinationSlug: 'eko-atlantic' | 'ikoyi' | 'victoria-island' | 'lekki';
  category: PropertyCategory;
  collectionSlug: CollectionSlug;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  nightlyRateNgn: number;
  image: string;
  imageAlt: string;
  shortSummary: string;
  editorialDescription: string[];
  locationNote: string;
  checkInWindow: string;
  checkOutTime: string;
  minimumStayNights: number;
  amenities: AmenityKey[];
  houseRules: string[];
  spatialPlates: SpatialStudyPlate[];
  availabilityStatus: string;
  isFeatured?: boolean;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_noleva_sanctuary_1797064394292.jpg',
  alt: 'Warm arched doorway opening onto a serene contemporary Lagos residence at golden hour',
};

export const BRAND_INTRO_IMAGE = {
  src: '/src/assets/images/brand_intro_foyer_1797065287569.jpg',
  alt: 'Sunlit architectural foyer with arched timber doorway and travertine console table in a Lagos residence',
};

export const COLLECTIONS: {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  categoriesIncluded: PropertyCategory[];
  image: string;
  imageAlt: string;
}[] = [
  {
    slug: 'city-stays',
    title: 'City Stays',
    subtitle: 'Victoria Island & Ikoyi',
    description:
      'Composed apartments and executive suites suited to unhurried business travel and short city pauses.',
    categoriesIncluded: ['Executive Suite', 'Premium Apartment'],
    image: '/src/assets/images/collection_city_stays_1797065286553.jpg',
    imageAlt:
      'Tailored city apartment living room in Victoria Island with warm oak desk, linen seating, and soft afternoon light',
  },
  {
    slug: 'penthouse-living',
    title: 'Penthouse Living',
    subtitle: 'Eko Atlantic Skyline',
    description:
      'Elevated residences framed by Atlantic light, generous entertaining rooms, and horizon views.',
    categoriesIncluded: ['Luxury Penthouse'],
    image: '/src/assets/images/collection_penthouse_living_1797065286457.jpg',
    imageAlt:
      'High-floor coastal penthouse terrace and lounge at golden hour overlooking the Atlantic shoreline',
  },
  {
    slug: 'private-residences',
    title: 'Private Residences',
    subtitle: 'Lekki Phase 1',
    description:
      'Architectural homes built around walled gardens, quiet privacy, and longer residential rhythms.',
    categoriesIncluded: ['Private Residence'],
    image: '/src/assets/images/collection_private_residences_1797065288694.jpg',
    imageAlt:
      'Serene private residence dining and kitchen pavilion opening onto a walled tropical garden courtyard',
  },
  {
    slug: 'luxury-villas',
    title: 'Luxury Villas',
    subtitle: 'Coastal Lekki',
    description:
      'Expansive multi-suite retreats with private outdoor terraces, pool pavilions, and generous gathering spaces.',
    categoriesIncluded: ['Private Villa'],
    image: '/src/assets/images/collection_luxury_villas_1797065286840.jpg',
    imageAlt:
      'Contemporary coastal villa exterior with timber louvres, stone pool terrace, and tropical greenery at dusk',
  },
];

export const ALL_AMENITY_FILTERS: AmenityKey[] = [
  'High-speed Wi-Fi',
  'Fully equipped kitchen',
  'Air conditioning',
  'Smart television',
  'Dedicated workspace',
  'Secure access',
  'Housekeeping',
  'Parking',
  'Laundry facilities',
  'Swimming pool',
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-01',
    slug: 'the-aurelle-penthouse',
    code: 'Residence 01',
    name: 'The Aurelle Penthouse',
    location: 'Eko Atlantic, Lagos',
    destinationSlug: 'eko-atlantic',
    category: 'Luxury Penthouse',
    collectionSlug: 'penthouse-living',
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    nightlyRateNgn: 450000,
    image: '/src/assets/images/aurelle_penthouse_eko_1797064395232.jpg',
    imageAlt:
      'The Aurelle Penthouse living room with floor-to-ceiling windows overlooking the evening skyline in Eko Atlantic',
    shortSummary:
      'Panoramic top-floor penthouse defined by floor-to-ceiling glazing, warm timber ceilings, and sweeping coastal views.',
    editorialDescription: [
      'Positioned above Eko Atlantic’s emerging waterfront boulevard, The Aurelle Penthouse pairs expansive glazing with warm slatted timber ceilings and sculptural neutral upholstery.',
      'Three en-suite bedrooms are arranged away from the main reception room so gatherings on the sunset terrace never interrupt quiet rest. Natural travertine surfaces, brushed brass lighting, and full climate control establish a calm retreat high above the city.',
    ],
    locationNote:
      'Situated in Eko Atlantic, Lagos — planned coastal district known for broad oceanfront promenades and contemporary architecture.',
    checkInWindow: 'From 15:00 WAT (coordinated pre-arrival welcome)',
    checkOutTime: '11:00 WAT',
    minimumStayNights: 2,
    amenities: [
      'High-speed Wi-Fi',
      'Fully equipped kitchen',
      'Air conditioning',
      'Smart television',
      'Dedicated workspace',
      'Secure access',
      'Housekeeping',
      'Parking',
      'Laundry facilities',
      'Panoramic terrace',
    ],
    houseRules: [
      'Strictly non-smoking indoors; permitted only on designated exterior terrace areas where indicated.',
      'Maximum occupancy of 6 registered guests; unregistered overnight visitors are not permitted.',
      'Quiet hours observed from 22:00 WAT to protect resident privacy.',
      'Private celebratory gatherings require advance written approval prior to reservation confirmation.',
    ],
    spatialPlates: [
      {
        id: 'aurelle-exterior',
        title: 'Architectural Exterior',
        caption: 'Curved coastal glazing and waterfront promenade overlooking the Atlantic Ocean at dusk.',
        aspectNote: 'Eko Atlantic Waterfront · East-West Aspect',
        image: '/src/assets/images/dest_eko_atlantic_1797065783531.jpg',
        imageAlt: 'Modern waterfront apartment facade and promenade in Eko Atlantic, Lagos at twilight',
      },
      {
        id: 'aurelle-living',
        title: 'Living Room',
        caption: 'Slatted timber ceiling plane over custom bouclé seating and travertine tables.',
        aspectNote: 'Main Reception · 92 sqm Open Span',
        image: '/src/assets/images/aurelle_penthouse_eko_1797064395232.jpg',
        imageAlt: 'The Aurelle Penthouse main living salon with slatted timber ceiling and skyline glazing',
      },
      {
        id: 'aurelle-bedroom',
        title: 'Master Bedroom',
        caption: 'Acoustic drapery, walnut wall panelling, and travertine en-suite doorway overlooking dusk.',
        aspectNote: 'Primary Suite · Horizon Facing',
        image: '/src/assets/images/aurelle_master_suite_1797065288054.jpg',
        imageAlt: 'The Aurelle Penthouse master bedroom suite with walnut panelling overlooking the evening coast',
      },
      {
        id: 'aurelle-bath',
        title: 'Stone Bathroom',
        caption: 'Honed cream travertine vanity, walk-in glass rain shower, and brushed brass fixtures.',
        aspectNote: 'En-Suite Bath · Natural Daylight',
        image: '/src/assets/images/aurelle_stone_bath_1797065784542.jpg',
        imageAlt: 'Honed cream travertine penthouse spa bathroom with double vanity, freestanding tub, and brushed brass taps',
      },
      {
        id: 'aurelle-balcony',
        title: 'Balcony & City Views',
        caption: 'Wrap-around glass balustrade opening onto twilight coastal and skyline vistas.',
        aspectNote: 'Private Terrace · Atlantic Dusk',
        image: '/src/assets/images/collection_penthouse_living_1797065286457.jpg',
        imageAlt: 'Elevated penthouse terrace lounge at golden hour overlooking the Atlantic coastline',
      },
    ],
    availabilityStatus: 'Direct concierge booking · Immediate availability review',
    isFeatured: true,
  },
  {
    id: 'prop-02',
    slug: 'the-solace-residence',
    code: 'Residence 02',
    name: 'The Solace Residence',
    location: 'Ikoyi, Lagos',
    destinationSlug: 'ikoyi',
    category: 'Premium Apartment',
    collectionSlug: 'city-stays',
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    nightlyRateNgn: 280000,
    image: '/src/assets/images/solace_residence_ikoyi_1797064395587.jpg',
    imageAlt:
      'Calm contemporary apartment interior at The Solace Residence in Ikoyi with oak dining table and morning light',
    shortSummary:
      'Calm, light-filled two-bedroom Ikoyi apartment finished in chalk plaster, pale oak, and linen textures.',
    editorialDescription: [
      'Set along a leafy residential avenue in Ikoyi, The Solace Residence was composed around morning light and unhurried domestic rhythm.',
      'Full-height steel-framed doors open the dining and living salon onto a planted balcony, while two tranquil bedrooms sit in a separate private wing with generous wardrobe storage and dedicated work surfaces.',
    ],
    locationNote:
      'Located in Ikoyi, Lagos — established residential enclave celebrated for tree-lined streets, quietude, and proximity to galleries and dining.',
    checkInWindow: 'From 14:00 WAT (coordinated arrival)',
    checkOutTime: '11:00 WAT',
    minimumStayNights: 2,
    amenities: [
      'High-speed Wi-Fi',
      'Fully equipped kitchen',
      'Air conditioning',
      'Smart television',
      'Dedicated workspace',
      'Secure access',
      'Housekeeping',
      'Parking',
      'Laundry facilities',
    ],
    houseRules: [
      'No smoking inside the apartment or stairwell.',
      'Maximum occupancy of 4 guests.',
      'Quiet residential building hours apply after 22:00 WAT.',
      'Pets are not accommodated in this residence.',
    ],
    spatialPlates: [
      {
        id: 'solace-living',
        title: 'Dining & Salon',
        caption: 'Six-seat pale oak dining table beside full-height folding terrace doors.',
        aspectNote: 'Living & Dining · Morning Light',
        image: '/src/assets/images/solace_residence_ikoyi_1797064395587.jpg',
        imageAlt: 'The Solace Residence open-plan dining room and sunlit living salon in Ikoyi',
      },
      {
        id: 'solace-bedroom',
        title: 'Primary & Guest Suites',
        caption: 'Two restful bedrooms dressed in breathable cotton-linen bedding.',
        aspectNote: 'Private Wing · Two En-Suites',
        image: '/src/assets/images/aurelle_master_suite_1797065288054.jpg',
        imageAlt: 'Tranquil en-suite bedroom finished in warm walnut timber and soft linen bedding',
      },
      {
        id: 'solace-terrace',
        title: 'Planted Balcony',
        caption: 'Travertine coffee table framed by potted tropical palms in soft morning light.',
        aspectNote: 'Outdoor Niche · Leafy Aspect',
        image: '/src/assets/images/journal_lagos_morning_1797065782619.jpg',
        imageAlt: 'Sunlit planted balcony terrace with travertine table and lush potted tropical palms',
      },
    ],
    availabilityStatus: 'Direct concierge booking · Immediate availability review',
  },
  {
    id: 'prop-03',
    slug: 'the-meridian-suite',
    code: 'Residence 03',
    name: 'The Meridian Suite',
    location: 'Victoria Island, Lagos',
    destinationSlug: 'victoria-island',
    category: 'Executive Suite',
    collectionSlug: 'city-stays',
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    nightlyRateNgn: 180000,
    image: '/src/assets/images/meridian_suite_vi_1797064395623.jpg',
    imageAlt:
      'The Meridian Suite in Victoria Island featuring a bespoke walnut writing desk and fluted glass bedroom partition',
    shortSummary:
      'Tailored one-bedroom executive suite with fluted glass zoning, walnut study desk, and serene evening lighting.',
    editorialDescription: [
      'Designed specifically for solo executives and couples visiting Victoria Island, The Meridian Suite separates focused work from deep rest without sacrificing spatial warmth.',
      'A bespoke walnut writing desk anchors the study zone alongside a leather reading chair, while a fluted bronze-framed glass partition reveals a quiet king bedroom layered in textured wool and warm table lighting.',
    ],
    locationNote:
      'Located in Victoria Island, Lagos — the commercial and cultural heart of the city with straightforward access to corporate offices and dining.',
    checkInWindow: 'From 14:00 WAT (express check-in instructions)',
    checkOutTime: '12:00 WAT',
    minimumStayNights: 1,
    amenities: [
      'High-speed Wi-Fi',
      'Kitchenette & espresso bar',
      'Air conditioning',
      'Smart television',
      'Dedicated workspace',
      'Secure access',
      'Housekeeping',
      'Parking',
    ],
    houseRules: [
      'Smoke-free suite throughout.',
      'Suitable for up to 2 guests.',
      'Commercial photography or events are not permitted without prior written consent.',
    ],
    spatialPlates: [
      {
        id: 'meridian-workspace',
        title: 'Executive Study',
        caption: 'Full-width walnut desk, task illumination, and acoustic panelling for focused calls.',
        aspectNote: 'Study Zone · Fluted Glass Screen',
        image: '/src/assets/images/meridian_suite_vi_1797064395623.jpg',
        imageAlt: 'Bespoke walnut study desk and fluted bronze glass partition inside The Meridian Suite',
      },
      {
        id: 'meridian-bedroom',
        title: 'Living & Reading Lounge',
        caption: 'Quiet seating corner, blackout drapery, and dual-zone climate control.',
        aspectNote: 'Private Lounge · Courtyard Aspect',
        image: '/src/assets/images/collection_city_stays_1797065286553.jpg',
        imageAlt: 'Warm oak and linen sitting salon inside The Meridian Suite',
      },
      {
        id: 'meridian-bath',
        title: 'Walk-in Shower Suite',
        caption: 'Warm stone tiling, illuminated vanity mirror, and curated bath linens.',
        aspectNote: 'En-Suite · Brushed Brass Hardware',
        image: '/src/assets/images/aurelle_stone_bath_1797065784542.jpg',
        imageAlt: 'Travertine stone bathroom with frameless walk-in rain shower and brushed brass taps',
      },
    ],
    availabilityStatus: 'Direct concierge booking · Immediate availability review',
  },
  {
    id: 'prop-04',
    slug: 'the-maison-courtyard',
    code: 'Residence 04',
    name: 'The Maison Courtyard',
    location: 'Lekki Phase 1, Lagos',
    destinationSlug: 'lekki',
    category: 'Private Residence',
    collectionSlug: 'private-residences',
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    nightlyRateNgn: 350000,
    image: '/src/assets/images/maison_courtyard_lekki_1797064395649.jpg',
    imageAlt:
      'The Maison Courtyard in Lekki Phase 1 opening onto a private walled limestone courtyard with timber pergola',
    shortSummary:
      'Three-bedroom contemporary residence built around an intimate walled courtyard and timber-shaded garden lounge.',
    editorialDescription: [
      'The Maison Courtyard turns inward toward an architectural garden room paved in natural limestone and framed by tropical foliage in carved stone planters.',
      'Retractable glass walls merge the indoor living room and oak kitchen with the shaded pergola outside, creating a deeply private sanctuary suited to families, creative retreats, and extended Lagos stays.',
    ],
    locationNote:
      'Situated in Lekki Phase 1, Lagos — vibrant neighbourhood pairing residential privacy with independent cafés, studios, and galleries.',
    checkInWindow: 'From 15:00 WAT (host-assisted arrival)',
    checkOutTime: '11:00 WAT',
    minimumStayNights: 2,
    amenities: [
      'High-speed Wi-Fi',
      'Fully equipped kitchen',
      'Air conditioning',
      'Smart television',
      'Secure access',
      'Housekeeping',
      'Parking',
      'Laundry facilities',
      'Private courtyard',
    ],
    houseRules: [
      'Strictly non-smoking inside the residence.',
      'Maximum 6 guests overnight.',
      'Respectful neighbourhood sound levels after 22:00 WAT.',
      'No commercial events or amplified outdoor sound.',
    ],
    spatialPlates: [
      {
        id: 'maison-courtyard',
        title: 'Walled Courtyard',
        caption: 'Timber pergola, limestone pavers, and lush tropical planting for private outdoor mornings.',
        aspectNote: 'Private Garden · 58 sqm',
        image: '/src/assets/images/maison_courtyard_lekki_1797064395649.jpg',
        imageAlt: 'Private walled limestone courtyard with timber pergola and tropical foliage in Lekki Phase 1',
      },
      {
        id: 'maison-living',
        title: 'Indoor-Outdoor Salon',
        caption: 'Sliding glass threshold linking the concrete-and-oak dining pavilion to the garden.',
        aspectNote: 'Ground Level · Cross-Ventilated',
        image: '/src/assets/images/collection_private_residences_1797065288694.jpg',
        imageAlt: 'Open dining pavilion and kitchen overlooking the planted garden courtyard',
      },
      {
        id: 'maison-bedroom',
        title: 'Upper Bedrooms',
        caption: 'Three calm en-suite bedrooms shielded from street noise.',
        aspectNote: 'First Floor · Three Suites',
        image: '/src/assets/images/aurelle_master_suite_1797065288054.jpg',
        imageAlt: 'Upper-level serene master suite with dark timber accents and crisp cotton linens',
      },
    ],
    availabilityStatus: 'Direct concierge booking · Immediate availability review',
  },
  {
    id: 'prop-05',
    slug: 'the-shoreline-villa',
    code: 'Residence 05',
    name: 'The Shoreline Villa',
    location: 'Lekki, Lagos',
    destinationSlug: 'lekki',
    category: 'Private Villa',
    collectionSlug: 'luxury-villas',
    bedrooms: 4,
    bathrooms: 4,
    maxGuests: 8,
    nightlyRateNgn: 550000,
    image: '/src/assets/images/shoreline_villa_lekki_1797064396448.jpg',
    imageAlt:
      'The Shoreline Villa in Lekki at sunset with a mirror-like plunge pool, travertine terrace, and shaded daybed pavilion',
    shortSummary:
      'Expansive four-bedroom coastal villa featuring a private plunge pool, travertine sun terrace, and shaded pavilion.',
    editorialDescription: [
      'Conceived for unhurried group gatherings and milestone stays along the Lekki corridor, The Shoreline Villa balances architectural scale with effortless warmth.',
      'Wide sliding glass panels open the double-living salon directly onto a travertine terrace, still swimming pool, and timber daybed pavilion. Four spacious en-suite bedrooms upstairs give every guest private retreat.',
    ],
    locationNote:
      'Located in Lekki, Lagos — coastal corridor offering generous plot proportions and calm evening horizons.',
    checkInWindow: 'From 15:00 WAT (dedicated residence orientation)',
    checkOutTime: '11:00 WAT',
    minimumStayNights: 2,
    amenities: [
      'High-speed Wi-Fi',
      'Fully equipped kitchen',
      'Air conditioning',
      'Smart television',
      'Dedicated workspace',
      'Secure access',
      'Housekeeping',
      'Parking',
      'Laundry facilities',
      'Swimming pool',
    ],
    houseRules: [
      'Indoor areas are strictly smoke-free.',
      'Maximum occupancy of 8 registered guests.',
      'Poolside glass is discouraged; unbreakable poolside drinkware is provided.',
      'Gatherings beyond registered guests require prior written agreement.',
    ],
    spatialPlates: [
      {
        id: 'shoreline-exterior',
        title: 'Villa & Pool Terrace',
        caption: 'Travertine terrace framing a calm plunge pool and timber daybed pavilion.',
        aspectNote: 'Exterior Grounds · Sunset Aspect',
        image: '/src/assets/images/shoreline_villa_lekki_1797064396448.jpg',
        imageAlt: 'The Shoreline Villa plunge pool, travertine deck, and timber daybed pavilion at sunset',
      },
      {
        id: 'shoreline-living',
        title: 'Poolside Pavilion',
        caption: 'Shaded outdoor entertaining loggia opening seamlessly onto coastal gardens.',
        aspectNote: 'Ground Floor · 8-Guest Gathering',
        image: '/src/assets/images/collection_luxury_villas_1797065286840.jpg',
        imageAlt: 'Coastal villa facade with slatted timber louvres, stone pool deck, and tropical evening light',
      },
      {
        id: 'shoreline-bedroom',
        title: 'Four En-Suite Bedrooms',
        caption: 'Upper-level private suites with timber soffits and coastal light.',
        aspectNote: 'Upper Level · Four Suites',
        image: '/src/assets/images/aurelle_master_suite_1797065288054.jpg',
        imageAlt: 'Spacious upper-level en-suite villa bedroom with warm timber panelling',
      },
    ],
    availabilityStatus: 'Direct concierge booking · Immediate availability review',
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getRelatedProperties(current: Property, limit = 2): Property[] {
  return PROPERTIES.filter((p) => p.id !== current.id).slice(0, limit);
}
