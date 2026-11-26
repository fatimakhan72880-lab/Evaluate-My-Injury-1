import { useRef } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CONTACT_PAGE_CONTENT } from '../data/siteContent';
import { EDITORIAL_MEDIA } from '../data/media';
import { EditorialImage } from '../components/ui/EditorialImage';
import { PageMasthead } from '../components/ui/PageMasthead';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function ContactPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'contact' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Contact" chapter="06" />

      {/* Contact Hero & Ways */}
      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-8 lg:pb-10 xl:pt-10 xl:pb-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
                <h1
                  data-hero="headline"
                  className="font-serif text-[2.75rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-medium leading-[1.03] text-[#1D1B18]"
                >
                  <em className="italic font-normal text-[#1E3530]">Contact</em> us.
                </h1>
                <p
                  data-hero="lead"
                  className="mt-3 sm:mt-4 text-base sm:text-lg leading-relaxed text-[#4B463F] max-w-lg"
                >
                  {CONTACT_PAGE_CONTENT.subheading}
                </p>
              </div>
              <div data-hero="media" className="max-w-lg lg:max-w-[380px]">
                <EditorialImage asset={EDITORIAL_MEDIA.legalDesk} priority clipAnimate={false} />
              </div>
            </div>

            <div data-hero="actions" className="lg:col-span-6 lg:pt-4">
              <dl
                data-animate="stagger-group"
                className="bg-[#FBF8F2] border border-[#D8CDBA] divide-y divide-[#D8CDBA]"
              >
                {CONTACT_PAGE_CONTENT.ways.map((way) => (
                  <div key={way.label} data-animate="stagger-item" className="p-5 sm:p-7">
                    <dt className="text-xs font-semibold text-[#B08D57]">{way.label}:</dt>
                    <dd className="mt-1.5 font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1D1B18] break-words">
                      {way.href ? (
                        <a
                          href={way.href}
                          className="hover:text-[#1E3530] underline decoration-[#D8CDBA] hover:decoration-[#B08D57] underline-offset-4 transition-colors tabular-nums"
                        >
                          {way.value}
                        </a>
                      ) : (
                        <span>{way.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Document Notice */}
      <section className="bg-[#ECE4D5] py-14 sm:py-18 lg:py-12 xl:py-14 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div
            data-animate="reveal"
            className="bg-[#FBF8F2] border border-[#D8CDBA] p-7 sm:p-10 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-8">
              <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium text-[#1D1B18]"
              >
                {CONTACT_PAGE_CONTENT.documentNotice.heading}
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-base leading-relaxed text-[#4B463F] max-w-2xl">
                {CONTACT_PAGE_CONTENT.documentNotice.body}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenReview()}
                className="btn-editorial px-7 py-3.5 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                {CONTACT_PAGE_CONTENT.documentNotice.button}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
