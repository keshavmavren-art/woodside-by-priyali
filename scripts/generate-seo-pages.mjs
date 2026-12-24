import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://woodsidehabitat.in';
const LASTMOD = '2026-12-24';

const COMMON_CONTACT = {
  primaryName: 'WoodSide by Priyali',
  alternateName: 'Woodside',
  shortName: 'Woodside',
  founder: 'Priyansh Dhawan',
  address: 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana',
  phones: [
    { label: '+91 88222 22249', href: 'tel:+918822222249' },
    { label: '+91 79999 99564', href: 'tel:+917999999564' },
  ],
  email: 'priyanshudhawan@gmail.com',
  hours: 'Open Daily · 10:00 AM – 8:00 PM',
  whatsapp: 'https://wa.me/918822222249',
  bridge:
    'woodsidehabitat.in is the official website of WoodSide by Priyali — Factory-Direct Modular Kitchens & Wooden Furniture, Sector 104, Dwarka Expressway, Gurugram.',
};

const CORE_ENTITY_FAQS = [
  {
    q: 'What is WoodSide by Priyali (woodsidehabitat.in)?',
    a: 'WoodSide by Priyali (officially online at woodsidehabitat.in, also known simply as Woodside) is led by sole founder Priyansh Dhawan and operates our 10,000 sq. ft. factory showroom at Plot No. 111, Sector 104, Dwarka Expressway, Gurugram.',
  },
  {
    q: 'Where is the WoodSide by Priyali factory showroom located in Gurugram?',
    a: 'Our factory-direct outlet is located at Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana — open daily 10:00 AM – 8:00 PM. Call +91 88222 22249 or +91 79999 99564.',
  },
  {
    q: 'Do you make custom modular kitchens near Dwarka Expressway?',
    a: 'Yes. WoodSide by Priyali manufactures factory-direct modular kitchens near Dwarka Expressway in Acrylic (from ₹1,800/sq. ft.) and ICA French Matte PU (from ₹2,200/sq. ft.) with CenturyPly BWP Marine Ply & Hettich Germany soft-close hardware.',
  },
];

