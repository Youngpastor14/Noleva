import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Minus, Plus, Search, Users } from 'lucide-react';
import { ACTIVE_DESTINATIONS } from '../data/destinations';
import { formatReadableDate } from '../utils/booking';
import { DateRangePicker } from './DateRangePicker';

export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface BookingSearchBarProps {
  initialCriteria: SearchCriteria;
  onSearch: (criteria: SearchCriteria) => void;
}

export function BookingSearchBar({ initialCriteria, onSearch }: BookingSearchBarProps) {
  const [destination, setDestination] = useState(initialCriteria.destination);
  const [checkIn, setCheckIn] = useState(initialCriteria.checkIn);
  const [checkOut, setCheckOut] = useState(initialCriteria.checkOut);
  const [guests, setGuests] = useState(initialCriteria.guests || 2);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setCalendarOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCalendarOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCalendarOpen(false);
    onSearch({ destination, checkIn, checkOut, guests });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search NŌLEVA stays"
      className="relative bg-[#F8F6F2] text-[#30242B] border border-[#30242B]/15 shadow-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12">
        {/* Destination */}
        <div className="lg:col-span-3 p-4 lg:px-5 lg:py-4 flex flex-col justify-center border-b border-[#30242B]/12 md:border-r lg:border-b-0">
          <label
            htmlFor="hero-destination"
            className="text-xs font-medium text-[#393438]/85 mb-1.5 flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#725835]" aria-hidden="true" />
            Destination
          </label>
          <select
            id="hero-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-transparent text-sm font-medium text-[#30242B] focus:outline-none cursor-pointer py-1.5 min-h-[36px]"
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
        <div
          ref={calendarRef}
          className="lg:col-span-5 p-4 lg:px-5 lg:py-4 relative flex flex-col justify-center border-b border-[#30242B]/12 lg:border-b-0 lg:border-r"
        >
          <span className="text-xs font-medium text-[#393438]/85 mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#725835]" aria-hidden="true" />
            Check-in — Check-out
          </span>
          <button
            type="button"
            onClick={() => setCalendarOpen((prev) => !prev)}
            className="w-full text-left py-1.5 min-h-[36px] text-sm font-medium text-[#30242B] flex items-center justify-between gap-2 hover:text-[#725835] transition-colors cursor-pointer"
            aria-expanded={calendarOpen}
          >
            <span className="truncate tabular-nums">
              {checkIn ? formatReadableDate(checkIn) : 'Add check-in'}
              <span className="mx-2 text-[#725835]">→</span>
              {checkOut ? formatReadableDate(checkOut) : 'Add check-out'}
            </span>
          </button>

          {calendarOpen && (
            <div className="absolute left-0 right-0 sm:right-auto top-full mt-2 z-40">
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
        <div className="lg:col-span-2 p-4 lg:px-5 lg:py-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#30242B]/12">
          <span className="text-xs font-medium text-[#393438]/85 mb-1.5 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#725835]" aria-hidden="true" />
            Guests
          </span>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              aria-label="Decrease guests"
              className="w-10 h-10 flex items-center justify-center border border-[#30242B]/20 text-[#30242B] hover:bg-[#F1E9E0] transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-medium tabular-nums">
              {guests} {guests === 1 ? 'Guest' : 'Guests'}
            </span>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(8, g + 1))}
              aria-label="Increase guests"
              className="w-10 h-10 flex items-center justify-center border border-[#30242B]/20 text-[#30242B] hover:bg-[#F1E9E0] transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="lg:col-span-2 p-3 lg:p-3 flex items-stretch">
          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors px-4 py-3 text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Search Stays</span>
          </button>
        </div>
      </div>
    </form>
  );
}
