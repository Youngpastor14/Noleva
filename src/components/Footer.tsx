import { BRAND_CONFIG } from '../data/brand';
import { COLLECTIONS } from '../data/stays';
import { ACTIVE_DESTINATIONS, FUTURE_DESTINATIONS } from '../data/destinations';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#30242B] text-[#F1E9E0] border-t border-[#F1E9E0]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
        {/* Top editorial brand & statement row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F1E9E0]/12">
          <div className="lg:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-block"
              aria-label="NŌLEVA Stays Home"
            >
              <BrandMark tone="light" size="md" />
            </a>
            <p className="text-sm text-[#F1E9E0]/85 leading-relaxed max-w-md">
              {BRAND_CONFIG.descriptor} headquartered in {BRAND_CONFIG.headquarters}. Thoughtfully
              curated apartments, penthouses, villas and private residences designed around comfort,
              privacy, and effortless hospitality.
            </p>
            <p className="font-display italic text-lg text-[#C9AE82]">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            {/* Navigation */}
            <div>
              <h3 className="font-sans text-xs font-medium tracking-wider uppercase text-[#D8B9B0] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-[#F1E9E0]/85">
                <li>
                  <a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#C9AE82] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/stays" onClick={(e) => go(e, '/stays')} className="hover:text-[#C9AE82] transition-colors">
                    Stays
                  </a>
                </li>
                <li>
                  <a href="/destinations" onClick={(e) => go(e, '/destinations')} className="hover:text-[#C9AE82] transition-colors">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="/experiences" onClick={(e) => go(e, '/experiences')} className="hover:text-[#C9AE82] transition-colors">
                    Experiences
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#C9AE82] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/journal" onClick={(e) => go(e, '/journal')} className="hover:text-[#C9AE82] transition-colors">
                    Journal
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#C9AE82] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Collections */}
            <div>
              <h3 className="font-sans text-xs font-medium tracking-wider uppercase text-[#D8B9B0] mb-4">
                Collections
              </h3>
              <ul className="space-y-2.5 text-[#F1E9E0]/85">
                {COLLECTIONS.map((col) => (
                  <li key={col.slug}>
                    <a
                      href={`/stays?collection=${col.slug}`}
                      onClick={(e) => go(e, `/stays?collection=${col.slug}`)}
                      className="hover:text-[#C9AE82] transition-colors"
                    >
                      {col.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h3 className="font-sans text-xs font-medium tracking-wider uppercase text-[#D8B9B0] mb-4">
                Destinations
              </h3>
              <ul className="space-y-2.5 text-[#F1E9E0]/85">
                {ACTIVE_DESTINATIONS.map((dest) => (
                  <li key={dest.slug}>
                    <a
                      href={`/destinations/${dest.slug}`}
                      onClick={(e) => go(e, `/destinations/${dest.slug}`)}
                      className="hover:text-[#C9AE82] transition-colors"
                    >
                      {dest.name}
                    </a>
                  </li>
                ))}
                <li className="pt-2 text-xs text-[#F1E9E0]/70">
                  Future: {FUTURE_DESTINATIONS.map((d) => d.name).join(' · ')}
                </li>
              </ul>
            </div>

            {/* Guest Support & Booking */}
            <div className="min-w-0">
              <h3 className="font-sans text-xs font-medium tracking-wider uppercase text-[#D8B9B0] mb-4">
                Guest Support
              </h3>
              <ul className="space-y-2.5 text-[#F1E9E0]/85">
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="hover:text-[#C9AE82] transition-colors text-left cursor-pointer"
                  >
                    Reservation Request
                  </button>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#C9AE82] transition-colors">
                    Booking Assistance
                  </a>
                </li>
                <li className="text-xs text-[#F1E9E0]/80 leading-relaxed pt-1 break-words">
                  Email: {BRAND_CONFIG.contact.email}
                </li>
                <li className="text-xs text-[#F1E9E0]/80 leading-relaxed">
                  Concierge: {BRAND_CONFIG.contact.phoneDisplay}
                </li>
                <li className="text-xs text-[#F1E9E0]/70 leading-relaxed">
                  Instagram · LinkedIn (@nolevastays)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Direct Hospitality & Concierge Notice */}
        <div className="py-6 border-b border-[#F1E9E0]/12 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#F1E9E0]/80">
          <p className="max-w-3xl leading-relaxed">
            <strong className="font-medium text-[#F1E9E0]">Direct Reservations:</strong>{' '}
            {BRAND_CONFIG.bookingNotice}
          </p>
          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="text-[#C9AE82] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Contact Concierge Desk →
          </a>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#F1E9E0]/75">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.fullName}. {BRAND_CONFIG.descriptor} · {BRAND_CONFIG.headquarters}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/privacy" onClick={(e) => go(e, '/privacy')} className="hover:text-[#F1E9E0] transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => go(e, '/terms')} className="hover:text-[#F1E9E0] transition-colors">
              Terms &amp; Conditions
            </a>
            <a href="/cancellation" onClick={(e) => go(e, '/cancellation')} className="hover:text-[#F1E9E0] transition-colors">
              Cancellation Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
