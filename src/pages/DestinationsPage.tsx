import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import {
  ACTIVE_DESTINATIONS,
  Destination,
  FUTURE_DESTINATIONS,
  getDestinationBySlug,
} from '../data/destinations';
import { PROPERTIES } from '../data/stays';
import { PropertyCard } from '../components/PropertyCard';
import { ResilientImage } from '../components/ResilientImage';

interface DestinationsPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function DestinationsPage({ selectedSlug, onNavigate }: DestinationsPageProps) {
  const activeDestination: Destination | undefined = selectedSlug
    ? getDestinationBySlug(selectedSlug)
    : undefined;

  if (activeDestination) {
    const matchingProperties = activeDestination.isFuture
      ? []
      : PROPERTIES.filter((p) => p.destinationSlug === activeDestination.slug);

    return (
      <div className="bg-[#F8F6F2] min-h-screen">
        <div className="border-b border-[#30242B]/10 bg-[#F1E9E0]/55">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4">
            <button
              type="button"
              onClick={() => onNavigate('/destinations')}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All NŌLEVA Destinations</span>
            </button>
          </div>
        </div>

        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#725835] font-medium">
                <span>{activeDestination.region}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDestination.status}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">
                {activeDestination.name}
              </h1>
              <p className="font-display italic text-xl text-[#393438]">
                {activeDestination.tagline}
              </p>
              <p className="text-base text-[#393438] leading-relaxed">
                {activeDestination.editorialIntro}
              </p>
              <p className="text-sm text-[#393438]/85 leading-relaxed">
                {activeDestination.lifestyleNotes}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden border border-[#30242B]/12 bg-[#30242B]">
                <ResilientImage
                  src={activeDestination.image}
                  alt={activeDestination.imageAlt}
                  fallbackTitle={activeDestination.name}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Local Discovery Suggestions */}
        <section className="bg-[#F1E9E0]/55 border-y border-[#30242B]/10 py-14 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
                Neighbourhood Rhythm
              </span>
              <h2 className="font-display text-3xl text-[#30242B]">
                Ways to spend time in {activeDestination.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeDestination.discoverySuggestions.map((note, idx) => (
                <div key={idx} className="bg-[#F8F6F2] border border-[#30242B]/12 p-6 space-y-3">
                  <span className="text-xs text-[#725835] font-medium tabular-nums">
                    Suggestion 0{idx + 1}
                  </span>
                  <p className="text-sm text-[#30242B] leading-relaxed">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Associated Properties OR Future Collection Notice */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20 space-y-8">
          {activeDestination.isFuture ? (
            <div className="bg-[#30242B] text-[#F1E9E0] p-8 sm:p-12 space-y-4">
              <span className="text-xs uppercase tracking-[0.18em] text-[#C9AE82] font-medium">
                Future Collection Preview
              </span>
              <h2 className="font-display text-3xl text-[#F8F6F2]">
                Residences in {activeDestination.name} are not yet bookable.
              </h2>
              <p className="text-sm sm:text-base text-[#F1E9E0]/85 max-w-2xl leading-relaxed">
                This destination is part of NŌLEVA’s upcoming international expansion. Currently,
                our curated bookable residences are located exclusively across our Lagos destinations.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/stays')}
                  className="min-h-[44px] px-6 py-2.5 bg-[#F1E9E0] text-[#30242B] hover:bg-[#F8F6F2] transition-colors text-sm font-medium cursor-pointer"
                >
                  Explore Current Lagos Stays
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl text-[#30242B]">
                  Residences in {activeDestination.name}
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('/stays')}
                  className="text-sm font-medium text-[#30242B] hover:text-[#725835] cursor-pointer"
                >
                  View all Lagos stays →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {matchingProperties.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    onSelect={(slug) => onNavigate(`/stays/${slug}`)}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <section className="bg-[#F1E9E0] border-b border-[#30242B]/10 py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
            Destinations
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">
            Where NŌLEVA lives.
          </h1>
          <p className="text-base text-[#393438]/85 max-w-2xl leading-relaxed">
            Discover our four core Lagos neighbourhoods alongside upcoming international
            destination collections currently in editorial preview.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-16">
        <div className="space-y-8">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#725835] font-medium">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Primary Lagos Destinations</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ACTIVE_DESTINATIONS.map((dest) => {
              const count = PROPERTIES.filter((p) => p.destinationSlug === dest.slug).length;
              return (
                <article
                  key={dest.slug}
                  className="bg-[#F8F6F2] border border-[#30242B]/12 flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden border-b border-[#30242B]/10 bg-[#30242B]">
                      <ResilientImage
                        src={dest.image}
                        alt={dest.imageAlt}
                        fallbackTitle={dest.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-7 space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#393438]/70">
                        <span>{dest.region}</span>
                        <span className="tabular-nums">
                          {count} {count === 1 ? 'Residence' : 'Residences'}
                        </span>
                      </div>
                      <h2 className="font-display text-3xl text-[#30242B]">{dest.name}</h2>
                      <p className="text-sm text-[#393438] leading-relaxed">{dest.editorialIntro}</p>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/destinations/${dest.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#30242B] hover:text-[#725835] transition-colors cursor-pointer"
                    >
                      <span>Explore {dest.name}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="pt-12 border-t border-[#30242B]/12 space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#725835] font-medium">
              Future Collections · Not Currently Bookable
            </span>
            <h2 className="font-display text-3xl text-[#30242B]">Looking ahead beyond Lagos</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FUTURE_DESTINATIONS.map((dest) => (
              <article
                key={dest.slug}
                className="bg-[#30242B] text-[#F1E9E0] border border-[#30242B] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#F1E9E0]/10 relative bg-[#30242B]">
                    <ResilientImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      fallbackTitle={dest.name}
                      className="w-full h-full object-cover opacity-80"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#D8B9B0]">{dest.status}</p>
                    <h3 className="font-display text-2xl text-[#F8F6F2]">{dest.name}</h3>
                    <p className="text-sm text-[#F1E9E0]/85 leading-relaxed">{dest.editorialIntro}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/destinations/${dest.slug}`)}
                    className="text-xs font-medium text-[#C9AE82] hover:underline underline-offset-4 cursor-pointer py-1"
                  >
                    Read destination preview →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
