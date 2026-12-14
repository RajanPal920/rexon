import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { INDUSTRIAL_EASE } from './Reveal';
import RfqForm from './RfqForm';

export default function QuoteModal({
  isOpen,
  initialCategory,
  initialProductName,
  mode,
  onClose,
}) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#142238]/65 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rfq-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DCE4EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#073B8C] via-[#0D7A8A] to-[#20B34B]" />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-[0.15em] uppercase text-[#0D7A8A]">
                    {mode === 'contact'
                      ? 'REXON ENQUIRY DESK'
                      : 'REQUEST FOR QUOTE (RFQ)'}
                  </span>
                  <h3
                    id="rfq-modal-title"
                    className="mt-1 text-2xl font-extrabold text-[#073B8C]"
                  >
                    {mode === 'contact'
                      ? 'Contact Rexon Sourcing Team'
                      : 'Submit ISO Tank Spare Parts / Chemical RFQ'}
                  </h3>
                  <p className="mt-1 text-sm text-[#4A5B70]">
                    Share product category, part number or model, material/size,
                    and quantity to assist sourcing review.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F7FA] hover:bg-[#E2E8F0] text-[#142238] shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <RfqForm
                initialCategory={initialCategory}
                initialProductName={initialProductName}
                idPrefix="modal-rfq"
                sourceLabel={mode === 'contact' ? 'contact-modal' : 'quote-modal'}
                resetKey={isOpen ? 1 : 0}
                onCancel={onClose}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
