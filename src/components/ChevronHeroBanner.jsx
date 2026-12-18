import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';
import { INDUSTRIAL_EASE } from './Reveal';

/**
 * Reusable full-bleed split hero matching the supplied Services/Contact reference design:
 * - Deep navy backdrop (#0C3360 / #123B68) with subtle blended industrial background photo
 * - Breadcrumb with home icon, two-tone green/white uppercase heading, green+white underline pill,
 *   concise description, and rounded emerald CTA button
 * - Right full-bleed "<" chevron curved photo frame with navy backing, green outer border, white inner border,
 *   synchronized image-ready left-to-right clip reveal, scale settle, and subtle scroll parallax
 */
export default function ChevronHeroBanner({
  breadcrumbLabel,
  headingAccent,
  headingMain,
  description,
  ctaLabel,
  ctaHref,
  onCtaClick,
  bgImage,
  heroImage,
  heroImageAlt,
  heroImageWidth,
  heroImageHeight,
  heroImagePosition = 'object-center',
}) {
  const heroRef = useRef(null);
  const desktopImgRef = useRef(null);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, '');
  const desktopClipId = `rexon-chevron-desktop-${safeId}`;
  const mobileClipId = `rexon-chevron-mobile-${safeId}`;

  const prefersReducedMotion = useReducedMotion();
  const [isImageReady, setIsImageReady] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsImageReady(true);
      return undefined;
    }

    setIsImageReady(false);
    let rafId = 0;
    const markReady = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setIsImageReady(true));
    };

    const imgEl = desktopImgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      if (typeof imgEl.decode === 'function') {
        imgEl.decode().then(markReady, markReady);
      } else {
        markReady();
      }
    }

    const fallbackTimer = window.setTimeout(markReady, 450);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
    };
  }, [heroImage, prefersReducedMotion]);

  const handleImageReady = () => {
    if (prefersReducedMotion) return;
    requestAnimationFrame(() => setIsImageReady(true));
  };

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  // Desktop chevron coordinates (viewBox 0 0 1000 500) matching reference image geometry;
  // navyRibbonPath stays strictly outside the green border so zero dark tint overlaps the photo
  const navyRibbonPath =
    'M 185 0 L 24 238 Q 2 270, 26 304 L 160 500 L 230 500 L 100 315 Q 76 282, 98 250 L 266 0 Z';
  const greenOuterPath =
    'M 258 0 L 90 250 Q 68 282, 92 315 L 222 500 L 1000 500 L 1000 0 Z';
  const whiteOuterPath =
    'M 284 0 L 116 250 Q 94 282, 118 315 L 248 500 L 1000 500 L 1000 0 Z';
  const whiteInnerPath =
    'M 298 0 L 130 250 Q 108 282, 132 315 L 262 500 L 1000 500 L 1000 0 Z';

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#0B2B54] text-white border-b border-white/15"
    >
      {/* Subtle Blended Industrial Photography Left/Center Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={bgImage}
          alt=""
          className="w-full h-full object-cover object-left opacity-[0.09] mix-blend-luminosity scale-105"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 sm:py-14 lg:py-20 lg:min-h-[700px] xl:min-h-[700px] flex items-center">
        <div className="w-full lg:w-[46%] xl:w-[45%]">
          {/* Breadcrumb */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: INDUSTRIAL_EASE }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#34D399] transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span className="text-white/50" aria-hidden="true">
              /
            </span>
            <span className="text-[#2ED188] font-bold" aria-current="page">
              {breadcrumbLabel}
            </span>
          </motion.nav>

          {/* Large Two-Tone Uppercase Heading */}
          <h1 className="mt-4 text-[38px] sm:text-5xl lg:text-[52px] xl:text-[58px] font-bold tracking-[-0.015em] leading-[1.06] uppercase">
            <span className="inline-block overflow-hidden align-bottom pb-0.5 mr-[0.24em]">
              <motion.span
                className="inline-block text-[#14B570]"
                initial={
                  prefersReducedMotion ? false : { y: '105%', opacity: 0 }
                }
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: INDUSTRIAL_EASE,
                }}
              >
                {headingAccent}
              </motion.span>
            </span>
            <span className="inline-block overflow-hidden align-bottom pb-0.5">
              <motion.span
                className="inline-block text-white"
                initial={
                  prefersReducedMotion ? false : { y: '105%', opacity: 0 }
                }
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.17,
                  ease: INDUSTRIAL_EASE,
                }}
              >
                {headingMain}
              </motion.span>
            </span>
          </h1>

          {/* Connected Green & White Decorative Underline Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.35 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.48, delay: 0.26, ease: INDUSTRIAL_EASE }}
            className="mt-3 inline-flex items-center overflow-hidden rounded-full origin-left"
            aria-hidden="true"
          >
            <span className="h-[4px] w-14 bg-[#16A364]" />
            <span className="h-[4px] w-14 bg-white" />
          </motion.div>

          {/* Supporting Description */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: INDUSTRIAL_EASE }}
            className="mt-5 text-base sm:text-lg text-[#DCE8F6] leading-relaxed font-medium max-w-lg"
          >
            {description}
          </motion.p>

          {/* Green Rounded CTA Button with Arrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: INDUSTRIAL_EASE }}
            className="mt-7"
          >
            <a
              href={ctaHref}
              onClick={onCtaClick}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#109A61] hover:bg-[#16B372] text-white text-sm sm:text-base font-bold tracking-wide shadow-[0_10px_26px_rgba(4,18,40,0.34)] transition-all duration-200 hover:-translate-y-0.5 min-h-[48px]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* DESKTOP RIGHT FULL-BLEED CURVED CHEVRON (<) PHOTOGRAPH */}
      <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58%] xl:w-[56%] z-10 pointer-events-none">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id={desktopClipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.284 0 L 0.116 0.5 Q 0.094 0.564, 0.118 0.63 L 0.248 1 L 1 1 L 1 0 Z" />
            </clipPath>
          </defs>
        </svg>

        <motion.div
          key={`chevron-stage-${heroImage}`}
          initial={
            prefersReducedMotion
              ? false
              : {
                  opacity: 0,
                  clipPath: 'polygon(10% 0%, 20% 0%, 10% 100%, 0% 100%)',
                }
          }
          animate={{
            opacity: 1,
            clipPath:
              prefersReducedMotion || isImageReady
                ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
                : 'polygon(0% 0%, 12% 0%, 0% 100%, 0% 100%)',
          }}
          transition={{ duration: 0.9, ease: INDUSTRIAL_EASE }}
          className="relative w-full h-full"
        >
          {/* Clipped Right Image Layer */}
          <div
            className="absolute inset-0 overflow-hidden bg-[#0D2E54]"
            style={{ clipPath: `url(#${desktopClipId})` }}
          >
            <motion.img
              ref={desktopImgRef}
              src={heroImage}
              alt={heroImageAlt}
              width={heroImageWidth}
              height={heroImageHeight}
              onLoad={handleImageReady}
              loading="eager"
              fetchPriority="high"
              style={prefersReducedMotion ? undefined : { y: parallaxY }}
              initial={prefersReducedMotion ? false : { scale: 1.09 }}
              animate={{
                scale: prefersReducedMotion || isImageReady ? 1.03 : 1.09,
              }}
              transition={{ duration: 1.1, ease: INDUSTRIAL_EASE }}
              className={`w-full h-[112%] -mt-[4%] object-cover ${heroImagePosition}`}
            />
          </div>

          {/* Translucent Navy Accent, Bold Green Outer Chevron & Crisp White Inner Chevron */}
          <svg
            viewBox="0 0 1000 500"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full z-10"
            aria-hidden="true"
          >
            <path d={navyRibbonPath} fill="rgba(5, 21, 48, 0.45)" />
            <path
              d={`${greenOuterPath} ${whiteOuterPath}`}
              fill="#16865B"
              fillRule="evenodd"
            />
            <path
              d={`${whiteOuterPath} ${whiteInnerPath}`}
              fill="#FFFFFF"
              fillRule="evenodd"
            />
          </svg>
        </motion.div>
      </div>

      {/* MOBILE & TABLET STACKED CURVED CHEVRON IMAGE */}
      <div className="lg:hidden relative z-10 w-full h-[250px] sm:h-[330px] -mt-2">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id={mobileClipId} clipPathUnits="objectBoundingBox">
              <path d="M 0 0.14 L 0.48 0.02 Q 0.5 0.014, 0.52 0.02 L 1 0.14 L 1 1 L 0 1 Z" />
            </clipPath>
          </defs>
        </svg>

        <div
          className="absolute inset-0 overflow-hidden bg-[#0D2E54]"
          style={{ clipPath: `url(#${mobileClipId})` }}
        >
          <img
            src={heroImage}
            alt={heroImageAlt}
            width={heroImageWidth}
            height={heroImageHeight}
            loading="eager"
            className={`w-full h-full object-cover ${heroImagePosition}`}
          />
        </div>

        <svg
          viewBox="0 0 1000 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
          aria-hidden="true"
        >
          <path
            d="M 0 36 L 480 3 Q 500 0, 520 3 L 1000 36 L 1000 50 L 520 17 Q 500 14, 480 17 L 0 50 Z"
            fill="#16865B"
          />
          <path
            d="M 0 50 L 480 17 Q 500 14, 520 17 L 1000 50 L 1000 58 L 520 25 Q 500 22, 480 25 L 0 58 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
