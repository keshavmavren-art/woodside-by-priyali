import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Eye, Layers, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import type { Product } from '../types';

export const CATALOG_CATEGORIES = [
  'All',
  'Corporate Offices',
  'Luxury Salons & Studios',
  'Malls & Retail Showrooms',
  'Commercial Turnkey',
  'Modular Kitchens',
  'Walk-In Wardrobes',
  'Bespoke Sofas',
  'Architectural Beds',
  'Dining & Boardroom',
  'Curtains & Drapery',
];
const PREFERRED_ORDER = CATALOG_CATEGORIES;

interface CollectionsProps {
  products: Product[];
  moodboardIds: number[];
  selectedProductModal: Product | null;
  onSelectProductModal: (product: Product | null) => void;
  onToggleMoodboard: (product: Product) => void;
  onRequestQuoteForProduct: (product: Product) => void;
}

export function Collections({
  products,
  moodboardIds,
  selectedProductModal,
  onSelectProductModal,
  onToggleMoodboard,
  onRequestQuoteForProduct,
}: CollectionsProps) {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [activeGalleryImg, setActiveGalleryImg] = useState<string>('');
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  const categories = useMemo(() => {
    const present = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    const ordered = PREFERRED_ORDER.filter((c) => c === 'All' || present.includes(c));
    const extras = present.filter((c) => !ordered.includes(c));
    return [...ordered, ...extras];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCat === 'All' || p.category === activeCat;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.core_material.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [products, activeCat, query]);

  const openModal = (p: Product) => {
    setActiveGalleryImg(p.image_url);
    setSelectedFinish(p.finish_options?.[0] || 'Signature Custom');
    onSelectProductModal(p);
  };

  return (
    <section
      id="collections"
      className="scroll-mt-28 py-20 md:py-28 relative overflow-hidden bg-[#162E22]/65 border-y hairline noise"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow mb-3">
              <span>02 · Commercial Turnkey &amp; Signature Interior Systems</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3]">
              B2B Commercial &amp; <span className="gold-text italic">Bespoke Solutions</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#B4C0B7]">
              Factory-manufactured inside our 10,000 sq. ft. Gurugram facility — built for corporate workspaces, luxury
              salons, mall retail showrooms, developer clubhouses, and architectural modular interiors.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#C8A45D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter offices, salons, kitchens, Fenix..."
              className="w-full rounded-full bg-[#11241B] border hairline pl-11 pr-4 py-2.5 text-sm text-[#F4EFE3] placeholder-[#B4C0B7]/55 focus:outline-none focus:border-[#C8A45D]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b hairline-soft">
          {categories.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-[11px] tracking-[0.16em] uppercase border transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#8F6D34] via-[#C8A45D] to-[#E5C98B] text-[#0B1711] font-semibold border-transparent'
                    : 'bg-[#11241B]/75 text-[#F4EFE3]/80 hairline hover:border-[#C8A45D]/60 hover:text-[#E5C98B]'
                }`}
              >
                {cat} <span className="opacity-70 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const inMoodboard = moodboardIds.includes(product.id);
            return (
              <article key={product.id} className="card-luxe flex flex-col justify-between group overflow-hidden">
                <div className="card-glow" />
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden border-b hairline-soft bg-[#0B1711]">
                    <img
                      src={product.image_url}
                      alt={`${product.title} — ${product.category} by WoodSide by Priyali (Woodside Habitat) Sector 104 Gurugram`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#11241B] via-transparent to-black/25 opacity-75" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {product.badge && (
                        <span className="px-3 py-1 rounded-full bg-[#11241B]/88 border border-[#C8A45D]/40 text-[9px] tracking-[0.2em] uppercase text-[#E5C98B] backdrop-blur-md">
                          {product.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleMoodboard(product)}
                        aria-label={`Save ${product.title} to shortlist`}
                        className={`ml-auto w-9 h-9 rounded-full flex items-center justify-center border backdrop-blur-md transition-colors ${
                          inMoodboard
                            ? 'bg-[#C8A45D] border-[#C8A45D] text-[#11241B]'
                            : 'bg-[#11241B]/80 border-[#C8A45D]/35 text-[#E5C98B] hover:bg-[#264D38]'
                        }`}
                      >
                        {inMoodboard ? <Check className="w-4 h-4" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <span className="text-[10px] tracking-[0.22em] uppercase text-[#E5C98B]">{product.category}</span>
                      <span className="font-display text-sm text-[#F4EFE3] bg-[#11241B]/88 px-3 py-1 rounded-full border border-[#C8A45D]/30">
                        {product.price_label}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl text-[#F4EFE3] leading-snug group-hover:text-[#E5C98B] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#B4C0B7] line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-4 border-t hairline-soft space-y-1.5 text-[11px] text-[#F4EFE3]/75">
                      <p className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
                        <span className="truncate">{product.core_material}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C8A45D] shrink-0" />
                        <span>
                          {product.warranty_years}-Year Warranty · {product.lead_time}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openModal(product)}
                    className="flex-1 py-2.5 px-3 rounded-full border hairline bg-[#11241B]/75 hover:border-[#E5C98B]/60 text-[10px] tracking-[0.18em] uppercase text-[#E5C98B] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Specs &amp; Finishes
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForProduct(product)}
                    className="flex-1 py-2.5 px-3 rounded-full bg-[#264D38]/75 hover:bg-[#264D38] border border-[#C8A45D]/40 text-[10px] tracking-[0.18em] uppercase text-[#F4EFE3] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C8A45D]" /> Request Quote
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="card-luxe p-12 text-center mt-6">
            <p className="font-display text-2xl text-[#E5C98B] mb-2">No Standard Listing Matches &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-[#B4C0B7] mb-6">
              Because we manufacture in-house at our 10,000 sq. ft. Gurugram facility, our engineering team custom-fabricates
              any B2B fixture or modular system directly to your BOQ.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCat('All');
              }}
              className="btn btn-outline"
            >
              Reset Catalog Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Specification & Finishes Quick-View Modal */}
      {selectedProductModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1711]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => onSelectProductModal(null)}
        >
          <div
            className="card-luxe max-w-4xl w-full p-0 overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="bg-[#0B1711] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r hairline">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border hairline">
                  <img
                    src={activeGalleryImg || selectedProductModal.image_url}
                    alt={`${selectedProductModal.title} — Custom ${selectedProductModal.category} by WoodSide by Priyali Gurugram`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProductModal.gallery_urls.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {selectedProductModal.gallery_urls.map((imgUrl, idx) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveGalleryImg(imgUrl)}
                        className={`w-16 h-12 rounded-xl border overflow-hidden shrink-0 ${
                          (activeGalleryImg || selectedProductModal.image_url) === imgUrl
                            ? 'border-[#E5C98B]'
                            : 'border-[#C8A45D]/20 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`${selectedProductModal.title} finish view ${idx + 1} — WoodSide by Priyali Gurugram`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">
                        {selectedProductModal.category} · {selectedProductModal.subcategory}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1">
                        {selectedProductModal.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProductModal(null)}
                      aria-label="Close product specification"
                      className="p-2 rounded-full border hairline text-[#E5C98B] hover:bg-[#264D38]/40"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-3 font-display text-xl gold-text">{selectedProductModal.price_label}</p>
                  {selectedProductModal.price_min > 0 && (
                    <p className="text-[11px] text-[#B4C0B7] mt-0.5">
                      Easy Project Financing from ₹{Math.round(selectedProductModal.price_min / 12).toLocaleString('en-IN')}/mo ·{' '}
                      {selectedProductModal.warranty_years}-Year Factory Warranty
                    </p>
                  )}

                  <p className="mt-4 text-sm text-[#F4EFE3]/85 leading-relaxed">
                    {selectedProductModal.description}
                  </p>

                  <div className="mt-5 space-y-2.5 text-xs border-y hairline-soft py-4">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B4C0B7] uppercase tracking-wider">Scale / Footprint</span>
                      <span className="text-[#F4EFE3] text-right">{selectedProductModal.dimensions}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B4C0B7] uppercase tracking-wider">Core Material</span>
                      <span className="text-[#F4EFE3] text-right">{selectedProductModal.core_material}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B4C0B7] uppercase tracking-wider">Hardware</span>
                      <span className="text-[#F4EFE3] text-right">{selectedProductModal.hardware_brand}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B4C0B7] uppercase tracking-wider">Turnaround</span>
                      <span className="text-[#E5C98B] text-right">{selectedProductModal.lead_time}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D] mb-2">
                      Select Preferred Finish
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProductModal.finish_options.map((fin) => (
                        <button
                          key={fin}
                          type="button"
                          onClick={() => setSelectedFinish(fin)}
                          className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                            selectedFinish === fin
                              ? 'border-[#E5C98B] bg-[#264D38]/75 text-[#F4EFE3]'
                              : 'hairline text-[#B4C0B7] hover:text-[#F4EFE3]'
                          }`}
                        >
                          {fin}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onRequestQuoteForProduct(selectedProductModal);
                      onSelectProductModal(null);
                    }}
                    className="btn btn-gold flex-1 min-w-[185px] !px-5 !py-3 !text-[10px] !tracking-[0.18em]"
                  >
                    Request Commercial Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMoodboard(selectedProductModal)}
                    className="btn btn-outline !px-4 !py-3 !text-[10px] !tracking-[0.18em]"
                  >
                    {moodboardIds.includes(selectedProductModal.id) ? 'Saved in Shortlist ✓' : 'Save to Shortlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
