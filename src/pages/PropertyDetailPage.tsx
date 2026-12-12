import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, MapPin, Shield } from 'lucide-react';
import { Property, getRelatedProperties } from '../data/stays';
import { formatNaira } from '../utils/booking';
import { SpatialPlateIllustration } from '../components/ArchitecturalPlates';
import { PropertyCard } from '../components/PropertyCard';
import { ReservationPanel } from '../components/ReservationPanel';
import { ResilientImage } from '../components/ResilientImage';

interface PropertyDetailPageProps {
  property: Property;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onNavigate: (path: string) => void;
}

export function PropertyDetailPage({
  property,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  onNavigate,
}: PropertyDetailPageProps) {
  // Index 0 shows primary photography; subsequent indices show spatial study plates
  const [activeGalleryTab, setActiveGalleryTab] = useState<'photo' | string>('photo');

  const related = getRelatedProperties(property, 2);
  const selectedPlate = property.spatialPlates.find((p) => p.id === activeGalleryTab);

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#30242B]/10 bg-[#F1E9E0]/55">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('/stays')}
            className="inline-flex items-center gap-2 text-[#30242B] hover:text-[#A88C62] transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all stays</span>
          </button>
          <span className="text-[#393438]/75">{property.illustrativeStatus}</span>
        </div>
      </div>

      {/* Suite Presentation Hero */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-8 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A88C62] font-medium">
            <span>{property.code}</span>
            <span aria-hidden="true">·</span>
            <span>{property.category}</span>
            <span aria-hidden="true">·</span>
            <span>{property.location}</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4">
            <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">
              {property.name}
            </h1>
            <p className="text-lg sm:text-xl text-[#30242B] tabular-nums">
              {formatNaira(property.nightlyRateNgn)}{' '}
              <span className="text-sm text-[#393438]/75">/ night · Illustrative</span>
            </p>
          </div>
          <p className="text-sm text-[#393438]/85 tabular-nums">
            {property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'} ·{' '}
            {property.bathrooms} {property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'} · Up to{' '}
            {property.maxGuests} guests
          </p>
        </div>

        {/* Photographic Gallery & Spatial Perspectives */}
        <div className="space-y-3">
          <div className="aspect-[16/9] max-h-[580px] w-full overflow-hidden border border-[#30242B]/12 bg-[#F1E9E0]">
            {activeGalleryTab === 'photo' || !selectedPlate ? (
              <ResilientImage
                src={property.image}
                alt={property.imageAlt}
                fallbackTitle={property.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col">
                <div className="flex-1 overflow-hidden">
                  <SpatialPlateIllustration motif={selectedPlate.motif} />
                </div>
                <div className="bg-[#F8F6F2] border-t border-[#30242B]/10 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#30242B]">
                    {selectedPlate.title} — {selectedPlate.caption}
                  </span>
                  <span className="text-[#A88C62]">{selectedPlate.aspectNote}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGalleryTab('photo')}
              className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                activeGalleryTab === 'photo'
                  ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                  : 'bg-[#F1E9E0]/60 text-[#30242B] border-[#30242B]/15 hover:border-[#30242B]/40'
              }`}
            >
              Primary Photograph
            </button>
            {property.spatialPlates.map((plate) => (
              <button
                key={plate.id}
                type="button"
                onClick={() => setActiveGalleryTab(plate.id)}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  activeGalleryTab === plate.id
                    ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                    : 'bg-[#F1E9E0]/60 text-[#30242B] border-[#30242B]/15 hover:border-[#30242B]/40'
                }`}
              >
                {plate.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content + Contiguous Reservation Panel */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Suite Details */}
          <div className="lg:col-span-7 space-y-12">
            {/* Editorial Overview */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl text-[#30242B]">
                The Space &amp; Atmosphere
              </h2>
              <div className="space-y-4 text-base text-[#393438] leading-relaxed">
                {property.editorialDescription.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="pt-8 border-t border-[#30242B]/12 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl text-[#30242B]">
                Residence Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {property.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-3 text-sm text-[#30242B]">
                    <CheckCircle2 className="w-4 h-4 text-[#A88C62] shrink-0" aria-hidden="true" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Check-in & Check-out + Location */}
            <div className="pt-8 border-t border-[#30242B]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#F1E9E0]/55 border border-[#30242B]/10 p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#A88C62] font-medium">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>Arrival &amp; Departure</span>
                </div>
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="text-xs text-[#393438]/70">Check-in</dt>
                    <dd className="text-[#30242B] font-medium">{property.checkInWindow}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#393438]/70">Check-out</dt>
                    <dd className="text-[#30242B] font-medium">{property.checkOutTime}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#393438]/70">Illustrative Minimum Stay</dt>
                    <dd className="text-[#30242B] font-medium">
                      {property.minimumStayNights}{' '}
                      {property.minimumStayNights === 1 ? 'night' : 'nights'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-[#F1E9E0]/55 border border-[#30242B]/10 p-6 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#A88C62] font-medium">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Location Context</span>
                  </div>
                  <p className="text-sm text-[#393438] leading-relaxed">{property.locationNote}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/destinations/${property.destinationSlug}`)}
                  className="text-xs font-medium text-[#30242B] hover:text-[#A88C62] self-start underline underline-offset-4 cursor-pointer"
                >
                  Explore destination guide →
                </button>
              </div>
            </div>

            {/* House Rules */}
            <div className="pt-8 border-t border-[#30242B]/12 space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#A88C62]" aria-hidden="true" />
                <h2 className="font-display text-2xl sm:text-3xl text-[#30242B]">House Rules</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-[#393438]">
                {property.houseRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#A88C62] font-medium tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sticky Reservation & Enquiry Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <ReservationPanel
              property={property}
              initialCheckIn={initialCheckIn}
              initialCheckOut={initialCheckOut}
              initialGuests={initialGuests}
            />
          </aside>
        </div>
      </section>

      {/* Related Stays */}
      <section className="bg-[#F1E9E0]/55 border-t border-[#30242B]/10 py-16 lg:py-20 mt-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl text-[#30242B]">Related Stays</h2>
            <button
              type="button"
              onClick={() => onNavigate('/stays')}
              className="text-sm font-medium text-[#30242B] hover:text-[#A88C62] transition-colors cursor-pointer"
            >
              View all residences →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                onSelect={(slug) => onNavigate(`/stays/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
