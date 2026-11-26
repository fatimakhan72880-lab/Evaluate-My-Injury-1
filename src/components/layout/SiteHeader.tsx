import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { SHARED_NAV, SITE_PHONE_DISPLAY, SITE_PHONE_HREF, SITE_WHATSAPP_HREF } from '../../data/siteContent';
import { BrandMark } from '../ui/BrandMark';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { ReadingProgressBar } from './ReadingProgressBar';

interface SiteHeaderProps {
  onOpenReview: (initialRole?: string) => void;
  onOpenDisclosure?: (docId: 'privacy' | 'terms') => void;
}

export function SiteHeader({ onOpenReview, onOpenDisclosure }: SiteHeaderProps) {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isOverHero, setIsOverHero] = useState(() => location.pathname === '/');
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setIsOverHero(location.pathname === '/');
  }, [location.pathname]);

  useEffect(() => {
    const updateHeroState = () => {
      const heroEl = document.querySelector<HTMLElement>('[data-hero="section"]');
      const overHero = heroEl ? heroEl.getBoundingClientRect().bottom > 100 : false;
      setIsOverHero((prev) => (prev === overHero ? prev : overHero));
    };

    updateHeroState();
    window.addEventListener('scroll', updateHeroState, { passive: true });
    return () => window.removeEventListener('scroll', updateHeroState);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen || !drawerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(drawerRef.current, {
        opacity: 0,
        duration: 0.14,
        ease: 'power2.out',
      });
      gsap.from('[data-drawer-item]', {
        y: 8,
        opacity: 0,
        duration: 0.18,
        stagger: 0.015,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, drawerRef);

    return () => ctx.revert();
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full max-w-[100vw] z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOverHero && !drawerOpen
            ? 'bg-[#FBF8F2]/62 backdrop-blur-sm border-transparent'
            : 'bg-[#F5EFE4]/96 backdrop-blur-sm border-[#D8CDBA]'
        }`}
      >
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 xl:px-12 h-13 lg:h-[58px] flex items-center justify-center lg:justify-between gap-4 lg:gap-4 xl:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })}
            className={`inline-flex items-center gap-2.5 font-serif text-[16px] min-[375px]:text-lg sm:text-xl font-semibold tracking-tight text-[#1D1B18] whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity duration-200 ${
              isOverHero && !drawerOpen
                ? '[text-shadow:0_1px_10px_rgba(251,248,242,0.9)]'
                : ''
            }`}
          >
            <BrandMark
              variant="light"
              size="sm"
              className={`absolute left-4 min-[375px]:left-5 sm:left-8 top-1/2 -translate-y-1/2 lg:static lg:translate-y-0 ${
                isOverHero && !drawerOpen ? 'border-[#1D1B18]/20 bg-[#FBF8F2]/90' : ''
              }`}
            />
            <span>{SHARED_NAV.brand}</span>
          </Link>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-6"
          >
            {SHARED_NAV.links.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })}
                className={({ isActive }) =>
                  `group relative py-1.5 text-[12px] xl:text-[13.5px] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isOverHero && !drawerOpen
                      ? `${
                          isActive
                            ? 'text-[#1D1B18] font-semibold'
                            : 'text-[#1D1B18] hover:text-[#1E3530] font-medium'
                        } [text-shadow:0_1px_10px_rgba(251,248,242,0.9)]`
                      : isActive
                      ? 'text-[#1D1B18] font-semibold'
                      : 'text-[#4B463F] hover:text-[#1D1B18] font-medium'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B08D57] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + WhatsApp + Mobile Drawer Toggle */}
          <div className="absolute right-4 min-[375px]:right-5 sm:right-8 lg:static flex items-center gap-1.5 min-[375px]:gap-2 lg:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenReview()}
              className="btn-editorial hidden md:inline-flex items-center justify-center px-3.5 py-1.5 text-[12px] xl:text-[12.5px] font-medium bg-[#1D1B18] text-[#F5EFE4] shadow-[0_6px_14px_-6px_rgba(29,27,24,0.32)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {SHARED_NAV.drawerButtons.primary}
            </button>

            <a
              href={SITE_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message us on WhatsApp"
              title={`WhatsApp ${SITE_PHONE_DISPLAY}`}
              className="inline-flex items-center justify-center p-0.5 hover:scale-105 transition-transform"
            >
              <WhatsAppIcon className="w-6 h-6 min-[375px]:w-[26px] min-[375px]:h-[26px]" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 border text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer ${
                isOverHero && !drawerOpen
                  ? 'border-[#1D1B18]/30 bg-[#FBF8F2]/95 shadow-sm'
                  : 'border-[#D8CDBA] bg-[#FBF8F2]'
              }`}
            >
              {drawerOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
        <ReadingProgressBar />
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {drawerOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="lg:hidden fixed inset-0 w-full max-w-[100vw] z-50 bg-[#F5EFE4] flex flex-col justify-between overflow-y-auto overflow-x-hidden"
        >
          <div>
            <div className="relative px-5 sm:px-8 h-13 flex items-center justify-center lg:justify-between border-b border-[#D8CDBA]">
              <Link
                to="/"
                onClick={() => {
                  setDrawerOpen(false);
                  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
                }}
                className="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl font-semibold text-[#1D1B18] whitespace-nowrap"
              >
                <BrandMark
                  variant="light"
                  size="sm"
                  className="absolute left-5 sm:left-8 top-1/2 -translate-y-1/2 lg:static lg:translate-y-0"
                />
                <span>{SHARED_NAV.brand}</span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="absolute right-5 sm:right-8 lg:static inline-flex items-center justify-center w-9 h-9 border border-[#D8CDBA] bg-[#FBF8F2] text-[#1D1B18] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="px-5 sm:px-8 pt-6 pb-8">
              <p
                data-drawer-item
                className="text-xs font-medium text-[#B08D57] pb-3 border-b border-[#D8CDBA]"
              >
                Explore the guide
              </p>

              <nav aria-label="Mobile navigation">
                <ul className="divide-y divide-[#D8CDBA] border-b border-[#D8CDBA]">
                  {SHARED_NAV.links.map((item, idx) => (
                    <li key={item.path} data-drawer-item>
                      <NavLink
                        to={item.path}
                        end={item.path === '/'}
                        onClick={() => {
                          setDrawerOpen(false);
                          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
                        }}
                        className={({ isActive }) =>
                          `group flex items-center justify-between py-3.5 transition-colors ${
                            isActive ? 'text-[#1D1B18]' : 'text-[#4B463F] hover:text-[#1D1B18]'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-baseline gap-4">
                              <span className="text-xs tabular-nums text-[#B08D57]">
                                0{idx + 1}
                              </span>
                              <span
                                className={`font-serif text-2xl sm:text-3xl tracking-tight ${
                                  isActive ? 'italic font-medium text-[#1D1B18]' : ''
                                }`}
                              >
                                {item.label}
                              </span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 text-[#B08D57] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div data-drawer-item className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenReview();
                  }}
                  className="w-full py-3.5 px-5 bg-[#1E3530] text-[#F5EFE4] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1D1B18] transition-colors cursor-pointer"
                >
                  <span>{SHARED_NAV.drawerButtons.primary}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenReview('Already represented');
                  }}
                  className="w-full py-3.5 px-5 border border-[#D8CDBA] bg-[#FBF8F2] text-[#1D1B18] text-sm font-medium flex items-center justify-center gap-2 hover:border-[#1D1B18] transition-colors cursor-pointer"
                >
                  <span>Already represented?</span>
                  <ArrowRight className="w-4 h-4 text-[#B08D57]" />
                </button>
              </div>
            </div>
          </div>

          <div
            data-drawer-item
            className="px-5 sm:px-8 py-6 border-t border-[#D8CDBA] bg-[#ECE4D5] space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#1D1B18]">
              <span>New Jersey &amp; New York</span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={SITE_PHONE_HREF}
                  className="text-[#1E3530] underline decoration-[#B08D57] underline-offset-4 tabular-nums"
                >
                  {SHARED_NAV.drawerButtons.call}
                </a>
                <a
                  href={SITE_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message us on WhatsApp"
                  className="inline-flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#4B463F]">
              Evaluate My Injury is not a law firm and does not provide legal advice. Submitting information does not create an attorney-client relationship. No outcome is promised.
            </p>
            {onOpenDisclosure && (
              <div className="flex items-center gap-5 pt-1 text-xs font-medium text-[#1D1B18]">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenDisclosure('privacy');
                  }}
                  className="inline-flex items-center gap-1 underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57] cursor-pointer"
                >
                  <span>Privacy</span>
                  <ArrowRight className="w-3 h-3 text-[#B08D57]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenDisclosure('terms');
                  }}
                  className="inline-flex items-center gap-1 underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57] cursor-pointer"
                >
                  <span>Terms</span>
                  <ArrowRight className="w-3 h-3 text-[#B08D57]" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
