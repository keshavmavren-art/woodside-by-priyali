import React from 'react';
import { Award, Building2, Factory, Home } from 'lucide-react';
import type { BrandProfile } from '../types';

export function Manifesto({ brand, onScrollTo }: { brand: BrandProfile; onScrollTo: (id: string) => void }) {
  const pillars = [
    {
      icon: Home,
      badge: 'Retail Showroom · MG Road',
      title: 'Private Residences & Homeowners',
      desc: 'Bespoke luxury furniture, custom curtains, Italian marble dining suites, hydraulic beds, and signature living ensembles tailored to your floor plan.',
      cta: 'Explore Collections',
      target: 'collections',
    },
    {
      icon: Building2,
      badge: 'Turnkey Interior Architecture',
      title: 'Architects & Interior Designers',
      desc: 'Precision-engineered modular kitchens, floor-to-ceiling fluted glass wardrobes, and 2D/3D execution support with dedicated project managers.',
      cta: 'Launch Space Estimator',
      target: 'estimator',
    },
    {
      icon: Factory,
      badge: 'ISO 9001 & FIEO Exporter',
      title: 'In-House Manufactory & Exports',
      desc: 'Our 50,000 sq. ft. Gurugram facility employs 200+ specialists manufacturing for Pan-India residences, hospitality venues, and international importers.',
      cta: 'Inspect Material Standards',
      target: 'factory',
    },
  ];

  return (
    <section id="manifesto" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden noise bg-[#11241B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="eyebrow justify-center mb-4">
            <span>01 · The Atelier Manifesto</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.14]">
            A New Chapter of Craftsmanship: <span className="gold-text italic">Woodside by Priyali</span>
          </h2>
          <p className="mt-6 font-display italic text-lg sm:text-xl text-[#E5C98B]/90">
            &ldquo;Not merely showroom pieces. Living architecture built from certified timber, global hardware, and generational artistry.&rdquo;
          </p>
          <p className="mt-6 text-sm sm:text-base text-[#B4C0B7] leading-relaxed">
            Evolving from over a decade and a half of residential and commercial excellence since {brand.foundedYear},{' '}
            <strong className="text-[#F4EFE3] font-medium">Woodside by Priyali</strong> brings our showroom heritage and our{' '}
            <strong className="text-[#F4EFE3] font-medium">50,000 sq. ft. Gurugram manufactory</strong> under one luxury roof. Whether furnishing a single master bedroom or executing a turnkey villa across India, every joint, fabric pleat, and lacquer coat is produced under our direct supervision.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card-luxe p-7 sm:p-8 flex flex-col justify-between">
                <div className="card-glow" />
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 border hairline bg-[#162E22] flex items-center justify-center text-[#C8A45D]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]/80">{item.badge}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#F4EFE3] mb-3">{item.title}</h3>
                  <p className="text-sm text-[#B4C0B7] leading-relaxed">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollTo(item.target)}
                  className="mt-7 pt-4 border-t hairline-soft text-left text-[10px] tracking-[0.28em] uppercase text-[#E5C98B] hover:text-[#C8A45D] transition-colors"
                >
                  {item.cta} →
                </button>
              </div>
            );
          })}
        </div>

        {/* Certification Strip */}
        <div className="mt-10 card-luxe px-6 py-4 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-[11px] tracking-[0.24em] uppercase text-[#E5C98B]/80">
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> ISO 9001 Quality Certified
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> FIEO Registered Global Exporter
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> Up to 10+ Years Structural Warranty
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> Easy EMI Financing Available
          </span>
        </div>
      </div>
    </section>
  );
}
