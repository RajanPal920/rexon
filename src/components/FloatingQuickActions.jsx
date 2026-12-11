import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Phone, X } from 'lucide-react';
import { QUICK_CONTACT_CHANNELS } from '../data/siteContent';
import { INDUSTRIAL_EASE } from './Reveal';

function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.01 3.2c-7.06 0-12.8 5.73-12.8 12.79 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.58-1.72a12.75 12.75 0 0 0 6.33 1.69h.01c7.06 0 12.79-5.73 12.79-12.79 0-3.42-1.33-6.63-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2Zm7.45 18.08c-.31.88-1.82 1.69-2.51 1.79-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.26-1.55-2.06-1.55-3.93s.98-2.79 1.33-3.17c.35-.38.76-.48 1.01-.48.25 0 .51.01.73.01.24 0 .55-.09.86.65.31.76 1.06 2.59 1.15 2.78.09.19.16.41.03.67-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.61 2.11 2.61 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.73.44.09.16.09.92-.22 1.8Z" />
    </svg>
  );
}

export default function FloatingQuickActions({
  showTopBtn,
  onScrollTop,
  onOpenContact,
}) {
  const [noticeChannel, setNoticeChannel] = useState(null);
  const dockRef = useRef(null);

  useEffect(() => {
    if (!noticeChannel) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setNoticeChannel(null);
    };
    const onClickOutside = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setNoticeChannel(null);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [noticeChannel]);

  const hasPhone = Boolean(QUICK_CONTACT_CHANNELS.phoneHref);
  const hasWhatsapp = Boolean(QUICK_CONTACT_CHANNELS.whatsappHref);

  const callButtonClass =
    'group relative pointer-events-auto inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[54px] sm:h-[54px] rounded-full bg-[#073B8C] hover:bg-[#123B68] text-white ring-2 ring-white shadow-[0_10px_28px_rgba(5,36,89,0.34)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] focus-visible:ring-offset-2';

  const whatsappButtonClass =
    'group relative pointer-events-auto inline-flex items-center justify-center w-[54px] h-[54px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#25D366] hover:bg-[#16865B] text-white ring-2 ring-white shadow-[0_12px_30px_rgba(22,134,91,0.38)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16865B] focus-visible:ring-offset-2';

  return (
    <div
      ref={dockRef}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none"
      aria-label="Quick Contact and Page Controls"
    >
      {/* Clean Action Popover when Direct Phone / WhatsApp Numbers Are Still Pending Confirmation */}
      <AnimatePresence>
        {noticeChannel && (
          <motion.div
            key="quick-contact-popover"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: INDUSTRIAL_EASE }}
            role="dialog"
            aria-label="Direct Contact Channel Information"
            className="pointer-events-auto w-[290px] sm:w-[320px] rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_20px_48px_rgba(5,36,89,0.22)] overflow-hidden mb-1"
          >
            <div className="bg-[#052459] px-4 py-3 text-white flex items-center justify-between gap-2 border-b-[3px] border-[#20B34B]">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6EE7B7]">
                {noticeChannel === 'whatsapp'
                  ? 'WhatsApp Desk'
                  : 'Direct Call Desk'}
              </span>
              <button
                type="button"
                onClick={() => setNoticeChannel(null)}
                aria-label="Close contact notice"
                className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 text-left">
              <p className="text-xs sm:text-sm font-bold text-[#123B68]">
                {noticeChannel === 'whatsapp'
                  ? QUICK_CONTACT_CHANNELS.whatsappDisplay
                  : QUICK_CONTACT_CHANNELS.phoneDisplay}
              </p>
              <p className="text-xs text-[#3D4E65] leading-relaxed font-medium">
                Direct dial numbers are being finalized. Share your requirement
                via the Enquiry Desk or visit our Contact page.
              </p>

              <div className="pt-1 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setNoticeChannel(null);
                    onOpenContact?.();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  <span>Open Enquiry Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  to="/contact"
                  onClick={() => setNoticeChannel(null)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#DCE5F0] bg-[#F8FAFD] hover:bg-[#EDF4FC] text-[#123B68] text-xs font-bold uppercase tracking-wide transition-colors"
                >
                  <span>Go to Contact Page</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stacked Action Buttons */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            key="back-to-top-btn"
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            onClick={onScrollTop}
            aria-label="Back to top"
            title="Back to top"
            className="pointer-events-auto inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#052459] hover:bg-[#0D7A8A] text-white shadow-lg ring-2 ring-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C]"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Call Action */}
      {hasPhone ? (
        <a
          href={QUICK_CONTACT_CHANNELS.phoneHref}
          aria-label="Call REXON"
          title="Call REXON"
          className={callButtonClass}
        >
          <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-[66px] whitespace-nowrap px-3 py-1.5 rounded-full bg-[#052459] text-white text-xs font-bold uppercase tracking-wider shadow-md">
            Call Us
          </span>
          <Phone className="w-5 h-5" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            setNoticeChannel((prev) => (prev === 'call' ? null : 'call'))
          }
          aria-label="Call REXON"
          title="Call REXON"
          aria-expanded={noticeChannel === 'call'}
          className={callButtonClass}
        >
          <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-[66px] whitespace-nowrap px-3 py-1.5 rounded-full bg-[#052459] text-white text-xs font-bold uppercase tracking-wider shadow-md">
            Call Us
          </span>
          <Phone className="w-5 h-5" />
        </button>
      )}

      {/* WhatsApp Action */}
      {hasWhatsapp ? (
        <a
          href={QUICK_CONTACT_CHANNELS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className={whatsappButtonClass}
        >
          <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-[68px] whitespace-nowrap px-3 py-1.5 rounded-full bg-[#16865B] text-white text-xs font-bold uppercase tracking-wider shadow-md">
            WhatsApp
          </span>
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() =>
            setNoticeChannel((prev) =>
              prev === 'whatsapp' ? null : 'whatsapp'
            )
          }
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          aria-expanded={noticeChannel === 'whatsapp'}
          className={whatsappButtonClass}
        >
          <span className="hidden lg:block pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-[68px] whitespace-nowrap px-3 py-1.5 rounded-full bg-[#16865B] text-white text-xs font-bold uppercase tracking-wider shadow-md">
            WhatsApp
          </span>
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>
      )}
    </div>
  );
}
