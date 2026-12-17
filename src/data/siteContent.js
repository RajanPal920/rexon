import heroIsoTerminalImg from '../assets/images/hero-iso-terminal.webp';
import heroFittingsValvesImg from '../assets/images/hero-fittings-valves.webp';
import heroIndiaMaintenanceImg from '../assets/images/hero-india-maintenance.webp';
import heroChemicalsWarehouseImg from '../assets/images/hero-chemicals-warehouse.webp';

import catGasketsImg from '../assets/images/cat-gaskets.jpg';
import catFlangesImg from '../assets/images/cat-flanges.jpg';
import catValvesImg from '../assets/images/cat-valves.jpg';
import catSiphonImg from '../assets/images/cat-siphon.jpg';
import catGaugesImg from '../assets/images/cat-gauges.webp';
import catChemicalsImg from '../assets/images/cat-chemicals.jpg';
import catPrvImg from '../assets/images/cat-prv.webp';
import catRuptureDisksImg from '../assets/images/cat-rupture-disks.webp';
import wearTearCategoryImg from '../assets/products/wear-tear/wear-tear-category.webp';

import collageIsoTankImg from '../assets/images/collage-iso-tank.webp';
import collagePipeworkImg from '../assets/images/collage-pipework.jpg';

import whyIsoTankImg from '../assets/images/why-iso-tank.webp';
import whyValveDetailImg from '../assets/images/why-valve-detail.jpg';
import whyGaugeDetailImg from '../assets/images/why-gauge-detail.jpg';

import indDepotsImg from '../assets/images/ind-depots.webp';
import indOperatorsImg from '../assets/images/why-iso-tank.webp';
import indShippingImg from '../assets/images/ind-shipping-port.webp';
import indWorkshopsImg from '../assets/images/ind-repair-workshop.webp';
import indChemicalLogisticsImg from '../assets/images/ind-chemical-logistics.webp';

import ctaTerminalImg from '../assets/images/cta-terminal.webp';

/**
 * REXON HOMEPAGE CONTENT (DERIVED FROM REXON WEBSITE DEVELOPER GUIDE v1.1)
 * -------------------------------------------------------------------------
 * Phase 1 Focus: ISO Tank Container Spare Parts & Industrial Chemicals.
 * Structured for future Dry Container and Reefer Container expansion.
 */

export const BRAND_IDENTITY = {
  name: 'REXON',
  domain: 'rexonglobal.in',
  websiteUrl: 'https://rexonglobal.in',
  positioning:
    'Your Sourcing Partner for ISO Tank Container Spares, Fittings, Instruments & Maintenance Chemicals.',
  copyrightYear: new Date().getFullYear(),
};

export const NAV_LINKS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'About Us', to: '/about', type: 'route' },
  { label: 'Products', to: '/products', type: 'route' },
  { label: 'Services', to: '/services', type: 'route' },
  { label: 'Certificates', to: '/certificates', type: 'route' },
  { label: 'Contact Us', to: '/contact', type: 'route' },
];

