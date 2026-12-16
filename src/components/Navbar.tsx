import React, { useState } from 'react';
import { Bookmark, Lock, Menu, Search, X } from 'lucide-react';
import type { BrandProfile, Product } from '../types';
import { WoodsideTreeMark } from './Emblem';

interface NavbarProps {
  brand: BrandProfile;
  products: Product[];
  moodboardCount: number;
  isOwnerAuthed: boolean;
  onOpenSearchSelect: (product: Product) => void;
  onOpenMoodboard: () => void;
  onOpenOwnerStudio: () => void;
  onScrollTo: (id: string) => void;
}

export function Navbar({
  brand,
  products,
  moodboardCount,
  isOwnerAuthed,
  onOpenSearchSelect,
  onOpenMoodboard,
  onOpenOwnerStudio,
  onScrollTo,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSearch = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.core_material.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : products.slice(0, 6);

  const navItems = [
    { label: 'Collections', id: 'collections' },
    { label: 'Factory', id: 'factory' },
    { label: 'Estimator', id: 'estimator' },
    { label: 'Reels', id: 'instagram' },
    { label: 'Owners', id: 'founders' },
    { label: 'Visit', id: 'visit' },
  ];

  const drawerNavItems = [
    { label: 'Collections', id: 'collections' },
    { label: 'Factory & Materials', id: 'factory' },
    { label: 'Space Estimator', id: 'estimator' },
    { label: 'Instagram & Reels', id: 'instagram' },
    { label: 'Owners & Story', id: 'founders' },
    { label: 'Turnkey Portfolio', id: 'portfolio' },
    { label: 'Reviews & Studio Visit', id: 'visit' },
  ];

  const handleNav = (id: string) => {
    setMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b hairline bg-[#11241B]/92 backdrop-blur-xl">
        {/* Top Announcement Utility Ribbon */}
        <div className="border-b border-[#C8A45D]/15 bg-[#0B1711]/90 px-4 sm:px-8 py-1.5">
          <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.26em] uppercase text-[#E5C98B]/80">
            <span>EST. {brand.foundedYear} · PLOT 92, IDC MG ROAD, GURUGRAM</span>
            <span className="hidden md:inline text-[#B4C0B7]">
              50,000 SQ. FT. IN-HOUSE FACTORY · PAN-INDIA DELIVERY &amp; INSTALLATION
            </span>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-3">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => handleNav('top')}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-10 h-10 rounded-full border border-[#C8A45D]/55 bg-[#11241B] p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(200,164,93,0.22)] group-hover:border-[#E5C98B] transition-colors overflow-hidden">
              <WoodsideTreeMark className="w-full h-full" />
            </div>
            <div>
              <span className="block text-[9px] tracking-[0.34em] uppercase text-[#C8A45D] whitespace-nowrap">
                Atelier · Gurugram
              </span>
              <span className="block font-display text-xs sm:text-sm tracking-[0.12em] uppercase gold-text font-semibold leading-tight whitespace-nowrap">
                {brand.brandName}
              </span>
              <span className="block text-[9px] tracking-[0.26em] uppercase text-[#B4C0B7] whitespace-nowrap">
                Since {brand.foundedYear}
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="nav-link !text-[10px] !tracking-[0.15em]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search collections"
              className="w-9 h-9 border hairline bg-[#162E22]/70 hover:border-[#E5C98B]/60 flex items-center justify-center text-[#E5C98B] transition-colors shrink-0"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenMoodboard}
              aria-label="Open project moodboard shortlist"
              className="relative h-9 px-2.5 border hairline bg-[#162E22]/70 hover:border-[#E5C98B]/60 flex items-center gap-1.5 text-[#E5C98B] text-[10px] tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Shortlist</span>
              {moodboardCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8A45D] text-[#11241B] font-semibold text-[10px] flex items-center justify-center">
                  {moodboardCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="hidden sm:inline-flex h-9 px-2.5 border hairline bg-[#264D38]/45 hover:bg-[#264D38]/80 text-[#F4EFE3] items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
              <span>{isOwnerAuthed ? 'Owner ●' : 'Owner Studio'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('visit')}
              className="hidden md:inline-flex btn btn-gold !py-2 !px-3.5 !text-[10px] !tracking-[0.16em] whitespace-nowrap shrink-0"
            >
              Book Visit
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="h-9 px-2.5 border hairline bg-[#162E22]/70 hover:border-[#E5C98B]/60 text-[#F4EFE3] inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
            >
              <Menu className="w-4 h-4 text-[#C8A45D] shrink-0" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1711]/95 backdrop-blur-xl p-6 sm:p-12 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b hairline pb-4 mb-8">
              <span className="eyebrow">Search Woodside Catalog</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 border hairline text-[#E5C98B] hover:bg-[#1D3A2B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search kitchens, fluted wardrobes, Maharaja chairs, CenturyPly, curtains..."
              className="w-full bg-[#162E22] border hairline px-5 py-4 text-lg text-[#F4EFE3] placeholder-[#B4C0B7]/60 focus:outline-none focus:border-[#C8A45D]"
            />

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {filteredSearch.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    onOpenSearchSelect(p);
                  }}
                  className="card-luxe p-4 flex items-center gap-4 text-left"
                >
                  <img src={p.image_url} alt={p.title} className="w-20 h-20 object-cover border hairline shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">{p.category}</p>
                    <p className="font-display text-base text-[#F4EFE3] truncate mt-0.5">{p.title}</p>
                    <p className="text-xs text-[#B4C0B7] mt-1">{p.price_label}</p>
                  </div>
                </button>
              ))}
              {filteredSearch.length === 0 && (
                <p className="text-sm text-[#B4C0B7] col-span-2 py-8 text-center">
                  No catalog matches found — request custom fabrication from our Gurugram factory.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Luxury Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1711]/96 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 overflow-y-auto">
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between border-b hairline pb-5">
            <div className="flex items-center gap-3">
              <WoodsideTreeMark className="w-8 h-8" />
              <span className="font-display text-lg tracking-[0.18em] uppercase gold-text">
                {brand.brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 border hairline text-[#E5C98B] text-[10px] tracking-[0.28em] uppercase inline-flex items-center gap-2"
            >
              Close <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 my-10">
            <div className="space-y-3">
              <p className="eyebrow mb-5">Atelier Navigation</p>
              {drawerNavItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="group flex items-baseline gap-5 w-full text-left py-2 border-b border-[#C8A45D]/10 hover:border-[#C8A45D]/45 transition-colors"
                >
                  <span className="text-xs tracking-[0.28em] text-[#C8A45D]/70">0{idx + 1}</span>
                  <span className="font-display text-2xl sm:text-3xl text-[#F4EFE3] group-hover:text-[#E5C98B] transition-colors">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="card-luxe p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="eyebrow mb-4">Owner Management &amp; Concierge</p>
                <h3 className="font-display text-2xl text-[#F4EFE3] mb-3">
                  Woodside by Priyali Studio — MG Road
                </h3>
                <p className="text-sm text-[#B4C0B7] leading-relaxed mb-6">{brand.address}</p>
                <div className="space-y-2 text-sm text-[#E5C98B]">
                  {brand.phones.map((ph) => (
                    <a key={ph} href={`tel:${ph.replace(/[^+\d]/g, '')}`} className="block hover:underline">
                      {ph}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t hairline flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenOwnerStudio();
                  }}
                  className="btn btn-gold"
                >
                  <Lock className="w-3.5 h-3.5" /> Open Owner Studio
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenMoodboard();
                  }}
                  className="btn btn-outline"
                >
                  Moodboard ({moodboardCount})
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-6xl w-full mx-auto pt-4 border-t hairline flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.22em] uppercase text-[#B4C0B7]">
            <span>Founders: {brand.foundersHeading}</span>
            <span>Instagram: {brand.instagramHandle}</span>
          </div>
        </div>
      )}
    </>
  );
}
