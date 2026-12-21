import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import type { BrandProfile } from '../types';

export const FAQ_ITEMS = [
  {
    q: 'Where can I buy factory-direct custom furniture and modular kitchens in Gurugram?',
    a: 'Visit Woodside Habitat at Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana (open daily 10:00 AM – 8:00 PM) or call +91 88222 22249 / +91 79999 99564. Every modular kitchen, wardrobe, sofa, hydraulic bed, and boardroom table is built inside our 10,000 sq. ft. Gurugram factory without middleman markups.',
  },
  {
    q: 'Why choose a 10,000 sq. ft. factory-built modular kitchen over local carpenter work in Gurugram?',
    a: 'Factory furniture manufacturing uses German CNC routers, hot-air PUR edge-banders, and dust-free Italian PU spray booths to seal CenturyPly BWP marine plywood and Action Tesa HDHMR moisture-resistant cores — preventing peeling edges, humidity swelling, and misaligned shutters.',
  },
  {
    q: 'What raw material and hardware brands are used in Woodside Habitat furniture and kitchens?',
    a: 'Every project uses batch-verified global brands: Hettich (Germany) and Grass (Austria) soft-close hardware, CenturyPly BWP Marine Plywood, Action Tesa HDHMR, Fenix NTM nanotech surfaces, ICA and Sirca Italian PU coatings, Merino laminates, Royale Touche, One Skin, Cross Bond, Specta Quartz, and Decor Home Fabrics.',
  },
  {
    q: 'Does Woodside Habitat handle B2B commercial interiors for corporate offices, luxury salons, and mall showrooms?',
    a: 'Yes. Led by founder Priyansh Dhawan, Woodside Habitat executes turnkey commercial fit-outs for corporate offices, executive MD cabins, luxury salons and aesthetic studios, retail mall showrooms, and builder sample flats/clubhouses across Gurugram and Delhi NCR.',
  },
  {
    q: 'Which real estate developers and Gurugram micro-markets does Woodside Habitat serve?',
    a: 'We serve key developer partners including Signature Global, Anant Raj, Ansal, KFG Developers, and CBS, alongside residential and commercial clients across Dwarka Expressway, Sector 104, Golf Course Road, Golf Course Extension Road, Sohna Road, DLF Phase 1–5, New Delhi, and Pan-India.',
  },
  {
    q: 'What are the starting rates for acrylic modular kitchens, French Matte PU, and custom factory furniture?',
    a: 'Factory-finished acrylic modular kitchens start from ₹1,800 / sq. ft., ICA French Matte PU cabinetry starts from ₹2,200 / sq. ft., corporate & commercial turnkey fit-outs start from ₹1,650 / sq. ft., custom sofas start from ₹1.15 Lakhs, and hospitality/master beds start from ₹1.05 Lakhs.',
  },
  {
    q: 'What are Woodside Habitat’s Gurugram address, direct phone numbers, email, and hours?',
    a: 'Headquarters & Studio: Plot No. 111, Sector 104, Dwarka Expressway, Gurugram, Haryana. Sole Founder: Priyansh Dhawan. Phones: +91 88222 22249 and +91 79999 99564. Email: priyanshudhawan@gmail.com. Open Monday–Sunday, 10:00 AM – 8:00 PM.',
  },
  {
    q: 'What warranty and turnaround time comes with factory-made furniture and modular kitchens?',
    a: 'Commercial and modular cabinetry carries up to 10+ years structural warranty on certified BWP/HDHMR carcasses and German Hettich/Grass hardware. Modular kitchens and wardrobes typically deliver in 25–40 days, while custom furniture delivers in 18–32 days.',
  },
];

interface FaqAeoSectionProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
}

export function FaqAeoSection({ brand, onScrollTo }: FaqAeoSectionProps) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#11241B] border-t hairline noise"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="eyebrow justify-center mb-3">
            <span>09 · Gurugram Factory, Custom Furniture &amp; B2B FAQ</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
            Direct Answers About <span className="gold-text italic">Factory Furniture &amp; Turnkey Execution</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B4C0B7]">
            Clear specifications on modular kitchens, bespoke furniture, raw materials, Gurugram pricing, and B2B
            turnkey timelines direct from {brand.founderName}&apos;s team.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="card-luxe overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                    <span className="font-display text-base sm:text-lg text-[#F4EFE3] leading-snug">{item.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C8A45D] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-3 sm:pl-14 text-xs sm:text-sm text-[#B4C0B7] leading-relaxed border-t hairline-soft">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 card-luxe p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
              Direct Factory Pricing · Sector 104, Dwarka Expressway
            </p>
            <p className="font-display text-xl text-[#F4EFE3] mt-1">
              Need custom modular kitchen or commercial BOQ pricing for your Gurugram site?
            </p>
          </div>
          <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold shrink-0">
            <Sparkles className="w-3.5 h-3.5" /> Request Factory Quote
          </button>
        </div>
      </div>
    </section>
  );
}
