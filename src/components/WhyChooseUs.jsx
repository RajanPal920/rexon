import {
  ClipboardCheck,
  FileText,
  Package,
  SearchCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { WHY_CHOOSE_DATA } from '../data/siteContent';
import {
  HeadingReveal,
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from './Reveal';

const ICON_MAP = {
  Package,
  SearchCheck,
  SlidersHorizontal,
  FileText,
  ClipboardCheck,
};

export default function WhyChooseUs() {
  return (
    <section id="why-rexon" className="py-22 sm:py-28 bg-white">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Side: Larger Industrial Image Collage */}
          <SectionReveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="col-span-2 h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_14px_38px_rgba(7,59,140,0.10)] bg-[#F5F7FA]">
                <img
                  src={WHY_CHOOSE_DATA.collage.main.src}
                  alt={WHY_CHOOSE_DATA.collage.main.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>

              <div className="h-48 sm:h-56 rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_10px_28px_rgba(7,59,140,0.08)] bg-[#F5F7FA]">
                <img
                  src={WHY_CHOOSE_DATA.collage.topRight.src}
                  alt={WHY_CHOOSE_DATA.collage.topRight.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>

              <div className="h-48 sm:h-56 rounded-2xl overflow-hidden border border-[#DCE4EF] shadow-[0_10px_28px_rgba(7,59,140,0.08)] bg-[#F5F7FA]">
                <img
                  src={WHY_CHOOSE_DATA.collage.bottomRight.src}
                  alt={WHY_CHOOSE_DATA.collage.bottomRight.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
              </div>
            </div>
          </SectionReveal>

          {/* Right Side: Larger 5 Structured Feature Cards */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <HeadingReveal
              eyebrow={WHY_CHOOSE_DATA.eyebrow}
              heading={WHY_CHOOSE_DATA.heading}
              headingAccent="WHY CHOOSE"
              headingMain="REXON?"
              subtitle={WHY_CHOOSE_DATA.subtitle}
            />

            <StaggerGrid className="mt-9 space-y-4 sm:space-y-5">
              {WHY_CHOOSE_DATA.points.map((point) => {
                const IconComponent = ICON_MAP[point.icon] || Package;
                return (
                  <StaggerItem key={point.number}>
                    <div className="group flex items-start gap-4 sm:gap-5 bg-[#F5F8FC] hover:bg-white border border-[#DCE4EF] rounded-2xl p-5 sm:p-6 shadow-[0_3px_12px_rgba(7,59,140,0.03)] hover:shadow-[0_14px_32px_rgba(7,59,140,0.09)] hover:border-[#0D7A8A]/45 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white border border-[#DCE4EF] text-[#073B8C] group-hover:bg-[#0D7A8A] group-hover:border-[#0D7A8A] group-hover:text-white transition-colors duration-300 ease-out shrink-0 shadow-2xs">
                        <IconComponent className="w-7 h-7" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm sm:text-base font-bold tracking-widest text-[#0D7A8A]">
                            {point.number}.
                          </span>
                          <h3 className="text-xl sm:text-[23px] font-bold text-[#073B8C] uppercase leading-snug">
                            {point.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-base sm:text-lg text-[#3B4C63] leading-relaxed font-medium">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
