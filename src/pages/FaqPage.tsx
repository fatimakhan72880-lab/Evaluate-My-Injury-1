import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FAQ_PAGE_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import { PageMasthead } from '../components/ui/PageMasthead';
import { AdSlot } from '../components/ads/AdSlot';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function FaqPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'faq' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Questions people ask" chapter="04" />

      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-12 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
              <div>
                <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
                <h1
                  data-hero="headline"
                  className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.04] text-[#1D1B18]"
                >
                  Frequently asked{' '}
                  <em className="italic font-normal text-[#1E3530]">questions.</em>
                </h1>
              </div>
              <div data-hero="media" className="lg:max-w-[330px]">
                <EditorialImage asset={EDITORIAL_MEDIA.legalDesk} priority clipAnimate={false} />
              </div>
              <AdSlot placement="sidebar" className="lg:max-w-[330px]" />
            </div>

            <div data-hero="lead" className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={FAQ_PAGE_CONTENT.items} defaultOpenIndex={0} headingLevel="h2" />
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaBand variant="faq" surface="sand" onOpenReview={onOpenReview} />
    </div>
  );
}
