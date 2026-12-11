import { useEffect, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ExternalLink, FileWarning, Maximize2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Renders all pages of a local PDF file at high resolution with exact original
 * aspect ratios and zero cropping, distortion, or overlays.
 */
export default function GstPdfPreview({
  pdfUrl,
  pageLabels = [],
  onSelectPageFullView,
}) {
  const [renderedPages, setRenderedPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let pdfDocument = null;

    async function renderPdfPages() {
      setLoading(true);
      setError(false);

      try {
        const loadingTask = pdfjsLib.getDocument({
          url: pdfUrl,
          standardFontDataUrl: '/pdf-standard-fonts/',
        });
        pdfDocument = await loadingTask.promise;

        if (cancelled) return;

        const pages = [];
        const renderScale =
          typeof window !== 'undefined'
            ? Math.min(Math.max(window.devicePixelRatio || 2, 2), 2.5)
            : 2;

        for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber += 1) {
          if (cancelled) break;

          const page = await pdfDocument.getPage(pageNumber);
          const viewport = page.getViewport({ scale: renderScale });

          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d', { alpha: false });
          if (!context) {
            throw new Error('Unable to initialize canvas rendering context.');
          }

          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);

          context.fillStyle = '#FFFFFF';
          context.fillRect(0, 0, canvas.width, canvas.height);

          await page.render({
            canvasContext: context,
            viewport,
          }).promise;

          const dataUrl = canvas.toDataURL('image/png');
          page.cleanup();

          const matchedMeta = pageLabels.find(
            (item) => item.pageNumber === pageNumber
          );

          pages.push({
            pageNumber,
            label:
              matchedMeta?.label ||
              `Page ${pageNumber} of ${pdfDocument.numPages}`,
            dataUrl,
            width: canvas.width,
            height: canvas.height,
          });
        }

        if (!cancelled) {
          setRenderedPages(pages);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    renderPdfPages();

    return () => {
      cancelled = true;
      if (pdfDocument) {
        pdfDocument.destroy().catch(() => {});
      }
    };
  }, [pdfUrl, pageLabels]);

  if (loading) {
    return (
      <div className="space-y-6" aria-busy="true" aria-label="Loading GST certificate pages">
        {[1, 2, 3].map((slot) => (
          <div
            key={slot}
            className="rounded-xl border border-[#DCE5F0] bg-white p-4 shadow-xs"
          >
            <div className="h-4 w-56 rounded bg-[#E6EEF7] animate-pulse mb-4" />
            <div className="aspect-[1/1.414] w-full rounded-lg bg-[#F0F5FB] animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  if (error || renderedPages.length === 0) {
    return (
      <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F4F8FC] text-[#123B68]">
          <FileWarning className="w-6 h-6" />
        </div>
        <p className="text-sm sm:text-base font-medium text-[#3D4E65]">
          Inline canvas preview could not be initialized in this browser. View the
          original PDF directly below or open it in a new tab.
        </p>
        <object
          data={pdfUrl}
          type="application/pdf"
          className="w-full h-[540px] rounded-lg border border-[#DCE5F0]"
          aria-label="GST Registration Certificate PDF"
        >
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123B68] text-white text-sm font-bold"
          >
            <span>Open Certificate PDF</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </object>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {renderedPages.map((page) => (
        <div
          key={page.pageNumber}
          className="group rounded-xl border border-[#D4E0EE] bg-white shadow-[0_6px_24px_rgba(18,59,104,0.06)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(18,59,104,0.12)]"
        >
          {/* Page Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#F4F8FC] border-b border-[#DCE5F0]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#123B68] text-white text-xs font-bold tabular-nums">
                {String(page.pageNumber).padStart(2, '0')} /{' '}
                {String(renderedPages.length).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#123B68]">
                {page.label}
              </span>
            </div>

            {onSelectPageFullView && (
              <button
                type="button"
                onClick={() => onSelectPageFullView(page, renderedPages)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16865B] hover:text-[#123B68] transition-colors cursor-pointer"
                aria-label={`Inspect ${page.label} at full size`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Full View</span>
              </button>
            )}
          </div>

          {/* Original Page Canvas Render — Preserves Exact Proportions & Zero Cropping */}
          <button
            type="button"
            onClick={() => onSelectPageFullView?.(page, renderedPages)}
            className="block w-full bg-white text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B68]"
            aria-label={`Open full-size view for ${page.label}`}
          >
            <img
              src={page.dataUrl}
              alt={page.label}
              width={page.width}
              height={page.height}
              className="w-full h-auto block select-none"
            />
          </button>
        </div>
      ))}
    </div>
  );
}