export const HERO_SLIDES = [
  {
    id: 'slide-iso-solutions',
    number: '01',
    eyebrow: '01 / ISO TANK SOLUTIONS',
    categoryTag: 'TERMINAL LOGISTICS • ISO TANK',
    headline: 'Reliable Solutions for ISO Tank Industries',
    headlineLines: ['Reliable Solutions', 'for ISO Tank', 'Industries'],
    description:
      'Your sourcing partner for ISO tank container spare parts, fittings and industrial maintenance solutions.',
    image: heroIsoTerminalImg,
    imageAlt:
      'Unbranded brushed stainless steel ISO tank containers stacked at a commercial port logistics terminal',
    detailImage: heroIndiaMaintenanceImg,
    detailAlt:
      'Indian technicians inspecting unbranded stainless steel ISO tank discharge valve fittings',
    detailLabel: 'DEPOT & FLEET SUPPORT',
  },
  {
    id: 'slide-fittings-connections',
    number: '02',
    eyebrow: '02 / INDUSTRIAL FITTINGS & CONNECTIONS',
    categoryTag: 'STAINLESS HARDWARE • F316',
    headline: 'Precision in Every Connection',
    headlineLines: ['Precision in', 'Every Connection'],
    description:
      'Explore industrial fittings and components designed for ISO tank container applications.',
    image: heroFittingsValvesImg,
    imageAlt: 'Close-up of stainless steel tank fittings, flanges, and industrial connections',
    detailImage: catFlangesImg,
    detailAlt: 'Machined stainless steel flange spool and gasket ring',
    detailLabel: 'FLANGES & COUPLINGS',
  },
  {
    id: 'slide-valves-instrumentation',
    number: '03',
    eyebrow: '03 / VALVES & INSTRUMENTATION',
    categoryTag: 'VALVES & GAUGES • PRECISION',
    headline: 'Components That Keep Industries Moving',
    headlineLines: ['Components That', 'Keep Industries', 'Moving'],
    description:
      'Discover essential valves, instruments and replacement components for tank equipment.',
    image: catGaugesImg,
    imageAlt: 'Industrial pressure gauge instrumentation for tank container monitoring',
    detailImage: whyValveDetailImg,
    detailAlt: 'Macro stainless steel check valve and flanged seat assembly',
    detailLabel: 'VALVES & GAUGES',
  },
  {
    id: 'slide-cleaning-maintenance',
    number: '04',
    eyebrow: '04 / CLEANING & MAINTENANCE',
    categoryTag: 'CHEMICALS & CARE • INDUSTRIAL',
    headline: 'Supporting Every Stage of Maintenance',
    headlineLines: ['Supporting Every', 'Stage of', 'Maintenance'],
    description:
      'Source tank cleaning chemicals and maintenance supplies for industrial requirements.',
    image: heroChemicalsWarehouseImg,
    imageAlt: 'Unbranded blue HDPE industrial chemical drums stacked on warehouse pallets',
    detailImage: catGasketsImg,
    detailAlt: 'Industrial sealing gaskets, PTFE rings, and elastomeric seals',
    detailLabel: 'CHEMICALS & SEALS',
  },
];

export const MARQUEE_KEYWORDS = [
  'ISO TANK SPARE PARTS',
  'INDUSTRIAL FITTINGS',
  'VALVES & CONNECTIONS',
  'GASKETS & SEALS',
  'PRESSURE & TEMPERATURE GAUGES',
  'TANK CLEANING CHEMICALS',
  'INDUSTRIAL MAINTENANCE SOLUTIONS',
];