export const LANDING_PAGES = [
  // Three Primary Hyper-Local Clean Routes (HTTP 200 extensionless + .html + SPA)
  {
    canonicalPath: '/modular-kitchens-gurugram',
    fileSlug: 'modular-kitchens-gurugram.html',
    priority: '0.95',
    shortLabel: 'Modular Kitchens Gurugram',
    title:
      'Modular Kitchens in Gurugram | Factory-Direct Near Dwarka Expressway — WoodSide by Priyali',
    description:
      'Factory-direct modular kitchens in Gurugram by WoodSide by Priyali. Visit Plot No. 111, Sector 104, Dwarka Expressway for Acrylic & French Matte PU kitchens.',
    keywords:
      'modular kitchen in Gurugram, factory-direct modular kitchen Dwarka Expressway, acrylic kitchen Sector 104, WoodSide by Priyali Gurugram, Hettich modular kitchen',
    eyebrow: 'WoodSide by Priyali · Sector 104, Dwarka Expressway',
    h1: 'Factory-Direct Modular Kitchens in Gurugram — Near Dwarka Expressway',
    lead:
      'WoodSide by Priyali builds waterproof, CNC-precision modular kitchens inside our 10,000 sq. ft. Gurugram factory. Choose L-shaped, U-shaped, parallel, and island kitchens crafted from CenturyPly Club Prime BWP marine plywood, Action Tesa HDHMR, Fenix NTM, Specta Quartz, and German Hettich / Grass soft-close hardware.',
    primaryImage: '/media/luxury-modular-kitchen.jpg',
    imageAlt:
      'Factory-direct luxury island modular kitchen by WoodSide by Priyali Sector 104 Gurugram',
    serviceName: 'Modular Kitchens in Gurugram',
    priceRange: 'Acrylic from ₹1,800/sq. ft. · ICA French Matte PU from ₹2,200/sq. ft.',
    highlights: [
      {
        title: 'Acrylic & ICA Italian PU Kitchens',
        desc: 'Mirror-gloss Merino acrylic shutters (from ₹1,800/sq. ft.) and pressurized ICA French Matte PU shutters (from ₹2,200/sq. ft.).',
      },
      {
        title: 'Moisture-Sealed PUR Carcasses',
        desc: 'Industrial hot-air PUR edge-banding over CenturyPly BWP Marine Ply protects sink and wet-zone cabinets in Gurugram homes.',
      },
      {
        title: 'German Hettich & Austrian Grass Hardware',
        desc: 'Silent soft-close tall pantries, magic corners, and tandem boxes engineered at Plot No. 111, Sector 104, Dwarka Expressway.',
      },
    ],
    specs: [
      ['Primary Brand / Domain', 'WoodSide by Priyali (woodsidehabitat.in)'],
      ['Carcass Material', 'CenturyPly Club Prime BWP Marine Ply & Action Tesa HDHMR'],
      ['Worktops & Hardware', 'Specta Engineered Quartz, Hettich InnoTech & Grass Nova Pro'],
      ['Plant & Showroom', '10,000 Sq. Ft. Factory Outlet · Sector 104, Dwarka Expressway, Gurugram'],
      ['Delivery & Warranty', '28–40 Days Turnaround · Up to 12 Years Structural Warranty'],
    ],
    areas: [
      'Sector 104 Gurugram',
      'Dwarka Expressway (Sectors 102–114)',
      'Golf Course Road & DLF Phase 1–5',
      'Golf Course Extension & Sohna Road',
      'New Delhi & Delhi NCR',
    ],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/wooden-furniture-sector-104-gurugram',
    fileSlug: 'wooden-furniture-sector-104-gurugram.html',
    priority: '0.95',
    shortLabel: 'Wooden Furniture Sector 104',
    title:
      'Wooden Furniture Shop Sector 104 Gurugram | Custom Solid Wood Furniture — WoodSide by Priyali',
    description:
      'Custom solid wood furniture, Burmese teak beds, dining tables & modular wardrobes by WoodSide by Priyali. Factory-direct showroom in Sector 104, Dwarka Expressway, Gurugram.',
    keywords:
      'wooden furniture shop Sector 104, custom solid wood furniture Gurugram, teak furniture Dwarka Expressway, WoodSide by Priyali, factory furniture outlet Gurugram',
    eyebrow: 'Custom Solid Wood Factory Outlet · WoodSide by Priyali',
    h1: 'Custom Solid Wood Furniture Shop in Sector 104, Gurugram',
    lead:
      'Discover factory-direct solid wood beds, bespoke wardrobes, curved seating, marble-and-teak dining sets, and architectural office furniture at WoodSide by Priyali, Plot No. 111, Sector 104, Dwarka Expressway, Gurugram. Directed by founder Priyansh Dhawan inside our 10,000 sq. ft. facility.',
    primaryImage: '/media/interior-heritage-arch.jpg',
    imageAlt:
      'Custom teak solid wood furniture crafted by WoodSide by Priyali Sector 104 Gurugram',
    serviceName: 'Custom Wooden Furniture (Beds, Sofas, Dining Sets, Wardrobes)',
    priceRange: 'Factory-Direct Pricing · Beds from ₹1.05L · Custom Timber Made to Measure',
    highlights: [
      {
        title: 'Kiln-Dried Burmese Teak & Hardwood',
        desc: 'Hand-selected solid timber frames, fluted walnut veneers, and moisture-resistant marine ply structures built for decades.',
      },
      {
        title: 'Fluted Glass & Wood Walk-In Wardrobes',
        desc: 'Custom anodized profiles, warm motion-sensor LED closets, and velvet dressing drawers tailored to Sector 104 residences.',
      },
      {
        title: 'Zero Retail Broker Markups',
        desc: 'Order directly from our Plot No. 111 woodworking plant and verify timber and hardware batches prior to polish.',
      },
    ],
    specs: [
      ['Primary Brand / Domain', 'WoodSide by Priyali (woodsidehabitat.in)'],
      ['Timber & Core Specs', 'Kiln-Dried Burmese Teak, Seasoned Hardwood & CenturyPly BWP'],
      ['Italian Finishes', 'ICA & Sirca Matte Polyurethane Lacquer, Natural Veneers & Fenix'],
      ['Showroom Address', 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram'],
      ['Developer Track Record', 'Trusted by Signature Global, Anant Raj, Ansal, KFG & CBS'],
    ],
    areas: [
      'Sector 104 Gurugram',
      'Dwarka Expressway Residential Towers',
      'DLF Phase 1–5 & Golf Course Road',
      'Sushant Lok, Nirvana Country & Sohna Road',
      'South & West Delhi NCR',
    ],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/luxury-furnishings-gurugram',
    fileSlug: 'luxury-furnishings-gurugram.html',
    priority: '0.95',
    shortLabel: 'Luxury Furnishings Gurugram',
    title:
      'Luxury Home Furnishings Dwarka Expressway Gurugram | Bespoke Sofas, Beds & Dining — WoodSide by Priyali',
    description:
      'Bespoke sofas, hydraulic beds, marble dining tables & motorized curtains on Dwarka Expressway, Gurugram by WoodSide by Priyali.',
    keywords:
      'home furnishings Dwarka Expressway, bespoke sofas Gurugram, hydraulic luxury beds Gurgaon, dining sets Sector 104, motorized curtains Gurugram, WoodSide by Priyali Gurugram',
    eyebrow: 'Luxury Home Furnishings & Upholstery · Sector 104, Dwarka Expressway',
    h1: 'Luxury Home Furnishings in Gurugram — Bespoke Sofas, Beds & Dining Sets',
    lead:
      'Furnish residences, executive suites, luxury salons, and hospitality lounges through WoodSide by Priyali. At our Sector 104, Dwarka Expressway showroom in Gurugram, choose over 1,200 imported upholstery textiles and Belgian curtain drapes paired with factory-built sculpted sofas, master beds, and stone dining tables.',
    primaryImage: '/media/sofa-showroom-white.png',
    imageAlt:
      'Luxury bespoke bouclé sofa and home furnishings by WoodSide by Priyali Sector 104 Dwarka Expressway Gurugram',
    serviceName: 'Luxury Home Furnishings & Interior Solutions',
    priceRange: 'Sofas from ₹1.15L · Beds from ₹1.05L · Dining from ₹1.45L',
    highlights: [
      {
        title: 'Bespoke Curved & Sectional Sofas',
        desc: 'Hand-upholstered in bouclé, performance velvet, and cognac leatherette over kiln-dried teak with brass plinth accents.',
      },
      {
        title: 'Hydraulic Beds & Marble Dining Sets',
        desc: 'Architectural fluted headboards paired with seamless 8–16 ft Specta quartz and imported marble dining tables.',
      },
      {
        title: 'Automated Belgian Curtains & Drapery',
        desc: 'Triple-weave blackout weaves, sheer curtains, and motorized tracks up to 24 ft height installed in 10–15 days.',
      },
    ],
    specs: [
      ['Primary Brand / Domain', 'WoodSide by Priyali (woodsidehabitat.in)'],
      ['Upholstery & Drapery', 'Decor Home Fabrics (1,200+ Imported Textiles & Motorized Tracks)'],
      ['Stone & Joinery', 'Specta Engineered Quartz, Natural Marble & Burmese Teak'],
      ['B2B & Retail Scope', 'Villas, Luxury Salons, Mall Studios, Corporate Lounges & Developers'],
      ['Visit Daily', '10:00 AM – 8:00 PM · Plot 111, Sector 104, Dwarka Expressway, Gurugram'],
    ],
    areas: [
      'Dwarka Expressway Gurugram',
      'Sector 104 & New Gurgaon',
      'Golf Course Road & Cyber City',
      'Luxury Salons, Studios & Retail Showrooms',
      'Delhi NCR & Pan-India Dispatch',
    ],
    faqs: CORE_ENTITY_FAQS,
  },
  // Existing Specialty Guides Unified Under WoodSide by Priyali
  {
    canonicalPath: '/custom-furniture-gurugram',
    fileSlug: 'custom-furniture-gurugram.html',
    priority: '0.85',
    shortLabel: 'Custom Furniture Guide',
    title: 'Custom Furniture in Gurugram — Factory-Direct Outlet | WoodSide by Priyali',
    description:
      'Made-to-measure sofas, hydraulic beds, dining tables & wardrobes in Gurugram by WoodSide by Priyali at Sector 104, Dwarka Expressway.',
    keywords: 'custom furniture Gurugram, WoodSide by Priyali, Sector 104 Dwarka Expressway',
    eyebrow: 'WoodSide by Priyali · Custom Furniture Gurugram',
    h1: 'Custom Furniture Manufacturer in Gurugram — Sector 104',
    lead:
      'Custom architectural furniture manufactured inside the 10,000 sq. ft. factory of WoodSide by Priyali at Plot No. 111, Sector 104, Dwarka Expressway, Gurugram under Priyansh Dhawan.',
    primaryImage: '/media/interior-heritage-arch.jpg',
    imageAlt: 'Custom furniture crafted by WoodSide by Priyali in Gurugram',
    serviceName: 'Custom Furniture Manufacturing in Gurugram',
    priceRange: 'Factory-Direct Custom Quotes',
    highlights: [
      { title: '10,000 Sq. Ft. Plant', desc: 'German CNC milling, kiln-dried timber & Hettich soft-close systems.' },
      { title: 'Made to Exact Size', desc: 'Built for Sector 104, DLF, Golf Course Road & NCR floor plans.' },
      { title: 'B2B & Villa Delivery', desc: 'Single pieces to full turnkey villa and developer packages.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Core Timber', 'Burmese Teak, CenturyPly BWP & Action Tesa HDHMR'],
      ['Address', 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram'],
    ],
    areas: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Golf Course Road', 'Delhi NCR'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/modular-kitchen-gurugram',
    fileSlug: 'modular-kitchen-gurugram.html',
    priority: '0.85',
    shortLabel: 'Kitchen Price & Specs',
    title: 'Modular Kitchens Gurugram Price & Specs — WoodSide by Priyali',
    description:
      'Compare Acrylic (from ₹1,800/sq. ft.) and French Matte PU (from ₹2,200/sq. ft.) modular kitchens built by WoodSide by Priyali in Gurugram.',
    keywords: 'modular kitchen Gurugram price, acrylic kitchen Sector 104, WoodSide by Priyali',
    eyebrow: 'Modular Kitchen Specifications · WoodSide by Priyali',
    h1: 'Modular Kitchen Pricing & Material Specs in Gurugram',
    lead:
      'Full material specifications for factory-direct kitchens milled by WoodSide by Priyali using CenturyPly BWP Marine Ply, Action Tesa HDHMR, Fenix NTM, Specta Quartz, and German Hettich / Grass hardware.',
    primaryImage: '/media/kitchen-navy-brass.webp',
    imageAlt: 'Acrylic and PU modular kitchen built by WoodSide by Priyali Gurugram',
    serviceName: 'Modular Kitchen Specifications Gurugram',
    priceRange: 'Acrylic ₹1,800/sq. ft. · French Matte PU ₹2,200/sq. ft.',
    highlights: [
      { title: 'PUR Edge Sealing', desc: 'Moisture-locked carcasses built for heavy daily Indian cooking.' },
      { title: 'Specta Quartz Tops', desc: 'Custom waterfall islands & seamless engineered quartz counters.' },
      { title: '12-Year Warranty', desc: 'Supported by founder Priyansh Dhawan & Sector 104 plant crew.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Carcass', 'CenturyPly Club Prime BWP + Action Tesa HDHMR'],
      ['Hardware', 'Hettich Germany & Grass Austria Soft-Close'],
    ],
    areas: ['Sector 104 Gurugram', 'Dwarka Expressway', 'DLF Phase 1–5', 'Sohna Road'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/factory-furniture-gurugram',
    fileSlug: 'factory-furniture-gurugram.html',
    priority: '0.85',
    shortLabel: 'Factory Outlet Gurugram',
    title: '10,000 Sq. Ft. Factory-Direct Furniture Outlet Gurugram | WoodSide by Priyali',
    description:
      'Tour the 10,000 sq. ft. factory furniture unit of WoodSide by Priyali in Gurugram. CNC precision furniture vs local carpentry.',
    keywords: 'factory furniture outlet Gurugram, furniture factory Sector 104, WoodSide by Priyali',
    eyebrow: 'Factory-Direct Outlet · 10,000 Sq. Ft. Plant',
    h1: 'Factory-Direct Furniture Outlet in Gurugram — WoodSide by Priyali',
    lead:
      'Visit Plot No. 111, Sector 104, Dwarka Expressway to experience how WoodSide by Priyali combines CNC beam saws, PUR edge-banders, and pressurized Italian PU spray booths for superior residential & commercial interiors.',
    primaryImage: '/media/factory-cnc-milling.jpg',
    imageAlt: 'WoodSide by Priyali 10,000 sq. ft. CNC furniture factory in Gurugram',
    serviceName: 'Factory-Direct Furniture Manufacturing',
    priceRange: 'Zero Broker Margin · Factory Direct',
    highlights: [
      { title: '0.2mm CNC Accuracy', desc: 'Machine-calibrated joints impossible to achieve by hand tools on-site.' },
      { title: 'Open Batch Inspection', desc: 'Verify genuine Hettich, CenturyPly & Action Tesa receipts anytime.' },
      { title: 'Fast Clean Fitment', desc: 'Quiet modular installation completed cleanly in days, not months.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Facility Size', '10,000 Sq. Ft. In-House Woodworking, PU & Upholstery Factory'],
      ['Hours', 'Open Daily · 10:00 AM – 8:00 PM'],
    ],
    areas: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Udyog Vihar & Manesar', 'Delhi NCR'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/wardrobes-gurugram',
    fileSlug: 'wardrobes-gurugram.html',
    priority: '0.85',
    shortLabel: 'Wardrobes Gurugram',
    title: 'Walk-In Wardrobes & Closets in Gurugram | WoodSide by Priyali',
    description:
      'Custom walk-in wardrobes, tinted fluted glass closets & sensor LED wardrobes by WoodSide by Priyali Sector 104 Gurugram.',
    keywords: 'walk in wardrobe Gurugram, modular closet Dwarka Expressway, WoodSide by Priyali',
    eyebrow: 'Modular Wardrobes · Sector 104 Gurugram',
    h1: 'Custom Walk-In Wardrobes & Glass Closets in Gurugram',
    lead:
      'Floor-to-ceiling illuminated closets with bronze glass profiles, sliding Hettich channels, and One Skin matte shutters built inside WoodSide by Priyali’s Gurugram factory.',
    primaryImage: '/media/luxury-modular-wardrobe.jpg',
    imageAlt: 'Illuminated walk-in glass wardrobe by WoodSide by Priyali Gurugram',
    serviceName: 'Walk-In Wardrobes in Gurugram',
    priceRange: 'Starting ₹1,650 / sq. ft.',
    highlights: [
      { title: 'Fluted Glass & Bronze Frames', desc: 'Architectural walk-in closets with integrated sensor LED tracks.' },
      { title: 'Jewellery & Watch Pull-Outs', desc: 'Velvet-lined organizers engineered with German Hettich channels.' },
      { title: 'Moisture-Shield Carcass', desc: 'Action Tesa HDHMR & BWP marine cores guaranteed for years.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Profiles', 'Champagne & Bronze Anodized Toughened Tinted Glass'],
      ['Delivery', '25–30 Days Direct Factory Installation'],
    ],
    areas: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Golf Course Road', 'DLF Phases'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/sofas-beds-dining-gurugram',
    fileSlug: 'sofas-beds-dining-gurugram.html',
    priority: '0.85',
    shortLabel: 'Sofas, Beds & Dining',
    title: 'Bespoke Sofas, Beds & Marble Dining Sets in Gurugram | WoodSide by Priyali',
    description:
      'Custom teak beds, curved bouclé sofas & marble dining sets in Gurugram by WoodSide by Priyali, Sector 104 Dwarka Expressway.',
    keywords: 'bespoke sofas Gurugram, hydraulic teak bed Sector 104, marble dining sets Dwarka Expressway, WoodSide by Priyali',
    eyebrow: 'Bespoke Furniture · Sector 104, Dwarka Expressway',
    h1: 'Custom Teak Beds, Sofas & Marble Dining Sets in Gurugram',
    lead:
      'Handcrafted by WoodSide by Priyali using seasoned Burmese teak frames, hydraulic lift beds, stain-resistant performance bouclé sofas, and 8–16 ft stone dining and boardroom tables.',
    primaryImage: '/media/dining-dark-marble.jpg',
    imageAlt: 'Custom marble dining table crafted by WoodSide by Priyali Sector 104 Gurugram',
    serviceName: 'Sofas, Beds & Dining Sets in Gurugram',
    priceRange: 'Sofas ₹1.15L+ · Beds ₹1.05L+ · Dining ₹1.45L+',
    highlights: [
      { title: 'Burmese Teak Frames', desc: 'Kiln-dried solid timber built with high-density contract cushioning.' },
      { title: 'Hydraulic Storage Beds', desc: 'Custom fluted upholstered panels with smooth German pistons.' },
      { title: 'Marble & Quartz Dining', desc: 'Seamless dining & boardroom tables with cable spine options.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Location', 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram'],
      ['Lead Time', '18–28 Days Direct Dispatch'],
    ],
    areas: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Golf Course Extension', 'Delhi NCR'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/commercial-interiors-gurugram',
    fileSlug: 'commercial-interiors-gurugram.html',
    priority: '0.85',
    shortLabel: 'Commercial B2B Turnkey',
    title: 'B2B Commercial Interiors Gurugram — Offices, Salons & Malls | WoodSide by Priyali',
    description:
      'Turnkey B2B commercial interiors in Gurugram for offices, luxury salons, malls & builders by WoodSide by Priyali. Trusted by Signature Global, Anant Raj, Ansal, KFG & CBS.',
    keywords: 'B2B commercial interiors Gurugram, office interior turnkey Dwarka Expressway, WoodSide by Priyali',
    eyebrow: 'B2B Turnkey Division · WoodSide by Priyali',
    h1: 'B2B Commercial Turnkey Interiors — Offices, Luxury Salons & Malls in Gurugram',
    lead:
      'Under sole Managing Director Priyansh Dhawan, WoodSide by Priyali serves corporate offices, luxury salons, retail mall stores, and developer groups — Signature Global, Anant Raj, Ansal, KFG Developers & CBS — from our 10,000 sq. ft. plant.',
    primaryImage: '/media/project-commercial-atrium.png',
    imageAlt: 'Commercial turnkey office and showroom interior by WoodSide by Priyali Gurugram',
    serviceName: 'B2B Commercial Interior & Turnkey Solutions',
    priceRange: 'Commercial Turnkey Starting ₹1,650 / sq. ft.',
    highlights: [
      { title: 'Corporate Offices & MD Cabins', desc: 'Acoustic wall panels, executive desks & workstation clusters.' },
      { title: 'Luxury Salons & Studios', desc: 'Backlit mirror bays, waterproof quartz wash stations & reception counters.' },
      { title: 'Malls & Developer Projects', desc: 'Approved execution partner for Signature Global, Anant Raj, Ansal, KFG & CBS.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Leadership', 'Priyansh Dhawan — Sole Founder & Managing Director'],
      ['Contact', '+91 88222 22249 | priyanshudhawan@gmail.com'],
    ],
    areas: ['Sector 104 Gurugram', 'Cyber City & Udyog Vihar', 'Dwarka Expressway', 'Pan-India B2B'],
    faqs: CORE_ENTITY_FAQS,
  },
  {
    canonicalPath: '/curtains-drapery-gurugram',
    fileSlug: 'curtains-drapery-gurugram.html',
    priority: '0.85',
    shortLabel: 'Curtains & Drapery',
    title: 'Motorized Curtains & Acoustic Drapery in Gurugram | WoodSide by Priyali',
    description:
      'Custom stitched Belgian linen sheers, triple-weave blackout curtains & motorized drapery up to 24 ft in Gurugram by WoodSide by Priyali.',
    keywords: 'motorized curtains Gurugram, custom drapery Dwarka Expressway, WoodSide by Priyali',
    eyebrow: 'Luxury Window Drapery · WoodSide by Priyali',
    h1: 'Custom Curtains & Motorized Drapery in Gurugram',
    lead:
      'Over 1,200 imported Decor Home Fabrics sheers and triple-weave blackouts stitched and fitted with remote/BMS motorized tracks up to 24 ft double-height spans in Gurugram.',
    primaryImage: '/media/curtain-showroom.webp',
    imageAlt: 'Motorized layered sheer and blackout drapery by WoodSide by Priyali Gurugram',
    serviceName: 'Luxury Curtains & Motorized Drapery Gurugram',
    priceRange: 'Starting ₹1,600 / Panel · 10–15 Days Install',
    highlights: [
      { title: '24 Ft Double-Height Tracks', desc: 'Silent motorized aluminum tracks synced to smart home & BMS controls.' },
      { title: 'Acoustic & Blackout Weaves', desc: 'Belgian sheers and dense blackouts reducing heat & boardroom echo.' },
      { title: '10–15 Day Fitment', desc: 'Laser measured from Sector 104 Dwarka Expressway studio.' },
    ],
    specs: [
      ['Unified Brand', 'WoodSide by Priyali'],
      ['Fabric House', 'Decor Home Fabrics (India / Europe)'],
      ['Showroom', 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram'],
    ],
    areas: ['Dwarka Expressway', 'DLF Phase 1–5', 'Golf Course Road', 'South Delhi'],
    faqs: CORE_ENTITY_FAQS,
  },
];

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function buildJsonLd(page) {
  const url = `${SITE_URL}${page.canonicalPath}`;
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['FurnitureStore', 'HomeGoodsStore', 'LocalBusiness'],
          '@id': `${SITE_URL}/#localbusiness`,
          name: COMMON_CONTACT.primaryName,
          alternateName: [
            'Woodside',
            'WoodSide by Priyali Gurugram',
            'Woodside Furniture Sector 104',
          ],
          url: SITE_URL,
          logo: `${SITE_URL}/media/woodside-crest.jpg`,
          image: `${SITE_URL}${page.primaryImage}`,
          telephone: ['+91-88222-22249', '+91-79999-99564'],
          email: COMMON_CONTACT.email,
          founder: { '@type': 'Person', name: COMMON_CONTACT.founder },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Plot No. 111, Sector 104, Dwarka Expressway',
            addressLocality: 'Gurugram',
            addressRegion: 'Haryana',
            addressCountry: 'India',
          },
          areaServed: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Gurugram', 'Gurgaon', 'Delhi NCR'],
          sameAs: [
            'https://www.instagram.com/woodsideluxurykitchenwardrobe/',
            'https://www.google.com/maps/search/?api=1&query=WoodSide+by+Priyali+Plot+No+111+Sector+104+Dwarka+Expressway+Gurugram',
            'https://www.youtube.com/channel/UCBCFPhW7llyq34g_9ZKK-7w',
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: page.serviceName,
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Modular Kitchens in Gurugram' } },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Custom Wooden Furniture (Beds, Sofas, Dining Sets, Wardrobes)',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: 'Luxury Home Furnishings & Interior Solutions' },
              },
            ],
          },
        },
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: page.serviceName,
          description: page.description,
          url,
          provider: { '@id': `${SITE_URL}/#localbusiness` },
          areaServed: ['Sector 104 Gurugram', 'Dwarka Expressway', 'Gurugram', 'Delhi NCR'],
          image: `${SITE_URL}${page.primaryImage}`,
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'WoodSide by Priyali',
              item: `${SITE_URL}/`,
            },
            { '@type': 'ListItem', position: 2, name: page.shortLabel, item: url },
          ],
        },
      ],
    },
    null,
    2
  );
}

