import { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { MobileStickyBar } from './components/layout/MobileStickyBar';
import { DisclosureModal } from './components/layout/DisclosureModal';
import { CaseReviewModal } from './components/review/CaseReviewModal';
import { SeoHead } from './components/seo/SeoHead';
import { AdSlot } from './components/ads/AdSlot';
import { CookieConsentBanner } from './components/legal/CookieConsentBanner';
import { HomePage } from './pages/HomePage';

const HowItWorksPage = lazy(() =>
  import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage }))
);
const AlreadyRepresentedPage = lazy(() =>
  import('./pages/AlreadyRepresentedPage').then((m) => ({ default: m.AlreadyRepresentedPage }))
);
const ParticipatingAttorneysPage = lazy(() =>
  import('./pages/ParticipatingAttorneysPage').then((m) => ({
    default: m.ParticipatingAttorneysPage,
  }))
);
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const CaseTypesPage = lazy(() =>
  import('./pages/CaseTypesPage').then((m) => ({ default: m.CaseTypesPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);

gsap.registerPlugin(ScrollTrigger);

function ScrollToTop() {
  const { pathname, key } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    ScrollTrigger.clearScrollMemory();
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });

    const rafId = window.requestAnimationFrame(() => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, key]);

  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isHomeRoute = pathname === '/';
  const [reviewOpen, setReviewOpen] = useState(false);
  const [initialRole, setInitialRole] = useState<string | undefined>(undefined);
  const [disclosureDoc, setDisclosureDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenReview = (role?: string) => {
    setInitialRole(role);
    setReviewOpen(true);
  };

  return (
    <div className="min-h-[100svh] flex flex-col bg-[#F5EFE4] text-[#1D1B18]">
      <SeoHead />
      <ScrollToTop />
      <SiteHeader
        onOpenReview={handleOpenReview}
        onOpenDisclosure={(docId) => setDisclosureDoc(docId)}
      />

      <main className={`flex-1 overflow-x-clip ${isHomeRoute ? '' : 'pt-13 lg:pt-[58px]'}`}>
        {!isHomeRoute && (
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <AdSlot placement="header" />
          </div>
        )}
        <Suspense fallback={<div className="min-h-[60svh] bg-[#F5EFE4]" />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenReview={handleOpenReview} />} />
            <Route
              path="/how-it-works"
              element={<HowItWorksPage onOpenReview={handleOpenReview} />}
            />
            <Route
              path="/already-represented"
              element={<AlreadyRepresentedPage onOpenReview={handleOpenReview} />}
            />
            <Route
              path="/participating-attorneys"
              element={<ParticipatingAttorneysPage onOpenReview={handleOpenReview} />}
            />
            <Route path="/faq" element={<FaqPage onOpenReview={handleOpenReview} />} />
            <Route
              path="/case-types"
              element={<CaseTypesPage onOpenReview={handleOpenReview} />}
            />
            <Route path="/contact" element={<ContactPage onOpenReview={handleOpenReview} />} />
            <Route
              path="/privacy-policy"
              element={<PrivacyPolicyPage onOpenReview={handleOpenReview} />}
            />
            <Route path="/terms" element={<TermsPage onOpenReview={handleOpenReview} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <AdSlot placement="footer" />
        </div>
      </main>

      <SiteFooter
        onOpenReview={handleOpenReview}
        onOpenDisclosure={(docId) => setDisclosureDoc(docId)}
      />
      <MobileStickyBar onOpenReview={handleOpenReview} />
      <CookieConsentBanner />

      <CaseReviewModal
        isOpen={reviewOpen}
        initialRole={initialRole}
        onClose={() => setReviewOpen(false)}
      />
      <DisclosureModal docId={disclosureDoc} onClose={() => setDisclosureDoc(null)} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
