import indOperatorsYardImg from '../assets/images/ind-operators-yard.webp';
import aboutStoryComponentsImg from '../assets/images/about-story-components.webp';
import aboutStoryTankImg from '../assets/images/about-story-tank.webp';
import catPrvImg from '../assets/images/cat-prv.webp';
import heroFittingsValvesImg from '../assets/images/hero-fittings-valves.webp';
import whyGaugeDetailImg from '../assets/images/why-gauge-detail.jpg';

/**
 * Verified Services Page data grounded strictly in REXON's documented
 * ISO tank product sourcing, stocked supply, sourced-to-order handling,
 * custom enquiries, and available documentation support.
 */
export const SERVICES_PAGE_DATA = {
  seo: {
    title: 'Industrial Product Sourcing & Supply Services | Rexon',
    description:
      'REXON provides industrial product sourcing support, stocked ISO tank spare supply, sourced-to-order procurement, custom enquiry handling, and product documentation support.',
  },
  hero: {
    breadcrumbLabel: 'Services',
    eyebrow: 'SOURCING & SUPPLY CAPABILITIES',
    headingAccent: 'OUR',
    headingMain: 'SERVICES',
    description:
      'Reliable product sourcing and supply support for ISO tank container spare parts, fittings, instruments, and industrial requirements.',
    image: indOperatorsYardImg,
    width: 1152,
    height: 864,
    imageAlt:
      'Unbranded stainless steel ISO tank containers staged in an intermodal container yard',
    secondaryImage: heroFittingsValvesImg,
    secondaryWidth: 1200,
    secondaryHeight: 800,
    secondaryAlt:
      'Machined 316L stainless steel ISO tank butterfly valve and bolted flanges',
    secondaryCaption: 'VALVES & FLANGE SUPPLY',
  },
  servicesSection: {
    eyebrow: 'HOW REXON SUPPORTS PROCUREMENT',
    headingAccent: 'SOURCING &',
    headingMain: 'SUPPLY CAPABILITIES',
    subtitle:
      'Practical, specification-driven B2B supply pathways tailored to ISO tank operators, commercial depots, repair workshops, and chemical logistics teams.',
    items: [
      {
        id: 'product-sourcing-support',
        number: '01',
        title: 'Product Sourcing Support',
        tag: 'SPECIFICATION MATCHING',
        description:
          'Help customers identify and source suitable ISO tank container spare parts, fittings, and related industrial products according to their requirements.',
        detail:
          'We work directly from part codes, valve brands, dimensional criteria, and material requests shared by buyers to match reliable supply options.',
        image: heroFittingsValvesImg,
        width: 1200,
        height: 800,
        imageAlt:
          'Stainless steel ISO tank container flanges, valves, and industrial connection fittings',
        tone: 'navy',
        span: 'lg:col-span-7',
      },
      {
        id: 'stocked-product-supply',
        number: '02',
        title: 'Stocked Product Supply',
        tag: 'READY CATALOGUE ITEMS',
        description:
          "Supply products available within Rexon's existing stocked product range.",
        detail:
          'Consistent availability across routinely requested sealing gaskets, bolts, connection hardware, and essential ISO tank replacement spares.',
        image: aboutStoryComponentsImg,
        width: 1024,
        height: 682,
        imageAlt:
          'Precision machined stainless steel NW sealing rings and flange components',
        tone: 'mint',
        span: 'lg:col-span-5',
      },
      {
        id: 'sourced-to-order-supply',
        number: '03',
        title: 'Sourced-to-Order Supply',
        tag: 'ENQUIRY PROCUREMENT',
        description:
          'Support customer requirements for products that need to be sourced according to specific enquiries.',
        detail:
          'Targeted sourcing coordinated against specified valve models, flange drillings, pressure/vacuum assemblies, and chemical cleaning formulations.',
        image: catPrvImg,
        width: 1024,
        height: 768,
        imageAlt:
          'Brushed stainless steel ISO tank spring-loaded Pressure Relief Valve assembly',
        tone: 'light',
        span: 'lg:col-span-4',
      },
      {
        id: 'custom-product-enquiries',
        number: '04',
        title: 'Custom Product Enquiries',
        tag: 'TAILORED QUOTATIONS',
        description:
          'Handle specific product enquiries and sourcing requirements based on the information provided by customers.',
        detail:
          'Structured RFQ handling for buyers sharing equipment drawings, tank types, photographs, and unique item specifications.',
        image: aboutStoryTankImg,
        width: 1024,
        height: 708,
        imageAlt:
          'Portable ISO tank container frame, shell, and industrial valve manifold layout',
        tone: 'dark',
        span: 'lg:col-span-4',
      },
      {
        id: 'documentation-support',
        number: '05',
        title: 'Product Information & Documentation Support',
        tag: 'TECHNICAL CLARITY',
        description:
          'Provide available product information and relevant documentation to help customers evaluate product requirements.',
        detail:
          'Assist procurement teams by supplying authorized product datasheets, Safety Data Sheets (SDS) where applicable, and material clarity prior to confirmation.',
        image: whyGaugeDetailImg,
        width: 1200,
        height: 800,
        imageAlt:
          'Internal stainless steel industrial gauge mechanism supporting documentation evaluation',
        tone: 'blue',
        span: 'lg:col-span-4',
      },
      {
        id: 'depot-technical-consultancy',
        number: '06',
        title: 'ISO Tank Depot Technical & Operations Consultancy',
        tag: 'DEPOT ADVISORY',
        description:
          'We provide end-to-end technical, engineering, and operational advisory for greenfield and existing ISO tank container depots.',
        detail:
          'From yard layout design, automated cleaning bay engineering, and Effluent Treatment Plant (ETP) planning to Maintenance & Repair (M&R) standardization and 2.5/5-year statutory test readiness, we help depot operators maximize turnaround efficiency while maintaining strict compliance with ITCO, IMDG, and environmental standards.',
        image: aboutStoryTankImg,
        width: 1024,
        height: 708,
        imageAlt:
          'ISO tank container depot yard and technical operations consultancy',
        tone: 'green',
        span: 'lg:col-span-12',
      },
    ],
  },
  industriesHeader: {
    eyebrow: 'INDUSTRIES WE SUPPORT',
    headingAccent: 'CUSTOMER SEGMENTS',
    headingMain: 'WE SERVE',
    subtitle:
      'Supporting B2B procurement across tank handling depots, fleet operators, shipping lines, workshops, and chemical service providers.',
  },
  cta: {
    eyebrow: 'SOURCING & QUOTATION DESK',
    heading: 'NEED SUPPORT WITH YOUR PRODUCT REQUIREMENTS?',
    description:
      'Share your requirements with Rexon for product sourcing and supply enquiries.',
  },
};
