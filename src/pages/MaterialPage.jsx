import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Home,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import { MATERIAL_PAGE_DATA } from '../data/materialPageContent';

export default function MaterialPage({ onRequestQuote }) {
  const [selectedGroup, setSelectedGroup] = useState('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? MATERIAL_PAGE_DATA.categories
      : MATERIAL_PAGE_DATA.categories.filter((c) => c.id === selectedGroup);

  return (
    <div className="bg-white text-[#142238]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#F4F8FC] border-b border-[#DCE5F0]">
        <div
          className="rexon-hero-blueprint absolute inset-0 pointer-events-none opacity-75"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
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
              {MATERIAL_PAGE_DATA.breadcrumbLabel}
            </span>
          </motion.nav>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{MATERIAL_PAGE_DATA.eyebrow}</span>
              </div>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
                <span className="text-[#16865B]">
                  {MATERIAL_PAGE_DATA.headingAccent}{' '}
                </span>
                <span className="text-[#123B68]">
                  {MATERIAL_PAGE_DATA.headingMain}
                </span>
              </h1>

              <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#3D4E65] leading-relaxed font-medium max-w-2xl">
                {MATERIAL_PAGE_DATA.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestQuote?.()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-colors cursor-pointer min-h-[50px]"
              >
                <span>Confirm Specification / RFQ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EDF4FC] border border-[#DCE5F0] text-[#123B68] text-sm sm:text-base font-bold uppercase tracking-wide transition-colors min-h-[50px]"
              >
                <span>Explore Products</span>
              </Link>
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter material reference sections"
          >
            {[
              { id: 'all', label: 'All Material Groups' },
              ...MATERIAL_PAGE_DATA.categories.map((g) => ({
                id: g.id,
                label: g.title,
              })),
            ].map((tab) => {
              const isSelected = selectedGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGroup(tab.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#123B68] text-white'
                      : 'bg-white border border-[#DCE5F0] text-[#123B68] hover:bg-[#EAF2FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Material Groups */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleGroups.map((group) => (
            <SectionReveal key={group.id}>
              <div className="rounded-2xl bg-[#F8FAFD] border border-[#DCE5F0] overflow-hidden shadow-[0_10px_32px_rgba(18,59,104,0.06)]">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Visual + Group Overview */}
                  <div className="lg:col-span-5 bg-white border-b lg:border-b-0 lg:border-r border-[#DCE5F0] p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                        <Layers className="w-4 h-4" />
                        <span>{group.badge}</span>
                      </div>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#123B68] uppercase leading-tight">
                        {group.title}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#3D4E65] leading-relaxed font-medium">
                        {group.summary}
                      </p>
                    </div>

                    <div className="mt-6 rounded-xl overflow-hidden border border-[#DCE5F0] aspect-[16/10] bg-[#F4F8FC]">
                      <img
                        src={group.image}
                        alt={group.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>

                  {/* Right Material Entries */}
                  <div className="lg:col-span-7 p-6 sm:p-8 grid grid-cols-1 gap-4 content-center">
                    {group.materials.map((mat) => (
                      <div
                        key={mat.code}
                        className="rounded-xl bg-white border border-[#DCE5F0] p-5 shadow-2xs hover:border-[#16865B]/55 transition-colors"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-[#123B68]">
                            {mat.name}
                          </h3>
                          <span className="px-3 py-1 rounded-full bg-[#EAF6EF] text-[#16865B] text-xs font-bold uppercase tracking-wider">
                            {mat.code}
                          </span>
                        </div>
                        <p className="mt-2 text-sm sm:text-[15px] text-[#3D4E65] leading-relaxed font-medium">
                          {mat.usage}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Dark Navy Specification Confirmation Checklist */}
      <section className="py-16 sm:py-20 bg-[#052459] text-white border-t border-white/15">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#6EE7B7]">
                <ShieldCheck className="w-4 h-4" />
                <span>{MATERIAL_PAGE_DATA.checklist.eyebrow}</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold uppercase">
                {MATERIAL_PAGE_DATA.checklist.heading}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#D4E2F4] font-medium leading-relaxed">
                {MATERIAL_PAGE_DATA.checklist.subtitle}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MATERIAL_PAGE_DATA.checklist.items.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl bg-[#092E6D] border border-white/15 p-5"
                  >
                    <span className="text-sm font-bold text-[#6EE7B7] tabular-nums">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#D4E2F4] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-white/20 aspect-[4/3] bg-[#092E6D]">
                <img
                  src={MATERIAL_PAGE_DATA.checklist.image}
                  alt={MATERIAL_PAGE_DATA.checklist.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="rounded-xl bg-[#092E6D] border border-white/15 p-5 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#D4E2F4] leading-relaxed font-medium">
                  {MATERIAL_PAGE_DATA.checklist.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
