import React from 'react';
import { Calendar, Lock, Mail, PenSquare, Phone, Upload } from 'lucide-react';
import type { BrandProfile, OwnerUpdate } from '../types';

interface FoundersSectionProps {
  brand: BrandProfile;
  updates: OwnerUpdate[];
  onOpenOwnerStudio: () => void;
  onBookMeet: () => void;
}

export function FoundersSection({ brand, updates, onOpenOwnerStudio, onBookMeet }: FoundersSectionProps) {
  const ownerEmail = brand.emails[0] || 'priyanshudhawan@gmail.com';
  const ownerPhone = brand.phones[0] || '+91 88222 22249';

  return (
    <section
      id="founders"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#162E22]/65 border-y hairline noise"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Main Sole Owner Showcase */}
        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-10 lg:gap-12 items-center">
          {/* Founder Studio Image + Sole Owner Bio Card */}
          <div className="card-luxe p-3.5 sm:p-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border hairline bg-[#0B1711]">
              <img
                src={brand.foundersPhotoUrl || './media/interior-heritage-arch.jpg'}
                alt="Priyansh Dhawan, Founder of WoodSide by Priyali (Woodside Habitat) showroom in Sector 104 Dwarka Expressway Gurugram"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#11241B] via-[#11241B]/25 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3.5 py-1 rounded-full bg-[#11241B]/88 border hairline text-[10px] tracking-[0.22em] uppercase text-[#E5C98B]">
                  Est. {brand.foundedYear} · Sole Founder
                </span>
                <button
                  type="button"
                  onClick={onOpenOwnerStudio}
                  className="px-3.5 py-1.5 rounded-full bg-[#264D38]/90 hover:bg-[#264D38] border border-[#C8A45D]/45 text-[10px] tracking-[0.18em] uppercase text-[#F4EFE3] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Upload className="w-3 h-3 text-[#C8A45D]" /> Update Photo
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C8A45D]">{brand.founderRole}</p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">{brand.founderName}</h3>
              </div>
            </div>

            <div className="mt-4 p-5 rounded-2xl bg-[#11241B]/80 border hairline-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-display text-xl text-[#E5C98B]">{brand.founderName}</p>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mt-0.5">
                    {brand.founderRole} · {brand.brandName}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#264D38]/60 border hairline text-[10px] tracking-[0.18em] uppercase text-[#E5C98B]">
                  10,000 Sq. Ft. Plant
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#B4C0B7] mt-3 leading-relaxed">{brand.priyanshBio}</p>
            </div>
          </div>

          {/* Right Owner Narrative & Actions */}
          <div>
            <div className="eyebrow mb-3">
              <span>06 · Sole Ownership &amp; Direct B2B Accountability</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.12]">
              Led Personally by <span className="gold-text italic">{brand.founderName}</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#F4EFE3]/85 leading-relaxed">{brand.founderNote}</p>

            <div className="mt-6 p-5 rounded-2xl border hairline bg-[#11241B]/75 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">Owner Studio Access</p>
                <p className="text-xs sm:text-sm text-[#B4C0B7] mt-1">
                  Upload completed site photos, publish Instagram Reels, manage commercial listings &amp; review leads directly.
                </p>
              </div>
              <button type="button" onClick={onOpenOwnerStudio} className="btn btn-gold !py-3 !px-5">
                <Lock className="w-3.5 h-3.5" /> Owner Studio
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={onBookMeet} className="btn btn-outline">
                <Calendar className="w-3.5 h-3.5" /> Schedule a Site Visit
              </button>
              <a href={`mailto:${ownerEmail}`} className="btn btn-dark">
                <Mail className="w-3.5 h-3.5 text-[#C8A45D]" /> Email {brand.founderName}
              </a>
              <a href={`tel:${ownerPhone.replace(/[^+\d]/g, '')}`} className="btn btn-dark">
                <Phone className="w-3.5 h-3.5 text-[#C8A45D]" /> Call {ownerPhone}
              </a>
            </div>
          </div>
        </div>

        {/* Owner Dispatches & Studio Updates Grid */}
        <div className="mt-16 pt-12 border-t hairline">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8A45D]">Founder Dispatches</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                Commercial Updates, Developer Handovers &amp; Material Briefs
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="px-4 py-2 rounded-full border hairline text-[10px] tracking-[0.2em] uppercase text-[#E5C98B] hover:border-[#E5C98B] inline-flex items-center gap-2 transition-colors"
            >
              <PenSquare className="w-3.5 h-3.5 text-[#C8A45D]" /> Publish Owner Dispatch
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {updates.map((upd) => (
              <article key={upd.id} className="card-luxe flex flex-col justify-between overflow-hidden">
                <div className="card-glow" />
                <div>
                  {upd.image_url && (
                    <div className="aspect-[16/9] overflow-hidden border-b hairline-soft bg-[#0B1711]">
                      <img
                        src={upd.image_url}
                        alt={`${upd.headline} — WoodSide by Priyali (Woodside Habitat) Gurugram`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <span className="inline-block rounded-full text-[9px] tracking-[0.22em] uppercase text-[#C8A45D] border hairline px-3 py-0.5">
                      {upd.tag}
                    </span>
                    <h4 className="font-display text-xl text-[#F4EFE3] mt-3 leading-snug">{upd.headline}</h4>
                    <p className="mt-3 text-xs sm:text-sm text-[#B4C0B7] leading-relaxed">{upd.story}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t hairline-soft flex items-center justify-between gap-2 text-[11px] text-[#E5C98B]/80">
                  <span className="truncate">{upd.author_name}</span>
                  <span className="text-[#B4C0B7] truncate">{upd.author_role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
