import { APPROVED_CLIENTS } from '../data/clientsData';
import { HeadingReveal, SectionReveal } from './Reveal';

export default function ClientsSection() {
  return (
    <section id="clients" className="py-22 sm:py-28 bg-white">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <HeadingReveal
          eyebrow="ENTERPRISE & INDUSTRY SHOWCASE"
          heading="Trusted Industry Connections"
          headingAccent="TRUSTED"
          headingMain="INDUSTRY CONNECTIONS"
          subtitle="Built to support industrial procurement across India's leading energy, manufacturing, chemicals, and infrastructure sectors."
          align="center"
        />

        <SectionReveal delay={0.1} className="mt-14 sm:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
            {APPROVED_CLIENTS.map((client) => (
              <div
                key={client.id}
                title={client.name}
                className="group h-40 sm:h-44 lg:h-48 rounded-2xl bg-white border border-[#DCE4EF] p-6 sm:p-7 flex items-center justify-center shadow-[0_6px_22px_rgba(7,59,140,0.05)] hover:shadow-[0_18px_38px_rgba(7,59,140,0.12)] hover:border-[#0D7A8A]/55 hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="w-full max-w-[215px] h-24 sm:h-28 flex items-center justify-center">
                  <img
                    src={client.logoUrl}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="max-h-full max-w-full w-auto h-auto object-contain select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
