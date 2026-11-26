import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  SHARED_FOOTER,
  SITE_EMAIL,
  SITE_EMAIL_HREF,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from '../../data/siteContent';
import { BrandMark } from '../ui/BrandMark';

interface SiteFooterProps {
  onOpenReview: (initialRole?: string) => void;
  onOpenDisclosure: (docId: 'privacy' | 'terms') => void;
}

export function SiteFooter({ onOpenReview, onOpenDisclosure }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1D1B18] border-t border-[#D8CDBA]/20 text-[#F5EFE4] pb-10 md:pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-18">
        {/* Top Brand + Editorial Thesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-9 sm:pb-12 border-b border-[#F5EFE4]/15">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F5EFE4]"
            >
              <BrandMark variant="dark" size="sm" />
              <span>{SHARED_FOOTER.brand}</span>
            </Link>

            <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.1] text-[#F5EFE4] max-w-xl">
              A quiet second look, for the roads of{' '}
              <em className="italic text-[#B08D57]">New Jersey &amp; New York.</em>
            </h2>

            <p className="max-w-lg text-sm leading-relaxed text-[#ECE4D5]/80">
              {SHARED_FOOTER.summary}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenReview()}
                className="btn-editorial-light inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-[#F5EFE4] text-[#1D1B18] text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
              >
                <span>Get a second opinion</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={SITE_PHONE_HREF}
                className="inline-flex items-center px-4 py-2.5 sm:px-5 sm:py-3 border border-[#F5EFE4]/25 text-xs sm:text-sm font-medium text-[#F5EFE4] hover:border-[#B08D57] hover:text-[#B08D57] transition-colors tabular-nums whitespace-nowrap"
              >
                {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Structured Directory Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 pt-1">
            <div>
              <p className="text-[11px] sm:text-xs font-medium text-[#B08D57] mb-3">Explore</p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#ECE4D5]/85">
                <li>
                  <Link to="/how-it-works" className="hover:text-[#F5EFE4] transition-colors">
                    How it works
                  </Link>
                </li>
                <li>
                  <Link to="/case-types" className="hover:text-[#F5EFE4] transition-colors">
                    Case types
                  </Link>
                </li>
                <li>
                  <Link
                    to="/already-represented"
                    className="hover:text-[#F5EFE4] transition-colors"
                  >
                    Already have an attorney?
                  </Link>
                </li>
                <li>
                  <Link
                    to="/participating-attorneys"
                    className="hover:text-[#F5EFE4] transition-colors"
                  >
                    Participating attorneys
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] sm:text-xs font-medium text-[#B08D57] mb-3">Begin</p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#ECE4D5]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenReview()}
                    className="text-left hover:text-[#F5EFE4] transition-colors cursor-pointer"
                  >
                    Get a second opinion
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenReview('Already represented')}
                    className="text-left hover:text-[#F5EFE4] transition-colors cursor-pointer"
                  >
                    Already represented
                  </button>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#F5EFE4] transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#F5EFE4] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] sm:text-xs font-medium text-[#B08D57] mb-3">Direct contact</p>
              <ul className="space-y-2 text-xs sm:text-sm text-[#ECE4D5]/85">
                <li>
                  <a
                    href={SITE_PHONE_HREF}
                    className="text-[#F5EFE4] hover:text-[#B08D57] transition-colors tabular-nums"
                  >
                    {SITE_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_EMAIL_HREF}
                    className="hover:text-[#B08D57] transition-colors break-all"
                  >
                    {SITE_EMAIL}
                  </a>
                </li>
                <li className="pt-1 text-[11px] leading-relaxed text-[#ECE4D5]/65">
                  Please don’t email medical records. A secure upload option is provided after review.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal Disclosures */}
        <div className="pt-7 pb-6 border-b border-[#F5EFE4]/15">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3.5">
            <p className="text-[11px] sm:text-xs font-medium text-[#B08D57]">Important legal disclosures</p>
            <span className="text-[11px] text-[#ECE4D5]/65">Group advertisement</span>
          </div>

          <div className="space-y-2.5 max-w-5xl text-[11px] sm:text-xs leading-relaxed text-[#ECE4D5]/75">
            {SHARED_FOOTER.disclosures.slice(0, -1).map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] sm:text-xs font-medium text-[#F5EFE4]">
            <button
              type="button"
              onClick={() => onOpenDisclosure('privacy')}
              className="inline-flex items-center gap-1.5 underline decoration-[#F5EFE4]/30 underline-offset-4 hover:decoration-[#B08D57] hover:text-[#B08D57] transition-colors cursor-pointer"
            >
              <span>Full privacy policy</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => onOpenDisclosure('terms')}
              className="inline-flex items-center gap-1.5 underline decoration-[#F5EFE4]/30 underline-offset-4 hover:decoration-[#B08D57] hover:text-[#B08D57] transition-colors cursor-pointer"
            >
              <span>Full terms and disclaimer</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] sm:text-xs text-[#ECE4D5]/70">
          <p>{SHARED_FOOTER.disclosures[SHARED_FOOTER.disclosures.length - 1]}</p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-[#F5EFE4] transition-colors cursor-pointer"
            >
              Privacy policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-[#F5EFE4] transition-colors cursor-pointer"
            >
              Terms
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#F5EFE4] hover:text-[#B08D57] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
