import catGasketsImg from '../assets/images/cat-gaskets.jpg';
import catFlangesImg from '../assets/images/cat-flanges.jpg';
import catValvesImg from '../assets/images/cat-valves.jpg';
import catSiphonImg from '../assets/images/cat-siphon.jpg';
import catGaugesImg from '../assets/images/cat-gauges.webp';
import catChemicalsImg from '../assets/images/cat-chemicals.jpg';
import catPrvImg from '../assets/images/cat-prv.webp';
import catRuptureDisksImg from '../assets/images/cat-rupture-disks.webp';
import heroFittingsValvesImg from '../assets/images/hero-fittings-valves.webp';
import heroChemicalsWarehouseImg from '../assets/images/hero-chemicals-warehouse.webp';
import whyValveDetailImg from '../assets/images/why-valve-detail.jpg';
import whyGaugeDetailImg from '../assets/images/why-gauge-detail.jpg';
import collagePipeworkImg from '../assets/images/collage-pipework.jpg';
import temperatureGaugeRexonImg from '../assets/products/gauges/temperature-gauge-rexon.webp';
import wearTearCategoryImg from '../assets/products/wear-tear/wear-tear-category.webp';
import wtPaintImg from '../assets/products/wear-tear/paint.webp';
import wtScrubberImg from '../assets/products/wear-tear/scrubber.webp';
import wtWeldingRodImg from '../assets/products/wear-tear/welding-rod.webp';
import wtRfidSealImg from '../assets/products/wear-tear/rfid-seal-provision.webp';
import wtInsulationImg from '../assets/products/wear-tear/insulation.webp';
import wtRivetsImg from '../assets/products/wear-tear/rivets.webp';
import wtFastenersImg from '../assets/products/wear-tear/fasteners.webp';
import wtGrindingWheelImg from '../assets/products/wear-tear/grinding-wheel.webp';
import wtSsTieRodImg from '../assets/products/wear-tear/ss-tie-rod.webp';
import wtFrameMaterialImg from '../assets/products/wear-tear/frame-material.webp';
import wtCastingImg from '../assets/products/wear-tear/casting.webp';
import wtDecalsLogoImg from '../assets/products/wear-tear/decals-logo.webp';
import wtFrpCladdingImg from '../assets/products/wear-tear/frp-cladding.webp';
import wtBendsImg from '../assets/products/wear-tear/bends.webp';
import wtBendingImg from '../assets/products/wear-tear/bending.webp';
import wtSafetyShoesImg from '../assets/products/wear-tear/safety-shoes.webp';
import wtSafetyGlovesImg from '../assets/products/wear-tear/safety-gloves.webp';
import wtBoilerSuitImg from '../assets/products/wear-tear/boiler-suit.webp';
import rd65mmImg from '../assets/products/rupture-disks/rupture-disk-65mm.webp';
import rd80mmImg from '../assets/products/rupture-disks/rupture-disk-80mm.webp';

// subproduct images

// Gaskets & Sealing Products — sub-product images
import fvButterImg from '../assets/products/gaskets/butterfly-gasket.webp';
import prlButterImg from '../assets/products/gaskets/butterfly-gasket.webp';
import ptfeTop3Img from '../assets/products/gaskets/ptfe-top-3-inch.jpg';
import ptfeBottom35Img from '../assets/products/gaskets/ptfe-bottom-3-5-inch.jpg';
import ptfeBottom4Img from '../assets/products/gaskets/ptfe-bottom-4-inch.jpg';
import dripCapImg from '../assets/products/gaskets/drip-cap-gasket.webp';
import prvPtfegImg from '../assets/products/gaskets/prv-ptfe-gasket.jpg';
import fvAirlineImg from '../assets/products/gaskets/airline-top-gasket.webp';
import prlAirlineImg from '../assets/products/gaskets/airline-bottom-gasket.webp';
import ballValveBottomImg from '../assets/products/gaskets/ball-valve-bottom-gas.jpg';
import ballValveTopImg from '../assets/products/gaskets/ball-valve-top-gas.jpg';
import envelopPvrImg from '../assets/products/gaskets/prv-envelop-gasket.webp';
import tankValveEnvelopImg from '../assets/products/gaskets/tank-to-valve-envelop.jpg';
import bottom4HoleImg from '../assets/products/gaskets/4-hole-bottom-envelop.jpg';
import bottom6HoleImg from '../assets/products/gaskets/6-hole-bottom-envelop.jpg';
import bottom8HoleImg from '../assets/products/gaskets/8-hole-bottom-envelop.jpg';
import tankValveEnvelop3Img from "../assets/products/gaskets/tank-to-valve-envelop-3-inch.jpg"
import tankValveEnvelop35Img from "../assets/products/gaskets/tank-to-valve-envelop-3.5-inch.jpg"


// pvr

import catPrvthreadedImg from "../assets/products/pvr/prv-threaded-type.webp"
import catPrvflangedImg from "../assets/products/pvr/prv-flanged-type.webp"

// chemical

import rexonAlkaforceImg from '../assets/products/chemicals/rexon-alkaforce.jpg';
import rexonHardliftImg from '../assets/products/chemicals/rexon-alkaforce.jpg';
import rexonScalecutImg from '../assets/products/chemicals/rexon-scalecut.webp';
import rexonUltrasmtllImg from '../assets/products/chemicals/rexon-ultrasmell.webp';
import rexonWaxliftImg from '../assets/products/chemicals/rexon-waxlift.webp';

import picklingPassivationImg from '../assets/products/chemicals/pickling-passivation.webp';
import neutralizationSolutionImg from "../assets/products/chemicals/rexon-alkaforce.jpg"


// valves

import topDischargeValveImg from '../assets/products/valves/top-discharge-valve.jpg';
import airlineValveImg from '../assets/products/valves/airline-valve.jpg';


// valve internal parts
import bottomValveORingImg from "../assets/products/valves/bottom-valve-oring.jpg"
import bottomValveImg from "../assets/products/valves/bottom-outlet-valve.jpg"


const VERIFICATION_NOTE =
  'Final component selection, dimensional fit, and chemical suitability must be confirmed against equipment manufacturer specifications and actual operating conditions.';

/**
 * Primary product categories + individual sub-product definitions.
 * All copy and specifications stay strictly grounded in Rexon's verified
 * Phase 1 ISO Tank documentation (no invented pressure/temp ratings).
 */
