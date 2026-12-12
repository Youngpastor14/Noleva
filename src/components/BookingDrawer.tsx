import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PROPERTIES, Property } from '../data/stays';
import { ReservationPanel } from './ReservationPanel';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  initialPropertySlug?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onViewPropertyPage: (slug: string) => void;
}

export function BookingDrawer({
  open,
  onClose,
  initialPropertySlug,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  onViewPropertyPage,
}: BookingDrawerProps) {
  const [selectedSlug, setSelectedSlug] = useState(
    initialPropertySlug || PROPERTIES[0].slug
  );

  useEffect(() => {
    if (initialPropertySlug) {
      setSelectedSlug(initialPropertySlug);
    }
  }, [initialPropertySlug]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const selectedProperty: Property =
    PROPERTIES.find((p) => p.slug === selectedSlug) || PROPERTIES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#30242B]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      <div className="w-full max-w-lg bg-[#F8F6F2] text-[#30242B] h-full overflow-y-auto shadow-2xl border-l border-[#30242B]/15 flex flex-col">
        <div className="sticky top-0 z-10 bg-[#F8F6F2] border-b border-[#30242B]/10 px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#A88C62] font-medium">
              NŌLEVA Concierge Desk
            </p>
            <h2 id="booking-drawer-title" className="font-display text-2xl text-[#30242B]">
              Book Your Stay
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="w-10 h-10 flex items-center justify-center border border-[#30242B]/15 hover:bg-[#F1E9E0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1">
          {/* Step 1: Select Residence */}
          <div className="space-y-2">
            <label
              htmlFor="drawer-property-select"
              className="block text-xs font-medium uppercase tracking-wider text-[#393438]/75"
            >
              Step 1 · Select Residence
            </label>
            <select
              id="drawer-property-select"
              value={selectedProperty.slug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full min-h-[44px] border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm font-medium text-[#30242B] focus:border-[#30242B] focus:outline-none"
            >
              {PROPERTIES.map((prop) => (
                <option key={prop.slug} value={prop.slug}>
                  {prop.name} — {prop.location} ({prop.bedrooms} Bed · Max {prop.maxGuests})
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between text-xs text-[#393438]/75 pt-1">
              <span>{selectedProperty.category}</span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewPropertyPage(selectedProperty.slug);
                }}
                className="text-[#30242B] hover:text-[#A88C62] underline underline-offset-4 cursor-pointer"
              >
                View full residence details →
              </button>
            </div>
          </div>

          <ReservationPanel
            key={selectedProperty.slug}
            property={selectedProperty}
            initialCheckIn={initialCheckIn}
            initialCheckOut={initialCheckOut}
            initialGuests={initialGuests}
          />
        </div>
      </div>
    </div>
  );
}
