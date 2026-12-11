import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GitBranch,
  Home,
  Layers,
  PackageCheck,
  SearchCheck,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ABOUT_APPROACH,
  ABOUT_COMMITMENT,
  ABOUT_CTA,
  ABOUT_EXPERTISE,
  ABOUT_INDUSTRIES,
  ABOUT_PAGE_HERO,
  ABOUT_STORY,
} from '../data/aboutPageContent';
import { INDUSTRIAL_EASE } from '../components/Reveal';

const APPROACH_ICONS = [PackageCheck, GitBranch, Layers];
const COMMITMENT_ICONS = [
  SearchCheck,
  FileText,
  ClipboardCheck,
  SlidersHorizontal,
  ShieldCheck,
];

function MaskImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0.4,
        clipPath: 'polygon(0% 0%, 8% 0%, 0% 100%, 0% 100%)',
      }}
      whileInView={{
        opacity: 1,
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease: INDUSTRIAL_EASE }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 1.0, delay, ease: INDUSTRIAL_EASE }}
        className={`w-full h-full object-cover object-center ${imgClassName}`}
      />
    </motion.div>
  );
}

export default function AboutUsPage({
  onNavigateHome,
  onExploreProducts,
  onRequestQuote,
}) {
  const heroRef = useRef(null);
  const commitmentRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const { scrollYProgress: commitmentScroll } = useScroll({
    target: commitmentRef,
    offset: ['start end', 'end start'],
  });

  const heroPrimaryY = useTransform(heroScroll, [0, 1], ['0%', '10%']);
  const heroInsetY = useTransform(heroScroll, [0, 1], ['0px', '-28px']);
  const commitmentTopY = useTransform(commitmentScroll, [0, 1], ['14px', '-14px']);
  const commitmentBottomY = useTransform(commitmentScroll, [0, 1], ['-10px', '18px']);

  return (
    <div className="bg-white text-[#142238]">
      {/* 1. ABOUT HERO — ASYMMETRIC EDITORIAL SPLIT WITH PARALLAX */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#F7FAFC] border-b border-[#DCE5F0]"
      >
        <div
          className="rexon-hero-blueprint absolute inset-0 lg:w-[55%] pointer-events-none opacity-80"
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
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 text-[#3D4E65] hover:text-[#123B68] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#8A9BB0]" aria-hidden="true" />
              <span className="text-[#16865B]">About Us</span>
            </motion.nav>

            {/* Central Masked Editorial Statement */}
            <div className="my-auto py-8 sm:py-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: INDUSTRIAL_EASE }}
                className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#16865B] mb-4"
              >
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{ABOUT_PAGE_HERO.eyebrow}</span>
              </motion.div>

              <h1 className="text-[36px] sm:text-5xl lg:text-[46px] xl:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
                {ABOUT_PAGE_HERO.headlineLines.map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-0.5">
                    <motion.span
                      className={`block ${
                        i === ABOUT_PAGE_HERO.headlineLines.length - 1
                          ? 'text-[#16865B]'
                          : 'text-[#123B68]'
                      }`}
                      initial={{ y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.56,
                        delay: 0.1 + i * 0.09,
                        ease: INDUSTRIAL_EASE,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.34,
                  ease: INDUSTRIAL_EASE,
                }}
                className="mt-5 text-base sm:text-lg xl:text-[19px] text-[#3D4E65] leading-relaxed font-medium max-w-xl"
              >
                {ABOUT_PAGE_HERO.description}
              </motion.p>
            </div>

            {/* Subtle Scroll Cue */}
            <motion.a
              href="#about-story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="group inline-flex items-center gap-3 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#123B68] hover:text-[#16865B] transition-colors w-fit"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C6D5E6] bg-white group-hover:border-[#16865B] transition-colors">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </span>
              <span>Scroll to Explore</span>
            </motion.a>
          </div>

          {/* Right Column: Masked Photographic Stage + Secondary Layered Parallax Inset */}
          <div className="lg:col-span-7 relative flex items-stretch min-h-[340px] sm:min-h-[440px] lg:min-h-full">
            <div className="relative w-full overflow-hidden lg:p-6 xl:p-8 flex items-stretch">
              <motion.div
                initial={{
                  clipPath: 'polygon(0% 0%, 10% 0%, 0% 100%, 0% 100%)',
                }}
                animate={{
                  clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                }}
                transition={{ duration: 0.9, ease: INDUSTRIAL_EASE }}
                className="relative w-full h-full min-h-[320px] sm:min-h-[420px] lg:rounded-[28px] overflow-hidden border border-[#DCE5F0] shadow-[0_24px_54px_rgba(18,59,104,0.14)] bg-[#E8EEF6]"
              >
                <motion.img
                  src={ABOUT_PAGE_HERO.primaryImage}
                  alt={ABOUT_PAGE_HERO.primaryAlt}
                  style={{ y: heroPrimaryY }}
                  initial={{ scale: 1.09 }}
                  animate={{ scale: 1.04 }}
                  transition={{ duration: 1.1, ease: INDUSTRIAL_EASE }}
                  className="w-full h-[112%] -mt-[4%] object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </motion.div>

              {/* Floating Secondary Pipework Detail Inset */}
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
                    src={ABOUT_PAGE_HERO.secondaryImage}
                    alt={ABOUT_PAGE_HERO.secondaryAlt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#123B68] truncate">
                    {ABOUT_PAGE_HERO.secondaryCaption}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B] shrink-0" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR STORY — EDITORIAL PULL STATEMENT & STAGGERED PHOTO TRIAD */}
      <section id="about-story" className="py-24 sm:py-28 lg:py-32 bg-white">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: INDUSTRIAL_EASE }}
              className="lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{ABOUT_STORY.eyebrow}</span>
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#123B68] tracking-tight leading-[1.12]">
                {ABOUT_STORY.heading}
              </h2>

              <p className="mt-6 text-lg sm:text-xl font-bold text-[#142238] leading-relaxed">
                {ABOUT_STORY.lead}
              </p>

              <p className="mt-4 text-base sm:text-[17px] text-[#3D4E65] leading-relaxed font-medium">
                {ABOUT_STORY.body}
              </p>

              {/* Brand Navy-to-Green Architectural Connector Rail */}
              <div className="mt-9 flex items-center gap-3" aria-hidden="true">
                <div className="h-1.5 w-16 rounded-full bg-[#16865B]" />
                <div className="h-1.5 flex-1 rounded-full bg-[#123B68]" />
              </div>
            </motion.div>

            {/* Asymmetric Multi-Photo Story Composition */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-5 items-stretch">
              <div className="col-span-12">
                <div className="relative rounded-[24px] overflow-hidden border border-[#DCE5F0] shadow-[0_18px_44px_rgba(18,59,104,0.10)] bg-[#F5F8FC] aspect-[16/9]">
                  <MaskImageReveal
                    src={ABOUT_STORY.leadImage.src}
                    alt={ABOUT_STORY.leadImage.alt}
                    className="w-full h-full"
                    imgClassName="hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              <div className="col-span-12 sm:col-span-6">
                <div className="h-56 sm:h-64 rounded-[22px] overflow-hidden border border-[#DCE5F0] shadow-[0_12px_30px_rgba(18,59,104,0.08)] bg-[#F5F8FC]">
                  <MaskImageReveal
                    src={ABOUT_STORY.supportTop.src}
                    alt={ABOUT_STORY.supportTop.alt}
                    delay={0.1}
                    className="w-full h-full"
                    imgClassName="hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              <div className="col-span-12 sm:col-span-6">
                <div className="h-56 sm:h-64 rounded-[22px] overflow-hidden border border-[#DCE5F0] shadow-[0_12px_30px_rgba(18,59,104,0.08)] bg-[#F5F8FC]">
                  <MaskImageReveal
                    src={ABOUT_STORY.supportBottom.src}
                    alt={ABOUT_STORY.supportBottom.alt}
                    delay={0.18}
                    className="w-full h-full"
                    imgClassName="hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO — BENTO VISUAL EXPERTISE ON DEEP NAVY */}
      <section className="py-24 sm:py-28 lg:py-32 bg-[#123B68] text-white">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
            className="max-w-3xl mb-14 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#6EE7B7]">
              <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
              <span>{ABOUT_EXPERTISE.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.1]">
              {ABOUT_EXPERTISE.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#D1DFEE] leading-relaxed font-medium">
              {ABOUT_EXPERTISE.subtitle}
            </p>
          </motion.div>

          {/* 12-Col Asymmetric Visual Expertise Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
            {ABOUT_EXPERTISE.items.map((item, idx) => {
              const isHorizontalFull = item.span === 'lg:col-span-12';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.08,
                    ease: INDUSTRIAL_EASE,
                  }}
                  className={`group rounded-[26px] bg-[#0D2E54] border border-[#235084] hover:border-[#16865B] overflow-hidden shadow-[0_14px_34px_rgba(6,24,52,0.3)] transition-all duration-300 flex ${
                    isHorizontalFull
                      ? 'lg:col-span-12 flex-col lg:flex-row items-stretch'
                      : `${item.span} flex-col`
                  }`}
                >
                  {/* Crisp Photo Frame */}
                  <div
                    className={`p-3.5 sm:p-4 ${
                      isHorizontalFull ? 'lg:w-1/2 shrink-0 pb-0 lg:pb-4 lg:pr-0' : 'pb-0'
                    }`}
                  >
                    <div
                      className={`w-full overflow-hidden rounded-[18px] bg-white ${
                        isHorizontalFull
                          ? 'aspect-[16/10] lg:h-full'
                          : idx < 2
                            ? 'aspect-[16/10]'
                            : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  {/* Editorial Content Zone */}
                  <div
                    className={`p-6 sm:p-7 flex flex-col flex-1 ${
                      isHorizontalFull ? 'justify-center lg:p-10' : ''
                    }`}
                  >
                    <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#6EE7B7]">
                      AREA {item.index}
                    </span>

                    <h3 className="mt-2 text-2xl sm:text-[26px] font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-base text-[#D3E1F0] leading-relaxed font-medium flex-1">
                      {item.summary}
                    </p>

                    <div className="mt-6 pt-4 border-t border-white/12">
                      <button
                        type="button"
                        onClick={() => onRequestQuote(item.title)}
                        className="group/btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#EAF6EF] text-[#123B68] text-sm sm:text-[15px] font-bold transition-all duration-200 cursor-pointer"
                      >
                        <span>Enquire Category</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH — CONNECTED HORIZONTAL SUPPLY WORKFLOW */}
      <section className="py-24 sm:py-28 lg:py-32 bg-[#F2F6FB] border-b border-[#DCE5F0]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
              <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
              <span>{ABOUT_APPROACH.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#123B68] tracking-tight leading-[1.12]">
              {ABOUT_APPROACH.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#3D4E65] leading-relaxed font-medium">
              {ABOUT_APPROACH.subtitle}
            </p>
          </motion.div>

          {/* Horizontal Connected 3-Stage Process */}
          <div className="relative">
            {/* Desktop Horizontal Connecting Rail */}
            <div
              className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-[2px] bg-[#C8DAEC]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8">
              {ABOUT_APPROACH.steps.map((step, idx) => {
                const Icon = APPROACH_ICONS[idx % APPROACH_ICONS.length];
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.1,
                      ease: INDUSTRIAL_EASE,
                    }}
                    className="relative bg-white rounded-[26px] border border-[#DCE5F0] p-7 sm:p-8 shadow-[0_8px_28px_rgba(18,59,104,0.06)] hover:shadow-[0_18px_42px_rgba(18,59,104,0.11)] hover:border-[#16865B]/55 transition-all duration-300 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#123B68] text-white shadow-sm">
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="text-3xl font-bold text-[#16865B] tabular-nums">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-[#123B68]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-base sm:text-[17px] font-bold text-[#16865B]">
                      {step.summary}
                    </p>

                    <p className="mt-3 text-base text-[#3D4E65] leading-relaxed font-medium flex-1">
                      {step.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE — STAGGERED 2+3 EDITORIAL PHOTO GALLERY */}
      <section className="py-24 sm:py-28 lg:py-32 bg-white">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
            className="max-w-3xl mb-14 sm:mb-16"
          >
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
              <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
              <span>{ABOUT_INDUSTRIES.eyebrow}</span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#123B68] tracking-tight leading-[1.12]">
              {ABOUT_INDUSTRIES.heading}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#3D4E65] leading-relaxed font-medium">
              {ABOUT_INDUSTRIES.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
            {ABOUT_INDUSTRIES.items.map((sector, idx) => (
              <motion.article
                key={sector.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.08,
                  ease: INDUSTRIAL_EASE,
                }}
                className={`group rounded-[26px] border border-[#DCE5F0] bg-[#F7FAFC] hover:bg-white overflow-hidden shadow-[0_8px_24px_rgba(18,59,104,0.05)] hover:shadow-[0_20px_44px_rgba(18,59,104,0.12)] hover:border-[#16865B]/55 transition-all duration-300 flex flex-col ${sector.span}`}
              >
                <div className="p-3.5 pb-0">
                  <div className="aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-white">
                    <MaskImageReveal
                      src={sector.image}
                      alt={sector.alt}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105 transition-transform duration-600"
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#16865B]">
                    SECTOR {sector.number}
                  </span>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#123B68] leading-snug">
                    {sector.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] sm:text-base text-[#3D4E65] leading-relaxed font-medium">
                    {sector.note}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR COMMITMENT & VALUES — BRAND GREEN SPLIT WITH PARALLAX */}
      <section
        ref={commitmentRef}
        className="py-24 sm:py-28 lg:py-32 bg-[#126B49] text-white overflow-hidden"
      >
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Side: Commitments & Values */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
              >
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#A7F3D0]">
                  <span className="h-[3px] w-7 rounded-full bg-white" />
                  <span>{ABOUT_COMMITMENT.eyebrow}</span>
                </div>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.1]">
                  {ABOUT_COMMITMENT.heading}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#DFF3EA] leading-relaxed font-medium max-w-2xl">
                  {ABOUT_COMMITMENT.intro}
                </p>
              </motion.div>

              <div className="mt-10 space-y-4">
                {ABOUT_COMMITMENT.values.map((val, idx) => {
                  const Icon = COMMITMENT_ICONS[idx % COMMITMENT_ICONS.length];
                  return (
                    <motion.div
                      key={val.title}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.07,
                        ease: INDUSTRIAL_EASE,
                      }}
                      className="flex items-start gap-4 sm:gap-5 rounded-2xl bg-[#0D5439] border border-white/15 hover:border-white/35 p-5 sm:p-6 transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white text-[#126B49] shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {val.title}
                        </h3>
                        <p className="mt-1.5 text-[15px] sm:text-base text-[#DCF2E7] leading-relaxed font-medium">
                          {val.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Precision Engineering Vertical Stack with Parallax */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <motion.div
                style={{ y: commitmentTopY }}
                className="rounded-[24px] bg-white p-2.5 shadow-[0_24px_48px_rgba(7,44,29,0.35)]"
              >
                <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F5F8FC]">
                  <img
                    src={ABOUT_COMMITMENT.topImage.src}
                    alt={ABOUT_COMMITMENT.topImage.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </motion.div>

              <motion.div
                style={{ y: commitmentBottomY }}
                className="rounded-[24px] bg-white p-2.5 shadow-[0_24px_48px_rgba(7,44,29,0.35)]"
              >
                <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F5F8FC]">
                  <img
                    src={ABOUT_COMMITMENT.bottomImage.src}
                    alt={ABOUT_COMMITMENT.bottomImage.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA SECTION — NAVY & GREEN CLOSING CALL */}
      <section className="py-22 sm:py-26 bg-[#F7FAFC]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, ease: INDUSTRIAL_EASE }}
            className="relative rounded-[30px] overflow-hidden border border-[#DCE5F0] shadow-[0_24px_60px_rgba(18,59,104,0.14)] min-h-[420px] flex items-center"
          >
            <img
              src={ABOUT_CTA.image}
              alt={ABOUT_CTA.imageAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div className="relative z-10 w-full p-5 sm:p-10 lg:p-14">
              <div className="max-w-2xl bg-white/95 rounded-[24px] p-7 sm:p-10 lg:p-12 shadow-xl border border-white">
                <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B]" />
                  <span>{ABOUT_CTA.eyebrow}</span>
                </div>

                <h2 className="mt-3.5 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#123B68] tracking-tight leading-[1.12] uppercase">
                  {ABOUT_CTA.heading}
                </h2>

                <p className="mt-4 text-base sm:text-lg text-[#3D4E65] leading-relaxed font-medium">
                  {ABOUT_CTA.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onExploreProducts}
                    className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 rounded-full bg-[#123B68] hover:bg-[#0D2E54] text-white text-[15px] sm:text-base font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 min-h-[50px]"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestQuote('')}
                    className="inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#16865B] hover:bg-[#125B3E] text-white text-[15px] sm:text-base font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 min-h-[50px]"
                  >
                    <span>Request a Quote</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
