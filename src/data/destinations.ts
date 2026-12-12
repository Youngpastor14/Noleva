export interface Destination {
  slug: string;
  name: string;
  region: string;
  status: 'Active Portfolio (Illustrative Demo)' | 'Future Collection — Not Yet Bookable';
  isFuture: boolean;
  tagline: string;
  editorialIntro: string;
  lifestyleNotes: string;
  discoverySuggestions: string[];
  motif: 'ikoyi' | 'vi' | 'lekki' | 'eko' | 'dubai' | 'london' | 'accra';
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'ikoyi',
    name: 'Ikoyi',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio (Illustrative Demo)',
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
    motif: 'ikoyi',
  },
  {
    slug: 'victoria-island',
    name: 'Victoria Island',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio (Illustrative Demo)',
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
    motif: 'vi',
  },
  {
    slug: 'lekki',
    name: 'Lekki',
    region: 'Lagos, Nigeria (Phase 1 & Coastal Corridor)',
    status: 'Active Portfolio (Illustrative Demo)',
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
    motif: 'lekki',
  },
  {
    slug: 'eko-atlantic',
    name: 'Eko Atlantic',
    region: 'Lagos, Nigeria',
    status: 'Active Portfolio (Illustrative Demo)',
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
    motif: 'eko',
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    region: 'United Arab Emirates',
    status: 'Future Collection — Not Yet Bookable',
    isFuture: true,
    tagline: 'Upcoming desert-modernist residences.',
    editorialIntro:
      'As NŌLEVA expands beyond Lagos, our future Dubai collection explores serene, warm-minimalist apartments crafted as restorative counterpoints to the city’s pace.',
    lifestyleNotes:
      'Currently in curatorial exploration. Residences in Dubai are not yet open for reservations.',
    discoverySuggestions: [
      'Future architectural residences in quiet design-led districts',
      'Tailored arrivals for international & Nigerian travellers in transit',
    ],
    motif: 'dubai',
  },
  {
    slug: 'london',
    name: 'London',
    region: 'United Kingdom',
    status: 'Future Collection — Not Yet Bookable',
    isFuture: true,
    tagline: 'Upcoming Georgian & contemporary pied-à-terres.',
    editorialIntro:
      'Planned for travellers moving regularly between Lagos and Europe, our future London collection focuses on light-filled apartments in walkable residential neighbourhoods.',
    lifestyleNotes:
      'Currently in curatorial exploration. Residences in London are not yet open for reservations.',
    discoverySuggestions: [
      'Thoughtfully proportioned residential apartments with warm materiality',
      'Familiar NŌLEVA hospitality standards adapted for European stays',
    ],
    motif: 'london',
  },
  {
    slug: 'accra',
    name: 'Accra',
    region: 'Ghana',
    status: 'Future Collection — Not Yet Bookable',
    isFuture: true,
    tagline: 'Upcoming West African coastal sanctuaries.',
    editorialIntro:
      'Our envisioned Accra collection extends NŌLEVA’s West African roots into warm courtyard villas and design-led apartments in Ghana’s creative capital.',
    lifestyleNotes:
      'Currently in curatorial exploration. Residences in Accra are not yet open for reservations.',
    discoverySuggestions: [
      'Warm-climate architectural spaces celebrating local craft and stone',
      'Seamless regional travel across West Africa’s coastal capitals',
    ],
    motif: 'accra',
  },
];

export const ACTIVE_DESTINATIONS = DESTINATIONS.filter((d) => !d.isFuture);
export const FUTURE_DESTINATIONS = DESTINATIONS.filter((d) => d.isFuture);

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
