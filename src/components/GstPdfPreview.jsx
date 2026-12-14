import { useEffect, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ExternalLink, FileWarning, Maximize2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Renders strictly Page 1 of the original GST certificate PDF at high resolution
 * while preserving exact aspect ratio and readability (zero cropping/distortion).
 */
export default function GstPdfPreview({
  pdfUrl,
  previewLabel = 'Form GST REG-06 — Registration Certificate (Page 1)',
  onSelectPageFullView,
}) {
  const [renderedPage, setRenderedPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let pdfDocument = null;

    async function renderFirstPage() {
      setLoading(true);
      setError(false);

      try {
        const loadingTask = pdfjsLib.getDocument({
          url: pdfUrl,
          standardFontDataUrl: '/pdf-standard-fonts/',
        });
        pdfDocument = await loadingTask.promise;

        if (cancelled) return;

        const renderScale =
          typeof window !== 'undefined'
            ? Math.min(Math.max(window.devicePixelRatio || 2, 2), 2.5)
            : 2;

        // Render strictly the FIRST page of the GST Registration Certificate
        const page = await pdfDocument.getPage(1);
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

        if (!cancelled) {
          setRenderedPage({
            pageNumber: 1,
            label: previewLabel,
            dataUrl,
            width: canvas.width,
            height: canvas.height,
          });
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    renderFirstPage();

    return () => {
      cancelled = true;
      if (pdfDocument) {
        pdfDocument.destroy().catch(() => {});
      }
    };
  }, [pdfUrl, previewLabel]);

  if (loading) {
    return (
      <div aria-busy="true" aria-label="Loading GST certificate first page">
        <div className="rounded-xl border border-[#DCE5F0] bg-white p-4 shadow-xs">
          <div className="h-4 w-56 rounded bg-[#E6EEF7] animate-pulse mb-4" />
          <div className="aspect-[1/1.414] w-full rounded-lg bg-[#F0F5FB] animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !renderedPage) {
    return (
      <div className="rounded-xl border border-[#DCE5F0] bg-white p-6 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F4F8FC] text-[#123B68]">
          <FileWarning className="w-6 h-6" />
        </div>
        <p className="text-sm sm:text-base font-medium text-[#3D4E65]">
          Inline canvas preview could not be initialized in this browser. Open
          or download the original GST Registration Certificate below.
        </p>
        <a
          href={`${pdfUrl}#page=1`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#123B68] text-white text-sm font-bold"
        >
          <span>Open Certificate PDF</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="group rounded-xl border border-[#D4E0EE] bg-white shadow-[0_6px_24px_rgba(18,59,104,0.06)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(18,59,104,0.12)]">
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#F4F8FC] border-b border-[#DCE5F0]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#123B68] text-white text-xs font-bold">
            PAGE 01
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#123B68]">
            {renderedPage.label}
          </span>
        </div>

        {onSelectPageFullView && (
          <button
            type="button"
            onClick={() => onSelectPageFullView(renderedPage)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16865B] hover:text-[#123B68] transition-colors cursor-pointer"
            aria-label="Inspect GST Certificate at full size"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Full View</span>
          </button>
        )}
      </div>

      {/* First Page Canvas Render — Preserves Exact Proportions & Zero Cropping */}
      <button
        type="button"
        onClick={() => onSelectPageFullView?.(renderedPage)}
        className="block w-full bg-white text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123B68]"
        aria-label="Open full-size view for GST Registration Certificate"
      >
        <img
          src={renderedPage.dataUrl}
          alt={renderedPage.label}
          width={renderedPage.width}
          height={renderedPage.height}
          className="w-full h-auto block select-none"
        />
      </button>
    </div>
  );
}
