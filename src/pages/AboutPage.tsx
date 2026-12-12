import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { ArchEmblem } from '../components/BrandMark';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const BRAND_PILLARS = [
  {
    number: '01',
    title: 'Thoughtful spaces.',
    copy: 'Every apartment, suite, residence, and villa is chosen for natural light, calm materiality, and liveable architectural proportions.',
  },
  {
    number: '02',
    title: 'Effortless hospitality.',
    copy: 'Clear communication, reliable preparation, and welcoming arrivals eliminate friction between stepping off a flight and feeling settled.',
  },
  {
    number: '03',
    title: 'Personal comfort.',
    copy: 'Privacy, restorative bedrooms, climate control, and workspaces designed for real daily living rather than transient hotel monotony.',
  },
  {
    number: '04',
    title: 'Memorable experiences.',
    copy: 'Spaces that connect guests gracefully to Lagos’s coastal light, contemporary culture, and quiet residential enclaves.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      {/* Hero */}
      <section className="bg-[#F1E9E0] border-b border-[#30242B]/10 py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
              About {BRAND_CONFIG.name} · {BRAND_CONFIG.pronunciation}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] text-[#30242B] text-balance">
              Hospitality, thoughtfully considered.
            </h1>
            <p className="text-base sm:text-lg text-[#393438]/90 max-w-2xl leading-relaxed">
              {BRAND_CONFIG.name} is a short-stay hospitality concept headquartered in{' '}
              {BRAND_CONFIG.headquarters}, created for travellers who value comfort, privacy,
              considered architecture, and dependable care.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="bg-[#F8F6F2] border border-[#30242B]/12 p-8 sm:p-10 space-y-4 max-w-sm">
              <ArchEmblem tone="dark" className="w-10 h-10" />
              <p className="text-xs uppercase tracking-wider text-[#725835] font-medium">
                Our Purpose
              </p>
              <p className="font-display text-2xl text-[#30242B] leading-snug">
                To make every stay feel thoughtfully considered, effortlessly comfortable and worth
                remembering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Audience */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
              Philosophy &amp; Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#30242B] text-balance">
              Between boutique warmth and private residence living.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base text-[#393438] leading-relaxed">
            <p>
              Travellers visiting Lagos — whether for focused business commitments, diaspora
              homecomings, family time, or unhurried leisure — often face a gap between
              standardised hotel rooms and unpredictable private rentals.
            </p>
            <p>
              {BRAND_CONFIG.name} bridges that gap through direct-to-guest hospitality: carefully
              curated residences paired with clear communication, coherent interior standards, and
              calm guidance from initial enquiry through departure.
            </p>
            <p>
              Headquartered in Lagos with selected international destinations ahead,{' '}
              {BRAND_CONFIG.fullName} invites discerning guests to experience residences that feel
              effortlessly prepared from the moment they arrive.
            </p>
          </div>
        </div>

        {/* 4 Brand Pillars */}
        <div className="pt-12 border-t border-[#30242B]/12 space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
              Brand Pillars
            </span>
            <h2 className="font-display text-3xl text-[#30242B]">What guides every decision</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#F1E9E0]/55 border border-[#30242B]/12 p-6 space-y-3"
              >
                <span className="text-xs font-medium text-[#725835] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="font-display text-2xl text-[#30242B]">{pillar.title}</h3>
                <p className="text-sm text-[#393438]/85 leading-relaxed">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Who We Host */}
        <div className="bg-[#30242B] text-[#F1E9E0] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C9AE82] font-medium">
              Designed For
            </span>
            <h2 className="font-display text-3xl text-[#F8F6F2]">
              Different journeys, welcomed with the same quiet care.
            </h2>
            <p className="text-sm sm:text-base text-[#F1E9E0]/85 leading-relaxed">
              Business travellers · Couples &amp; leisure guests · Families &amp; groups ·
              International visitors · Nigerian diaspora guests · Professionals seeking refined
              temporary accommodation.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/stays')}
              className="min-h-[44px] px-6 py-3 bg-[#F1E9E0] text-[#30242B] hover:bg-[#F8F6F2] transition-colors text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Our Stays</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
