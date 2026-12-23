import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { BootstrapPayload, EstimatorSummary, Product } from './types';
import { api, getOwnerToken, setOwnerToken } from './lib/api';
import { BRAND_IDENTITY, CORE_FAQS, HYPER_LOCAL_PAGES, normalizeRoutePath } from './data/seoConfig';
import { SeoHead } from './components/SeoHead';
import { SeoSchema } from './components/SeoSchema';
import { HyperLocalRoutePage } from './components/HyperLocalRoutePage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Collections } from './components/Collections';
import { FactoryMaterials } from './components/FactoryMaterials';
import { SpaceEstimator } from './components/SpaceEstimator';
import { InstagramStudio } from './components/InstagramStudio';
import { FoundersSection } from './components/FoundersSection';
import { PortfolioProcess } from './components/PortfolioProcess';
import { ReviewsAndVisit } from './components/ReviewsAndVisit';
import { MoodboardDrawer } from './components/MoodboardDrawer';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { NewYearOfferModal } from './components/NewYearOfferModal';
import { FaqAeoSection } from './components/FaqAeoSection';
import { Footer } from './components/Footer';

export default function App() {
  const [data, setData] = useState<BootstrapPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [currentPath, setCurrentPath] = useState<string>(() => normalizeRoutePath(window.location.pathname));
  const pendingScrollRef = useRef<string | null>(null);

  const [newYearOfferOpen, setNewYearOfferOpen] = useState(true);
  const [moodboard, setMoodboard] = useState<Product[]>([]);
  const [moodboardOpen, setMoodboardOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  const [estimatorSummary, setEstimatorSummary] = useState<EstimatorSummary | null>(null);
  const [consultSubject, setConsultSubject] = useState('');

  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [isOwnerAuthed, setIsOwnerAuthed] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const payload = await api.bootstrap();
      setData(payload);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to WoodSide by Priyali (Woodside Habitat) server.'
      );
    }
  }, []);

  useEffect(() => {
    loadData();
    if (getOwnerToken()) {
      api
        .ownerSession()
        .then((s) => {
          setIsOwnerAuthed(s.authenticated);
          if (!s.authenticated) setOwnerToken(null);
        })
        .catch(() => {});
    }
  }, [loadData]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeHyperLocalPage = HYPER_LOCAL_PAGES[currentPath] || null;

  useEffect(() => {
    if (!activeHyperLocalPage && pendingScrollRef.current) {
      const targetId = pendingScrollRef.current;
      pendingScrollRef.current = null;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [activeHyperLocalPage]);

  const navigateRoute = (targetPath: string) => {
    const normalized = normalizeRoutePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    if (activeHyperLocalPage) {
      pendingScrollRef.current = id === 'top' ? null : id;
      navigateRoute('/');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleMoodboard = (product: Product) => {
    setMoodboard((prev) =>
      prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    );
  };

  const handleRequestQuoteForProduct = (p: Product) => {
    setMoodboard((prev) => (prev.some((m) => m.id === p.id) ? prev : [...prev, p]));
    const cat = p.category;
    setConsultSubject(
      cat === 'Corporate Offices'
        ? 'Corporate Office / Workspace Turnkey'
        : cat === 'Luxury Salons & Studios'
          ? 'Luxury Salon & Studio Fit-Out'
          : cat === 'Malls & Retail Showrooms'
            ? 'Mall Showroom / Retail Fixture System'
            : cat === 'Commercial Turnkey'
              ? 'Developer Clubhouse / Sample Flat BOQ'
              : cat.includes('Kitchen')
                ? 'Modular Kitchen & Executive Pantry'
                : 'Walk-In Wardrobes & Bespoke Furniture'
    );
    scrollToSection('visit');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-[#11241B] flex items-center justify-center p-6 text-center">
        <div className="card-luxe max-w-md p-8">
          <p className="eyebrow justify-center mb-3">WoodSide by Priyali · Woodside Habitat</p>
          <h1 className="font-display text-2xl text-[#F4EFE3]">Studio Connection Interrupted</h1>
          <p className="text-sm text-[#B4C0B7] mt-3">{error}</p>
          <button type="button" onClick={loadData} className="btn btn-gold mt-6">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#11241B] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-full border-2 border-[#C8A45D]/30 border-t-[#E5C98B] animate-spin mb-4" />
        <p className="text-xs tracking-[0.3em] uppercase text-[#E5C98B]">
          Entering WoodSide by Priyali (Woodside Habitat)...
        </p>
      </div>
    );
  }

  const { brandProfile, materialPartners, products, projects, instagramPosts, ownerUpdates, reviews, galleryAssets } =
    data;

  const whatsappNum = (brandProfile.phones?.[0] || '+918822222249').replace(/[^0-9]/g, '');

  return (
    <div className="min-h-screen bg-[#11241B] text-[#F4EFE3] selection:bg-[#C8A45D]/30 overflow-x-clip">
      <SeoHead
        title={activeHyperLocalPage ? activeHyperLocalPage.title : BRAND_IDENTITY.homeTitle}
        description={activeHyperLocalPage ? activeHyperLocalPage.description : BRAND_IDENTITY.homeDescription}
        keywords={activeHyperLocalPage ? activeHyperLocalPage.keywords : undefined}
        canonicalPath={activeHyperLocalPage ? activeHyperLocalPage.path : '/'}
        ogImage={activeHyperLocalPage ? activeHyperLocalPage.heroImage : undefined}
        ogImageAlt={activeHyperLocalPage ? activeHyperLocalPage.heroImageAlt : undefined}
      />
      <SeoSchema
        pagePath={activeHyperLocalPage ? activeHyperLocalPage.path : '/'}
        pageName={activeHyperLocalPage ? activeHyperLocalPage.shortLabel : BRAND_IDENTITY.homeTitle}
        pageDescription={activeHyperLocalPage ? activeHyperLocalPage.description : BRAND_IDENTITY.homeDescription}
        faqs={activeHyperLocalPage ? activeHyperLocalPage.faqs : CORE_FAQS}
      />

      {/* Golden Scroll Progress Thread */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#8F6D34] via-[#C8A45D] to-[#E5C98B] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar
        brand={brandProfile}
        products={products}
        moodboardCount={moodboard.length}
        isOwnerAuthed={isOwnerAuthed}
        onOpenSearchSelect={(p) => {
          scrollToSection('collections');
          setSelectedProductModal(p);
        }}
        onOpenMoodboard={() => setMoodboardOpen(true)}
        onOpenOwnerStudio={() => setOwnerModalOpen(true)}
        onScrollTo={scrollToSection}
        onNavigateRoute={navigateRoute}
      />

      <main>
        {activeHyperLocalPage ? (
          <HyperLocalRoutePage
            page={activeHyperLocalPage}
            brand={brandProfile}
            products={products}
            moodboardIds={moodboard.map((m) => m.id)}
            onToggleMoodboard={toggleMoodboard}
            onNavigateHome={(sec) => (sec ? scrollToSection(sec) : navigateRoute('/'))}
            onNavigateRoute={navigateRoute}
            onRequestQuoteForProduct={handleRequestQuoteForProduct}
          />
        ) : (
          <>
            <Hero brand={brandProfile} onScrollTo={scrollToSection} />

            <Manifesto brand={brandProfile} onScrollTo={scrollToSection} />

            <Collections
              products={products}
              moodboardIds={moodboard.map((m) => m.id)}
              selectedProductModal={selectedProductModal}
              onSelectProductModal={setSelectedProductModal}
              onToggleMoodboard={toggleMoodboard}
              onRequestQuoteForProduct={handleRequestQuoteForProduct}
            />

            <FactoryMaterials brand={brandProfile} partners={materialPartners} onScrollTo={scrollToSection} />

            <SpaceEstimator
              onApplyEstimate={(summary) => {
                setEstimatorSummary(summary);
                setConsultSubject(
                  summary.spaceType.includes('Salon')
                    ? 'Luxury Salon & Studio Fit-Out'
                    : summary.spaceType.includes('Mall')
                      ? 'Mall Showroom / Retail Fixture System'
                      : summary.spaceType.includes('Kitchen')
                        ? 'Modular Kitchen & Executive Pantry'
                        : 'Corporate Office / Workspace Turnkey'
                );
                scrollToSection('visit');
              }}
            />

            <InstagramStudio
              brand={brandProfile}
              posts={instagramPosts}
              onOpenOwnerUpload={() => setOwnerModalOpen(true)}
            />

            <FoundersSection
              brand={brandProfile}
              updates={ownerUpdates}
              onOpenOwnerStudio={() => setOwnerModalOpen(true)}
              onBookMeet={() => {
                setConsultSubject('Schedule Site Visit with Priyansh Dhawan');
                scrollToSection('visit');
              }}
            />

            <PortfolioProcess
              projects={projects}
              onBookConsult={() => {
                setConsultSubject('Developer Clubhouse / Sample Flat BOQ');
                scrollToSection('visit');
              }}
            />

            <ReviewsAndVisit
              brand={brandProfile}
              reviews={reviews}
              moodboard={moodboard}
              estimatorSummary={estimatorSummary}
              preselectedSubject={consultSubject}
              onClearEstimator={() => setEstimatorSummary(null)}
              onClearMoodboard={() => setMoodboard([])}
            />

            <FaqAeoSection brand={brandProfile} onScrollTo={scrollToSection} />
          </>
        )}
      </main>

      <Footer
        brand={brandProfile}
        onScrollTo={scrollToSection}
        onOpenOwnerStudio={() => setOwnerModalOpen(true)}
        onNavigateRoute={navigateRoute}
      />

      <NewYearOfferModal
        open={newYearOfferOpen}
        onClose={() => setNewYearOfferOpen(false)}
        onClaimOffer={() => {
          setNewYearOfferOpen(false);
          setConsultSubject('Corporate Office / Workspace Turnkey');
          scrollToSection('visit');
        }}
      />

      <MoodboardDrawer
        open={moodboardOpen}
        items={moodboard}
        onClose={() => setMoodboardOpen(false)}
        onRemove={(id) => setMoodboard((prev) => prev.filter((item) => item.id !== id))}
        onProceedToQuote={() => scrollToSection('visit')}
      />

      <OwnerStudioModal
        open={ownerModalOpen}
        isAuthed={isOwnerAuthed}
        brand={brandProfile}
        products={products}
        projects={projects}
        instagramPosts={instagramPosts}
        ownerUpdates={ownerUpdates}
        assets={galleryAssets}
        onClose={() => setOwnerModalOpen(false)}
        onAuthChange={setIsOwnerAuthed}
        onRefreshData={loadData}
      />

      {/* Functional B2B WhatsApp Desk Floating Button */}
      <a
        href={`https://wa.me/${whatsappNum.startsWith('91') ? whatsappNum : '91' + whatsappNum}?text=${encodeURIComponent(
          'Hello WoodSide by Priyali (Woodside Habitat)! I would like to inquire about modular kitchens / custom wooden furniture / turnkey interiors.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with WoodSide by Priyali (Woodside Habitat)"
        className="fixed bottom-5 right-5 z-40 h-12 px-4 rounded-full bg-gradient-to-r from-[#8F6D34] via-[#C8A45D] to-[#E5C98B] text-[#0B1711] font-semibold text-xs tracking-[0.14em] uppercase shadow-[0_12px_32px_rgba(0,0,0,0.55)] flex items-center gap-2 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp B2B Desk</span>
      </a>
    </div>
  );
}
