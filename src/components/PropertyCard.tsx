import { ArrowUpRight } from 'lucide-react';
import { Property } from '../data/stays';
import { formatNaira } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface PropertyCardProps {
  property: Property;
  onSelect: (slug: string) => void;
  variant?: 'wide' | 'tall' | 'standard';
}

export function PropertyCard({
  property,
  onSelect,
  variant = 'standard',
}: PropertyCardProps) {
  const aspectClass =
    variant === 'wide'
      ? 'aspect-[16/9] lg:aspect-[16/10]'
      : variant === 'tall'
        ? 'aspect-[4/3] lg:aspect-[4/5]'
        : 'aspect-[4/3]';

  return (
    <article className="group flex flex-col bg-[#F8F6F2] border border-[#30242B]/12 transition-colors hover:border-[#30242B]/30">
      <button
        type="button"
        onClick={() => onSelect(property.slug)}
        className="relative overflow-hidden text-left cursor-pointer focus-visible:outline-2"
        aria-label={`View ${property.name}`}
      >
        <div className={`${aspectClass} w-full overflow-hidden bg-[#F1E9E0]`}>
          <ResilientImage
            src={property.image}
            alt={property.imageAlt}
            fallbackTitle={property.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </button>

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          {/* Clean unboxed metadata per zero-pill discipline */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#393438]/75">
            <span>{property.category}</span>
            <span aria-hidden="true">·</span>
            <span>{property.location}</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-[26px] leading-snug text-[#30242B]">
              <button
                type="button"
                onClick={() => onSelect(property.slug)}
                className="text-left hover:text-[#A88C62] transition-colors cursor-pointer"
              >
                {property.name}
              </button>
            </h3>
          </div>

          <p className="text-sm text-[#393438]/85 leading-relaxed">
            {property.shortSummary}
          </p>
        </div>

        <div className="pt-4 border-t border-[#30242B]/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#393438]/80 tabular-nums">
            <span>
              {property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
              <span className="mx-1.5" aria-hidden="true">·</span>
              {property.bathrooms} {property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}
              <span className="mx-1.5" aria-hidden="true">·</span>
              Up to {property.maxGuests} guests
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-base font-medium text-[#30242B] tabular-nums">
                {formatNaira(property.nightlyRateNgn)}
              </span>
              <span className="text-xs text-[#393438]/70"> / night · Illustrative</span>
            </div>

            <button
              type="button"
              onClick={() => onSelect(property.slug)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#30242B] hover:text-[#A88C62] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              <span>View Stay</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
