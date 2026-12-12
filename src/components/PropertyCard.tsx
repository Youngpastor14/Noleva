import { ArrowUpRight } from 'lucide-react';
import { Property } from '../data/stays';
import { formatNaira } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface PropertyCardProps {
  property: Property;
  onSelect: (slug: string) => void;
  imageFrameClass?: string;
}

export function PropertyCard({
  property,
  onSelect,
  imageFrameClass = 'aspect-[4/3]',
}: PropertyCardProps) {
  return (
    <article className="group flex flex-col w-full bg-[#F8F6F2] border border-[#30242B]/12 transition-colors duration-200 ease-editorial hover:border-[#30242B]/35">
      <button
        type="button"
        onClick={() => onSelect(property.slug)}
        className="relative overflow-hidden text-left cursor-pointer focus-visible:outline-2"
        aria-label={`View ${property.name}`}
      >
        <div className={`${imageFrameClass} w-full overflow-hidden bg-[#F1E9E0]`}>
          <ResilientImage
            src={property.image}
            alt={property.imageAlt}
            fallbackTitle={property.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
          />
        </div>
      </button>

      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#725835] font-medium">
            <span>{property.location}</span>
            <span className="text-[#393438]/75 font-normal">{property.category}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-[28px] leading-[1.18] text-[#30242B]">
            <button
              type="button"
              onClick={() => onSelect(property.slug)}
              className="text-left hover:text-[#725835] transition-colors cursor-pointer"
            >
              {property.name}
            </button>
          </h3>

          <p className="text-sm text-[#393438]/90 leading-relaxed">
            {property.shortSummary}
          </p>
        </div>

        <div className="pt-4 border-t border-[#30242B]/10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-[#393438]/80 tabular-nums">
              {property.bedrooms} Bed · {property.bathrooms} Bath · {property.maxGuests} Guests
            </p>
            <p className="text-sm font-medium text-[#30242B] tabular-nums">
              {formatNaira(property.nightlyRateNgn)}{' '}
              <span className="text-xs font-normal text-[#393438]/75">/ night</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelect(property.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#30242B] border-b border-[#30242B]/30 pb-0.5 hover:border-[#725835] hover:text-[#725835] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Stay</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
