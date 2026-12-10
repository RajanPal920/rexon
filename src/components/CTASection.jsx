import { ArrowRight, Mail } from 'lucide-react';
import { CTA_DATA } from '../data/siteContent';
import { SectionReveal } from './Reveal';

export default function CTASection({ onRequestQuote, onContactClick }) {
  return (
    <section id="cta" className="py-20 sm:py-24 bg-[#073B8C]">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-[0_24px_60px_rgba(4,24,62,0.45)] min-h-[420px] sm:min-h-[460px] flex items-center">
            {/* Bright, Unobstructed Industrial Background Photograph (No heavy dark overlay) */}
            <img
              src={CTA_DATA.image}
              alt={CTA_DATA.imageAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />

            <div className="relative z-10 w-full p-5 sm:p-10 lg:p-14">
              <div className="max-w-2xl bg-white/95 backdrop-blur-xs rounded-2xl p-7 sm:p-10 lg:p-12 shadow-xl border border-white">
                <span className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-bold tracking-[0.18em] uppercase text-[#16865B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B]" />
                  <span>{CTA_DATA.eyebrow}</span>
                </span>

                <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] uppercase">
                  <span className="text-[#16865B]">LOOKING FOR RELIABLE </span>
                  <span className="text-[#123B68]">ISO TANK SPARE PARTS?</span>
                </h2>

                <p className="mt-4 text-lg sm:text-xl text-[#3B4C63] leading-relaxed font-medium">
                  {CTA_DATA.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#073B8C] hover:bg-[#0D7A8A] text-white text-base sm:text-[17px] font-bold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer shadow-sm min-h-[54px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] focus-visible:ring-offset-2"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={onContactClick}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-[#F5F7FA] border-2 border-[#073B8C] text-[#073B8C] text-base sm:text-[17px] font-bold uppercase tracking-[0.04em] transition-colors duration-200 cursor-pointer min-h-[54px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] focus-visible:ring-offset-2"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Contact Us</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
