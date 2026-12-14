import heroFittingsValvesImg from '../assets/images/hero-fittings-valves.webp';
import heroChemicalsWarehouseImg from '../assets/images/hero-chemicals-warehouse.webp';

import catGasketsImg from '../assets/images/cat-gaskets.jpg';
import catFlangesImg from '../assets/images/cat-flanges.jpg';
import catSiphonImg from '../assets/images/cat-siphon.jpg';
import catGaugesImg from '../assets/images/cat-gauges.webp';

import collagePipeworkImg from '../assets/images/collage-pipework.jpg';

import aboutStoryTankImg from '../assets/images/about-story-tank.webp';
import aboutStoryComponentsImg from '../assets/images/about-story-components.webp';
import aboutStoryOperationsImg from '../assets/images/about-story-operations.webp';

import whyIsoTankImg from '../assets/images/why-iso-tank.webp';
import whyValveDetailImg from '../assets/images/why-valve-detail.jpg';
import whyGaugeDetailImg from '../assets/images/why-gauge-detail.jpg';

import indDepotYardImg from '../assets/images/ind-depot-yard.webp';
import indOperatorsYardImg from '../assets/images/ind-operators-yard.webp';
import indShippingPortImg from '../assets/images/ind-shipping-port.webp';
import indRepairWorkshopImg from '../assets/images/ind-repair-workshop.webp';
import indChemicalStorageImg from '../assets/images/ind-chemical-storage.webp';
import ctaTerminalImg from '../assets/images/cta-terminal.webp';

export const ABOUT_PAGE_HERO = {
  eyebrow: 'ABOUT REXON',
  headlineLines: [
    'BUILT AROUND THE',
    'NEEDS OF INDUSTRIAL',
    'SUPPLY.',
  ],
  description:
    'Rexon focuses on supplying ISO tank container spare parts, industrial fittings, valves, instruments, and cleaning chemicals tailored to practical B2B maintenance and depot operations.',
  primaryImage: whyIsoTankImg,
  primaryAlt: '20ft ISO tank container displaying manway assembly and protective steel framing',
  secondaryImage: collagePipeworkImg,
  secondaryAlt: 'Precision welded stainless steel tank container pipework assembly',
  secondaryCaption: 'STAINLESS INTERNAL HARDWARE',
};

export const ABOUT_STORY = {
  eyebrow: '01 / OUR STORY & IDENTITY',
  heading: 'Focused Supply for Global ISO Tank Operations.',
  lead:
    'Rexon focuses on supplying ISO tank container spare parts, fittings, instruments, and industrial cleaning chemicals. We support customers with product sourcing, stocked items, sourced-to-order requirements, and custom enquiries.',
  body:
    'Built for procurement teams, fleet managers, and workshop engineers, our sourcing workflow emphasizes part clarity—capturing tank configuration, nominal sizes, elastomers, and valve models cleanly so buyers can source compatible replacement hardware with confidence.',
  leadImage: {
    src: aboutStoryTankImg,
    width: 1080,
    height: 720,
    alt: 'Unbranded brushed stainless steel ISO portable tank container staged at depot operations yard',
    caption: 'ISO Tank Container Fleet Focus',
  },
  supportTop: {
    src: aboutStoryComponentsImg,
    width: 1024,
    height: 682,
    alt: 'Machined stainless steel flange seals NW50, NW25, and NW10',
    caption: 'Precision Machined Hardware',
  },
  supportBottom: {
    src: aboutStoryOperationsImg,
    width: 1080,
    height: 720,
    alt: 'Indian industrial engineering team inspecting unbranded stainless steel ISO tank discharge fittings',
    caption: 'Industrial Operations Support',
  },
};