const CATEGORY_BLUEPRINTS = [
  {
    id: 'gaskets-seals',
    slug: 'gaskets-sealing-products-suppliers-in-mumbai',
    // code: 'CAT 01',
    name: 'Gaskets & Sealing Products',
    quoteCategory: 'Gaskets & Sealing Products',
    image: catGasketsImg,
    imageAlt:
      'Industrial gaskets, PTFE sealing rings, and elastomeric O-rings for ISO tank containers',
    gallery: [
      {
        src: catGasketsImg,
        alt: 'Industrial gaskets and elastomeric sealing components',
      },
    ],
    shortDescription:
      'Manlid and manway gaskets, valve seals, steam heating gaskets, and flange sealing rings across PTFE, EPDM, NBR, and FKM material options.',
    seo: {
      title:
        'Gaskets & Sealing Products Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies ISO tank manlid gaskets, discharge seals, valve gaskets, steam heating seals, and PTFE, EPDM, NBR & Viton/FKM flange gaskets in Mumbai.',
    },
    overview: {
      intro:
        'Sealing integrity across hatches, discharge lines, and valve assemblies is essential for safe liquid cargo containment and turnaround servicing.',
      purpose:
        'Supplies replacement elastomeric and fluoropolymer gaskets tailored to manways, foot valves, butterfly valves, and flanged tank joints.',
      variantsNote:
        'Available material options include PTFE, EPDM, NBR, and Viton / FKM where specified against cargo compatibility.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Container Closures & Valves' },
      {
        label: 'Available Materials',
        value: 'PTFE, EPDM, NBR, Viton / FKM (where available)',
      },
      {
        label: 'Supply Models',
        value: 'Stocked routine seals & sourced-to-order specifications',
      },
      {
        label: 'Required RFQ Details',
        value: 'Tank/valve make, outer & inner diameter, thickness, media/cargo',
      },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'ISO tank manway lid resealing after wash-bay turnarounds',
      'Bottom outlet & top discharge connection joint tightness',
      'Valve maintenance & repair overhaul sealing kits',
      'Chemical transport compatibility matching under SDS review',
    ],
    relatedSlugs: [
      'flanges-fittings-connections-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
      'rupture-disks-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'fv-butter-gasket-suppliers-in-mumbai',
        name: 'FV Butter Gasket',
        image: fvButterImg,
        imageAlt: 'Foot valve butter gasket for ISO tank bottom outlet assembly',
        shortHighlight:
          'Heavy-duty foot valve butter gasket engineered for ISO tank bottom outlet assemblies, ensuring leak-proof sealing during transit and discharge.',
        purpose:
          'Provides a reliable, chemically resistant seal at the foot valve butter connection, preventing cargo leakage and vapor escape during transit, loading, and discharge operations.',
        applicationFocus:
          'Bottom foot valve assemblies on T11, T14, and general chemical ISO tank containers.',
        seoDescription:
          'Buy high-quality FV Butter Gaskets for ISO tank containers in Mumbai from REXON. Available in PTFE, EPDM, NBR, and FKM materials for leak-proof bottom outlet sealing.',
      },
      {
        slug: 'prl-butter-gasket-suppliers-in-mumbai',
        name: 'PRL Butter Gasket',
        image: prlButterImg,
        imageAlt: 'PRL butter gasket for ISO tank valve and discharge connections',
        shortHighlight:
          'Precision-engineered PRL butter gasket designed for reliable sealing at pressure relief and discharge valve joints in ISO tank containers.',
        purpose:
          'Ensures tight, leak-free sealing at the PRL butter connection, protecting against cargo loss and maintaining system integrity during pressure relief and transfer operations.',
        applicationFocus:
          'PRL valve and discharge connection joints on ISO tank containers.',
        seoDescription:
          'Source PRL Butter Gaskets for ISO tank containers in Mumbai from REXON. Chemical-resistant sealing solutions for pressure relief and discharge valve assemblies.',
      },
      {
        slug: 'ptfe-top-3-inch-gasket-suppliers-in-mumbai',
        name: 'PTFE Top Gasket - 3 Inch',
        image: ptfeTop3Img,
        imageAlt: 'PTFE top gasket 3 inch for ISO tank top connections',
        shortHighlight:
          'Chemical-resistant 3 inch PTFE top gasket for ISO tank top discharge and manway connections, offering superior sealing performance.',
        purpose:
          'Provides an inert, non-reactive seal at 3 inch top connections, protecting cargo purity and preventing leakage during loading, unloading, and transit.',
        applicationFocus:
          '3 inch top discharge and inspection port connections on ISO tank containers.',
        seoDescription:
          'Buy 3 inch PTFE Top Gaskets for ISO tank containers in Mumbai from REXON. High-performance chemical-resistant sealing for top discharge and manway ports.',
      },
      {
        slug: 'ptfe-bottom-3-5-inch-gasket-suppliers-in-mumbai',
        name: 'PTFE Bottom Gasket - 3.5 Inch',
        image: ptfeBottom35Img,
        imageAlt: 'PTFE bottom gasket 3.5 inch for ISO tank bottom outlet',
        shortHighlight:
          'Durable 3.5 inch PTFE bottom gasket engineered for ISO tank bottom outlet flanges, delivering long-lasting chemical resistance.',
        purpose:
          'Ensures leak-free sealing at 3.5 inch bottom outlet connections, preventing cargo leakage and vapor release under varying pressure and temperature conditions.',
        applicationFocus:
          '3.5 inch bottom outlet flanges on ISO tank containers.',
        seoDescription:
          'Source 3.5 inch PTFE Bottom Gaskets for ISO tank containers in Mumbai from REXON. Reliable chemical-resistant sealing for bottom outlet flange connections.',
      },
      {
        slug: 'ptfe-bottom-4-inch-gasket-suppliers-in-mumbai',
        name: 'PTFE Bottom Gasket - 4 Inch',
        image: ptfeBottom4Img,
        imageAlt: 'PTFE bottom gasket 4 inch for ISO tank bottom outlet',
        shortHighlight:
          'High-performance 4 inch PTFE bottom gasket for ISO tank bottom outlet flanges, designed for demanding chemical service.',
        purpose:
          'Provides a robust, chemically inert seal at 4 inch bottom discharge connections, ensuring cargo containment and preventing hazardous leaks during transfer and transit.',
        applicationFocus:
          '4 inch bottom outlet flanges on ISO tank containers.',
        seoDescription:
          'Buy 4 inch PTFE Bottom Gaskets for ISO tank containers in Mumbai from REXON. Superior chemical-resistant sealing for bottom discharge flange connections.',
      },
      {
        slug: 'drip-cap-3-inch-x-1mm-suppliers-in-mumbai',
        name: 'Drip Cap - 3 Inch x 1mm',
        image: dripCapImg,
        imageAlt: 'Drip cap 3 inch x 1mm gasket for ISO tank drip protection',
        shortHighlight:
          'Compact 3 inch x 1mm drip cap gasket providing effective drip protection at ISO tank valve and connection points.',
        purpose:
          'Prevents cargo drip and minor leakage at 3 inch tank container connections, protecting equipment and surroundings from chemical exposure.',
        applicationFocus:
          '3 inch valve and connection drip protection on ISO tank containers.',
        seoDescription:
          'Order 3 inch x 1mm Drip Cap Gaskets for ISO tank containers in Mumbai from REXON. Effective drip protection for valve and connection points.',
      },
      {
        slug: 'prv-ptfe-gasket-suppliers-in-mumbai',
        name: 'PRV PTFE Gasket',
        image: prvPtfegImg,
        imageAlt: 'PRV PTFE gasket for pressure relief valve on ISO tank',
        shortHighlight:
          'High-integrity PTFE gasket specifically designed for pressure relief valve (PRV) assemblies on ISO tank containers.',
        purpose:
          'Provides chemical-resistant sealing for PRV mounting and maintenance, ensuring reliable pressure relief operation without leakage or vapor escape.',
        applicationFocus:
          'Pressure relief valve assemblies on ISO tank containers.',
        seoDescription:
          'Buy PRV PTFE Gaskets for ISO tank containers in Mumbai from REXON. High-integrity sealing for pressure relief valve mounting and maintenance.',
      },
      {
        slug: 'drip-cap-1-2-inch-x-1mm-suppliers-in-mumbai',
        name: 'Drip Cap - 1/2 Inch x 1mm',
        image: dripCapImg,
        imageAlt: 'Drip cap 1/2 inch x 1mm gasket for ISO tank connections',
        shortHighlight:
          'Small-diameter 1/2 inch x 1mm drip cap gasket for effective sealing and drip protection at ISO tank small connection points.',
        purpose:
          'Prevents leakage and drip formation at 1/2 inch tank container connections, ensuring clean and safe operation during loading, unloading, and transit.',
        applicationFocus:
          '1/2 inch connections and drip points on ISO tank containers.',
        seoDescription:
          'Source 1/2 inch x 1mm Drip Cap Gaskets for ISO tank containers in Mumbai from REXON. Reliable sealing for small connection points.',
      },
      {
        slug: 'drip-cap-3-4-inch-x-1mm-suppliers-in-mumbai',
        name: 'Drip Cap - 3/4 Inch x 1mm',
        image: dripCapImg,
        imageAlt: 'Drip cap 3/4 inch x 1mm gasket for ISO tank drip protection',
        shortHighlight:
          'Precision-fit 3/4 inch x 1mm drip cap gasket offering dependable drip protection at ISO tank connection points.',
        purpose:
          'Seals 3/4 inch drip points against cargo leakage, safeguarding tank components and the surrounding environment from minor spills and drips.',
        applicationFocus:
          '3/4 inch connections and drip points on ISO tank containers.',
        seoDescription:
          'Order 3/4 inch x 1mm Drip Cap Gaskets for ISO tank containers in Mumbai from REXON. Precision-fit sealing for drip protection.',
      },
      {
        slug: 'fv-airline-top-gasket-suppliers-in-mumbai',
        name: 'FV Airline Top Gasket',
        image: fvAirlineImg,
        imageAlt: 'FV airline top gasket for ISO tank foot valve assembly',
        shortHighlight:
          'Specialized foot valve airline top gasket ensuring airtight sealing for ISO tank aeration and discharge lines.',
        purpose:
          'Seals the airline top connection on foot valve assemblies, maintaining pressure integrity and preventing air or cargo leakage during operation.',
        applicationFocus:
          'Foot valve airline top connections on ISO tank containers.',
        seoDescription:
          'Buy FV Airline Top Gaskets for ISO tank containers in Mumbai from REXON. Airtight sealing for foot valve airline connections.',
      },
      {
        slug: 'prl-top-airline-gasket-suppliers-in-mumbai',
        name: 'PRL Top Airline Gasket',
        image: prlAirlineImg,
        imageAlt: 'PRL top airline gasket for ISO tank top airline connection',
        shortHighlight:
          'Reliable PRL top airline gasket engineered for airtight sealing at ISO tank top airline connections.',
        purpose:
          'Provides tight sealing at PRL top airline joints during cargo transfer, ensuring leak-free operation and maintaining pressure stability.',
        applicationFocus:
          'Top airline connections on PRL valve assemblies.',
        seoDescription:
          'Source PRL Top Airline Gaskets for ISO tank containers in Mumbai from REXON. Reliable sealing for top airline connections.',
      },
      {
        slug: 'ball-valve-bottom-gas-gasket-suppliers-in-mumbai',
        name: 'Ball Valve Bottom Gas Gasket',
        image: ballValveBottomImg,
        imageAlt: 'Ball valve bottom gas gasket for ISO tank gas discharge assembly',
        shortHighlight:
          'Durable bottom gas ball valve gasket designed for leak-proof sealing in ISO tank gas discharge assemblies.',
        purpose:
          'Seals bottom gas ball valve connections against leakage, ensuring safe and efficient gas discharge operations during tank unloading.',
        applicationFocus:
          'Bottom gas ball valve assemblies on ISO tank containers.',
        seoDescription:
          'Buy Ball Valve Bottom Gas Gaskets for ISO tank containers in Mumbai from REXON. Leak-proof sealing for bottom gas discharge assemblies.',
      },
      {
        slug: 'ball-valve-top-gas-gasket-suppliers-in-mumbai',
        name: 'Ball Valve Top Gas Gasket',
        image: ballValveTopImg,
        imageAlt: 'Ball valve top gas gasket for ISO tank gas venting connection',
        shortHighlight:
          'High-integrity top gas ball valve gasket providing reliable sealing for ISO tank gas venting connections.',
        purpose:
          'Ensures dependable sealing at top gas ball valve joints, preventing gas escape and maintaining safe venting operations.',
        applicationFocus:
          'Top gas ball valve assemblies on ISO tank containers.',
        seoDescription:
          'Source Ball Valve Top Gas Gaskets for ISO tank containers in Mumbai from REXON. Reliable sealing for top gas venting connections.',
      },
      {
        slug: 'envelop-prv-gasket-suppliers-in-mumbai',
        name: 'Envelop PRV Gasket',
        image: envelopPvrImg,
        imageAlt: 'Envelope PRV gasket for pressure relief valve on ISO tank',
        shortHighlight:
          'Enhanced envelope gasket engineered for superior sealing performance in pressure relief valve (PRV) connections on ISO tanks.',
        purpose:
          'Provides enhanced sealing for PRV envelope connections, offering improved chemical resistance and leak prevention for critical pressure relief systems.',
        applicationFocus:
          'Pressure relief valve envelope joints on ISO tank containers.',
        seoDescription:
          'Buy Envelop PRV Gaskets for ISO tank containers in Mumbai from REXON. Enhanced sealing for pressure relief valve envelope connections.',
      },
      {
        slug: 'tank-to-valve-envelop-gasket-3-inch-suppliers-in-mumbai',
        name: 'Tank to Valve Envelop Gasket - 3 Inch',
        image: tankValveEnvelop3Img,
        imageAlt: 'Tank to valve envelope gasket 3 inch for ISO tank connection',
        shortHighlight:
          'Reliable 3 inch envelope gasket designed for tank-to-valve connections, ensuring leak-proof sealing under demanding conditions.',
        purpose:
          'Seals 3 inch tank-to-valve joints against cargo leakage, maintaining system integrity during loading, unloading, and transit operations.',
        applicationFocus:
          '3 inch tank-to-valve connections on ISO tank containers.',
        seoDescription:
          'Order 3 inch Tank to Valve Envelop Gaskets for ISO tank containers in Mumbai from REXON. Leak-proof sealing for tank-to-valve joints.',
      },
      {
        slug: 'tank-to-valve-envelop-gasket-4-inch-suppliers-in-mumbai',
        name: 'Tank to Valve Envelop Gasket - 4 Inch',
        image: tankValveEnvelopImg,
        imageAlt: 'Tank to valve envelope gasket 4 inch for ISO tank connection',
        shortHighlight:
          'Heavy-duty 4 inch envelope gasket for tank-to-valve connections, providing robust sealing in ISO tank systems.',
        purpose:
          'Seals 4 inch tank-to-valve joints against cargo leakage, ensuring safe and efficient transfer operations with minimal maintenance.',
        applicationFocus:
          '4 inch tank-to-valve connections on ISO tank containers.',
        seoDescription:
          'Buy 4 inch Tank to Valve Envelop Gaskets for ISO tank containers in Mumbai from REXON. Robust sealing for tank-to-valve joints.',
      },
      {
        slug: '4-hole-bottom-envelop-gasket-suppliers-in-mumbai',
        name: '4 Hole Bottom Envelop Gasket',
        image: bottom4HoleImg,
        imageAlt: '4 hole bottom envelope gasket for ISO tank bottom outlet flange',
        shortHighlight:
          'Precision 4 hole bottom envelope gasket designed for ISO tank bottom outlet flanges, ensuring reliable sealing and leak prevention.',
        purpose:
          'Seals 4 hole bottom outlet flanges against leakage during discharge, providing dependable containment for cargo during transfer operations.',
        applicationFocus:
          '4 hole bottom outlet flange connections on ISO tank containers.',
        seoDescription:
          'Source 4 Hole Bottom Envelop Gaskets for ISO tank containers in Mumbai from REXON. Reliable sealing for bottom outlet flange connections.',
      },
      {
        slug: '6-hole-bottom-envelop-gasket-suppliers-in-mumbai',
        name: '6 Hole Bottom Envelop Gasket',
        image: bottom6HoleImg,
        imageAlt: '6 hole bottom envelope gasket for ISO tank bottom outlet flange',
        shortHighlight:
          'Robust 6 hole bottom envelope gasket for ISO tank bottom outlet flanges, offering superior leak prevention during discharge.',
        purpose:
          'Seals 6 hole bottom outlet flanges against leakage, ensuring safe and efficient cargo discharge with minimal maintenance.',
        applicationFocus:
          '6 hole bottom outlet flange connections on ISO tank containers.',
        seoDescription:
          'Buy 6 Hole Bottom Envelop Gaskets for ISO tank containers in Mumbai from REXON. Superior sealing for bottom outlet flange connections.',
      },
      {
        slug: '8-hole-bottom-envelop-gasket-suppliers-in-mumbai',
        name: '8 Hole Bottom Envelop Gasket',
        image: bottom8HoleImg,
        imageAlt: '8 hole bottom envelope gasket for ISO tank bottom outlet flange',
        shortHighlight:
          'Heavy-duty 8 hole bottom envelope gasket engineered for ISO tank bottom outlet flanges, delivering long-lasting sealing performance.',
        purpose:
          'Seals 8 hole bottom outlet flanges against leakage during discharge, providing reliable containment for high-volume cargo transfer operations.',
        applicationFocus:
          '8 hole bottom outlet flange connections on ISO tank containers.',
        seoDescription:
          'Order 8 Hole Bottom Envelop Gaskets for ISO tank containers in Mumbai from REXON. Heavy-duty sealing for bottom outlet flange connections.',
      },
      {
        slug: 'tank-to-valve-envelop-gasket-3-5-inch-suppliers-in-mumbai',
        name: 'Tank to Valve Envelop Gasket - 3.5 Inch',
        image: tankValveEnvelop35Img,
        imageAlt: 'Tank to valve envelope gasket 3.5 inch for ISO tank connection',
        shortHighlight:
          'Precision 3.5 inch envelope gasket for tank-to-valve connections, providing dependable sealing in ISO tank systems.',
        purpose:
          'Seals 3.5 inch tank-to-valve joints against cargo leakage, ensuring safe and efficient transfer operations with reliable performance.',
        applicationFocus:
          '3.5 inch tank-to-valve connections on ISO tank containers.',
        seoDescription:
          'Source 3.5 inch Tank to Valve Envelop Gaskets for ISO tank containers in Mumbai from REXON. Dependable sealing for tank-to-valve joints.',
      },
      {
        slug: 'bottom-valve-o-ring-suppliers-in-mumbai',
        name: 'Bottom Valve O-Ring',
        image: bottomValveORingImg,
        shortHighlight:
          'Precision-molded O-ring seals for bottom outlet and foot-valve spindle assemblies.',
        purpose:
          'Prevents product leakage and maintains vacuum-tight integrity at the bottom discharge valve.',
        applicationFocus:
          'Foot-valve overhaul, seal replacement, and routine statutory testing.',
        seoDescription:
          'Bottom valve O-ring seals for ISO tank containers supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'flanges-fittings',
    slug: 'flanges-fittings-connections-suppliers-in-mumbai',
    // code: 'CAT 02',
    name: 'Flanges, Fittings & Connections',
    quoteCategory: 'Flanges, Fittings & Connections',
    image: catFlangesImg,
    imageAlt:
      'Stainless steel ISO tank container flanges, pipe spool, and metallic connection hardware',
    gallery: [
      {
        src: catFlangesImg,
        alt: 'Stainless steel ISO tank flange spool and blind cover',
      },
      {
        src: heroFittingsValvesImg,
        alt: 'Stainless steel industrial flange connection and fasteners',
      },
    ],
    shortDescription:
      'Tank container flanges, adapters, couplings, camlock quick-connect fittings, bolts, nuts, reducers, caps, and connection accessories.',
    seo: {
      title:
        'Flanges, Fittings & Connections Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies ISO tank container flanges, camlock quick-connect fittings, adapters, couplings, bolts, nuts, reducers, caps & plugs in Mumbai.',
    },
    overview: {
      intro:
        'Reliable mechanical couplings and stainless flange interfaces ensure compatibility between tank discharge valves and depot or plant transfer hoses.',
      purpose:
        'Provides machined adapters, quick-disconnect couplings, companion flanges, and fastening hardware built around ISO tank geometry.',
      variantsNote:
        'Sourced against buyer thread standards, bolt-circle patterns, nominal bore sizes, and material requirements.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'External Transfer Ports & Flange Joints' },
      { label: 'Component Scope', value: 'Flanges, Camlocks, Adapters, Fasteners, Plugs' },
      { label: 'Connection Verification', value: 'BSP / NPT threads, DIN / ANSI flange standards' },
      { label: 'Required RFQ Details', value: 'Nominal size (DN/inch), thread type, PCD, quantity' },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Terminal loading/unloading hose interface adaptation',
      'Replacing worn companion flanges, blind caps, and dust plugs',
      'Swing-bolt and hex-fastener renewal during periodic tank inspection',
      'Custom port reduction and pressure-testing manifold preparation',
    ],
    relatedSlugs: [
      'gaskets-sealing-products-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
      'siphon-tubes-internal-components-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'tank-container-flanges-suppliers-in-mumbai',
        name: 'Tank Container Flanges',
        image: catFlangesImg,
        shortHighlight:
          'Weld-neck, slip-on, companion, and blind flanges sized for ISO tank container nozzle interfaces.',
        purpose:
          'Connects tank shell nozzles, discharge manifolds, and relief mounting ports cleanly.',
        applicationFocus:
          'Top discharge, bottom outlet, and manway ancillary flange ports.',
        seoDescription:
          'ISO tank container flanges including companion and blind flanges supplied in Mumbai by REXON.',
      },
      {
        slug: 'adapters-and-couplings-suppliers-in-mumbai',
        name: 'Adapters and Couplings',
        image: heroFittingsValvesImg,
        shortHighlight:
          'Threaded and flanged spool adapters bridging diverse BSP, NPT, and metric port connections.',
        purpose:
          'Enables seamless interconnection between tank outlet valves and site transfer hoses.',
        applicationFocus:
          'Loading bays, chemical terminals, and intermodal depot transfer rigs.',
        seoDescription:
          'Industrial ISO tank adapters and couplings supplied in Mumbai by REXON.',
      },
      {
        slug: 'camlock-quick-connect-fittings-suppliers-in-mumbai',
        name: 'Camlock / Quick-Connect Fittings',
        image: catFlangesImg,
        shortHighlight:
          'Cam-and-groove couplers, adapters, dust caps, and plugs for rapid hose hookup.',
        purpose:
          'Speeds safe mechanical connection and disconnection on discharge lines without tools.',
        applicationFocus:
          'ISO tank bottom outlet hoses and clean-in-place depot wash stations.',
        seoDescription:
          'Camlock and quick-connect ISO tank fittings supplied in Mumbai by REXON.',
      },
      {
        slug: 'bolts-nuts-washers-and-fasteners-suppliers-in-mumbai',
        name: 'Bolts, Nuts, Washers and Fasteners',
        image: heroFittingsValvesImg,
        shortHighlight:
          'Swing bolts, hex bolts, studs, locknuts, and washers for manways and flanged valves.',
        purpose:
          'Replaces corroded or thread-worn fastening hardware during tank statutory turnaround.',
        applicationFocus:
          'Manlid clamping rings and external discharge flange assemblies.',
        seoDescription:
          'Replacement ISO tank bolts, nuts, swing bolts, washers, and fasteners supplied in Mumbai by REXON.',
      },
      {
        slug: 'reducers-caps-plugs-and-connection-accessories-suppliers-in-mumbai',
        name: 'Reducers, Caps, Plugs and Accessories',
        image: catFlangesImg,
        shortHighlight:
          'Blanking caps, threaded plugs, dust closures, and pipe reducers protecting exposed tank ports.',
        purpose:
          'Secures transit ports against contamination, moisture ingress, and accidental drip leakage.',
        applicationFocus:
          'Outlet blanking caps, airline shutoff plugs, and gauge port reducers.',
        seoDescription:
          'ISO tank reducers, blanking caps, threaded plugs, and connection accessories supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'valves-parts',
    slug: 'valves-associated-parts-suppliers-in-mumbai',
    // code: 'CAT 03',
    name: 'Valves & Associated Parts',
    quoteCategory: 'Valves & Associated Parts',
    image: catValvesImg,
    imageAlt:
      'Stainless steel industrial ball valves, wafer butterfly valves, and control hardware',
    gallery: [
      {
        src: catValvesImg,
        alt: 'Stainless steel ball valves and industrial valve assemblies',
      },
      {
        src: whyValveDetailImg,
        alt: 'Close-up of stainless steel wafer valve face and seating ring',
      },
    ],
    shortDescription:
      'Bottom outlet valve parts, butterfly valve assemblies, ball valve components, air line pneumatic accessories, and valve repair kits.',
    seo: {
      title:
        'Valves & Associated Parts Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies ISO tank bottom outlet foot-valve parts, butterfly valve parts, ball valve assemblies, air line accessories & seal repair kits in Mumbai.',
    },
    overview: {
      intro:
        'Isolation and flow control valves undergo high cycle wear at tank terminals and wash facilities, making OEM-matched spares critical.',
      purpose:
        'Supports servicing of primary internal foot valves, secondary wafer butterfly valves, airline ball valves, and handle/spindle hardware.',
      variantsNote:
        'Customers are advised to confirm original valve make, model reference, and nominal diameter during enquiry.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Isolation, Discharge & Air Lines' },
      { label: 'Valve Lines', value: 'Bottom Outlet Foot, Butterfly, Ball & Air Valves' },
      { label: 'Service Components', value: 'Complete valves, stems, plates & seal repair kits' },
      { label: 'Required RFQ Details', value: 'Valve make/model, DN size, seat material requirement' },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Routine 2.5-year & 5-year statutory ISO tank valve overhaul',
      'Replacing damaged secondary butterfly handles, stems, and seats',
      'Servicing internal foot-valve poppets and fusible shear links',
      'Pneumatic & nitrogen blanket airline valve maintenance',
    ],
    relatedSlugs: [
      'pressure-relief-valve-suppliers-in-mumbai',
      'gaskets-sealing-products-suppliers-in-mumbai',
      'flanges-fittings-connections-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'bottom-valve-suppliers-in-mumbai',
        name: 'Bottom Valve',
        image: bottomValveImg,
        shortHighlight:
          'Complete bottom outlet foot-valve assemblies for 45-degree and 90-degree discharge configurations.',
        purpose:
          'Provides primary shutoff at the tank bottom sump for safe product discharge.',
        applicationFocus:
          'Standard 20ft ISO tank containers and tank container refurbishment workshops.',
        seoDescription:
          'ISO tank bottom outlet foot valves supplied in Mumbai by REXON.',
      },
      {
        slug: 'airline-valve-suppliers-in-mumbai',
        name: 'Airline Valve',
        image: airlineValveImg,
        shortHighlight:
          'Top-mounted air inlet valves for controlled pressurization and venting during tank unloading.',
        purpose:
          'Regulates air or nitrogen admission into the tank dome for safe pneumatic discharge.',
        applicationFocus:
          'Top dome air inlet ports on ISO tank containers.',
        seoDescription:
          'ISO tank airline valves for controlled pressurization supplied in Mumbai by REXON.',
      },
      {
        slug: 'top-discharge-valve-suppliers-in-mumbai',
        name: 'Top Discharge Valve',
        image: topDischargeValveImg,
        shortHighlight:
          'Top-mounted discharge valve assemblies for overhead product transfer and CIP line isolation.',
        purpose:
          'Enables controlled top discharge of cargo and isolation of CIP/vapour return lines.',
        applicationFocus:
          'Top discharge branches, CIP lines, and vapour return manifolds on ISO tanks.',
        seoDescription:
          'ISO tank top discharge valves for overhead product transfer supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'siphon-tubes',
    slug: 'siphon-tubes-internal-components-suppliers-in-mumbai',
    // code: 'CAT 04',
    name: 'Siphon Tubes & Internal Components',
    quoteCategory: 'Siphon Tubes & Internal Components',
    image: catSiphonImg,
    imageAlt:
      'Polished stainless steel siphon tubes and internal tank container pipework sections',
    gallery: [
      {
        src: catSiphonImg,
        alt: 'Stainless steel internal siphon piping and tubing',
      },
      {
        src: collagePipeworkImg,
        alt: 'Welded stainless steel internal tank bend pipework assembly',
      },
    ],
    shortDescription:
      'Stainless steel siphon tubes, dip pipes, internal pipework, tube connections, supports, and tank-internal replacement parts.',
    seo: {
      title:
        'Siphon Tubes & Internal Components Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies stainless steel ISO tank siphon tubes, dip pipes, internal pipework, brackets & internal supports in Mumbai.',
    },
    overview: {
      intro:
        'Internal dip pipes and siphon assemblies allow safe top-discharge withdrawal from tank shells without bottom-valve penetration.',
      purpose:
        'Provides stainless internal piping sections, welded bends, anti-vibration supports, and flanged top mountings.',
      variantsNote:
        'Fabrication geometry, bend radius, length, and sump clearance are coordinated directly from buyer drawings or tank specifications.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'Top-Discharge ISO Tank Internals' },
      { label: 'Product Scope', value: 'Siphon tubes, dip pipes, supports & connections' },
      { label: 'Customization Support', value: 'Sourced-to-order against drawing or length dimensions' },
      { label: 'Required RFQ Details', value: 'Pipe OD/schedule, total drop length, flange type' },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Top-discharge chemical tanks requiring internal dip pipe replacement',
      'Repairing fatigued internal pipe supports or weld cracks inside vessel shells',
      'Retrofitting sump dip tubes to meet specific cargo unloading clearance',
      'Workshop refurbishment of top discharge riser manifolds',
    ],
    relatedSlugs: [
      'flanges-fittings-connections-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
      'gaskets-sealing-products-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'siphon-tubes-and-dip-pipes-suppliers-in-mumbai',
        name: 'Siphon Tubes and Dip Pipes',
        image: catSiphonImg,
        shortHighlight:
          'Stainless steel vertical and curved riser dip pipes extending into the tank bottom sump.',
        purpose:
          'Permits top unloading of hazardous or pressurized liquid cargoes under air/inert gas pad.',
        applicationFocus:
          'Top-discharge ISO portable tanks (such as T14 / T11 hazardous liquid configurations).',
        seoDescription:
          'Stainless steel ISO tank siphon tubes and dip pipes supplied in Mumbai by REXON.',
      },
      {
        slug: 'internal-pipework-and-fittings-suppliers-in-mumbai',
        name: 'Internal Pipework and Fittings',
        image: collagePipeworkImg,
        shortHighlight:
          'Flanged elbows, tees, and internal flow conduits inside ISO tank shells.',
        purpose:
          'Replaces damaged internal distribution runs or internal heating/spray cleaning piping.',
        applicationFocus:
          'Depot welding workshops restoring internal vessel flow hardware.',
        seoDescription:
          'ISO tank internal pipework and stainless fittings supplied in Mumbai by REXON.',
      },
      {
        slug: 'tube-connections-supports-and-components-suppliers-in-mumbai',
        name: 'Tube Connections, Supports & Components',
        image: collagePipeworkImg,
        shortHighlight:
          'Internal baffle clamps, pipe brackets, wear pads, and mounting hardware.',
        purpose:
          'Stabilizes long dip pipes against surge loads and transport vibration.',
        applicationFocus:
          'Internal tank shell attachment points during structural refurbishment.',
        seoDescription:
          'ISO tank internal tube supports, brackets, and connection components supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'instruments-gauges',
    slug: 'instruments-gauges-suppliers-in-mumbai',
    // code: 'CAT 05',
    name: 'Instruments & Gauges',
    quoteCategory: 'Instruments & Gauges',
    image: catGaugesImg,
    imageAlt:
      'Industrial dial pressure gauge and stainless thermometer instrumentation for ISO tanks',
    gallery: [
      {
        src: catGaugesImg,
        alt: 'Industrial analog dial pressure gauge with threaded stem',
      },
      {
        src: whyGaugeDetailImg,
        alt: 'Precision internal stainless steel Bourdon tube pressure mechanism',
      },
    ],
    shortDescription:
      'Industrial pressure gauges, temperature gauges and thermometers, protective gauge accessories, and instrument connection hardware.',
    seo: {
      title:
        'Instruments & Gauges Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies ISO tank temperature gauges, dial thermometers, pressure gauges, protective housings & instrument connectors in Mumbai.',
    },
    overview: {
      intro:
        'Accurate pressure and temperature monitoring supports safe cargo heating, blanketing verification, and depot hydrostatic/pneumatic inspections.',
      purpose:
        'Supplies rugged industrial dial gauges, bi-metallic thermometers, thermowells, and mounting adapters suited to outdoor marine environments.',
      variantsNote:
        'Dial size, scale range, glycerin fill, bottom/back entry orientation, and thread size must be verified per tank specification.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Monitoring & Test Manifolds' },
      { label: 'Instrument Scope', value: 'Pressure gauges, thermometers & protective fittings' },
      { label: 'Configuration Options', value: 'Bottom or back connection per buyer specification' },
      { label: 'Required RFQ Details', value: 'Dial size, scale unit/range, stem length, thread' },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Cargo temperature verification on steam-heated and ambient tank containers',
      'Shell internal blanket pressure checking before depot gate-in/out',
      'Replacing cracked lenses, damped dials, or corroded thermowells',
      'Fitting calibrated test gauges at maintenance and repair workshops',
    ],
    relatedSlugs: [
      'pressure-relief-valve-suppliers-in-mumbai',
      'flanges-fittings-connections-suppliers-in-mumbai',
      'rupture-disks-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'temperature-gauges-and-thermometers-suppliers-in-mumbai',
        name: 'Temperature Gauges / Thermometers',
        image: temperatureGaugeRexonImg,
        shortHighlight:
          'Bimetallic and contact dial thermometers indicating internal cargo bulk temperature.',
        purpose:
          'Tracks cargo thermal boundaries during storage, steam warming, and transit.',
        applicationFocus:
          'Side or end frame instrument pockets on heated ISO tanks.',
        seoDescription:
          'Industrial ISO tank temperature gauges and thermometers supplied in Mumbai by REXON.',
      },
      {
        slug: 'pressure-gauges-suppliers-in-mumbai',
        name: 'Pressure Gauges',
        image: whyGaugeDetailImg,
        shortHighlight:
          'Stainless steel dial pressure gauges for nitrogen padding and relief manifold indication.',
        purpose:
          'Provides immediate visual pressure status prior to breaking tank closures or sampling.',
        applicationFocus:
          'Airline manifolds, PRV combination tees, and workshop test rigs.',
        seoDescription:
          'Industrial ISO tank pressure gauges supplied in Mumbai by REXON.',
      },
      {
        slug: 'gauge-accessories-and-protective-fittings-suppliers-in-mumbai',
        name: 'Gauge Accessories and Protective Fittings',
        image: catGaugesImg,
        shortHighlight:
          'Siphons, snubbers, diaphragm seals, needle isolation valves, and gauge guards.',
        purpose:
          'Protects delicate gauge movements against pressure spikes, vibration, and sticky residues.',
        applicationFocus:
          'Chemical service tanks and high-vibration intermodal rail/road transit.',
        seoDescription:
          'Pressure and temperature gauge accessories and protective fittings supplied in Mumbai by REXON.',
      },
      // {
      //   slug: 'instrument-connection-parts-suppliers-in-mumbai',
      //   name: 'Instrument Connection Parts',
      //   image: heroFittingsValvesImg,
      //   shortHighlight:
      //     'Threaded thermowell pockets, reducer bushings, and swivel adapters for instruments.',
      //   purpose:
      //     'Matches gauge stem threads cleanly into standardized tank instrumentation ports.',
      //   applicationFocus:
      //     'Workshop retrofits and instrument replacement across mixed fleets.',
      //   seoDescription:
      //     'ISO tank instrument connection adapters, thermowells, and mounting parts supplied in Mumbai by REXON.',
      // },
    ],
  },
  {
    id: 'cleaning-chemicals',
    slug: 'industrial-tank-cleaning-chemicals-suppliers-in-mumbai',
    // code: 'CAT 06',
    name: 'Industrial & Tank Cleaning Chemicals',
    quoteCategory: 'Industrial & Tank Cleaning Chemicals',
    image: catChemicalsImg,
    imageAlt:
      'Industrial IBC chemical cleaning containers and maintenance drums staged for depot supply',
    gallery: [
      {
        src: catChemicalsImg,
        alt: 'Industrial IBC tote containers for tank cleaning supply',
      },
      {
        src: heroChemicalsWarehouseImg,
        alt: 'Chemical cleaning drums and IBC totes at storage warehouse',
      },
    ],
    shortDescription:
      'Tank cleaning chemicals, degreasing and residue-removal products, and cargo-specific cleaning formulations with safety review.',
    seo: {
      title:
        'Industrial & Tank Cleaning Chemicals Suppliers in Mumbai | REXON',
      description:
        'REXON supplies ISO tank cleaning chemicals, degreasing formulations, residue removal solutions & SDS-reviewed depot cleaners in Mumbai.',
    },
    overview: {
      intro:
        'Tank depots require targeted chemical cleaners matched carefully to prior cargo residues, stainless steel compatibility, and effluent treatment rules.',
      purpose:
        'Supplies industrial tank wash-bay chemicals, degreasers, and specialty cleaners backed by mandatory compatibility and Safety Data Sheet (SDS) review.',
      variantsNote:
        'No cleaner is presented as universally compatible; selection always depends on prior cargo, tank surface, and SDS assessment.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Wash Bays & Depot Operations' },
      { label: 'Chemical Lines', value: 'Tank cleaners, degreasers & specialty formulations' },
      { label: 'Documentation', value: 'Supplied with Safety Data Sheets (SDS) as applicable' },
      { label: 'Required RFQ Details', value: 'Prior cargo / residue type, quantity, depot location' },
      { label: 'Compliance Note', value: 'Subject to cargo compatibility & SDS review' },
    ],
    applications: [
      'ISO tank commercial wash-bay cleaning between bulk chemical loads',
      'Removing heavy oils, greases, waxes, or polymer/resin film residues',
      'External stainless shell and frame maintenance degreasing',
      'Depot preparation ahead of clean-certificate survey inspections',
    ],
    relatedSlugs: [
      'gaskets-sealing-products-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
      'flanges-fittings-connections-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'rexon-alkaforce-suppliers-in-mumbai',
        name: 'REXON ALKAFORCE',
        image: rexonAlkaforceImg,
        shortHighlight:
          'Heavy-duty alkaline cleaner removing stubborn oil, grease, fatty residues, and general oily contamination from chemical tankers.',
        purpose:
          'Cleans tank interiors, pipelines, valves, and associated equipment for reliable turnaround.',
        applicationFocus:
          'Chemical tanker cleaning where oily and greasy residues require effective removal.',
        seoDescription:
          'REXON ALKAFORCE heavy-duty alkaline cleaner for ISO tank containers supplied in Mumbai by REXON.',
      },
      // {
      //   slug: 'rexon-hardlift-suppliers-in-mumbai',
      //   name: 'REXON HARDLIFT',
      //   image: rexonHardliftImg,
      //   shortHighlight:
      //     'Heavy-duty degreasing and residue-removal formulation tackling oil, grease, and hydrocarbon films.',
      //   purpose:
      //     'Breaks down stubborn viscous residues inside vessels and external valve boxes.',
      //   applicationFocus:
      //     'Depot wash bays cleaning lube oils, tars, and industrial greases.',
      //   seoDescription:
      //     'REXON HARDLIFT industrial tank degreasing and residue-removal product supplied in Mumbai by REXON.',
      // },

      {
        slug: 'rexon-scalecut-suppliers-in-mumbai',
        name: 'REXON SCALECUT',
        image: rexonScalecutImg,
        shortHighlight:
          'Acid-based cleaner formulated to remove compatible mineral deposits, inorganic scale, and alkaline residues from industrial surfaces.',
        purpose:
          'Descales compatible tanker surfaces and equipment, subject to material and cargo compatibility checks.',
        applicationFocus:
          'Tanker descaling and removal of mineral and alkaline deposits on compatible surfaces.',
        seoDescription:
          'REXON SCALECUT acid-based descaling cleaner for ISO tank containers supplied in Mumbai by REXON.',
      },
      {
        slug: 'rexon-ultrasmell-suppliers-in-mumbai',
        name: 'REXON ULTRASMELL',
        image: rexonUltrasmtllImg,
        shortHighlight:
          'Cargo-specific cleaning product screened strictly against prior cargo and SDS guidance.',
        purpose:
          'Helps wash operators identify suitable cleaners matched to specific cargo histories.',
        applicationFocus:
          'Multi-chemical ISO tank fleets requiring strict cross-contamination control.',
        seoDescription:
          'REXON ULTRASMELL cargo-specific ISO tank cleaning product supplied with SDS review in Mumbai by REXON.',
      },
      {
        slug: 'pickling-passivation-suppliers-in-mumbai',
        name: 'Pickling Passivation',
        image: picklingPassivationImg,
        shortHighlight:
          'Two-stage chemical treatment removing free iron, surface contaminants, and restoring the passive chrome-oxide layer on stainless steel.',
        purpose:
          'Restores corrosion resistance and clean surface finish on stainless steel tank interiors, pipelines, and fittings after fabrication or weld repairs.',
        applicationFocus:
          'New-build tanks, repaired weld zones, and stainless steel tank interiors requiring passivation.',
        seoDescription:
          'Pickling passivation chemicals for ISO tank container stainless steel surfaces supplied in Mumbai by REXON.',
      },
      {
        slug: 'rexon-waxlift-suppliers-in-mumbai',
        name: 'REXON WAXLIFT',
        image: rexonWaxliftImg,
        shortHighlight:
          'Specialized wax and heavy oil emulsifier formulated to loosen and remove paraffin, wax, and oily films.',
        purpose:
          'Emulsifies stubborn wax, paraffin, and heavy hydrocarbon residues from ISO tank interiors.',
        applicationFocus:
          'ISO tank cleaning depots handling wax, heavy oils, and viscous industrial cargoes.',
        seoDescription:
          'REXON WAXLIFT wax and heavy oil emulsifier for ISO tank cleaning supplied in Mumbai.',
      },
      {
        slug: 'neutralization-solution-suppliers-in-mumbai',
        name: 'Neutralization Solution',
        image: neutralizationSolutionImg,
        shortHighlight:
          'Balanced neutralizing solution to bring residual acidic or alkaline wash water back to safe pH before discharge.',
        purpose:
          'Neutralizes acidic or alkaline cleaning residues so wash effluent meets safe discharge limits and protects downstream equipment.',
        applicationFocus:
          'Depot wash bays neutralizing spent acid/alkaline cleaners after tank cleaning cycles.',
        seoDescription:
          'Neutralization solutions for ISO tank cleaning wash effluent supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'prv-valves',
    slug: 'pressure-relief-valve-suppliers-in-mumbai',
    // code: 'CAT 07',
    name: 'PRV (Pressure Relief Valve)',
    quoteCategory: 'PRV (Pressure Relief Valve)',
    image: catPrvImg,
    imageAlt:
      'Brushed 316 stainless steel ISO tank spring-loaded Pressure Relief Valve (PRV)',
    gallery: [
      {
        src: catPrvImg,
        alt: 'Stainless steel spring-loaded ISO tank Pressure Relief Valve',
      },
      {
        src: heroFittingsValvesImg,
        alt: 'Stainless steel tank container top valve and bolted flange mounting',
      },
    ],
    shortDescription:
      'Stainless steel spring-loaded pressure and vacuum relief valves, relief assemblies, flame arrestor gauze options, and maintenance kits for ISO tank containers.',
    seo: {
      title:
        'Pressure Relief Valve (PRV) Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies ISO tank spring-loaded Pressure Relief Valves (PRV), super-maxi/maxi assemblies, flame arrestor gauze & relief valve repair kits in Mumbai.',
    },
    overview: {
      intro:
        'Pressure Relief Valves (PRVs) protect portable tank shells against overpressure and vacuum collapse during thermal expansion, cargo discharge, or transit.',
      purpose:
        'Supplies replacement top-mounted relief valves, vacuum/pressure combinations, gauze arrestor elements, and soft-goods refurbishment kits.',
      variantsNote:
        'Set pressures, vacuum settings, flange drilling, and spring configurations must match the tank container data plate and statutory test requirements.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Shell Overpressure & Vacuum Safety' },
      { label: 'Component Scope', value: 'PRV Assemblies, Flame Gauze, Springs & Seal Kits' },
      { label: 'Pairing Options', value: 'Compatible with Rupture Disk combination setups' },
      {
        label: 'Required RFQ Details',
        value: 'Valve make/model, flange PCD, target set rating & tank code',
      },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Periodic statutory pop-testing & PRV replacement at repair workshops',
      'Combining spring-loaded PRVs beneath rupture disc & pressure gauge tees',
      'Replacing weathered O-rings, main seals, and dust caps after chemical exposure',
      'Fleet standardization across chemical T11 and general liquid tank operators',
    ],
    relatedSlugs: [
      'rupture-disks-suppliers-in-mumbai',
      'instruments-gauges-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'prv-threaded-type-suppliers-in-mumbai',
        name: 'PRV Threaded Type',
        image: catPrvthreadedImg,
        shortHighlight:
          'Threaded-connection spring-loaded pressure & vacuum relief valves for quick, leak-tight mounting on ISO tank vessels.',
        purpose:
          'Protects tank containers against overpressure and vacuum buildup, with screw-in threaded mounting for fast installation and replacement.',
        applicationFocus:
          'ISO tank containers and vessels with threaded relief valve ports; depot servicing and valve replacement.',
        seoDescription:
          'PRV Threaded Type pressure and vacuum relief valves for ISO tank containers supplied in Mumbai by REXON.',
      },
      {
        slug: 'prv-flange-type-suppliers-in-mumbai',
        name: 'PRV Flange Type',
        image: catPrvflangedImg,
        shortHighlight:
          'Flanged-connection spring-loaded pressure & vacuum relief valves engineered for standard ISO tank relief pads.',
        purpose:
          'Protects tank vessel structure against thermal pressure buildup or rapid unloading vacuum, with bolted flange mounting for a secure, serviceable seal.',
        applicationFocus:
          'Standard 20ft ISO tank containers with flanged relief valve pads; leasing fleets and major repair/testing workshops.',
        seoDescription:
          'PRV Flange Type pressure and vacuum relief valves for ISO tank containers supplied in Mumbai by REXON.',
      },
      {
        slug: 'flame-arrestor-gauze-and-protective-accessories-suppliers-in-mumbai',
        name: 'Flame Arrestor Gauze & Protective Accessories',
        image: heroFittingsValvesImg,
        shortHighlight:
          'Stainless mesh flame arrestor screens, weather cowls, and PRV dust caps.',
        purpose:
          'Protects internal valve seats from foreign debris while supporting flammable vapour vent rules.',
        applicationFocus:
          'Flammable liquid portable tanks operating at coastal and inland terminals.',
        seoDescription:
          'PRV flame arrestor gauze screens and protective caps for ISO tanks supplied in Mumbai by REXON.',
      },
      {
        slug: 'relief-valve-springs-seals-and-repair-kits-suppliers-in-mumbai',
        name: 'Relief Valve Springs, Seals & Service Repair Kits',
        image: catGasketsImg,
        shortHighlight:
          'Replacement springs, elastomeric O-rings, PTFE seals, and main poppet washers for PRVs.',
        purpose:
          'Enables test shops to rebuild and recalibrate existing relief valve bodies economically.',
        applicationFocus:
          '2.5-year & 5-year ISO tank inspection and hydrostatic test facilities.',
        seoDescription:
          'ISO tank PRV springs, O-rings, seals, and service repair kits supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'rupture-disks',
    slug: 'rupture-disks-suppliers-in-mumbai',
    // code: 'CAT 08',
    name: 'Rupture Disks',
    quoteCategory: 'Rupture Disks',
    image: catRuptureDisksImg,
    imageAlt:
      'Stainless steel scored Rupture Disks with PTFE sealing gasket and holder flange',
    gallery: [
      {
        src: catRuptureDisksImg,
        alt: 'Stainless steel Rupture Disks and holder assembly',
      },
    ],
    shortDescription:
      'Metallic bursting discs, machined mounting holders, and PTFE / elastomeric sealing gaskets engineered for ISO tank container overpressure protection.',
    seo: {
      title:
        'Rupture Disks (Bursting Discs) Suppliers in Mumbai | REXON ISO Tank Spares',
      description:
        'REXON supplies metallic ISO tank Rupture Disks, pre-assembled discs with PTFE gaskets, holders & telltale accessories in Mumbai.',
    },
    overview: {
      intro:
        'Rupture disks (bursting discs) provide fail-safe non-reclosing protection or primary isolation beneath tank container Pressure Relief Valves to shield valve internals from corrosive cargo vapours.',
      purpose:
        'Supplies replacement scored stainless discs, encapsulated PTFE-gasketed disc assemblies, holder adapters, and interspace gauge combination spares.',
      variantsNote:
        'Burst pressure rating, nominal diameter, disc style, and gasket material must be confirmed exactly against the tank data plate and PRV combination requirement.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'Primary Isolation & Fail-Safe Tank Venting' },
      { label: 'Product Scope', value: 'Bursting discs, PTFE-gasketed discs & holders' },
      { label: 'PRV Integration', value: 'Used standalone or underneath Pressure Relief Valves' },
      {
        label: 'Required RFQ Details',
        value: 'Nominal diameter, target burst specification, make/holder model',
      },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'Isolating spring PRVs from sticky, polymerizing, or corrosive chemical vapours',
      'Replacing burst or overdue rupture discs during tank pre-trip servicing',
      'Maintaining interspace telltale pressure-gauge monitoring setups',
      'Depot stocking for chemical logistics and hazardous ISO tank operators',
    ],
    relatedSlugs: [
      'pressure-relief-valve-suppliers-in-mumbai',
      'instruments-gauges-suppliers-in-mumbai',
      'gaskets-sealing-products-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'rupture-disk-65mm-8-04-barg-suppliers-in-mumbai',
        name: '65 mm 8.04 barg @ 20 deg C',
        image: rd65mmImg,
        shortHighlight:
          '65 mm stainless steel ISO tank rupture disk rated at 8.04 barg @ 20 deg C.',
        purpose:
          'Provides fail-safe non-reclosing overpressure protection and primary PRV isolation.',
        applicationFocus:
          '65 mm (2.5-inch) ISO tank container relief and safety valve assemblies.',
        seoDescription:
          '65 mm 8.04 barg @ 20 deg C ISO tank rupture disk supplied in Mumbai by REXON.',
      },
      {
        slug: 'rupture-disk-80mm-4-84-barg-suppliers-in-mumbai',
        name: '80 mm 4.84 barg @ 20 deg C',
        image: rd80mmImg,
        shortHighlight:
          '80 mm stainless steel ISO tank rupture disk rated at 4.84 barg @ 20 deg C.',
        purpose:
          'Protects lower-MAWP tank containers and beneath-PRV housings against overpressure.',
        applicationFocus:
          '80 mm (3-inch) ISO tank container relief manifolds and chemical tank fleets.',
        seoDescription:
          '80 mm 4.84 barg @ 20 deg C ISO tank rupture disk supplied in Mumbai by REXON.',
      },
      {
        slug: 'rupture-disk-80mm-8-04-barg-suppliers-in-mumbai',
        name: '80 mm 8.04 barg @ 20 deg C',
        image: rd65mmImg,
        shortHighlight:
          '80 mm stainless steel ISO tank rupture disk rated at 8.04 barg @ 20 deg C.',
        purpose:
          'Delivers reliable high-pressure bursting protection and corrosive vapour isolation.',
        applicationFocus:
          '80 mm (3-inch) high-pressure ISO tank relief and beneath-PRV assemblies.',
        seoDescription:
          '80 mm 8.04 barg @ 20 deg C ISO tank rupture disk supplied in Mumbai by REXON.',
      },
    ],
  },
  {
    id: 'wear-and-tear',
    slug: 'wear-and-tear-suppliers-in-mumbai',
    name: 'Wear & Tear',
    quoteCategory: 'Wear & Tear',
    image: wearTearCategoryImg,
    imageAlt:
      'Industrial stainless fasteners, blind rivets, welding rods, grinding discs, and pipe bends for ISO tank wear and tear maintenance',
    gallery: [
      {
        src: wearTearCategoryImg,
        alt: 'ISO tank container wear and tear maintenance hardware and consumables',
      },
    ],
    shortDescription:
      'Industrial wear and tear consumables, marine coatings, thermal insulation, stainless fasteners, welding rods, structural frame materials, corner castings, FRP cladding, and pipe bends.',
    seo: {
      title:
        'Wear & Tear ISO Tank Maintenance Supplies in Mumbai | REXON Global',
      description:
        'REXON supplies ISO tank container wear and tear consumables including paint, scrubbers, welding rods, RFID seal provisions, insulation, rivets, fasteners, grinding wheels, tie rods, frame material, castings, decals, FRP cladding, and pipe bends in Mumbai.',
    },
    overview: {
      intro:
        'Routine ISO tank container turnaround, 2.5-year / 5-year statutory refurbishment, and depot repair lines rely on durable structural hardware, surface protection, and workshop consumables.',
      purpose:
        'Provides consolidated B2B sourcing for cladding, thermal insulation, stainless fasteners, corner castings, welding/grinding consumables, decals, and custom bent pipework.',
      variantsNote:
        'Dimensions, stainless steel grades (SS304 / SS316), coating specifications, and structural profile sizes must be verified against tank workshop repair drawings.',
    },
    specifications: [
      { label: 'Equipment Focus', value: 'ISO Tank Refurbishment, Frame & Cladding Repair' },
      { label: 'Product Scope', value: '15 dedicated wear, structural & consumable product lines' },
      { label: 'Material Options', value: 'SS304 / SS316 stainless steel, Corten/structural steel, FRP & mineral wool' },
      {
        label: 'Required RFQ Details',
        value: 'Item name, grade/dimension, quantity, and tank frame or shell drawing reference',
      },
      { label: 'Location Coverage', value: 'Supplied from Kalamboli, Navi Mumbai' },
    ],
    applications: [
      'ISO tank depot turnaround repairs, cladding replacement, and exterior repainting',
      'Structural frame straightening, corner casting replacement, and tie-rod assembly',
      'Workshop welding, grinding, surface preparation, and tank interior scrubbing',
      'Fleet re-branding with durable hazard placards, decals, and RFID seal provisions',
    ],
    relatedSlugs: [
      'flanges-fittings-connections-suppliers-in-mumbai',
      'gaskets-sealing-products-suppliers-in-mumbai',
      'valves-associated-parts-suppliers-in-mumbai',
    ],
    subProducts: [
      {
        slug: 'paint-suppliers-in-mumbai',
        name: 'Paint',
        image: wtPaintImg,
        shortHighlight:
          'Marine-grade and chemical-resistant industrial protective coatings for ISO tank frames and outer shells.',
        purpose:
          'Protects structural carbon steel frames and exterior tank surfaces against marine salt spray, weather, and chemical spills.',
        applicationFocus:
          'ISO tank frame touch-ups, full depot repainting, and corrosion barrier priming.',
        seoDescription:
          'Industrial protective paint and marine coatings for ISO tank containers supplied in Mumbai by REXON.',
      },
      {
        slug: 'scrubber-suppliers-in-mumbai',
        name: 'Scrubber',
        image: wtScrubberImg,
        shortHighlight:
          'Heavy-duty industrial abrasive scrubber pads and stainless-bristle brushes for tank interior and surface prep.',
        purpose:
          'Removes stubborn cargo residues, scale, and oxidation cleanly without contaminating stainless tank shells.',
        applicationFocus:
          'ISO tank cleaning bays, pre-inspection buffing, and manual weld-seam cleaning.',
        seoDescription:
          'Industrial tank cleaning scrubbers and stainless wire brushes supplied in Mumbai by REXON.',
      },
      {
        slug: 'welding-rod-suppliers-in-mumbai',
        name: 'Welding Rod',
        image: wtWeldingRodImg,
        shortHighlight:
          'Stainless steel TIG filler rods and flux-coated electrodes matched to ISO tank shell and frame repair welding.',
        purpose:
          'Delivers clean, corrosion-resistant weld joints across SS316L shells, cladding brackets, and carbon-steel frames.',
        applicationFocus:
          'Certified tank repair workshops, nozzle re-welding, and structural frame fabrication.',
        seoDescription:
          'Stainless steel TIG and arc welding rods for ISO tank repair supplied in Mumbai by REXON.',
      },
      {
        slug: 'rfid-seal-provision-suppliers-in-mumbai',
        name: 'RFID Seal Provision',
        image: wtRfidSealImg,
        shortHighlight:
          'Stainless steel RFID security seal brackets, tamper-evident seal lugs, and mounting provisions for tank closures.',
        purpose:
          'Enables secure customs/cargo sealing and RFID asset tracking across manlids and discharge valve boxes.',
        applicationFocus:
          'ISO tank manlid latches, bottom outlet spill boxes, and top airline enclosures.',
        seoDescription:
          'ISO tank RFID seal mounting provisions and security seal brackets supplied in Mumbai by REXON.',
      },
      {
        slug: 'insulation-suppliers-in-mumbai',
        name: 'Insulation',
        image: wtInsulationImg,
        shortHighlight:
          'Thermal mineral wool and rockwool insulation rolls and slabs for heated and temperature-controlled ISO tanks.',
        purpose:
          'Minimizes heat loss during steam/glycol heating and shields temperature-sensitive cargoes from ambient swings.',
        applicationFocus:
          'Tank barrel thermal jacketing beneath FRP or stainless outer cladding.',
        seoDescription:
          'Industrial rockwool and mineral wool thermal insulation for ISO tanks supplied in Mumbai by REXON.',
      },
      {
        slug: 'rivets-suppliers-in-mumbai',
        name: 'Rivets',
        image: wtRivetsImg,
        shortHighlight:
          'Corrosion-resistant stainless steel blind pop rivets and structural rivets for cladding and nameplates.',
        purpose:
          'Provides vibration-proof mechanical fastening for outer cladding bands, data plates, and walkway brackets.',
        applicationFocus:
          'FRP/aluminum cladding re-sheeting and tank identification plate mounting.',
        seoDescription:
          'Stainless steel blind rivets and structural rivets for ISO tank cladding supplied in Mumbai by REXON.',
      },
      {
        slug: 'fasteners-suppliers-in-mumbai',
        name: 'Fasteners',
        image: wtFastenersImg,
        shortHighlight:
          'SS304 and SS316 hex bolts, swing bolts, stud bolts, hex nuts, flat washers, and spring lock washers.',
        purpose:
          'Secures flanges, manway covers, valve assemblies, and external frame walkways under marine service.',
        applicationFocus:
          'General tank maintenance, flange bolting, and valve kit overhauls.',
        seoDescription:
          'SS316 and SS304 stainless steel industrial fasteners, bolts, nuts, and washers supplied in Mumbai by REXON.',
      },
      {
        slug: 'grinding-wheel-suppliers-in-mumbai',
        name: 'Grinding Wheel',
        image: wtGrindingWheelImg,
        shortHighlight:
          'Contaminant-free industrial cutting discs and depressed-center grinding wheels for stainless and structural steel.',
        purpose:
          'Supports clean weld dressing, bevel preparation, and damaged frame member cut-out without iron contamination.',
        applicationFocus:
          'Tank repair workshops, pipework beveling, and frame refurbishment.',
        seoDescription:
          'Industrial stainless steel cutting and grinding wheels supplied in Mumbai by REXON.',
      },
      {
        slug: 'ss-tie-rod-suppliers-in-mumbai',
        name: 'SS Tie Rod',
        image: wtSsTieRodImg,
        shortHighlight:
          'Precision-threaded stainless steel tie rods with matching hex nuts and washers for tank structural assemblies.',
        purpose:
          'Maintains axial tension across cladding retention bands, saddle supports, and valve box mountings.',
        applicationFocus:
          'Tank barrel clamping rings, support saddles, and frame tensioning.',
        seoDescription:
          'Stainless steel threaded tie rods and hardware supplied in Mumbai by REXON.',
      },
      {
        slug: 'frame-material-suppliers-in-mumbai',
        name: 'Frame Material',
        image: wtFrameMaterialImg,
        shortHighlight:
          'Structural square/rectangular hollow sections, corner diagonals, and gusset steel profiles for tank frames.',
        purpose:
          'Restores ISO container stacking strength, racking rigidity, and dimensional geometry after impact damage.',
        applicationFocus:
          '20ft ISO tank frame rail, cross-member, and corner post structural repairs.',
        seoDescription:
          'ISO tank structural steel frame profiles and hollow sections supplied in Mumbai by REXON.',
      },
      {
        slug: 'casting-suppliers-in-mumbai',
        name: 'Casting',
        image: wtCastingImg,
        shortHighlight:
          'Heavy-duty ISO 1161 standard container corner castings for top and bottom corner structural assemblies.',
        purpose:
          'Provides certified twistlock lifting, lashing, and stacking load-bearing points on tank frames.',
        applicationFocus:
          'ISO tank frame corner replacement and heavy container refurbishment.',
        seoDescription:
          'ISO container corner castings for ISO tank frames supplied in Mumbai by REXON.',
      },
      {
        slug: 'decals-and-logo-suppliers-in-mumbai',
        name: 'Decals & Logo',
        image: wtDecalsLogoImg,
        shortHighlight:
          'Weatherproof vinyl safety decals, IMDG hazard placards, weight/capacity stencils, and custom fleet logos.',
        purpose:
          'Ensures clear regulatory tank identification, hazard communication, and operator branding on outer cladding.',
        applicationFocus:
          'Post-repainting tank re-labeling, statutory decal replacement, and fleet branding.',
        seoDescription:
          'ISO tank safety decals, hazard placards, and custom fleet vinyl logos supplied in Mumbai by REXON.',
      },
      {
        slug: 'frp-cladding-suppliers-in-mumbai',
        name: 'FRP Cladding',
        image: wtFrpCladdingImg,
        shortHighlight:
          'High-gloss UV-stabilized Fiberglass Reinforced Plastic (FRP) outer cladding sheets and end-cap sections.',
        purpose:
          'Shields mineral wool insulation from moisture ingress, UV degradation, and minor mechanical impact.',
        applicationFocus:
          'Insulated ISO tank outer barrel re-cladding and panel patch repairs.',
        seoDescription:
          'FRP outer cladding panels and tank insulation jacketing supplied in Mumbai by REXON.',
      },
      {
        slug: 'bends-suppliers-in-mumbai',
        name: 'Bends',
        image: wtBendsImg,
        shortHighlight:
          'Seamless and welded SS316L 90-degree and 45-degree butt-weld pipe bends and long-radius elbows.',
        purpose:
          'Provides smooth directional flow transitions in discharge manifolds, steam heating coils, and airline piping.',
        applicationFocus:
          'ISO tank bottom discharge lines, vapour return piping, and heating loops.',
        seoDescription:
          'Stainless steel butt-weld pipe bends and elbows for ISO tanks supplied in Mumbai by REXON.',
      },
      {
        slug: 'bending-suppliers-in-mumbai',
        name: 'Bending',
        image: wtBendingImg,
        shortHighlight:
          'Custom-formed stainless steel bent tubes, siphon/pigtail loops, and precision pipe bending sub-assemblies.',
        purpose:
          'Delivers ready-to-fit formed pipe sections matching tank internal dip tubes, steam manifolds, and instrument loops.',
        applicationFocus:
          'Custom ISO tank pipework fabrication, steam coil sections, and instrument pigtails.',
        seoDescription:
          'Custom stainless steel pipe and tube bending assemblies for ISO tanks supplied in Mumbai by REXON.',
      },
      {
        slug: 'safety-shoes-suppliers-in-mumbai',
        name: 'Safety Shoes',
        image: wtSafetyShoesImg,
        shortHighlight:
          'Heavy-duty industrial steel-toe safety footwear with oil- and slip-resistant soles for tank depot and workshop teams.',
        purpose:
          'Protects technicians and depot operators against impact, compression, chemical splashes, and slippery yard surfaces.',
        applicationFocus:
          'ISO tank cleaning bays, repair workshops, port terminals, and chemical handling zones.',
        seoDescription:
          'Industrial steel-toe safety shoes and protective work boots for ISO tank depots supplied in Mumbai by REXON.',
      },
      {
        slug: 'safety-gloves-suppliers-in-mumbai',
        name: 'Safety Gloves',
        image: wtSafetyGlovesImg,
        shortHighlight:
          'Industrial protective safety gloves engineered for abrasion, cut, thermal, and chemical-handling protection.',
        purpose:
          'Safeguards hands during valve servicing, gasket replacement, welding preparation, and tank cleaning operations.',
        applicationFocus:
          'Tank maintenance workshops, chemical cleaning bays, and flange/fitting assembly.',
        seoDescription:
          'Industrial safety work gloves for tank container maintenance and chemical handling supplied in Mumbai by REXON.',
      },
      {
        slug: 'boiler-suit-suppliers-in-mumbai',
        name: 'Boiler Suit',
        image: wtBoilerSuitImg,
        shortHighlight:
          'Full-body industrial protective coverall (boiler suit) for tank entry, cleaning, painting, and workshop maintenance.',
        purpose:
          'Provides durable full-body barrier protection against industrial soils, sparks, cleaning agents, and mechanical grime.',
        applicationFocus:
          'ISO tank interior cleaning, spray painting booths, welding bays, and depot inspections.',
        seoDescription:
          'Industrial protective boiler suit coveralls for ISO tank depots and workshops supplied in Mumbai by REXON.',
      },
    ],
  },
];

