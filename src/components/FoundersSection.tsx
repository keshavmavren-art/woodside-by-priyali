import React from 'react';
import { Award, Calendar, Lock, PenSquare, Upload } from 'lucide-react';
import type { BrandProfile, OwnerUpdate } from '../types';

interface FoundersSectionProps {
  brand: BrandProfile;
  updates: OwnerUpdate[];
  onOpenOwnerStudio: () => void;
  onBookMeet: () => void;
}

export function FoundersSection({ brand, updates, onOpenOwnerStudio, onBookMeet }: FoundersSectionProps) {
  return (
    <section id="founders" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#162E22]/65 border-y hairline noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Main Owner Showcase */}
        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-12 items-center">
          {/* Founder Studio Image + Owner Quick-Edit Banner */}
          <div className="card-luxe p-3 sm:p-4">
            <div className="relative aspect-[4/3] overflow-hidden border hairline bg-[#0B1711]">
              <img
                src={brand.foundersPhotoUrl || './media/interior-heritage-arch.jpg'}
                alt="Woodside by Priyali Founders Studio — Priyansh Dhawan & Deepali Madhwani"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11241B] via-[#11241B]/25 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-[#11241B]/85 border hairline text-[10px] tracking-[0.26em] uppercase text-[#E5C98B]">
                  Est. {brand.foundedYear} · Leadership
                </span>
                <button
                  type="button"
                  onClick={onOpenOwnerStudio}
                  className="px-3 py-1.5 bg-[#264D38]/85 hover:bg-[#264D38] border border-[#C8A45D]/45 text-[10px] tracking-[0.2em] uppercase text-[#F4EFE3] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Upload className="w-3 h-3 text-[#C8A45D]" /> Update Photo
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">Founders &amp; Principal Directors</p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">{brand.foundersHeading}</h3>
              </div>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <div className="p-4 bg-[#11241B]/75 border hairline-soft">
                <p className="font-display text-lg text-[#E5C98B]">Priyansh Dhawan</p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mt-0.5">
                  Co-Founder &amp; Managing Director
                </p>
                <p className="text-xs text-[#B4C0B7] mt-2 leading-relaxed">{brand.priyanshBio}</p>
              </div>
              <div className="p-4 bg-[#11241B]/75 border hairline-soft">
                <p className="font-display text-lg text-[#E5C98B]">Deepali Madhwani</p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mt-0.5">
                  Co-Founder &amp; Creative Director
                </p>
                <p className="text-xs text-[#B4C0B7] mt-2 leading-relaxed">{brand.deepaliBio}</p>
              </div>
            </div>
          </div>

          {/* Right Founders Manifesto & Actions */}
          <div>
            <div className="eyebrow mb-3">
              <span>06 · From the Owners&apos; Desk</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.12]">
              Crafted Personally by <span className="gold-text italic">Priyansh &amp; Deepali</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#F4EFE3]/85 leading-relaxed">{brand.foundersNote}</p>

            <div className="mt-6 p-5 border hairline bg-[#11241B]/70 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D]">Owner Studio Access</p>
                <p className="text-xs sm:text-sm text-[#B4C0B7] mt-1">
                  Upload showroom photos, post Instagram Reels, add furniture pieces &amp; update brand announcements anytime.
                </p>
              </div>
              <button type="button" onClick={onOpenOwnerStudio} className="btn btn-gold !py-3 !px-5">
                <Lock className="w-3.5 h-3.5" /> Owner Portal
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={onBookMeet} className="btn btn-outline">
                <Calendar className="w-3.5 h-3.5" /> Book a Private Founder Meet
              </button>
              <a
                href={`mailto:${brand.emails[1] || brand.emails[0]}`}
                className="btn btn-dark"
              >
                <Award className="w-3.5 h-3.5 text-[#C8A45D]" /> Email Deepali Directly
              </a>
            </div>
          </div>
        </div>

        {/* Owner Dispatches & Studio Updates Grid */}
        <div className="mt-16 pt-12 border-t hairline">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8A45D]">Live Studio Dispatches</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Owner Notes, Factory Updates &amp; Material Briefs
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="px-4 py-2 border hairline text-[10px] tracking-[0.22em] uppercase text-[#E5C98B] hover:border-[#E5C98B] inline-flex items-center gap-2"
            >
              <PenSquare className="w-3.5 h-3.5 text-[#C8A45D]" /> Publish Owner Dispatch
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {updates.map((upd) => (
              <article key={upd.id} className="card-luxe flex flex-col justify-between">
                <div className="card-glow" />
                <div>
                  {upd.image_url && (
                    <div className="aspect-[16/9] overflow-hidden border-b hairline-soft bg-[#0B1711]">
                      <img src={upd.image_url} alt={upd.headline} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <span className="text-[9px] tracking-[0.26em] uppercase text-[#C8A45D] border hairline px-2 py-0.5">
                      {upd.tag}
                    </span>
                    <h4 className="font-display text-xl text-[#F4EFE3] mt-3 leading-snug">{upd.headline}</h4>
                    <p className="mt-3 text-xs sm:text-sm text-[#B4C0B7] leading-relaxed">{upd.story}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t hairline-soft flex items-center justify-between text-[11px] text-[#E5C98B]/80">
                  <span>{upd.author_name}</span>
                  <span className="text-[#B4C0B7]">{upd.author_role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
