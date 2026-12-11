import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileCheck2,
  Home,
  ShieldCheck,
  X,
} from 'lucide-react';
import GstPdfPreview from '../components/GstPdfPreview';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import { CERTIFICATES_PAGE_DATA } from '../data/certificatesData';

export default function CertificatePage({ onRequestQuote }) {
  const { gstCertificate } = CERTIFICATES_PAGE_DATA;
  const [lightboxState, setLightboxState] = useState(null);

  useEffect(() => {
    if (!lightboxState) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxState(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const nextIdx = (prev.index + 1) % prev.pages.length;
          return { ...prev, index: nextIdx };
        });
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) => {
          if (!prev) return null;
          const prevIdx =
            (prev.index - 1 + prev.pages.length) % prev.pages.length;
          return { ...prev, index: prevIdx };
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxState]);

  const handleOpenPageLightbox = (page, allPages) => {
    const idx = allPages.findIndex((p) => p.pageNumber === page.pageNumber);
    setLightboxState({
      pages: allPages,
      index: idx >= 0 ? idx : 0,
    });
  };

  return (
    <div className="bg-white text-[#142238]">
      {/* A. CERTIFICATE PAGE HERO HEADER */}
      <section className="relative overflow-hidden bg-[#F4F8FC] border-b border-[#DCE5F0]">
        <div
          className="rexon-hero-blueprint absolute inset-0 pointer-events-none opacity-75"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Breadcrumb: Home / Certificates */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: INDUSTRIAL_EASE }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[#3D4E65] hover:text-[#123B68] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8A9BB0]" aria-hidden="true" />
            <span className="text-[#16865B]" aria-current="page">
              {CERTIFICATES_PAGE_DATA.breadcrumbLabel}
            </span>
          </motion.nav>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.05, ease: INDUSTRIAL_EASE }}
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]"
              >
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{CERTIFICATES_PAGE_DATA.eyebrow}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: INDUSTRIAL_EASE }}
                className="mt-4 text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase"
              >
                <span className="text-[#16865B]">
                  {CERTIFICATES_PAGE_DATA.headingAccent}{' '}
                </span>
                <span className="text-[#123B68]">
                  {CERTIFICATES_PAGE_DATA.headingMain}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: INDUSTRIAL_EASE }}
                className="mt-4 text-base sm:text-lg lg:text-xl text-[#3D4E65] leading-relaxed font-medium max-w-2xl"
              >
                {CERTIFICATES_PAGE_DATA.intro}
              </motion.p>
            </div>

            {/* Right Header Document Summary Pill Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: INDUSTRIAL_EASE }}
              className="lg:col-span-4"
            >
              <div className="rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_10px_28px_rgba(18,59,104,0.08)] p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#EAF6EF] text-[#16865B] shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#16865B]">
                      Official Statutory Record
                    </span>
                    <span className="block text-base sm:text-lg font-bold text-[#123B68] truncate">
                      Form GST REG-06
                    </span>
                  </div>
                </div>
                <div className="mt-4 pt-3.5 border-t border-[#E6EDF5] flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#3D4E65]">
                  <span>GSTIN</span>
                  <span className="font-mono font-bold text-[#123B68]">
                    27AAECO6612K1Z9
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B, C, D. GST REGISTRATION CERTIFICATE SHOWCASE */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFD]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Primary Column: Full Original 3-Page GST Certificate Card */}
            <SectionReveal className="lg:col-span-8">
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

                {/* Clean Full 3-Page Uncropped Original Document Preview */}
                <div className="p-4 sm:p-6 lg:p-8 bg-[#F4F8FC]">
                  <GstPdfPreview
                    pdfUrl={gstCertificate.pdfUrl}
                    pageLabels={gstCertificate.pageLabels}
                    onSelectPageFullView={handleOpenPageLightbox}
                  />
                </div>
              </div>
            </SectionReveal>

            {/* Right Column: Only Verified Details Visible on Uploaded GST Certificate */}
            <SectionReveal delay={0.08} className="lg:col-span-4 lg:sticky lg:top-28">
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
                  <p className="text-xs sm:text-[13px] font-semibold text-[#3D4E65] leading-relaxed">
                    {gstCertificate.directorsNote}
                  </p>
                  <p className="text-xs text-[#54657C] leading-relaxed">
                    {gstCertificate.footnote}
                  </p>

                  <div className="pt-2 flex flex-col gap-2.5">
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
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Full-Size Page Inspector Lightbox */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxState(null)}
            className="fixed inset-0 z-[80] bg-[#041634]/85 backdrop-blur-xs flex flex-col p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Full-size GST Certificate page preview"
          >
            {/* Top Toolbar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 bg-[#052459] text-white px-4 sm:px-6 py-3 rounded-t-2xl border-b border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm sm:text-base font-bold truncate">
                {lightboxState.pages[lightboxState.index].label}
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
                  onClick={() => setLightboxState(null)}
                  aria-label="Close full-size certificate view"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Full-Width Page Canvas */}
            <div
              className="flex-1 overflow-auto bg-[#0C2147] rounded-b-2xl p-4 sm:p-8 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden">
                <img
                  src={lightboxState.pages[lightboxState.index].dataUrl}
                  alt={lightboxState.pages[lightboxState.index].label}
                  className="w-full h-auto block select-none"
                />
              </div>

              {lightboxState.pages.length > 1 && (
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index:
                          (prev.index - 1 + prev.pages.length) %
                          prev.pages.length,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#052459] text-xs font-bold uppercase cursor-pointer hover:bg-[#EAF6EF]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Page</span>
                  </button>
                  <span className="text-xs sm:text-sm font-bold text-white tabular-nums">
                    Page {lightboxState.index + 1} of {lightboxState.pages.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) => ({
                        ...prev,
                        index: (prev.index + 1) % prev.pages.length,
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#052459] text-xs font-bold uppercase cursor-pointer hover:bg-[#EAF6EF]"
                  >
                    <span>Next Page</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