export const PRODUCTS_SECTION = {
  eyebrow: 'PHASE 1 CATALOGUE • ISO TANK',
  heading: 'Our Products',
  subtitle:
    'Explore our comprehensive range of ISO tank container spare parts, industrial fittings, instruments and maintenance solutions.',
  disclaimer:
    'Starting Phase 1 ISO tank catalogue structure. Final component selection and chemical suitability must be confirmed against equipment maker specifications and operating conditions.',
  items: [
    {
      id: 'gaskets-seals',
      slug: 'gaskets-sealing-products-suppliers-in-mumbai',
      code: 'CAT 01',
      title: 'Gaskets & Sealing Products',
      shortDescription:
        'Manlid and manway gaskets, valve seals, steam heating gaskets, and flange sealing rings across PTFE, EPDM, NBR, and FKM material options.',
      image: catGasketsImg,
      imageAlt: 'Industrial gaskets, seals, and elastomeric O-rings for tank equipment',
      subcategories: [
        'Manlid / manway gaskets',
        'Top discharge and bottom outlet gaskets',
        'Butterfly valve gaskets',
        'Ball valve and foot-valve gaskets',
        'Steam heating / heating coil gaskets',
        'Flange gaskets (PTFE, EPDM, NBR, Viton / FKM where available)',
      ],
    },
    {
      id: 'flanges-fittings',
      slug: 'flanges-fittings-connections-suppliers-in-mumbai',
      code: 'CAT 02',
      title: 'Flanges, Fittings & Connections',
      shortDescription:
        'Tank container flanges, adapters, couplings, camlock quick-connect fittings, bolts, nuts, reducers, caps, and connection accessories.',
      image: catFlangesImg,
      imageAlt: 'Stainless steel flanges, pipe spool, and metallic connection ring',
      subcategories: [
        'Tank container flanges',
        'Adapters and couplings',
        'Camlock / quick-connect fittings',
        'Bolts, nuts, washers and fasteners',
        'Reducers, caps, plugs and connection accessories',
      ],
    },
    {
      id: 'valves-parts',
      slug: 'valves-associated-parts-suppliers-in-mumbai',
      code: 'CAT 03',
      title: 'Valves & Associated Parts',
      shortDescription:
        'Bottom outlet valve parts, butterfly valve assemblies, ball valve components, air line pneumatic accessories, and valve repair kits.',
      image: catValvesImg,
      imageAlt: 'Stainless steel industrial ball valves and valve hardware',
      subcategories: [
        'Bottom outlet valve parts',
        'Butterfly valve parts',
        'Ball valve parts',
        'Air line / pneumatic accessories',
        'Valve repair kits and seals',
      ],
    },
    {
      id: 'siphon-tubes',
      slug: 'siphon-tubes-internal-components-suppliers-in-mumbai',
      code: 'CAT 04',
      title: 'Siphon Tubes & Internal Components',
      shortDescription:
        'Stainless steel siphon tubes, dip pipes, internal pipework, tube connections, supports, and tank-internal replacement parts.',
      image: catSiphonImg,
      imageAlt: 'Polished stainless steel tubes and internal tank pipework sections',
      subcategories: [
        'Siphon tubes and dip pipes',
        'Internal pipework and fittings',
        'Tube connections, supports and related components',
      ],
    },
    {
      id: 'instruments-gauges',
      slug: 'instruments-gauges-suppliers-in-mumbai',
      code: 'CAT 05',
      title: 'Instruments & Gauges',
      shortDescription:
        'Industrial pressure gauges, temperature gauges and thermometers, protective gauge accessories, and instrument connection hardware.',
      image: catGaugesImg,
      imageAlt: 'Industrial analog dial pressure gauge with threaded brass connection',
      subcategories: [
        'Temperature gauges / thermometers',
        'Pressure gauges',
        'Gauge accessories and protective fittings',
        'Instrument connection parts',
      ],
    },
    {
      id: 'cleaning-chemicals',
      slug: 'industrial-tank-cleaning-chemicals-suppliers-in-mumbai',
      code: 'CAT 06',
      title: 'Industrial & Tank Cleaning Chemicals',
      shortDescription:
        'Tank cleaning chemicals, degreasing and residue-removal products, and cargo-specific cleaning formulations with safety review.',
      image: catChemicalsImg,
      imageAlt: 'Industrial IBC chemical containers prepared for maintenance supply',
      subcategories: [
        'Tank cleaning chemicals',
        'Degreasing and residue-removal products',
        'Specialty cleaning formulations',
        'Cargo-specific cleaning products (subject to compatibility and SDS review)',
      ],
    },
    {
      id: 'prv-valves',
      slug: 'pressure-relief-valve-suppliers-in-mumbai',
      code: 'CAT 07',
      title: 'PRV (Pressure Relief Valve)',
      shortDescription:
        'Stainless steel spring-loaded pressure and vacuum relief valves, relief assemblies, flame arrestor gauze options, and maintenance kits for ISO tank containers.',
      image: catPrvImg,
      imageAlt:
        'Brushed 316 stainless steel ISO tank spring-loaded Pressure Relief Valve (PRV)',
      subcategories: [
        'Spring-loaded pressure & vacuum relief valves',
        'Super-maxi / standard tank relief assemblies',
        'Flame arrestor gauze & protective accessories',
        'Relief valve springs, seals & service repair kits',
      ],
    },
    {
      id: 'rupture-disks',
      slug: 'rupture-disks-suppliers-in-mumbai',
      code: 'CAT 08',
      title: 'Rupture Disks',
      shortDescription:
        'Metallic bursting discs, machined mounting holders, and PTFE / elastomeric sealing gaskets engineered for ISO tank container overpressure protection.',
      image: catRuptureDisksImg,
      imageAlt:
        'Stainless steel scored Rupture Disks with PTFE sealing gasket and holder flange',
      subcategories: [
        'Metallic bursting / rupture discs',
        'Pre-assembled rupture discs with PTFE gaskets',
        'Disc mounting holders & telltale accessories',
        'Replacement gaskets & seals for PRV combinations',
      ],
    },
    {
      id: 'wear-and-tear',
      slug: 'wear-and-tear-suppliers-in-mumbai',
      code: 'CAT 09',
      title: 'Wear & Tear',
      shortDescription:
        'ISO tank container wear and tear consumables, protective coatings, insulation, fasteners, rivets, structural frame profiles, corner castings, FRP cladding, and pipe bends.',
      image: wearTearCategoryImg,
      imageAlt:
        'Stainless steel fasteners, rivets, welding rods, grinding wheel, and pipe bend fittings for ISO tank wear and tear maintenance',
      subcategories: [
        'Paint',
        'Scrubber',
        'Welding Rod',
        'RFID Seal Provision',
        'Insulation',
        'Rivets',
        'Fasteners',
        'Grinding Wheel',
        'SS Tie Rod',
        'Frame Material',
        'Casting',
        'Decals & Logo',
        'FRP Cladding',
        'Bends',
        'Bending',
        'Safety Shoes',
        'Safety Gloves',
        'Boiler Suit',
      ],
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'ABOUT US',
  heading: 'About Rexon',
  lead:
    'Rexon is a B2B industrial supplier specializing in ISO tank container spare parts, fittings, instruments, and industrial tank cleaning and maintenance chemicals.',
  body:
    'Designed around the practical procurement needs of depots, operators, and workshops, our sourcing approach helps industrial buyers communicate exact specifications, part references, and compatibility requirements to receive targeted product quotations.',
  supplyModel: [
    {
      title: 'Product-Focused Supply',
      detail: 'Stocked essentials, sourced-to-order items, and custom requirement enquiries for ISO tank operations.',
    },
    {
      title: 'Specification & Compatibility Clarity',
      detail: 'Structured assistance capturing tank type, valve make or model, dimensions, materials, and part codes.',
    },
    {
      title: 'Built for Container Expansion',
      detail: 'Phase 1 prioritizes ISO tank spares and chemicals, with architecture prepared for future Dry Box and Reefer lines.',
    },
  ],
  collage: {
    primary: {
      src: collageIsoTankImg,
      alt: 'ISO tank container showing structural frame, walkway, and discharge access',
      caption: 'ISO Tank Equipment Focus',
    },
    secondaryTop: {
      src: heroFittingsValvesImg,
      alt: 'Stainless steel ISO tank fittings, flanges, and precision valves',
      caption: 'Valves & Machined Fittings',
    },
    secondaryBottom: {
      src: collagePipeworkImg,
      alt: 'Welded stainless steel internal pipework and bent tube assemblies',
      caption: 'Stainless Pipework & Fittings',
    },
  },
};

export const WHY_CHOOSE_DATA = {
  eyebrow: 'WHY REXON',
  heading: 'Why Choose Rexon?',
  subtitle:
    'Reliable sourcing support and a product-focused approach for ISO tank container requirements.',
  points: [
    {
      number: '01',
      icon: 'Package',
      title: 'Comprehensive Product Range',
      description:
        'ISO tank container spare parts, fittings, valves, instruments and maintenance chemicals.',
    },
    {
      number: '02',
      icon: 'SearchCheck',
      title: 'Product Sourcing Support',
      description:
        'Support for identifying and sourcing suitable products based on customer requirements.',
    },
    {
      number: '03',
      icon: 'SlidersHorizontal',
      title: 'Specification Assistance',
      description:
        'Help customers communicate product dimensions, material requirements, part numbers and equipment details.',
    },
    {
      number: '04',
      icon: 'FileText',
      title: 'Product Documentation',
      description:
        'Provide relevant product documentation and technical information where available.',
    },
    {
      number: '05',
      icon: 'ClipboardCheck',
      title: 'Customer-Focused Enquiries',
      description:
        'A straightforward enquiry process to help customers communicate their product and sourcing requirements.',
    },
  ],
  collage: {
    main: {
      src: whyIsoTankImg,
      alt: '20ft ISO tank container with bolted manway cover and stainless shell',
    },
    topRight: {
      src: whyValveDetailImg,
      alt: 'Close-up of stainless steel industrial wafer valve and serrated flange face',
    },
    bottomRight: {
      src: whyGaugeDetailImg,
      alt: 'Internal stainless steel Bourdon tube assembly inside pressure gauge',
    },
  },
};

export const INDUSTRIES_DATA = {
  eyebrow: 'INDUSTRIES WE SERVE',
  heading: 'Built for ISO Tank Operations & Logistics',
  subtitle:
    'Supporting procurement and maintenance teams across tank container handling, repair, and chemical transport workflows.',
  items: [
    {
      id: 'depots-cleaning',
      code: '01',
      title: 'ISO Tank Depots & Cleaning Facilities',
      image: indDepotsImg,
      imageAlt: 'ISO tank container positioned at logistics depot yard',
    },
    {
      id: 'operators-leasing',
      code: '02',
      title: 'ISO Tank Operators & Leasing Companies',
      image: indOperatorsImg,
      imageAlt: '20ft ISO tank container fleet equipment on depot yard',
    },
    {
      id: 'shipping-logistics',
      code: '03',
      title: 'Shipping Lines & Logistics Companies',
      image: indShippingImg,
      imageAlt: 'Container shipping port terminal with gantry cranes and vessels',
    },
    {
      id: 'repair-workshops',
      code: '04',
      title: 'Tank Repair & Maintenance Workshops',
      image: indWorkshopsImg,
      imageAlt:
        'Indian engineer inspecting stainless steel ISO tank manway and valve assembly inside workshop',
    },
    {
      id: 'chemical-logistics',
      code: '05',
      title: 'Chemical Logistics & Industrial Service Providers',
      image: indChemicalLogisticsImg,
      imageAlt: 'Stainless steel chemical processing facility and industrial overhead pipework',
    },
  ],
};

export const CTA_DATA = {
  eyebrow: 'REQUEST A QUOTATION',
  heading: 'Looking for Reliable ISO Tank Spare Parts?',
  subtitle:
    'Share your product requirements with us and let our team assist you with suitable sourcing options.',
  image: ctaTerminalImg,
  imageAlt: 'Container logistics terminal cranes and cargo yard under clear daylight',
};

export const CONTACT_PLACEHOLDERS = {
  address:
    'Shop No 2, Ground floor, Sudarshan Villa, Plot No A-60, Sector 13, Near Maharashtra school, Kalamboli, Navi Mumbai, Raigad, Maharashtra - 410218',
  phone: '8369898158',
  phoneHref: 'tel:8369898158',
  salesEmail: 'Sales@rexonglobal.in',
  salesEmailHref: 'mailto:Sales@rexonglobal.in',
  managementEmail: 'Management@rexonglobal.in',
  managementEmailHref: 'mailto:Management@rexonglobal.in',
  email: 'Sales@rexonglobal.in • Management@rexonglobal.in',
  whatsapp: '8369898158',
};

export const MAP_LOCATION = {
  address: CONTACT_PLACEHOLDERS.address,
  embedUrl:
    'https://maps.google.com/maps?q=Sudarshan+Villa+Plot+No+A-60+Sector+13+Kalamboli+Navi+Mumbai+Maharashtra+410218&t=&z=16&ie=UTF8&iwloc=&output=embed',
  openUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No+2+Ground+floor+Sudarshan+Villa+Plot+No+A-60+Sector+13+Kalamboli+Navi+Mumbai+Maharashtra+410218',
};

export const QUICK_CONTACT_CHANNELS = {
  phoneHref: 'tel:8369898158',
  phoneDisplay: '8369898158',
  whatsappHref:
    'https://wa.me/918369898158?text=Hello%20REXON%20Team%2C%20I%20would%20like%20to%20enquire%20about%20ISO%20tank%20container%20spare%20parts%20or%20industrial%20chemicals.',
  whatsappDisplay: '8369898158',
};

export const FOOTER_PRODUCTS = PRODUCTS_SECTION.items.map((item) => ({
  label: item.title,
  to: `/product/${item.slug}`,
}));