export const ABOUT_EXPERTISE = {
  eyebrow: '02 / WHAT WE DO',
  heading: 'Six Specialized Product Areas for ISO Tank Equipment',
  subtitle:
    'Every core spare part group and cleaning chemical category structured around commercial ISO tank operation and maintenance.',
  items: [
    {
      id: 'gaskets-seals',
      index: '01',
      title: 'Gaskets & Sealing Products',
      summary:
        'Manlid and manway gaskets, top discharge and bottom outlet seals, valve gaskets, steam heating seals, and PTFE, EPDM, NBR, and FKM flange sealing components.',
      image: catGasketsImg,
      alt: 'Industrial gaskets and elastomeric seals for ISO tank closures',
      span: 'lg:col-span-7',
    },
    {
      id: 'flanges-fittings',
      index: '02',
      title: 'Flanges, Fittings & Connections',
      summary:
        'Tank container flanges, camlock quick-connect couplings, industrial adapters, reducers, caps, plugs, bolts, nuts, and fastening accessories.',
      image: catFlangesImg,
      alt: 'Stainless steel industrial flange spool and connection ring',
      span: 'lg:col-span-5',
    },
    {
      id: 'valves-parts',
      index: '03',
      title: 'Valves & Associated Parts',
      summary:
        'Bottom outlet foot-valve parts, butterfly valve and ball valve components, air line pneumatic accessories, and complete seal repair kits.',
      image: whyValveDetailImg,
      alt: 'Macro stainless steel flanged wafer valve body and internal plate',
      span: 'lg:col-span-4',
    },
    {
      id: 'siphon-tubes',
      index: '04',
      title: 'Siphon Tubes & Internal Components',
      summary:
        'Stainless steel siphon tubes, dip pipes, internal flow pipework, support brackets, and internal vessel connection fittings.',
      image: catSiphonImg,
      alt: 'Brushed stainless steel internal piping tubes',
      span: 'lg:col-span-4',
    },
    {
      id: 'instruments-gauges',
      index: '05',
      title: 'Instruments & Gauges',
      summary:
        'Industrial pressure gauges, temperature gauges and thermometers, protective housings, and gauge mounting hardware.',
      image: catGaugesImg,
      alt: 'Industrial dial pressure gauge with heavy brass connection',
      span: 'lg:col-span-4',
    },
    {
      id: 'cleaning-chemicals',
      index: '06',
      title: 'Industrial & Tank Cleaning Chemicals',
      summary:
        'Tank cleaning formulations, heavy degreasing and residue-removal supplies, and cargo-specific cleaning agents reviewed alongside safety data.',
      image: heroChemicalsWarehouseImg,
      alt: 'Industrial IBC chemical containers and storage drums in logistics yard',
      span: 'lg:col-span-12',
    },
  ],
};

export const ABOUT_APPROACH = {
  eyebrow: '03 / OUR APPROACH',
  heading: 'How We Support Industrial Procurement',
  subtitle:
    'Three clear, practical pathways tailored to ongoing maintenance schedules, equipment turnarounds, and specific sourcing briefs.',
  steps: [
    {
      number: '01',
      title: 'Stocked Items',
      summary: 'Products available through the company’s stocked supply range.',
      detail:
        'Structured availability for frequently replaced sealing products, routine fasteners, and essential tank fittings.',
    },
    {
      number: '02',
      title: 'Sourced-to-Order',
      summary: 'Products sourced according to customer requirements.',
      detail:
        'Targeted procurement coordinated against buyer dimensions, alloy specifications, connection standards, and valve models.',
    },
    {
      number: '03',
      title: 'Custom Enquiries',
      summary: 'Support for specific product and sourcing requirements.',
      detail:
        'Dedicated technical coordination when unique assemblies, drawing references, or cargo-specific cleaning requirements arise.',
    },
  ],
};

