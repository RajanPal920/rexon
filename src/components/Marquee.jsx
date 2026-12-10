import { MARQUEE_KEYWORDS } from '../data/siteContent';

function IndustrialSeparator({ index }) {
  if (index % 2 === 0) {
    return (
      <span
        className="inline-flex items-center shrink-0 px-1"
        aria-hidden="true"
      >
        <span className="w-[2px] h-5 bg-[#56C7D6]/85 rotate-[22deg] rounded-full" />
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0 px-1"
      aria-hidden="true"
    >
      <span className="w-2.5 h-[1px] bg-[#7AD9C5]/60" />
      <span className="w-2.5 h-2.5 rotate-45 border border-[#56C7D6] bg-[#20B34B]/90" />
      <span className="w-2.5 h-[1px] bg-[#7AD9C5]/60" />
    </span>
  );
}

function MarqueeStrip({ hidden = false }) {
  return (
    <div
      className="flex items-center shrink-0"
      aria-hidden={hidden || undefined}
    >
      {MARQUEE_KEYWORDS.map((item, idx) => (
        <div key={item} className="flex items-center shrink-0">
          <div className="flex items-center gap-3 px-6 sm:px-8 lg:px-10 whitespace-nowrap">
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-[#7AD9C5] tabular-nums">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className="text-sm sm:text-base lg:text-[18px] font-bold tracking-[0.2em] uppercase text-white">
              {item}
            </span>
          </div>
          <IndustrialSeparator index={idx} />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      aria-label="ISO Tank Spares and Chemical Capabilities"
      className="bg-[#064B3B] border-t-2 border-t-[#0D7A8A] border-b border-b-[#137A63] overflow-hidden"
    >
      {/* Subtle Inner Editorial Rail Accents */}
      <div className="py-1.5 border-y border-white/10">
        <div
          tabIndex={0}
          aria-label="Capabilities ticker — pauses on hover or keyboard focus"
          className="marquee-container py-4 sm:py-5 lg:py-[22px] select-none overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#56C7D6]"
        >
          <div className="marquee-track-ltr">
            <MarqueeStrip />
            <MarqueeStrip hidden />
            <MarqueeStrip hidden />
            <MarqueeStrip hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
