import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Paperclip, Send } from 'lucide-react';
import { PRODUCTS_SECTION } from '../data/siteContent';
import { submitRFQ } from '../services/enquiryService';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const RFQ_CATEGORY_OPTIONS = [
  ...PRODUCTS_SECTION.items.map((item) => item.title),
  'Other ISO Tank Spares / Custom Item',
];

const createInitialState = (
  initialCategory = '',
  initialProductName = ''
) => ({
  contactName: '',
  companyName: '',
  email: '',
  phoneOrWhatsapp: '',
  productCategory: initialCategory || RFQ_CATEGORY_OPTIONS[0],
  productName: initialProductName || '',
  partNumberOrModel: '',
  specification: '',
  quantityAndUnit: '',
  deliveryLocation: '',
  equipmentDetails: '',
  attachmentName: '',
  additionalNotes: '',
});

export function validateRfqForm(data) {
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
}

export default function RfqForm({
  initialCategory = '',
  initialProductName = '',
  idPrefix = 'rfq',
  sourceLabel = 'website',
  resetKey = 0,
  onCancel,
  submitLabel = 'Submit Enquiry',
}) {
  const [form, setForm] = useState(() =>
    createInitialState(initialCategory, initialProductName)
  );
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setResult(null);
    setErrors({});
    setSubmitError('');
    setForm((prev) => ({
      ...prev,
      productCategory: initialCategory || RFQ_CATEGORY_OPTIONS[0],
      productName: initialProductName || '',
    }));
  }, [initialCategory, initialProductName, resetKey]);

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
    const errs = validateRfqForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmitError('Please complete all required RFQ fields below.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitRFQ({ ...form, sourcePage: sourceLabel });
      setResult(response);
      if (response.mailtoUrl && typeof window !== 'undefined') {
        window.location.href = response.mailtoUrl;
      }
    } catch {
      setSubmitError('Unable to prepare email enquiry right now. Please try again.');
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

  if (result) {
    return (
      <div
        role="status"
        className="mt-6 rounded-2xl border border-[#0D7A8A]/35 bg-[#F5F7FA] p-6"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#20B34B] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-base font-bold text-[#073B8C]">
              Enquiry Prepared for {result.recipientEmail}
            </h4>
            <p className="mt-1.5 text-sm text-[#4A5B70] leading-relaxed">
              {result.message}
            </p>
            <div className="mt-4 bg-white rounded-xl border border-[#DCE4EF] p-4 text-xs text-[#4A5B70] space-y-1">
              <div>
                <strong className="text-[#073B8C]">To:</strong>{' '}
                {result.recipientEmail}
              </div>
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
              <a
                href={result.mailtoUrl}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm font-bold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Open Email App ({result.recipientEmail})</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setForm(
                    createInitialState(initialCategory, initialProductName)
                  );
                  setResult(null);
                }}
                className="px-5 py-2.5 rounded-full bg-[#073B8C] hover:bg-[#0D7A8A] text-white text-sm font-bold cursor-pointer"
              >
                Submit Another Enquiry
              </button>
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-5 py-2.5 rounded-full border border-[#DCE4EF] text-[#142238] text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
            htmlFor={`${idPrefix}-contactName`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Contact Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${idPrefix}-contactName`}
            name="contactName"
            value={form.contactName}
            onChange={handleChange}
            placeholder="Your full name"
            className={fieldCls(Boolean(errors.contactName))}
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-red-600">{errors.contactName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-companyName`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Company Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${idPrefix}-companyName`}
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Depot, operator, or company name"
            className={fieldCls(Boolean(errors.companyName))}
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="procurement@company.com"
            className={fieldCls(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Phone / WhatsApp
          </label>
          <input
            id={`${idPrefix}-phone`}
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
            htmlFor={`${idPrefix}-category`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Product Category
          </label>
          <select
            id={`${idPrefix}-category`}
            name="productCategory"
            value={form.productCategory}
            onChange={handleChange}
            className={fieldCls(false)}
          >
            {RFQ_CATEGORY_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-quantity`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Quantity &amp; Unit <span className="text-red-600">*</span>
          </label>
          <input
            id={`${idPrefix}-quantity`}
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
            htmlFor={`${idPrefix}-productName`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Product Name / Item
          </label>
          <input
            id={`${idPrefix}-productName`}
            name="productName"
            value={form.productName}
            onChange={handleChange}
            placeholder="e.g., Manlid PTFE gasket, 3-inch butterfly valve"
            className={fieldCls(false)}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-partNumber`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Part Number / Make / Model
          </label>
          <input
            id={`${idPrefix}-partNumber`}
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
            htmlFor={`${idPrefix}-spec`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Material / Size / Dimensions
          </label>
          <input
            id={`${idPrefix}-spec`}
            name="specification"
            value={form.specification}
            onChange={handleChange}
            placeholder="Material grade, DN/inch size, rating"
            className={fieldCls(false)}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-location`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Delivery Location
          </label>
          <input
            id={`${idPrefix}-location`}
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
            htmlFor={`${idPrefix}-equipment`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Tank / Equipment Details
          </label>
          <input
            id={`${idPrefix}-equipment`}
            name="equipmentDetails"
            value={form.equipmentDetails}
            onChange={handleChange}
            placeholder="Tank type (e.g., T11), serial/drawing ref"
            className={fieldCls(false)}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-file`}
            className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
          >
            Attachment (Drawing / Image / PDF)
          </label>
          <label
            htmlFor={`${idPrefix}-file`}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-[#CBD5E1] text-sm text-[#4A5B70] hover:border-[#0D7A8A] cursor-pointer bg-[#F5F7FA]"
          >
            <Paperclip className="w-4 h-4 text-[#0D7A8A] shrink-0" />
            <span className="truncate">
              {form.attachmentName || 'Attach spec sheet or photo'}
            </span>
            <input
              id={`${idPrefix}-file`}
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
          htmlFor={`${idPrefix}-notes`}
          className="block text-xs font-bold uppercase tracking-wide text-[#073B8C] mb-1.5"
        >
          Additional Notes (Cargo / Compatibility)
        </label>
        <textarea
          id={`${idPrefix}-notes`}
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
          <span>{submitting ? 'Preparing Email...' : submitLabel}</span>
          <Send className="w-4 h-4" />
        </button>

        <span className="text-xs text-[#64748B]">
          Opens your email app addressed directly to Sales@rexonglobal.in
        </span>
      </div>
    </form>
  );
}
