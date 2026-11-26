import { useEffect, useRef } from 'react';
import { CLOSING_CTA_DEFAULT, CLOSING_CTA_FAQ, SITE_PHONE_HREF } from '../../data/siteContent';

interface ClosingCtaBandProps {
  variant?: 'default' | 'faq';
  surface?: 'ivory' | 'sand';
  onOpenReview: (initialRole?: string) => void;
}

const CLOSING_CTA_VIDEO_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/Upgrading_justice_scale_3D_anima__aa075b4d.mp4';
const CLOSING_CTA_POSTER_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/so_0,q_auto:best/Upgrading_justice_scale_3D_anima__aa075b4d.jpg';

const CLOSING_CTA_MOBILE_VIDEO_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/Justice_Scale_mobile_animation.mp4';
const CLOSING_CTA_MOBILE_POSTER_URL =
  'https://res.cloudinary.com/adxfiach/video/upload/so_0,q_auto:best/Justice_Scale_mobile_animation.jpg';

export function ClosingCtaBand({
  variant = 'default',
  onOpenReview,
}: ClosingCtaBandProps) {
  const copy = variant === 'faq' ? CLOSING_CTA_FAQ : CLOSING_CTA_DEFAULT;
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const getActiveVideo = () =>
      window.matchMedia('(min-width: 1024px)').matches
        ? desktopVideoRef.current
        : mobileVideoRef.current;

    const activeVideo = getActiveVideo();
    if (!activeVideo) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      desktopVideoRef.current?.pause();
      mobileVideoRef.current?.pause();
      return;
    }

    const playVideo = () => {
      const target = getActiveVideo();
      if (!target) return;
      target.defaultMuted = true;
      target.muted = true;
      void target.play().catch(() => {
        // Autoplay blocked by browser policy; poster frame stays visible cleanly.
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      playVideo();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          playVideo();
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(activeVideo);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative bg-[#E6E1D2] lg:bg-[#E9E4D3] border-t border-[#D8CDBA] pt-7 pb-[290px] sm:pt-10 sm:pb-[480px] md:pt-12 md:pb-[560px] lg:py-24 min-h-[650px] sm:min-h-[860px] md:min-h-[980px] lg:min-h-[calc(100svh-58px)] overflow-hidden flex items-start lg:items-center">
      {/* Justice Scale Background Video Layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <video
          ref={mobileVideoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={CLOSING_CTA_MOBILE_POSTER_URL}
          className="lg:hidden absolute inset-x-0 bottom-0 w-full aspect-[9/16] sm:inset-0 sm:h-full sm:aspect-auto object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_100%)] sm:[mask-image:linear-gradient(to_bottom,transparent_0%,black_28%,black_100%)]"
        >
          <source src={CLOSING_CTA_MOBILE_VIDEO_URL} type="video/mp4" />
        </video>

        <video
          ref={desktopVideoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={CLOSING_CTA_POSTER_URL}
          className="hidden lg:block w-full h-full object-contain object-right-bottom lg:[mask-image:linear-gradient(to_right,transparent_0%,black_14%,black_100%)]"
        >
          <source src={CLOSING_CTA_VIDEO_URL} type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div data-animate="closing-left" className="max-w-[340px] sm:max-w-[500px] md:max-w-[560px] lg:max-w-[530px] xl:max-w-[580px]">
          <div data-closing-item className="w-9 sm:w-11 lg:w-12 h-[1.5px] bg-[#B08D57] mb-2.5 sm:mb-4 lg:mb-5 will-change-transform" />
          <h2
            data-closing-item
            className="font-serif text-[1.55rem] sm:text-[2.1rem] md:text-[2.35rem] lg:text-[3.1rem] xl:text-[3.65rem] font-medium leading-[1.08] sm:leading-[1.06] text-[#1D1B18] will-change-transform"
          >
            {copy.headline}
          </h2>

          <div data-closing-item className="mt-3.5 sm:mt-5 lg:mt-7 flex flex-row flex-wrap gap-2 sm:gap-3 lg:gap-3.5 items-center will-change-transform">
            <button
              type="button"
              onClick={() => onOpenReview()}
              className="btn-editorial px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-4 bg-[#1D1B18] text-[#F5EFE4] text-[11.5px] sm:text-[13px] lg:text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              {copy.primaryButton}
            </button>
            <a
              href={SITE_PHONE_HREF}
              className="btn-editorial-outline px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8 lg:py-4 border border-[#1D1B18] bg-[#FBF8F2]/95 text-[#1D1B18] text-[11.5px] sm:text-[13px] lg:text-sm font-medium text-center whitespace-nowrap tabular-nums"
            >
              {copy.phoneButton}
            </a>
          </div>

          <p
            data-closing-item
            className="mt-3.5 pt-2.5 sm:mt-5 sm:pt-4 lg:mt-7 lg:pt-5 border-t border-[#D8CDBA] text-[10px] sm:text-[11.5px] lg:text-xs leading-snug sm:leading-relaxed text-[#4B463F] max-w-lg will-change-transform"
          >
            {copy.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
