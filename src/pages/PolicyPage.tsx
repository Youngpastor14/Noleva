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
    title: 'Privacy Policy (Demonstration Notice)',
    subtitle: 'How guest enquiry information is handled within this NŌLEVA Stays demonstration.',
    sections: [
      {
        heading: '01. Demonstration Scope',
        body: 'This website operates strictly as a client-side hospitality brand showcase. Details entered into reservation request forms, newsletter inputs, or contact forms are processed only within your current browser session and are not transmitted to external databases or third-party servers.',
      },
      {
        heading: '02. WhatsApp Enquiries',
        body: 'Selecting a WhatsApp enquiry link prepares a pre-populated message containing your selected property, preferred dates, guest count, and optional name. Sending that message occurs only if you choose to submit it inside WhatsApp to a configured business number.',
      },
      {
        heading: '03. Future Production Privacy',
        body: 'Upon deploying live booking operations, NŌLEVA Stays will publish formal data-controller disclosures covering guest identity verification, payment processor compliance, and retention schedules.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions (Illustrative Framework)',
    subtitle: 'Illustrative stay guidelines governing reservation enquiries and residence conduct.',
    sections: [
      {
        heading: '01. Illustrative Listings & Rates',
        body: 'All properties, descriptions, nightly rates in Nigerian Naira (₦), and availability indicators displayed on this site are fictional demonstration records. Displaying a rate does not constitute a binding offer of accommodation.',
      },
      {
        heading: '02. Reservation Lifecycle',
        body: 'Submitting a reservation request records an Enquiry Received status only. Availability confirmation, formal booking confirmation, and payment settlement occur exclusively after manual or backend verification.',
      },
      {
        heading: '03. House Standards',
        body: 'Registered guest capacities, quiet hours, and non-smoking policies listed on each residence page are designed to protect guest comfort and residential neighbours.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation Policy (Proposed Standard)',
    subtitle: 'Proposed flexibility framework awaiting live booking engine activation.',
    sections: [
      {
        heading: '01. Enquiry Stage',
        body: 'Because enquiries submitted on this demonstration platform do not collect payments or lock inventory, they may be modified or withdrawn at any time without charge.',
      },
      {
        heading: '02. Proposed Confirmed Bookings',
        body: 'For live operations, NŌLEVA intends to provide transparent tiered cancellation windows clearly disclosed prior to payment completion on each residence dossier.',
      },
      {
        heading: '03. Assistance',
        body: `For questions regarding stay modifications or dates, contact ${BRAND_CONFIG.contact.email}.`,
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
            className="inline-flex items-center gap-2 text-xs font-medium text-[#30242B] hover:text-[#A88C62] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </button>
        </div>
      </div>

      <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-14 lg:py-20 space-y-10">
        <header className="space-y-3 border-b border-[#30242B]/12 pb-8">
          <span className="text-xs uppercase tracking-[0.18em] text-[#A88C62] font-medium">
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
