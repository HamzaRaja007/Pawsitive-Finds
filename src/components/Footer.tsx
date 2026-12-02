import { useState } from 'react';
import { Leaf, MessageCircle, Send, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSent, setChatSent] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <footer className="bg-[#222B24] text-[#FAF7F2] pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#B86B43] text-white flex items-center justify-center">
                  <Leaf className="w-4 h-4" />
                </div>
                <span className="font-display text-2xl font-semibold text-white">
                  Pawsitive Finds
                </span>
              </div>
              <p className="text-sm text-[#E6DBC6]/85 max-w-sm leading-relaxed">
                100% natural, ethically sourced dog treats, eco toys, personalised clothing &amp;
                gifts—packed in compostable materials from Faversham, Kent.
              </p>
              <p className="text-xs text-[#E6DBC6]/70">
                {STORE_INFO.address} · {STORE_INFO.phoneDisplay}
              </p>
            </div>

            {/* Links */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E6DBC6]">
                Explore
              </p>
              <ul className="space-y-2 text-sm text-[#FAF7F2]/80">
                <li>
                  <a href="#shop" className="hover:text-[#B86B43] transition-colors">
                    Shop All Finds
                  </a>
                </li>
                <li>
                  <a href="#collections" className="hover:text-[#B86B43] transition-colors">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#mission" className="hover:text-[#B86B43] transition-colors">
                    Our Eco Mission
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#B86B43] transition-colors">
                    Faversham Click &amp; Collect
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E6DBC6]">
                Join the Pack
              </p>
              <p className="text-sm text-[#FAF7F2]/80">
                Get seasonal Christmas cut-off reminders, new natural treat drops &amp; 10% off your
                first order.
              </p>
              {subscribed ? (
                <p className="text-sm font-medium text-[#E6DBC6] bg-white/10 px-4 py-3 rounded-xl">
                  Welcome to the pack! Check your inbox soon.
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#B86B43]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#B86B43] hover:bg-[#9A5532] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 sm:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E6DBC6]/70">
            <p>Copyright © 2026 Pawsitive Finds — All Rights Reserved.</p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a href="#contact" className="hover:text-white">
                Privacy &amp; Postage
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Help Bubble */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatOpen && (
          <div className="mb-3 w-80 bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#E6DBC6] overflow-hidden">
            <div className="bg-[#222B24] text-white px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-display text-base font-semibold">Pawsitive Finds</p>
                <p className="text-[11px] text-[#E6DBC6]">Usually replies within a few hours</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              {chatSent ? (
                <div className="text-center py-4 space-y-2">
                  <p className="text-sm font-semibold text-[#222B24]">Thanks for reaching out!</p>
                  <p className="text-xs text-[#6E6552]">
                    We&apos;ll reply by email or you can WhatsApp us on {STORE_INFO.phoneDisplay}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setChatSent(true);
                  }}
                  className="space-y-2.5"
                >
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DBC6] text-xs"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DBC6] text-xs"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="How can we help you & your dog?"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-[#E6DBC6] text-xs resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#B86B43] hover:bg-[#9A5532] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Quick Message
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          className="w-13 h-13 rounded-full bg-[#B86B43] hover:bg-[#9A5532] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ml-auto"
          aria-label="Toggle live help"
        >
          {chatOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </button>
      </div>
    </>
  );
}
