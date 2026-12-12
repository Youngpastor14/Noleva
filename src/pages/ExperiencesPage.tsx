import { ArrowRight } from 'lucide-react';
import { EXPERIENCE_PILLARS } from '../data/brand';
import { ArchEmblem } from '../components/BrandMark';

interface ExperiencesPageProps {
  onNavigate: (path: string) => void;
  onOpenBooking: () => void;
}

const EXPERIENCE_CHAPTERS = [
  {
    index: '01',
    title: 'Arrival',
    subtitle: 'Clear guidance before you land',
    copy: 'Every stay begins long before check-in. Guests receive clear arrival instructions, building access details, and direct concierge contact so stepping through the doorway feels calm and predictable.',
  },
  {
    index: '02',
    title: 'Comfort',
    subtitle: 'Restful rooms and natural warmth',
    copy: 'From cool climate control and calm indirect lighting to breathable linens and comfortable seating, spaces are prepared for genuine physical ease rather than rigid showroom formality.',
  },
  {
    index: '03',
    title: 'Privacy',
    subtitle: 'Your own rhythm, uninterrupted',
    copy: 'Private residences, discreet building access, and separated sleeping quarters allow couples, families, and business travellers to host, rest, or work completely on their own schedule.',
  },
  {
    index: '04',
    title: 'Convenience',
    subtitle: 'Practical infrastructure that works quietly',
    copy: 'High-speed Wi-Fi, equipped kitchens, dedicated workspaces, and laundry provisions where listed ensure multi-day or multi-week stays run effortlessly.',
  },
  {
    index: '05',
    title: 'Hospitality',
    subtitle: 'Attentive without hovering',
    copy: 'Whether arranging a pre-arrival question via WhatsApp or assisting with stay extensions, our hospitality approach stays responsive, warm, and respectful of your space.',
  },
  {
    index: '06',
    title: 'The Details',
    subtitle: 'Small gestures that stay with you',
    copy: 'Thoughtful proportions, quiet acoustics, tactile stone and wood finishes, and honest clarity around house guidelines — everything considered so you can simply settle in.',
  },
];

export function ExperiencesPage({ onNavigate, onOpenBooking }: ExperiencesPageProps) {
  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <section className="bg-[#30242B] text-[#F1E9E0] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs uppercase tracking-[0.18em] text-[#C9AE82] font-medium">
              The NŌLEVA Experience · Hospitality Standards
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] text-[#F8F6F2] text-balance">
              Hospitality built around how a stay truly feels.
            </h1>
            <p className="text-base sm:text-lg text-[#F1E9E0]/90 max-w-2xl leading-relaxed">
              Rather than mimicking a hotel lobby or leaving guests to manage an impersonal
              listing alone, NŌLEVA pairs private residential architecture with structured,
              attentive care.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="bg-[#393438] border border-[#F1E9E0]/15 p-8 max-w-sm space-y-4">
              <ArchEmblem tone="light" className="w-10 h-10" />
              <p className="font-display italic text-xl text-[#F8F6F2]">
                “Beautifully considered spaces. Effortless hospitality. Memorable stays.”
              </p>
              <p className="text-xs text-[#D8B9B0]">NŌLEVA Brand Promise</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-12">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl text-[#30242B]">
            Six dimensions of the guest journey
          </h2>
          <p className="text-sm text-[#393438]/80 leading-relaxed">
            The standards outlined below define NŌLEVA’s hospitality commitment across every curated
            residence in our portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERIENCE_CHAPTERS.map((chapter) => (
            <article
              key={chapter.index}
              className="bg-[#F1E9E0]/55 border border-[#30242B]/12 p-7 space-y-4"
            >
              <span className="text-xs font-medium text-[#725835] tabular-nums">
                {chapter.index} · {chapter.subtitle}
              </span>
              <h3 className="font-display text-2xl text-[#30242B]">{chapter.title}</h3>
              <p className="text-sm text-[#393438] leading-relaxed">{chapter.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Standards Recap & CTA */}
      <section className="bg-[#F1E9E0] border-t border-[#30242B]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-3xl text-[#30242B]">
              Ready to explore our Lagos residences?
            </h2>
            <p className="text-sm sm:text-base text-[#393438]/85">
              Compare {EXPERIENCE_PILLARS.length} foundational standards across our five signature
              Lagos residences or submit an enquiry with our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/stays')}
              className="min-h-[44px] px-6 py-3 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Browse Stays</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="min-h-[44px] px-6 py-3 border border-[#30242B]/30 text-[#30242B] hover:bg-[#F8F6F2] transition-colors text-sm font-medium cursor-pointer"
            >
              Request a Stay
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
