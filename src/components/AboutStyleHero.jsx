import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ChevronRight, Home } from 'lucide-react';
import { INDUSTRIAL_EASE } from './Reveal';

/**
 * Shared asymmetric split editorial hero replicating the exact layout,
 * masked typography choreography, diagonal clip-path wipe, and dual scroll
 * parallax of AboutUsPage without modifying AboutUsPage itself.
 */
export default function AboutStyleHero({
  breadcrumbLabel,
  eyebrow,
  headlineLines,
  description,
  scrollTargetId,
  scrollLabel = 'Scroll to Explore',
  primaryImage,
  primaryAlt,
  primaryWidth,
  primaryHeight,
  secondaryImage,
  secondaryAlt,
  secondaryWidth,
  secondaryHeight,
  secondaryCaption,
  actions = null,
}) {
  const heroRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroPrimaryY = useTransform(heroScroll, [0, 1], ['0%', '10%']);
  const heroInsetY = useTransform(heroScroll, [0, 1], ['0px', '-28px']);

  const handleScrollCue = (e) => {
    if (!scrollTargetId) return;
    const targetEl = document.getElementById(scrollTargetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#123B68] text-white border-b border-white/15"
    >
      <div
        className="rexon-hero-blueprint-dark absolute inset-0 pointer-events-none opacity-85"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px] lg:min-h-[650px]">
        {/* Left Column: Breadcrumb, Bold Display Headline, Intro & Scroll Indicator */}
        <div className="lg:col-span-5 flex flex-col justify-between px-4 sm:px-8 lg:pl-12 xl:pl-16 lg:pr-8 pt-8 pb-8 sm:py-12 lg:py-14">
          {/* Breadcrumb Navigation */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: INDUSTRIAL_EASE }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[#CFE0F5] hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight
              className="w-3.5 h-3.5 text-[#7FA1C7]"
              aria-hidden="true"
            />
            <span className="text-[#4ADE80]" aria-current="page">
              {breadcrumbLabel}
            </span>
          </motion.nav>

          {/* Central Masked Editorial Statement */}
          <div className="my-auto py-8 sm:py-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.06,
                ease: INDUSTRIAL_EASE,
              }}
              className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#4ADE80] mb-4"
            >
              <span className="h-[3px] w-7 rounded-full bg-[#20B34B]" />
              <span>{eyebrow}</span>
            </motion.div>

            <h1 className="text-[36px] sm:text-5xl lg:text-[46px] xl:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
              {headlineLines.map((lineObj, i) => {
                const lineText =
                  typeof lineObj === 'string' ? lineObj : lineObj.text;
                const isAccent =
                  typeof lineObj === 'string'
                    ? i === headlineLines.length - 1
                    : Boolean(lineObj.accent);

                return (
                  <span key={lineText} className="block overflow-hidden pb-0.5">
                    <motion.span
                      className={`block ${
                        isAccent ? 'text-[#4ADE80]' : 'text-white'
                      }`}
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.56,
                        delay: 0.1 + i * 0.09,
                        ease: INDUSTRIAL_EASE,
                      }}
                    >
                      {lineText}
                    </motion.span>
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.34,
                ease: INDUSTRIAL_EASE,
              }}
              className="mt-5 text-base sm:text-lg xl:text-[19px] text-[#D4E2F4] leading-relaxed font-medium max-w-xl"
            >
              {description}
            </motion.p>

            {actions && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.42,
                  ease: INDUSTRIAL_EASE,
                }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                {actions}
              </motion.div>
            )}
          </div>

          {/* Subtle Scroll Cue */}
          <motion.a
            href={`#${scrollTargetId}`}
            onClick={handleScrollCue}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="group inline-flex items-center gap-3 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#CFE0F5] hover:text-[#4ADE80] transition-colors w-fit"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 bg-[#0D2E54] text-white group-hover:border-[#4ADE80] transition-colors">
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </span>
            <span>{scrollLabel}</span>
          </motion.a>
        </div>

        {/* Right Column: Masked Photographic Stage + Secondary Layered Parallax Inset */}
        <div className="lg:col-span-7 relative flex items-stretch min-h-[340px] sm:min-h-[440px] lg:min-h-full">
          <div className="relative w-full overflow-hidden lg:p-6 xl:p-8 flex items-stretch">
            <motion.div
              key={`stage-${primaryImage}`}
              initial={{
                clipPath: 'polygon(0% 0%, 10% 0%, 0% 100%, 0% 100%)',
              }}
              animate={{
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              }}
              transition={{ duration: 0.9, ease: INDUSTRIAL_EASE }}
              className="relative w-full h-full min-h-[320px] sm:min-h-[420px] lg:rounded-[28px] overflow-hidden border border-white/20 shadow-[0_24px_54px_rgba(4,16,38,0.45)] bg-[#0D2E54]"
            >
              <motion.img
                key={`img-${primaryImage}`}
                src={primaryImage}
                alt={primaryAlt}
                width={primaryWidth}
                height={primaryHeight}
                style={{ y: heroPrimaryY }}
                initial={{ scale: 1.09 }}
                animate={{ scale: 1.04 }}
                transition={{ duration: 1.1, ease: INDUSTRIAL_EASE }}
                className="w-full h-[112%] -mt-[4%] object-cover object-center"
                loading="eager"
                fetchPriority="high"
              />
            </motion.div>

            {/* Floating Secondary Hardware Detail Inset */}
            {secondaryImage && (
              <motion.div
                style={{ y: heroInsetY }}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.65,
                  delay: 0.35,
                  ease: INDUSTRIAL_EASE,
                }}
                className="hidden md:block absolute bottom-6 left-6 lg:bottom-12 lg:left-0 z-20 w-56 xl:w-64 rounded-2xl bg-white p-2.5 shadow-[0_22px_48px_rgba(18,59,104,0.22)] border border-[#DCE5F0]"
              >
                <div className="h-32 xl:h-36 rounded-xl overflow-hidden bg-[#F5F8FC]">
                  <img
                    src={secondaryImage}
                    alt={secondaryAlt}
                    width={secondaryWidth}
                    height={secondaryHeight}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#123B68] truncate">
                    {secondaryCaption}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B] shrink-0" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
