import { useMemo, useState } from 'react';
import { Calendar, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { ACTIVE_DESTINATIONS } from '../data/destinations';
import {
  ALL_AMENITY_FILTERS,
  AmenityKey,
  COLLECTIONS,
  CollectionSlug,
  PROPERTIES,
  PropertyCategory,
} from '../data/stays';
import { calculateNights, formatReadableDate } from '../utils/booking';
import { SearchCriteria } from '../components/BookingSearchBar';
import { DateRangePicker } from '../components/DateRangePicker';
import { PropertyCard } from '../components/PropertyCard';

interface StaysPageProps {
  initialCriteria: SearchCriteria;
  initialCollection?: string;
  onSelectProperty: (slug: string) => void;
}

type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'bedrooms-desc';

const CATEGORIES: PropertyCategory[] = [
  'Luxury Penthouse',
  'Premium Apartment',
  'Executive Suite',
  'Private Residence',
  'Private Villa',
];

export function StaysPage({
  initialCriteria,
  initialCollection,
  onSelectProperty,
}: StaysPageProps) {
  const [destination, setDestination] = useState(initialCriteria.destination || 'all');
  const [checkIn, setCheckIn] = useState(initialCriteria.checkIn || '');
  const [checkOut, setCheckOut] = useState(initialCriteria.checkOut || '');
  const [guests, setGuests] = useState(initialCriteria.guests || 1);
  const [collection, setCollection] = useState<string>(initialCollection || 'all');
  const [category, setCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(600000);
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [selectedAmenities, setSelectedAmenities] = useState<AmenityKey[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('curated');
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedNights = calculateNights(checkIn, checkOut);

  const toggleAmenity = (amenity: AmenityKey) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const resetAllFilters = () => {
    setDestination('all');
    setCheckIn('');
    setCheckOut('');
    setGuests(1);
    setCollection('all');
    setCategory('all');
    setMaxPrice(600000);
    setMinBedrooms(0);
    setSelectedAmenities([]);
    setSortBy('curated');
  };

  const filteredProperties = useMemo(() => {
    const list = PROPERTIES.filter((prop) => {
      if (destination !== 'all' && prop.destinationSlug !== destination) return false;
      if (collection !== 'all' && prop.collectionSlug !== (collection as CollectionSlug)) {
        return false;
      }
      if (category !== 'all' && prop.category !== category) return false;
      if (prop.maxGuests < guests) return false;
      if (prop.nightlyRateNgn > maxPrice) return false;
      if (prop.bedrooms < minBedrooms) return false;
      if (selectedNights > 0 && selectedNights < prop.minimumStayNights) return false;
      if (selectedAmenities.length > 0) {
        const hasAll = selectedAmenities.every((a) => prop.amenities.includes(a));
        if (!hasAll) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.nightlyRateNgn - b.nightlyRateNgn);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.nightlyRateNgn - a.nightlyRateNgn);
    }
    if (sortBy === 'bedrooms-desc') {
      return [...list].sort((a, b) => b.bedrooms - a.bedrooms);
    }
    return list;
  }, [
    destination,
    collection,
    category,
    guests,
    maxPrice,
    minBedrooms,
    selectedNights,
    selectedAmenities,
    sortBy,
  ]);

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Destination */}
      <div className="space-y-2">
        <label htmlFor="filter-destination" className="block text-xs font-medium text-[#393438]/80">
          Destination
        </label>
        <select
          id="filter-destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
        >
          <option value="all">All Lagos Destinations</option>
          {ACTIVE_DESTINATIONS.map((dest) => (
            <option key={dest.slug} value={dest.slug}>
              {dest.name}, Lagos
            </option>
          ))}
        </select>
      </div>

      {/* Dates */}
      <div className="space-y-2 relative">
        <span className="block text-xs font-medium text-[#393438]/80">Dates</span>
        <button
          type="button"
          onClick={() => setCalendarOpen((prev) => !prev)}
          className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3 py-2 text-left text-xs text-[#30242B] flex items-center justify-between gap-2 cursor-pointer"
        >
          <span className="tabular-nums truncate">
            {checkIn ? formatReadableDate(checkIn) : 'Check-in'} →{' '}
            {checkOut ? formatReadableDate(checkOut) : 'Check-out'}
          </span>
          <Calendar className="w-4 h-4 text-[#A88C62] shrink-0" aria-hidden="true" />
        </button>
        {selectedNights > 0 && (
          <p className="text-[11px] text-[#393438]/75 tabular-nums">
            Showing stays accepting {selectedNights}{' '}
            {selectedNights === 1 ? 'night' : 'nights'}.
          </p>
        )}
        {calendarOpen && (
          <div className="mt-2 z-30">
            <DateRangePicker
              checkIn={checkIn}
              checkOut={checkOut}
              onChange={(ci, co) => {
                setCheckIn(ci);
                setCheckOut(co);
              }}
              onClose={() => setCalendarOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Guests */}
      <div className="space-y-2">
        <label htmlFor="filter-guests" className="block text-xs font-medium text-[#393438]/80">
          Minimum Guests ({guests}+)
        </label>
        <input
          id="filter-guests"
          type="range"
          min={1}
          max={8}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="w-full accent-[#30242B]"
        />
      </div>

      {/* Collection */}
      <div className="space-y-2">
        <label htmlFor="filter-collection" className="block text-xs font-medium text-[#393438]/80">
          Collection
        </label>
        <select
          id="filter-collection"
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
          className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
        >
          <option value="all">All Collections</option>
          {COLLECTIONS.map((col) => (
            <option key={col.slug} value={col.slug}>
              {col.title}
            </option>
          ))}
        </select>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label htmlFor="filter-category" className="block text-xs font-medium text-[#393438]/80">
          Accommodation Category
        </label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Bedrooms */}
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#393438]/80">Bedrooms</span>
        <div className="grid grid-cols-5 gap-1.5">
          {[0, 1, 2, 3, 4].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setMinBedrooms(count)}
              className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                minBedrooms === count
                  ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                  : 'bg-white text-[#30242B] border-[#30242B]/20 hover:border-[#30242B]/45'
              }`}
            >
              {count === 0 ? 'Any' : `${count}+`}
            </button>
          ))}
        </div>
      </div>

      {/* Nightly Rate Ceiling */}
      <div className="space-y-2">
        <label htmlFor="filter-price" className="block text-xs font-medium text-[#393438]/80 tabular-nums">
          Max Nightly Rate: ₦{maxPrice.toLocaleString('en-NG')}
        </label>
        <input
          id="filter-price"
          type="range"
          min={180000}
          max={600000}
          step={10000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#30242B]"
        />
      </div>

      {/* Amenities */}
      <div className="space-y-2.5 pt-2 border-t border-[#30242B]/10">
        <span className="block text-xs font-medium text-[#393438]/80">Amenities</span>
        <div className="space-y-2">
          {ALL_AMENITY_FILTERS.map((amenity) => {
            const checked = selectedAmenities.includes(amenity);
            return (
              <label key={amenity} className="flex items-center gap-2.5 text-xs text-[#30242B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAmenity(amenity)}
                  className="w-4 h-4 accent-[#30242B]"
                />
                <span>{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={resetAllFilters}
        className="w-full min-h-[40px] border border-[#30242B]/25 text-[#30242B] hover:bg-[#F1E9E0] transition-colors text-xs font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Reset All Filters</span>
      </button>
    </div>
  );

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#F1E9E0] border-b border-[#30242B]/10 py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.18em] text-[#A88C62] font-medium">
            Curated Lagos Collection
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30242B] text-balance">
            Our Residences &amp; Stays
          </h1>
          <p className="text-base text-[#393438]/85 max-w-2xl leading-relaxed">
            Explore thoughtfully curated apartments, penthouses, private residences, and coastal
            villas across Lagos. All properties, nightly rates, and availability shown are
            illustrative demonstration records.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {/* Toolbar + Mobile Filter Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#30242B]/12">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="lg:hidden min-h-[42px] px-4 py-2 border border-[#30242B]/25 bg-white text-xs font-medium text-[#30242B] inline-flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filter Stays'}</span>
            </button>
            <p className="text-sm text-[#393438] tabular-nums">
              Showing <strong className="font-medium text-[#30242B]">{filteredProperties.length}</strong>{' '}
              of {PROPERTIES.length} illustrative residences
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-stays" className="text-xs text-[#393438]/75">
              Sort by
            </label>
            <select
              id="sort-stays"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] border border-[#30242B]/20 bg-white px-3 py-1.5 text-xs sm:text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
            >
              <option value="curated">Curated Order</option>
              <option value="price-asc">Nightly Rate: Low to High</option>
              <option value="price-desc">Nightly Rate: High to Low</option>
              <option value="bedrooms-desc">Bedrooms: Most First</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-4 bg-[#F1E9E0]/55 border border-[#30242B]/12 p-6">
            {filterPanelContent}
          </aside>

          {/* Mobile Collapsible Filters */}
          {mobileFiltersOpen && (
            <div className="lg:hidden bg-[#F1E9E0]/65 border border-[#30242B]/12 p-5 mb-4">
              {filterPanelContent}
            </div>
          )}

          {/* Results Grid */}
          <div className="lg:col-span-8">
            {filteredProperties.length === 0 ? (
              <div className="bg-[#F1E9E0]/55 border border-[#30242B]/15 p-10 sm:p-14 text-center space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl text-[#30242B]">
                  No residences match these exact criteria.
                </h2>
                <p className="text-sm text-[#393438]/85 max-w-md mx-auto leading-relaxed">
                  Try widening your nightly rate ceiling, adjusting guest capacity, or clearing
                  selected amenities to view all five Lagos demonstration stays.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="min-h-[44px] px-6 py-2.5 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-sm font-medium cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProperties.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    onSelect={onSelectProperty}
                    variant="standard"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
