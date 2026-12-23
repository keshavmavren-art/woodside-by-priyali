import React from 'react';

export function WoodsideTreeMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="./media/woodside-crest.jpg"
      alt="WoodSide by Priyali (Woodside Habitat) Official Emblem Sector 104 Gurugram"
      className={`${className} rounded-full object-cover scale-[1.04]`}
    />
  );
}

export function WoodsideArchCrest() {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[272px] select-none">
      {/* Outer Olive-Emerald & Antique Gold Rounded Medallion Frame */}
      <div className="rounded-3xl border border-[#C8A45D]/35 p-2 bg-[#162E22]/75 backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        <div
          className="rounded-2xl border border-[#C8A45D]/45 px-5 pt-5 pb-4 text-center relative overflow-hidden"
          style={{
            background:
              'radial-gradient(95% 75% at 50% 18%, rgba(38, 77, 56, 0.88) 0%, rgba(17, 36, 27, 0.96) 62%, rgba(11, 23, 17, 0.99) 100%)',
          }}
        >
          <div className="mx-auto w-36 h-36 sm:w-40 sm:h-40 rounded-full border border-[#C8A45D]/50 p-1 bg-[#11241B] mb-3 shadow-[0_0_32px_rgba(200,164,93,0.22)] overflow-hidden">
            <img
              src="./media/woodside-crest.jpg"
              alt="WoodSide by Priyali (Woodside Habitat) Custom Furniture and Modular Kitchens Gurugram Emblem"
              className="w-full h-full object-cover rounded-full scale-[1.03]"
            />
          </div>

          <p className="text-[9px] tracking-[0.3em] uppercase text-[#E5C98B]/85 mb-1">
            Woodside Habitat · Sec 104
          </p>
          <p className="font-display text-lg tracking-[0.16em] uppercase gold-text font-semibold leading-tight">
            WoodSide
          </p>
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#E5C98B] mt-0.5">
            By Priyali
          </p>

          <div className="my-2.5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C8A45D]/45" />
            <span className="text-[10px] tracking-[0.3em] text-[#E5C98B]">EST. 2010</span>
            <span className="h-px w-8 bg-[#C8A45D]/45" />
          </div>

          <p className="text-[9.5px] leading-relaxed text-[#F4EFE3]/82 tracking-wide">
            Modular Kitchens, Wooden Furniture &amp; Furnishings
          </p>

          <div className="mt-3 pt-2.5 border-t border-[#C8A45D]/25 grid grid-cols-7 gap-1 text-[8px] tracking-wider uppercase text-[#C8A45D]/85">
            <span title="Modular Kitchens">KTC</span>
            <span title="Wooden Furniture">WOOD</span>
            <span title="Walk-In Wardrobes">WRD</span>
            <span title="Luxury Furnishings">LUX</span>
            <span title="Corporate Offices">OFF</span>
            <span title="Luxury Salons">SLN</span>
            <span title="Malls &amp; Turnkey">TRN</span>
          </div>
        </div>
      </div>
    </div>
  );
}
