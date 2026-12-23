import React, { useMemo, useState } from 'react';
import { Compass, Hammer, MapPin, PenTool, X } from 'lucide-react';
import type { Project } from '../types';
import { DeveloperPartnersShowcase } from './DeveloperPartners';

interface PortfolioProcessProps {
  projects: Project[];
  onBookConsult: () => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'B2B Site Audit & BOQ Brief',
    desc: 'Meet Priyansh Dhawan and our engineering team at Plot 111, Sector 104, Dwarka Expressway (or on-site across NCR) to lock scope, floorplans, and commercial schedules.',
  },
  {
    step: '02',
    icon: PenTool,
    title: '3D Renders & Brand Material Sign-Off',
    desc: 'Receive detailed 2D/3D execution drawings along with CenturyPly BWP, Action Tesa, Fenix, ICA PU & Hettich brand sample boards before fabrication.',
  },
  {
    step: '03',
    icon: Hammer,
    title: '10,000 Sq. Ft. Factory Build & Handover',
    desc: 'All modular cabinetry, wall cladding, and custom furniture are CNC-milled inside our Gurugram plant and installed cleanly by our dedicated site crew.',
  },
];

export function PortfolioProcess({ projects, onBookConsult }: PortfolioProcessProps) {
  const [segment, setSegment] = useState('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const segments = useMemo(() => {
    const found = Array.from(new Set(projects.map((p) => p.segment).filter(Boolean)));
    return ['All', ...found];
  }, [projects]);

  const filtered = useMemo(() => {
    if (segment === 'All') return projects;
    return projects.filter((p) => p.segment.toLowerCase() === segment.toLowerCase());
  }, [projects, segment]);

  return (
    <section id="portfolio" className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#11241B] noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Portfolio Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow mb-3">
              <span>07 · Commercial Turnkey Portfolio &amp; Developer Clients</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
              Turnkey Spaces &amp; <span className="gold-text italic">Developer Commissions</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#B4C0B7]">
              Executed commercial offices, luxury salons &amp; studios, mall showrooms, and developer clubhouses across
              Dwarka Expressway, Gurugram &amp; Delhi NCR.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {segments.map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSegment(seg)}
                className={`px-4 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase border transition-all ${
                  segment === seg
                    ? 'bg-[#C8A45D] text-[#11241B] border-[#C8A45D] font-semibold'
                    : 'bg-[#162E22]/70 text-[#F4EFE3]/80 hairline hover:border-[#C8A45D]/60'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>

        {/* Key Developer Partners Detailed Cards Inside Portfolio */}
        <div className="mb-12">
          <DeveloperPartnersShowcase variant="portfolio" onSelectPartner={onBookConsult} />
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="card-luxe cursor-pointer group flex flex-col justify-between overflow-hidden"
            >
              <div className="card-glow" />
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b hairline-soft bg-[#0B1711]">
                  <img
                    src={proj.image_url}
                    alt={`${proj.title} — ${proj.location} turnkey project by WoodSide by Priyali (Woodside Habitat)`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11241B] via-transparent to-black/25" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#11241B]/88 border hairline text-[9px] tracking-[0.2em] uppercase text-[#E5C98B]">
                      {proj.segment}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#11241B]/88 border hairline-soft text-[9px] tracking-[0.18em] uppercase text-[#B4C0B7]">
                      {proj.area_sqft}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 shrink-0" /> {proj.location}
                  </p>
                  <h3 className="font-display text-xl text-[#F4EFE3] mt-1.5 group-hover:text-[#E5C98B] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#B4C0B7] line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 pt-3 border-t hairline-soft text-[10px] tracking-[0.2em] uppercase text-[#E5C98B]/85">
                {proj.scope}
              </div>
            </article>
          ))}
        </div>

        {/* 3-Step Delivery Process */}
        <div className="mt-20 pt-14 border-t hairline">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">B2B Delivery Workflow</p>
              <h3 className="font-display text-2xl sm:text-4xl text-[#F4EFE3] mt-1">
                From Commercial BOQ to Turnkey Handover
              </h3>
            </div>
            <button type="button" onClick={onBookConsult} className="btn btn-gold">
              Request a Commercial Quote
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.step} className="card-luxe p-7 sm:p-8">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-4xl gold-text font-medium">{st.step}</span>
                    <div className="w-11 h-11 rounded-2xl border hairline bg-[#11241B] flex items-center justify-center text-[#C8A45D]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h4 className="font-display text-xl text-[#F4EFE3] mb-2.5">{st.title}</h4>
                  <p className="text-sm text-[#B4C0B7] leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Project Viewer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1711]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="card-luxe max-w-3xl w-full overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#0B1711]">
              <img
                src={activeProject.image_url}
                alt={`${activeProject.title} — ${activeProject.location} by WoodSide by Priyali Gurugram`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project detail"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-[#11241B]/88 border hairline text-[#E5C98B] hover:bg-[#1D3A2B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
                {activeProject.segment} · {activeProject.location} · {activeProject.area_sqft}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">{activeProject.title}</h3>
              <p className="mt-3 text-sm text-[#B4C0B7] leading-relaxed">{activeProject.description}</p>
              <p className="mt-4 pt-4 border-t hairline-soft text-xs text-[#E5C98B]">
                Deliverables: {activeProject.scope}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
