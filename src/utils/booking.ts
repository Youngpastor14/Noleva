import { BRAND_CONFIG } from '../data/brand';
import { Property } from '../data/stays';

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysIsoDate(baseIso: string, daysToAdd: number): string {
  const [y, m, d] = baseIso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + daysToAdd);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function formatReadableDate(iso: string): string {
  if (!iso) return 'Select date';
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export interface WhatsAppEnquiryPayload {
  propertyName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName?: string;
  enquiryMessage?: string;
}

export function buildWhatsAppEnquiryText(payload: WhatsAppEnquiryPayload): string {
  const lines = [
    `Hello NŌLEVA Stays, I would like to submit a stay enquiry:`,
    `• Property: ${payload.propertyName}`,
    `• Preferred Check-in: ${payload.checkIn ? formatReadableDate(payload.checkIn) : 'Flexible'}`,
    `• Preferred Check-out: ${payload.checkOut ? formatReadableDate(payload.checkOut) : 'Flexible'}`,
    `• Guests: ${payload.guests} ${payload.guests === 1 ? 'guest' : 'guests'}`,
  ];

  if (payload.guestName && payload.guestName.trim()) {
    lines.push(`• Guest Name: ${payload.guestName.trim()}`);
  }

  if (payload.enquiryMessage && payload.enquiryMessage.trim()) {
    lines.push(`• Message: ${payload.enquiryMessage.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(payload: WhatsAppEnquiryPayload, customNumber?: string): string {
  const phone = (customNumber || BRAND_CONFIG.contact.whatsappNumberE164).replace(/[^\d]/g, '');
  const text = encodeURIComponent(buildWhatsAppEnquiryText(payload));
  return `https://wa.me/${phone}?text=${text}`;
}

export function validatePropertyDatesAndGuests(
  property: Property,
  checkIn: string,
  checkOut: string,
  guests: number
): string | null {
  if (!checkIn || !checkOut) {
    return 'Please select both check-in and check-out dates.';
  }
  const nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
    return 'Check-out date must be after check-in date.';
  }
  if (nights < property.minimumStayNights) {
    return `${property.name} has an illustrative minimum stay of ${property.minimumStayNights} nights.`;
  }
  if (guests < 1) {
    return 'Please select at least 1 guest.';
  }
  if (guests > property.maxGuests) {
    return `${property.name} accommodates up to ${property.maxGuests} guests.`;
  }
  return null;
}