// Build flat export list (8 categories + 35 sub-products = 43 unique product detail pages)
export const ALL_PRODUCTS_CATALOG = CATEGORY_BLUEPRINTS.flatMap((cat) => {
  const categoryEntry = {
    slug: cat.slug,
    categoryId: cat.id,
    code: cat.code,
    name: cat.name,
    isSubproduct: false,
    parentSlug: null,
    parentName: null,
    quoteCategory: cat.quoteCategory,
    quoteProductName: '',
    image: cat.image,
    imageAlt: cat.imageAlt,
    gallery: cat.gallery,
    shortDescription: cat.shortDescription,
    overview: cat.overview,
    specifications: [
      ...cat.specifications,
      { label: 'Technical Verification', value: VERIFICATION_NOTE },
    ],
    applications: cat.applications,
    subItems: cat.subProducts.map((sub) => ({
      name: sub.name,
      slug: sub.slug,
      shortHighlight: sub.shortHighlight,
      image: sub.image, // ✅ ADDED
      imageAlt: sub.imageAlt || sub.name, // ✅ ADDED
    })),
    relatedSlugs: cat.relatedSlugs,
    seo: cat.seo,
  };

  const subEntries = cat.subProducts.map((sub, sIdx) => {
    const siblingSlugs = cat.subProducts
      .filter((other) => other.slug !== sub.slug)
      .slice(0, 2)
      .map((other) => other.slug);

    const relatedSlugs = [...siblingSlugs, cat.slug];

    return {
      slug: sub.slug,
      categoryId: cat.id,
      code: `${cat.code}.${String(sIdx + 1).padStart(2, '0')}`,
      name: sub.name,
      isSubproduct: true,
      parentSlug: cat.slug,
      parentName: cat.name,
      quoteCategory: cat.quoteCategory,
      quoteProductName: sub.name,
      image: sub.image,
      imageAlt: `${sub.name} — REXON ISO tank container spare component`,
      gallery: [
        { src: sub.image, alt: `${sub.name} for ISO tank equipment` },
      ],
      shortDescription: sub.shortHighlight,
      overview: {
        intro: sub.shortHighlight,
        purpose: sub.purpose,
        variantsNote: `${cat.overview.variantsNote} Part of the REXON ${cat.name} supply line.`,
      },
      specifications: [
        { label: 'Parent Category', value: cat.name },
        { label: 'Application Context', value: sub.applicationFocus },
        ...cat.specifications.filter(
          (row) => row.label !== 'Equipment Focus'
        ),
        { label: 'Technical Verification', value: VERIFICATION_NOTE },
      ],
      applications: [sub.applicationFocus, ...cat.applications.slice(0, 3)],
      subItems: cat.subProducts
        .filter((other) => other.slug !== sub.slug)
        .map((other) => ({
          name: other.name,
          slug: other.slug,
          shortHighlight: other.shortHighlight,
          image: other.image, // ✅ ADDED
          imageAlt: other.imageAlt || other.name, // ✅ ADDED
        })),
      relatedSlugs,
      seo: {
        title: `${sub.name} Suppliers in Mumbai | REXON ISO Tank Spares`,
        description: sub.seoDescription,
      },
    };
  });

  return [categoryEntry, ...subEntries];
});

