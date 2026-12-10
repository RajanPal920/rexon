import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronUp } from 'lucide-react';
import { ABOUT_DATA } from '../data/siteContent';
import { INDUSTRIAL_EASE, SectionReveal } from './Reveal';

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      className="py-22 sm:py-28 bg-[#F0F5FA] border-y border-[#DCE6F2]"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Company Introduction */}
          <SectionReveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-sm sm:text-[15px] font-bold tracking-[0.18em] uppercase text-[#16865B] mb-3.5">
              <span
                className="h-0.5 w-7 rounded-full bg-[#16865B]"
                aria-hidden="true"
              />
              <span>{ABOUT_DATA.eyebrow}</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1] uppercase">
              <span className="text-[#16865B]">ABOUT </span>
              <span className="text-[#123B68]">REXON</span>
            </h2>

            <p className="mt-5 text-lg sm:text-xl lg:text-[22px] font-bold text-[#142238] leading-relaxed">
              {ABOUT_DATA.lead}
            </p>

            <p className="mt-4 text-base sm:text-lg lg:text-[19px] text-[#3B4C63] leading-relaxed font-medium">
              {ABOUT_DATA.body}
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#D6E1EE]">
              {ABOUT_DATA.supplyModel.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#DCE4EF] rounded-2xl p-5 shadow-2xs"
                >
                  <h3 className="text-base sm:text-lg font-bold text-[#073B8C] uppercase leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#3B4C63] leading-relaxed font-medium">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: INDUSTRIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 rounded-2xl border border-[#DCE4EF] bg-white p-5 sm:p-6 text-sm sm:text-[15px] text-[#4A5B70] leading-relaxed space-y-2.5 shadow-xs">
                    <p>
                      <strong className="text-[#073B8C]">
                        Phase 1 Scope:
                      </strong>{' '}
                      Focused on ISO tank container spare parts (gaskets, flanges,
                      valves, siphon tubes, gauges) and tank cleaning/maintenance
                      chemicals.
                    </p>
                    <p>
                      <strong className="text-[#073B8C]">
                        Specification Verification:
                      </strong>{' '}
                      Buyers are encouraged to share tank type, valve make or
                      model, dimensions, material, and part references when
                      requesting a quotation.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#073B8C] hover:bg-[#0D7A8A] text-white text-base sm:text-[17px] font-bold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer shadow-sm min-h-[54px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] focus-visible:ring-offset-2"
              >
                <span>{expanded ? 'Show Less' : 'Explore More'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </div>
          </SectionReveal>

          {/* Right Column: Enlarged Editorial 3-Image Collage */}
          <SectionReveal delay={0.12} className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* Large ISO Tank Photograph */}
              <div className="col-span-12 sm:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[300px] sm:min-h-[460px] rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_14px_38px_rgba(7,59,140,0.11)] bg-white">
                  <img
                    src={ABOUT_DATA.collage.primary.src}
                    alt={ABOUT_DATA.collage.primary.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>
              </div>

              {/* Stacked Right Components + Pipework */}
              <div className="col-span-12 sm:col-span-5 flex flex-col gap-4 sm:gap-5">
                <div className="relative h-52 sm:h-[220px] rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_12px_30px_rgba(7,59,140,0.09)] bg-white">
                  <img
                    src={ABOUT_DATA.collage.secondaryTop.src}
                    alt={ABOUT_DATA.collage.secondaryTop.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>

                <div className="relative h-52 sm:h-[220px] rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_12px_30px_rgba(7,59,140,0.09)] bg-white">
                  <img
                    src={ABOUT_DATA.collage.secondaryBottom.src}
                    alt={ABOUT_DATA.collage.secondaryBottom.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
