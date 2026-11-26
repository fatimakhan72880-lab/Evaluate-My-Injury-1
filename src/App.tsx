import { useEffect, useLayoutEffect, useState } from 'react';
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
import { HowItWorksPage } from './pages/HowItWorksPage';
import { AlreadyRepresentedPage } from './pages/AlreadyRepresentedPage';
import { ParticipatingAttorneysPage } from './pages/ParticipatingAttorneysPage';
import { FaqPage } from './pages/FaqPage';
import { CaseTypesPage } from './pages/CaseTypesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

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