export const PRODUCTS_BY_SLUG = Object.fromEntries(
  ALL_PRODUCTS_CATALOG.map((item) => [item.slug, item])
);

export const CATEGORY_PRODUCTS_BY_ID = Object.fromEntries(
  ALL_PRODUCTS_CATALOG.filter((item) => !item.isSubproduct).map((item) => [
    item.categoryId,
    item,
  ])
);

export function resolveProductBySlug(rawSlug = '') {
  const normalized = String(rawSlug).trim().toLowerCase();
  if (!normalized) return { product: null, isAliasRedirect: false };

  if (PRODUCTS_BY_SLUG[normalized]) {
    return { product: PRODUCTS_BY_SLUG[normalized], isAliasRedirect: false };
  }

  // Handle alternate suffix requests (e.g., -manufacture-in-mumbai) cleanly via canonical redirect
  if (normalized.endsWith('-manufacture-in-mumbai')) {
    const candidate = normalized.replace(
      /-manufacture-in-mumbai$/,
      '-suppliers-in-mumbai'
    );
    if (PRODUCTS_BY_SLUG[candidate]) {
      return { product: PRODUCTS_BY_SLUG[candidate], isAliasRedirect: true };
    }
    // Also map exact singular example slug `gaskets-sealing-product-manufacture-in-mumbai`
    if (normalized === 'gaskets-sealing-product-manufacture-in-mumbai') {
      return {
        product:
          PRODUCTS_BY_SLUG['gaskets-sealing-products-suppliers-in-mumbai'],
        isAliasRedirect: true,
      };
    }
  }

  return { product: null, isAliasRedirect: false };
}