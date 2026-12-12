export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  leadParagraph: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  closingNote: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'making-the-most-of-a-weekend-in-lagos',
    title: 'Making the Most of a Weekend in Lagos',
    category: 'Destination Notes',
    readTime: '4 min read',
    publishedLabel: 'Journal · Volume I',
    excerpt:
      'A slower way to experience Lagos — pairing quiet architectural mornings with galleries, coastal light, and unhurried evening tables.',
    image: '/src/assets/images/journal_lagos_morning_1797065782619.jpg',
    imageAlt: 'Sunlit Lagos balcony terrace with pour-over coffee on a travertine table and tropical palms',
    leadParagraph:
      'Lagos is often introduced through its momentum, yet the city reveals a remarkably tender rhythm when you give your mornings room to breathe.',
    sections: [
      {
        heading: 'Begin with Morning Stillness',
        paragraphs: [
          'Before the afternoon heat settles in, residential avenues in Ikoyi and quiet terraces in Lekki carry a gentle stillness. Brewing coffee in a sunlit kitchen or stepping onto a planted balcony sets a tone that carries through the rest of the day.',
          'Rather than packing an itinerary from dawn, leave space for an unhurried breakfast and a walk while the light remains soft.',
        ],
      },
      {
        heading: 'Curate Two Anchors Per Day',
        paragraphs: [
          'Choose a single cultural anchor in the afternoon — perhaps a contemporary exhibition, a ceramicist’s studio, or a quiet bookshop — followed by an evening reservation where conversation can linger.',
          'When your residence feels genuinely restorative to return to, you spend less energy chasing every corner of the city and more time savouring the places you actually visit.',
        ],
      },
    ],
    closingNote:
      'The finest weekends in Lagos are measured not by how much ground you cover, but by how naturally the city feels yours.',
  },
  {
    slug: 'the-little-details-that-make-a-stay-feel-special',
    title: 'The Little Details That Make a Stay Feel Special',
    category: 'Hospitality Craft',
    readTime: '3 min read',
    publishedLabel: 'Journal · Volume I',
    excerpt:
      'Why thoughtful lighting, clear arrival guidance, and tactile natural materials matter more than spectacle.',
    image: '/src/assets/images/brand_intro_foyer_1797065287569.jpg',
    imageAlt: 'Sunlit arched timber doorway and travertine console table welcoming guests into a NŌLEVA residence',
    leadParagraph:
      'Memorable hospitality rarely announces itself loudly. More often, it arrives in the quiet reassurance that someone thought through your evening before you walked through the doorway.',
    sections: [
      {
        heading: 'The Choreography of Arrival',
        paragraphs: [
          'After a flight or a long drive across town, clarity is the greatest luxury. Clear access directions, warm indirect lighting already switched on, and cool conditioned air immediately lower the shoulders.',
          'We design arrivals to feel calm and intuitive, removing unnecessary friction between the threshold and your first moment of rest.',
        ],
      },
      {
        heading: 'Materials That Age with Grace',
        paragraphs: [
          'A travertine table cool to the touch, heavy linen curtains that soften afternoon glare, and a properly proportioned writing desk remind guests that a room was made for living rather than merely photographing.',
          'When every practical detail works quietly in the background, comfort becomes effortless.',
        ],
      },
    ],
    closingNote:
      'At NŌLEVA, restraint and warmth walk together — because true comfort lives in what has been quietly considered.',
  },
  {
    slug: 'finding-your-perfect-city-escape',
    title: 'Finding Your Perfect City Escape',
    category: 'Curated Living',
    readTime: '4 min read',
    publishedLabel: 'Journal · Volume I',
    excerpt:
      'How to match a residence to the way you travel — whether you need an executive study, a walled courtyard, or a horizon terrace.',
    image: '/src/assets/images/collection_city_stays_1797065286553.jpg',
    imageAlt: 'Calm city apartment living salon with bespoke oak desk and warm linen seating in Victoria Island',
    leadParagraph:
      'Every journey asks something different of the space you return to. Choosing well begins with understanding the pace of your visit.',
    sections: [
      {
        heading: 'For Focused Work & Short Visits',
        paragraphs: [
          'When days are shaped by meetings and calls, spatial separation matters. A dedicated study desk, reliable connectivity, and calm acoustic zoning turn an executive suite like The Meridian into a reliable personal base.',
        ],
      },
      {
        heading: 'For Gatherings & Unhurried Retreats',
        paragraphs: [
          'When travelling with family or friends, shared light and outdoor thresholds define the stay. A walled garden in Lekki Phase 1 or a sunset terrace overlooking Eko Atlantic creates natural gathering points without sacrificing private bedrooms.',
        ],
      },
    ],
    closingNote:
      'Whether for two nights or two weeks, the right space quietly adapts to the life you bring with you.',
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
