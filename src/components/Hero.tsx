import React from 'react';
import { ArrowDown, ArrowUpRight, Calculator, Sparkles } from 'lucide-react';
import type { BrandProfile } from '../types';
import { WoodsideArchCrest } from './Emblem';
import { HeroParticles } from './HeroParticles';

interface HeroProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
}

const MARQUEE_PILLARS = [
  'Modular Kitchens',
  'Walk-In Wardrobes',
  'Sculpted Velvet Sofas',
  'Hydraulic Master Beds',
  'Imported Marble Dining',
  'Maharaja Accent Chairs',
  'Motorized Layered Curtains',
  'Turnkey Residences',
];

const MARQUEE_MATERIALS = [
  '50,000 SQ. FT. GURUGRAM FACTORY',
  'CENTURYPly BWP MARINE GRADE',
  'HETTICH & GRASS AUSTRIA',
  'FENIX NTM & ICA ITALIAN PU',
  'ACTION TESA HDHMR',
  'SPECTA QUARTZ',
  'DECOR HOME BELGIAN FABRICS',
  '10+ YEARS WARRANTY',
  'PAN-INDIA & EXPORT DELIVERY',
];

export function Hero({ brand, onScrollTo }: HeroProps) {
  return (
    <div id="top">
      {/* Main Full-Screen Olive Emerald Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden noise py-20 sm:py-24 px-4 sm:px-8">
        {/* Ambient Olive Emerald Glows + Lattice + Slow Gold Aura */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(85% 60% at 50% -5%, rgba(45, 89, 66, 0.62), rgba(22, 46, 34, 0.38) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(65% 45% at 50% 108%, rgba(29, 58, 43, 0.85), transparent 68%)',
            }}
          />
          <div className="absolute inset-0 jaali opacity-35" />
          <div
            className="hidden md:block absolute left-1/2 top-1/2 w-[54rem] h-[54rem] rounded-full opacity-[0.14] spin-slow"
            style={{
              background:
                'conic-gradient(transparent 0deg, rgba(200,164,93,0.55) 22deg, transparent 44deg, transparent 110deg, rgba(200,164,93,0.35) 130deg, transparent 150deg, transparent 360deg)',
            }}
          />
        </div>

        <HeroParticles />

        {/* Architectural Arched Silhouettes Backdrop */}
        <svg
          className="absolute inset-x-0 bottom-0 mx-auto h-[48vh] opacity-[0.16] hidden sm:block pointer-events-none"
          viewBox="0 0 1200 300"
          fill="none"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
        >
          <path
            d="M80 300 V120 Q80 60 135 60 Q190 60 190 120 V300 M260 300 V95 Q260 35 320 35 Q380 35 380 95 V300 M500 300 V80 Q500 18 600 18 Q700 18 700 80 V300 M820 300 V95 Q820 35 880 35 Q940 35 940 95 V300 M1010 300 V120 Q1010 60 1065 60 Q1120 60 1120 120 V300"
            stroke="#C8A45D"
            strokeWidth="1"
          />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Eyebrow Flanked by Gold Hairlines */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-8">
            <span className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#C8A45D]/70" />
            <span className="eyebrow tracking-[0.34em] text-center">
              Gurugram&apos;s Premier Furniture &amp; Interior Atelier
            </span>
            <span className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#C8A45D]/70" />
          </div>

          {/* Official Woodside Arch Crest */}
          <WoodsideArchCrest />

          {/* Monumental Editorial Display Heading */}
          <div className="mt-8">
            <p className="text-[11px] sm:text-xs tracking-[0.42em] uppercase text-[#E5C98B]/85 mb-2">
              Crafting Architectural Living Since {brand.foundedYear}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-[0.08em] uppercase gold-text leading-[1.03]">
              {brand.heroHeadline}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm tracking-[0.46em] uppercase text-[#E5C98B] font-medium">
              By Priyali
            </p>
            <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-[#F4EFE3]/82 leading-relaxed font-light">
              {brand.heroSubheadline}
            </p>
          </div>

          {/* Primary Action Triad */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold">
              Book Private Consultation <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button type="button" onClick={() => onScrollTo('collections')} className="btn btn-outline">
              <Sparkles className="w-3.5 h-3.5" /> Explore 7 Collections
            </button>
            <button type="button" onClick={() => onScrollTo('estimator')} className="btn btn-dark">
              <Calculator className="w-3.5 h-3.5 text-[#C8A45D]" /> Space Budget Estimator
            </button>
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('stats-band')}
            className="mt-10 inline-flex flex-col items-center gap-1.5 text-[10px] tracking-[0.35em] uppercase text-[#B4C0B7] hover:text-[#E5C98B] transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#C8A45D]" />
          </button>
        </div>
      </section>

      {/* Architectural Hairline-Divided Metrics Band (Direct Tribute to Reference Layout) */}
      <section id="stats-band" className="scroll-mt-28 relative border-y hairline bg-[#162E22]/85 noise">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
          <div className="text-center mb-10">
            <p className="text-[10px] tracking-[0.42em] uppercase text-[#C8A45D] mb-2">
              In-House Factory Heritage · MG Road Studio
            </p>
            <p className="text-xs sm:text-sm text-[#F4EFE3]/75">
              Plot No. 92, IDC Sector 16, MG Road, Gurugram · Open Daily till 8:00 PM · Pan-India Delivery
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 border-t hairline">
            {brand.stats.map((st, i) => (
              <div
                key={st.label}
                className={`py-8 px-4 text-center border-b hairline ${
                  i % 3 !== 2 ? 'lg:border-r' : ''
                } ${i % 2 === 0 ? 'border-r lg:border-r' : 'lg:border-r-0'}`}
              >
                <p className="font-display text-3xl sm:text-5xl font-medium gold-text leading-none">{st.value}</p>
                <p className="mt-3 text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B4C0B7]">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Marquee Ribbons */}
        <div className="border-t hairline py-3.5 overflow-hidden bg-[#11241B]/70">
          <div className="marquee-track items-center gap-8">
            {[...MARQUEE_PILLARS, ...MARQUEE_PILLARS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="marquee-item">{item}</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C8A45D]/60" />
              </span>
            ))}
          </div>
        </div>
        <div className="border-t border-[#C8A45D]/10 py-2.5 overflow-hidden bg-[#0B1711]">
          <div className="marquee-track marquee-reverse marquee-slow items-center gap-8">
            {[...MARQUEE_MATERIALS, ...MARQUEE_MATERIALS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="text-[10px] tracking-[0.34em] uppercase text-[#C8A45D]/70 whitespace-nowrap flex items-center gap-8"
              >
                <span>{item}</span>
                <span className="text-[#E5C98B]/35">◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
