import { EXPORT_COUNTRIES_LIST } from '../data/exportCountries';
import { HeadingReveal, StaggerGrid, StaggerItem } from './Reveal';

export default function ExportCountries() {
  return (
    <section
      id="exports"
      className="py-22 sm:py-28 bg-[#F0F5FA] border-t border-[#DCE6F2]"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <HeadingReveal
          eyebrow="GLOBAL EXPORT READINESS"
          heading="Countries We Export To"
          subtitle="Supporting international ISO tank container depots, chemical operators, and industrial procurement teams across major global logistics hubs."
          align="center"
        />

        <StaggerGrid className="mt-14 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {EXPORT_COUNTRIES_LIST.map((country) => (
            <StaggerItem key={country.code}>
              <div className="h-full bg-white border border-[#DCE4EF] rounded-2xl p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-4 shadow-[0_4px_14px_rgba(7,59,140,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(7,59,140,0.10)] hover:border-[#0D7A8A]/45 transition-all duration-300">
                <img
                  src={country.flagSrc}
                  alt={`${country.name} flag`}
                  loading="lazy"
                  className="w-24 h-[72px] sm:w-[104px] sm:h-[78px] object-cover rounded-lg shadow-xs border border-[#E2E8F0]"
                />
                <span className="text-base sm:text-[18px] font-bold text-[#073B8C] uppercase tracking-wide leading-snug">
                  {country.name}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
