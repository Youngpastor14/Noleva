import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  KeyRound,
  Layers,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EXPERIENCE_PILLARS,
  GUEST_TESTIMONIALS,
} from '../data/brand';
import { ACTIVE_DESTINATIONS, FUTURE_DESTINATIONS } from '../data/destinations';
import { JOURNAL_ARTICLES } from '../data/journal';
import {
  BRAND_INTRO_IMAGE,
  COLLECTIONS,
  HERO_IMAGE,
  PROPERTIES,
  Property,
} from '../data/stays';
import { formatNaira } from '../utils/booking';
import { BookingSearchBar, SearchCriteria } from '../components/BookingSearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSearchStays: (criteria: SearchCriteria) => void;
  initialCriteria: SearchCriteria;
}

export function HomePage({
  onNavigate,
  onSearchStays,
  initialCriteria,
}: HomePageProps) {
  const aurelle = PROPERTIES[0];
  const [activePlateIndex, setActivePlateIndex] = useState(1); // Default to Living Room photo
  const [selectedAmenityPropertyId, setSelectedAmenityPropertyId] = useState<string>(
    PROPERTIES[0].id
  );
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const selectedAmenityProperty: Property =
    PROPERTIES.find((p) => p.id === selectedAmenityPropertyId) || PROPERTIES[0];

  const activePlate = aurelle.spatialPlates[activePlateIndex] || aurelle.spatialPlates[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  const pillarIcons = [Sparkles, KeyRound, Layers, MessageSquare];

  return (
    <div>
      {/* SECTION 02: CINEMATIC HERO + INTEGRATED BOOKING INTERFACE */}
      <section className="relative bg-[#30242B] text-[#F1E9E0]">
        <div className="relative min-h-[68vh] sm:min-h-[74vh] lg:min-h-[82vh] flex items-end">
          <div className="absolute inset-0 overflow-hidden">
            <ResilientImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="NŌLEVA Lagos Sanctuary"
              loading="eager"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#30242B]/92 via-[#30242B]/45 to-[#30242B]/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-10 sm:pb-14 lg:pb-16">
            <div className="max-w-3xl space-y-5 sm:space-y-6">
              <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#F1E9E0]/90">
                Curated Stays &amp; Hospitality · Lagos, Nigeria
              </p>
              <h1 className="font-display text-[36px] sm:text-5xl lg:text-[62px] leading-[1.06] font-normal text-balance text-[#F8F6F2]">
                Somewhere beautiful to call yours, for a while.
              </h1>
              <p className="text-base sm:text-lg text-[#F1E9E0]/90 max-w-xl leading-relaxed">
                Discover thoughtfully curated stays designed around comfort, privacy and the
                pleasure of being somewhere exceptional.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/stays')}
                  className="min-h-[46px] px-7 py-3 bg-[#F1E9E0] text-[#30242B] hover:bg-[#F8F6F2] transition-colors text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Our Stays</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="min-h-[46px] px-7 py-3 border border-[#F1E9E0]/50 text-[#F1E9E0] hover:bg-[#F1E9E0]/12 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  Discover NŌLEVA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Booking Search Strip — clean flush alignment on mobile, soft elevation on desktop */}
        <div className="bg-[#F1E9E0] border-b border-[#30242B]/10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-4 sm:pt-0 sm:-mt-6 lg:-mt-8 pb-6 sm:pb-8 relative z-20">
            <BookingSearchBar initialCriteria={initialCriteria} onSearch={onSearchStays} />
          </div>
        </div>
      </section>

      {/* SECTION 03: BRAND INTRODUCTION */}
      <section className="bg-[#F8F6F2] py-16 sm:py-20 lg:py-28 border-b border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Philosophy · NŌLEVA (noh-LEE-vah)
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                More than a place to stay.
              </h2>
              <div className="space-y-4 text-base text-[#393438] leading-relaxed max-w-xl">
                <p>We believe a great stay begins with how a space makes you feel.</p>
                <p>
                  At NŌLEVA, every detail matters. From the atmosphere of a beautifully prepared
                  room to the ease of arriving and settling in, we bring together thoughtfully
                  selected spaces and attentive hospitality to make every visit feel special.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#393438]/85">
                <span>Thoughtful spaces</span>
                <span aria-hidden="true">·</span>
                <span>Effortless hospitality</span>
                <span aria-hidden="true">·</span>
                <span>Personal comfort</span>
                <span aria-hidden="true">·</span>
                <span>Memorable experiences</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="text-sm font-medium text-[#30242B] border-b border-[#30242B]/30 pb-0.5 hover:border-[#725835] hover:text-[#725835] transition-colors cursor-pointer"
                >
                  Discover our hospitality approach →
                </button>
              </div>
            </div>

            {/* Sunlit architectural interior foyer photograph */}
            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col bg-[#F1E9E0]/60 border border-[#30242B]/12">
                <div className="aspect-[4/3] lg:flex-1 lg:aspect-auto overflow-hidden">
                  <ResilientImage
                    src={BRAND_INTRO_IMAGE.src}
                    alt={BRAND_INTRO_IMAGE.alt}
                    fallbackTitle="NŌLEVA Arrival Sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-6 py-4 border-t border-[#30242B]/10 flex items-center justify-between gap-4 text-xs text-[#393438]/85">
                  <span>Architectural Threshold &amp; Warm Materiality</span>
                  <span className="font-display italic text-sm text-[#30242B]">
                    Arrive well. Stay beautifully.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: SIGNATURE STAYS */}
      <section className="bg-[#F8F6F2] py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#30242B]/12 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Signature Collection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                Find a stay that feels like you.
              </h2>
              <p className="text-base text-[#393438]/90 leading-relaxed">
                From elegant city apartments to spacious private retreats, discover spaces made for
                different ways of travelling.
              </p>
            </div>
            <div className="flex flex-col lg:items-end gap-2">
              <p className="text-xs text-[#393438]/80">
                Direct concierge reservations · Lagos portfolio
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/stays')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
              >
                <span>View all five residences</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Art-directed asymmetric layout with aligned image baselines at lg */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex">
                <PropertyCard
                  property={PROPERTIES[0]}
                  onSelect={(slug) => onNavigate(`/stays/${slug}`)}
                  imageFrameClass="aspect-[4/3] lg:aspect-auto lg:h-[400px]"
                />
              </div>
              <div className="lg:col-span-5 flex">
                <PropertyCard
                  property={PROPERTIES[1]}
                  onSelect={(slug) => onNavigate(`/stays/${slug}`)}
                  imageFrameClass="aspect-[4/3] lg:aspect-auto lg:h-[400px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex">
                <PropertyCard
                  property={PROPERTIES[2]}
                  onSelect={(slug) => onNavigate(`/stays/${slug}`)}
                  imageFrameClass="aspect-[4/3] lg:aspect-auto lg:h-[380px]"
                />
              </div>
              <div className="lg:col-span-7 flex">
                <PropertyCard
                  property={PROPERTIES[3]}
                  onSelect={(slug) => onNavigate(`/stays/${slug}`)}
                  imageFrameClass="aspect-[4/3] lg:aspect-auto lg:h-[380px]"
                />
              </div>
            </div>

            {/* Full-width horizontal editorial showcase for Property 05 */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 bg-[#F1E9E0]/55 border border-[#30242B]/12 hover:border-[#30242B]/30 transition-colors items-stretch">
              <button
                type="button"
                onClick={() => onNavigate(`/stays/${PROPERTIES[4].slug}`)}
                className="lg:col-span-7 overflow-hidden text-left cursor-pointer"
                aria-label={`View ${PROPERTIES[4].name}`}
              >
                <div className="aspect-[4/3] lg:aspect-auto lg:h-[420px] w-full overflow-hidden">
                  <ResilientImage
                    src={PROPERTIES[4].image}
                    alt={PROPERTIES[4].imageAlt}
                    fallbackTitle={PROPERTIES[4].name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#725835] font-medium">
                    <span>{PROPERTIES[4].location}</span>
                    <span className="text-[#393438]/75 font-normal">{PROPERTIES[4].category}</span>
                  </div>
                  <h3 className="font-display text-3xl text-[#30242B]">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/stays/${PROPERTIES[4].slug}`)}
                      className="text-left hover:text-[#725835] transition-colors cursor-pointer"
                    >
                      {PROPERTIES[4].name}
                    </button>
                  </h3>
                  <p className="text-sm sm:text-base text-[#393438]/90 leading-relaxed">
                    {PROPERTIES[4].shortSummary}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#30242B]/12 flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#393438]/80 tabular-nums">
                      {PROPERTIES[4].bedrooms} Bed · {PROPERTIES[4].bathrooms} Bath ·{' '}
                      {PROPERTIES[4].maxGuests} Guests
                    </p>
                    <p className="text-base font-medium text-[#30242B] tabular-nums">
                      {formatNaira(PROPERTIES[4].nightlyRateNgn)}{' '}
                      <span className="text-xs font-normal text-[#393438]/75">/ night</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/stays/${PROPERTIES[4].slug}`)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>View Stay</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 05: ACCOMMODATION COLLECTIONS */}
      <section className="bg-[#F1E9E0] py-16 sm:py-20 lg:py-28 border-y border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
              Collections
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
              Different spaces. One thoughtful standard.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COLLECTIONS.map((col) => (
              <div key={col.slug} className="group flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/stays?collection=${col.slug}`)}
                    className="w-full aspect-[4/3] overflow-hidden block cursor-pointer bg-[#30242B]"
                    aria-label={`Explore ${col.title}`}
                  >
                    <ResilientImage
                      src={col.image}
                      alt={col.imageAlt}
                      fallbackTitle={col.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="space-y-2">
                    <p className="text-xs text-[#725835] font-medium">{col.subtitle}</p>
                    <h3 className="font-display text-2xl text-[#30242B]">{col.title}</h3>
                    <p className="text-sm text-[#393438]/90 leading-relaxed">{col.description}</p>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#30242B]/12">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/stays?collection=${col.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
                  >
                    <span>Explore {col.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: THE NŌLEVA EXPERIENCE (Editorial Ruled Index — No Box-Grid Cliché) */}
      <section className="bg-[#F8F6F2] py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
              The NŌLEVA Experience
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
              Comfort is in the details.
            </h2>
            <p className="text-base text-[#393438]/85 leading-relaxed">
              Our hospitality standards guide how each residence is prepared, introduced, and
              supported from first enquiry to check-out.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/experiences')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#30242B] border-b border-[#30242B]/30 pb-0.5 hover:border-[#725835] hover:text-[#725835] transition-colors cursor-pointer"
              >
                <span>Discover guest hospitality</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#30242B]/12 border-t border-b border-[#30242B]/12">
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const Icon = pillarIcons[idx];
              return (
                <div key={pillar.number} className="py-7 sm:py-8 flex flex-col sm:flex-row gap-4 sm:gap-8">
                  <div className="flex items-center sm:items-start gap-3 sm:w-28 shrink-0 text-xs font-medium text-[#725835] tabular-nums">
                    <span>{pillar.number}</span>
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="space-y-2.5 flex-1">
                    <h3 className="font-display text-2xl text-[#30242B]">{pillar.title}</h3>
                    <p className="text-base text-[#393438] leading-relaxed">{pillar.description}</p>
                    <p className="text-xs text-[#393438]/80 leading-relaxed pt-1">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07: DESTINATION DISCOVERY */}
      <section className="bg-[#F1E9E0]/65 py-16 sm:py-20 lg:py-28 border-y border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Locations
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                Discover somewhere new.
              </h2>
              <p className="text-base text-[#393438]/90 leading-relaxed">
                Rooted in Lagos’s distinct neighbourhoods, with future collections thoughtfully
                planned beyond Nigeria.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/destinations')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
            >
              <span>All destination guides</span>
              <Compass className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACTIVE_DESTINATIONS.map((dest) => (
              <article
                key={dest.slug}
                className="bg-[#F8F6F2] border border-[#30242B]/12 flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#30242B]/10 bg-[#30242B]">
                    <ResilientImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      fallbackTitle={dest.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs text-[#393438]/80">{dest.region}</p>
                    <h3 className="font-display text-2xl text-[#30242B]">{dest.name}</h3>
                    <p className="text-sm text-[#393438]/90 leading-relaxed">{dest.tagline}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${dest.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
                  >
                    <span>Explore {dest.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Future Collections (explicitly non-bookable) */}
          <div className="pt-8 border-t border-[#30242B]/12 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl text-[#30242B]">
                Future International Collections
              </h3>
              <span className="text-xs text-[#393438]/85">
                Upcoming destinations · Not currently open for bookings
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {FUTURE_DESTINATIONS.map((dest) => (
                <div
                  key={dest.slug}
                  className="bg-[#393438] text-[#F1E9E0] p-6 border border-[#30242B]/20 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#D8B9B0]">
                      <span>{dest.region}</span>
                      <span>Future Collection</span>
                    </div>
                    <h4 className="font-display text-2xl text-[#F8F6F2]">{dest.name}</h4>
                    <p className="text-sm text-[#F1E9E0]/85 leading-relaxed">{dest.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${dest.slug}`)}
                    className="self-start text-xs font-medium text-[#C9AE82] hover:underline underline-offset-4 cursor-pointer py-1"
                  >
                    View future preview →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: FEATURED PROPERTY EXPERIENCE (THE AURELLE PENTHOUSE) */}
      <section className="bg-[#30242B] text-[#F1E9E0] py-16 sm:py-20 lg:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] text-[#C9AE82] font-medium">
                Featured Residence · Eko Atlantic, Lagos
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] text-[#F8F6F2] text-balance">
                Room to see the city differently.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm sm:text-base text-[#F1E9E0]/90 leading-relaxed">
                {aurelle.shortSummary}
              </p>
              <p className="text-xs text-[#D8B9B0] tabular-nums">
                {aurelle.bedrooms} Bedrooms · {aurelle.bathrooms} Bathrooms · Up to {aurelle.maxGuests}{' '}
                guests · {formatNaira(aurelle.nightlyRateNgn)} / night
              </p>
            </div>
          </div>

          {/* Single-row horizontal scroll rail on 390px mobile, wrap cleanly on larger screens */}
          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 border-b border-[#F1E9E0]/15 pb-4">
            {aurelle.spatialPlates.map((plate, index) => {
              const active = index === activePlateIndex;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setActivePlateIndex(index)}
                  className={`px-4 py-2.5 min-h-[40px] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F1E9E0] text-[#30242B]'
                      : 'bg-[#393438] text-[#F1E9E0]/85 hover:text-[#F8F6F2]'
                  }`}
                >
                  {plate.title}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 aspect-[16/9] overflow-hidden border border-[#F1E9E0]/15 bg-[#393438] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlate.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={activePlate.image}
                    alt={activePlate.imageAlt}
                    fallbackTitle={activePlate.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-4 bg-[#393438] border border-[#F1E9E0]/15 p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-wider text-[#C9AE82]">
                  {activePlate.aspectNote}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F8F6F2]">
                  {activePlate.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F1E9E0]/90 leading-relaxed">
                  {activePlate.caption}
                </p>
                <p className="text-xs text-[#F1E9E0]/75 leading-relaxed pt-2">
                  The Aurelle Penthouse · Eko Atlantic, Lagos.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#F1E9E0]/15">
                <button
                  type="button"
                  onClick={() => onNavigate(`/stays/${aurelle.slug}`)}
                  className="w-full min-h-[44px] bg-[#F1E9E0] text-[#30242B] hover:bg-[#F8F6F2] transition-colors px-5 py-3 text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Property</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: AMENITIES (STRICTLY TIED TO EACH PROPERTY) */}
      <section className="bg-[#F8F6F2] py-16 sm:py-20 lg:py-28 border-b border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Property-Specific Provisions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                Everything considered.
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#393438]/90 leading-relaxed">
              Each residence is equipped according to its architecture and setting. Select a
              property below to inspect its exact recorded amenities.
            </p>
          </div>

          <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-1">
            {PROPERTIES.map((prop) => {
              const active = prop.id === selectedAmenityProperty.id;
              return (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => setSelectedAmenityPropertyId(prop.id)}
                  className={`px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                      : 'bg-[#F1E9E0]/55 text-[#30242B] border-[#30242B]/15 hover:border-[#30242B]/40'
                  }`}
                >
                  {prop.name}
                </button>
              );
            })}
          </div>

          <div className="bg-[#F1E9E0]/55 border border-[#30242B]/12 p-7 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#30242B]/10 pb-5">
              <div>
                <h3 className="font-display text-2xl text-[#30242B]">
                  {selectedAmenityProperty.name}
                </h3>
                <p className="text-xs text-[#393438]/85 mt-1">
                  {selectedAmenityProperty.category} · {selectedAmenityProperty.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(`/stays/${selectedAmenityProperty.slug}`)}
                className="text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors self-start sm:self-auto cursor-pointer"
              >
                Inspect full residence →
              </button>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
              {selectedAmenityProperty.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-3 text-sm text-[#30242B]">
                  <CheckCircle2 className="w-4 h-4 text-[#725835] shrink-0" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 10: GUEST TESTIMONIALS */}
      <section className="bg-[#F1E9E0]/45 py-16 sm:py-20 lg:py-28 border-b border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#30242B]/12 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Guest Stories
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                Good stays leave good stories.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#393438]/85 max-w-sm leading-relaxed">
              Reflections from guests who have made our Lagos residences home — for executive work
              weeks, coastal retreats, and long-awaited family homecomings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#30242B]/12">
            {GUEST_TESTIMONIALS.map((item, idx) => (
              <blockquote
                key={item.id}
                className={`py-8 md:py-2 flex flex-col justify-between gap-6 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                      ? 'md:px-8'
                      : 'md:pl-8'
                }`}
              >
                <div className="space-y-4">
                  <p className="text-xs text-[#725835] font-medium">{item.stayType}</p>
                  <p className="font-display italic text-xl sm:text-[22px] text-[#30242B] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="space-y-1 text-xs pt-2">
                  <p className="font-medium text-[#30242B]">{item.guestName}</p>
                  <p className="text-[#393438]/80">{item.guestRole}</p>
                  <p className="text-[#725835] font-medium pt-0.5">{item.stayContext}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: JOURNAL */}
      <section className="bg-[#F8F6F2] py-16 sm:py-20 lg:py-28 border-b border-[#30242B]/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                The NŌLEVA Journal
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-[#30242B] text-balance">
                Notes from somewhere beautiful.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Read Journal Archive</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between border-b border-[#30242B]/12 pb-6 md:border-b-0 md:pb-0"
              >
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/journal/${article.slug}`)}
                    className="w-full aspect-[16/10] overflow-hidden border border-[#30242B]/10 block cursor-pointer bg-[#30242B]"
                    aria-label={`Read ${article.title}`}
                  >
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#393438]/80">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-2xl text-[#30242B] leading-snug">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/journal/${article.slug}`)}
                        className="text-left hover:text-[#725835] transition-colors cursor-pointer"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="text-sm text-[#393438]/90 leading-relaxed">{article.excerpt}</p>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/journal/${article.slug}`)}
                    className="text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
                  >
                    Read article →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: NEWSLETTER */}
      <section className="bg-[#F1E9E0] py-16 lg:py-24">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
            Correspondence
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#30242B] text-balance">
            A little inspiration for your next escape.
          </h2>
          <p className="text-base text-[#393438]/90 leading-relaxed max-w-lg mx-auto">
            Discover new stays, destination inspiration and occasional updates from NŌLEVA.
          </p>

          {newsletterSuccess ? (
            <div
              role="status"
              className="bg-[#F8F6F2] border border-[#30242B]/20 p-5 text-sm text-[#30242B]"
            >
              Thank you — you have been added to The NŌLEVA Journal and seasonal residence dispatches.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  setNewsletterError(null);
                }}
                placeholder="Enter your email address"
                className="flex-1 min-h-[46px] bg-[#F8F6F2] border border-[#30242B]/20 px-4 py-3 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[46px] px-7 py-3 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p role="alert" className="text-xs text-[#30242B] font-medium">
              {newsletterError}
            </p>
          )}
        </div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <section className="relative bg-[#30242B] text-[#F1E9E0] py-20 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt="Serene Lagos sanctuary prepared for your arrival"
            fallbackTitle="NŌLEVA Hospitality"
            className="w-full h-full object-cover opacity-30"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#30242B]/92 via-[#30242B]/78 to-[#30242B]/72"
            aria-hidden="true"
          />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl text-[#F8F6F2] text-balance max-w-2xl mx-auto leading-[1.12]">
            Your next beautiful stay begins here.
          </h2>
          <p className="text-base sm:text-lg text-[#F1E9E0]/90 max-w-xl mx-auto leading-relaxed">
            Find your space. Settle in. Make the most of wherever you are.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/stays')}
              className="min-h-[48px] px-8 py-3.5 bg-[#F1E9E0] text-[#30242B] hover:bg-[#F8F6F2] transition-colors text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Our Stays</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
