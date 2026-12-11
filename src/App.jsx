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

const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const MaterialPage = lazy(() => import('./pages/MaterialPage'));
const CertificatePage = lazy(() => import('./pages/CertificatePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function HomePage({ onOpenQuote, onOpenContact }) {
  return (
    <>
      <HeroSlider onRequestQuote={() => onOpenQuote()} />
      <Marquee />
      <ProductsSection
        onEnquireProduct={(categoryTitle) => onOpenQuote(categoryTitle)}
      />
      <AboutSection />
      <WhyChooseUs />
      <IndustriesSlider />
      <ClientsSection />
      <ExportCountries />
      <CTASection
        onRequestQuote={() => onOpenQuote()}
        onContactClick={onOpenContact}
      />
    </>
  );
}

const ROUTE_TITLES = {
  '/about': 'REXON | About Us — ISO Tank Spare Parts & Industrial Solutions',
  '/products': 'REXON | Our Products — ISO Tank Container Spare Parts & Chemicals',
  '/material': 'REXON | Material & Compatibility Guide — ISO Tank Equipment',
  '/certificates':
    'REXON | Certificates — Statutory GST Registration Documentation',
  '/contact': 'REXON | Contact Us — Enquiry Desk & Registered Office',
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [modalState, setModalState] = useState({
    isOpen: false,
    category: '',
    mode: 'quote',
  });
  const [showTopBtn, setShowTopBtn] = useState(false);

  const normalizedPath = location.pathname.toLowerCase();

  // Preserve legacy #about-page bookmarks cleanly
  useEffect(() => {
    if (location.hash === '#about-page') {
      navigate('/about', { replace: true });
    }
  }, [location.hash, navigate]);

  // Keep browser tab titles aligned with active route
  useEffect(() => {
    const matchedPrefix = Object.keys(ROUTE_TITLES).find((prefix) =>
      normalizedPath.startsWith(prefix)
    );
    document.title = matchedPrefix
      ? ROUTE_TITLES[matchedPrefix]
      : 'REXON | ISO Tank Container Spare Parts & Industrial Chemicals';
  }, [normalizedPath]);

  // Synchronize scroll position and same-page section anchors cleanly
  useEffect(() => {
    if (location.hash && location.hash !== '#home') {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openQuoteModal = (category = '') => {
    setModalState({ isOpen: true, category, mode: 'quote' });
  };

  const openContactModal = () => {
    setModalState({ isOpen: true, category: '', mode: 'contact' });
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
                    onRequestQuote={(categoryTitle) =>
                      openQuoteModal(categoryTitle)
                    }
                  />
                }
              />
              <Route
                path="/products/*"
                element={<Navigate to="/products" replace />}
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
