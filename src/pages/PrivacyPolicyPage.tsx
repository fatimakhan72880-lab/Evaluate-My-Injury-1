import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  CONTACT_PAGE_CONTENT,
  SHARED_FOOTER,
  SITE_EMAIL,
  SITE_EMAIL_HREF,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from '../data/siteContent';
import { PageMasthead } from '../components/ui/PageMasthead';
import { ClosingCtaBand } from '../components/ui/ClosingCtaBand';
import {
  readConsentChoice,
  writeConsentChoice,
  type ConsentChoice,
} from '../components/legal/CookieConsentBanner';

interface PageProps {
  onOpenReview: (initialRole?: string) => void;
}

export function PrivacyPolicyPage({ onOpenReview }: PageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  useScrollReveal(pageRef, { routeKey: 'privacy-policy' });
  const [consent, setConsent] = useState<ConsentChoice | null>(() => readConsentChoice());
  const [savedNote, setSavedNote] = useState('');

  const handleSavePreference = (choice: ConsentChoice) => {
    writeConsentChoice(choice);
    setConsent(choice);
    setSavedNote(
      choice === 'all'
        ? 'Preference saved: standard and personalized ads allowed.'
        : 'Preference saved: essential cookies and non-personalized ads only.'
    );
  };

  return (
    <div ref={pageRef}>
      <PageMasthead sectionLabel="Privacy policy" chapter="07" />

      <section className="bg-[#F5EFE4] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:pt-10 lg:pb-14 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl pb-8 border-b border-[#D8CDBA]">
            <div data-animate="rule" className="w-12 h-[1.5px] bg-[#B08D57] mb-4" />
            <h1
              data-hero="headline"
              className="font-serif text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.04] text-[#1D1B18]"
            >
              Privacy <em className="italic font-normal text-[#1E3530]">policy.</em>
            </h1>
            <p
              data-hero="lead"
              className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B463F]"
            >
              How Evaluate My Injury handles inquiry submissions, privacy protections, cookies,
              and third-party advertising disclosures across New Jersey and New York.
            </p>
            <p className="mt-3 text-xs text-[#4B463F]">Effective date: November 2026</p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <article className="lg:col-span-8 space-y-8 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#4B463F]">
              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  1. Information you share with us
                </h2>
                <p>
                  When you complete the voluntary case review questionnaire, you may provide
                  basic details about an auto accident, your general treatment stage, preferred
                  language, state (New Jersey or New York), name, phone number, or email address.
                  We never ask about immigration status, and sharing a current attorney&rsquo;s
                  name is always optional.
                </p>
                <div className="p-4 bg-[#FBF8F2] border border-[#D8CDBA]">
                  <p className="font-medium text-[#1D1B18]">
                    {CONTACT_PAGE_CONTENT.documentNotice.heading}
                  </p>
                  <p className="mt-1 text-sm">{CONTACT_PAGE_CONTENT.documentNotice.body}</p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  2. How your information is used and shared
                </h2>
                <p>
                  Every case review submission is read by a person on our team rather than
                  automatically blasted to third parties. With your explicit permission, your
                  information is shared with an independent participating attorney who handles
                  your type of case in your area.
                </p>
                <p>
                  We never contact your current attorney if you already have representation.{' '}
                  {SHARED_FOOTER.disclosures[0]}
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  3. Cookies, advertising &amp; Google AdSense disclosures
                </h2>
                <p>
                  Evaluate My Injury uses strictly necessary technical security tokens and minimal
                  cookies to protect form submissions and remember your privacy preference.
                </p>
                <p>
                  When third-party advertising such as Google AdSense is enabled on this website:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Third-party vendors, including Google, use cookies to serve ads based on a
                    visitor&rsquo;s prior visits to this website or other websites.
                  </li>
                  <li>
                    Google&rsquo;s use of advertising cookies enables it and its partners to serve
                    ads to visitors based on their visit to this site and/or other sites on the
                    Internet.
                  </li>
                  <li>
                    Visitors may opt out of personalized advertising by visiting{' '}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 hover:text-[#1E3530]"
                    >
                      Google Ads Settings
                    </a>{' '}
                    or{' '}
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 hover:text-[#1E3530]"
                    >
                      aboutads.info
                    </a>
                    , or by selecting non-personalized ads below.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  4. Your privacy choices &amp; cookie preferences
                </h2>
                <p>
                  You may update your advertising cookie preference at any time below. Choosing
                  essential cookies only keeps inquiry security active while requesting
                  non-personalized advertising where supported.
                </p>
                <div className="p-5 bg-[#ECE4D5] border border-[#D8CDBA] space-y-3">
                  <p className="text-xs font-medium text-[#1D1B18]">
                    Current preference:{' '}
                    <span className="italic text-[#1E3530]">
                      {consent === 'essential'
                        ? 'Essential cookies & non-personalized ads only'
                        : consent === 'all'
                        ? 'Standard & personalized ads allowed'
                        : 'Default (not yet customized)'}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleSavePreference('all')}
                      className="px-4 py-2 bg-[#1D1B18] text-[#F5EFE4] text-xs font-medium hover:bg-[#1E3530] transition-colors cursor-pointer"
                    >
                      Allow standard &amp; personalized ads
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSavePreference('essential')}
                      className="px-4 py-2 border border-[#1D1B18] bg-[#FBF8F2] text-[#1D1B18] text-xs font-medium hover:bg-[#1D1B18] hover:text-[#F5EFE4] transition-colors cursor-pointer"
                    >
                      Essential &amp; non-personalized ads only
                    </button>
                  </div>
                  {savedNote && <p className="text-xs text-[#1E3530] font-medium">{savedNote}</p>}
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1D1B18]">
                  5. Contacting us about your privacy
                </h2>
                <p>
                  If you have questions about this privacy policy or wish to update or remove
                  submitted contact details, please call{' '}
                  <a
                    href={SITE_PHONE_HREF}
                    className="text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 tabular-nums"
                  >
                    {SITE_PHONE_DISPLAY}
                  </a>{' '}
                  or email{' '}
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
                      to="/terms"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Terms &amp; legal disclosures
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/how-it-works"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      How the review works
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/faq"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Frequently asked questions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="underline decoration-[#D8CDBA] underline-offset-4 hover:decoration-[#B08D57]"
                    >
                      Contact support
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
