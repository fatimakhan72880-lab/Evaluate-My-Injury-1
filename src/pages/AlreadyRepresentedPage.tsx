import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ALREADY_REPRESENTED_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { EditorialSeal } from '../components/ui/EditorialSeal';
import { LayeredImagePair } from '../components/ui/LayeredImagePair';
import { PageMasthead } from '../components/ui/PageMasthead';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function AlreadyRepresentedPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'already-represented' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="For represented visitors" chapter="02" tone="forest" />

      {/* Hero Band — Deep Forest Broadsheet Opener */}
      <section className="bg-[#1E3530] text-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-10 xl:pt-10 xl:pb-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-5xl pb-6 lg:pb-6 border-b border-[#F5EFE4]/15">
            <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
            <h1
              data-hero="headline"
              className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-medium leading-[1.03] text-[#F5EFE4]"
            >
              Having an attorney doesn’t mean you can’t{' '}
              <em className="italic font-normal text-[#B08D57]">have questions.</em>
            </h1>
          </div>

          <div className="mt-6 lg:mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p
                data-hero="lead"
                className="text-base sm:text-lg leading-relaxed text-[#ECE4D5] max-w-md"
              >
                {ALREADY_REPRESENTED_CONTENT.subheading}
              </p>
              <div data-hero="actions">
                <button
                  type="button"
                  onClick={() => onOpenReview('Already represented')}
                  className="btn-editorial-light px-7 py-3 bg-[#F5EFE4] text-[#1D1B18] text-sm font-medium cursor-pointer"
                >
                  {ALREADY_REPRESENTED_CONTENT.button}
                </button>
              </div>
            </div>
            <div data-hero="media" className="lg:col-span-6 lg:col-start-7 relative">
              <div className="lg:max-w-[440px] lg:ml-auto relative">
                <EditorialSeal
                  variant="forest"
                  size="sm"
                  label="INDEPENDENT PERSPECTIVE · CONFIDENTIAL · "
                  className="hidden lg:flex absolute -bottom-6 -left-6 z-20"
                />
                <EditorialImage asset={EDITORIAL_MEDIA.passengerPortrait} priority clipAnimate={false} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* You Might Be Wondering */}
      <section className="bg-[#ECE4D5] py-14 sm:py-18 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div data-animate="reveal" className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <div>
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3.5" />
                <h2
                  data-animate="split-words"
                  className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.06] text-[#1D1B18]"
                >
                  {ALREADY_REPRESENTED_CONTENT.wonderingHeading}
                </h2>
                <p className="mt-3 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F] max-w-md">
                  {ALREADY_REPRESENTED_CONTENT.wonderingSubheading}
                </p>
              </div>
              <div className="lg:max-w-[330px]">
                <LayeredImagePair
                  primary={EDITORIAL_MEDIA.attorneyLibrary}
                  secondary={EDITORIAL_MEDIA.consultation}
                  primaryDirection="ltr"
                  secondaryPosition="bottom-right"
                  surface="sand"
                />
              </div>
            </div>

            <ul
              data-animate="stagger-group"
              className="lg:col-span-6 lg:col-start-7 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
            >
              {ALREADY_REPRESENTED_CONTENT.wonderingBullets.map((item) => (
                <li key={item} data-animate="stagger-item">
                  <button
                    type="button"
                    onClick={() => onOpenReview(`Already represented:${item}`)}
                    className="group w-full py-4 font-serif text-xl sm:text-[1.45rem] italic text-[#1D1B18] flex items-center justify-between gap-4 text-left hover:text-[#1E3530] transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span aria-hidden="true" className="text-base not-italic text-[#B08D57]">
                        —
                      </span>
                      <span>{item}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#B08D57] opacity-60 group-hover:opacity-100 shrink-0 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What It Is / What It Isn't / What Stays Yours — Asymmetric Editorial Cascade */}
      <section className="bg-[#F5EFE4] py-14 sm:py-18 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div
            data-animate="stagger-group"
            className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
          >
            {ALREADY_REPRESENTED_CONTENT.pillars.map((pillar, idx) => (
              <article
                key={pillar.number}
                data-animate="stagger-item"
                className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
              >
                <span
                  className={`font-serif text-3xl italic text-[#B08D57] tabular-nums ${
                    idx === 1
                      ? 'lg:col-span-1 lg:col-start-2'
                      : idx === 2
                      ? 'lg:col-span-1 lg:col-start-3'
                      : 'lg:col-span-1'
                  }`}
                >
                  {pillar.number}
                </span>
                <h2 className="lg:col-span-4 font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  {pillar.title}
                </h2>
                <p className="lg:col-span-5 lg:col-start-8 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F]">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>

          <div data-animate="reveal" className="mt-7">
            <button
              type="button"
              onClick={() => onOpenReview('Already represented')}
              className="btn-editorial px-7 py-3 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium cursor-pointer"
            >
              {ALREADY_REPRESENTED_CONTENT.button}
            </button>
          </div>
        </div>
      </section>
      <ClosingCtaBand variant="default" surface="sand" onOpenReview={onOpenReview} />
    </div>
  );
}
