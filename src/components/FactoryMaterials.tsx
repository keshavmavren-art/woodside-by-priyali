import React, { useState } from 'react';
import { CheckCircle2, Factory, Layers, Shield, Sparkles } from 'lucide-react';
import type { BrandProfile, MaterialPartner } from '../types';

interface FactoryMaterialsProps {
  brand: BrandProfile;
  partners: MaterialPartner[];
  onScrollTo: (id: string) => void;
}

const ADVANTAGE_ROWS = [
  {
    criterion: 'Manufacturing Ownership',
    woodside: '10,000 sq. ft. In-House Gurugram Factory with Direct Owner Oversight',
    others: 'Outsourced to fragmented third-party workshops & site contractors',
  },
  {
    criterion: 'Core Board & Timber Grade',
    woodside: 'Certified CenturyPly BWP Marine Ply, Action Tesa HDHMR & Kiln-Dried Teak',
    others: 'Unverified commercial ply or low-density particle board',
  },
  {
    criterion: 'Hardware & Motion Precision',
    woodside: 'Genuine German Hettich & Austrian Grass Soft-Close Commercial Systems',
    others: 'Generic unbranded channels that loosen under commercial footfall',
  },
  {
    criterion: 'Surface Finishes & Cladding',
    woodside: 'Fenix NTM, ICA & Sirca Italian PU, Merino, Cross Bond & Royale Touche',
    others: 'Manual hand-pasted edges with visible peel seams',
  },
  {
    criterion: 'Commercial Accountability',
    woodside: 'Direct B2B BOQ Pricing & Fixed Schedule Handover (Signature Global, Anant Raj, CBS)',
    others: 'Escalating budgets, layered broker markups & shifting deadlines',
  },
  {
    criterion: 'Warranty & After-Sales',
    woodside: 'Up to 10+ Years Structural Warranty backed by Priyansh Dhawan & Studio Team',
    others: 'Subcontractors vanish after project billing',
  },
];

function PartnerBrandBadge({ shortMark, name }: { shortMark?: string; name: string }) {
  const code =
    shortMark ||
    name
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="w-9 h-9 rounded-xl border border-[#C8A45D]/45 bg-[#11241B] flex items-center justify-center shrink-0 shadow-[inset_0_0_12px_rgba(200,164,93,0.18)]"
    >
      <span className="font-display text-xs font-bold tracking-wider text-[#E5C98B]">{code}</span>
    </div>
  );
}

