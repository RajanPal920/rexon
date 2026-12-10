import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Paperclip, Send, X } from 'lucide-react';
import { PRODUCTS_SECTION } from '../data/siteContent';
import { submitRFQ } from '../services/enquiryService';
import { INDUSTRIAL_EASE } from './Reveal';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CATEGORY_OPTIONS = [
  ...PRODUCTS_SECTION.items.map((item) => item.title),
  'Other ISO Tank Spares / Custom Item',
];

const INITIAL_RFQ = {
  contactName: '',
  companyName: '',
  email: '',
  phoneOrWhatsapp: '',
  productCategory: CATEGORY_OPTIONS[0],
  productName: '',
  partNumberOrModel: '',
  specification: '',
  quantityAndUnit: '',
  deliveryLocation: '',
  equipmentDetails: '',
  attachmentName: '',
  additionalNotes: '',
};

export default function QuoteModal({ isOpen, initialCategory, mode, onClose }) {
  const [form, setForm] = useState(INITIAL_RFQ);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setResult(null);
    setErrors({});
    setSubmitError('');
    setForm((prev) => ({
      ...prev,
      productCategory: initialCategory || CATEGORY_OPTIONS[0],
    }));
  }, [isOpen, initialCategory]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const validate = (data) => {
    const errs = {};
    if (!data.contactName.trim()) errs.contactName = 'Contact name is required.';
    if (!data.companyName.trim()) errs.companyName = 'Company name is required.';
    const hasEmail = Boolean(data.email.trim());
    const hasPhone = Boolean(data.phoneOrWhatsapp.trim());
    if (!hasEmail && !hasPhone) {
      errs.email = 'Provide an email or phone / WhatsApp number.';
      errs.phoneOrWhatsapp = 'Provide an email or phone / WhatsApp number.';
    } else if (hasEmail && !EMAIL_RE.test(data.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!data.quantityAndUnit.trim()) {
      errs.quantityAndUnit = 'Quantity and unit are required (e.g., 10 pcs).';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setForm((prev) => ({
      ...prev,
      attachmentName: file ? file.name : '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmitError('Please complete all required RFQ fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitRFQ(form);
      setResult(response);
    } catch {
      setSubmitError('Unable to validate RFQ right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldCls = (hasErr) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#142238] bg-white placeholder:text-[#7E8CA0] focus:outline-none focus:ring-2 ${
      hasErr
        ? 'border-red-600 focus:ring-red-600/20'
        : 'border-[#CBD5E1] focus:border-[#0D7A8A] focus:ring-[#0D7A8A]/20'
    }`;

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

              {result ? (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#0D7A8A]/35 bg-[#F5F7FA] p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-[#20B34B] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-base font-bold text-[#073B8C]">
                        RFQ Validated (Integration-Ready Preview)
                      </h4>
                      <p className="mt-1.5 text-sm text-[#4A5B70] leading-relaxed">
                        {result.message}
                      </p>
                      <div className="mt-4 bg-white rounded-xl border border-[#DCE4EF] p-4 text-xs text-[#4A5B70] space-y-1">
                        <div>
                          <strong className="text-[#073B8C]">Contact:</strong>{' '}
                          {result.payload.contactName} ({result.payload.companyName})
                        </div>
                        <div>
                          <strong className="text-[#073B8C]">Category:</strong>{' '}
                          {result.payload.productCategory}
                        </div>
                        <div>
                          <strong className="text-[#073B8C]">Quantity:</strong>{' '}
                          {result.payload.quantityAndUnit}
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setForm(INITIAL_RFQ);
                            setResult(null);
                          }}
                          className="px-5 py-2.5 rounded-full bg-[#073B8C] hover:bg-[#0D7A8A] text-white text-sm font-bold cursor-pointer"
                        >
                          Submit Another Enquiry
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-5 py-2.5 rounded-full border border-[#DCE4EF] text-[#142238] text-sm font-semibold cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-contactName"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Contact Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="rfq-contactName"
                        name="contactName"
                        value={form.contactName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={fieldCls(Boolean(errors.contactName))}
                      />
                      {errors.contactName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.contactName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-companyName"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Company Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="rfq-companyName"
                        name="companyName"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Depot, operator, or company name"
                        className={fieldCls(Boolean(errors.companyName))}
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-email"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="rfq-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="procurement@company.com"
                        className={fieldCls(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-phone"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="rfq-phone"
                        name="phoneOrWhatsapp"
                        type="tel"
                        value={form.phoneOrWhatsapp}
                        onChange={handleChange}
                        placeholder="Include country code"
                        className={fieldCls(Boolean(errors.phoneOrWhatsapp))}
                      />
                      {errors.phoneOrWhatsapp && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.phoneOrWhatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-category"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Product Category
                      </label>
                      <select
                        id="rfq-category"
                        name="productCategory"
                        value={form.productCategory}
                        onChange={handleChange}
                        className={fieldCls(false)}
                      >
                        {CATEGORY_OPTIONS.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-quantity"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Quantity &amp; Unit <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="rfq-quantity"
                        name="quantityAndUnit"
                        value={form.quantityAndUnit}
                        onChange={handleChange}
                        placeholder="e.g., 25 pcs / 200 liters"
                        className={fieldCls(Boolean(errors.quantityAndUnit))}
                      />
                      {errors.quantityAndUnit && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.quantityAndUnit}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-productName"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Product Name / Item
                      </label>
                      <input
                        id="rfq-productName"
                        name="productName"
                        value={form.productName}
                        onChange={handleChange}
                        placeholder="e.g., Manlid PTFE gasket, 3-inch butterfly valve"
                        className={fieldCls(false)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-partNumber"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Part Number / Make / Model
                      </label>
                      <input
                        id="rfq-partNumber"
                        name="partNumberOrModel"
                        value={form.partNumberOrModel}
                        onChange={handleChange}
                        placeholder="Optional OEM reference or valve model"
                        className={fieldCls(false)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-spec"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Material / Size / Dimensions
                      </label>
                      <input
                        id="rfq-spec"
                        name="specification"
                        value={form.specification}
                        onChange={handleChange}
                        placeholder="Material grade, DN/inch size, rating"
                        className={fieldCls(false)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-location"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Delivery Location
                      </label>
                      <input
                        id="rfq-location"
                        name="deliveryLocation"
                        value={form.deliveryLocation}
                        onChange={handleChange}
                        placeholder="City / Port / Country"
                        className={fieldCls(false)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="rfq-equipment"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Tank / Equipment Details
                      </label>
                      <input
                        id="rfq-equipment"
                        name="equipmentDetails"
                        value={form.equipmentDetails}
                        onChange={handleChange}
                        placeholder="Tank type (e.g., T11), serial/drawing ref"
                        className={fieldCls(false)}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-file"
                        className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                      >
                        Attachment (Drawing / Image / PDF)
                      </label>
                      <label
                        htmlFor="rfq-file"
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-[#CBD5E1] text-sm text-[#4A5B70] hover:border-[#0D7A8A] cursor-pointer bg-[#F5F7FA]"
                      >
                        <Paperclip className="w-4 h-4 text-[#0D7A8A] shrink-0" />
                        <span className="truncate">
                          {form.attachmentName || 'Attach spec sheet or photo'}
                        </span>
                        <input
                          id="rfq-file"
                          type="file"
                          accept=".pdf,.png,.jpg,.jpeg,.dwg,.dxf"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-notes"
                      className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
                    >
                      Additional Notes (Cargo / Compatibility)
                    </label>
                    <textarea
                      id="rfq-notes"
                      name="additionalNotes"
                      rows={3}
                      value={form.additionalNotes}
                      onChange={handleChange}
                      placeholder="Cargo compatibility, operating temperatures, or inspection requirements..."
                      className={`${fieldCls(false)} resize-y`}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D7A8A] hover:bg-[#096573] disabled:opacity-65 text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      <span>{submitting ? 'Validating RFQ...' : 'Submit Enquiry'}</span>
                      <Send className="w-4 h-4" />
                    </button>

                    <span className="text-xs text-[#64748B]">
                      Integration-ready RFQ (connect live email routing before launch)
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
