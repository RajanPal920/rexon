import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import rexonLogo from '../assets/rexon-logo.jpg';
import {
  BRAND_IDENTITY,
  CONTACT_PLACEHOLDERS,
  FOOTER_PRODUCTS,
  NAV_LINKS,
} from '../data/siteContent';

export default function Footer({ onContactClick, onNavigatePage }) {
  return (
    <footer className="bg-[#052252] text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#073B8C] via-[#0D7A8A] to-[#20B34B]" />

      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Column 01: Prominent Rexon Brand */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage?.('home', '#home');
              }}
              className="inline-block bg-white rounded-2xl px-7 py-5 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#56C7D6]"
              aria-label="REXON Homepage"
            >
              <img
                src={rexonLogo}
                alt="REXON Logo"
                className="h-20 sm:h-24 w-auto object-contain select-none"
              />
            </a>

            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-sm font-medium">
              {BRAND_IDENTITY.positioning}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] font-semibold text-[#9CC5DE]">
              Website: {BRAND_IDENTITY.domain} • ISO Tank Container
              Spares &amp; Industrial Chemicals
            </p>
          </div>

          {/* Column 02: Our Products */}
          <div className="lg:col-span-3">
            <h3 className="text-base sm:text-[17px] font-bold tracking-[0.16em] uppercase text-[#56C7D6]">
              Our Products
            </h3>
            <ul className="mt-5 space-y-3.5">
              {FOOTER_PRODUCTS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePage?.('home', item.href);
                    }}
                    className="text-[15px] sm:text-base font-semibold uppercase tracking-[0.02em] text-white/90 hover:text-white hover:translate-x-1 transition-all inline-block py-0.5 focus:outline-none focus-visible:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base sm:text-[17px] font-bold tracking-[0.16em] uppercase text-[#56C7D6]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.type === 'contact') {
                        e.preventDefault();
                        onContactClick();
                        return;
                      }
                      e.preventDefault();
                      if (link.label === 'About Us') {
                        onNavigatePage?.('about');
                      } else {
                        onNavigatePage?.('home', link.href);
                      }
                    }}
                    className="text-[15px] sm:text-base font-semibold uppercase tracking-[0.03em] text-white/90 hover:text-white hover:translate-x-1 transition-all inline-block py-0.5 focus:outline-none focus-visible:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-base sm:text-[17px] font-bold tracking-[0.16em] uppercase text-[#56C7D6]">
              Contact Information
            </h3>
            <ul className="mt-5 space-y-4 text-base sm:text-[17px] text-white/90">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#56C7D6] shrink-0 mt-0.5" />
                <span>{CONTACT_PLACEHOLDERS.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#56C7D6] shrink-0 mt-0.5" />
                <span>{CONTACT_PLACEHOLDERS.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#56C7D6] shrink-0 mt-0.5" />
                <span>{CONTACT_PLACEHOLDERS.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#56C7D6] shrink-0 mt-0.5" />
                <span>{CONTACT_PLACEHOLDERS.whatsapp}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Policy Placeholders */}
        <div className="mt-16 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/75">
          <p>
            &copy; {BRAND_IDENTITY.copyrightYear} {BRAND_IDENTITY.name}. All
            rights reserved.
          </p>

          <div className="flex items-center gap-7">
            <a
              href="#home"
              title="Privacy Policy page planned for Phase 2"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#home"
              title="Terms of Use page planned for Phase 2"
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
