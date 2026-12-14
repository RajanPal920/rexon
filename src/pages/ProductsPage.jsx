import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Cog,
  Cylinder,
  Disc,
  FlaskConical,
  Gauge,
  Home,
  Package,
  Search,
  ShieldAlert,
  SlidersHorizontal,
} from 'lucide-react';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import { CATEGORY_PRODUCTS_BY_ID } from '../data/productCatalog';
import { PRODUCTS_SECTION } from '../data/siteContent';

const CATEGORY_ICONS = {
  'gaskets-seals': CircleDot,
  'flanges-fittings': Cog,
  'valves-parts': SlidersHorizontal,
  'siphon-tubes': Cylinder,
  'instruments-gauges': Gauge,
  'cleaning-chemicals': FlaskConical,
  'prv-valves': ShieldAlert,
  'rupture-disks': Disc,
};

const OTHER_ISO_SPARES = [
  'Identification plates / labels and accessories (where supplied)',
  'Ladders, walkways and external fittings',
  'Heating system accessories',
  'General maintenance and replacement components',
];

export default function ProductsPage({ onRequestQuote }) {
  const navigate = useNavigate();
  const { categoryId: routeCategoryId } = useParams();
  const [searchParams] = useSearchParams();
  const requestedCategory =
    routeCategoryId || searchParams.get('category') || 'all';
  const [activeFilter, setActiveFilter] = useState(requestedCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = routeCategoryId || searchParams.get('category') || 'all';
    const isKnown =
      paramCat === 'all' ||
      PRODUCTS_SECTION.items.some((item) => item.id === paramCat);
    setActiveFilter(isKnown ? paramCat : 'all');
  }, [routeCategoryId, searchParams]);

  const handleFilterChange = (categoryId) => {
    setActiveFilter(categoryId);
    if (categoryId === 'all') {
      navigate('/products');
    } else {
      navigate(`/products/${categoryId}`);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS_SECTION.items.filter((item) => {
      const matchesCat = activeFilter === 'all' || item.id === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const inTitle = item.title.toLowerCase().includes(q);
      const inDesc = item.shortDescription.toLowerCase().includes(q);
      const inSubs = item.subcategories.some((s) =>
        s.toLowerCase().includes(q)
      );
      return inTitle || inDesc || inSubs;
    });
  }, [activeFilter, searchQuery]);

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
              Products
            </span>
          </motion.nav>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
                <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
                <span>{PRODUCTS_SECTION.eyebrow}</span>
              </div>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
                <span className="text-[#16865B]">OUR </span>
                <span className="text-[#123B68]">PRODUCTS</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#3D4E65] leading-relaxed font-medium max-w-2xl">
                {PRODUCTS_SECTION.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestQuote?.('', '')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#123B68] hover:bg-[#16865B] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-colors cursor-pointer shadow-sm min-h-[50px]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Search & Category Filters */}
      <section className="py-8 bg-white border-b border-[#E6EDF5]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search gaskets, PRV, rupture disks, flanges, valves..."
                aria-label="Search product categories and items"
                className="w-full pl-11 pr-4 py-3 rounded-full border border-[#CBD5E1] bg-[#F8FAFD] text-sm sm:text-base text-[#142238] placeholder:text-[#7E8CA0] focus:outline-none focus:border-[#123B68] focus:ring-2 focus:ring-[#123B68]/15"
              />
            </div>

            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#3D4E65]">
              Showing {filteredItems.length} of {PRODUCTS_SECTION.items.length}{' '}
              Product Categories
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter product categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => handleFilterChange('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#123B68] text-white'
                  : 'bg-[#F4F8FC] text-[#123B68] hover:bg-[#E4EEF9]'
              }`}
            >
              All Categories
            </button>
            {PRODUCTS_SECTION.items.map((cat) => {
              const isSelected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#16865B] text-white'
                      : 'bg-[#F4F8FC] text-[#123B68] hover:bg-[#EAF6EF]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Product Categories Grid */}
      <section className="py-16 sm:py-20 bg-[#F8FAFD]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#DCE5F0] p-10 text-center space-y-4">
              <p className="text-lg font-bold text-[#123B68]">
                No categories match "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  handleFilterChange('all');
                }}
                className="px-6 py-3 rounded-full bg-[#123B68] text-white text-sm font-bold uppercase cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {filteredItems.map((product, idx) => {
                const isGreen = idx % 2 === 0;
                const CategoryIcon = CATEGORY_ICONS[product.id] || CircleDot;
                const catalogEntry = CATEGORY_PRODUCTS_BY_ID[product.id];
                const detailPath = `/product/${product.slug}`;
                const subItems = catalogEntry?.subItems || [];

                return (
                  <SectionReveal key={product.id} delay={(idx % 3) * 0.06}>
                    <article className="group h-full flex flex-col bg-white rounded-[16px] border border-[#DCE5F0] overflow-hidden shadow-[0_6px_22px_rgba(18,59,104,0.06)] hover:shadow-[0_20px_44px_rgba(18,59,104,0.12)] hover:-translate-y-1 transition-all duration-300">
                      <Link
                        to={detailPath}
                        aria-label={product.title}
                        className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#F4F7FB] block"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        />
                        <div
                          className={`absolute top-0 left-0 w-12 h-12 z-10 pointer-events-none ${
                            isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'
                          }`}
                          style={{
                            clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                          }}
                          aria-hidden="true"
                        />
                      </Link>

                      <div className="relative px-6 pb-6 pt-0 flex flex-col flex-1">
                        <div
                          className="-mt-[26px] relative z-20 w-[52px] h-[52px] rounded-full bg-white border border-[#DCE5F0] shadow-md flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <CategoryIcon
                            className={`w-6 h-6 ${
                              isGreen ? 'text-[#16865B]' : 'text-[#123B68]'
                            }`}
                          />
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-[#123B68] leading-snug uppercase">
                          <Link
                            to={detailPath}
                            className="hover:text-[#16865B] transition-colors"
                          >
                            {product.title}
                          </Link>
                        </h2>

                        <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A5568] leading-relaxed font-medium">
                          {product.shortDescription}
                        </p>

                        {/* Individual Sub-Product Links */}
                        <ul className="mt-4 pt-4 border-t border-[#EDF2F7] space-y-2 flex-1">
                          {subItems.map((sub) => (
                            <li key={sub.slug}>
                              <Link
                                to={`/product/${sub.slug}`}
                                className="flex items-start gap-2 text-xs sm:text-[13px] font-semibold text-[#2D3B4E] hover:text-[#16865B] transition-colors"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#16865B] shrink-0 mt-0.5" />
                                <span>{sub.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 pt-2 flex flex-wrap items-center gap-2.5">
                          <Link
                            to={detailPath}
                            className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wide text-white transition-colors min-h-[44px] ${
                              isGreen
                                ? 'bg-[#16865B] hover:bg-[#123B68]'
                                : 'bg-[#123B68] hover:bg-[#16865B]'
                            }`}
                          >
                            <span>Explore Products</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => onRequestQuote?.(product.title, '')}
                            className="inline-flex items-center justify-center px-4 py-3 rounded-full border border-[#DCE5F0] hover:border-[#123B68] text-[#123B68] text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer min-h-[44px]"
                          >
                            Quote
                          </button>
                        </div>
                      </div>

                      <div
                        className={`h-[4px] w-full shrink-0 ${
                          isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'
                        }`}
                        aria-hidden="true"
                      />
                    </article>
                  </SectionReveal>
                );
              })}
            </div>
          )}

          {/* Other ISO Tank Spares & Specification Disclaimer */}
          <SectionReveal delay={0.12} className="mt-14">
            <div className="rounded-2xl bg-[#052459] text-white p-6 sm:p-8 lg:p-10 shadow-lg border border-white/15">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#6EE7B7]">
                    <Package className="w-4 h-4" />
                    <span>ADDITIONAL PHASE 1 SCOPE</span>
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold uppercase">
                    Other ISO Tank Spares &amp; Custom Sourcing
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {OTHER_ISO_SPARES.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#D4E2F4] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#092E6D] border border-white/15 p-5 sm:p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-[#D4E2F4] leading-relaxed font-medium">
                    {PRODUCTS_SECTION.disclaimer}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote?.('Other ISO Tank Spares / Custom Item', '')
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF6EE] text-[#052459] text-sm font-bold uppercase tracking-wide transition-colors cursor-pointer"
                  >
                    <span>Submit Custom Requirement</span>
                    <ArrowRight className="w-4 h-4 text-[#16865B]" />
                  </button>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
