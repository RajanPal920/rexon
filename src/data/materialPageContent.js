import catGasketsImg from '../assets/images/cat-gaskets.jpg';
import catFlangesImg from '../assets/images/cat-flanges.jpg';
import heroChemicalsWarehouseImg from '../assets/images/hero-chemicals-warehouse.webp';
import whyValveDetailImg from '../assets/images/why-valve-detail.jpg';

/**
 * Verified material & specification support guide derived strictly from
 * REXON Website Developer Guide (Phase 1: ISO Tank Container Spares & Chemicals).
 * No unverified temperature/pressure ratings or chemical compatibility guarantees are claimed.
 */
export const MATERIAL_PAGE_DATA = {
  breadcrumbLabel: 'Material',
  eyebrow: 'QUALITY & MATERIAL SUPPORT',
  headingAccent: 'MATERIAL &',
  headingMain: 'COMPATIBILITY GUIDE',
  intro:
    'Guidance on elastomeric sealing materials, stainless steel tank hardware, chemical safety review, and the specification details required for accurate sourcing.',
  categories: [
    {
      id: 'sealing',
      badge: 'ELASTOMERS & POLYMERS',
      title: 'Sealing & Gasket Material Options',
      image: catGasketsImg,
      imageAlt: 'PTFE, EPDM, NBR, and FKM sealing rings for ISO tank components',
      summary:
        'Available sealing material options across manlid gaskets, discharge seals, valve gaskets, steam heating seals, and flange joints (subject to category and equipment requirement).',
      materials: [
        {
          code: 'PTFE',
          name: 'Polytetrafluoroethylene (Envelope & Solid Seals)',
          usage:
            'Commonly requested for manlid seals, discharge outlet gaskets, butterfly/ball valve seats, and flange sealing where high chemical resistance is specified by the tank operator.',
        },
        {
          code: 'EPDM',
          name: 'Ethylene Propylene Diene Monomer',
          usage:
            'Elastomeric sealing option requested for steam heating connections, utility lines, and compatible fluid services where specified.',
        },
        {
          code: 'NBR',
          name: 'Nitrile Butadiene Rubber',
          usage:
            'Nitrile sealing variant available where oil- and hydrocarbon-service compatibility matches equipment maker requirements.',
        },
        {
          code: 'FKM / VITON',
          name: 'Fluoroelastomer Sealing Options',
          usage:
            'Specialized elastomer option where available for demanding chemical cargo and thermal duty confirmed against OEM guidance.',
        },
      ],
    },
    {
      id: 'metallic',
      badge: 'STRUCTURAL & FLUID HARDWARE',
      title: 'Stainless Steel Tank Fittings & Components',
      image: catFlangesImg,
      imageAlt: 'Machined stainless steel ISO tank flange spool and hardware',
      summary:
        'Structural connections, valve assemblies, siphon dip pipes, and mounting hardware designed for ISO tank container equipment maintenance.',
      materials: [
        {
          code: 'FLANGES & ADAPTERS',
          name: 'Tank Container Flanges, Reducers, Caps & Plugs',
          usage:
            'Machined connection components, camlock quick-connect fittings, and thread/flange adapters sourced to match tank port geometry.',
        },
        {
          code: 'FASTENERS',
          name: 'Bolts, Nuts, Washers & Swing-Bolt Hardware',
          usage:
            'Replacement fastening hardware supporting manway assemblies, flanged discharge joints, and inspection hatches.',
        },
        {
          code: 'INTERNAL PIPEWORK',
          name: 'Siphon Tubes, Dip Pipes & Valve Internals',
          usage:
            'Stainless steel dip pipes, internal supports, bottom outlet components, butterfly valves, and ball valve repair kits.',
        },
      ],
    },
    {
      id: 'chemicals',
      badge: 'CLEANING & SDS COMPLIANCE',
      title: 'Tank Cleaning Formulations & Safety Review',
      image: heroChemicalsWarehouseImg,
      imageAlt: 'Industrial IBC chemical cleaning containers at depot warehouse',
      summary:
        'Tank cleaning, degreasing, and cargo-specific cleaning agents supplied alongside compatibility and Safety Data Sheet (SDS) review.',
      materials: [
        {
          code: 'CARGO REVIEW',
          name: 'Cargo-Specific Cleaning Formulations',
          usage:
            'Chemicals are NOT universally compatible across tank linings or residues; product selection always follows compatibility and SDS review.',
        },
        {
          code: 'DEGREASING',
          name: 'Residue Removal & Depot Maintenance Cleaners',
          usage:
            'Formulated for controlled wash-bay degreasing and tank preparation operations under depot handling procedures.',
        },
        {
          code: 'SDS & DOCS',
          name: 'Safety Data Sheets & Technical Information',
          usage:
            'Applicable SDS and technical sheets are provided upon approval and product confirmation where authorized by the manufacturer.',
        },
      ],
    },
  ],
  checklist: {
    eyebrow: 'SPECIFICATION GUIDANCE',
    heading: 'Information to Share Before Ordering',
    subtitle:
      'Sharing clear equipment identifiers enables faster verification between customer operating conditions and equipment maker specifications.',
    image: whyValveDetailImg,
    imageAlt: 'Close-up of stainless steel flanged wafer valve assembly',
    items: [
      {
        step: '01',
        title: 'Tank Type & Equipment Identity',
        detail:
          'Specify ISO tank type (such as T11) or equipment classification and operating duty.',
      },
      {
        step: '02',
        title: 'Valve / Fitting Make & Model',
        detail:
          'Include original OEM brand, valve model, or existing part reference where available.',
      },
      {
        step: '03',
        title: 'Dimensions & Connection Standard',
        detail:
          'Confirm DN / inch nominal size, PCD / bolt pattern, thread standard, and gasket profile.',
      },
      {
        step: '04',
        title: 'Material Grade & Cargo Context',
        detail:
          'State required elastomer (PTFE, EPDM, NBR, FKM) or stainless alloy and intended cargo / cleaning media.',
      },
    ],
    disclaimer:
      'Important Notice: Final component, elastomer, and chemical selection must always be confirmed against the equipment manufacturer specifications, cargo compatibility, and actual operating pressure/temperature conditions.',
  },
};
