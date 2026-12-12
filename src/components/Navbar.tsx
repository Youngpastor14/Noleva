import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2"
          aria-label="NŌLEVA Stays Home"
        >
          <BrandMark tone="dark" size="sm" />
        </a>

        {/* Zone 2: Clean single-line text navigation (visible from 768px md upward) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-[13px] lg:text-sm font-medium"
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
                    ? 'text-[#30242B] border-[#725835]'
                    : 'text-[#393438]/85 border-transparent hover:text-[#30242B] hover:border-[#30242B]/35'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger (<768px) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="inline-flex items-center justify-center px-3.5 sm:px-5 py-2.5 min-h-[40px] bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Your Stay
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 flex items-center justify-center text-[#30242B] border border-[#30242B]/15 hover:bg-[#F1E9E0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#F8F6F2] border-t border-[#30242B]/10 px-5 py-5"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.path);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className={`py-3.5 px-1 text-base font-medium border-b border-[#30242B]/10 ${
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
                className="py-3.5 px-1 text-base font-medium text-[#393438]"
              >
                Journal
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
