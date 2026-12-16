import { Suspense, lazy, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import Marquee from './components/Marquee';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import WhyChooseUs from './components/WhyChooseUs';
import IndustriesSlider from './components/IndustriesSlider';
import ClientsSection from './components/ClientsSection';
import ExportCountries from './components/ExportCountries';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import FloatingQuickActions from './components/FloatingQuickActions';
import { usePageSeo } from './utils/seo';

const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetailPage'));
const SubProductDetailPage = lazy(() => import('./pages/SubProductDetailPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const MaterialPage = lazy(() => import('./pages/MaterialPage'));
const CertificatePage = lazy(() => import('./pages/CertificatePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function HomePage({ onOpenQuote, onOpenContact }) {
  return (
    <>
      <HeroSlider onRequestQuote={() => onOpenQuote()} />
      <Marquee />
      <ProductsSection />
      <AboutSection />
      <WhyChooseUs />
      <IndustriesSlider />
      <ClientsSection />
      {/* <ExportCountries /> */}
      <CTASection
        onRequestQuote={() => onOpenQuote()}
        onContactClick={onOpenContact}
      />
    </>
  );
}

const ROUTE_SEO = {
  '/about': {
    title: 'REXON | About Us — ISO Tank Spare Parts & Industrial Solutions',
    description:
      'Learn about REXON, your B2B sourcing partner for ISO tank container spare parts, industrial valves, gaskets, gauges, and tank cleaning chemicals.',
  },
  '/products': {
    title: 'REXON | Our Products — ISO Tank Container Spare Parts & Chemicals',
    description:
      'Browse REXON ISO tank container spare parts including gaskets, flanges, valves, siphon tubes, gauges, PRVs, rupture disks, and cleaning chemicals.',
  },
  '/material': {
    title: 'REXON | Material & Compatibility Guide — ISO Tank Equipment',
    description:
      'Reference sealing materials (PTFE, EPDM, NBR, FKM), stainless steel fittings, and chemical cleaning SDS guidance for ISO tank equipment.',
  },
  '/certificates': {
    title: 'REXON | Certificates — Statutory GST Registration Documentation',
    description:
      'View and download official Form GST REG-06 registration documentation for REXON (Optimus Innovations Ind Private Limited).',
  },
  '/contact': {
    title: 'REXON | Contact Us — Enquiry Desk & Registered Office',
    description:
      'Contact REXON at 8369898158 or Sales@rexonglobal.in for ISO tank spare parts and chemical quotations from Kalamboli, Navi Mumbai.',
  },
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [modalState, setModalState] = useState({
    isOpen: false,
    category: '',
    productName: '',
    mode: 'quote',
  });
  const [showTopBtn, setShowTopBtn] = useState(false);

  const normalizedPath = location.pathname.toLowerCase();
  const isCustomSeoRoute =
    normalizedPath.startsWith('/product/') ||
    normalizedPath.startsWith('/sub-product/') ||
    normalizedPath.startsWith('/services');

  const matchedRouteKey = Object.keys(ROUTE_SEO).find((prefix) =>
    normalizedPath.startsWith(prefix)
  );
  const currentSeo = matchedRouteKey
    ? ROUTE_SEO[matchedRouteKey]
    : {
      title: 'REXON | ISO Tank Container Spare Parts & Industrial Chemicals',
      description:
        'REXON is your B2B sourcing partner for ISO tank container spare parts, gaskets, flanges, fittings, valves, PRVs, rupture disks, gauges, and industrial tank cleaning chemicals.',
    };

  usePageSeo({
    enabled: !isCustomSeoRoute,
    title: currentSeo.title,
    description: currentSeo.description,
    canonicalPath: normalizedPath || '/',
    ogType: 'website',
    structuredData: null,
  });

  // Preserve legacy #about-page bookmarks cleanly
  useEffect(() => {
    if (location.hash === '#about-page') {
      navigate('/about', { replace: true });
    }
  }, [location.hash, navigate]);

  // Synchronize scroll position and same-page section anchors cleanly
  useEffect(() => {
    if (location.hash && location.hash !== '#home') {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }

    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
    return undefined;
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openQuoteModal = (category = '', productName = '') => {
    setModalState({ isOpen: true, category, productName, mode: 'quote' });
  };

  const openContactModal = () => {
    setModalState({
      isOpen: true,
      category: '',
      productName: '',
      mode: 'contact',
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="min-h-screen flex flex-col bg-white text-[#142238]">
        <Navbar onQuoteClick={() => openQuoteModal()} />

        <main className="flex-1">
          <Suspense
            fallback={
              <div
                className="min-h-[65vh] bg-[#F4F8FC] flex items-center justify-center px-4"
                aria-busy="true"
                aria-label="Loading page"
              >
                <div className="w-9 h-9 rounded-full border-3 border-[#DCE5F0] border-t-[#123B68] animate-spin" />
              </div>
            }
          >
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    onOpenQuote={openQuoteModal}
                    onOpenContact={openContactModal}
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <AboutUsPage
                    onNavigateHome={() => navigate('/')}
                    onExploreProducts={() => navigate('/products')}
                    onRequestQuote={(categoryTitle) =>
                      openQuoteModal(categoryTitle)
                    }
                  />
                }
              />
              <Route path="/about-us" element={<Navigate to="/about" replace />} />
              <Route
                path="/products"
                element={
                  <ProductsPage
                    onRequestQuote={(categoryTitle, productName) =>
                      openQuoteModal(categoryTitle, productName)
                    }
                  />
                }
              />
              <Route
                path="/products/:categoryId"
                element={
                  <ProductsPage
                    onRequestQuote={(categoryTitle, productName) =>
                      openQuoteModal(categoryTitle, productName)
                    }
                  />
                }
              />
              <Route
                path="/products/*"
                element={<Navigate to="/products" replace />}
              />

              {/* Main Product Detail Page */}
              <Route
                path="/product/:slug"
                element={
                  <CategoryDetailPage
                    onRequestQuote={(categoryTitle, productName) =>
                      openQuoteModal(categoryTitle, productName)
                    }
                  />
                }
              />

              {/* Sub-Product Detail Page */}
              <Route
                path="/sub-product/:slug"
                element={
                  <SubProductDetailPage
                    onRequestQuote={(categoryTitle, productName) =>
                      openQuoteModal(categoryTitle, productName)
                    }
                  />
                }
              />

              <Route
                path="/services"
                element={
                  <ServicesPage
                    onRequestQuote={(categoryTitle, productName) =>
                      openQuoteModal(categoryTitle, productName)
                    }
                  />
                }
              />
              <Route
                path="/service"
                element={<Navigate to="/services" replace />}
              />
              <Route
                path="/material"
                element={
                  <MaterialPage
                    onRequestQuote={(categoryTitle) =>
                      openQuoteModal(categoryTitle)
                    }
                  />
                }
              />
              <Route
                path="/materials"
                element={<Navigate to="/material" replace />}
              />
              <Route
                path="/certificates"
                element={
                  <CertificatePage
                    onRequestQuote={(categoryTitle) =>
                      openQuoteModal(categoryTitle)
                    }
                  />
                }
              />
              <Route
                path="/certificate"
                element={<Navigate to="/certificates" replace />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="/contact-us"
                element={<Navigate to="/contact" replace />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        {/* Integration-ready RFQ / Quick Quote Modal */}
        <QuoteModal
          isOpen={modalState.isOpen}
          initialCategory={modalState.category}
          initialProductName={modalState.productName}
          mode={modalState.mode}
          onClose={closeModal}
        />

        {/* Persistent Floating WhatsApp, Call & Back-to-Top Controls Across All Pages */}
        <FloatingQuickActions
          showTopBtn={showTopBtn}
          onScrollTop={scrollToTop}
          onOpenContact={openContactModal}
        />
      </div>
    </MotionConfig>
  );
}