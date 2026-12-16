import React, { useState } from 'react';
import { ArrowUp, Check, Instagram, Linkedin, Lock, Youtube, X } from 'lucide-react';
import type { BrandProfile } from '../types';
import { api } from '../lib/api';
import { WoodsideTreeMark } from './Emblem';

interface FooterProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
  onOpenOwnerStudio: () => void;
}

export function Footer({ brand, onScrollTo, onOpenOwnerStudio }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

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
              <div className="w-10 h-10 rounded-full border border-[#C8A45D]/50 bg-[#11241B] p-0.5 flex items-center justify-center overflow-hidden">
                <WoodsideTreeMark className="w-full h-full" />
              </div>
              <div>
                <p className="font-display text-lg tracking-[0.12em] uppercase gold-text font-semibold">
                  {brand.brandName}
                </p>
                <p className="text-[9px] tracking-[0.26em] uppercase text-[#B4C0B7]">Est. {brand.foundedYear} · Gurugram</p>
              </div>
            </div>
            <p className="text-xs text-[#B4C0B7] leading-relaxed">
              Bespoke modular kitchens, walk-in wardrobes, architectural furniture, custom curtains &amp; turnkey interiors engineered inside our 50,000 sq. ft. factory.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Woodside by Priyali Instagram"
                className="w-9 h-9 border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={brand.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Woodside by Priyali LinkedIn"
                className="w-9 h-9 border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={brand.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Woodside by Priyali YouTube"
                className="w-9 h-9 border hairline flex items-center justify-center text-[#E5C98B] hover:bg-[#264D38]/60"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore Columns */}
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D] mb-4">Collections &amp; Craft</p>
            <ul className="space-y-2.5 text-xs text-[#B4C0B7]">
              {[
                { label: 'Seven Living Pillars', id: 'collections' },
                { label: '50,000 Sq. Ft. Factory', id: 'factory' },
                { label: 'Space Budget Estimator', id: 'estimator' },
                { label: 'Instagram & Reels Atelier', id: 'instagram' },
                { label: 'Founders: Priyansh & Deepali', id: 'founders' },
                { label: 'Turnkey Portfolio', id: 'portfolio' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onScrollTo(link.id)}
                    className="hover:text-[#E5C98B] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Contact */}
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D] mb-4">Visit Our Studio</p>
            <p className="text-xs text-[#F4EFE3]/85 leading-relaxed">{brand.address}</p>
            <p className="text-xs text-[#C8A45D] mt-3">{brand.hours}</p>
            <div className="mt-3 space-y-1 text-xs text-[#E5C98B]">
              {brand.phones.map((ph) => (
                <a key={ph} href={`tel:${ph.replace(/[^+\d]/g, '')}`} className="block hover:underline">
                  {ph}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="mt-4 inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] hover:text-[#E5C98B]"
            >
              <Lock className="w-3 h-3" /> Owner Studio Portal
            </button>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D] mb-4">Design Journal</p>
            <p className="text-xs text-[#B4C0B7] leading-relaxed mb-4">
              Receive bespoke interior lookbooks, new factory material releases, and curated architectural insights.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
              />
              <button type="submit" className="btn btn-gold w-full !py-2.5 text-[10px]">
                Subscribe
              </button>
            </form>
            {status && (
              <p className="mt-2.5 text-[11px] text-[#E5C98B] flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#C8A45D]" /> {status}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#B4C0B7]">
          <p>© {new Date().getFullYear()} {brand.brandName} · Crafting Architectural Living Since {brand.foundedYear}.</p>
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
              <button type="button" onClick={() => setLegalTab(null)} className="p-2 border hairline text-[#E5C98B]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs sm:text-sm text-[#B4C0B7] space-y-3 leading-relaxed">
              {legalTab === 'privacy' && (
                <>
                  <p>
                    {brand.brandName} respects your privacy. Consultation inquiries, floor plans, moodboard shortlists, and contact information submitted through this website are stored strictly to prepare bespoke interior and furniture quotations.
                  </p>
                  <p>
                    We never sell client contact information to third-party lead aggregators. Contact {brand.emails[0]} to review or delete your inquiry records.
                  </p>
                </>
              )}
              {legalTab === 'terms' && (
                <>
                  <p>
                    All custom furniture silhouettes, modular cabinetry designs, 3D visualizations, and editorial photography presented on this platform are the intellectual property of {brand.brandName}.
                  </p>
                  <p>
                    Factory-direct estimates generated by the online configurator are indicative baselines; final commercial quotations are issued following on-site laser measurement and material sign-off at our MG Road studio.
                  </p>
                </>
              )}
              {legalTab === 'disclaimer' && (
                <>
                  <p>
                    Natural marble veining, solid wood grains, and hand-carved details exhibit authentic organic variation across each bespoke piece manufactured at our Gurugram facility.
                  </p>
                  <p>
                    Warranty coverage (up to 10+ years on structural carcasses and specified German hardware) applies strictly per signed studio invoice schedules.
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
