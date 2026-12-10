import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Cog,
  Cylinder,
  FlaskConical,
  Gauge,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import heroIsoTerminalImg from '../assets/images/hero-iso-terminal.jpg';
import { PRODUCTS_SECTION } from '../data/siteContent';
import {
  INDUSTRIAL_EASE,
  StaggerGrid,
  StaggerItem,
} from './Reveal';

const CATEGORY_ICONS = {
  'gaskets-seals': CircleDot,
  'flanges-fittings': Cog,
  'valves-parts': SlidersHorizontal,
  'siphon-tubes': Cylinder,
  'instruments-gauges': Gauge,
  'cleaning-chemicals': FlaskConical,
};

export default function ProductsSection({ onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCategory(null);
    };
    if (selectedCategory) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCategory]);

  const handleRequestCategoryQuote = (category) => {
    setSelectedCategory(null);
    onEnquireProduct(category.title);
  };

  return (
    <section
      id="products"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 bg-white border-y border-[#E6EDF5]"
    >
      {/* Subtle Light-Blue Curved Background Graphics */}
      <svg
        className="pointer-events-none select-none absolute -top-12 -left-24 w-[620px] h-[520px] text-[#EDF4FC]"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H460C390 125 395 260 495 375C350 450 180 480 0 420V0Z"
          fill="currentColor"
        />
        <path
          d="M0 110C180 140 280 250 320 460"
          stroke="#DCE9F7"
          strokeWidth="2"
        />
      </svg>

      <svg
        className="pointer-events-none select-none absolute -bottom-16 left-1/3 w-[700px] h-[340px] text-[#F1F6FC]"
        viewBox="0 0 700 340"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 340C160 190 360 150 640 210V340H60Z"
          fill="currentColor"
        />
        <circle cx="480" cy="180" r="110" stroke="#E1EDF9" strokeWidth="1.5" />
      </svg>

      {/* Low-Contrast ISO Tank Backdrop Photograph on Far Right */}
      <div
        className="hidden md:block pointer-events-none select-none absolute right-0 top-10 bottom-10 w-[380px] lg:w-[480px] xl:w-[560px] opacity-[0.075]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to left, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 65%, transparent 100%)',
          maskImage:
            'linear-gradient(to left, rgba(0,0,0,0.95) 25%, rgba(0,0,0,0.4) 65%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src={heroIsoTerminalImg}
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Heading: OUR (Green) PRODUCTS (Navy) + Centered Green Underline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.72, ease: INDUSTRIAL_EASE }}
          className="text-center mb-12 sm:mb-14 lg:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.08] uppercase sm:whitespace-nowrap">
            <span className="text-[#16865B]">OUR </span>
            <span className="text-[#123B68]">PRODUCTS</span>
          </h2>
          <div
            className="mt-3.5 mx-auto w-16 h-[4px] rounded-full bg-[#16865B]"
            aria-hidden="true"
          />
        </motion.div>

        {/* Exactly Six Product Cards: 3x2 Desktop, 2 Tablet, 1 Mobile */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {PRODUCTS_SECTION.items.map((product, idx) => {
            const isGreen = idx % 2 === 0;
            const CategoryIcon = CATEGORY_ICONS[product.id] || CircleDot;

            return (
              <StaggerItem key={product.id}>
                <article className="group h-full flex flex-col bg-white rounded-[14px] border border-[#DCE5F0] overflow-hidden shadow-[0_6px_22px_rgba(18,59,104,0.06)] hover:shadow-[0_20px_44px_rgba(18,59,104,0.13)] hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  {/* A. Top Product Image (~55% Card Height) + B. Diagonal Upper-Left Accent */}
                  <div className="relative h-[220px] sm:h-[235px] xl:h-[245px] w-full overflow-hidden bg-[#F4F7FB]">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />

                    {/* Geometric Upper-Left Diagonal Corner Accent */}
                    <div
                      className={`absolute top-0 left-0 w-13 h-13 z-10 pointer-events-none ${
                        isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'
                      }`}
                      style={{
                        clipPath: 'polygon(0 0, 100% 0, 0 100%)',
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* White Product Information Content Area */}
                  <div className="relative px-6 pb-6 pt-0 flex flex-col flex-1 bg-white">
                    {/* C. Overlapping White Circular Icon Container */}
                    <div
                      className="-mt-[27px] relative z-20 w-[54px] h-[54px] rounded-full bg-white border border-[#DCE5F0] shadow-[0_6px_16px_rgba(18,59,104,0.12)] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <CategoryIcon
                        className={`w-6 h-6 stroke-[1.9] ${
                          isGreen ? 'text-[#16865B]' : 'text-[#123B68]'
                        }`}
                      />
                    </div>

                    {/* D. Product Name & Short Concise Description */}
                    <h3 className="mt-4 text-[19px] sm:text-[21px] font-bold text-[#123B68] leading-snug uppercase">
                      {product.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#4A5568] leading-[1.55] font-medium line-clamp-2 flex-1">
                      {product.shortDescription}
                    </p>

                    {/* E. Alternating Capsule/Pill Explore Products CTA Button */}
                    <div className="mt-5 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(product)}
                        className={`group/btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm sm:text-[15px] font-bold uppercase tracking-[0.03em] text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer shadow-xs min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                          isGreen
                            ? 'bg-[#16865B] hover:bg-[#123B68] focus-visible:ring-[#16865B]'
                            : 'bg-[#123B68] hover:bg-[#16865B] focus-visible:ring-[#123B68]'
                        }`}
                      >
                        <span>Explore Products</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Thin Brand Bottom-Edge Accent */}
                  <div
                    className={`h-[4px] w-full shrink-0 ${
                      isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'
                    }`}
                    aria-hidden="true"
                  />
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>

      {/* Category Sub-Items Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#123B68]/65 backdrop-blur-xs"
            onClick={() => setSelectedCategory(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#DCE5F0] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label="Close category overview"
                className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#EAF2FA] text-[#123B68] border border-[#DCE5F0] shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/8] w-full overflow-hidden bg-[#EEF3F8]">
                <img
                  src={selectedCategory.image}
                  alt={selectedCategory.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="category-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-[#123B68]"
                >
                  {selectedCategory.title}
                </h3>
                <p className="mt-3 text-base sm:text-[17px] text-[#3D4E65] leading-relaxed font-medium">
                  {selectedCategory.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E6EEF6]">
                  <h4 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#123B68] mb-3.5">
                    Included Product Lines
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedCategory.subcategories.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#142238] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#16865B] shrink-0 mt-1" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleRequestCategoryQuote(selectedCategory)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#123B68] hover:bg-[#16865B] text-white text-sm sm:text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="px-6 py-3.5 rounded-full border border-[#DCE5F0] text-[#123B68] hover:bg-[#EAF2FA] text-sm sm:text-[15px] font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
