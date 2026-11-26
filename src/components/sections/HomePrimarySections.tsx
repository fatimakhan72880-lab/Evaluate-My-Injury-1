import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Car, Footprints, ShieldCheck, Users } from 'lucide-react';
import { HOME_CONTENT } from '../../data/siteContent';
import { EDITORIAL_MEDIA } from '../../data/media';
import { EditorialImage } from '../ui/EditorialImage';
import { EditorialSeal } from '../ui/EditorialSeal';
import { EditorialMarquee } from '../ui/EditorialMarquee';

interface SectionActionProps {
  onOpenReview: (initialRole?: string) => void;
}

const ROLE_ICONS = {
  Driver: Car,
  Passenger: Users,
  Pedestrian: Footprints,
} as const;

const WHY_SECOND_OPINION_FRAMES = [
  { asset: EDITORIAL_MEDIA.consultation, label: '01 · Reviewing the full offer' },
  { asset: EDITORIAL_MEDIA.rideshareCommute, label: '02 · Overlapping coverage' },
  { asset: EDITORIAL_MEDIA.medicalIllustration, label: '03 · Follow-up imaging & care' },
  { asset: EDITORIAL_MEDIA.legalDesk, label: '04 · Deadlines & case file' },
] as const;

const HERO_BG_VIDEO_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/Refining_animated_vehicle_collis__fbfc24b2.mp4';
const HERO_BG_POSTER_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/so_0,q_auto:best/Refining_animated_vehicle_collis__fbfc24b2.jpg';

const HERO_MOBILE_BG_VIDEO_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/justice_scale_animation.mp4';
const HERO_MOBILE_BG_POSTER_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/so_0,q_auto:best/justice_scale_animation.jpg';

