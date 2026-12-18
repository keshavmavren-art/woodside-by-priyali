import React, { useEffect } from 'react';
import { ArrowRight, Building2, CalendarCheck, Sparkles, X } from 'lucide-react';

interface NewYearOfferModalProps {
  open: boolean;
  onClose: () => void;
  onClaimOffer: () => void;
}

const SNOWFLAKES = [
  { left: '4%', size: 10, duration: '7.5s', delay: '0s', opacity: 0.7 },
  { left: '9%', size: 7, duration: '9.2s', delay: '1.1s', opacity: 0.5 },
  { left: '14%', size: 12, duration: '8.1s', delay: '0.4s', opacity: 0.8 },
  { left: '20%', size: 8, duration: '10.4s', delay: '2.2s', opacity: 0.55 },
  { left: '26%', size: 11, duration: '7.8s', delay: '1.6s', opacity: 0.75 },
  { left: '32%', size: 6, duration: '9.8s', delay: '0.8s', opacity: 0.45 },
  { left: '38%', size: 13, duration: '8.6s', delay: '2.7s', opacity: 0.8 },
  { left: '45%', size: 9, duration: '7.2s', delay: '0.2s', opacity: 0.65 },
  { left: '51%', size: 7, duration: '10.1s', delay: '1.9s', opacity: 0.55 },
  { left: '57%', size: 12, duration: '8.4s', delay: '0.6s', opacity: 0.78 },
  { left: '63%', size: 8, duration: '9.5s', delay: '2.4s', opacity: 0.6 },
  { left: '69%', size: 11, duration: '7.9s', delay: '1.3s', opacity: 0.72 },
  { left: '75%', size: 7, duration: '10.8s', delay: '0.9s', opacity: 0.5 },
  { left: '81%', size: 13, duration: '8.3s', delay: '2.1s', opacity: 0.82 },
  { left: '88%', size: 9, duration: '7.6s', delay: '0.5s', opacity: 0.65 },
  { left: '94%', size: 10, duration: '9.1s', delay: '1.7s', opacity: 0.7 },
];

export function NewYearOfferModal({ open, onClose, onClaimOffer }: NewYearOfferModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#08120d]/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ny-offer-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full rounded-3xl border border-[#C8A45D]/45 bg-gradient-to-br from-[#1A3527] via-[#11241B] to-[#0B1711] p-6 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden my-auto animate-offer-pop"
      >
        {/* Animated Snowfall Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(80% 55% at 50% 0%, rgba(229, 201, 139, 0.16), transparent 70%)',
            }}
          />
          {SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              className="snowflake-particle"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                opacity: flake.opacity,
              }}
            >
              ✦
            </span>
          ))}
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close New Year offer dialog"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border hairline bg-[#11241B]/80 text-[#E5C98B] hover:bg-[#264D38] flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C8A45D]/45 bg-[#264D38]/70 text-[10px] tracking-[0.3em] uppercase text-[#E5C98B] mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C98B] animate-pulse" />
            New Year B2B Commercial Privilege
          </div>

          <h2 id="ny-offer-title" className="font-display text-3xl sm:text-4xl md:text-5xl text-[#F4EFE3] leading-tight">
            Happy New Year <span className="gold-text italic">Turnkey Studio Offer</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#B4C0B7] max-w-xl mx-auto leading-relaxed">
            Launch your <strong className="text-[#F4EFE3] font-medium">Corporate Office, Luxury Salon, Retail Showroom</strong> or developer turnkey fit-out with priority fabrication from our <strong className="text-[#E5C98B] font-medium">10,000 sq. ft. Gurugram facility</strong>.
          </p>

          <div className="mt-7 grid sm:grid-cols-3 gap-3 text-left">
            <div className="p-4 rounded-2xl border hairline-soft bg-[#11241B]/80">
              <Building2 className="w-4 h-4 text-[#C8A45D] mb-2" />
              <p className="font-display text-base text-[#E5C98B]">Complimentary 3D + BOQ</p>
              <p className="text-xs text-[#B4C0B7] mt-1">
                Free layout optimization &amp; commercial material board on new B2B bookings.
              </p>
            </div>
            <div className="p-4 rounded-2xl border hairline-soft bg-[#11241B]/80">
              <Sparkles className="w-4 h-4 text-[#C8A45D] mb-2" />
              <p className="font-display text-base text-[#E5C98B]">Direct Factory Pricing</p>
              <p className="text-xs text-[#B4C0B7] mt-1">
                Preferential New Year commercial slabs on bulk workstations &amp; millwork.
              </p>
            </div>
            <div className="p-4 rounded-2xl border hairline-soft bg-[#11241B]/80">
              <CalendarCheck className="w-4 h-4 text-[#C8A45D] mb-2" />
              <p className="font-display text-base text-[#E5C98B]">Priority Site Handover</p>
              <p className="text-xs text-[#B4C0B7] mt-1">
                Dedicated Sector 104, Dwarka Expressway production slot with Priyansh Dhawan.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClaimOffer}
              className="btn btn-gold !rounded-full"
            >
              Claim New Year B2B Offer <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-outline !rounded-full"
            >
              Explore Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
