import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Globe,
  Home,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { INDUSTRIAL_EASE, SectionReveal } from '../components/Reveal';
import RfqForm from '../components/RfqForm';
import { BRAND_IDENTITY, CONTACT_PLACEHOLDERS } from '../data/siteContent';

export default function ContactPage() {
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
              Contact Us
            </span>
          </motion.nav>

          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#16865B]">
              <span className="h-[3px] w-7 rounded-full bg-[#16865B]" />
              <span>PROCUREMENT &amp; ENQUIRY DESK</span>
            </div>

            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.02em] leading-[1.06] uppercase">
              <span className="text-[#16865B]">CONTACT </span>
              <span className="text-[#123B68]">REXON</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl text-[#3D4E65] leading-relaxed font-medium">
              Share your ISO tank spare part specifications, valve or flange
              references, cleaning chemical needs, or custom sourcing enquiries
              below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Registered Office & Form */}
      <section className="py-16 sm:py-20 bg-[#F8FAFD]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info Cards */}
            <SectionReveal className="lg:col-span-5 space-y-6">
              {/* Verified Registered Address Card */}
              <div className="rounded-2xl bg-[#052459] text-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(5,36,89,0.22)]">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#6EE7B7]">
                  <Building2 className="w-4 h-4" />
                  <span>REGISTERED ENTITY &amp; ADDRESS</span>
                </div>
                <h2 className="mt-2.5 text-xl sm:text-2xl font-bold uppercase">
                  OPTIMUS INNOVATIONS IND PRIVATE LIMITED
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#D4E2F4] leading-relaxed font-medium">
                  Shop No 2, Ground floor, Sudarshan Villa, Plot No A-60, Sector
                  13, Near Maharashtra school, Kalamboli, Navi Mumbai, Raigad,
                  Maharashtra - 410218
                </p>

                <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-mono text-[#9CC5DE]">
                    GSTIN: 27AAECO6612K1Z9
                  </span>
                  <Link
                    to="/certificates"
                    className="inline-flex items-center gap-1 font-bold text-[#6EE7B7] hover:text-white transition-colors"
                  >
                    <span>View Certificate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Direct Communication Channels */}
              <div className="rounded-2xl bg-white border border-[#DCE5F0] p-6 sm:p-7 shadow-[0_10px_28px_rgba(18,59,104,0.06)] space-y-5">
                <h3 className="text-lg sm:text-xl font-bold text-[#123B68] uppercase">
                  Communication Channels
                </h3>
                <ul className="space-y-4 text-sm sm:text-base text-[#3D4E65] font-medium">
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#16865B] shrink-0 mt-0.5" />
                    <span>{CONTACT_PLACEHOLDERS.phone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#16865B] shrink-0 mt-0.5" />
                    <span>{CONTACT_PLACEHOLDERS.email}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-[#16865B] shrink-0 mt-0.5" />
                    <span>{CONTACT_PLACEHOLDERS.whatsapp}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-[#16865B] shrink-0 mt-0.5" />
                    <span>Website: {BRAND_IDENTITY.domain}</span>
                  </li>
                </ul>
              </div>
            </SectionReveal>

            {/* Right Enquiry Form */}
            <SectionReveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#DCE5F0] shadow-[0_16px_42px_rgba(18,59,104,0.08)] overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#073B8C] via-[#0D7A8A] to-[#20B34B]" />
                <div className="p-6 sm:p-8">
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                    REQUEST FOR QUOTE &amp; GENERAL ENQUIRY
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#123B68] uppercase">
                    Send Your Requirement
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-[#3D4E65] font-medium">
                    Include part code, valve model, nominal dimensions,
                    material, and quantity where known.
                  </p>

                  <RfqForm idPrefix="contact-rfq" />
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