export function HomePrimarySections({ onOpenReview }: SectionActionProps) {
  const { hero, whySecondOpinion, trustStrip, keyFacts, networkRecoveries } = HOME_CONTENT;
  const [activeWhyIdx, setActiveWhyIdx] = useState(0);
  const [spotlightRoleIdx, setSpotlightRoleIdx] = useState(0);
  const [isRoleHovered, setIsRoleHovered] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileHeroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const isDesktopViewport = window.matchMedia('(min-width: 1024px)').matches;
    const activeVideo = isDesktopViewport ? heroVideoRef.current : mobileHeroVideoRef.current;
    if (!activeVideo) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroVideoRef.current?.pause();
      mobileHeroVideoRef.current?.pause();
      return;
    }

    activeVideo.defaultMuted = true;
    activeVideo.muted = true;
    void activeVideo.play().catch(() => {
      // Autoplay blocked by strict browser policy; poster frame stays visible cleanly.
    });
  }, []);

  useEffect(() => {
    if (isRoleHovered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setSpotlightRoleIdx((prev) => (prev + 1) % hero.roles.length);
    }, 1700);

    return () => window.clearInterval(timer);
  }, [isRoleHovered, hero.roles.length]);

  return (
    <>
      {/* Hero Section */}
      <section
        data-hero="section"
        className="relative bg-[#EEE7D5] lg:bg-[#EAE4D3] pt-[62px] pb-6 sm:pt-20 sm:pb-8 lg:pt-[74px] lg:pb-10 min-h-[88svh] sm:min-h-[90svh] lg:min-h-[100svh] lg:max-h-[760px] border-b border-[#D8CDBA] overflow-hidden flex items-start lg:items-center"
      >
        {/* Background Video Layer */}
        <div
          data-hero="video"
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden will-change-transform"
        >
          <video
            ref={mobileHeroVideoRef}
            data-hero-parallax="video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_MOBILE_BG_POSTER_URL}
            className="lg:hidden absolute inset-x-0 top-1/2 -translate-y-1/2 w-full aspect-[9/16] object-contain sm:inset-0 sm:translate-y-0 sm:h-full sm:aspect-auto sm:object-cover sm:object-[center_38%] md:object-[center_36%] will-change-transform"
          >
            <source src={HERO_MOBILE_BG_VIDEO_URL} type="video/mp4" />
          </video>

          <video
            ref={heroVideoRef}
            data-hero-parallax="video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_BG_POSTER_URL}
            className="hidden lg:block w-full h-full object-cover object-[center_42%] will-change-transform"
          >
            <source src={HERO_BG_VIDEO_URL} type="video/mp4" />
          </video>
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Unboxed Editorial Reading & Interactive Role Column */}
          <div data-hero-stage className="mx-auto lg:mx-0 max-w-[540px] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[590px] xl:max-w-[630px] will-change-transform">
            <div data-hero-layer="eyebrow" className="mb-1.5 lg:mb-3.5 will-change-transform">
              <div data-hero="eyebrow" className="flex items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
                <div data-animate="rule" className="w-7 sm:w-9 lg:w-10 h-[1.5px] bg-[#B08D57] origin-left shrink-0" />
                <span
                  data-hero-ambient="pulse"
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#B08D57] shrink-0"
                />
                <span className="text-[11px] sm:text-[12px] md:text-[12.5px] lg:text-[13px] font-medium text-[#4B463F]">
                  For drivers, passengers &amp; pedestrians
                </span>
                <div data-animate="rule" aria-hidden="true" className="w-7 sm:w-9 lg:w-10 h-[1.5px] bg-[#B08D57] origin-right shrink-0" />
              </div>
            </div>

            <div data-hero-layer="headline" className="will-change-transform">
              <h1
                data-hero="headline"
                className="font-serif text-center lg:text-left text-[1.95rem] sm:text-[2.45rem] md:text-[2.8rem] lg:text-[3.6rem] xl:text-[4.15rem] font-medium leading-[1.02] sm:leading-[1.0] tracking-[-0.025em] text-[#1D1B18]"
              >
                Your case deserves{' '}
                <em className="block italic font-normal text-[#1E3530]">another look.</em>
              </h1>
            </div>

            <div data-hero-layer="lead" className="will-change-transform">
              <p
                data-hero="lead"
                className="mt-2 lg:mt-4 mx-auto lg:mx-0 text-center lg:text-left text-[13.5px] sm:text-[14.5px] md:text-[15.5px] lg:text-[17px] leading-[1.42] sm:leading-[1.44] lg:leading-[1.55] text-[#1D1B18]/85 max-w-[48ch] sm:max-w-[44ch] md:max-w-[46ch] lg:max-w-[48ch]"
              >
                {hero.body}
              </p>
            </div>

            <div data-hero-layer="actions" className="will-change-transform">
              <div data-hero="actions" className="mt-[350px] sm:mt-[500px] md:mt-[555px] pt-2.5 sm:pt-2.5 lg:mt-5 lg:pt-4 border-t border-[#D8CDBA]">
                <div data-hero-layer="prompt" className="mb-2 sm:mb-1.5 lg:mb-3 max-w-[490px] sm:max-w-none lg:max-w-[490px] xl:max-w-[520px] mx-auto lg:mx-0 will-change-transform">
                  <p className="font-serif text-base sm:text-base md:text-[1.05rem] lg:text-[1.35rem] italic text-[#1D1B18]">
                    {hero.prompt}
                  </p>
                </div>

                {/* Balanced 3-Column Interactive Role Tiles */}
                <div
                  className="grid grid-cols-3 gap-2 sm:gap-2.5 lg:gap-3 max-w-[490px] sm:max-w-none lg:max-w-[490px] xl:max-w-[520px] mx-auto lg:mx-0"
                  onMouseLeave={() => setIsRoleHovered(false)}
                >
                  {hero.roles.map((role, index) => {
                    const RoleIcon = ROLE_ICONS[role];
                    const isHighlighted = index === spotlightRoleIdx;
                    return (
                      <div key={role} data-hero-role-card={index} className="will-change-transform">
                        <div data-hero-role-float={index} className="h-full will-change-transform">
                          <button
                            type="button"
                            onMouseEnter={() => {
                              setIsRoleHovered(true);
                              setSpotlightRoleIdx(index);
                            }}
                            onFocus={() => {
                              setIsRoleHovered(true);
                              setSpotlightRoleIdx(index);
                            }}
                            onBlur={() => setIsRoleHovered(false)}
                            onClick={() => onOpenReview(role)}
                            className={`relative overflow-hidden w-full h-full group px-1.5 py-[2px] sm:px-2.5 sm:py-1 md:px-3 md:py-1.5 lg:p-4 border text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col justify-between gap-[2px] sm:gap-1 lg:gap-3 ${
                              isHighlighted
                                ? 'bg-[#F5EFE4] border-[#B08D57] -translate-y-1 shadow-[0_16px_30px_-16px_rgba(30,53,48,0.28)]'
                                : 'bg-[#FBF8F2]/94 border-[#D8CDBA] hover:border-[#1D1B18] hover:bg-[#F5EFE4] hover:-translate-y-1 shadow-[0_10px_24px_-16px_rgba(29,27,24,0.2)]'
                            }`}
                          >
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 top-0 h-[2px] bg-[#B08D57] origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isHighlighted ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                          <div className="flex items-center justify-between w-full">
                            <span
                              className={`inline-flex items-center justify-center w-3 h-3 sm:w-4 sm:h-4 md:w-4.5 md:h-4.5 lg:w-7 lg:h-7 border transition-colors duration-300 ${
                                isHighlighted
                                  ? 'border-[#B08D57] bg-[#1E3530] text-[#F5EFE4]'
                                  : 'border-[#D8CDBA] bg-[#F5EFE4] text-[#1E3530] group-hover:border-[#B08D57]'
                              }`}
                            >
                              <RoleIcon className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-4 lg:h-4" />
                            </span>
                            <ArrowUpRight
                              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3.5 lg:h-3.5 text-[#B08D57] transition-transform duration-300 ${
                                isHighlighted ? 'translate-x-0.5 -translate-y-0.5' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                              }`}
                            />
                          </div>
                          <div className="flex flex-col leading-none lg:block lg:leading-normal">
                            <span className="block text-[7px] sm:text-[8px] md:text-[8.5px] lg:text-[10.5px] leading-none font-medium text-[#B08D57] tabular-nums">
                              0{index + 1}
                            </span>
                            <span className="block font-serif text-[10.5px] sm:text-[12.5px] md:text-[14px] lg:text-[1.2rem] font-medium text-[#1D1B18] leading-none lg:leading-tight">
                              {role}
                            </span>
                          </div>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div data-hero-layer="links" className="mt-3 sm:mt-2.5 lg:mt-4 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11.5px] sm:text-[12px] lg:text-[13.5px] max-w-[490px] sm:max-w-none lg:max-w-none mx-auto lg:mx-0 will-change-transform">
                  <Link
                    to="/already-represented"
                    className="inline-flex items-center gap-1 font-medium text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 hover:text-[#1E3530] transition-colors"
                  >
                    <span>{hero.alreadyHaveAttorney}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B08D57]" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-1 text-[#4B463F] hover:text-[#1D1B18] transition-colors"
                  >
                    <span>How it works</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div data-hero-layer="meta" className="will-change-transform">
              <p
                data-hero="meta"
                className="mt-2 sm:mt-2 lg:mt-3.5 text-[10px] sm:text-[10.5px] lg:text-xs leading-snug sm:leading-relaxed text-[#4B463F] max-w-[490px] sm:max-w-none lg:max-w-[54ch] mx-auto lg:mx-0"
              >
                {hero.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why a Second Opinion Matters — Dual-Layer Visual Spread */}
      <section className="bg-[#ECE4D5] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div data-animate="reveal" className="lg:col-span-5">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {whySecondOpinion.title}
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B463F] max-w-md">
                {whySecondOpinion.body}
              </p>
              <div className="mt-4 sm:mt-5">
                <button
                  type="button"
                  onClick={() => onOpenReview()}
                  className="btn-editorial px-5 py-2.5 sm:px-6 sm:py-3 bg-[#1D1B18] text-[#F5EFE4] text-xs sm:text-sm font-medium cursor-pointer"
                >
                  {whySecondOpinion.button}
                </button>
              </div>

              <div className="mt-5 lg:mt-6 max-w-md lg:max-w-[440px] xl:max-w-[470px] relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-x-2.5 -bottom-2.5 top-2.5 border border-[#B08D57]/35 pointer-events-none"
                />
                <figure className="m-0 relative">
                  <div
                    data-animate="image-clip-ltr"
                    className="relative overflow-hidden bg-[#ECE4D5] border border-[#D8CDBA] shadow-[0_18px_40px_-28px_rgba(29,27,24,0.22)] aspect-[16/10]"
                  >
                    {WHY_SECOND_OPINION_FRAMES.map((frame, idx) => {
                      const isActive = idx === activeWhyIdx;
                      return (
                        <img
                          key={frame.label}
                          src={frame.asset.src}
                          srcSet={frame.asset.srcSet}
                          sizes="(max-width: 640px) 92vw, 470px"
                          alt={frame.asset.alt}
                          width={frame.asset.width}
                          height={frame.asset.height}
                          loading="eager"
                          decoding="async"
                          fetchPriority={idx === 0 ? 'high' : 'low'}
                          referrerPolicy="no-referrer"
                          aria-hidden={!isActive}
                          className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
                            isActive
                              ? 'opacity-100 scale-100 z-10'
                              : 'opacity-0 scale-[1.04] z-0 pointer-events-none'
                          }`}
                        />
                      );
                    })}
                    <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 bg-[#FBF8F2]/95 border border-[#D8CDBA] px-2.5 py-1 text-[10.5px] font-medium text-[#1D1B18] tabular-nums shadow-[0_6px_16px_-10px_rgba(29,27,24,0.28)]">
                      {WHY_SECOND_OPINION_FRAMES[activeWhyIdx].label}
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#B08D57] z-20"
                    />
                  </div>
                </figure>
              </div>
            </div>

            <div
              data-animate="stagger-group"
              className="lg:col-span-6 lg:col-start-7 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
            >
              {whySecondOpinion.items.map((item, idx) => {
                const isActive = idx === activeWhyIdx;
                return (
                  <article
                    key={item.number}
                    data-animate="stagger-item"
                    tabIndex={0}
                    onMouseEnter={() => setActiveWhyIdx(idx)}
                    onFocus={() => setActiveWhyIdx(idx)}
                    onClick={() => setActiveWhyIdx(idx)}
                    className={`editorial-row-interactive py-4 sm:py-5 lg:py-4 px-3 -mx-3 sm:px-4 sm:-mx-4 grid grid-cols-12 gap-3 sm:gap-5 items-baseline cursor-pointer transition-colors duration-300 outline-none ${
                      isActive ? 'bg-[#FBF8F2]/80' : 'hover:bg-[#FBF8F2]/45'
                    }`}
                  >
                    <div
                      className={`col-span-2 font-serif text-2xl sm:text-3xl italic tabular-nums leading-none transition-colors duration-300 ${
                        isActive ? 'text-[#1E3530]' : 'text-[#B08D57]'
                      }`}
                    >
                      {item.number}
                    </div>
                    <div className="col-span-10">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1D1B18] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F] max-w-lg">
                        {item.body}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip — Minimal Editorial Folio Ledger */}
      <section className="bg-[#F5EFE4] border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <ul
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#D8CDBA]"
          >
            {trustStrip.map((item) => (
              <li
                key={item.label}
                data-animate="stagger-item"
                className="py-4 sm:py-5 md:py-6 md:px-7 first:md:pl-0 last:md:pr-0 md:col-span-4 flex items-start gap-3"
              >
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#B08D57] shrink-0 mt-0.5 sm:mt-1" aria-hidden="true" />
                <p className="font-serif text-[17px] sm:text-xl text-[#1D1B18] leading-snug">
                  <strong className="font-semibold">{item.label}:</strong>{' '}
                  <span className="text-[#4B463F] font-normal italic">{item.detail}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <EditorialMarquee
          variant="ivory"
          className="mt-0 border-b-0"
          items={[
            'Free and private',
            'Read by a real person',
            'Connected to your case type',
            'Independent. No obligation.',
            'New Jersey & New York',
          ]}
        />
      </section>

      {/* Key Facts — Compact 2-Col Mobile Grid + Monumental Desktop Spread */}
      <section className="bg-[#F5EFE4] py-10 sm:py-12 lg:py-12 xl:py-14 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Tier 1: Lead Metrics */}
          <div
            data-animate="stagger-group"
            data-mobile-stagger="grid"
            className="grid grid-cols-3 md:grid-cols-12 gap-4 sm:gap-8 pb-6 sm:pb-7 border-b border-[#D8CDBA]"
          >
            <div data-animate="stagger-item" className="md:col-span-5">
              <p
                data-animate="counter"
                data-final-text={keyFacts[0].value}
                className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium text-[#1D1B18] tabular-nums leading-none"
              >
                {keyFacts[0].value}
              </p>
              <p className="mt-2 sm:mt-2.5 text-[11.5px] sm:text-sm text-[#4B463F] max-w-xs leading-snug">
                {keyFacts[0].label}
              </p>
            </div>

            <div
              data-animate="stagger-item"
              className="md:col-span-3 border-l border-[#D8CDBA] pl-3 sm:pl-7"
            >
              <p
                data-animate="stat"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium text-[#1D1B18] tabular-nums leading-none"
              >
                {keyFacts[1].value}
              </p>
              <p className="mt-2 sm:mt-2.5 text-[11.5px] sm:text-sm text-[#4B463F] leading-snug">
                {keyFacts[1].label}
              </p>
            </div>

            <div
              data-animate="stagger-item"
              className="md:col-span-4 border-l border-[#D8CDBA] pl-3 sm:pl-7"
            >
              <p
                data-animate="stat"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium text-[#1D1B18] tabular-nums leading-none"
              >
                {keyFacts[2].value}
              </p>
              <p className="mt-2 sm:mt-2.5 text-[11.5px] sm:text-sm text-[#4B463F] leading-snug">
                {keyFacts[2].label}
              </p>
            </div>
          </div>

          {/* Tier 2: Compact 2-Column Mobile Secondary Metrics */}
          <div
            data-animate="stagger-group"
            data-mobile-stagger="grid"
            className="pt-6 sm:pt-7 grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-5 sm:gap-7 items-baseline"
          >
            {keyFacts.slice(3).map((fact, idx) => (
              <div
                key={fact.value + fact.label}
                data-animate="stagger-item"
                className={
                  idx === 0
                    ? 'lg:col-span-3 lg:col-start-2'
                    : idx === 1
                    ? 'lg:col-span-3'
                    : idx === 2
                    ? 'lg:col-span-3'
                    : 'col-span-2 lg:col-span-11 lg:col-start-2 pt-4 sm:pt-5 border-t border-[#D8CDBA] flex items-baseline gap-3 sm:gap-5'
                }
              >
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18] tabular-nums leading-none">
                  {fact.value}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm leading-snug text-[#4B463F]">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Network Recoveries — Deep Forest Feature Spread */}
      <section className="bg-[#1E3530] text-[#F5EFE4] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center pb-6 sm:pb-7 border-b border-[#F5EFE4]/15">
            <div className="lg:col-span-7">
              <p
                data-animate="counter"
                data-final-text={networkRecoveries.figure}
                className="font-serif text-[3.5rem] sm:text-[5rem] lg:text-[4.75rem] xl:text-[5.5rem] font-medium tracking-tight text-[#F5EFE4] tabular-nums leading-[0.9]"
              >
                {networkRecoveries.figure}
              </p>
              <p className="mt-3 sm:mt-4 font-serif text-xl sm:text-2xl lg:text-[1.65rem] italic leading-snug text-[#ECE4D5] max-w-2xl">
                {networkRecoveries.lead}
              </p>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative lg:max-w-[330px] lg:ml-auto">
                <EditorialSeal
                  variant="forest"
                  size="sm"
                  label="CERTIFIED TRIAL ATTORNEYS · NJ & NY · "
                  className="hidden sm:flex absolute -bottom-6 -left-6 z-20"
                />
                <EditorialImage
                  asset={EDITORIAL_MEDIA.attorneyLibrary}
                  revealDirection="rtl"
                  parallax
                />
              </div>
            </div>
          </div>

          <div className="pt-5 sm:pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div data-animate="reveal" className="lg:col-span-5 space-y-4">
              <div>
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#ECE4D5] max-w-md">
                  {networkRecoveries.body}
                </p>
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onOpenReview()}
                    className="btn-editorial-light px-6 py-2.5 bg-[#F5EFE4] text-[#1D1B18] text-xs sm:text-sm font-medium cursor-pointer"
                  >
                    {networkRecoveries.button}
                  </button>
                </div>
              </div>

              <div
                data-animate="diagonal-in"
                data-diag-dir="ltr"
                className="hidden lg:block max-w-[200px] border border-[#F5EFE4]/20 p-1 bg-[#172A26]"
              >
                <div data-animate="float-plate" data-float-dir="ltr" className="overflow-hidden aspect-[16/9]">
                  <img
                    src={EDITORIAL_MEDIA.nyNjArchitecture.src}
                    srcSet={EDITORIAL_MEDIA.nyNjArchitecture.srcSet}
                    sizes="240px"
                    width={EDITORIAL_MEDIA.nyNjArchitecture.width}
                    height={EDITORIAL_MEDIA.nyNjArchitecture.height}
                    alt={EDITORIAL_MEDIA.nyNjArchitecture.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              </div>
            </div>

            <ul
              data-animate="stagger-group"
              data-mobile-stagger="static"
              className="lg:col-span-7 divide-y divide-[#F5EFE4]/15 border-t border-b border-[#F5EFE4]/15"
            >
              {networkRecoveries.bullets.map((bullet) => (
                <li
                  key={bullet}
                  data-animate="stagger-item"
                  className="py-2.5 sm:py-3 font-serif text-lg sm:text-[1.15rem] text-[#F5EFE4] flex items-baseline gap-3"
                >
                  <span aria-hidden="true" className="text-[#B08D57] text-sm">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <p
            data-animate="reveal"
            className="mt-6 pt-4 border-t border-[#F5EFE4]/15 text-[11px] sm:text-xs leading-relaxed text-[#ECE4D5]/80 max-w-5xl"
          >
            {networkRecoveries.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
