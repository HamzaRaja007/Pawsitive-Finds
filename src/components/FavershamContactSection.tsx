import { useState } from 'react';
import { CalendarClock, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send, Truck } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export function FavershamContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Faversham Click & Collect + Postage */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B86B43] mb-2">
              Local &amp; UK-Wide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#222B24] mb-3">
              Click &amp; Collect in Faversham
            </h2>
            <p className="text-base text-[#6E6552] leading-relaxed">
              Save on postage by collecting your essentials 7 days a week at your convenience. Need
              an out-of-hours pickup? Just text or WhatsApp us.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E6DBC6] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#B86B43] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#222B24]">{STORE_INFO.name}</p>
                <p className="text-sm text-[#6E6552]">{STORE_INFO.address}</p>
                <a
                  href="https://maps.google.com/?q=3+Standard+Square+Faversham+Kent+ME13+7BZ"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-xs font-semibold text-[#B86B43] hover:underline mt-1"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#F3EBDE]">
              <CalendarClock className="w-5 h-5 text-[#B86B43] shrink-0 mt-0.5" />
              <div className="w-full">
                <p className="font-semibold text-[#222B24] mb-1.5">Opening &amp; Collection Hours</p>
                <div className="space-y-1 text-sm">
                  {STORE_INFO.hours.map((h) => (
                    <div key={h.days} className="flex justify-between text-[#6E6552]">
                      <span>{h.days}</span>
                      <span className="font-medium text-[#222B24]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#F3EBDE]">
              <Truck className="w-5 h-5 text-[#B86B43] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#222B24] mb-1.5">Postage &amp; Seasonal Cut-Offs</p>
                <ul className="space-y-1.5 text-xs text-[#6E6552] leading-relaxed list-disc pl-4">
                  {STORE_INFO.postageNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F3EBDE] flex flex-wrap gap-3">
              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#222B24] hover:bg-[#313E34] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F3EBDE] hover:bg-[#E6DBC6] text-[#222B24] text-xs font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                {STORE_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${STORE_INFO.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F3EBDE] hover:bg-[#E6DBC6] text-[#222B24] text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                {STORE_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Send a Message Form */}
        <div className="lg:col-span-6">
          <div className="bg-[#F3EBDE]/75 rounded-3xl border border-[#E6DBC6] p-6 sm:p-8 h-full flex flex-col justify-center">
            <h3 className="font-display text-2xl font-semibold text-[#222B24] mb-2">
              Send Us a Message
            </h3>
            <p className="text-sm text-[#6E6552] mb-6">
              Questions about sizing, custom embroidery, or arranging a Faversham pickup time? Drop
              us a note and we&apos;ll get right back to you.
            </p>

            {submitted ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-[#E6DBC6]">
                <CheckCircle2 className="w-10 h-10 text-[#222B24] mx-auto mb-3" />
                <h4 className="font-display text-xl font-semibold text-[#222B24] mb-1">
                  Message Received!
                </h4>
                <p className="text-sm text-[#6E6552] mb-5">
                  Thank you for getting in touch with Pawsitive Finds. We&apos;ll reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-full bg-[#222B24] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah & Barnaby"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DBC6] text-sm text-[#222B24] focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.co.uk"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DBC6] text-sm text-[#222B24] focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#353025] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your dog, custom order idea, or preferred collection time..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DBC6] text-sm text-[#222B24] focus:outline-none focus:ring-2 focus:ring-[#B86B43]/40 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#B86B43] hover:bg-[#9A5532] text-white py-3.5 px-6 rounded-full text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
