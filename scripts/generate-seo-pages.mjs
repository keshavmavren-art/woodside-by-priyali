import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://woodsidehabitat.in';
const LASTMOD = '2026-12-21';

const COMMON_CONTACT = {
  brandName: 'Woodside Habitat',
  founder: 'Priyansh Dhawan',
  address: 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana',
  phones: [
    { label: '+91 88222 22249', href: 'tel:+918822222249' },
    { label: '+91 79999 99564', href: 'tel:+917999999564' },
  ],
  email: 'priyanshudhawan@gmail.com',
  hours: 'Open Daily · 10:00 AM – 8:00 PM',
  whatsapp: 'https://wa.me/918822222249',
  instagram: 'https://www.instagram.com/woodsideluxurykitchenwardrobe/',
};

export const LANDING_PAGES = [
  {
    slug: 'custom-furniture-gurugram.html',
    shortLabel: 'Custom Furniture Gurugram',
    title: 'Custom Furniture in Gurugram — Factory-Direct Bespoke Furniture | Woodside Habitat',
    description:
      'Shop custom furniture in Gurugram directly from Woodside Habitat’s 10,000 sq. ft. factory at Plot No. 111, Sector 104, Dwarka Expressway. Made-to-measure sofas, beds, marble dining tables, wardrobes & office furniture.',
    keywords:
      'custom furniture Gurugram, bespoke furniture Gurgaon, custom furniture Dwarka Expressway, made to measure furniture Sector 104, luxury furniture manufacturer Gurugram, Woodside Habitat furniture',
    eyebrow: 'Custom Furniture Manufacturer · Sector 104, Dwarka Expressway, Gurugram',
    h1: 'Custom Furniture in Gurugram — Built Factory-Direct to Your Exact Space',
    lead:
      'Founded in 2010 and led by Priyansh Dhawan, Woodside Habitat crafts custom residential and commercial furniture inside our 10,000 sq. ft. Gurugram factory. From bespoke lounge sofas and fluted hydraulic beds to marble boardroom tables and wardrobes, every piece is sized, upholstered, and finished directly without showroom markups.',
    primaryImage: '/media/interior-heritage-arch.jpg',
    imageAlt: 'Custom furniture manufactured at Woodside Habitat in Sector 104 Dwarka Expressway Gurugram',
    serviceName: 'Custom Furniture Manufacturing in Gurugram',
    priceRange: '₹48,000 – ₹9.5L+ Custom Orders',
    highlights: [
      {
        title: '10,000 Sq. Ft. In-House Plant',
        desc: 'Direct CNC joinery, seasoned Burmese teak frames, German Hettich channels & Italian PU finishing under one roof.',
      },
      {
        title: 'Exact Dimension & Fabric Customisation',
        desc: 'Choose stone veined tops, walnut/oak veneers, champagne brass plinths & fire-retardant upholstery tailored to your floor plan.',
      },
      {
        title: 'Serving All Gurugram Sectors',
        desc: 'Fast site measurement & white-glove delivery across Dwarka Expressway, Golf Course Road, DLF Phase 1–5, Sohna Road & NCR.',
      },
    ],
    specs: [
      ['Core Timber & Boards', 'Kiln-Dried Teak, CenturyPly Club Prime BWP, Action Tesa HDHMR'],
      ['Surface Coatings', 'ICA & Sirca Italian Polyurethane, Fenix NTM Super-Matte, Merino'],
      ['Hardware Standards', 'Hettich Germany & Grass Austria Concealed Soft-Close'],
      ['Starting Lead Time', '18–32 Days Direct Factory Dispatch'],
      ['Developer Track Record', 'Trusted by Signature Global, Anant Raj, Ansal, KFG Developers & CBS'],
    ],
    areas: [
      'Dwarka Expressway (Sectors 102–114)',
      'Golf Course Road & DLF Phase 1–5',
      'Golf Course Extension Road',
      'Sohna Road & New Gurgaon',
      'Cyber City & Udyog Vihar',
      'South & West Delhi NCR',
    ],
    faqs: [
      {
        q: 'Where can I order custom furniture in Gurugram direct from the factory?',
        a: 'Visit Woodside Habitat at Plot No. 111, Sector 104, Dwarka Expressway, Gurugram (open daily 10:00 AM – 8:00 PM) or call +91 88222 22249 to inspect custom sofas, beds, dining tables, and modular millwork crafted in our 10,000 sq. ft. factory.',
      },
      {
        q: 'How is Woodside Habitat custom furniture better than readymade retail showrooms?',
        a: 'Retail furniture relies on fixed sizes and opaque MDF frames. Woodside Habitat fabricates every piece in kiln-dried teak, CenturyPly BWP ply, and certified hardware to your exact wall dimensions with up to 10+ years warranty.',
      },
    ],
  },
  {
    slug: 'modular-kitchen-gurugram.html',
    shortLabel: 'Modular Kitchens Gurugram',
    title: 'Modular Kitchens in Gurugram — Factory-Built Acrylic & Italian PU Kitchens | Woodside Habitat',
    description:
      'Explore factory-built modular kitchens in Gurugram starting ₹1,800/sq. ft. (Acrylic) & ₹2,200/sq. ft. (French Matte PU) at Woodside Habitat, Sector 104 Dwarka Expressway. CenturyPly BWP + Hettich Germany.',
    keywords:
      'modular kitchen Gurugram, modular kitchen factory Gurgaon, acrylic modular kitchen price Gurugram, PU modular kitchen Dwarka Expressway, island kitchen Gurgaon, Hettich modular kitchen Sector 104',
    eyebrow: 'German CNC Kitchen Plant · Plot 111, Sector 104, Gurugram',
    h1: 'Modular Kitchens in Gurugram — Acrylic, French Matte PU & Island Systems',
    lead:
      'Woodside Habitat engineers waterproof, laser-edge-banded modular kitchens inside our 10,000 sq. ft. Gurugram manufacturing facility. Combining CenturyPly Club Prime BWP marine carcasses, Action Tesa HDHMR, Specta Quartz countertops, and German Hettich / Austrian Grass hardware, we build L-shaped, U-shaped, parallel, island kitchens, and executive office pantries that last.',
    primaryImage: '/media/luxury-modular-kitchen.jpg',
    imageAlt: 'Luxury island modular kitchen built at Woodside Habitat Gurugram factory',
    serviceName: 'Modular Kitchen Manufacturing & Installation in Gurugram',
    priceRange: 'Acrylic from ₹1,800/sq. ft. · French Matte PU from ₹2,200/sq. ft.',
    highlights: [
      {
        title: 'Acrylic & ICA Italian PU',
        desc: 'Mirror-gloss Merino acrylic kitchens from ₹1,800/sq. ft. and dust-free ICA French Matte PU kitchens from ₹2,200/sq. ft.',
      },
      {
        title: '100% Moisture-Shield Carcass',
        desc: 'Hot-air PUR edge sealing on CenturyPly BWP marine plywood prevents swelling around sinks, dishwashers, and humid zones.',
      },
      {
        title: 'German Hettich & Grass Motion',
        desc: 'Lifetime-grade soft-close tall pantries, magic corners, tandem drawers & concealed pocket appliance garages.',
      },
    ],
    specs: [
      ['Carcass Options', 'CenturyPly Club Prime BWP Marine Ply + Action Tesa HDHMR'],
      ['Shutter Finishes', 'Merino Acrylic (₹1,800/sq. ft.), ICA PU (₹2,200/sq. ft.), Fenix NTM'],
      ['Countertop Slabs', 'Specta Engineered Quartz & Imported Marble Profiles'],
      ['Hardware Suite', 'Hettich InnoTech Atira / Quadro & Grass Nova Pro'],
      ['Factory Warranty', 'Up to 12 Years Structural Carcass & Hardware Support'],
    ],
    areas: [
      'Sector 104 & Dwarka Expressway Societies',
      'DLF Magnolias, Camellias & Crest',
      'Golf Course Extension Apartments',
      'Signature Global & M3M Residences',
      'Corporate Executive Office Pantries',
      'Builder Sample Flat Kitchens NCR',
    ],
    faqs: [
      {
        q: 'What is the cost of a factory-built modular kitchen in Gurugram?',
        a: 'At Woodside Habitat, high-gloss acrylic modular kitchens start from ₹1,800 / sq. ft. and French Matte ICA Italian PU modular kitchens start from ₹2,200 / sq. ft., including certified CenturyPly/HDHMR board and Hettich soft-close hardware specs.',
      },
      {
        q: 'How many days does it take to install a modular kitchen in Gurugram?',
        a: 'After 3D layout sign-off and laser site measurement from our Dwarka Expressway desk, complete factory fabrication and on-site installation takes 28 to 40 days.',
      },
    ],
  },
  {
    slug: 'factory-furniture-gurugram.html',
    shortLabel: '10,000 Sq. Ft. Factory Furniture',
    title: 'Factory Furniture in Gurugram — 10,000 Sq. Ft. Direct Woodworking Plant | Woodside Habitat',
    description:
      'Skip site carpentry delays and broker commissions. Visit Woodside Habitat’s 10,000 sq. ft. factory furniture unit in Gurugram for CNC-milled modular kitchens, wardrobes, corporate offices & luxury furniture.',
    keywords:
      'factory furniture Gurugram, furniture factory in Gurgaon, modular furniture factory Dwarka Expressway, factory finished furniture NCR, CNC woodworking Gurugram, direct factory furniture',
    eyebrow: 'Direct Manufacturing · 10,000 Sq. Ft. In-House Plant',
    h1: 'Factory Furniture in Gurugram — Precision CNC Engineering, Zero Middlemen',
    lead:
      'When you commission site carpenters, noisy cutting, inconsistent hand-glued laminates, and delayed schedules hurt your home or commercial launch. Woodside Habitat manufactures furniture, cabinetry, acoustic paneling, and stone-top tables inside our 10,000 sq. ft. Gurugram facility under sole founder Priyansh Dhawan — delivering machine-grade joints directly to site.',
    primaryImage: '/media/factory-cnc-milling.jpg',
    imageAlt: 'Inside Woodside Habitat 10,000 sq. ft. CNC furniture factory in Gurugram',
    serviceName: 'Factory-Direct Furniture & Modular Millwork Manufacturing',
    priceRange: 'Factory-Direct Transparent BOQ Pricing',
    highlights: [
      {
        title: 'CNC Routing & PUR Edge-Banding',
        desc: 'Zero-seam hot-air edge-banding keeps moisture and termites permanently sealed out compared to manual adhesive.',
      },
      {
        title: 'Pressurized Paint & PU Spray Booth',
        desc: 'Even automotive-grade ICA & Sirca Italian matte and metallic finishes impossible to replicate on an active construction site.',
      },
      {
        title: 'Batch-Verified Material Receipts',
        desc: 'Clients, architects, and B2B procurement heads can inspect raw Hettich, CenturyPly, Fenix & Action Tesa sheets pre-assembly.',
      },
    ],
    specs: [
      ['Plant Footprint', '10,000 Sq. Ft. Integrated Woodworking, PU & Upholstery Unit'],
      ['Machinery', 'Precision Multi-Axis CNC Router, Automatic Beam Saw & PUR Bander'],
      ['Quality Audit', 'Dedicated Supervision by Sole Founder Priyansh Dhawan'],
      ['Client Segment', 'Homeowners, Architects, Corporates, Salons & Real Estate Developers'],
      ['Direct Visit Desk', 'Plot No. 111, Sector 104, Dwarka Expressway, Gurugram'],
    ],
    areas: [
      'Gurugram Industrial & Commercial Belts',
      'Dwarka Expressway Residential & Retail Corridors',
      'Sohna Road & Manesar Commercial Hubs',
      'New Delhi Farmhouses & South Delhi Villas',
      'Noida & Faridabad Turnkey Handovers',
      'Pan-India Crated B2B Dispatches',
    ],
    faqs: [
      {
        q: 'Why choose factory-made furniture over a local carpenter in Gurugram?',
        a: 'Factory furniture is cut within 0.2mm CNC tolerance, sealed with industrial PUR edge-banders, and finished inside dust-free spray booths — giving clean corners, zero chemical odor on-site, and rapid 3–6 day site assembly.',
      },
      {
        q: 'Can I inspect the materials before my furniture goes into production?',
        a: 'Yes. Schedule a studio & material walk-through with Priyansh Dhawan at Plot No. 111, Sector 104, Dwarka Expressway to verify exact plywood cores, laminate sheets, quartz slabs, and German hardware.',
      },
    ],
  },
  {
    slug: 'wardrobes-gurugram.html',
    shortLabel: 'Walk-In Wardrobes Gurugram',
    title: 'Walk-In Wardrobes & Sliding Closets in Gurugram | Woodside Habitat',
    description:
      'Custom floor-to-ceiling walk-in wardrobes, fluted tinted glass shutters, sensor LED dressers & sliding closets crafted in Gurugram by Woodside Habitat.',
    keywords:
      'walk in wardrobe Gurugram, modular wardrobe factory Gurgaon, fluted glass wardrobe Dwarka Expressway, sliding wardrobe price Gurugram, custom closet designer Sector 104',
    eyebrow: 'Luxury Dressing Systems · Sector 104, Gurugram',
    h1: 'Walk-In Wardrobes & Fluted Glass Closets in Gurugram',
    lead:
      'Woodside Habitat designs and manufactures full-height walk-in wardrobes, anodized aluminum glass shutters, island jewellery dressers, and soft-close pull-out organizers inside our 10,000 sq. ft. Gurugram plant. Built with moisture-proof Action Tesa HDHMR cores and Hettich motion systems for residential penthouses and builder show residences.',
    primaryImage: '/media/luxury-modular-wardrobe.jpg',
    imageAlt: 'Illuminated walk-in glass wardrobe built in Gurugram by Woodside Habitat',
    serviceName: 'Custom Walk-In Wardrobe & Closet Systems in Gurugram',
    priceRange: 'Starting ₹1,650 / sq. ft.',
    highlights: [
      {
        title: 'Fluted Bronze & Smoked Glass',
        desc: 'Slim champagne aluminum profiles paired with toughened tinted or ribbed glass and integrated warm vertical LEDs.',
      },
      {
        title: 'Tailored Internal Storage',
        desc: 'Velvet-lined watch trays, pull-out trouser racks, shoe carousels, and concealed digital locker cabinets.',
      },
      {
        title: 'Developer & Villa Scale',
        desc: 'Single master dressing suites or bulk sample-flat apartment wardrobe execution delivered on strict schedule.',
      },
    ],
    specs: [
      ['Core Panel', 'Action Tesa HDHMR / CenturyPly BWP Structural Partition'],
      ['Shutter Options', 'Fluted Tinted Glass, One Skin Velvet Matte, Veneer & Fenix'],
      ['Lighting', 'Motion-Sensor 3000K Aluminum Recessed Channels'],
      ['Hardware', 'Hettich TopLine / SlideLine & Heavy-Duty Concealed Hinges'],
      ['Delivery Window', '25–30 Days Factory Turnkey Handover'],
    ],
    areas: [
      'Dwarka Expressway Luxury Apartments',
      'Golf Course Road Penthouses',
      'DLF Phase 1–5 Residences',
      'Sushant Lok & Nirvana Country Villas',
      'Builder Model Flats Across NCR',
      'Boutique Hospitality Suites',
    ],
    faqs: [
      {
        q: 'What is the starting cost of a custom walk-in wardrobe in Gurugram?',
        a: 'Factory-finished modular wardrobes at Woodside Habitat start from ₹1,650 / sq. ft. depending on shutter finish (laminate, One Skin suede lacquer, Italian PU, or anodized fluted glass) and internal organizer accessories.',
      },
      {
        q: 'Do you include automatic closet lighting inside wardrobes?',
        a: 'Yes. We mill recessed aluminum channels directly into wardrobe carcasses at our Gurugram factory for warm sensor-triggered door and drawer lighting with zero exposed wires.',
      },
    ],
  },
  {
    slug: 'sofas-beds-dining-gurugram.html',
    shortLabel: 'Sofas, Beds & Dining',
    title: 'Luxury Sofas, Hydraulic Beds & Marble Dining Tables in Gurugram | Woodside Habitat',
    description:
      'Shop factory-made curved bouclé sofas, cognac reception lounges, hydraulic master beds & Italian marble / Specta quartz dining & boardroom tables in Gurugram.',
    keywords:
      'luxury sofas Gurugram, hydraulic bed factory Gurgaon, marble dining table Gurugram, custom sofa maker Dwarka Expressway, commercial lounge seating India',
    eyebrow: 'Bespoke Seating, Suites & Stone Tables · Gurugram',
    h1: 'Bespoke Sofas, Hydraulic Beds & Marble Dining Suites in Gurugram',
    lead:
      'Furnish residences, VIP lounges, luxury salons, and corporate boardrooms with contract-grade loose furniture fabricated inside Woodside Habitat’s Gurugram factory. Every sofa frame is seasoned Burmese teak, every bed uses heavy-duty lift hydraulics, and every marble or quartz dining table supports custom lengths from 6 ft to 16 ft.',
    primaryImage: '/media/sofa-showroom-white.png',
    imageAlt: 'Sculpted bouclé lounge sofa made in Gurugram by Woodside Habitat',
    serviceName: 'Bespoke Sofas, Beds & Dining Tables in Gurugram',
    priceRange: 'Sofas from ₹1.15L · Beds from ₹1.05L · Dining from ₹1.45L',
    highlights: [
      {
        title: 'Sculpted Sofas & Lounge Booths',
        desc: 'Curved bouclé, cognac leatherette & olive emerald velvet seating engineered with high-resilience pocket springs.',
      },
      {
        title: 'Fluted Panel & Hydraulic Beds',
        desc: 'King/Super King upholstered channel headboards with floating nightstands and smooth pneumatic storage boxes.',
      },
      {
        title: 'Marble Dining & Boardroom Tables',
        desc: 'Book-matched Statuario quartz, Black Marquina & Italian stone slabs with optional concealed corporate power boxes.',
      },
    ],
    specs: [
      ['Sofa Structure', 'Kiln-Dried Burmese Teak + Commercial High-Density Foam'],
      ['Upholstery Brands', 'Decor Home Fabrics, Stain-Resistant Performance Velvet & Bouclé'],
      ['Bed Storage', 'CenturyPly BWP Box + Heavy-Duty Hydraulic Lift Pistons'],
      ['Table Tops', 'Specta Quartz & Natural Marble up to 16 ft Spans'],
      ['Delivery', '18–28 Days Across Gurugram, Delhi NCR & Pan-India'],
    ],
    areas: [
      'Dwarka Expressway Homes & Penthouses',
      'DLF Phase 1–5 Living & Dining Suites',
      'Luxury Salon Waiting Lounges Gurugram',
      'Corporate Boardrooms Cyber City',
      'Hospitality Lobbies & VIP Clubs',
      'New Delhi & NCR Villas',
    ],
    faqs: [
      {
        q: 'Can you customise sofa size and fabric colour to match our living room or salon?',
        a: 'Yes. Because we upholster in-house in Gurugram, you can customize seat depth, length, curve radius, brass plinth finish, and fabric from over 1,200 textures, bouclés, velvets, and commercial leatherettes.',
      },
      {
        q: 'Do you manufacture large conference and marble dining tables with cable routing?',
        a: 'Yes. We fabricate 8 ft to 16 ft marble and Specta quartz dining or corporate boardroom tables featuring integrated flip-top power boxes and concealed steel floor conduits.',
      },
    ],
  },
  {
    slug: 'commercial-interiors-gurugram.html',
    shortLabel: 'Commercial B2B Turnkey',
    title: 'B2B Commercial Interior & Turnkey Fit-Outs in Gurugram | Woodside Habitat',
    description:
      'Gurugram B2B commercial interior turnkey specialists led by Priyansh Dhawan. Corporate offices, luxury salons, mall retail showrooms & developer clubhouses — Signature Global, Anant Raj, Ansal, KFG, CBS.',
    keywords:
      'B2B commercial interiors Gurugram, office interior turnkey Gurgaon, luxury salon interior designer Gurugram, mall showroom fitout contractor, developer clubhouse interiors Dwarka Expressway',
    eyebrow: 'B2B Turnkey Division · Trusted by Top NCR Developers',
    h1: 'B2B Commercial Interiors — Offices, Luxury Salons, Malls & Developer Projects',
    lead:
      'Led exclusively by Managing Director Priyansh Dhawan, Woodside Habitat partners directly with enterprises, hospitality founders, and major NCR builders — Signature Global, Anant Raj, Ansal, KFG Developers, and CBS — to deliver multi-floor corporate offices, luxury salons, mall anchor stores, and turnkey clubhouses from our 10,000 sq. ft. factory.',
    primaryImage: '/media/project-commercial-atrium.png',
    imageAlt: 'Commercial turnkey lobby and workspace delivered by Woodside Habitat in Gurugram',
    serviceName: 'B2B Commercial Interior Design & Turnkey Execution',
    priceRange: 'Commercial Turnkey Starting ₹1,650 / sq. ft.',
    highlights: [
      {
        title: 'Corporate Offices & Workspaces',
        desc: 'MD cabins, modular workstation clusters, Fenix NTM boardrooms, acoustic paneling & breakout pantries (from ₹1,650/sq. ft.).',
      },
      {
        title: 'Luxury Salons & Aesthetics Studios',
        desc: 'Illuminated styling bays, waterproof quartz shampoo stations & curved bouclé reception counters (from ₹1,850/sq. ft.).',
      },
      {
        title: 'Malls & Flagship Retail Showrooms',
        desc: 'Pre-milled perimeter vitrines, Cross Bond ACP storefronts & display gondolas ready for overnight mall installation.',
      },
    ],
    specs: [
      ['Developer Clients', 'Signature Global, Anant Raj, Ansal, KFG Developers & CBS'],
      ['Execution Capacity', 'Scalable Corporate Floors, Salons, Mall Units & Developer Towers'],
      ['Billing & Compliance', 'Single-Point B2B GST BOQ Billing with Fixed Handover Dates'],
      ['Certified Brands', 'Hettich, Grass, CenturyPly, Action Tesa FR, Fenix NTM, ICA PU, Cross Bond'],
      ['Leadership', 'Direct Oversight by Sole Founder Priyansh Dhawan'],
    ],
    areas: [
      'Dwarka Expressway Commercial Hubs',
      'Cyber City & Udyog Vihar Offices',
      'Golf Course Road & Extension Commercial Towers',
      'Malls & High-Street Retail Delhi NCR',
      'Developer Clubhouses & Sales Galleries',
      'Pan-India B2B Multi-City Rollouts',
    ],
    faqs: [
      {
        q: 'Which real estate developers and commercial clients have worked with Woodside Habitat?',
        a: 'Woodside Habitat has executed turnkey commercial fit-outs, clubhouses, corporate wings, and experience galleries for leading groups including Signature Global, Anant Raj, Ansal, KFG Developers, and CBS.',
      },
      {
        q: 'Can you fabricate retail mall fixtures for fast overnight site installation?',
        a: 'Yes. Because perimeter shelving, reception monoliths, cashwraps, and lit niches are pre-assembled and QC-tested inside our 10,000 sq. ft. Gurugram plant, on-site mall night fitment is clean, quiet, and fast.',
      },
    ],
  },
  {
    slug: 'curtains-drapery-gurugram.html',
    shortLabel: 'Curtains & Drapery',
    title: 'Motorized Curtains, Sheers & Acoustic Drapery in Gurugram | Woodside Habitat',
    description:
      'Custom stitched Belgian linen sheers, triple-weave blackout curtains & Somfy/BMS motorized drapery tracks up to 24 ft height in Gurugram by Woodside Habitat.',
    keywords:
      'custom curtains Gurugram, motorized curtains Gurgaon, acoustic drapery office Dwarka Expressway, blackout curtains Sector 104, Belgian sheer curtains NCR',
    eyebrow: 'Bespoke Window Architecture · Gurugram',
    h1: 'Custom Curtains, Motorized Tracks & Acoustic Drapery in Gurugram',
    lead:
      'Complete architectural spaces with tailor-stitched Belgian linen sheers, triple-weave blackout drapery, and smooth motorized curtain tracks supporting up to 24 ft double-height spans. Serving luxury residences, corporate conference rooms, hospitality lounges, and boutique studios across Gurugram.',
    primaryImage: '/media/curtain-showroom.webp',
    imageAlt: 'Layered sheer and blackout motorized drapery by Woodside Habitat Gurugram',
    serviceName: 'Custom Drapery & Motorized Curtain Installation Gurugram',
    priceRange: 'Starting ₹1,600 / Panel · Full Motorised Packages',
    highlights: [
      {
        title: 'Double-Height Motorized Spans',
        desc: 'Heavy-duty silent aluminum channels integrated with remote, app, or commercial BMS automation up to 24 ft high.',
      },
      {
        title: 'Acoustic & Light-Control Fabrics',
        desc: 'Fire-retardant blackout weaves and breathable Belgian sheers from Decor Home Fabrics reduce glare and boardroom echo.',
      },
      {
        title: 'Laser Measurement & Pleating',
        desc: 'Custom ripple-fold, pinch-pleat, and concealed pelmet drop installation completed cleanly in 10–15 days.',
      },
    ],
    specs: [
      ['Textile Partner', 'Decor Home Fabrics (India & European Mill Collections)'],
      ['Control Systems', 'Manual Smooth Glide, Remote RF & App/BMS Motorized Tracks'],
      ['Maximum Height', 'Up to 24 ft Continuous Double-Height Window Spans'],
      ['Application', 'Corporate Glass Facades, Villa Living Rooms & Luxury Studios'],
      ['Turnaround', '10–15 Days Precision Stitching & Site Installation'],
    ],
    areas: [
      'Dwarka Expressway High-Rise Glass Apartments',
      'Double-Height Living Rooms DLF & Golf Course Rd',
      'Corporate Boardrooms & MD Cabins',
      'Aesthetics Studios & Private Clinics',
      'Show Residences & Clubhouses',
      'Delhi NCR Villa Estates',
    ],
    faqs: [
      {
        q: 'Do you install motorized curtains for double-height windows in Gurugram?',
        a: 'Yes. Woodside Habitat supplies and installs reinforced motorized aluminum tracks tailored for up to 24 ft double-height windows with ripple-fold sheers and triple-weave blackouts across Gurugram.',
      },
      {
        q: 'How long does custom curtain stitching and fitting take?',
        a: 'Following site laser measurement from our Sector 104, Dwarka Expressway studio, fabric stitching and complete track fitment are delivered within 10 to 15 days.',
      },
    ],
  },
];