export const ABOUT_INDUSTRIES = {
  eyebrow: '04 / INDUSTRIES WE SERVE',
  heading: 'Built Around Active Tank Handling & Maintenance Sectors',
  subtitle:
    'Serving commercial procurement, depot repair, fleet servicing, and chemical logistics environments.',
  items: [
    {
      id: 'depots',
      number: '01',
      title: 'ISO Tank Depots & Cleaning Facilities',
      note: 'Routine wash-bay cleaning supplies, manlid gaskets, seals, and turnaround spares.',
      image: indDepotYardImg,
      width: 1152,
      height: 864,
      alt: 'Unbranded stainless steel ISO tank containers staged under depot cleaning gantry',
      span: 'lg:col-span-6',
    },
    {
      id: 'operators',
      number: '02',
      title: 'ISO Tank Operators & Leasing Companies',
      note: 'Consistent fleet maintenance spares, gauges, valves, and global component sourcing.',
      image: indOperatorsYardImg,
      width: 1152,
      height: 864,
      alt: 'Rows of unbranded silver stainless steel ISO tank containers staged at commercial yard',
      span: 'lg:col-span-6',
    },
    {
      id: 'shipping',
      number: '03',
      title: 'Shipping Lines & Logistics Companies',
      note: 'Intermodal tank equipment fittings, adapters, and operational maintenance consumables.',
      image: indShippingPortImg,
      width: 940,
      height: 705,
      alt: 'Deep-sea container port gantry cranes and vessel loading terminal without third-party logos',
      span: 'lg:col-span-4',
    },
    {
      id: 'workshops',
      number: '04',
      title: 'Tank Repair & Maintenance Workshops',
      note: 'Valve assemblies, flange hardware, siphon piping, and workshop overhaul kits.',
      image: indRepairWorkshopImg,
      width: 1152,
      height: 864,
      alt: 'Indian technician inspecting unbranded stainless steel ISO tank fittings in workshop bay',
      span: 'lg:col-span-4',
    },
    {
      id: 'chemical',
      number: '05',
      title: 'Chemical Logistics & Industrial Service Providers',
      note: 'Chemical-resistant PTFE/FKM sealing products and residue cleaning agents.',
      image: indChemicalStorageImg,
      width: 1152,
      height: 864,
      alt: 'Unbranded vertical stainless steel bulk chemical storage tanks and process pipework',
      span: 'lg:col-span-4',
    },
  ],
};

export const ABOUT_COMMITMENT = {
  eyebrow: '05 / OUR COMMITMENT',
  heading: 'Product Clarity, Technical Alignment & Dependable Sourcing.',
  intro:
    'Our operating philosophy centers on clear communication, technical suitability review, and straightforward customer service at every stage of an enquiry.',
  values: [
    {
      title: 'Product-Focused Sourcing',
      description:
        'Focused expertise centered around ISO tank container spares, hardware fittings, instruments, and tank care chemicals.',
    },
    {
      title: 'Clear Product Information',
      description:
        'Transparent terminology covering materials, thread standards, dimensional sizing, and equipment compatibility context.',
    },
    {
      title: 'Customer-Focused Enquiries',
      description:
        'A responsive enquiry workflow designed for buyers to share part codes, valve brands, photos, and quantity needs easily.',
    },
    {
      title: 'Technical Documentation Support',
      description:
        'Providing relevant product datasheets, safety documentation, and technical information where available.',
    },
    {
      title: 'Responsible Product Selection',
      description:
        'Encouraging confirmation against OEM specifications, media compatibility, and pressure-temperature operating conditions.',
    },
  ],
  topImage: {
    src: whyGaugeDetailImg,
    alt: 'Stainless steel internal precision gauge mechanism and calibrated mechanism',
  },
  bottomImage: {
    src: heroFittingsValvesImg,
    alt: 'Machined 316L stainless steel ISO tank butterfly valve and bolted flange assembly',
  },
};

export const ABOUT_CTA = {
  eyebrow: 'WORK WITH REXON',
  heading: "LET'S FIND THE RIGHT SOLUTION FOR YOUR REQUIREMENTS.",
  subtitle:
    'Looking for ISO tank spare parts, fittings, instruments, or industrial cleaning chemicals? Share your requirements with our team.',
  image: ctaTerminalImg,
  imageAlt: 'Commercial port logistics terminal under clear sky',
};
