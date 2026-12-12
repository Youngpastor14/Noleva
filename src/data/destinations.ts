export interface Destination {
  slug: string;
  name: string;
  region: string;
  status: 'Active Portfolio' | 'Future Collection — Coming Soon';
  isFuture: boolean;
  tagline: string;
  editorialIntro: string;
  lifestyleNotes: string;
  discoverySuggestions: string[];
  image: string;
  imageAlt: string;
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'ikoyi',
    name: 'Ikoyi',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio',
    isFuture: false,
    tagline: 'Tree-lined quietude and unhurried residential poise.',
    editorialIntro:
      'Ikoyi remains one of Lagos’s most composed neighbourhoods — defined by mature canopy avenues, low-rise architecture, and an unhurried residential cadence prized by returning diaspora and diplomatic guests.',
    lifestyleNotes:
      'Ideal for guests who favour quiet mornings, understated neighbourhood cafés, contemporary art spaces, and calm returns at dusk.',
    discoverySuggestions: [
      'Morning walks along shaded residential avenues in Old Ikoyi',
      'Unhurried brunch and specialty coffee spots tucked off Bourdillon and Glover',
      'Afternoon visits to local contemporary galleries and design boutiques',
    ],
    image: '/src/assets/images/dest_ikoyi_lagos_1797065782206.jpg',
    imageAlt: 'Shaded tree-lined residential avenue and warm limestone residence in Old Ikoyi, Lagos',
  },
  {
    slug: 'victoria-island',
    name: 'Victoria Island',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio',
    isFuture: false,
    tagline: 'Connected city energy softened by private sanctuaries.',
    editorialIntro:
      'At the commercial and cultural crossroads of Lagos, Victoria Island places corporate headquarters, independent restaurants, and cultural venues within easy reach — while NŌLEVA interiors restore quiet composure once the door closes.',
    lifestyleNotes:
      'Well suited to business travellers, short executive visits, and guests seeking lively dining rooms balanced with peaceful sleep.',
    discoverySuggestions: [
      'Evening dining across Victoria Island’s contemporary West African kitchens',
      'Dedicated daytime workspaces and quiet lounges for focused remote work',
      'Sunset coastal views toward the Atlantic edge',
    ],
    image: '/src/assets/images/dest_vi_lagos_1797065781126.jpg',
    imageAlt: 'Palm-lined architectural avenue and warm travertine facades in Victoria Island, Lagos at golden hour',
  },
  {
    slug: 'lekki',
    name: 'Lekki',
    region: 'Lagos, Nigeria (Phase 1 & Coastal Corridor)',
    status: 'Active Portfolio',
    isFuture: false,
    tagline: 'Contemporary courtyards, creative studios, and coastal villas.',
    editorialIntro:
      'Stretching from the vibrant independent enclave of Lekki Phase 1 toward broader coastal residences, Lekki invites a slower, indoor-outdoor way of inhabiting the city.',
    lifestyleNotes:
      'Suited to families, small groups, and longer creative stays anchored by private courtyards, pool terraces, and bright contemporary architecture.',
    discoverySuggestions: [
      'Independent design studios, concept stores, and artisan bakeries in Lekki Phase 1',
      'Unhurried courtyard mornings and late-afternoon swims at private villa grounds',
      'Nature walks along coastal conservation boardwalks',
    ],
    image: '/src/assets/images/dest_lekki_lagos_1797065782050.jpg',
    imageAlt: 'Sunlit sandstone garden pathway and coastal residential retreat overlooking the ocean in Lekki, Lagos',
  },
  {
    slug: 'eko-atlantic',
    name: 'Eko Atlantic',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio',
    isFuture: false,
    tagline: 'Elevated skyline architecture facing the Atlantic horizon.',
    editorialIntro:
      'Rising directly beside the oceanfront, Eko Atlantic introduces wide engineered boulevards, dramatic high-rise perspectives, and an international sense of scale overlooking the Atlantic.',
    lifestyleNotes:
      'Created for guests seeking panoramic light, private terrace entertaining, and contemporary penthouse living.',
    discoverySuggestions: [
      'Golden-hour walks along the oceanfront promenade',
      'Horizon-facing terrace evenings watching ships trace the Atlantic',
      'Private elevated living with effortless links to Victoria Island',
    ],
    image: '/src/assets/images/dest_eko_atlantic_1797065783531.jpg',
    imageAlt: 'Modern waterfront apartment towers and oceanfront promenade in Eko Atlantic, Lagos at twilight',
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    region: 'United Arab Emirates',
    status: 'Future Collection — Coming Soon',
    isFuture: true,
    tagline: 'Upcoming desert-modernist residences.',
    editorialIntro:
      'As NŌLEVA expands beyond Lagos, our upcoming Dubai collection explores serene, warm-minimalist apartments crafted as restorative counterpoints to the city’s pace.',
    lifestyleNotes:
      'Currently in curatorial preparation. Residences in Dubai are not yet open for reservations.',
    discoverySuggestions: [
      'Future architectural residences in quiet design-led districts',
      'Tailored arrivals for international & Nigerian travellers in transit',
    ],
    image: '/src/assets/images/collection_penthouse_living_1797065286457.jpg',
    imageAlt: 'Horizon-facing penthouse terrace overlooking calm coastal twilight light',
  },
  {
    slug: 'london',
    name: 'London',
    region: 'United Kingdom',
    status: 'Future Collection — Coming Soon',
    isFuture: true,
    tagline: 'Upcoming Georgian & contemporary pied-à-terres.',
    editorialIntro:
      'Planned for travellers moving regularly between Lagos and Europe, our upcoming London collection focuses on light-filled apartments in walkable residential neighbourhoods.',
    lifestyleNotes:
      'Currently in curatorial preparation. Residences in London are not yet open for reservations.',
    discoverySuggestions: [
      'Thoughtfully proportioned residential apartments with warm materiality',
      'Familiar NŌLEVA hospitality standards adapted for European stays',
    ],
    image: '/src/assets/images/brand_intro_foyer_1797065287569.jpg',
    imageAlt: 'Warm sunlit architectural entrance foyer with arched timber doorway and stone console',
  },
  {
    slug: 'accra',
    name: 'Accra',
    region: 'Ghana',
    status: 'Future Collection — Coming Soon',
    isFuture: true,
    tagline: 'Upcoming West African coastal sanctuaries.',
    editorialIntro:
      'Our envisioned Accra collection extends NŌLEVA’s West African roots into warm courtyard villas and design-led apartments in Ghana’s creative capital.',
    lifestyleNotes:
      'Currently in curatorial preparation. Residences in Accra are not yet open for reservations.',
    discoverySuggestions: [
      'Warm-climate architectural spaces celebrating local craft and stone',
      'Seamless regional travel across West Africa’s coastal capitals',
    ],
    image: '/src/assets/images/collection_private_residences_1797065288694.jpg',
    imageAlt: 'Contemporary West African residential pavilion opening onto a private planted courtyard',
  },
];

export const ACTIVE_DESTINATIONS = DESTINATIONS.filter((d) => !d.isFuture);
export const FUTURE_DESTINATIONS = DESTINATIONS.filter((d) => d.isFuture);

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
