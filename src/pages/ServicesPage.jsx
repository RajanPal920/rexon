import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  FileText,
  Home,
  Mail,
  PackageCheck,
  SearchCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import { ABOUT_INDUSTRIES } from '../data/aboutPageContent';
import { SERVICES_PAGE_DATA } from '../data/servicesPageContent';
import { usePageSeo } from '../utils/seo';

const SERVICE_ICONS = [
  SearchCheck,
  PackageCheck,
  ClipboardList,
  SlidersHorizontal,
  FileText,
];

const CARD_THEMES = {
  navy: {
    article:
      'bg-[#F7FAFE] border-[#D6E2F0] hover:border-[#123B68] text-[#142238]',
    badge: 'bg-[#123B68] text-white',
    tag: 'text-[#16865B]',
    title: 'text-[#123B68]',
    body: 'text-[#3D4E65]',
    subtext: 'text-[#4A5568] border-[#DCE5F0]',
    button: 'bg-[#123B68] hover:bg-[#16865B] text-white',
  },
  mint: {
    article:
      'bg-[#F2FAF6] border-[#CBE5D8] hover:border-[#16865B] text-[#142238]',
    badge: 'bg-[#16865B] text-white',
    tag: 'text-[#16865B]',
    title: 'text-[#123B68]',
    body: 'text-[#2D423A]',
    subtext: 'text-[#3E584D] border-[#CFE6D9]',
    button: 'bg-[#16865B] hover:bg-[#123B68] text-white',
  },
  light: {
    article:
      'bg-white border-[#DCE5F0] hover:border-[#16865B] text-[#142238]',
    badge: 'bg-[#123B68] text-white',
    tag: 'text-[#16865B]',
    title: 'text-[#123B68]',
    body: 'text-[#3D4E65]',
    subtext: 'text-[#4A5568] border-[#E7EEF6]',
    button: 'bg-[#123B68] hover:bg-[#16865B] text-white',
  },
  dark: {
    article:
      'bg-[#052459] border-[#1A3F7A] hover:border-[#4ADE80] text-white',
    badge: 'bg-[#16865B] text-white',
    tag: 'text-[#6EE7B7]',
    title: 'text-white',
    body: 'text-[#D8E5F6]',
    subtext: 'text-[#B8CCE4] border-white/15',
    button: 'bg-white hover:bg-[#EAF6EF] text-[#052459]',
  },
  blue: {
    article:
      'bg-[#F4F8FC] border-[#DCE5F0] hover:border-[#123B68] text-[#142238]',
    badge: 'bg-[#16865B] text-white',
    tag: 'text-[#16865B]',
    title: 'text-[#123B68]',
    body: 'text-[#3D4E65]',
    subtext: 'text-[#4A5568] border-[#DCE5F0]',
    button: 'bg-[#16865B] hover:bg-[#123B68] text-white',
  },
};