export function FactoryMaterials({ brand, partners, onScrollTo }: FactoryMaterialsProps) {
  const [selectedPartner, setSelectedPartner] = useState<MaterialPartner>(
    partners[0] || {
      name: 'Hettich',
      shortMark: 'HT',
      specialty: 'German Soft-Close Hardware & Pull-Out Channels',
      workApplied: 'Corporate cabins, retail drawers & commercial pantries',
      origin: 'Germany',
    }
  );

  return (
    <section id="factory" className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#11241B] noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          {/* Left Narrative & Factory Visual */}
          <div>
            <div className="eyebrow mb-3">
              <span>03 · 10,000 Sq. Ft. In-House Plant &amp; Raw Materials</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.12]">
              Built Inside Our <span className="gold-text italic">10,000 Sq. Ft.</span> Gurgaon Factory
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#B4C0B7] leading-relaxed">
              Unlike interior brokers who subcontract your project, <strong className="text-[#F4EFE3]">WoodSide by Priyali</strong> owns
              precision CNC routers, hot-air PUR edge-banders, Italian PU spray booths, and custom solid wood &amp; upholstery benches
              inside our 10,000 sq. ft. Gurugram factory outlet.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="card-luxe p-5">
                <Factory className="w-5 h-5 text-[#C8A45D] mb-2.5" />
                <h3 className="font-display text-lg text-[#F4EFE3]">Factory-Direct Commercial BOQ</h3>
                <p className="text-xs text-[#B4C0B7] mt-1 leading-relaxed">
                  Direct fabrication eliminates contractor markups while guaranteeing genuine CenturyPly &amp; Hettich billing.
                </p>
              </div>
              <div className="card-luxe p-5">
                <Shield className="w-5 h-5 text-[#C8A45D] mb-2.5" />
                <h3 className="font-display text-lg text-[#F4EFE3]">Commercial-Grade Durability</h3>
                <p className="text-xs text-[#B4C0B7] mt-1 leading-relaxed">
                  Moisture-sealed PUR edges, fire-retardant laminates, and heavy-duty hardware engineered for daily footfall.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold">
                Schedule Factory &amp; Site Tour
              </button>
              <button type="button" onClick={() => onScrollTo('estimator')} className="btn btn-outline">
                Calculate Commercial Scope
              </button>
            </div>
          </div>

          {/* Right CNC / Factory Showcase Card */}
          <div className="card-luxe p-3 sm:p-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border hairline">
              <img
                src={brand.factoryPhotoUrl || './media/factory-cnc-milling.jpg'}
                alt="10,000 sq. ft. factory-direct CNC woodworking plant of WoodSide by Priyali in Gurugram"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11241B] via-[#11241B]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D]">Dwarka Expressway Production</p>
                  <p className="font-display text-lg sm:text-xl text-[#F4EFE3]">{brand.factoryAddress}</p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#11241B]/90 border hairline text-[10px] tracking-[0.22em] uppercase text-[#E5C98B]">
                  10,000 Sq. Ft.
                </span>
              </div>
            </div>

            {/* Active Partner Spotlight with Brand Badge + Work Application */}
            <div className="mt-4 p-5 rounded-2xl bg-[#162E22]/90 border hairline-soft flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <PartnerBrandBadge shortMark={selectedPartner.shortMark} name={selectedPartner.name} />
                <div className="min-w-0">
                  <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
                    Certified Partner Brand · {selectedPartner.origin}
                  </p>
                  <p className="font-display text-2xl text-[#F4EFE3] mt-0.5">{selectedPartner.name}</p>
                  <p className="text-xs text-[#E5C98B] mt-1">{selectedPartner.specialty}</p>
                  <p className="text-xs text-[#B4C0B7] mt-1.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
                    <span>
                      <strong className="text-[#F4EFE3] font-normal">Used For:</strong>{' '}
                      {selectedPartner.workApplied || 'Commercial & bespoke modular joinery'}
                    </span>
                  </p>
                </div>
              </div>
              <Sparkles className="w-6 h-6 text-[#C8A45D] shrink-0 hidden sm:block" />
            </div>
          </div>
        </div>

        {/* 15 Verified Material & Brand Partners with Logos + Scope Tags */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#E5C98B]">
              Raw Material &amp; Hardware Brand Logos — Product Used &amp; Commercial Application (Select to Inspect)
            </p>
            <a
              href="#factory-catalogue"
              className="text-xs text-[#E5C98B] hover:text-[#F4EFE3] underline underline-offset-4 transition-colors"
            >
              Inspect 2026 Direct Factory Rate Cards →
            </a>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {partners.map((pt) => {
              const isSelected = selectedPartner.name === pt.name;
              return (
                <button
                  key={pt.name}
                  type="button"
                  onClick={() => setSelectedPartner(pt)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'bg-[#264D38]/75 border-[#E5C98B] shadow-[0_0_24px_rgba(201,162,75,0.2)]'
                      : 'bg-[#162E22]/65 hairline-soft hover:border-[#C8A45D]/50'
                  }`}
                >
                  <PartnerBrandBadge shortMark={pt.shortMark} name={pt.name} />
                  <div className="min-w-0">
                    <p className="font-display text-sm text-[#F4EFE3] truncate">{pt.name}</p>
                    <p className="text-[9px] tracking-[0.18em] uppercase text-[#C8A45D] mt-0.5 truncate">
                      {pt.origin}
                    </p>
                    <p className="text-[11px] text-[#B4C0B7] line-clamp-2 mt-1 leading-snug">
                      {pt.workApplied || pt.specialty}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Woodside Advantage Matrix */}
        <div className="mt-14 card-luxe p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b hairline">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">Why Commercial Clients Switch</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                The WoodSide by Priyali Factory-Direct Advantage
              </h3>
            </div>
            <span className="px-4 py-1.5 rounded-full border hairline bg-[#264D38]/40 text-[10px] tracking-[0.22em] uppercase text-[#E5C98B] self-start sm:self-auto">
              10,000 Sq. Ft. Quality Control
            </span>
          </div>

          <div className="divide-y divide-[#C8A45D]/15">
            {ADVANTAGE_ROWS.map((row) => (
              <div key={row.criterion} className="py-4 grid md:grid-cols-[0.9fr_1.3fr_1.1fr] gap-3 sm:gap-4 items-center">
                <p className="text-xs tracking-[0.18em] uppercase text-[#C8A45D] font-medium">{row.criterion}</p>
                <p className="text-sm text-[#F4EFE3] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E5C98B] shrink-0 mt-0.5" />
                  <span>{row.woodside}</span>
                </p>
                <p className="text-xs text-[#B4C0B7]/75">{row.others}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
