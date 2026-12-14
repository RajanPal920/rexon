import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import AboutStyleHero from '../components/AboutStyleHero';
import { SectionReveal } from '../components/Reveal';
import RfqForm from '../components/RfqForm';
import {
  BRAND_IDENTITY,
  CONTACT_PLACEHOLDERS,
  MAP_LOCATION,
} from '../data/siteContent';
import heroContactDeskImg from '../assets/images/hero-contact-desk.webp';
import contactTelephoneDeskImg from '../assets/images/contact-telephone-desk.webp';

export default function ContactPage() {
  return (
    <div className="bg-white text-[#142238]">
      {/* Page Hero — Replicated About Us Split & Parallax Animation */}
      <AboutStyleHero
        breadcrumbLabel="Contact Us"
        eyebrow="PROCUREMENT & ENQUIRY DESK"
        headlineLines={[
          { text: 'CONTACT', accent: true },
          { text: 'REXON', accent: false },
        ]}
        description="Share your ISO tank spare part specifications, valve or flange references, cleaning chemical needs, or custom sourcing enquiries below."
        scrollTargetId="contact-direct"
        primaryImage={heroContactDeskImg}
        primaryAlt="Indian industrial procurement engineer reviewing stainless steel flange drawings beside unbranded ISO tank containers"
        primaryWidth={1152}
        primaryHeight={864}
        secondaryImage={contactTelephoneDeskImg}
        secondaryAlt="Unbranded corporate IP desk telephone at the REXON direct quotation desk"
        secondaryWidth={800}
        secondaryHeight={600}
        secondaryCaption="DIRECT QUOTATION DESK"
      />

      {/* Main Content: Registered Office, Official Contact Details & Form */}
      <section id="contact-direct" className="py-16 sm:py-20 bg-[#F8FAFD]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info Cards */}
            <SectionReveal className="lg:col-span-5 space-y-6">
              {/* Official Direct Phone, Email & Website Contact Card */}
              <div className="rounded-2xl bg-white border border-[#DCE5F0] p-6 sm:p-8 shadow-[0_12px_34px_rgba(18,59,104,0.07)] space-y-6">
                <div>
                  <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                    OFFICIAL CONTACT DETAILS
                  </span>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#123B68] uppercase">
                    Direct Communication
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Clickable Phone Number */}
                  <a
                    href={CONTACT_PLACEHOLDERS.phoneHref}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE5F0] hover:border-[#16865B] hover:bg-[#EAF6EF]/60 transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#123B68] group-hover:bg-[#16865B] text-white shrink-0 transition-colors">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#16865B]">
                        Phone Number
                      </span>
                      <span className="mt-1 block text-lg sm:text-xl font-bold text-[#123B68] tracking-wide">
                        {CONTACT_PLACEHOLDERS.phone}
                      </span>
                    </div>
                  </a>

                  {/* Sales Enquiries Email */}
                  <a
                    href={CONTACT_PLACEHOLDERS.salesEmailHref}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE5F0] hover:border-[#16865B] hover:bg-[#EAF6EF]/60 transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#16865B] group-hover:bg-[#123B68] text-white shrink-0 transition-colors">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#16865B]">
                        Sales Enquiries Email
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-bold text-[#123B68] break-all">
                        {CONTACT_PLACEHOLDERS.salesEmail}
                      </span>
                    </div>
                  </a>

                  {/* Management Enquiries Email */}
                  <a
                    href={CONTACT_PLACEHOLDERS.managementEmailHref}
                    className="group flex items-start gap-4 p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE5F0] hover:border-[#123B68] hover:bg-[#EDF4FC] transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#123B68] group-hover:bg-[#16865B] text-white shrink-0 transition-colors">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#16865B]">
                        Management Enquiries Email
                      </span>
                      <span className="mt-1 block text-base sm:text-lg font-bold text-[#123B68] break-all">
                        {CONTACT_PLACEHOLDERS.managementEmail}
                      </span>
                    </div>
                  </a>

                  {/* Official Website */}
                  <a
                    href={BRAND_IDENTITY.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official website ${BRAND_IDENTITY.domain}`}
                    className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-[#F4F8FC] border border-[#DCE5F0] hover:border-[#16865B] hover:bg-[#EAF6EF]/60 transition-colors"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#16865B] group-hover:bg-[#123B68] text-white shrink-0 transition-colors">
                        <Globe className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#16865B]">
                          Website
                        </span>
                        <span className="mt-1 block text-base sm:text-lg font-bold text-[#123B68] group-hover:text-[#16865B] underline decoration-[#16865B]/40 underline-offset-4 group-hover:decoration-[#16865B] transition-colors truncate">
                          {BRAND_IDENTITY.domain}
                        </span>
                      </div>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#5D708A] group-hover:text-[#16865B] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Verified Registered Address Card */}
              <div className="rounded-2xl bg-[#052459] text-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(5,36,89,0.22)]">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#6EE7B7]">
                  <Building2 className="w-4 h-4" />
                  <span>REGISTERED ENTITY &amp; ADDRESS</span>
                </div>
                <h3 className="mt-2.5 text-xl sm:text-2xl font-bold uppercase">
                  OPTIMUS INNOVATIONS IND PRIVATE LIMITED
                </h3>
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

                  <RfqForm idPrefix="contact-rfq" sourceLabel="contact-page" />
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Full-Width Location Map Section Below Form */}
      <section className="w-full bg-white border-t border-[#DCE5F0]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#16865B]">
                <MapPin className="w-4 h-4" />
                <span>LOCATION MAP</span>
              </div>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#123B68] uppercase">
                Registered Office Location
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#3D4E65] font-medium max-w-3xl leading-relaxed">
                {MAP_LOCATION.address}
              </p>
            </div>

            <a
              href={MAP_LOCATION.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#123B68] hover:bg-[#16865B] text-white text-sm font-bold uppercase tracking-wide transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="w-full border-t border-[#DCE5F0] bg-[#EDF2F7]">
          <iframe
            title="REXON Registered Office Map — Kalamboli, Navi Mumbai"
            src={MAP_LOCATION.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-[360px] sm:h-[420px] lg:h-[480px] border-0 block"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
}