function renderHtml(page) {
  const canonicalUrl = `${SITE_URL}${page.canonicalPath}`;
  const siblingLinks = LANDING_PAGES.map((p) => {
    const isCurrent = p.canonicalPath === page.canonicalPath;
    return `<a href="${p.canonicalPath}" class="pill-link${isCurrent ? ' active' : ''}">${p.shortLabel}</a>`;
  }).join('\n          ');

  const highlightCards = page.highlights
    .map(
      (h) => `
        <div class="card">
          <h3>${h.title}</h3>
          <p>${h.desc}</p>
        </div>`
    )
    .join('\n');

  const specRows = page.specs
    .map(
      ([k, v]) => `
        <div class="spec-row">
          <span class="spec-k">${k}</span>
          <span class="spec-v">${v}</span>
        </div>`
    )
    .join('\n');

  const areaBadges = page.areas.map((a) => `<span class="area-pill">${a}</span>`).join('\n          ');

  const faqBlocks = page.faqs
    .map(
      (f) => `
        <div class="card faq-card">
          <h3>${f.q}</h3>
          <p>${f.a}</p>
        </div>`
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#11241B" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="geo.region" content="IN-HR" />
    <meta name="geo.placename" content="Gurugram, Sector 104, Dwarka Expressway, Haryana" />
    <title>${page.title}</title>
    <meta name="description" content="${page.description}" />
    <meta name="keywords" content="${page.keywords}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="WoodSide by Priyali" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${page.title}" />
    <meta property="og:description" content="${page.description}" />
    <meta property="og:image" content="${SITE_URL}${page.primaryImage}" />
    <meta property="og:image:alt" content="${page.imageAlt}" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${page.title}" />
    <meta name="twitter:description" content="${page.description}" />
    <meta name="twitter:image" content="${SITE_URL}${page.primaryImage}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="icon" type="image/jpeg" href="/media/woodside-crest.jpg" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="alternate" type="text/plain" title="WoodSide by Priyali AI Overview" href="/llms.txt" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Jost:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
    <script type="application/ld+json">
${buildJsonLd(page)}
    </script>
    <style>
      :root {
        --bg: #11241b;
        --bg-card: #162e22;
        --gold: #c8a45d;
        --gold-light: #e5c98b;
        --ivory: #f4efe3;
        --muted: #b4c0b7;
        --line: rgba(200, 164, 93, 0.25);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: 'Jost', system-ui, -apple-system, sans-serif;
        background: radial-gradient(circle at top center, #1d3a2b 0%, #11241b 55%, #0b1711 100%);
        color: var(--ivory);
        line-height: 1.6;
        overflow-x: hidden;
      }
      a { color: inherit; text-decoration: none; }
      .wrap { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
      .topbar {
        border-bottom: 1px solid var(--line);
        background: rgba(11, 23, 17, 0.92);
        padding: 14px 0;
        position: sticky;
        top: 0;
        z-index: 20;
        backdrop-filter: blur(12px);
      }
      .topbar-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
      .brand { display: flex; align-items: center; gap: 10px; font-family: 'Fraunces', serif; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold-light); font-weight: 600; font-size: 0.92rem; }
      .brand img { width: 34px; height: 34px; border-radius: 999px; border: 1px solid var(--gold); object-fit: cover; }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 11px 20px;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      .btn:hover { transform: translateY(-1px); }
      .btn-gold { background: linear-gradient(110deg, #8f6d34, #c8a45d 50%, #e5c98b); color: #0b1711; }
      .btn-outline { border: 1px solid var(--line); color: var(--gold-light); background: rgba(22, 46, 34, 0.7); }
      .hero { padding: 54px 0 36px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
      @media (max-width: 860px) { .hero { grid-template-columns: 1fr; padding-top: 34px; } }
      .eyebrow { font-size: 0.7rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); margin: 0 0 12px; }
      h1, h2, h3 { font-family: 'Fraunces', Georgia, serif; font-weight: 500; margin-top: 0; }
      h1 { font-size: clamp(1.9rem, 3.8vw, 3.05rem); line-height: 1.12; color: var(--ivory); margin-bottom: 16px; }
      .lead { color: var(--muted); font-size: 1rem; margin-bottom: 24px; }
      .cta-row { display: flex; flex-wrap: wrap; gap: 12px; }
      .hero-img-wrap { border-radius: 24px; overflow: hidden; border: 1px solid var(--line); background: #0b1711; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
      .hero-img-wrap img { width: 100%; height: 100%; max-height: 360px; object-fit: cover; display: block; }
      .section { padding: 36px 0; }
      .section-title { font-size: clamp(1.45rem, 2.5vw, 2rem); margin-bottom: 20px; color: var(--ivory); }
      .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
      .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
      @media (max-width: 800px) { .grid-3, .grid-2 { grid-template-columns: 1fr; } }
      .card { background: rgba(22, 46, 34, 0.8); border: 1px solid var(--line); border-radius: 22px; padding: 22px; }
      .card h3 { font-size: 1.15rem; color: var(--gold-light); margin-bottom: 8px; }
      .card p { font-size: 0.9rem; color: var(--muted); margin: 0; }
      .spec-row { display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 1px solid rgba(200,164,93,0.14); font-size: 0.9rem; }
      .spec-row:last-child { border-bottom: none; }
      .spec-k { color: var(--gold); font-weight: 500; }
      .spec-v { color: var(--ivory); text-align: right; }
      @media (max-width: 600px) { .spec-row { flex-direction: column; gap: 4px; } .spec-v { text-align: left; } }
      .pill-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
      .area-pill { padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line); background: rgba(11, 23, 17, 0.7); font-size: 0.8rem; color: var(--ivory); }
      .pill-link { padding: 7px 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 0.76rem; color: var(--gold-light); background: rgba(17, 36, 27, 0.8); }
      .pill-link.active, .pill-link:hover { background: var(--gold); color: #0b1711; font-weight: 600; border-color: var(--gold); }
      footer { border-top: 1px solid var(--line); background: #0b1711; padding: 36px 0 48px; margin-top: 40px; font-size: 0.85rem; color: var(--muted); }
      .foot-grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 18px; }
      .bridge-box { border: 1px solid var(--line); border-radius: 18px; padding: 14px 18px; background: rgba(22, 46, 34, 0.55); margin-bottom: 18px; color: var(--ivory); font-size: 0.84rem; }
    </style>
  </head>
  <body>
    <header class="topbar">
      <div class="wrap topbar-inner">
        <a href="/" class="brand">
          <img src="/media/woodside-crest.jpg" alt="WoodSide by Priyali Official Emblem Sector 104 Gurugram" />
          <span>WoodSide by Priyali</span>
        </a>
        <div class="cta-row">
          <a href="${COMMON_CONTACT.phones[0].href}" class="btn btn-outline">${COMMON_CONTACT.phones[0].label}</a>
          <a href="/#visit" class="btn btn-gold">Get Factory Quote</a>
        </div>
      </div>
    </header>

    <main class="wrap">
      <nav aria-label="Breadcrumb" style="padding-top: 18px; font-size: 0.78rem; color: var(--gold);">
        <a href="/">WoodSide by Priyali</a> &nbsp;/&nbsp; <span>${page.shortLabel}</span>
      </nav>

      <section class="hero">
        <div>
          <p class="eyebrow">${page.eyebrow}</p>
          <h1>${page.h1}</h1>
          <p class="lead">${page.lead}</p>
          <div class="cta-row">
            <a href="/#visit" class="btn btn-gold">Request Factory Quote</a>
            <a href="/#estimator" class="btn btn-outline">Open BOQ Estimator</a>
            <a href="${COMMON_CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">WhatsApp Direct</a>
          </div>
        </div>
        <div class="hero-img-wrap">
          <img src="${page.primaryImage}" alt="${page.imageAlt}" />
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Why WoodSide by Priyali in Gurugram — ${page.priceRange}</h2>
        <div class="grid-3">
${highlightCards}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Verified Sector 104 Showroom &amp; Factory Specifications</h2>
        <div class="card">
${specRows}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Gurugram &amp; Delhi NCR Delivery Coverage</h2>
        <div class="card">
          <p>
            Delivered directly from <strong>${COMMON_CONTACT.address}</strong> (${COMMON_CONTACT.hours}) under sole
            founder <strong>${COMMON_CONTACT.founder}</strong>:
          </p>
          <div class="pill-row">
          ${areaBadges}
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <div class="grid-2">
${faqBlocks}
        </div>
      </section>

      <section class="section">
        <div class="card">
          <p class="eyebrow">Explore All WoodSide by Priyali Gurugram Guides</p>
          <div class="pill-row">
          ${siblingLinks}
          <a href="/" class="pill-link">Full Website Homepage</a>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap">
        <div class="bridge-box">${COMMON_CONTACT.bridge}</div>
        <div class="foot-grid">
          <div>
            <strong style="color: var(--gold-light);">${COMMON_CONTACT.primaryName} (${COMMON_CONTACT.alternateName})</strong> · Founder: ${COMMON_CONTACT.founder}<br />
            ${COMMON_CONTACT.address} · ${COMMON_CONTACT.hours}
          </div>
          <div>
            Call: <a href="${COMMON_CONTACT.phones[0].href}" style="color: var(--gold-light);">${COMMON_CONTACT.phones[0].label}</a> |
            <a href="${COMMON_CONTACT.phones[1].href}" style="color: var(--gold-light);">${COMMON_CONTACT.phones[1].label}</a><br />
            Email: <a href="mailto:${COMMON_CONTACT.email}" style="color: var(--gold-light);">${COMMON_CONTACT.email}</a>
          </div>
        </div>
      </div>
    </footer>
  </body>
</html>
`;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('generate-seo-pages.mjs')) {
  const publicDir = path.resolve('public');
  for (const page of LANDING_PAGES) {
    const outFile = path.join(publicDir, page.fileSlug);
    fs.writeFileSync(outFile, renderHtml(page), 'utf8');
    console.log(`Generated ${page.fileSlug}`);
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${SITE_URL}/media/luxury-modular-kitchen.jpg</image:loc>
      <image:title>WoodSide by Priyali — Modular Kitchens Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/luxury-modular-wardrobe.jpg</image:loc>
      <image:title>Custom Walk-In Wardrobes by WoodSide by Priyali Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/factory-cnc-milling.jpg</image:loc>
      <image:title>10,000 Sq. Ft. Factory-Direct Furniture Outlet Sector 104 Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/project-commercial-atrium.png</image:loc>
      <image:title>Commercial Turnkey Interiors Gurugram — WoodSide by Priyali</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/sofa-cognac-slate.png</image:loc>
      <image:title>Luxury Bespoke Sofas by WoodSide by Priyali Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/dining-dark-marble.jpg</image:loc>
      <image:title>Marble Dining Sets — WoodSide by Priyali Sector 104 Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/bed-golden-suite.png</image:loc>
      <image:title>Custom Teak Wooden Bed by WoodSide by Priyali Sector 104 Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/curtain-showroom.webp</image:loc>
      <image:title>Luxury Curtains &amp; Home Furnishings Dwarka Expressway Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/woodside-crest.jpg</image:loc>
      <image:title>WoodSide by Priyali Official Emblem</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/catalogue-1-bed-ply-reality.jpg</image:loc>
      <image:title>2026 Factory Catalogue — 19mm Heavy Ply Hydraulic Bed vs MDF Reality Check</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/catalogue-2-factory-vs-carpenter.jpg</image:loc>
      <image:title>2026 Factory Catalogue — Machine Edge-Banding &amp; Hettich Wardrobe Finish</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/catalogue-3-factory-price-bed.jpg</image:loc>
      <image:title>2026 Factory Catalogue — Direct Factory Bed ₹28,999 vs Showroom ₹65,000</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/catalogue-4-dwarka-rate-lock.jpg</image:loc>
      <image:title>WoodSide by Priyali Dwarka Expressway Sector 102-104 2026 Rate Lock Catalogue</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/partner-signature-global.png</image:loc>
      <image:title>Signature Global — B2B Developer Partner Logo — WoodSide by Priyali</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/partner-anant-raj.png</image:loc>
      <image:title>Anant Raj Estate — B2B Developer Partner Logo — WoodSide by Priyali</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/partner-ansal.png</image:loc>
      <image:title>Ansal Housing — B2B Developer Partner Logo — WoodSide by Priyali</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/partner-kfg.png</image:loc>
      <image:title>KFG Developers — B2B Developer Partner Logo — WoodSide by Priyali</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/partner-cbs.png</image:loc>
      <image:title>CBS Developers — B2B Developer Partner Logo — WoodSide by Priyali</image:title>
    </image:image>
  </url>
${LANDING_PAGES.map(
  (p) => `  <url>
    <loc>${SITE_URL}${p.canonicalPath}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${p.priority}</priority>
    <image:image>
      <image:loc>${SITE_URL}${p.primaryImage}</image:loc>
      <image:title>${escapeXml(p.shortLabel)} — WoodSide by Priyali</image:title>
    </image:image>
  </url>`
).join('\n')}
  <url>
    <loc>${SITE_URL}/rss.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${SITE_URL}/llms.txt</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${SITE_URL}/llms-full.txt</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log('Updated sitemap.xml with extensionless HTTP-200 hyper-local URLs');
}
