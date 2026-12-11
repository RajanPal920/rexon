import { EXPORT_COUNTRIES_LIST } from '../data/exportCountries';
import { HeadingReveal, SectionReveal } from './Reveal';

export default function ExportCountries() {
  return (
    <section
      id="exports"
      className="py-22 sm:py-28 bg-[#052459] text-white border-y border-white/15"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <HeadingReveal
          eyebrow="GLOBAL EXPORT READINESS"
          heading="Countries We Export To"
          headingAccent="COUNTRIES WE"
          headingMain="EXPORT TO"
          subtitle="Supporting international ISO tank container depots, chemical operators, and industrial procurement teams across major global logistics hubs."
          align="center"
          dark
        />

        <SectionReveal delay={0.08} className="mt-14 sm:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 sm:gap-4">
            {EXPORT_COUNTRIES_LIST.map((country) => (
              <div
                key={country.code}
                className="h-full bg-white border border-white/25 rounded-xl p-4 sm:p-5 flex flex-col items-center justify-start text-center gap-3.5 shadow-[0_14px_34px_rgba(2,14,38,0.34)] hover:-translate-y-1 hover:shadow-[0_22px_46px_rgba(2,14,38,0.48)] hover:border-[#4ADE80] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <img
                  src={country.flagSrc}
                  alt={`${country.name} flag`}
                  loading="lazy"
                  className="w-24 h-[72px] sm:w-[112px] sm:h-[84px] object-cover rounded-lg shadow-xs border border-[#E2E8F0] shrink-0"
                />
                <span className="min-h-[44px] flex items-center justify-center text-sm sm:text-base font-bold text-[#123B68] uppercase tracking-wide leading-tight">
                  {country.name}
                </span>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