function buildJsonLd(page) {
  const url = `${SITE_URL}/${page.slug}`;
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: page.serviceName,
          description: page.description,
          url,
          provider: {
            '@type': ['LocalBusiness', 'FurnitureStore'],
            name: COMMON_CONTACT.brandName,
            url: `${SITE_URL}/`,
            telephone: ['+91-88222-22249', '+91-79999-99564'],
            email: COMMON_CONTACT.email,
            founder: { '@type': 'Person', name: COMMON_CONTACT.founder },
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Plot No. 111, Sector 104, Dwarka Expressway',
              addressLocality: 'Gurugram',
              addressRegion: 'Haryana',
              addressCountry: 'IN',
            },
          },
          areaServed: [
            { '@type': 'City', name: 'Gurugram' },
            { '@type': 'Place', name: 'Dwarka Expressway, Gurugram' },
            { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
          ],
          image: `${SITE_URL}${page.primaryImage}`,
          offers: {
            '@type': 'Offer',
            priceSpecification: { '@type': 'PriceSpecification', description: page.priceRange },
            availability: 'https://schema.org/InStock',
          },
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
            { '@type': 'ListItem', position: 1, name: 'Woodside Habitat Home', item: `${SITE_URL}/` },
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
  const canonicalUrl = `${SITE_URL}/${page.slug}`;
  const siblingLinks = LANDING_PAGES.map((p) => {
    const isCurrent = p.slug === page.slug;
    return `<a href="/${p.slug}" class="pill-link${isCurrent ? ' active' : ''}">${p.shortLabel}</a>`;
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
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${page.title}" />
    <meta property="og:description" content="${page.description}" />
    <meta property="og:image" content="${SITE_URL}${page.primaryImage}" />
    <meta property="og:locale" content="en_IN" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="icon" type="image/jpeg" href="/media/woodside-crest.jpg" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="alternate" type="text/plain" title="Woodside Habitat AI Overview" href="/llms.txt" />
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
      .brand { display: flex; align-items: center; gap: 10px; font-family: 'Fraunces', serif; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold-light); font-weight: 600; font-size: 0.95rem; }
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
      .eyebrow { font-size: 0.7rem; letter-spacing: 0.26em; text-transform: uppercase; color: var(--gold); margin: 0 0 12px; }
      h1, h2, h3 { font-family: 'Fraunces', Georgia, serif; font-weight: 500; margin-top: 0; }
      h1 { font-size: clamp(1.9rem, 3.8vw, 3.1rem); line-height: 1.12; color: var(--ivory); margin-bottom: 16px; }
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
    </style>
  </head>
  <body>
    <header class="topbar">
      <div class="wrap topbar-inner">
        <a href="/" class="brand">
          <img src="/media/woodside-crest.jpg" alt="Woodside Habitat Gurugram" />
          <span>Woodside Habitat</span>
        </a>
        <div class="cta-row">
          <a href="${COMMON_CONTACT.phones[0].href}" class="btn btn-outline">${COMMON_CONTACT.phones[0].label}</a>
          <a href="/#visit" class="btn btn-gold">Get Factory Quote</a>
        </div>
      </div>
    </header>

    <main class="wrap">
      <nav aria-label="Breadcrumb" style="padding-top: 18px; font-size: 0.78rem; color: var(--gold);">
        <a href="/">Woodside Habitat Home</a> &nbsp;/&nbsp; <span>${page.shortLabel}</span>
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
        <h2 class="section-title">Why Woodside Habitat in Gurugram (${page.priceRange})</h2>
        <div class="grid-3">
${highlightCards}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Verified Factory Specifications</h2>
        <div class="card">
${specRows}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">Gurugram &amp; Delhi NCR Coverage</h2>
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
          <p class="eyebrow">Explore All Gurugram Factory Guides</p>
          <div class="pill-row">
          ${siblingLinks}
          <a href="/" class="pill-link">Full Interactive Website</a>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap foot-grid">
        <div>
          <strong style="color: var(--gold-light);">${COMMON_CONTACT.brandName}</strong> · Founded by ${COMMON_CONTACT.founder}<br />
          ${COMMON_CONTACT.address} · ${COMMON_CONTACT.hours}
        </div>
        <div>
          Call: <a href="${COMMON_CONTACT.phones[0].href}" style="color: var(--gold-light);">${COMMON_CONTACT.phones[0].label}</a> |
          <a href="${COMMON_CONTACT.phones[1].href}" style="color: var(--gold-light);">${COMMON_CONTACT.phones[1].label}</a><br />
          Email: <a href="mailto:${COMMON_CONTACT.email}" style="color: var(--gold-light);">${COMMON_CONTACT.email}</a>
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
    const outFile = path.join(publicDir, page.slug);
    fs.writeFileSync(outFile, renderHtml(page), 'utf8');
    console.log(`Generated ${page.slug}`);
  }

const escapeXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  // Update sitemap.xml including all pages + image sitemap + feeds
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
      <image:title>Factory-Built Modular Kitchen in Gurugram — Woodside Habitat</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/luxury-modular-wardrobe.jpg</image:loc>
      <image:title>Walk-In Wardrobes Gurugram — Woodside Habitat</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/factory-cnc-milling.jpg</image:loc>
      <image:title>10,000 Sq. Ft. Custom Furniture &amp; Kitchen Factory Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/project-commercial-atrium.png</image:loc>
      <image:title>B2B Commercial Turnkey Office &amp; Showroom Interiors Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/sofa-cognac-slate.png</image:loc>
      <image:title>Custom Factory Furniture &amp; Lounge Sofas Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/dining-dark-marble.jpg</image:loc>
      <image:title>Custom Marble Dining &amp; Corporate Boardroom Tables Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/bed-golden-suite.png</image:loc>
      <image:title>Hydraulic Master Beds Gurugram — Woodside Habitat</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/curtain-showroom.webp</image:loc>
      <image:title>Motorized Curtains &amp; Acoustic Drapery Gurugram</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/media/woodside-crest.jpg</image:loc>
      <image:title>Woodside Habitat Official Emblem — Gurugram</image:title>
    </image:image>
  </url>
${LANDING_PAGES.map(
  (p) => `  <url>
    <loc>${SITE_URL}/${p.slug}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${SITE_URL}${p.primaryImage}</image:loc>
      <image:title>${escapeXml(p.shortLabel)} — Woodside Habitat</image:title>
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
  console.log('Updated sitemap.xml with all 7 landing pages + feeds');
}
