import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PARTICIPATING_ATTORNEYS_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { EditorialMotif2D } from '../components/ui/EditorialMotif2D';
import { EditorialSeal } from '../components/ui/EditorialSeal';
import { LayeredImagePair } from '../components/ui/LayeredImagePair';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { PageMasthead } from '../components/ui/PageMasthead';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function ParticipatingAttorneysPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'participating-attorneys' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Participating attorneys" chapter="03" tone="forest" />

      {/* Deep Forest Architectural Header */}
      <section className="bg-[#1E3530] text-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-10 xl:pt-10 xl:pb-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-5xl pb-6 border-b border-[#F5EFE4]/15">
            <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
            <h1
              data-hero="headline"
              className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-medium leading-[1.03] text-[#F5EFE4]"
            >
              A network built for <em className="italic font-normal text-[#B08D57]">different cases.</em>
            </h1>
          </div>

          <div className="mt-6 lg:mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p
                data-hero="lead"
                className="text-base sm:text-lg leading-relaxed text-[#ECE4D5] max-w-md"
              >
                {PARTICIPATING_ATTORNEYS_CONTENT.subheading}
              </p>
              <div className="hidden lg:block mt-6 h-32 w-32">
                <EditorialMotif2D variant="forest" className="w-full h-full" />
              </div>
            </div>

            <div data-hero="media" className="lg:col-span-7 relative">
              <div className="lg:max-w-[560px] lg:ml-auto relative">
                <EditorialSeal
                  variant="forest"
                  size="sm"
                  label="NEW JERSEY & NEW YORK · LICENSED COUNSEL · "
                  className="hidden lg:flex absolute -top-5 -right-4 z-20"
                />
                <EditorialImage asset={EDITORIAL_MEDIA.nyNjArchitecture} priority clipAnimate={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Experience — Asymmetric Editorial Directory */}
      <section className="bg-[#F5EFE4] py-14 sm:py-18 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div
            data-animate="stagger-group"
            className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
          >
            {PARTICIPATING_ATTORNEYS_CONTENT.areasOfExperience.map((area, idx) => (
              <article
                key={area.number}
                data-animate="stagger-item"
                className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
              >
                <span
                  className={`font-serif text-3xl italic text-[#B08D57] tabular-nums ${
                    idx % 2 === 1 ? 'lg:col-span-1 lg:col-start-2' : 'lg:col-span-1'
                  }`}
                >
                  {area.number}
                </span>
                <h2 className="lg:col-span-4 font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  {area.title}
                </h2>
                <p className="lg:col-span-5 lg:col-start-8 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F]">
                  {area.body}
                </p>
              </article>
            ))}
          </div>

          <p
            data-animate="reveal"
            className="mt-6 text-xs sm:text-[13px] leading-relaxed text-[#4B463F] max-w-4xl"
          >
            {PARTICIPATING_ATTORNEYS_CONTENT.areasDisclaimer}
          </p>
        </div>
      </section>

      {/* Independent Practices — Alternating Left Image / Right Essay */}
      <section className="bg-[#ECE4D5] py-14 sm:py-18 lg:py-10 xl:py-12 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="lg:max-w-[380px]">
                <LayeredImagePair
                  primary={EDITORIAL_MEDIA.attorneyLibrary}
                  secondary={EDITORIAL_MEDIA.legalDesk}
                  primaryDirection="ltr"
                  secondaryPosition="bottom-right"
                  surface="sand"
                />
              </div>
            </div>

            <div data-animate="reveal" className="lg:col-span-6 lg:col-start-7">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-4" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {PARTICIPATING_ATTORNEYS_CONTENT.independentPractices.heading}
              </h2>

              <div className="mt-4 space-y-3.5 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F] max-w-xl">
                {PARTICIPATING_ATTORNEYS_CONTENT.independentPractices.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <p className="mt-5 pt-4 border-t border-[#D8CDBA] text-xs sm:text-[13px] leading-relaxed text-[#4B463F] max-w-xl">
                {PARTICIPATING_ATTORNEYS_CONTENT.independentPractices.disclosure}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand variant="default" surface="ivory" onOpenReview={onOpenReview} />
    </div>
  );
}
