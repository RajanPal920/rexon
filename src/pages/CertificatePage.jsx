import { useEffect, useState } from 'react';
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
  const { certificates } = CERTIFICATES_PAGE_DATA;
  const [activeId, setActiveId] = useState(certificates[0].id);
  const [lightboxPage, setLightboxPage] = useState(null);

  const activeCert =
    certificates.find((cert) => cert.id === activeId) || certificates[0];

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

  const handleSelectCertificate = (id) => {
    setActiveId(id);
    document
      .getElementById('certificate-showcase')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-[#142238]">
      {/* A. CERTIFICATE PAGE HERO HEADER */}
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
        heroImageAlt="Official corporate compliance presentation folder with GST Registration Certificate on an executive desk"
        heroImageWidth={1152}
        heroImageHeight={864}
        heroImagePosition="object-center"
      />

      {/* B. OFFICIAL CERTIFICATES SHOWCASE (INTERACTIVE TABS + PAGE 1 PREVIEW + DETAILS) */}
      <section
        id="certificate-showcase"
        className="pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 bg-[#F8FAFD]"
      >
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Certificate Switcher Tabs */}
          <div
            className="flex flex-wrap items-center gap-2.5 bg-white p-2.5 rounded-2xl border border-[#DCE5F0] shadow-xs"
            role="tablist"
            aria-label="Select official company certificate"
          >
            {certificates.map((cert) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(cert.id)}
                  className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#123B68] text-white shadow-sm'
                      : 'bg-[#F4F8FC] text-[#123B68] hover:bg-[#EAF6EF] hover:text-[#16865B]'
                  }`}
                >
                  {cert.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary Column: Selected Certificate Card */}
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
                        <span>{activeCert.formTitle}</span>
                      </div>
                      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#123B68] tracking-tight uppercase">
                        {activeCert.sectionHeading}
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-[#3D4E65] leading-relaxed font-medium max-w-2xl">
                        {activeCert.shortDescription}
                      </p>
                    </div>

                    {/* View Certificate & Download Certificate Actions */}
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <a
                        href={activeCert.imageUrl || activeCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#123B68] hover:bg-[#0D2E54] text-white text-sm sm:text-[15px] font-bold uppercase tracking-[0.04em] transition-colors shadow-xs min-h-[48px]"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>View Certificate</span>
                      </a>

                      <a
                        href={activeCert.imageUrl || activeCert.pdfUrl}
                        download={activeCert.downloadFilename}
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
                  {activeCert.imageUrl ? (
                    <div
                      onClick={() => setLightboxPage({ imageDataUrl: activeCert.imageUrl })}
                      className="cursor-zoom-in rounded-xl overflow-hidden border border-[#DCE5F0] bg-white shadow-sm"
                    >
                      <img
                        src={activeCert.imageUrl}
                        alt={activeCert.sectionHeading}
                        className="w-full h-auto max-h-[720px] object-contain mx-auto"
                      />
                    </div>
                  ) : (
                    <GstPdfPreview
                      key={activeCert.id}
                      pdfUrl={activeCert.pdfUrl}
                      previewLabel={activeCert.previewLabel}
                      onSelectPageFullView={setLightboxPage}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Verified Details Visible on Page 1 */}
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
                    Verified particulars from {activeCert.shortTag}
                  </p>
                </div>

                <div className="p-6 divide-y divide-[#E7EEF6]">
                  {activeCert.visibleDetails.map((field) => (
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
                    {activeCert.footnote}
                  </p>

                  <div className="pt-1 flex flex-col gap-2.5">
                    <a
                      href={activeCert.pdfUrl}
                      download={activeCert.downloadFilename}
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

          {/* All Available Certificates Quick-Access Grid */}
          <div className="pt-4">
            <div className="mb-6">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                COMPLETE COMPLIANCE ARCHIVE
              </span>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#123B68] uppercase">
                All Official Registrations &amp; Certificates
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {certificates.map((cert) => {
                const isSelected = cert.id === activeCert.id;
                return (
                  <article
                    key={cert.id}
                    className={`rounded-2xl bg-white border p-5 flex flex-col justify-between gap-4 shadow-xs transition-all ${
                      isSelected
                        ? 'border-[#16865B] ring-2 ring-[#16865B]/15'
                        : 'border-[#DCE5F0] hover:border-[#123B68]'
                    }`}
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#16865B]">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>{cert.shortTag}</span>
                      </span>
                      <h4 className="mt-2 text-base font-bold text-[#123B68] uppercase leading-snug">
                        {cert.sectionHeading}
                      </h4>
                      <p className="mt-2 text-xs text-[#4A5568] leading-relaxed line-clamp-3">
                        {cert.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EDF2F7]">
                      <button
                        type="button"
                        onClick={() => handleSelectCertificate(cert.id)}
                        className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded-full bg-[#123B68] hover:bg-[#16865B] text-white text-xs font-bold uppercase tracking-wide transition-colors cursor-pointer"
                      >
                        Preview
                      </button>
                      <a
                        href={cert.pdfUrl}
                        download={cert.downloadFilename}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full border border-[#DCE5F0] hover:border-[#123B68] text-[#123B68] text-xs font-bold uppercase tracking-wide transition-colors"
                        aria-label={`Download ${cert.tabLabel} PDF`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </article>
                );
              })}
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
            aria-label="Full-size Certificate preview"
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
                  href={activeCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#052459] text-xs font-bold uppercase tracking-wide hover:bg-[#EAF6EF] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Original PDF</span>
                </a>
                <a
                  href={activeCert.pdfUrl}
                  download={activeCert.downloadFilename}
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
