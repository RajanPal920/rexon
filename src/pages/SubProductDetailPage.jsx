import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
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
    Layers,
    ShieldAlert,
    ShieldCheck,
    SlidersHorizontal,
    Wrench,
} from 'lucide-react';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import { PRODUCTS_BY_SLUG } from '../data/productCatalog';
import { usePageSeo } from '../utils/seo';

const CATEGORY_ICONS = {
    'gaskets-seals': CircleDot,
    'flanges-fittings': Cog,
    'valves-parts': SlidersHorizontal,
    'siphon-tubes': Cylinder,
    'instruments-gauges': Gauge,
    'cleaning-chemicals': FlaskConical,
    'prv-valves': ShieldAlert,
    'rupture-disks': Disc,
    'wear-and-tear': Wrench,
};

export default function SubProductDetailPage({ onRequestQuote }) {
    const { slug } = useParams();
    const product = PRODUCTS_BY_SLUG[slug];
    const isSubProduct = product && product.isSubproduct;
    const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

    useEffect(() => {
        setActiveGalleryIdx(0);
    }, [slug]);

    const parentCategory = product?.parentSlug
        ? PRODUCTS_BY_SLUG[product.parentSlug]
        : null;

    // Sidebar siblings: parent category ke saare sub-items (current bhi, active highlight ke liye)
    const siblingSubProducts = useMemo(() => {
        if (!product || !parentCategory) return [];
        return (parentCategory.subItems || [])
            .map((s) => PRODUCTS_BY_SLUG[s.slug])
            .filter(Boolean);
    }, [product, parentCategory]);

    // Related products (neeche): 3 different sibling sub-products (current ko chhod kar)
    const relatedProducts = useMemo(() => {
        if (!product) return [];
        if (product.subItems?.length) {
            return product.subItems
                .slice(0, 3)
                .map((s) => PRODUCTS_BY_SLUG[s.slug])
                .filter(Boolean);
        }
        return (product.relatedSlugs || [])
            .map((relSlug) => PRODUCTS_BY_SLUG[relSlug])
            .filter(Boolean)
            .slice(0, 3);
    }, [product]);

    const structuredData = useMemo(() => {
        if (!product) return null;
        return {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'Product',
                    name: product.name,
                    description: product.seo.description,
                    category: product.quoteCategory,
                    brand: { '@type': 'Brand', name: 'REXON' },
                    url: `https://rexonglobal.in/sub-product/${product.slug}`,
                },
                {
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rexonglobal.in/' },
                        { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://rexonglobal.in/products' },
                        { '@type': 'ListItem', position: 3, name: parentCategory?.name || '', item: `https://rexonglobal.in/product/${parentCategory?.slug}` },
                        { '@type': 'ListItem', position: 4, name: product.name, item: `https://rexonglobal.in/sub-product/${product.slug}` },
                    ],
                },
            ],
        };
    }, [product, parentCategory]);

    usePageSeo({
        enabled: Boolean(product && isSubProduct),
        title: product?.seo.title,
        description: product?.seo.description,
        canonicalPath: product ? `/sub-product/${product.slug}` : '/products',
        ogType: 'product',
        structuredData,
    });

    if (product && !product.isSubproduct) {
        return <Navigate to={`/product/${product.slug}`} replace />;
    }

    if (!product) {
        return <Navigate to="/products" replace />;
    }

    const galleryItems = product.gallery?.length
        ? product.gallery
        : [{ src: product.image, alt: product.imageAlt }];
    const selectedImage = galleryItems[activeGalleryIdx] || galleryItems[0];
    const ProductIcon = CATEGORY_ICONS[product.categoryId] || CircleDot;

    return (
        <div className="bg-white text-[#142238]">
            {/* A. HERO */}
            <section className="relative overflow-hidden bg-[#123B68] text-white border-b border-white/15">
                <div className="rexon-hero-blueprint-dark absolute inset-0 pointer-events-none opacity-85" aria-hidden="true" />
                <div className="relative z-10 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-18 min-h-[630px] lg:min-h-[700px] xl:min-h-[700px] flex flex-col justify-center">
                    <motion.nav
                        aria-label="Breadcrumb"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.38, ease: INDUSTRIAL_EASE }}
                        className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase"
                    >
                        <Link to="/" className="inline-flex items-center gap-1.5 text-[#CFE0F5] hover:text-white transition-colors">
                            <Home className="w-3.5 h-3.5" />
                            <span>Home</span>
                        </Link>
                        <ChevronRight className="w-3.5 h-3.5 text-[#7FA1C7]" aria-hidden="true" />
                        <Link to="/products" className="text-[#CFE0F5] hover:text-white transition-colors">
                            Products
                        </Link>
                        {parentCategory && (
                            <>
                                <ChevronRight className="w-3.5 h-3.5 text-[#7FA1C7]" aria-hidden="true" />
                                <Link to={`/product/${parentCategory.slug}`} className="text-[#CFE0F5] hover:text-white transition-colors">
                                    {parentCategory.name}
                                </Link>
                            </>
                        )}
                        <ChevronRight className="w-3.5 h-3.5 text-[#7FA1C7]" aria-hidden="true" />
                        <span className="text-[#4ADE80]" aria-current="page">
                            {product.name}
                        </span>
                    </motion.nav>

                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        <div className="lg:col-span-6">
                            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#4ADE80]">
                                <span className="h-[3px] w-7 rounded-full bg-[#20B34B]" />
                                <span>{product.code} • ISO TANK SUPPLY</span>
                            </div>
                            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.02em] leading-[1.08] text-white uppercase">
                                {product.name}
                            </h1>
                            <p className="mt-4 text-base sm:text-lg lg:text-[19px] text-[#D4E2F4] leading-relaxed font-medium">
                                {product.shortDescription}
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-3.5">
                                <button
                                    type="button"
                                    onClick={() => onRequestQuote?.(product.quoteCategory, product.name)}
                                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#16865B] hover:bg-[#1E9D6B] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-colors cursor-pointer shadow-sm min-h-[50px]"
                                >
                                    <span>Request a Quote</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <Link
                                    to={`/product/${parentCategory?.slug || ''}`}
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF2FA] border border-white/25 text-[#123B68] text-sm sm:text-base font-bold uppercase tracking-wide transition-colors min-h-[50px]"
                                >
                                    <span>Back to Category</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <div className="rounded-2xl bg-white p-2.5 sm:p-3 border border-white/20 shadow-[0_22px_50px_rgba(4,16,38,0.42)]">
                                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white p-3 sm:p-4 flex items-center justify-center">
                                    <img src={selectedImage.src} alt={selectedImage.alt} loading="eager" className="w-full h-full object-contain object-center" />
                                </div>
                                {galleryItems.length > 1 && (
                                    <div className="mt-2.5 flex items-center gap-2.5">
                                        {galleryItems.map((imgItem, idx) => (
                                            <button
                                                key={imgItem.alt + idx}
                                                type="button"
                                                onClick={() => setActiveGalleryIdx(idx)}
                                                aria-label={`View image ${idx + 1} for ${product.name}`}
                                                className={`w-20 h-16 rounded-lg overflow-hidden bg-white p-1 border-2 transition-all cursor-pointer flex items-center justify-center ${activeGalleryIdx === idx ? 'border-[#16865B] shadow-xs' : 'border-[#DCE5F0] opacity-75 hover:opacity-100'
                                                    }`}
                                            >
                                                <img src={imgItem.src} alt={imgItem.alt} className="w-full h-full object-contain object-center" />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* B. OVERVIEW (LEFT) + SIDEBAR (RIGHT) — equal height */}
            <section className="py-14 sm:py-18 bg-white border-b border-[#E6EDF5]">
                <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                        {/* Left: Overview — full height of row */}
                        <SectionReveal className="lg:col-span-7 h-full">
                            <div className="h-full rounded-2xl bg-[#123B68] text-white border border-white/15 shadow-[0_22px_50px_rgba(4,16,38,0.28)] p-6 sm:p-8 lg:p-10 space-y-5 flex flex-col">
                                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#4ADE80]">
                                    <ProductIcon className="w-4 h-4" />
                                    <span>PRODUCT OVERVIEW</span>
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-white uppercase">Overview &amp; Purpose</h2>
                                <p className="text-base sm:text-[17px] font-bold text-white leading-relaxed">{product.overview.intro}</p>
                                <p className="text-sm sm:text-base text-[#D4E2F4] leading-relaxed font-medium">{product.overview.purpose}</p>
                                <div className="rounded-xl bg-white/10 border border-white/20 p-4 sm:p-5 mt-auto">
                                    <span className="block text-xs font-bold uppercase tracking-wider text-[#4ADE80]">Options &amp; Compatibility Notes</span>
                                    <p className="mt-1.5 text-sm text-[#D4E2F4] leading-relaxed font-medium">{product.overview.variantsNote}</p>
                                </div>
                            </div>
                        </SectionReveal>

                        {/* Right: Clean Sidebar (no images) */}
                        <SectionReveal delay={0.08} className="lg:col-span-5 h-full">
                            <div className="lg:sticky lg:top-24">
                                <div className="rounded-2xl bg-[#F8FAFD] border border-[#DCE5F0] p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-3 mb-4">
                                        <div>
                                            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                                                <Layers className="w-4 h-4" />
                                                <span>MORE IN {parentCategory?.name?.toUpperCase()}</span>
                                            </div>
                                            <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#123B68] uppercase">
                                                Related Category Components
                                            </h3>
                                        </div>
                                        {parentCategory && (
                                            <Link
                                                to={`/product/${parentCategory.slug}`}
                                                className="text-[11px] sm:text-xs font-bold uppercase tracking-wide text-[#16865B] hover:text-[#123B68] transition-colors whitespace-nowrap"
                                            >
                                                View Parent →
                                            </Link>
                                        )}
                                    </div>

                                    <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
                                        {siblingSubProducts.map((sub) => {
                                            const isCurrent = sub.slug === product.slug;
                                            return (
                                                <Link
                                                    key={sub.slug}
                                                    to={`/sub-product/${sub.slug}`}
                                                    className={`group flex items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-all ${isCurrent
                                                        ? 'bg-[#123B68] border-[#123B68] text-white'
                                                        : 'bg-white border-[#DCE5F0] hover:border-[#16865B] hover:bg-[#F4F8FC]'
                                                        }`}
                                                >
                                                    <span
                                                        className={`text-sm font-bold leading-snug ${isCurrent
                                                            ? 'text-white'
                                                            : 'text-[#123B68] group-hover:text-[#16865B]'
                                                            }`}
                                                    >
                                                        {sub.name}
                                                    </span>
                                                    <span
                                                        className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide shrink-0 ${isCurrent ? 'text-[#4ADE80]' : 'text-[#16865B]'
                                                            }`}
                                                    >
                                                        {isCurrent ? 'Viewing' : 'View'}
                                                        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                                                    </span>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </SectionReveal>
                    </div>
                </div>
            </section>

            {/* D. SPECIFICATIONS */}
            <section className="py-14 sm:py-18 bg-[#F8FAFD] border-b border-[#DCE5F0]">
                <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionReveal>
                        <div className="max-w-3xl mb-8">
                            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-[#16865B]">
                                <ShieldCheck className="w-4 h-4" />
                                <span>CATALOGUE SPECIFICATIONS</span>
                            </div>
                            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#123B68] uppercase">
                                Verified Supply &amp; Ordering Parameters
                            </h2>
                        </div>
                        <div className="rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_10px_30px_rgba(18,59,104,0.06)] overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-[#052459] text-white">
                                            <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider w-1/3">Parameter</th>
                                            <th className="py-4 px-5 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider">Verified Catalogue Detail</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E7EEF6] text-sm sm:text-base">
                                        {product.specifications.map((row) => (
                                            <tr key={row.label} className="hover:bg-[#F8FAFD]">
                                                <td className="py-4 px-5 sm:px-6 font-bold text-[#123B68] align-top">{row.label}</td>
                                                <td className="py-4 px-5 sm:px-6 font-medium text-[#3D4E65] leading-relaxed">{row.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* E. APPLICATIONS */}
            <section className="py-14 sm:py-18 bg-[#052459] text-white border-b border-white/15">
                <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionReveal>
                        <div className="max-w-3xl mb-10">
                            <span className="inline-block text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#6EE7B7]">
                                APPLICATIONS &amp; SECTORS
                            </span>
                            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-bold uppercase">
                                Where {product.name} Supports Operations
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {product.applications.map((appText, idx) => (
                                <div key={appText} className="rounded-2xl bg-[#092E6D] border border-white/15 p-5 sm:p-6 flex flex-col gap-3">
                                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#16865B] text-white text-xs font-bold tabular-nums">
                                        {String(idx + 1).padStart(2, '0')}
                                    </span>
                                    <p className="text-sm sm:text-base font-semibold text-white/95 leading-relaxed">{appText}</p>
                                </div>
                            ))}
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* F. RELATED PRODUCTS — 3 different sub-products WITH images */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <span className="text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">CONTINUE EXPLORING</span>
                            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#123B68] uppercase">Related Products</h2>
                        </div>
                        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#123B68] hover:text-[#16865B] transition-colors">
                            <span>All Products Catalogue</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {relatedProducts.map((rel, idx) => {
                            const isGreen = idx % 2 === 0;
                            const RelIcon = CATEGORY_ICONS[rel.categoryId] || CircleDot;
                            const relPath = rel.isSubproduct
                                ? `/sub-product/${rel.slug}`
                                : `/product/${rel.slug}`;
                            return (
                                <article key={rel.slug} className="group h-full flex flex-col bg-white rounded-[14px] border border-[#DCE5F0] overflow-hidden shadow-[0_6px_22px_rgba(18,59,104,0.06)] hover:shadow-[0_20px_44px_rgba(18,59,104,0.12)] hover:-translate-y-1 transition-all duration-300">
                                    <Link to={relPath} className="relative h-56 w-full overflow-hidden bg-white p-4 border-b border-[#EDF2F7] flex items-center justify-center">
                                        <img src={rel.image} alt={rel.imageAlt} loading="lazy" className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500" />
                                        <div className={`absolute top-0 left-0 w-12 h-12 z-10 pointer-events-none ${isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'}`} style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} aria-hidden="true" />
                                    </Link>
                                    <div className="relative px-6 pb-6 pt-0 flex flex-col flex-1 bg-white">
                                        <div className="-mt-[26px] relative z-20 w-[52px] h-[52px] rounded-full bg-white border border-[#DCE5F0] shadow-md flex items-center justify-center shrink-0" aria-hidden="true">
                                            <RelIcon className={`w-6 h-6 ${isGreen ? 'text-[#16865B]' : 'text-[#123B68]'}`} />
                                        </div>
                                        <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#123B68] leading-snug uppercase">
                                            <Link to={relPath} className="hover:text-[#16865B] transition-colors">{rel.name}</Link>
                                        </h3>
                                        <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed font-medium line-clamp-2 flex-1">{rel.shortDescription}</p>
                                        <div className="mt-5 pt-1">
                                            <Link to={relPath} className={`group/btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-[0.03em] text-white transition-all duration-300 shadow-xs min-h-[44px] ${isGreen ? 'bg-[#16865B] hover:bg-[#123B68]' : 'bg-[#123B68] hover:bg-[#16865B]'}`}>
                                                <span>Explore Products</span>
                                                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                                            </Link>
                                        </div>
                                    </div>
                                    <div className={`h-[4px] w-full shrink-0 ${isGreen ? 'bg-[#16865B]' : 'bg-[#123B68]'}`} aria-hidden="true" />
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* G. CTA */}
            <section className="py-14 sm:py-16 bg-[#F4F8FC] border-t border-[#DCE5F0]">
                <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white border border-[#DCE5F0] p-6 sm:p-10 shadow-[0_12px_36px_rgba(18,59,104,0.07)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>SOURCING &amp; QUOTATION DESK</span>
                            </div>
                            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#123B68] uppercase">
                                Need Pricing or Sourcing Support for {product.name}?
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-[#3D4E65] font-medium leading-relaxed">
                                Share your tank type, nominal dimensions, part reference, and quantity directly with our team at Sales@rexonglobal.in.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <button
                                type="button"
                                onClick={() => onRequestQuote?.(product.quoteCategory, product.name)}
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#16865B] hover:bg-[#126947] text-white text-sm sm:text-base font-bold uppercase tracking-wide transition-colors cursor-pointer min-h-[50px]"
                            >
                                <span>Request a Quote</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#DCE5F0] hover:border-[#123B68] text-[#123B68] text-sm sm:text-base font-bold uppercase tracking-wide transition-colors min-h-[50px]">
                                <span>Contact Us</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}