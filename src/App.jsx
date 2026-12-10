import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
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
import AboutUsPage from './pages/AboutUsPage';

function resolvePageFromLocation() {
  const path = window.location.pathname.toLowerCase();
  if (
    path === '/about' ||
    path === '/about-us' ||
    path.startsWith('/about/') ||
    window.location.hash === '#about-page'
  ) {
    return 'about';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(resolvePageFromLocation);
  const [modalState, setModalState] = useState({
    isOpen: false,
    category: '',
    mode: 'quote',
  });
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    document.title =
      currentPage === 'about'
        ? 'REXON | About Us — ISO Tank Spare Parts & Industrial Solutions'
        : 'REXON | ISO Tank Container Spare Parts & Industrial Chemicals';
  }, [currentPage]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(resolvePageFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((page, targetHash = '') => {
    if (page === 'about') {
      if (window.location.pathname !== '/about') {
        window.history.pushState({ page: 'about' }, '', '/about');
      }
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const nextUrl =
      targetHash && targetHash !== '#home' ? `/${targetHash}` : '/';
    if (window.location.pathname !== '/' || targetHash) {
      window.history.pushState({ page: 'home' }, '', nextUrl);
    }
    setCurrentPage('home');

    if (!targetHash || targetHash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetId = targetHash.replace('#', '');
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: 'smooth',
          });
        }, 60);
      });
    }
  }, []);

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
        <Navbar
          currentPage={currentPage}
          onNavigatePage={navigateTo}
          onQuoteClick={() => openQuoteModal()}
          onContactClick={openContactModal}
        />

        <main className="flex-1">
          {currentPage === 'about' ? (
            <AboutUsPage
              onNavigateHome={() => navigateTo('home', '#home')}
              onExploreProducts={() => navigateTo('home', '#products')}
              onRequestQuote={(categoryTitle) => openQuoteModal(categoryTitle)}
            />
          ) : (
            <>
              <HeroSlider onRequestQuote={() => openQuoteModal()} />
              <Marquee />
              <ProductsSection
                onEnquireProduct={(categoryTitle) => openQuoteModal(categoryTitle)}
              />
              <AboutSection />
              <WhyChooseUs />
              <IndustriesSlider />
              <ClientsSection />
              <ExportCountries />
              <CTASection
                onRequestQuote={() => openQuoteModal()}
                onContactClick={openContactModal}
              />
            </>
          )}
        </main>

        <Footer
          onContactClick={openContactModal}
          onNavigatePage={navigateTo}
        />

        {/* Integration-ready RFQ / Contact Modal */}
        <QuoteModal
          isOpen={modalState.isOpen}
          initialCategory={modalState.category}
          mode={modalState.mode}
          onClose={closeModal}
        />

        {/* Floating Back-to-Top Button */}
        <AnimatePresence>
          {showTopBtn && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#073B8C] hover:bg-[#0D7A8A] text-white shadow-lg border border-white/20 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
