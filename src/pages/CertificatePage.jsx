import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileCheck2,
  X,
} from 'lucide-react';
import ChevronHeroBanner from '../components/ChevronHeroBanner';
import GstPdfPreview from '../components/GstPdfPreview';
import { CERTIFICATES_PAGE_DATA } from '../data/certificatesData';
import heroIsoTerminalBg from '../assets/images/hero-iso-terminal.webp';
import heroCertificateAssuranceImg from '../assets/images/hero-certificate-assurance.webp';

export default function CertificatePage({ onRequestQuote }) {
  const { gstCertificate } = CERTIFICATES_PAGE_DATA;
  const [lightboxPage, setLightboxPage] = useState(null);

  useEffect(() => {
    if (!lightboxPage) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxPage(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPage]);

  return (
    <div className="bg-white text-[#142238]">
      {/* A. CERTIFICATE PAGE HERO HEADER — Exact Reference Chevron Banner Design */}
      <ChevronHeroBanner
        breadcrumbLabel={CERTIFICATES_PAGE_DATA.breadcrumbLabel}
        headingAccent={CERTIFICATES_PAGE_DATA.headingAccent}
        headingMain={CERTIFICATES_PAGE_DATA.headingMain}
        description={CERTIFICATES_PAGE_DATA.intro}
        ctaLabel="View Certificates"
        ctaHref="#certificate-showcase"
        onCtaClick={(e) => {
          e.preventDefault();
          document
            .getElementById('certificate-showcase')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        bgImage={heroIsoTerminalBg}
        heroImage={heroCertificateAssuranceImg}
        heroImageAlt="Official corporate compliance presentation folder with blank assurance sheet on an executive desk"
        heroImageWidth={1152}
        heroImageHeight={864}
        heroImagePosition="object-center"
      />

      {/* B, C, D. GST REGISTRATION CERTIFICATE SHOWCASE (FIRST PAGE PREVIEW ONLY) */}
      <section
        id="certificate-showcase"
        className="pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 bg-[#F8FAFD]"
      >
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary Column: First Page of Uploaded GST Certificate Card (always visible on mount) */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_18px_46px_rgba(18,59,104,0.08)] overflow-hidden">
                {/* Navy & Green Brand Top Strip */}
                <div className="h-1.5 w-full flex" aria-hidden="true">
                  <div className="w-1/3 bg-[#16865B]" />
                  <div className="w-2/3 bg-[#123B68]" />
                </div>

                {/* Certificate Showcase Header & Action Buttons */}
                <div className="p-6 sm:p-8 border-b border-[#DCE5F0] bg-white">
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                        <FileCheck2 className="w-4 h-4" />
                        <span>{gstCertificate.formTitle}</span>
                      </div>
                      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight uppercase">
                        {gstCertificate.sectionHeading}
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-[#3D4E65] leading-relaxed font-medium max-w-2xl">
                        {gstCertificate.shortDescription}
                      </p>
                    </div>

                    {/* View Certificate & Download Certificate Actions */}
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={gstCertificate.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#123B68] hover:bg-[#0D2E54] text-white text-sm sm:text-[15px] font-bold uppercase tracking-[0.04em] transition-colors shadow-xs min-h-[48px]"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>View Certificate</span>
                      </a>

                      <a
                        href={gstCertificate.pdfUrl}
                        download={gstCertificate.downloadFilename}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm sm:text-[15px] font-bold uppercase tracking-[0.04em] transition-colors shadow-xs min-h-[48px]"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Certificate</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* First Page Only — Uncropped Original Document Preview */}
                <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F8FC]">
                  <GstPdfPreview
                    pdfUrl={gstCertificate.pdfUrl}
                    previewLabel={gstCertificate.previewLabel}
                    onSelectPageFullView={setLightboxPage}
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Verified Details Visible on Page 1 (always visible on mount) */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_14px_38px_rgba(18,59,104,0.07)] overflow-hidden">
                <div className="bg-[#052459] px-6 py-5 text-white border-b-4 border-[#16865B]">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#6EE7B7]">
                    DOCUMENT SUMMARY
                  </span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-bold uppercase">
                    Registration Details
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#D4E2F4] font-medium">
                    Exact particulars displayed on Form GST REG-06
                  </p>
                </div>

                <div className="p-6 divide-y divide-[#E7EEF6]">
                  {gstCertificate.visibleDetails.map((field) => (
                    <div key={field.label} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="text-xs font-bold uppercase tracking-[0.08em] text-[#16865B]">
                        {field.label}
                      </dt>
                      <dd
                        className={`mt-1 text-sm sm:text-[15px] font-bold text-[#123B68] leading-snug ${
                          field.mono ? 'font-mono tracking-wide' : ''
                        }`}
                      >
                        {field.value}
                      </dd>
                    </div>
                  ))}
                </div>

                <div className="px-6 py-5 bg-[#F4F8FC] border-t border-[#DCE5F0] space-y-4">
                  <p className="text-xs text-[#54657C] leading-relaxed font-medium">
                    {gstCertificate.footnote}
                  </p>

                  <div className="pt-1 flex flex-col gap-2.5">
                    <a
                      href={gstCertificate.pdfUrl}
                      download={gstCertificate.downloadFilename}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm font-bold uppercase tracking-wide transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download PDF</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onRequestQuote?.()}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border-2 border-[#123B68] bg-white hover:bg-[#EDF4FC] text-[#123B68] text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Request Documentation / RFQ</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Size First-Page Inspector Lightbox */}
      <AnimatePresence>
        {lightboxPage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxPage(null)}
            className="fixed inset-0 z-[80] bg-[#041634]/85 backdrop-blur-xs flex flex-col p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size GST Certificate preview"
          >
            {/* Top Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 bg-[#052459] text-white px-4 sm:px-6 py-3 rounded-t-2xl border-b border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm sm:text-base font-bold truncate">
                {lightboxPage.label}
              </span>

              <div className="flex items-center gap-2.5">
                <a
                  href={gstCertificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#052459] text-xs font-bold uppercase tracking-wide hover:bg-[#EAF6EF] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Original PDF</span>
                </a>
                <a
                  href={gstCertificate.pdfUrl}
                  download={gstCertificate.downloadFilename}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#16865B] text-white text-xs font-bold uppercase tracking-wide hover:bg-[#126947] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxPage(null)}
                  aria-label="Close full-size certificate view"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Full-Width First Page Canvas */}
            <div
              className="flex-1 overflow-auto bg-[#0C2147] rounded-b-2xl p-4 sm:p-8 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden">
                <img
                  src={lightboxPage.dataUrl}
                  alt={lightboxPage.label}
                  className="w-full h-auto block select-none"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
