import { useState } from 'react';
import { Calendar, Check, Copy, MessageCircle, Minus, Plus, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, RESERVATION_LIFECYCLE } from '../data/brand';
import { Property } from '../data/stays';
import {
  buildWhatsAppEnquiryText,
  buildWhatsAppUrl,
  calculateNights,
  formatNaira,
  formatReadableDate,
  validatePropertyDatesAndGuests,
} from '../utils/booking';
import { DateRangePicker } from './DateRangePicker';

interface ReservationPanelProps {
  property: Property;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export function ReservationPanel({
  property,
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 2,
}: ReservationPanelProps) {
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(Math.min(Math.max(1, initialGuests), property.maxGuests));
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [customWhatsapp, setCustomWhatsapp] = useState('');
  const [showConfigHint, setShowConfigHint] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const nights = calculateNights(checkIn, checkOut);
  const illustrativeTotal = nights * property.nightlyRateNgn;

  const whatsappPayload = {
    propertyName: property.name,
    checkIn,
    checkOut,
    guests,
    guestName,
    enquiryMessage,
  };

  const whatsappPreviewText = buildWhatsAppEnquiryText(whatsappPayload);
  const whatsappHref = buildWhatsAppUrl(whatsappPayload, customWhatsapp || undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateGuestError = validatePropertyDatesAndGuests(property, checkIn, checkOut, guests);
    if (dateGuestError) {
      setFormError(dateGuestError);
      return;
    }
    if (!guestName.trim()) {
      setFormError('Please enter your full name so our team can address your enquiry.');
      return;
    }
    if (!guestEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }

    setFormError(null);
    const code = `NLV-REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleCopyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(whatsappPreviewText);
      setCopiedWhatsApp(true);
      setTimeout(() => setCopiedWhatsApp(false), 2500);
    } catch {
      setCopiedWhatsApp(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="bg-[#F8F6F2] border border-[#30242B]/15 p-6 sm:p-7 space-y-6">
        <div className="space-y-2 border-b border-[#30242B]/10 pb-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-[#725835]">
              Status: Enquiry received
            </span>
            <span className="text-xs tabular-nums text-[#393438]/75">Ref: {submittedRef}</span>
          </div>
          <h3 className="font-display text-2xl text-[#30242B]">
            Your stay enquiry has been recorded.
          </h3>
          <p className="text-sm text-[#393438]/85 leading-relaxed">
            Thank you, {guestName}. Our Lagos hospitality desk has recorded your preferred dates and
            will confirm calendar availability and arrival terms promptly.
          </p>
        </div>

        {/* Summary */}
        <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs sm:text-sm border-b border-[#30242B]/10 pb-5">
          <div>
            <dt className="text-[#393438]/65">Residence</dt>
            <dd className="font-medium text-[#30242B] mt-0.5">{property.name}</dd>
          </div>
          <div>
            <dt className="text-[#393438]/65">Guests</dt>
            <dd className="font-medium text-[#30242B] mt-0.5 tabular-nums">
              {guests} {guests === 1 ? 'guest' : 'guests'}
            </dd>
          </div>
          <div>
            <dt className="text-[#393438]/65">Check-in</dt>
            <dd className="font-medium text-[#30242B] mt-0.5 tabular-nums">
              {formatReadableDate(checkIn)}
            </dd>
          </div>
          <div>
            <dt className="text-[#393438]/65">Check-out</dt>
            <dd className="font-medium text-[#30242B] mt-0.5 tabular-nums">
              {formatReadableDate(checkOut)}
            </dd>
          </div>
          <div className="col-span-2 pt-1">
            <dt className="text-[#393438]/65">Estimated Stay Total ({nights} nights)</dt>
            <dd className="font-medium text-[#30242B] mt-0.5 tabular-nums">
              {formatNaira(illustrativeTotal)}
            </dd>
          </div>
        </dl>

        {/* 4-stage Reservation Lifecycle Clarity */}
        <div className="space-y-3">
          <h4 className="text-xs font-medium uppercase tracking-wider text-[#393438]/75">
            Reservation Lifecycle
          </h4>
          <ol className="space-y-2.5">
            {RESERVATION_LIFECYCLE.map((stage, index) => {
              const isCurrent = index === 0;
              return (
                <li key={stage.key} className="flex items-start gap-3 text-xs">
                  <span
                    className={`mt-0.5 w-5 h-5 flex items-center justify-center shrink-0 border ${
                      isCurrent
                        ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                        : 'bg-transparent text-[#393438]/55 border-[#30242B]/20'
                    }`}
                  >
                    {isCurrent ? <Check className="w-3 h-3" /> : index + 1}
                  </span>
                  <div>
                    <p className={isCurrent ? 'font-medium text-[#30242B]' : 'text-[#393438]/70'}>
                      {stage.label}{' '}
                      <span className="font-normal text-[#393438]/60">
                        {isCurrent ? '— Active' : '— Next concierge step'}
                      </span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="space-y-2.5 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors px-4 py-3 text-sm font-medium inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Enquiry via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="w-full min-h-[40px] border border-[#30242B]/25 text-[#30242B] hover:bg-[#F1E9E0] transition-colors px-4 py-2.5 text-xs font-medium cursor-pointer"
          >
            Modify Dates or Enquiry Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F2] border border-[#30242B]/15 p-6 sm:p-7 space-y-6">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#30242B]/10 pb-5">
        <div>
          <span className="text-2xl font-display font-medium text-[#30242B] tabular-nums">
            {formatNaira(property.nightlyRateNgn)}
          </span>
          <span className="text-xs text-[#393438]/75"> / night</span>
        </div>
        <span className="text-xs text-[#725835] font-medium">Direct Rate</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Dates */}
        <div className="relative">
          <label className="block text-xs font-medium text-[#393438]/80 mb-1.5">
            Preferred Dates (Min. {property.minimumStayNights}{' '}
            {property.minimumStayNights === 1 ? 'night' : 'nights'})
          </label>
          <button
            type="button"
            onClick={() => setCalendarOpen((prev) => !prev)}
            className="w-full min-h-[44px] border border-[#30242B]/20 bg-[#F1E9E0]/50 px-3.5 py-2.5 text-left text-sm text-[#30242B] flex items-center justify-between gap-2 hover:border-[#30242B]/40 transition-colors cursor-pointer"
          >
            <span className="tabular-nums truncate">
              {checkIn ? formatReadableDate(checkIn) : 'Check-in'}
              <span className="mx-2 text-[#B58F85]">→</span>
              {checkOut ? formatReadableDate(checkOut) : 'Check-out'}
            </span>
            <Calendar className="w-4 h-4 text-[#725835] shrink-0" aria-hidden="true" />
          </button>

          {calendarOpen && (
            <div className="mt-2 z-30">
              <DateRangePicker
                checkIn={checkIn}
                checkOut={checkOut}
                onChange={(ci, co) => {
                  setCheckIn(ci);
                  setCheckOut(co);
                  setFormError(null);
                }}
                onClose={() => setCalendarOpen(false)}
              />
            </div>
          )}
        </div>

        {/* Guests */}
        <div>
          <span className="block text-xs font-medium text-[#393438]/80 mb-1.5">
            Guests (Up to {property.maxGuests})
          </span>
          <div className="flex items-center justify-between border border-[#30242B]/20 bg-[#F1E9E0]/50 px-3.5 py-2">
            <span className="text-sm text-[#30242B] tabular-nums">
              {guests} {guests === 1 ? 'Guest' : 'Guests'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label="Decrease guests"
                className="w-10 h-10 flex items-center justify-center border border-[#30242B]/20 hover:bg-[#F8F6F2] transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(property.maxGuests, g + 1))}
                aria-label="Increase guests"
                className="w-10 h-10 flex items-center justify-center border border-[#30242B]/20 hover:bg-[#F8F6F2] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Illustrative cost summary */}
        {nights > 0 && (
          <div className="bg-[#F1E9E0]/70 p-4 space-y-2 text-xs border border-[#30242B]/10">
            <div className="flex items-center justify-between tabular-nums">
              <span className="text-[#393438]/80">
                {formatNaira(property.nightlyRateNgn)} × {nights}{' '}
                {nights === 1 ? 'night' : 'nights'}
              </span>
              <span className="font-medium text-[#30242B]">{formatNaira(illustrativeTotal)}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#30242B]/10">
              <span className="font-medium text-[#30242B]">Estimated Stay Subtotal</span>
              <span className="font-medium text-[#30242B] tabular-nums">
                {formatNaira(illustrativeTotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#393438]/70 leading-snug pt-1">
              Direct concierge review · Confirmed promptly upon availability verification.
            </p>
          </div>
        )}

        {/* Guest Contact Inputs */}
        <div className="space-y-3 pt-1">
          <div>
            <label htmlFor="res-name" className="block text-xs font-medium text-[#393438]/80 mb-1">
              Full Name
            </label>
            <input
              id="res-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Adaobi Nwosu"
              className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3.5 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="res-email" className="block text-xs font-medium text-[#393438]/80 mb-1">
                Email Address
              </label>
              <input
                id="res-email"
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3.5 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="res-phone" className="block text-xs font-medium text-[#393438]/80 mb-1">
                Phone / WhatsApp (Optional)
              </label>
              <input
                id="res-phone"
                type="tel"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+234 ..."
                className="w-full min-h-[42px] border border-[#30242B]/20 bg-white px-3.5 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="res-notes" className="block text-xs font-medium text-[#393438]/80 mb-1">
              Enquiry Note (Optional)
            </label>
            <textarea
              id="res-notes"
              rows={2}
              value={enquiryMessage}
              onChange={(e) => setEnquiryMessage(e.target.value)}
              placeholder="Share arrival time, airport transfer interest, or stay preferences..."
              className="w-full border border-[#30242B]/20 bg-white px-3.5 py-2 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
            />
          </div>
        </div>

        {formError && (
          <div
            role="alert"
            className="p-3 border border-[#30242B] bg-[#B58F85]/20 text-xs text-[#30242B]"
          >
            {formError}
          </div>
        )}

        <button
          type="submit"
          className="w-full min-h-[46px] bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors px-5 py-3 text-sm font-medium cursor-pointer"
        >
          Request Reservation
        </button>

        <div className="grid grid-cols-1 gap-2 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[44px] border border-[#30242B]/30 text-[#30242B] hover:bg-[#F1E9E0] transition-colors px-4 py-2.5 text-sm font-medium inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#725835]" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>

          <div className="flex items-center justify-between text-xs text-[#393438]/85 pt-1">
            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className="inline-flex items-center gap-1.5 hover:text-[#30242B] underline underline-offset-4 py-1.5 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copiedWhatsApp ? 'WhatsApp text copied' : 'Copy enquiry text'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowConfigHint((s) => !s)}
              className="hover:text-[#30242B] underline underline-offset-4 py-1.5 cursor-pointer"
            >
              {showConfigHint ? 'Hide WhatsApp config' : 'Configure number'}
            </button>
          </div>

          {showConfigHint && (
            <div className="p-3 bg-[#F1E9E0]/75 border border-[#30242B]/12 space-y-2 text-xs">
              <p className="text-[#393438]/85 leading-relaxed">
                Active concierge line: <span className="tabular-nums">{BRAND_CONFIG.contact.phoneDisplay}</span>.
                Optional alternate E.164 WhatsApp number:
              </p>
              <input
                type="text"
                value={customWhatsapp}
                onChange={(e) => setCustomWhatsapp(e.target.value)}
                placeholder="e.g. 2348094128800"
                aria-label="Custom WhatsApp number in E.164 format"
                className="w-full border border-[#30242B]/20 bg-white px-2.5 py-1.5 text-xs text-[#30242B]"
              />
            </div>
          )}
        </div>
      </form>

      <div className="pt-3 border-t border-[#30242B]/10 flex items-start gap-2.5 text-[11px] text-[#393438]/75 leading-relaxed">
        <ShieldCheck className="w-4 h-4 text-[#725835] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Submitting sends a reservation enquiry only. Final confirmation and payment happen after
          availability verification.
        </span>
      </div>
    </div>
  );
}
