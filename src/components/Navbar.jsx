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

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#052459] border-t border-white/15"
          >
            <div className="px-4 py-4 space-y-1">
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
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-lg sm:text-xl font-bold uppercase tracking-wide transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#20B34B]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onQuoteClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#EAF6EE] text-[#052459] text-lg font-bold uppercase tracking-wide transition-colors cursor-pointer shadow-sm"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#073B8C]" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
