import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HOW_IT_WORKS_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { PageMasthead } from '../components/ui/PageMasthead';
import { PhoneMockupPreview } from '../components/sections/PhoneMockupPreview';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function HowItWorksPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'how-it-works' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="The process" chapter="01" />

      {/* Page Hero */}
      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-10 xl:pt-10 xl:pb-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-5" />
              <h1
                data-hero="headline"
                className="font-serif text-[3rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium leading-[1.03] text-[#1D1B18]"
              >
                How it <em className="italic font-normal text-[#1E3530]">works.</em>
              </h1>
              <p
                data-hero="lead"
                className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#4B463F] max-w-xl"
              >
                {HOW_IT_WORKS_CONTENT.subheading}
              </p>
              <div data-hero="actions" className="mt-6">
                <button
                  type="button"
                  onClick={() => onOpenReview()}
                  className="btn-editorial px-7 py-3.5 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium cursor-pointer"
                >
                  Get a second opinion
                </button>
              </div>
            </div>

            <div data-hero="media" className="lg:col-span-5">
              <div data-animate="float">
                <PhoneMockupPreview
                  onSelectOption={(option) => onOpenReview(`Fault: ${option}`)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-[#ECE4D5] py-14 sm:py-18 lg:py-12 xl:py-14 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="lg:max-w-[420px]">
                <EditorialImage asset={EDITORIAL_MEDIA.consultation} parallax />
              </div>
            </div>

            <ol
              data-animate="stagger-group"
              className="lg:col-span-6 lg:col-start-7 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
            >
              {HOW_IT_WORKS_CONTENT.steps.map((step) => (
                <li
                  key={step.number}
                  data-animate="stagger-item"
                  className="py-5 sm:py-6 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 font-serif text-3xl sm:text-3xl italic text-[#B08D57] tabular-nums">
                    {step.number}
                  </span>
                  <div className="col-span-10">
                    <h2 className="font-serif text-2xl sm:text-[1.6rem] font-medium text-[#1D1B18]">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B463F] max-w-xl">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <ClosingCtaBand variant="default" surface="ivory" onOpenReview={onOpenReview} />
    </div>
  );
}
