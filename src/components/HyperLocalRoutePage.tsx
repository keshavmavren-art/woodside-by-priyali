import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import type { BrandProfile, Product } from '../types';
import { BRAND_IDENTITY, HYPER_LOCAL_PAGES, type HyperLocalPageData } from '../data/seoConfig';

interface HyperLocalRoutePageProps {
  page: HyperLocalPageData;
  brand: BrandProfile;
  products: Product[];
  moodboardIds: number[];
  onToggleMoodboard: (product: Product) => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateRoute: (path: string) => void;
  onRequestQuoteForProduct: (product: Product) => void;
}

export function HyperLocalRoutePage({
  page,
  brand,
  products,
  moodboardIds,
  onToggleMoodboard,
  onNavigateHome,
  onNavigateRoute,
  onRequestQuoteForProduct,
}: HyperLocalRoutePageProps) {
  const matchingProducts = products
    .filter((p) =>
      page.categoryFilterKeywords.some(
        (kw) =>
          p.category.toLowerCase().includes(kw.toLowerCase()) ||
          p.title.toLowerCase().includes(kw.toLowerCase())
      )
    )
    .slice(0, 6);

  const otherRoutes = Object.values(HYPER_LOCAL_PAGES).filter((r) => r.path !== page.path);
  const primaryPhone = brand.phones[0] || '+91 88222 22249';
  const secondaryPhone = brand.phones[1] || '+91 79999 99564';
  const primaryEmail = brand.emails[0] || BRAND_IDENTITY.email;

  return (
    <div className="bg-[#11241B] text-[#F4EFE3] noise">
      {/* Hyper-Local Hero */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 border-b hairline">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <nav aria-label="Breadcrumb" className="text-xs text-[#C8A45D] flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateHome()}
                className="hover:underline inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> {BRAND_IDENTITY.primaryName} ({BRAND_IDENTITY.alternateName})
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#F4EFE3]">{page.shortLabel}</span>
            </nav>
            <span className="px-3.5 py-1 rounded-full bg-[#162E22] border hairline text-[10px] tracking-[0.2em] uppercase text-[#E5C98B]">
              {page.priceSummary}
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <p className="eyebrow mb-3">{page.eyebrow}</p>
              <h1 className="font-display text-3xl sm:text-5xl font-medium text-[#F4EFE3] leading-[1.12]">
                {page.h1}
              </h1>
              <p className="mt-5 text-sm sm:text-base text-[#B4C0B7] leading-relaxed">{page.intro}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateHome('visit')}
                  className="btn btn-gold"
                >
                  Request Factory Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={`tel:${primaryPhone.replace(/[^+\d]/g, '')}`}
                  className="btn btn-outline"
                >
                  <Phone className="w-3.5 h-3.5" /> Call {primaryPhone}
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHome('estimator')}
                  className="btn btn-dark"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C8A45D]" /> Open BOQ Calculator
                </button>
              </div>
            </div>

            <div className="card-luxe p-3">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border hairline bg-[#0B1711]">
                <img
                  src={page.heroImage}
                  alt={page.heroImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Craftsmanship Sections */}
      {page.sections.map((sec) => (
        <section key={sec.heading} className="py-16 px-4 sm:px-8 border-b hairline bg-[#162E22]/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-2xl sm:text-4xl text-[#F4EFE3] mb-8">{sec.heading}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {sec.subitems.map((item) => (
                <article key={item.title} className="card-luxe overflow-hidden flex flex-col">
                  {item.img && (
                    <div className="aspect-[16/10] border-b hairline-soft bg-[#0B1711]">
                      <img
                        src={item.img}
                        alt={item.alt || `${item.title} — WoodSide by Priyali Gurugram`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1">
                    <h3 className="font-display text-xl text-[#E5C98B] mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#B4C0B7] leading-relaxed">{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Live Factory Listings for This Specialty */}
      {matchingProducts.length > 0 && (
        <section className="py-16 px-4 sm:px-8 border-b hairline">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow mb-2">Direct From Our 10,000 Sq. Ft. Sector 104 Factory</p>
                <h2 className="font-display text-2xl sm:text-4xl text-[#F4EFE3]">
                  Curated {page.shortLabel} Catalog
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateHome('collections')}
                className="btn btn-outline !py-2 !px-4 !text-[10px]"
              >
                Explore Complete Collection
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {matchingProducts.map((product) => {
                const saved = moodboardIds.includes(product.id);
                return (
                  <article key={product.id} className="card-luxe overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[16/10] bg-[#0B1711] border-b hairline-soft">
                        <img
                          src={product.image_url}
                          alt={`${product.title} — WoodSide by Priyali (${product.category}) Sector 104 Gurugram`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onToggleMoodboard(product)}
                          aria-label={`Save ${product.title} to shortlist`}
                          className={`absolute top-3 right-3 w-8 h-8 rounded-full border flex items-center justify-center ${
                            saved
                              ? 'bg-[#C8A45D] border-[#C8A45D] text-[#11241B]'
                              : 'bg-[#11241B]/85 border-[#C8A45D]/40 text-[#E5C98B]'
                          }`}
                        >
                          {saved ? <Check className="w-4 h-4" /> : <Bookmark className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#C8A45D]">{product.price_label}</p>
                        <h3 className="font-display text-lg text-[#F4EFE3] mt-1">{product.title}</h3>
                        <p className="text-xs text-[#B4C0B7] mt-2 line-clamp-2">{product.description}</p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => onRequestQuoteForProduct(product)}
                        className="btn btn-gold w-full !py-2.5 !text-[10px]"
                      >
                        Request Bespoke Quote
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Local Coverage + Sector 104 Visit Strip */}
      <section className="py-16 px-4 sm:px-8 border-b hairline bg-[#162E22]/55">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
          <div className="card-luxe p-7 space-y-4">
            <h2 className="font-display text-2xl text-[#F4EFE3]">
              Showroom &amp; Local Delivery Coverage in Gurugram
            </h2>
            <ul className="space-y-2.5 text-sm text-[#B4C0B7]">
              {page.localHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t hairline-soft text-xs space-y-1.5 text-[#E5C98B]">
              <p className="flex items-start gap-2 text-[#F4EFE3]">
                <MapPin className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                {BRAND_IDENTITY.fullAddress}
              </p>
              <p>
                Call:{' '}
                <a href={`tel:${primaryPhone.replace(/[^+\d]/g, '')}`} className="underline">
                  {primaryPhone}
                </a>{' '}
                |{' '}
                <a href={`tel:${secondaryPhone.replace(/[^+\d]/g, '')}`} className="underline">
                  {secondaryPhone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C8A45D]" />
                <a href={`mailto:${primaryEmail}`} className="underline">
                  {primaryEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="card-luxe p-7 space-y-4">
            <h2 className="font-display text-2xl text-[#F4EFE3]">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {page.faqs.map((f) => (
                <div key={f.q} className="pb-3 border-b hairline-soft last:border-none last:pb-0">
                  <h3 className="font-display text-base text-[#E5C98B]">{f.q}</h3>
                  <p className="text-xs sm:text-sm text-[#B4C0B7] mt-1.5 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sibling Route Links */}
      <section className="py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {otherRoutes.map((route) => (
              <button
                key={route.path}
                type="button"
                onClick={() => onNavigateRoute(route.path)}
                className="px-4 py-2 rounded-full border hairline bg-[#162E22] text-xs text-[#E5C98B] hover:border-[#E5C98B]"
              >
                {route.shortLabel}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="btn btn-outline !py-2 !px-4 !text-[10px]"
          >
            Back to Main Atelier Homepage
          </button>
        </div>
      </section>
    </div>
  );
}
