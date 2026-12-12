import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brand';
import { PROPERTIES } from '../data/stays';
import { buildWhatsAppUrl } from '../utils/booking';

type EnquiryTopic =
  | 'Guest Enquiries'
  | 'Booking Assistance'
  | 'General Questions'
  | 'Property Partnership Enquiries';

const TOPICS: EnquiryTopic[] = [
  'Guest Enquiries',
  'Booking Assistance',
  'General Questions',
  'Property Partnership Enquiries',
];

export function ContactPage() {
  const [topic, setTopic] = useState<EnquiryTopic>('Guest Enquiries');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyInterest, setPropertyInterest] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please include a brief note (at least 10 characters) describing your enquiry.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const quickWhatsAppUrl = buildWhatsAppUrl({
    propertyName: propertyInterest || 'General NŌLEVA Stay Enquiry',
    checkIn: '',
    checkOut: '',
    guests: 2,
    guestName: name,
    enquiryMessage: message || `Topic: ${topic}`,
  });

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <section className="bg-[#F1E9E0] border-b border-[#30242B]/10 py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.18em] text-[#725835] font-medium">
            Contact &amp; Concierge
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[#30242B]">
            We are here to help you settle in.
          </h1>
          <p className="text-base text-[#393438]/85 max-w-2xl leading-relaxed">
            Reach out for guest enquiries, booking assistance, general questions, or private
            property partnership conversations.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Direct Channels & Partnership Overview */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#F1E9E0]/55 border border-[#30242B]/12 p-7 space-y-5">
            <h2 className="font-display text-2xl text-[#30242B]">
              Concierge &amp; Office Details
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs text-[#393438]/70">Headquarters</dt>
                <dd className="text-[#30242B] font-medium mt-0.5">
                  {BRAND_CONFIG.contact.officeAddress}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#393438]/70">Guest Reservations &amp; Assistance</dt>
                <dd className="text-[#30242B] font-medium mt-0.5">{BRAND_CONFIG.contact.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#393438]/70">Property Partnerships</dt>
                <dd className="text-[#30242B] font-medium mt-0.5">
                  {BRAND_CONFIG.contact.partnershipsEmail}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#393438]/70">Telephone / WhatsApp Line</dt>
                <dd className="text-[#30242B] font-medium mt-0.5 tabular-nums">
                  {BRAND_CONFIG.contact.phoneDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#393438]/70">Desk Hours</dt>
                <dd className="text-[#30242B] font-medium mt-0.5">
                  {BRAND_CONFIG.contact.conciergeHours}
                </dd>
              </div>
            </dl>
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] border border-[#30242B]/30 text-[#30242B] hover:bg-[#F8F6F2] transition-colors px-4 py-2.5 text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#725835]" aria-hidden="true" />
              <span>Message Concierge on WhatsApp</span>
            </a>
          </div>

          <div className="bg-[#30242B] text-[#F1E9E0] p-7 space-y-4">
            <span className="text-xs uppercase tracking-wider text-[#C9AE82] font-medium">
              Tailored Assistance
            </span>
            <h3 className="font-display text-2xl text-[#F8F6F2]">
              Bespoke Concierge Services
            </h3>
            <p className="text-xs text-[#F1E9E0]/80 leading-relaxed">
              Our Lagos team coordinates every practical detail ahead of check-in so your stay begins
              effortlessly:
            </p>
            <ul className="space-y-3 text-xs text-[#F1E9E0]/85 leading-relaxed">
              {BRAND_CONFIG.conciergeHighlights.map((item) => (
                <li key={item.area} className="pt-2 border-t border-[#F1E9E0]/12">
                  <strong className="block text-[#F8F6F2] font-medium">{item.area}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-[#F8F6F2] border border-[#30242B]/15 p-7 sm:p-10">
            {submitted ? (
              <div className="space-y-5 py-6">
                <div className="w-11 h-11 bg-[#30242B] text-[#F1E9E0] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <span className="block text-xs uppercase tracking-wider text-[#725835] font-medium">
                  Enquiry received
                </span>
                <h2 className="font-display text-3xl text-[#30242B]">
                  Thank you, {name}.
                </h2>
                <p className="text-sm sm:text-base text-[#393438] leading-relaxed">
                  Your message regarding <strong>{topic}</strong> has been received by our Lagos
                  hospitality desk. A concierge specialist will reply promptly.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-5 py-2.5 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-sm font-medium inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="min-h-[44px] px-5 py-2.5 border border-[#30242B]/25 text-[#30242B] hover:bg-[#F1E9E0] transition-colors text-sm font-medium cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-2 border-b border-[#30242B]/10 pb-5">
                  <h2 className="font-display text-3xl text-[#30242B]">Send an Enquiry</h2>
                  <p className="text-sm text-[#393438]/80">
                    Choose the enquiry category that best fits your question.
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#393438]/80">Enquiry Type</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`px-4 py-2.5 text-left text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                          topic === t
                            ? 'bg-[#30242B] text-[#F1E9E0] border-[#30242B]'
                            : 'bg-[#F1E9E0]/45 text-[#30242B] border-[#30242B]/15 hover:border-[#30242B]/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#393438]/80 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#393438]/80 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#393438]/80 mb-1.5"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 ..."
                      className="w-full min-h-[44px] border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-property"
                      className="block text-xs font-medium text-[#393438]/80 mb-1.5"
                    >
                      Residence of Interest (Optional)
                    </label>
                    <select
                      id="contact-property"
                      value={propertyInterest}
                      onChange={(e) => setPropertyInterest(e.target.value)}
                      className="w-full min-h-[44px] border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
                    >
                      <option value="">Not specified</option>
                      {PROPERTIES.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} ({p.location})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#393438]/80 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      topic === 'Property Partnership Enquiries'
                        ? 'Share details about your Lagos residence, location, and architectural profile...'
                        : 'Tell us about your preferred dates, questions, or arrival requirements...'
                    }
                    className="w-full border border-[#30242B]/20 bg-white px-3.5 py-2.5 text-sm text-[#30242B] focus:border-[#30242B] focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 border border-[#30242B] bg-[#B58F85]/20 text-xs text-[#30242B]"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="min-h-[46px] px-8 py-3 bg-[#30242B] text-[#F1E9E0] hover:bg-[#393438] transition-colors text-sm font-medium cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
