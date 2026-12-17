import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/siteContent';
import { INDUSTRIAL_EASE } from './Reveal';

const AUTOPLAY_MS = 6500;

export default function HeroSlider({ onRequestQuote }) {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentRef = useRef(0);
  const progressRef = useRef(0);

  const total = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[current];
  const prevSlide = HERO_SLIDES[previous];
  const isPaused = manualPaused || isHovered;

  const goToSlide = useCallback(
    (nextIdx) => {
      const normalized = ((nextIdx % total) + total) % total;
      const prevIdx = currentRef.current;
      if (normalized !== prevIdx) {
        setPrevious(prevIdx);
        currentRef.current = normalized;
        setCurrent(normalized);
      }
      progressRef.current = 0;
      setProgress(0);
    },
    [total]
  );

  const handleNext = useCallback(
    () => goToSlide(currentRef.current + 1),
    [goToSlide]
  );

  const handlePrev = useCallback(
    () => goToSlide(currentRef.current - 1),
    [goToSlide]
  );

  useEffect(() => {
    if (isPaused) return undefined;

    let lastTick = performance.now();
    let rafId = 0;

    const frame = (now) => {
      const delta = now - lastTick;
      lastTick = now;

      const next = progressRef.current + (delta / AUTOPLAY_MS) * 100;
      if (next >= 100) {
        goToSlide(currentRef.current + 1);
      } else {
        progressRef.current = next;
        setProgress(next);
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, goToSlide]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  const totalLabel = String(total).padStart(2, '0');

  return (
    <section
      id="home"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="REXON ISO Tank Container Solutions"
      className="relative w-full overflow-hidden bg-[#F7F9FC] border-b border-[#DCE4EF] focus:outline-none"
    >
      {/* Subtle Blueprint Grid Behind Text Canvas Only */}
      <div
        className="rexon-hero-blueprint absolute inset-0 lg:w-[56%] pointer-events-none opacity-80"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[600px] sm:min-h-[650px] lg:min-h-[670px] xl:min-h-[720px]">
        {/* LEFT COLUMN: Editorial Typography, Controls & Progress */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between px-4 sm:px-8 lg:pl-10 xl:pl-16 lg:pr-8 pt-8 pb-7 sm:py-11 lg:py-12">
          {/* Top Slide Telemetry Bar */}
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DCE4EF]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`eyebrow-${activeSlide.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.48, ease: INDUSTRIAL_EASE }}
                className="inline-flex items-center gap-3 text-sm sm:text-[15px] font-bold tracking-[0.16em] uppercase text-[#123B68]"
              >
                <span className="h-[3.5px] w-8 bg-[#16865B] rounded-full" />
                <span>{activeSlide.eyebrow}</span>
              </motion.div>
            </AnimatePresence>

            {/* Technical Slide Counter */}
            <div
              className="flex items-baseline gap-1 font-bold tabular-nums select-none shrink-0"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSlide.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: INDUSTRIAL_EASE }}
                  className="text-2xl sm:text-[28px] text-[#16865B]"
                >
                  {activeSlide.number}
                </motion.span>
              </AnimatePresence>
              <span className="text-sm sm:text-base text-[#123B68]">
                / {totalLabel}
              </span>
            </div>
          </div>

          {/* Center Main Headline, Description & CTAs */}
          <div className="my-auto py-7 sm:py-9 lg:py-6">
            <AnimatePresence mode="wait">
              <motion.div key={`copy-${activeSlide.id}`}>
                {/* Masked Line-by-Line Editorial Headline: Brand Green + Deep Navy */}
                <h1 className="text-[40px] sm:text-[54px] lg:text-[52px] xl:text-[62px] 2xl:text-[66px] font-bold leading-[1.04] tracking-[-0.02em] uppercase">
                  {activeSlide.headlineLines.map((line, lineIdx) => (
                    <span key={line} className="block overflow-hidden pb-0.5">
                      <motion.span
                        className={`block ${
                          lineIdx === 0 ? 'text-[#16865B]' : 'text-[#123B68]'
                        }`}
                        initial={{ y: '105%', opacity: 0 }}
                        animate={{
                          y: '0%',
                          opacity: 1,
                          transition: {
                            duration: 0.7,
                            delay: 0.05 + lineIdx * 0.09,
                            ease: INDUSTRIAL_EASE,
                          },
                        }}
                        exit={{
                          y: '-55%',
                          opacity: 0,
                          transition: { duration: 0.24, delay: 0, ease: INDUSTRIAL_EASE },
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                {/* Supporting Description */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.64,
                      delay: 0.24,
                      ease: INDUSTRIAL_EASE,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -6,
                    transition: { duration: 0.2, delay: 0 },
                  }}
                  className="mt-5 text-lg sm:text-xl xl:text-[21px] text-[#3B4C63] leading-relaxed font-medium max-w-xl"
                >
                  {activeSlide.description}
                </motion.p>

                {/* Staggered Primary & Secondary CTA Buttons */}
                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.4,
                        delay: 0.28,
                        ease: INDUSTRIAL_EASE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.16, delay: 0 },
                    }}
                  >
                    <Link
                      to="/products"
                      className="group inline-flex items-center justify-center gap-2.5 px-7 xl:px-8 py-4 rounded-full bg-[#073B8C] hover:bg-[#052459] text-white text-base sm:text-[17px] font-bold uppercase tracking-[0.04em] transition-all duration-200 shadow-[0_8px_22px_rgba(7,59,140,0.20)] hover:-translate-y-0.5 min-h-[52px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] focus-visible:ring-offset-2"
                    >
                      <span>Explore Products</span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </motion.div>

                  <motion.button
                    type="button"
                    onClick={onRequestQuote}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.4,
                        delay: 0.34,
                        ease: INDUSTRIAL_EASE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      transition: { duration: 0.16, delay: 0 },
                    }}
                    className="inline-flex items-center justify-center gap-2 px-7 xl:px-8 py-4 rounded-full bg-[#0D7A8A] hover:bg-[#096573] text-white text-base sm:text-[17px] font-bold uppercase tracking-[0.04em] transition-all duration-200 cursor-pointer shadow-[0_8px_22px_rgba(13,122,138,0.18)] hover:-translate-y-0.5 min-h-[52px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7A8A] focus-visible:ring-offset-2"
                  >
                    <span>Request a Quote</span>
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls: Progress Line, Indicators & Arrows */}
          <div className="pt-5 border-t border-[#DCE4EF]">
            {/* Smooth GPU-Accelerated Progress Track */}
            <div className="w-full h-[3px] bg-[#DCE4EF] rounded-full overflow-hidden mb-4">
              <div
                className="h-full w-full origin-left bg-[#16865B] will-change-transform"
                style={{
                  transform: `scaleX(${Math.min(progress, 100) / 100})`,
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              {/* Four Slide Indicators */}
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Select hero slide"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === current;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${slide.number}: ${slide.headline}`}
                      onClick={() => goToSlide(idx)}
                      className={`h-9 rounded-full px-3 text-xs font-bold tabular-nums transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] ${
                        isActive
                          ? 'bg-[#073B8C] text-white shadow-xs px-4'
                          : 'bg-white border border-[#DCE4EF] text-[#4A5B70] hover:border-[#0D7A8A] hover:text-[#073B8C]'
                      }`}
                    >
                      {slide.number}
                    </button>
                  );
                })}
              </div>

              {/* Arrow Controls & Autoplay Toggle */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setManualPaused((p) => !p)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  title={isPaused ? 'Resume autoplay' : 'Pause autoplay'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-[#0D7A8A] text-[#073B8C] hover:text-white border border-[#DCE4EF] transition-colors cursor-pointer"
                >
                  {manualPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#073B8C] text-[#073B8C] hover:text-white border border-[#DCE4EF] shadow-2xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#073B8C] text-[#073B8C] hover:text-white border border-[#DCE4EF] shadow-2xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Asymmetric Diagonal Masked Industrial Photographic Stage */}
        <div className="lg:col-span-6 xl:col-span-6 relative flex items-stretch">
          <div className="relative w-full h-[320px] sm:h-[420px] lg:h-full overflow-hidden">
            {/* Subtle Teal/Navy Diagonal Structural Seam on Desktop */}
            <div
              className="rexon-hero-diagonal-accent hidden lg:block absolute inset-0 z-20 bg-gradient-to-b from-[#073B8C] to-[#0D7A8A] pointer-events-none"
              aria-hidden="true"
            />

            {/* Main Diagonal Clip-Path Photographic Frame (Bright, sharp, zero dark overlay) */}
            <div className="rexon-hero-diagonal-stage relative w-full h-full overflow-hidden bg-[#E8EEF6]">
              {/* Outgoing Frame Held Beneath for Seamless Transition (Never blanks out) */}
              {previous !== current && (
                <motion.div
                  key={`prev-${prevSlide.id}`}
                  initial={{ x: 0, scale: 1 }}
                  animate={{ x: 18, scale: 1 }}
                  transition={{ duration: 1.05, ease: INDUSTRIAL_EASE }}
                  className="absolute inset-0 z-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <img
                    src={prevSlide.image}
                    alt=""
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              )}

              {/* Active Photograph: Left-to-Right Diagonal Wipe + Controlled Scale + Horizontal Parallax */}
              <motion.div
                key={`stage-${activeSlide.id}`}
                initial={{
                  clipPath: 'polygon(0% 0%, 10% 0%, 0% 100%, 0% 100%)',
                }}
                animate={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                }}
                transition={{ duration: 1.05, ease: INDUSTRIAL_EASE }}
                className="absolute inset-0 z-10 overflow-hidden"
              >
                <motion.img
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  initial={{ scale: 1.06, x: -18 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ duration: 1.25, ease: INDUSTRIAL_EASE }}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </motion.div>

              {/* Editorial Category Badge in Top-Right Safe Zone */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`tag-${activeSlide.id}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.38, ease: INDUSTRIAL_EASE }}
                  className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white border border-[#DCE5F0] shadow-md absolute top-5 right-5 z-20"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B]" />
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-[#123B68]">
                    {activeSlide.categoryTag}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layered Secondary Macro Composition Card (Desktop/Tablet Bottom-Right Corner) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`inset-${activeSlide.id}`}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: 0.18,
                  ease: INDUSTRIAL_EASE,
                }}
                className="hidden md:block absolute bottom-6 right-6 z-30 w-44 xl:w-52 rounded-2xl bg-white p-2 shadow-[0_18px_44px_rgba(5,36,89,0.22)] border border-[#DCE4EF]"
              >
                <div className="relative h-24 xl:h-28 w-full rounded-xl overflow-hidden bg-[#F5F7FA]">
                  <img
                    src={activeSlide.detailImage}
                    alt={activeSlide.detailAlt}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-[13px] font-bold tracking-[0.13em] uppercase text-[#123B68] truncate">
                    {activeSlide.detailLabel}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B] shrink-0" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
