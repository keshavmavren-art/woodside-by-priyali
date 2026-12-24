import React from 'react';
import { Award, Building2, Layers } from 'lucide-react';
import { normalizeMediaUrl } from '../lib/staticStore';

export interface DeveloperPartner {
  id: string;
  name: string;
  shortMark: string;
  sector: string;
  workDone: string;
  productsUsed: string;
}

export const DEVELOPER_PARTNERS: DeveloperPartner[] = [
  {
    id: 'signature-global',
    name: 'Signature Global',
    shortMark: 'SG',
    sector: 'Sales Galleries & Model Suites',
    workDone: 'Turnkey model apartments, corporate reception lounges & bulk modular kitchens',
    productsUsed: 'CenturyPly BWP, Hettich German Channels, Specta Quartz & Fluted Veneer',
  },
  {
    id: 'anant-raj',
    name: 'Anant Raj',
    shortMark: 'AR',
    sector: 'Commercial Atriums & Residences',
    workDone: 'Executive offices, clubhouse lounges, concierge desks & custom acoustic walls',
    productsUsed: 'Fenix NTM Matte, ICA Italian PU, Grass Concealed Hinges & Solid Teak',
  },
  {
    id: 'ansal',
    name: 'Ansal',
    shortMark: 'AN',
    sector: 'Malls, Retail & Corporate Spaces',
    workDone: 'Mall retail storefronts, executive cabins, boardrooms & custom millwork',
    productsUsed: 'Action Tesa HDHMR, Merino Compact Laminates & PVD Brushed Brass',
  },
  {
    id: 'kfg-developers',
    name: 'KFG Developers',
    shortMark: 'KFG',
    sector: 'Retail Showrooms & Turnkey Fit-Outs',
    workDone: 'Commercial showroom displays, modular wardrobes & bespoke lounge seating',
    productsUsed: 'Sirca PU Lacquer, Royale Touche Fluted Panels & Cross Bond Cladding',
  },
  {
    id: 'cbs',
    name: 'CBS',
    shortMark: 'CBS',
    sector: 'B2B Workspaces & Developer Projects',
    workDone: 'Multi-floor commercial workstations, pantry systems & director suites',
    productsUsed: 'Formica Commercial Veneers, One Skin MDF & Hettich Soft-Close Hardware',
  },
];

const PARTNER_LOGO_ASSETS: Record<string, { path: string; tone: 'dark' | 'light' }> = {
  'signature-global': { path: '/media/partner-signature-global.png', tone: 'light' },
  'anant-raj': { path: '/media/partner-anant-raj.png', tone: 'dark' },
  ansal: { path: '/media/partner-ansal.png', tone: 'light' },
  'kfg-developers': { path: '/media/partner-kfg.png', tone: 'light' },
  cbs: { path: '/media/partner-cbs.png', tone: 'light' },
};

function PartnerLogoEmblem({
  id,
  shortMark,
  name,
  size = 'md',
}: {
  id: string;
  shortMark: string;
  name: string;
  size?: 'md' | 'lg';
}) {
  const logoMeta = PARTNER_LOGO_ASSETS[id];
  const dims = size === 'lg' ? 'w-20 h-14' : 'w-16 h-12';
  const surface =
    logoMeta?.tone === 'dark'
      ? 'bg-[#141414] border-[#C8A45D]/45'
      : 'bg-[#F7F6F1] border-[#C8A45D]/40';

  if (logoMeta) {
    return (
      <div
        className={`${dims} rounded-xl border ${surface} p-1.5 flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.35)] overflow-hidden`}
      >
        <img
          src={normalizeMediaUrl(logoMeta.path)}
          alt={`${name} official developer partner logo — WoodSide by Priyali`}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims} rounded-xl border border-[#C8A45D]/45 bg-gradient-to-br from-[#264D38] to-[#0B1711] flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(0,0,0,0.35)]`}
    >
      <span className="font-display text-xs tracking-[0.14em] font-semibold gold-text">{shortMark}</span>
    </div>
  );
}

interface DeveloperPartnersProps {
  variant?: 'hero-bar' | 'portfolio';
  onSelectPartner?: (partner: DeveloperPartner) => void;
}

export function DeveloperPartnersShowcase({ variant = 'hero-bar', onSelectPartner }: DeveloperPartnersProps) {
  if (variant === 'hero-bar') {
    return (
      <section aria-label="Trusted Developer Partners" className="border-t border-[#C8A45D]/20 bg-[#0B1711]/90 py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <p className="text-[10px] tracking-[0.34em] uppercase text-[#C8A45D] flex items-center gap-2">
                <Award className="w-3.5 h-3.5" /> Trusted By Leading Developers &amp; B2B Enterprises
              </p>
              <h2 className="font-display text-xl sm:text-2xl text-[#F4EFE3] mt-1">
                Approved Developer Execution Across Gurugram &amp; Delhi NCR
              </h2>
            </div>
            <span className="text-xs text-[#B4C0B7]">
              Official factory partner · Sector 104, Dwarka Expressway
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {DEVELOPER_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                onClick={() => onSelectPartner?.(partner)}
                className="card-luxe rounded-2xl p-4 flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <PartnerLogoEmblem id={partner.id} shortMark={partner.shortMark} name={partner.name} />
                  <div className="min-w-0">
                    <h3 className="font-display text-base text-[#F4EFE3] truncate">{partner.name}</h3>
                    <p className="text-[9px] tracking-[0.18em] uppercase text-[#C8A45D] truncate">
                      {partner.sector}
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 border-t hairline-soft space-y-1.5 text-[11px] leading-snug">
                  <p className="text-[#F4EFE3]/85">
                    <span className="text-[#E5C98B] font-medium">Work:</span> {partner.workDone}
                  </p>
                  <p className="text-[#B4C0B7]">
                    <span className="text-[#C8A45D] font-medium">Products:</span> {partner.productsUsed}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mb-12 card-luxe rounded-3xl p-6 sm:p-8 border-[#C8A45D]/30">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b hairline-soft">
        <div>
          <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D] flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5" /> Key Developer &amp; Commercial Alliances
          </p>
          <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
            Commercial Execution for Industry Leaders
          </h3>
        </div>
        <span className="px-4 py-1.5 rounded-full border hairline bg-[#264D38]/55 text-[10px] tracking-[0.22em] uppercase text-[#E5C98B]">
          5 Flagship Developer Partners
        </span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        {DEVELOPER_PARTNERS.map((partner) => (
          <div
            key={partner.id}
            className="p-4 rounded-2xl border hairline-soft bg-[#11241B]/80 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <PartnerLogoEmblem id={partner.id} shortMark={partner.shortMark} name={partner.name} size="lg" />
              <div>
                <p className="font-display text-lg text-[#F4EFE3] leading-tight">{partner.name}</p>
                <p className="text-[9px] tracking-[0.18em] uppercase text-[#C8A45D] mt-0.5">{partner.sector}</p>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <p className="text-[#F4EFE3]/90 leading-relaxed">{partner.workDone}</p>
              <p className="text-[11px] text-[#B4C0B7] flex items-start gap-1.5 pt-2 border-t hairline-soft">
                <Layers className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                <span>{partner.productsUsed}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
