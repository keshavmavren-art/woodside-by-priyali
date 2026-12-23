import React, { useState } from 'react';
import { Bookmark, Lock, Mail, Menu, Phone, Search, X } from 'lucide-react';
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
  onNavigateRoute?: (path: string) => void;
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
  onNavigateRoute,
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
    { label: 'Developers', id: 'developers' },
    { label: 'Solutions', id: 'collections' },
    { label: 'Factory', id: 'factory' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Reels', id: 'instagram' },
    { label: 'Founder', id: 'founders' },
    { label: 'Contact', id: 'visit' },
  ];

  const drawerNavItems = [
    { label: 'Key Developer Partners', id: 'developers' },
    { label: 'Commercial & Modular Solutions', id: 'collections' },
    { label: '10,000 Sq. Ft. Factory & Brands', id: 'factory' },
    { label: 'B2B Scope Estimator', id: 'estimator' },
    { label: 'Turnkey Commercial Portfolio', id: 'portfolio' },
    { label: 'Instagram & Reels', id: 'instagram' },
    { label: 'Founder — Priyansh Dhawan', id: 'founders' },
    { label: 'Schedule Site Visit & Contact', id: 'visit' },
  ];

  const handleNav = (id: string) => {
    setMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b hairline bg-[#11241B]/94 backdrop-blur-xl">
        {/* Top Announcement Utility Ribbon */}
        <div className="border-b border-[#C8A45D]/15 bg-[#0B1711]/92 px-4 sm:px-8 py-1.5">
          <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#E5C98B]/85">
            <span className="truncate">
              EST. {brand.foundedYear} · PLOT NO. 111, SECTOR 104, DWARKA EXPRESSWAY, GURUGRAM
            </span>
            <span className="hidden lg:inline text-[#B4C0B7]">
              10,000 SQ. FT. IN-HOUSE FACTORY · B2B COMMERCIAL &amp; TURNKEY EXECUTION · 10:00 AM – 8:00 PM
            </span>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="max-w-[1380px] mx-auto px-3 sm:px-8 h-20 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => handleNav('top')}
            className="flex items-center gap-2 sm:gap-3 text-left group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C8A45D]/55 bg-[#11241B] p-0.5 flex items-center justify-center shadow-[0_0_20px_rgba(200,164,93,0.22)] group-hover:border-[#E5C98B] transition-colors overflow-hidden shrink-0">
              <WoodsideTreeMark className="w-full h-full" />
            </div>
            <div className="shrink-0">
              <span className="hidden sm:block text-[9px] tracking-[0.2em] uppercase text-[#C8A45D] whitespace-nowrap">
                Woodside Habitat · Sec 104
              </span>
              <span className="block font-display text-[11px] sm:text-sm tracking-[0.09em] uppercase gold-text font-semibold leading-tight whitespace-nowrap">
                {brand.brandName}
              </span>
              <span className="hidden sm:block text-[9px] tracking-[0.18em] uppercase text-[#B4C0B7] whitespace-nowrap">
                Kitchens &amp; Wooden Furniture
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-3 2xl:gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="nav-link !text-[10px] !tracking-[0.13em] whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search commercial and furniture catalog"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border hairline bg-[#162E22]/75 hover:border-[#E5C98B]/60 flex items-center justify-center text-[#E5C98B] transition-colors shrink-0"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenMoodboard}
              aria-label="Open project shortlist"
              className="relative h-8 sm:h-9 px-2 sm:px-3 rounded-full border hairline bg-[#162E22]/75 hover:border-[#E5C98B]/60 flex items-center gap-1.5 text-[#E5C98B] text-[10px] tracking-[0.13em] uppercase transition-colors whitespace-nowrap shrink-0"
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
              className="hidden sm:inline-flex h-9 px-2.5 rounded-full border hairline bg-[#264D38]/50 hover:bg-[#264D38]/85 text-[#F4EFE3] items-center gap-1.5 text-[10px] tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
              <span>{isOwnerAuthed ? 'Owner ●' : 'Owner Studio'}</span>
            </button>

            <div className="hidden md:block shrink-0">
              <button
                type="button"
                onClick={() => handleNav('visit')}
                className="btn btn-gold !py-2 !px-3.5 !text-[10px] !tracking-[0.13em] whitespace-nowrap shrink-0"
              >
                Get Quote
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="h-8 sm:h-9 px-2 sm:px-3 rounded-full border hairline bg-[#162E22]/75 hover:border-[#E5C98B]/60 text-[#F4EFE3] inline-flex items-center gap-1.5 text-[10px] tracking-[0.13em] uppercase whitespace-nowrap shrink-0"
            >
              <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C8A45D] shrink-0" />
              <span className="hidden 2xl:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1711]/95 backdrop-blur-xl p-5 sm:p-12 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b hairline pb-4 mb-8">
              <span className="eyebrow">Search WoodSide by Priyali (Woodside Habitat) Catalog</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close catalog search"
                className="p-2.5 rounded-full border hairline text-[#E5C98B] hover:bg-[#1D3A2B]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search corporate offices, salons, mall displays, modular kitchens, CenturyPly..."
              className="w-full rounded-2xl bg-[#162E22] border hairline px-5 py-4 text-base sm:text-lg text-[#F4EFE3] placeholder-[#B4C0B7]/60 focus:outline-none focus:border-[#C8A45D]"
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
                  <img
                    src={p.image_url}
                    alt={`${p.title} — WoodSide by Priyali (${p.category}) Sector 104 Gurugram`}
                    loading="lazy"
                    className="w-20 h-20 rounded-xl object-cover border hairline shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#C8A45D]">{p.category}</p>
                    <p className="font-display text-base text-[#F4EFE3] truncate mt-0.5">{p.title}</p>
                    <p className="text-xs text-[#B4C0B7] mt-1">{p.price_label}</p>
                  </div>
                </button>
              ))}
              {filteredSearch.length === 0 && (
                <p className="text-sm text-[#B4C0B7] col-span-2 py-8 text-center">
                  No catalog matches found — request custom B2B fabrication from our 10,000 sq. ft. Gurugram factory.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Luxury Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B1711]/96 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-12 overflow-y-auto">
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between border-b hairline pb-5">
            <div className="flex items-center gap-3">
              <WoodsideTreeMark className="w-8 h-8" />
              <span className="font-display text-lg tracking-[0.16em] uppercase gold-text">
                {brand.brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-2 rounded-full border hairline text-[#E5C98B] text-[10px] tracking-[0.26em] uppercase inline-flex items-center gap-2 hover:bg-[#1D3A2B]"
            >
              Close <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-10 sm:gap-12 my-8 sm:my-10">
            <div className="space-y-3">
              <p className="eyebrow mb-4">Navigation</p>
              {drawerNavItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="group flex items-baseline gap-4 w-full text-left py-2 border-b border-[#C8A45D]/10 hover:border-[#C8A45D]/45 transition-colors"
                >
                  <span className="text-xs tracking-[0.26em] text-[#C8A45D]/70">0{idx + 1}</span>
                  <span className="font-display text-xl sm:text-3xl text-[#F4EFE3] group-hover:text-[#E5C98B] transition-colors">
                    {item.label}
                  </span>
                </button>
              ))}
                <div className="pt-4 mt-2 space-y-2">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">
                    Gurugram Specialty Pages
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Modular Kitchens Gurugram', path: '/modular-kitchens-gurugram' },
                      { label: 'Wooden Furniture Sector 104', path: '/wooden-furniture-sector-104-gurugram' },
                      { label: 'Luxury Furnishings Dwarka Exp.', path: '/luxury-furnishings-gurugram' },
                    ].map((rt) => (
                      <a
                        key={rt.path}
                        href={rt.path}
                        onClick={(e) => {
                          if (onNavigateRoute) {
                            e.preventDefault();
                            setMenuOpen(false);
                            onNavigateRoute(rt.path);
                          }
                        }}
                        className="px-3 py-1.5 rounded-full border hairline bg-[#162E22] text-[11px] text-[#E5C98B] hover:border-[#E5C98B]"
                      >
                        {rt.label}
                      </a>
                    ))}
                  </div>
                </div>
            </div>

            <div className="card-luxe p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="eyebrow mb-3">Sector 104 Showroom &amp; B2B Headquarters</p>
                <h3 className="font-display text-2xl text-[#F4EFE3] mb-2.5">
                  WoodSide by Priyali (Woodside Habitat) — Gurugram
                </h3>
                <p className="text-sm text-[#B4C0B7] leading-relaxed mb-4">{brand.address}</p>
                <p className="text-xs text-[#E5C98B] mb-5">{brand.hours}</p>
                <div className="space-y-2.5 text-sm text-[#E5C98B]">
                  {brand.phones.map((ph) => (
                    <a
                      key={ph}
                      href={`tel:${ph.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2 hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C8A45D]" />
                      {ph}
                    </a>
                  ))}
                  {brand.emails[0] && (
                    <a
                      href={`mailto:${brand.emails[0]}`}
                      className="flex items-center gap-2 hover:underline break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C8A45D]" />
                      {brand.emails[0]}
                    </a>
                  )}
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
                  Shortlist ({moodboardCount})
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-6xl w-full mx-auto pt-4 border-t hairline flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-[#B4C0B7]">
            <span>Founder &amp; Managing Director: {brand.founderName}</span>
            <span>Instagram: {brand.instagramHandle}</span>
          </div>
        </div>
      )}
    </>
  );
}
