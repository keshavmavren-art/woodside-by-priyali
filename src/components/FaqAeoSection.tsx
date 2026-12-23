import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import type { BrandProfile } from '../types';
import { CORE_FAQS } from '../data/seoConfig';

interface FaqAeoSectionProps {
  brand: BrandProfile;
  onScrollTo: (id: string) => void;
}

export function FaqAeoSection({ brand, onScrollTo }: FaqAeoSectionProps) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#11241B] border-t hairline noise"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="eyebrow justify-center mb-3">
            <span>09 · WoodSide by Priyali (Woodside Habitat) — Sector 104 FAQ</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
            Direct Answers About <span className="gold-text italic">Factory Kitchens &amp; Wooden Furniture</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B4C0B7]">
            Clear showroom, factory, material, and pricing answers from {brand.founderName}&apos;s Plot 111, Sector 104,
            Dwarka Expressway team.
          </p>
        </div>

        <div className="space-y-3">
          {CORE_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="card-luxe overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-start gap-3">
                    <HelpCircle className="w-4 h-4 text-[#C8A45D] shrink-0 mt-1" />
                    <span className="font-display text-base sm:text-lg text-[#F4EFE3] leading-snug">{item.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#C8A45D] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-3 sm:pl-14 text-xs sm:text-sm text-[#B4C0B7] leading-relaxed border-t hairline-soft">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 card-luxe p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
              WoodSide by Priyali · Sector 104, Dwarka Expressway
            </p>
            <p className="font-display text-xl text-[#F4EFE3] mt-1">
              Ready to plan custom wooden furniture or a modular kitchen in Gurugram?
            </p>
          </div>
          <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold shrink-0">
            <Sparkles className="w-3.5 h-3.5" /> Request Factory Quote
          </button>
        </div>
      </div>
    </section>
  );
}
