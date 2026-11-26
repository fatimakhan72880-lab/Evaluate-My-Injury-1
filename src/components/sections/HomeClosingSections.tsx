import { useState } from 'react';
import { HOME_CONTENT } from '../../data/siteContent';
import { EDITORIAL_MEDIA } from '../../data/media';
import { EditorialImage } from '../ui/EditorialImage';
import { EditorialSeal } from '../ui/EditorialSeal';
import { ClosingCtaBand } from '../ui/ClosingCtaBand';
import { AdSlot } from '../ads/AdSlot';

interface SectionActionProps {
  onOpenReview: (initialRole?: string) => void;
}

const COMPARISON_FRAMES = [
  { asset: EDITORIAL_MEDIA.legalDesk, label: '01 · Quiet, unhurried pace' },
  { asset: EDITORIAL_MEDIA.consultation, label: '02 · No obligation' },
  { asset: EDITORIAL_MEDIA.passengerPortrait, label: '03 · Private second look' },
  { asset: EDITORIAL_MEDIA.attorneyLibrary, label: '04 · Direct attorney identity' },
  { asset: EDITORIAL_MEDIA.nyNjArchitecture, label: '05 · Straight information' },
] as const;

export function HomeClosingSections({ onOpenReview }: SectionActionProps) {
  const { comparison, notableResults, serviceAreas } = HOME_CONTENT;
  const [activeComparisonIdx, setActiveComparisonIdx] = useState(0);

  return (
    <>
      {/* Comparison — Narrow Left Margin Lead + Hover-Synced Photo + Wide Right Broadsheet Ledger */}
      <section className="bg-[#ECE4D5] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div data-animate="reveal" className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div>
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
                <h2
                  data-animate="split-words"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-[1.06] text-[#1D1B18]"
                >
                  {comparison.heading}
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-[#4B463F]">{comparison.subheading}</p>
                <p className="mt-3 pt-3 border-t border-[#D8CDBA] text-xs sm:text-sm font-medium text-[#1D1B18]">
                  {comparison.columnLabel}
                </p>
              </div>
              <div className="relative lg:max-w-[300px]">
                <figure className="m-0">
                  <div
                    data-animate="image-clip"
                    className="relative overflow-hidden bg-[#ECE4D5] border border-[#D8CDBA] shadow-[0_18px_40px_-28px_rgba(29,27,24,0.22)] aspect-[16/10] sm:aspect-[4/3]"
                  >
                    {COMPARISON_FRAMES.map((frame, idx) => {
                      const isActive = idx === activeComparisonIdx;
                      return (
                        <img
                          key={frame.label}
                          src={frame.asset.src}
                          srcSet={frame.asset.srcSet}
                          sizes="(max-width: 640px) 92vw, 320px"
                          alt={frame.asset.alt}
                          width={frame.asset.width}
                          height={frame.asset.height}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          decoding="async"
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
                      {COMPARISON_FRAMES[activeComparisonIdx].label}
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#B08D57] z-20"
                    />
                  </div>
                </figure>
                <EditorialSeal
                  variant="sand"
                  size="sm"
                  label="NO OBLIGATION · STRAIGHT ANSWERS · "
                  className="hidden lg:flex absolute -bottom-5 -right-4 z-30"
                />
              </div>
            </div>

            <div
              data-animate="stagger-group"
              className="lg:col-span-8 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
            >
              {comparison.rows.map((row, idx) => {
                const isActive = idx === activeComparisonIdx;
                return (
                  <div
                    key={row.typical}
                    data-animate="stagger-item"
                    tabIndex={0}
                    onMouseEnter={() => setActiveComparisonIdx(idx)}
                    onFocus={() => setActiveComparisonIdx(idx)}
                    onClick={() => setActiveComparisonIdx(idx)}
                    className={`editorial-row-interactive py-3.5 sm:py-4 px-3 -mx-3 sm:px-4 sm:-mx-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline cursor-pointer transition-colors duration-300 outline-none ${
                      isActive ? 'bg-[#F5EFE4]/75' : 'hover:bg-[#F5EFE4]/45'
                    }`}
                  >
                    <div className="md:col-span-5 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F]">
                      {row.typical}
                    </div>
                    <div
                      aria-hidden="true"
                      className={`hidden md:flex md:col-span-1 justify-center transition-transform duration-300 ${
                        isActive ? 'text-[#1E3530] translate-x-1' : 'text-[#B08D57]'
                      }`}
                    >
                      →
                    </div>
                    <div className="md:col-span-6 font-serif text-lg sm:text-xl font-medium text-[#1D1B18] leading-snug">
                      {row.evaluate}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Configurable In-Content Ad Placement (renders null until publisher credentials are set) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <AdSlot placement="inContent" />
      </div>

      {/* Notable Results — Compact Mobile + Stepped Desktop Cascade */}
      <section className="bg-[#F5EFE4] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-6 sm:mb-8">
            <div data-animate="reveal" className="lg:col-span-7">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {notableResults.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4B463F]">{notableResults.subheading}</p>
            </div>
            <div className="hidden lg:block lg:col-span-3 lg:col-start-10">
              <div
                data-animate="diagonal-in"
                data-diag-dir="rtl"
                className="border border-[#D8CDBA] p-1.5 bg-[#FBF8F2] shadow-[0_18px_36px_-26px_rgba(29,27,24,0.28)]"
              >
                <div data-animate="float-plate" data-float-dir="rtl" className="aspect-[16/9] overflow-hidden">
                  <img
                    src={EDITORIAL_MEDIA.heroLegal.src}
                    srcSet={EDITORIAL_MEDIA.heroLegal.srcSet}
                    sizes="300px"
                    width={EDITORIAL_MEDIA.heroLegal.width}
                    height={EDITORIAL_MEDIA.heroLegal.height}
                    alt={EDITORIAL_MEDIA.heroLegal.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]">
            {notableResults.items.map((item, idx) => (
              <article
                key={item.amount}
                data-animate="stepped-slide"
                className="editorial-row-interactive py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-6 items-baseline"
              >
                <div
                  className={
                    idx === 0
                      ? 'lg:col-span-6'
                      : idx === 1
                      ? 'lg:col-span-5 lg:col-start-2'
                      : 'lg:col-span-5 lg:col-start-3'
                  }
                >
                  <p
                    data-animate="counter"
                    data-final-text={item.amount}
                    className={`font-serif font-medium text-[#1D1B18] tabular-nums leading-none ${
                      idx === 0
                        ? 'text-4xl sm:text-5xl lg:text-[3.5rem]'
                        : 'text-3xl sm:text-4xl lg:text-[3rem]'
                    }`}
                  >
                    {item.amount}
                  </p>
                </div>

                <p className="lg:col-span-5 lg:col-start-8 text-[13.5px] sm:text-[15px] leading-relaxed text-[#4B463F]">
                  <span aria-hidden="true" className="text-[#B08D57] mr-2">
                    —
                  </span>
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p data-animate="reveal" className="mt-5 text-[11px] sm:text-xs leading-relaxed text-[#4B463F] max-w-4xl">
            {notableResults.disclaimer}
          </p>
        </div>
      </section>

      {/* Service Areas — Full-Span Right-to-Left Picture Sweep + Regional Directory */}
      <section
        data-animate="rtl-sweep-section"
        className="bg-[#ECE4D5] border-b border-[#D8CDBA] py-11 sm:py-14 lg:py-10 xl:py-12 overflow-x-clip"
      >
        <div>
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
            {/* Editorial Header Row */}
            <div
              data-animate="reveal"
              className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-end pb-4 sm:pb-5"
            >
              <div className="lg:col-span-7">
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
                <h2
                  data-animate="split-words"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.06] text-[#1D1B18]"
                >
                  {serviceAreas.heading}
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className="text-sm sm:text-base leading-relaxed text-[#4B463F]">
                  {serviceAreas.subheading}
                </p>
              </div>
            </div>

            {/* Clean Geographic Axis with Counter-Moving Scroll Labels */}
            <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-[#4B463F] pb-2 overflow-hidden">
              <span data-animate="geo-counter-left" className="inline-block will-change-transform">
                New Jersey
              </span>
              <span className="hidden sm:inline-block text-[#B08D57]" aria-hidden="true">
                ◆
              </span>
              <span data-animate="geo-counter-right" className="inline-block will-change-transform">
                New York
              </span>
            </div>

            {/* Full-Width Right-to-Left Scroll Picture Traverse */}
            <div
              data-animate="rtl-sweep-track"
              className="relative w-full overflow-hidden py-3 sm:py-4 border-t border-b border-[#D8CDBA]"
            >
              <div
                data-animate="rtl-sweep-mover"
                className="w-[74%] sm:w-[50%] lg:w-[32%] will-change-transform"
              >
                <EditorialImage asset={EDITORIAL_MEDIA.nyNjArchitecture} clipAnimate={false} />
              </div>
              <div
                data-animate="rtl-sweep-line"
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B08D57] origin-right scale-x-0 pointer-events-none"
              />
            </div>

            {/* Regional Directory Below Sweep */}
            <dl
              data-animate="stagger-group"
              className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 md:divide-x divide-[#D8CDBA]"
            >
              {serviceAreas.regions.map((region, idx) => (
                <div
                  key={region.state}
                  data-animate="stagger-item"
                  className={idx === 0 ? 'md:pr-10' : 'md:pl-10'}
                >
                  <dt className="font-serif text-xl sm:text-2xl font-medium text-[#1D1B18]">
                    {region.state}
                  </dt>
                  <dd className="mt-1 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F]">
                    {region.counties}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      {/* Closing CTA */}
      <ClosingCtaBand variant="default" surface="ivory" onOpenReview={onOpenReview} />
    </>
  );
}
