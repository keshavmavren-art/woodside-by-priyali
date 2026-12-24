import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Layers,
  Maximize2,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { Product } from '../types';
import { normalizeMediaUrl } from '../lib/staticStore';

interface FactoryCatalogueSlide {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  highlight: string;
  image: string;
  alt: string;
}

const FACTORY_CATALOGUE_SLIDES: FactoryCatalogueSlide[] = [
  {
    step: '01 / 04',
    tag: 'Reality Check · 19mm Ply',
    title: 'Naye Flat Ke Liye Bed — MDF vs 19mm Heavy Ply',
    subtitle: '19mm Heavy BWP Ply + Gas-Strut Hydraulic · 15+ years silent structural strength.',
    highlight: 'Starting ₹28,999 Factory-Direct',
    image: '/media/catalogue-1-bed-ply-reality.jpg',
    alt: 'WoodSide by Priyali 2026 Factory Catalogue 1 of 4 — 19mm heavy BWP ply hydraulic bed vs MDF reality check in Sector 104 Gurugram',
  },
  {
    step: '02 / 04',
    tag: 'Factory vs Carpenter · Edge-Banding',
    title: 'Wardrobes & Kitchens — Machine Edge-Banding + Hettich',
    subtitle: 'Zero gap hot-air PUR factory seal beats hand-pasted edges against steam & humidity.',
    highlight: 'German Hettich Hardware Standard',
    image: '/media/catalogue-2-factory-vs-carpenter.jpg',
    alt: 'WoodSide by Priyali 2026 Factory Catalogue 2 of 4 — factory machine edge-banded fluted glass wardrobe and modular kitchen with Hettich hardware',
  },
  {
    step: '03 / 04',
    tag: 'Factory Truth · Zero Middlemen',
    title: 'Same Luxury Finish Bed — ₹28,999 vs ₹65,000 Showroom',
    subtitle: 'Cut 35–40% retail showroom rent & margin by ordering straight from Plot 111 plant.',
    highlight: '35–40% Direct Manufacturing Savings',
    image: '/media/catalogue-3-factory-price-bed.jpg',
    alt: 'WoodSide by Priyali 2026 Factory Catalogue 3 of 4 — direct factory luxury bed at Rs 28,999 compared to Rs 65,000 retail showroom price',
  },
  {
    step: '04 / 04',
    tag: 'Dwarka Expy · Sec 102–104',
    title: 'WoodSide by Priyali — 2026 Rate Lock For New Flats',
    subtitle: 'Hydraulic beds from ₹28,999 · Modular wardrobes, kitchens, dining & sofas from factory.',
    highlight: 'Plot 111, Sector 104, Gurugram',
    image: '/media/catalogue-4-dwarka-rate-lock.jpg',
    alt: 'WoodSide by Priyali 2026 Factory Catalogue 4 of 4 — Dwarka Expressway Sector 102 to 104 flat furnishing rate lock for beds wardrobes kitchens sofas',
  },
];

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
  const [catalogueLightboxIdx, setCatalogueLightboxIdx] = useState<number | null>(null);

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

          <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end gap-3 w-full lg:w-80">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#C8A45D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter offices, salons, kitchens, Fenix..."
                className="w-full rounded-full bg-[#11241B] border hairline pl-11 pr-4 py-2.5 text-sm text-[#F4EFE3] placeholder-[#B4C0B7]/55 focus:outline-none focus:border-[#C8A45D]"
              />
            </div>
            <a
              href="#factory-catalogue"
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#E5C98B] hover:text-[#F4EFE3] transition-colors shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C8A45D]" /> View 2026 Direct Factory Catalogue (1/4–4/4)
            </a>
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
                      alt={`${product.title} — ${product.category} by WoodSide by Priyali Sector 104 Gurugram`}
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

        {/* 2026 Direct Factory Rate-Lock & Buyer Reality Catalogue (4 Sheets) */}
        <div id="factory-catalogue" className="scroll-mt-28 mt-16 pt-14 border-t hairline-soft">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <div className="eyebrow mb-2.5">
                <span>2026 Direct Factory Catalogue · Dwarka Expressway (Sec 102–104)</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-medium text-[#F4EFE3]">
                Factory Truth vs Showroom <span className="gold-text italic">2026 Lookbook</span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-[#B4C0B7]">
                Inspect our 4 factory briefing cards: 19mm BWP Ply specs, machine PUR edge-banding with Hettich hardware,
                direct ₹28,999 hydraulic bed pricing, and Sector 102–104 flat rate-locks. Click any card to zoom.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const factoryBed = products.find((p) => p.slug === 'dwarka-factory-hydraulic-bed');
                  if (factoryBed) {
                    onRequestQuoteForProduct(factoryBed);
                  } else {
                    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn btn-gold !py-2.5 !px-5 !text-[10px] !tracking-[0.18em]"
              >
                <Sparkles className="w-3.5 h-3.5" /> Lock 2026 Factory Rates
              </button>
              <a
                href="https://wa.me/918822222249?text=Hello%20WoodSide%20by%20Priyali%2C%20please%20share%20the%202026%20Factory%20Rate%20Catalogue%20%26%20Plot%20111%20location%20pin."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline !py-2.5 !px-5 !text-[10px] !tracking-[0.18em]"
              >
                WhatsApp Factory Pin
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FACTORY_CATALOGUE_SLIDES.map((slide, idx) => (
              <article
                key={slide.step}
                className="card-luxe overflow-hidden flex flex-col justify-between group border border-[#C8A45D]/25 hover:border-[#E5C98B]/60 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setCatalogueLightboxIdx(idx)}
                  className="text-left focus:outline-none"
                  aria-label={`Zoom factory catalogue sheet ${slide.step}: ${slide.title}`}
                >
                  <div className="relative aspect-square overflow-hidden bg-[#0B1711] border-b hairline-soft">
                    <img
                      src={normalizeMediaUrl(slide.image)}
                      alt={slide.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1711]/88 border border-[#C8A45D]/45 text-[9px] tracking-[0.2em] uppercase text-[#E5C98B] backdrop-blur-md">
                      {slide.step}
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#0B1711]/90 border border-[#E5C98B]/60 text-[9px] tracking-[0.18em] uppercase text-[#F4EFE3] inline-flex items-center gap-1.5 backdrop-blur-md">
                      <Maximize2 className="w-3 h-3 text-[#C8A45D]" /> Zoom Sheet
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C8A45D]">{slide.tag}</p>
                    <h4 className="font-display text-lg text-[#F4EFE3] leading-snug mt-1">{slide.title}</h4>
                    <p className="text-xs text-[#B4C0B7] leading-relaxed mt-1.5">{slide.subtitle}</p>
                  </div>
                </button>
                <div className="px-4 sm:px-5 pb-4 pt-2 border-t hairline-soft flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium text-[#E5C98B]">{slide.highlight}</span>
                  <button
                    type="button"
                    onClick={() => setCatalogueLightboxIdx(idx)}
                    className="text-[10px] tracking-[0.16em] uppercase text-[#F4EFE3]/85 hover:text-[#E5C98B] transition-colors shrink-0"
                  >
                    Inspect →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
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
      {/* 2026 Factory Catalogue Lightbox */}
      {catalogueLightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1711]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setCatalogueLightboxIdx(null)}
        >
          <div
            className="card-luxe max-w-4xl w-full p-0 overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const activeSlide = FACTORY_CATALOGUE_SLIDES[catalogueLightboxIdx];
              const total = FACTORY_CATALOGUE_SLIDES.length;
              return (
                <div className="grid md:grid-cols-[1.15fr_0.85fr]">
                  <div className="bg-[#0B1711] p-4 sm:p-6 flex items-center justify-center border-b md:border-b-0 md:border-r hairline">
                    <img
                      src={normalizeMediaUrl(activeSlide.image)}
                      alt={activeSlide.alt}
                      className="w-full max-h-[72vh] object-contain rounded-xl border border-[#C8A45D]/25"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] tracking-[0.24em] uppercase text-[#C8A45D]">
                            {activeSlide.step} · {activeSlide.tag}
                          </p>
                          <h4 className="font-display text-2xl sm:text-3xl text-[#F4EFE3] mt-1 leading-snug">
                            {activeSlide.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCatalogueLightboxIdx(null)}
                          className="w-9 h-9 rounded-full border hairline flex items-center justify-center text-[#B4C0B7] hover:text-[#F4EFE3] shrink-0"
                          aria-label="Close factory catalogue zoom"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-4 text-sm text-[#B4C0B7] leading-relaxed">{activeSlide.subtitle}</p>

                      <div className="mt-5 p-4 rounded-2xl bg-[#11241B] border hairline-soft space-y-2 text-xs">
                        <p className="text-[#E5C98B] font-medium">{activeSlide.highlight}</p>
                        <p className="text-[#B4C0B7]">
                          10,000 sq. ft. In-House Plant · Plot No. 111, Sector 104, Dwarka Expressway, Gurugram
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setCatalogueLightboxIdx((catalogueLightboxIdx - 1 + total) % total)}
                          className="btn btn-outline !px-3.5 !py-2 !text-[10px] !tracking-[0.16em]"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" /> Prev
                        </button>
                        <button
                          type="button"
                          onClick={() => setCatalogueLightboxIdx((catalogueLightboxIdx + 1) % total)}
                          className="btn btn-outline !px-3.5 !py-2 !text-[10px] !tracking-[0.16em]"
                        >
                          Next <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          const factoryBed = products.find((p) => p.slug === 'dwarka-factory-hydraulic-bed');
                          setCatalogueLightboxIdx(null);
                          if (factoryBed) {
                            onRequestQuoteForProduct(factoryBed);
                          } else {
                            document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className="btn btn-gold flex-1 min-w-[170px] !px-4 !py-3 !text-[10px] !tracking-[0.18em]"
                      >
                        Claim 2026 Factory Rate
                      </button>
                      <a
                        href="https://wa.me/918822222249?text=Hello%20WoodSide%20by%20Priyali%2C%20I%20would%20like%20your%20Plot%20111%20Sector%20104%20factory%20pin%20and%202026%20rate%20card."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline !px-4 !py-3 !text-[10px] !tracking-[0.18em]"
                      >
                        Tap WhatsApp Pin →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
}
