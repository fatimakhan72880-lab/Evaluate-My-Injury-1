import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CASE_TYPES_PAGE_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { EditorialSeal } from '../components/ui/EditorialSeal';
import { LayeredImagePair } from '../components/ui/LayeredImagePair';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { PageMasthead } from '../components/ui/PageMasthead';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function CaseTypesPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'case-types' });

  const {
    subheading,
    directoryHeading,
    directorySubheading,
    cases,
    directoryFootnote,
    seriousInjuries,
  } = CASE_TYPES_PAGE_CONTENT;

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Case types" chapter="05" />

      {/* Page Hero */}
      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-10 xl:pt-10 xl:pb-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
              <h1
                data-hero="headline"
                className="font-serif text-[2.75rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium leading-[1.03] text-[#1D1B18]"
              >
                Auto accident <em className="italic font-normal text-[#1E3530]">cases.</em>
              </h1>
              <p
                data-hero="lead"
                className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#4B463F] max-w-xl"
              >
                {subheading}
              </p>
            </div>

            <div data-hero="media" className="lg:col-span-6">
              <div className="lg:max-w-[460px] lg:ml-auto">
                <EditorialImage asset={EDITORIAL_MEDIA.highwayDocumentary} priority clipAnimate={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consolidated Types of Cases Participating Attorneys Handle */}
      <section className="bg-[#ECE4D5] py-14 sm:py-18 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div data-animate="reveal" className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div>
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3.5" />
                <h2
                  data-animate="split-words"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-[1.06] text-[#1D1B18]"
                >
                  {directoryHeading}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B463F]">
                  {directorySubheading}
                </p>
              </div>
              <div className="lg:max-w-[290px]">
                <LayeredImagePair
                  primary={EDITORIAL_MEDIA.rideshareCommute}
                  secondary={EDITORIAL_MEDIA.highwayDocumentary}
                  primaryDirection="ltr"
                  secondaryPosition="bottom-right"
                  surface="sand"
                />
              </div>
              <p className="pt-3 border-t border-[#D8CDBA] text-xs text-[#4B463F]">
                {directoryFootnote}
              </p>
            </div>

            <ol
              data-animate="stagger-group"
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
            >
              {cases.map((item) => (
                <li
                  key={item.number}
                  data-animate="stagger-item"
                  className="py-3.5 flex items-baseline gap-3.5"
                >
                  <span className="font-serif text-xl italic text-[#B08D57] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <p className="text-[14px] leading-relaxed text-[#4B463F]">
                    <strong className="font-semibold text-[#1D1B18]">{item.title}</strong>
                    {' — '}
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Serious Injuries / Medical Review Section */}
      <section className="bg-[#F5EFE4] py-14 sm:py-18 lg:py-10 xl:py-12 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div className="lg:max-w-[440px] relative">
                <EditorialSeal
                  variant="light"
                  size="sm"
                  label="MEDICAL RECORDS · CAREFUL REVIEW · "
                  className="hidden lg:flex absolute -top-5 -right-4 z-20"
                />
                <EditorialImage
                  asset={EDITORIAL_MEDIA.medicalIllustration}
                  caption={seriousInjuries.illustrationCaption}
                  parallax
                />
              </div>
            </div>

            <div data-animate="reveal" className="lg:col-span-6">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3.5" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {seriousInjuries.heading}
              </h2>

              <div className="mt-4 space-y-3 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F] max-w-xl">
                {seriousInjuries.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenReview()}
                  className="btn-editorial px-7 py-3 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium cursor-pointer"
                >
                  {seriousInjuries.button}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand variant="default" surface="sand" onOpenReview={onOpenReview} />
    </div>
  );
}
