import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SHARED_FOOTER, SITE_EMAIL, SITE_EMAIL_HREF, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from '../data/siteContent';
import { PageMasthead } from '../components/ui/PageMasthead';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function TermsPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'terms' });

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Terms & disclosures" chapter="08" />

      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-10 lg:pb-14 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl pb-8 border-b border-[#D8CDBA]">
            <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
            <h1
              data-hero="headline"
              className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.04] text-[#1D1B18]"
            >
              Terms &amp; <em className="italic font-normal text-[#1E3530]">disclosures.</em>
            </h1>
            <p
              data-hero="lead"
              className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B463F]"
            >
              Important attorney advertising notices, group advertisement disclosures, and terms
              governing use of Evaluate My Injury.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <article className="lg:col-span-8 space-y-8 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B463F]">
              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  1. Attorney advertising &amp; no attorney-client relationship
                </h2>
                <p>{SHARED_FOOTER.disclosures[0]}</p>
                <p>{SHARED_FOOTER.disclosures[4]}</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  2. Independent participating attorneys
                </h2>
                <p>{SHARED_FOOTER.disclosures[1]}</p>
                <p>{SHARED_FOOTER.disclosures[2]}</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  3. State-specific notices
                </h2>
                <p>{SHARED_FOOTER.disclosures[3]}</p>
                <p>
                  Participating attorneys maintain independent practices licensed in New Jersey
                  and/or New York. Connections are based solely on objective criteria you provide,
                  such as case type, location, and preferred language.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  4. Medical information &amp; independent physicians
                </h2>
                <p>
                  Evaluate My Injury does not provide medical advice. Physicians mentioned or
                  affiliated with hospital teams are independent, licensed providers and are not
                  employed by Evaluate My Injury. In a medical emergency, call 911 immediately.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  5. Questions or corrections
                </h2>
                <p>
                  For questions about these terms or legal disclosures, contact us at{' '}
                  <a
                    href={SITE_PHONE_HREF}
                    className="text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 tabular-nums"
                  >
                    {SITE_PHONE_DISPLAY}
                  </a>{' '}
                  or{' '}
                  <a
                    href={SITE_EMAIL_HREF}
                    className="text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4"
                  >
                    {SITE_EMAIL}
                  </a>
                  .
                </p>
              </section>
            </article>

            <aside className="lg:col-span-4 space-y-5">
              <div className="p-6 bg-[#ECE4D5] border border-[#D8CDBA] space-y-3">
                <p className="text-xs font-semibold text-[#B08D57]">Related pages</p>
                <ul className="space-y-2.5 text-sm text-[#1D1B18]">
                  <li>
                    <Link
                      to="/privacy-policy"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Privacy policy &amp; cookies
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/participating-attorneys"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Participating attorneys
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/case-types"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Auto accident case types
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/already-represented"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Already represented guide
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ClosingCtaBand variant="default" surface="sand" onOpenReview={onOpenReview} />
    </div>
  );
}
