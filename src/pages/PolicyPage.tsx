import { ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';

type PolicyType = 'privacy' | 'terms' | 'cancellation';

interface PolicyPageProps {
  type: PolicyType;
  onNavigate: (path: string) => void;
}

const POLICIES: Record<
  PolicyType,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How guest enquiry and reservation information is protected across NŌLEVA Stays.',
    sections: [
      {
        heading: '01. Guest Information & Confidentiality',
        body: 'NŌLEVA Stays collects only the contact details, stay dates, and arrival preferences needed to review availability, prepare your residence, and coordinate guest communications.',
      },
      {
        heading: '02. Concierge & WhatsApp Communications',
        body: 'Selecting a WhatsApp enquiry link prepares a pre-populated message containing your selected residence, preferred dates, and guest count so you can communicate directly with our Lagos hospitality desk.',
      },
      {
        heading: '03. Data Stewardship',
        body: `Guest records are never sold or shared with unauthorised third parties. For privacy requests or data updates, contact ${BRAND_CONFIG.contact.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Stay guidelines governing direct reservation enquiries, check-in, and residence conduct.',
    sections: [
      {
        heading: '01. Rates & Direct Enquiries',
        body: 'Nightly rates are quoted in Nigerian Naira (₦) per residence. Submitting a reservation enquiry places dates under review with our concierge desk and does not charge your card prior to availability confirmation.',
      },
      {
        heading: '02. Reservation Lifecycle',
        body: 'Every stay progresses clearly through four milestones: Enquiry Received, Availability Confirmed, Booking Confirmed, and Payment Completed—followed immediately by your private arrival dossier.',
      },
      {
        heading: '03. House Standards',
        body: 'Registered guest capacities, quiet hours from 22:00 WAT, and smoke-free interior guidelines protect guest comfort, residence finishes, and neighbouring privacy.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation Policy',
    subtitle: 'Transparent modification and cancellation terms designed around real travel schedules.',
    sections: [
      {
        heading: '01. Enquiry Stage Flexibility',
        body: 'Reservation enquiries may be modified or withdrawn without fee prior to formal booking confirmation and settlement.',
      },
      {
        heading: '02. Confirmed Reservations',
        body: 'Cancellations received at least 7 days prior to check-in receive a full refund or complimentary date transfer. Modifications within 7 days of arrival are reviewed case-by-case by our hospitality desk.',
      },
      {
        heading: '03. Concierge Assistance',
        body: `For stay extensions, early check-in requests, or date changes, contact ${BRAND_CONFIG.contact.email} or message our Lagos desk directly on ${BRAND_CONFIG.contact.phoneDisplay}.`,
      },
    ],
  },
};

export function PolicyPage({ type, onNavigate }: PolicyPageProps) {
  const policy = POLICIES[type];

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <div className="border-b border-[#30242B]/10 bg-[#F1E9E0]/55">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#30242B] hover:text-[#725835] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </button>
        </div>
      </div>

      <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-10">
        <header className="space-y-3 border-b border-[#30242B]/12 pb-8">
          <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
            {BRAND_CONFIG.fullName} · Governance
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">{policy.title}</h1>
          <p className="text-base text-[#393438]/85 leading-relaxed">{policy.subtitle}</p>
        </header>

        <div className="space-y-8">
          {policy.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-display text-2xl text-[#30242B]">{sec.heading}</h2>
              <p className="text-base text-[#393438] leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
