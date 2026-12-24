import React, { useState } from 'react';
import { ArrowUp, Check, Instagram, Lock, Mail, Phone, Youtube, X } from 'lucide-react';
import type { BrandProfile } from '../types';
import { api } from '../lib/api';
import { WoodsideTreeMark } from './Emblem';

interface FooterProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
  onOpenOwnerStudio: () => void;
  onNavigateRoute?: (path: string) => void;
}

export function Footer({ brand, onScrollTo, onOpenOwnerStudio, onNavigateRoute }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  const primaryEmail = brand.emails[0] || 'priyanshudhawan@gmail.com';

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.subscribeNewsletter(email);
      setStatus(res.message);
      setEmail('');
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Unable to subscribe.');
    }
  };

  return (
    <footer className="bg-[#0B1711] border-t hairline text-[#F4EFE3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b hairline-soft">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border border-[#C8A45D]/50 bg-[#11241B] p-0.5 flex items-center justify-center overflow-hidden shrink-0">
                <WoodsideTreeMark className="w-full h-full" />
              </div>
              <div>
                <p className="font-display text-lg tracking-[0.12em] uppercase gold-text font-semibold">
                  {brand.brandName}
                </p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#B4C0B7]">
                  Founder: {brand.founderName} · Est. {brand.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#B4C0B7] leading-relaxed">
              Modular kitchens, custom wooden furniture, luxury home furnishings &amp; B2B commercial turnkey fit-outs
              built inside our 10,000 sq. ft. Sector 104, Dwarka Expressway, Gurugram factory outlet.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WoodSide by Priyali Instagram"
                className="w-9 h-9 rounded-full border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
              >
                <Instagram className="w-4 h-4" />
              </a>
              {brand.youtubeUrl && (
                <a
                  href={brand.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WoodSide by Priyali YouTube"
                  className="w-9 h-9 rounded-full border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${primaryEmail}`}
                aria-label="Email Priyansh Dhawan"
                className="w-9 h-9 rounded-full border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Columns */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D] mb-4">Commercial &amp; Solutions</p>
            <ul className="space-y-2.5 text-xs text-[#B4C0B7]">
              {[
                { label: 'Key Developer Partners', id: 'developers' },
                { label: 'B2B Commercial Solutions', id: 'collections' },
                { label: '10,000 Sq. Ft. Factory', id: 'factory' },
                { label: 'BOQ Scope Estimator', id: 'estimator' },
                { label: 'Instagram & Reels', id: 'instagram' },
                { label: `Founder: ${brand.founderName}`, id: 'founders' },
                { label: 'Turnkey Portfolio', id: 'portfolio' },
                { label: 'Factory & Kitchen FAQ', id: 'faq' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onScrollTo(link.id)}
                    className="hover:text-[#E5C98B] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Contact */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D] mb-4">Visit &amp; Direct Desk</p>
            <p className="text-xs text-[#F4EFE3]/88 leading-relaxed">{brand.address}</p>
            <p className="text-xs text-[#C8A45D] mt-3">{brand.hours}</p>
            <div className="mt-3 space-y-1.5 text-xs text-[#E5C98B]">
              {brand.phones.map((ph) => (
                <a
                  key={ph}
                  href={`tel:${ph.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <Phone className="w-3 h-3 text-[#C8A45D]" /> {ph}
                </a>
              ))}
              <a href={`mailto:${primaryEmail}`} className="flex items-center gap-1.5 hover:underline break-all pt-0.5">
                <Mail className="w-3 h-3 text-[#C8A45D]" /> {primaryEmail}
              </a>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="mt-4 px-3.5 py-1.5 rounded-full border hairline bg-[#162E22]/75 inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] hover:text-[#E5C98B] hover:border-[#E5C98B]"
            >
              <Lock className="w-3 h-3" /> Owner Studio Portal
            </button>
          </div>

          {/* B2B Design Brief Subscribe */}
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D] mb-4">Commercial Lookbook</p>
            <p className="text-xs text-[#B4C0B7] leading-relaxed mb-4">
              Receive commercial turnkey case studies, raw-material rate cards, and new factory batch dispatches.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work or personal email"
                className="w-full rounded-full bg-[#162E22] border hairline px-4 py-2.5 text-xs text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
              />
              <button type="submit" className="btn btn-gold w-full !py-2.5 text-[10px]">
                Subscribe
              </button>
            </form>
            {status && (
              <p className="mt-2.5 text-[11px] text-[#E5C98B] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" /> {status}
              </p>
            )}
          </div>
        </div>

        {/* Visible Brand-Bridge Statement + Direct Crawl Specialty Guides for Gurugram Search */}
        <div className="py-6 border-b hairline-soft space-y-5">
          <div className="rounded-2xl border hairline bg-[#162E22]/55 px-5 py-3.5 text-xs sm:text-sm text-[#F4EFE3]/92 leading-relaxed">
            <strong className="text-[#E5C98B] font-semibold">woodsidehabitat.in</strong> is the official online home of{' '}
            <strong className="text-[#E5C98B] font-semibold">WoodSide by Priyali</strong> — Factory-Direct Modular
            Kitchens &amp; Wooden Furniture, Sector 104, Dwarka Expressway, Gurugram.
          </div>

          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D] mb-3">
              Sector 104 &amp; Gurugram Showrooms — Dedicated SEO Guides
            </p>
            <div className="flex flex-wrap gap-2 text-[11px]">
              {[
                { label: 'Modular Kitchens Gurugram', href: '/modular-kitchens-gurugram', spa: true },
                { label: 'Wooden Furniture Sector 104', href: '/wooden-furniture-sector-104-gurugram', spa: true },
                { label: 'Luxury Furnishings Dwarka Exp.', href: '/luxury-furnishings-gurugram', spa: true },
                { label: 'Custom Furniture Guide', href: '/custom-furniture-gurugram', spa: false },
                { label: 'Factory Furniture Outlet', href: '/factory-furniture-gurugram', spa: false },
                { label: 'Walk-In Wardrobes', href: '/wardrobes-gurugram', spa: false },
                { label: 'B2B Commercial Interiors', href: '/commercial-interiors-gurugram', spa: false },
                { label: 'Curtains & Drapery', href: '/curtains-drapery-gurugram', spa: false },
                { label: 'Sitemap', href: '/sitemap.xml', spa: false },
                { label: 'AI Info (llms.txt)', href: '/llms.txt', spa: false },
              ].map((guide) => (
                <a
                  key={guide.href}
                  href={guide.href}
                  onClick={(e) => {
                    if (guide.spa && onNavigateRoute) {
                      e.preventDefault();
                      onNavigateRoute(guide.href);
                    }
                  }}
                  className="px-3 py-1 rounded-full border hairline-soft bg-[#162E22]/60 text-[#B4C0B7] hover:text-[#E5C98B] hover:border-[#C8A45D]/60 transition-colors"
                >
                  {guide.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#B4C0B7]">
          <p>
            © {new Date().getFullYear()} {brand.brandName} · Founded by {brand.founderName} · Sector 104, Dwarka Expressway.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setLegalTab('privacy')} className="hover:text-[#E5C98B]">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegalTab('terms')} className="hover:text-[#E5C98B]">
              Terms of Service
            </button>
            <button type="button" onClick={() => setLegalTab('disclaimer')} className="hover:text-[#E5C98B]">
              Disclaimer
            </button>
            <button
              type="button"
              onClick={() => onScrollTo('top')}
              className="inline-flex items-center gap-1 text-[#C8A45D] hover:text-[#E5C98B] uppercase tracking-wider text-[10px]"
            >
              Top <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Information Modal */}
      {legalTab && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setLegalTab(null)}
        >
          <div className="card-luxe max-w-2xl w-full p-7 sm:p-9" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b hairline pb-4 mb-5">
              <h3 className="font-display text-2xl text-[#F4EFE3] capitalize">
                {brand.brandName} — {legalTab === 'terms' ? 'Terms of Service' : legalTab === 'privacy' ? 'Privacy Policy' : 'Disclaimer'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalTab(null)}
                aria-label="Close legal modal"
                className="p-2 rounded-full border hairline text-[#E5C98B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs sm:text-sm text-[#B4C0B7] space-y-3 leading-relaxed">
              {legalTab === 'privacy' && (
                <>
                  <p>
                    {brand.brandName} respects your privacy. Commercial project inquiries, floor plans, shortlisted
                    specifications, and contact information submitted through this website are used strictly to prepare
                    turnkey quotations.
                  </p>
                  <p>
                    We never share client records with third-party brokers. Write directly to{' '}
                    <a href={`mailto:${primaryEmail}`} className="text-[#E5C98B] underline">
                      {primaryEmail}
                    </a>{' '}
                    to review or remove your inquiry details.
                  </p>
                </>
              )}
              {legalTab === 'terms' && (
                <>
                  <p>
                    All turnkey furniture specifications, architectural visuals, and photography presented on{' '}
                    <span className="text-[#E5C98B]">woodsidehabitat.in</span> belong to {brand.brandName}.
                  </p>
                  <p>
                    Estimates generated by the online configurator are indicative factory baselines; final commercial
                    BOQs are issued after laser site measurement from our Plot 111, Sector 104, Dwarka Expressway studio.
                  </p>
                </>
              )}
              {legalTab === 'disclaimer' && (
                <>
                  <p>
                    Natural marble veins, hardwood grains, and artisanal finishes exhibit authentic natural variation
                    across each batch fabricated in our 10,000 sq. ft. Gurugram facility.
                  </p>
                  <p>
                    Structural warranty terms (up to 10+ years on BWP/HDHMR carcasses and specified German hardware)
                    apply strictly per signed commercial project contracts.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
