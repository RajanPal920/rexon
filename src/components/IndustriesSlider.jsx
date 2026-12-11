import { INDUSTRIES_DATA } from '../data/siteContent';
import { HeadingReveal } from './Reveal';

function IndustryCard({ item }) {
  return (
    <article className="group w-[330px] sm:w-[400px] lg:w-[440px] shrink-0 bg-white rounded-2xl border border-white/25 overflow-hidden shadow-[0_16px_40px_rgba(2,14,38,0.38)] hover:shadow-[0_24px_52px_rgba(2,14,38,0.52)] hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] mx-3.5">
      <div className="aspect-[16/10] bg-[#EEF3F8] overflow-hidden">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        />
      </div>
      <div className="p-6 sm:p-7">
        <span className="inline-block text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#16865B]">
          SECTOR {item.code}
        </span>
        <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#123B68] uppercase leading-snug">
          {item.title}
        </h3>
      </div>
    </article>
  );
}

export default function IndustriesSlider() {
  return (
    <section
      id="industries"
      className="py-22 sm:py-28 bg-[#052459] text-white border-y border-white/15 overflow-hidden"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <HeadingReveal
          eyebrow={INDUSTRIES_DATA.eyebrow}
          heading={INDUSTRIES_DATA.heading}
          headingAccent="BUILT FOR"
          headingMain="ISO TANK OPERATIONS & LOGISTICS"
          subtitle={INDUSTRIES_DATA.subtitle}
          align="center"
          dark
        />
      </div>

      {/* Continuous RIGHT TO LEFT Infinite Carousel (Pauses on Hover) */}
      <div
        className="industries-container relative w-full overflow-x-auto sm:overflow-hidden pb-3"
        aria-label="Industries We Serve Carousel"
      >
        <div className="industries-track-rtl py-2">
          <div className="flex shrink-0">
            {INDUSTRIES_DATA.items.map((item) => (
              <IndustryCard key={item.id} item={item} />
            ))}
          </div>
          <div className="flex shrink-0" aria-hidden="true">
            {INDUSTRIES_DATA.items.map((item) => (
              <IndustryCard key={`${item.id}-dup`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
