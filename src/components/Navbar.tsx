import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export interface NavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Stays', path: '/stays' },
  { label: 'Destinations', path: '/destinations' },
  { label: 'Experiences', path: '/experiences' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate, onOpenBooking }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F2]/95 backdrop-blur-sm border-b border-[#30242B]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2"
          aria-label="NŌLEVA Stays Home"
        >
          <BrandMark tone="dark" size="sm" />
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  active
                    ? 'text-[#30242B] border-[#A88C62]'
                    : 'text-[#393438]/80 border-transparent hover:text-[#30242B] hover:border-[#30242B]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Your Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 flex items-center justify-center text-[#30242B] border border-[#30242B]/15 hover:bg-[#F1E9E0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F8F6F2] border-t border-[#30242B]/10 px-5 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`py-3 px-2 text-base font-medium border-b border-[#30242B]/8 ${
                    active ? 'text-[#30242B]' : 'text-[#393438]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/journal"
              onClick={(e) => handleLinkClick(e, '/journal')}
              className="py-3 px-2 text-base font-medium border-b border-[#30242B]/8 text-[#393438]"
            >
              Journal
            </a>
          </nav>
          <div className="pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="w-full min-h-[44px] bg-[#30242B] text-[#F1E9E0] py-3 px-5 text-sm font-medium"
            >
              Book Your Stay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
