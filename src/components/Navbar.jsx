import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Info, Menu, X } from 'lucide-react';
import rexonLogo from '../assets/rexon-logo.jpg';
import { NAV_LINKS } from '../data/siteContent';

export default function Navbar({
  currentPage = 'home',
  onNavigatePage,
  onQuoteClick,
  onContactClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('#home');
  const [phaseNotice, setPhaseNotice] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveNav('#about');
      return undefined;
    }

    const sectionIds = [
      'home',
      'products',
      'about',
      'why-rexon',
      'industries',
      'cta',
    ];
    const observers = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [currentPage]);

  useEffect(() => {
    if (!phaseNotice) return undefined;
    const t = setTimeout(() => setPhaseNotice(''), 4000);
    return () => clearTimeout(t);
  }, [phaseNotice]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleItemClick = (e, link) => {
    setMobileOpen(false);
    if (link.type === 'contact') {
      e.preventDefault();
      onContactClick();
      return;
    }
    if (link.label === 'About Us') {
      e.preventDefault();
      onNavigatePage?.('about');
      setActiveNav('#about');
      return;
    }
    if (link.label === 'Home') {
      e.preventDefault();
      onNavigatePage?.('home', '#home');
      setActiveNav('#home');
      return;
    }
    if (link.type === 'future-page') {
      setPhaseNotice(link.note);
    }
    if (currentPage !== 'home') {
      e.preventDefault();
      onNavigatePage?.('home', link.href);
    }
    setActiveNav(link.href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-[#052459] transition-shadow duration-300 border-b border-white/15 ${
          scrolled
            ? 'shadow-[0_10px_30px_rgba(4,22,58,0.28)]'
            : 'shadow-[0_4px_16px_rgba(4,22,58,0.12)]'
        }`}
      >
      <div className="relative w-full h-[80px] sm:h-[88px] lg:h-[96px] flex items-center justify-between">
        {/* Left Side: White Logo Zone with Sharp Diagonal Right Cut */}
        <div className="rexon-navbar-logo-zone relative z-10 h-full bg-white flex items-center pl-4 sm:pl-8 lg:pl-8 xl:pl-14 pr-14 sm:pr-20 lg:pr-20 xl:pr-28 shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePage?.('home', '#home');
              setActiveNav('#home');
            }}
            className="flex items-center shrink-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] rounded-lg"
            aria-label="REXON Corporate Homepage"
          >
            <img
              src={rexonLogo}
              alt="REXON Logo"
              className="h-12 sm:h-14 lg:h-[64px] xl:h-[74px] w-auto object-contain select-none"
            />
          </a>
        </div>

        {/* Right Side: Continuous Dark Navy Blue Navigation Area */}
        <div className="flex-1 min-w-0 h-full flex items-center justify-end lg:justify-between pl-2 sm:pl-4 lg:pl-4 xl:pl-8 pr-4 sm:pr-8 lg:pr-6 xl:pr-12">
          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center lg:mx-auto gap-4 xl:gap-7 2xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPage === 'about'
                  ? link.label === 'About Us'
                  : link.type === 'section' && activeNav === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleItemClick(e, link)}
                  className={`group relative py-2.5 text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold tracking-[0.04em] uppercase transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded ${
                    isActive
                      ? 'text-white'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[3px] rounded-full transition-transform duration-200 origin-left ${
                      isActive
                        ? 'bg-[#20B34B] scale-x-100'
                        : 'bg-[#20B34B] scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Extreme-Right Get Quote CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onQuoteClick}
              className="hidden lg:inline-flex items-center gap-2 px-6 xl:px-7 py-3 rounded-full bg-white hover:bg-[#EAF6EE] text-[#052459] text-[15px] xl:text-[17px] font-bold uppercase tracking-[0.04em] transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(255,255,255,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#052459]"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-4 h-4 xl:w-5 xl:h-5 text-[#073B8C]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Phase-2 Future Page Notice */}
      <AnimatePresence>
        {phaseNotice && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="bg-[#073B8C] border-t border-white/15 text-white text-xs sm:text-sm py-2.5 px-4 sm:px-8"
            role="status"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-[#20B34B] shrink-0" />
                <span>{phaseNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setPhaseNotice('')}
                className="text-white/80 hover:text-white cursor-pointer"
                aria-label="Dismiss notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </header>

      {/* Off-Canvas Mobile Side Navigation Drawer (Right-to-Left) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[60] lg:hidden bg-[#041634]/65 backdrop-blur-[2px] cursor-pointer"
            aria-hidden="true"
          />
        )}

        {mobileOpen && (
          <motion.nav
            key="mobile-drawer-panel"
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 z-[70] lg:hidden h-[100dvh] w-[84vw] max-w-[360px] bg-[#052459] border-l border-white/15 shadow-[-16px_0_48px_rgba(4,22,58,0.45)] flex flex-col"
          >
              {/* Drawer Top Header with Logo & Close (X) Button */}
              <div className="flex items-center justify-between gap-3 px-5 py-4 bg-white border-b-[3px] border-[#20B34B]">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavigatePage?.('home', '#home');
                    setActiveNav('#home');
                  }}
                  className="inline-flex items-center py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#073B8C] rounded"
                  aria-label="REXON Homepage"
                >
                  <img
                    src={rexonLogo}
                    alt="REXON Logo"
                    className="h-11 w-auto object-contain select-none"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#052459] hover:bg-[#16865B] text-white transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#052459] focus-visible:ring-offset-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tap-Friendly Navigation Links */}
              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    currentPage === 'about'
                      ? link.label === 'About Us'
                      : link.type === 'section' && activeNav === link.href;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleItemClick(e, link)}
                      className={`flex items-center justify-between px-4 py-4 rounded-xl text-lg font-bold uppercase tracking-wide transition-colors ${
                        isActive
                          ? 'bg-white/15 text-white border-l-4 border-[#20B34B]'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="w-2.5 h-2.5 rounded-full bg-[#20B34B] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Drawer Bottom CTA */}
              <div className="p-5 border-t border-white/15 bg-[#041D48] shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onQuoteClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white hover:bg-[#EAF6EE] text-[#052459] text-base font-bold uppercase tracking-wide transition-colors cursor-pointer shadow-sm"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#16865B]" />
                </button>
              </div>
            </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
