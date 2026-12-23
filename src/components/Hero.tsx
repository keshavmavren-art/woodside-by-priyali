import React from 'react';
import { ArrowDown, ArrowUpRight, Briefcase, Building2, CalendarCheck2 } from 'lucide-react';
import type { BrandProfile } from '../types';
import { WoodsideArchCrest } from './Emblem';
import { HeroParticles } from './HeroParticles';
import { DeveloperPartnersShowcase } from './DeveloperPartners';

interface HeroProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
}

const MARQUEE_PILLARS = [
  'Corporate Offices & Workspaces',
  'Luxury Salons & Studios',
  'Malls & Retail Showrooms',
  'Commercial Turnkey Projects',
  'Developer Sample Flats & Clubhouses',
  'Modular Kitchens & Pantries',
  'Executive Walk-In Wardrobes',
  'Custom Contract Seating & Drapery',
];

const MARQUEE_MATERIALS = [
  '10,000 SQ. FT. GURUGRAM FACTORY',
  'TRUSTED BY SIGNATURE GLOBAL · ANANT RAJ · ANSAL · KFG · CBS',
  'CENTURYPly BWP MARINE GRADE',
  'HETTICH & GRASS AUSTRIA',
  'FENIX NTM & ICA ITALIAN PU',
  'ACTION TESA HDHMR',
  'SPECTA QUARTZ',
  'PLOT 111 · SECTOR 104 · DWARKA EXPRESSWAY',
  '10+ YEARS COMMERCIAL WARRANTY',
];

const COMMERCIAL_CATEGORIES = [
  'Custom Factory Furniture',
  'Modular Kitchens Gurugram',
  'Corporate Offices & Workspaces',
  'Luxury Salons & Studios',
  'Malls & Retail Showrooms',
  'Large-Scale Turnkey Execution',
];

export function Hero({ brand, onScrollTo }: HeroProps) {
  return (
    <div id="top">
      {/* Main Full-Screen Olive Emerald B2B Commercial Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden noise py-16 sm:py-22 px-4 sm:px-8">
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
          className="absolute inset-x-0 bottom-0 mx-auto h-[46vh] opacity-[0.16] hidden sm:block pointer-events-none"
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
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-7">
            <span className="h-px w-8 sm:w-20 bg-gradient-to-r from-transparent to-[#C8A45D]/70" />
            <span className="eyebrow tracking-[0.26em] sm:tracking-[0.34em] text-center">
              B2B Commercial Interior &amp; Turnkey Execution Specialists
            </span>
            <span className="h-px w-8 sm:w-20 bg-gradient-to-l from-transparent to-[#C8A45D]/70" />
          </div>

          <WoodsideArchCrest />

          {/* Monumental Display Heading */}
          <div className="mt-7">
            <p className="text-[11px] sm:text-xs tracking-[0.34em] uppercase text-[#E5C98B]/85 mb-2">
              Official Home of Woodside Habitat · Founded {brand.foundedYear} · Led by {brand.founderName}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl md:text-7xl lg:text-[4.5rem] font-semibold tracking-[0.06em] uppercase gold-text leading-[1.06]">
              {brand.heroHeadline}
              <span className="block mt-2.5 text-xs sm:text-base md:text-lg tracking-[0.22em] text-[#F4EFE3]/92 font-medium normal-case font-sans">
                Woodside Habitat (woodsidehabitat.in) — Modular Kitchens, Custom Wooden Furniture &amp; Luxury Furnishings in Sector 104, Gurugram
              </span>
            </h1>
            <p className="mt-3 max-w-3xl mx-auto text-xs sm:text-sm tracking-[0.16em] uppercase text-[#E5C98B] font-medium">
              Factory-Direct Furniture Outlet · Modular Kitchens · B2B Commercial Turnkey Interiors
            </p>
            <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#F4EFE3]/84 leading-relaxed font-light">
              {brand.heroSubheadline}
            </p>

            {/* Core B2B Sector Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {COMMERCIAL_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => onScrollTo('collections')}
                  className="px-3.5 py-1.5 rounded-full bg-[#162E22]/85 border hairline text-[11px] text-[#E5C98B] hover:border-[#E5C98B] hover:bg-[#1D3A2B] transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Primary B2B Action Triad */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold">
              Request a Commercial Quote <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button type="button" onClick={() => onScrollTo('portfolio')} className="btn btn-outline">
              <Building2 className="w-3.5 h-3.5" /> Book a B2B Consultation
            </button>
            <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-dark">
              <CalendarCheck2 className="w-3.5 h-3.5 text-[#C8A45D]" /> Schedule a Site Visit
            </button>
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('developers')}
            className="mt-9 inline-flex flex-col items-center gap-1.5 text-[10px] tracking-[0.35em] uppercase text-[#B4C0B7] hover:text-[#E5C98B] transition-colors"
          >
            <span>Trusted Developers &amp; Factory Metrics</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#C8A45D]" />
          </button>
        </div>
      </section>

      {/* Trusted By / Key Developer Partners Bar Right Below Hero */}
      <DeveloperPartnersShowcase
        variant="hero-bar"
        onSelectPartner={() => onScrollTo('portfolio')}
      />

      {/* Architectural Hairline-Divided Metrics Band */}
      <section id="stats-band" className="scroll-mt-28 relative border-b hairline bg-[#162E22]/85 noise">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
          <div className="text-center mb-10">
            <p className="inline-flex items-center gap-2 text-[10px] tracking-[0.38em] uppercase text-[#C8A45D] mb-2">
              <Briefcase className="w-3.5 h-3.5" /> 10,000 Sq. Ft. In-House Plant · Dwarka Expressway Studio
            </p>
            <p className="text-xs sm:text-sm text-[#F4EFE3]/78">
              {brand.address} · {brand.hours} · Pan-India Commercial Execution
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 rounded-3xl overflow-hidden border hairline bg-[#11241B]/45">
            {brand.stats.map((st, i) => (
              <div
                key={st.label}
                className={`py-7 sm:py-8 px-4 text-center border-b hairline ${
                  i >= brand.stats.length - 2 ? 'lg:border-b-0' : ''
                } ${i === brand.stats.length - 3 ? 'lg:border-b-0' : ''} ${
                  i % 3 !== 2 ? 'lg:border-r' : ''
                } ${i % 2 === 0 ? 'border-r lg:border-r' : ''}`}
              >
                <p className="font-display text-3xl sm:text-5xl font-medium gold-text leading-none">{st.value}</p>
                <p className="mt-3 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#B4C0B7]">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dual Marquee Ribbons */}
        <div className="border-t hairline py-3.5 overflow-hidden bg-[#11241B]/75">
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
                className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D]/75 whitespace-nowrap flex items-center gap-8"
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
