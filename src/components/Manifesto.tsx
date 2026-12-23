import React from 'react';
import { Award, Building2, Factory, Scissors } from 'lucide-react';
import type { BrandProfile } from '../types';

export function Manifesto({ brand, onScrollTo }: { brand: BrandProfile; onScrollTo: (id: string) => void }) {
  const pillars = [
    {
      icon: Building2,
      badge: 'Corporate & Mall Execution',
      title: 'Corporate Offices, Malls & Showrooms',
      desc: 'Turnkey MD suites, collaborative workspaces, retail display systems, acoustic paneling, and rapid commercial fit-outs built for zero site delays.',
      cta: 'Explore Commercial Portfolio',
      target: 'portfolio',
    },
    {
      icon: Scissors,
      badge: 'Hospitality & Retail Niche',
      title: 'Luxury Salons, Studios & Clinics',
      desc: 'Backlit styling consoles, chemical-resistant cabinetry, sculpted bouclé waiting lounges, and reception monoliths crafted for high-traffic luxury environments.',
      cta: 'View Turnkey Solutions',
      target: 'collections',
    },
    {
      icon: Factory,
      badge: '10,000 Sq. Ft. Plant',
      title: 'In-House Commercial Manufactory',
      desc: 'Our 10,000 sq. ft. Gurugram facility directly executes developer BOQs for Signature Global, Anant Raj, Ansal, KFG Developers & CBS with full material traceability.',
      cta: 'Inspect Material Standards',
      target: 'factory',
    },
  ];

  return (
    <section id="manifesto" className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden noise bg-[#11241B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="eyebrow justify-center mb-4">
            <span>01 · B2B Commercial Manifesto</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.14]">
            Factory-Direct Craftsmanship:{' '}
            <span className="gold-text italic">{brand.brandName} (Woodside Habitat)</span>
          </h2>
          <p className="mt-5 font-display italic text-lg sm:text-xl text-[#E5C98B]/90">
            &ldquo;Precision modular kitchens, solid wooden furniture &amp; commercial interiors delivered directly from Sector 104, Dwarka Expressway.&rdquo;
          </p>
          <p className="mt-5 text-sm sm:text-base text-[#B4C0B7] leading-relaxed">
            Founded in {brand.foundedYear} and led exclusively by{' '}
            <strong className="text-[#F4EFE3] font-medium">{brand.founderName}</strong>,{' '}
            <strong className="text-[#F4EFE3] font-medium">WoodSide by Priyali (Woodside Habitat · woodsidehabitat.in)</strong>{' '}
            unites our residential luxury home furnishings with B2B interior execution inside our{' '}
            <strong className="text-[#F4EFE3] font-medium">10,000 sq. ft. Gurugram factory outlet</strong>. From
            custom wooden furniture and German kitchens to multi-floor corporate campuses and mall showrooms, every
            board, joint, and PU lacquer finish is manufactured under single-point owner accountability.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card-luxe p-7 sm:p-8 flex flex-col justify-between">
                <div className="card-glow" />
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl border hairline bg-[#162E22] flex items-center justify-center text-[#C8A45D] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#C8A45D]/85 text-right">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#F4EFE3] mb-3">{item.title}</h3>
                  <p className="text-sm text-[#B4C0B7] leading-relaxed">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onScrollTo(item.target)}
                  className="mt-7 pt-4 border-t hairline-soft text-left text-[10px] tracking-[0.26em] uppercase text-[#E5C98B] hover:text-[#C8A45D] transition-colors"
                >
                  {item.cta} →
                </button>
              </div>
            );
          })}
        </div>

        {/* Certification Strip */}
        <div className="mt-10 card-luxe px-6 py-4 flex flex-wrap items-center justify-center gap-5 sm:gap-10 text-[11px] tracking-[0.2em] uppercase text-[#E5C98B]/85">
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> ISO 9001 Quality Systems
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> Direct B2B Developer BOQ Billing
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> Up to 10+ Years Structural Warranty
          </span>
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C8A45D]" /> Sector 104, Dwarka Expressway
          </span>
        </div>
      </div>
    </section>
  );
}