export default function ServicesPage({ onRequestQuote }) {
  const { hero, servicesSection, industriesHeader, cta, seo } =
    SERVICES_PAGE_DATA;

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: seo.title,
          description: seo.description,
          url: 'https://rexonglobal.in/services',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://rexonglobal.in/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Services',
              item: 'https://rexonglobal.in/services',
            },
          ],
        },
        {
          '@type': 'ItemList',
          name: 'REXON Product Sourcing & Supply Services',
          itemListElement: servicesSection.items.map((svc, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: svc.title,
            description: svc.description,
          })),
        },
      ],
    }),
    [seo.title, seo.description, servicesSection.items]
  );

  usePageSeo({
    title: seo.title,
    description: seo.description,
    canonicalPath: '/services',
    ogType: 'website',
    structuredData,
  });

  return (
    <div className="bg-white text-[#142238]">
      {/* 1. SERVICES PAGE HERO */}
      <section className="relative overflow-hidden bg-[#F4F8FC] border-b border-[#DCE5F0]">
        <div
          className="rexon-hero-blueprint absolute inset-0 pointer-events-none opacity-75"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Breadcrumb: Home / Services */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: INDUSTRIAL_EASE }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[#3D4E65] hover:text-[#123B68] transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8A9BB0]" aria-hidden="true" />
            <span className="text-[#16865B]" aria-current="page">
              {hero.breadcrumbLabel}
            </span>
          </motion.nav>

          {/* Asymmetric Hero Grid */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: INDUSTRIAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{hero.eyebrow}</span>
              </div>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
                <span className="text-[#16865B]">{hero.headingAccent} </span>
                <span className="text-[#123B68]">{hero.headingMain}</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#3D4E65] leading-relaxed font-medium max-w-2xl">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote?.('', 'ISO Tank Product Sourcing Enquiry')
                  }
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 min-h-[50px]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF2FA] border border-[#DCE5F0] text-[#123B68] text-sm sm:text-base font-bold uppercase tracking-wide transition-colors min-h-[50px]"
                >
                  <span>Explore Products</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Framed Industrial Photograph */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.08, ease: INDUSTRIAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl bg-white p-2.5 sm:p-3 border border-[#DCE5F0] shadow-[0_18px_46px_rgba(18,59,104,0.10)]">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EEF3F8]">
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    width={hero.width}
                    height={hero.height}
                    loading="eager"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FIVE CORE SERVICES BENTO SHOWCASE */}
      <section className="py-18 sm:py-22 lg:py-24 bg-white">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <div className="inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
              <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
              <span>{servicesSection.eyebrow}</span>
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.1] uppercase">
              <span className="text-[#16865B]">
                {servicesSection.headingAccent}{' '}
              </span>
              <span className="text-[#123B68]">
                {servicesSection.headingMain}
              </span>
            </h2>

            <div
              className="mt-3.5 mx-auto w-16 h-[4px] rounded-full bg-[#16865B]"
              aria-hidden="true"
            />

            <p className="mt-5 text-base sm:text-lg text-[#3D4E65] leading-relaxed font-medium">
              {servicesSection.subtitle}
            </p>
          </SectionReveal>

          {/* 12-Col Bento Grid Across Verified 5 Supply & Sourcing Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
            {servicesSection.items.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              const theme = CARD_THEMES[service.tone] || CARD_THEMES.light;
              const isFeaturedWide = service.span === 'lg:col-span-7';

              return (
                <SectionReveal
                  key={service.id}
                  delay={(idx % 3) * 0.06}
                  className={
                    isFeaturedWide
                      ? 'md:col-span-2 lg:col-span-7'
                      : service.span === 'lg:col-span-5'
                        ? 'md:col-span-2 lg:col-span-5'
                        : 'md:col-span-1 lg:col-span-4'
                  }
                >
                  <article
                    className={`group h-full rounded-2xl border overflow-hidden shadow-[0_8px_28px_rgba(18,59,104,0.06)] hover:shadow-[0_20px_44px_rgba(18,59,104,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col ${theme.article} ${
                      isFeaturedWide ? 'xl:flex-row' : ''
                    }`}
                  >
                    {/* Visual Image Container */}
                    <div
                      className={`p-3.5 pb-0 shrink-0 ${
                        isFeaturedWide ? 'xl:w-[46%] xl:pb-3.5 xl:pr-0' : ''
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden rounded-xl bg-[#EDF2F7] ${
                          isFeaturedWide
                            ? 'aspect-[16/10] xl:h-full'
                            : 'aspect-[16/10]'
                        }`}
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          width={service.width}
                          height={service.height}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        />
                      </div>
                    </div>

                    {/* Service Content */}
                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-xs font-bold tracking-[0.16em] uppercase ${theme.tag}`}
                          >
                            {service.tag}
                          </span>
                          <span
                            className={`inline-flex items-center justify-center w-10 h-10 rounded-xl shadow-xs shrink-0 ${theme.badge}`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                        </div>

                        <h3
                          className={`mt-4 text-xl sm:text-2xl font-bold leading-snug uppercase ${theme.title}`}
                        >
                          {service.number}. {service.title}
                        </h3>

                        <p
                          className={`mt-3 text-base leading-relaxed font-semibold ${theme.body}`}
                        >
                          {service.description}
                        </p>

                        <p
                          className={`mt-3.5 pt-3.5 border-t text-sm leading-relaxed font-medium ${theme.subtext}`}
                        >
                          {service.detail}
                        </p>
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => onRequestQuote?.('', service.title)}
                          className={`group/btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer min-h-[44px] ${theme.button}`}
                        >
                          <span>Enquire Service</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIES WE SUPPORT (DARK NAVY HIGH-CONTRAST BAND) */}
      <section className="py-18 sm:py-22 lg:py-24 bg-[#052459] text-white border-y border-white/15">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#6EE7B7]">
              <span className="h-[3px] w-7 rounded-full bg-[#20B34B]" />
              <span>{industriesHeader.eyebrow}</span>
            </div>

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight leading-[1.1] uppercase">
              <span className="text-[#6EE7B7]">
                {industriesHeader.headingAccent}{' '}
              </span>
              <span className="text-white">{industriesHeader.headingMain}</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#D4E2F4] leading-relaxed font-medium">
              {industriesHeader.subtitle}
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
            {ABOUT_INDUSTRIES.items.map((sector, idx) => (
              <SectionReveal
                key={sector.id}
                delay={(idx % 3) * 0.06}
                className={sector.span}
              >
                <article className="group h-full rounded-2xl bg-white text-[#142238] border border-white/25 overflow-hidden shadow-[0_14px_34px_rgba(2,14,38,0.34)] hover:-translate-y-1 hover:border-[#4ADE80] transition-all duration-300 flex flex-col">
                  <div className="p-3.5 pb-0">
                    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EEF3F8]">
                      <img
                        src={sector.image}
                        alt={sector.alt}
                        width={sector.width}
                        height={sector.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#16865B]">
                      SECTOR {sector.number}
                    </span>
                    <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#123B68] leading-snug uppercase">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-[#3D4E65] leading-relaxed font-medium">
                      {sector.note}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REQUEST A QUOTE CLOSING CTA */}
      <section className="py-16 sm:py-20 bg-[#F4F8FC]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="rounded-2xl bg-white border border-[#DCE5F0] p-7 sm:p-10 lg:p-12 shadow-[0_14px_40px_rgba(18,59,104,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#16865B]" />
                  <span>{cta.eyebrow}</span>
                </div>

                <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight leading-[1.12] uppercase">
                  <span className="text-[#16865B]">NEED SUPPORT WITH YOUR </span>
                  <span className="text-[#123B68]">PRODUCT REQUIREMENTS?</span>
                </h2>

                <p className="mt-3.5 text-base sm:text-lg text-[#3D4E65] leading-relaxed font-medium">
                  {cta.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote?.('', 'Product Sourcing & Supply Enquiry')
                  }
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 min-h-[52px]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-[#EDF4FC] border-2 border-[#123B68] text-[#123B68] text-sm sm:text-base font-bold uppercase tracking-wide transition-colors min-h-[52px]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
