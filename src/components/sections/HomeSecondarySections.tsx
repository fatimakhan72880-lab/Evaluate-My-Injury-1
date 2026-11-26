import { ArrowRight } from 'lucide-react';
import { HOME_CONTENT } from '../../data/siteContent';
import { EDITORIAL_MEDIA } from '../../data/media';
import { EditorialSeal } from '../ui/EditorialSeal';
import { EditorialMarquee } from '../ui/EditorialMarquee';
import { LayeredImagePair } from '../ui/LayeredImagePair';
import { ScrollImageSequence } from '../ui/ScrollImageSequence';

interface SectionActionProps {
  onOpenReview: (initialRole?: string) => void;
}

export function HomeSecondarySections({ onOpenReview }: SectionActionProps) {
  const { whatToExpect, yourHealthComesFirst, whatASecondLookCanUncover } = HOME_CONTENT;

  const leftExpectItems = whatToExpect.items.slice(0, 4);
  const rightExpectItems = whatToExpect.items.slice(4);

  return (
    <>
      {/* What to Expect — Compact Mobile + Dual-Column Desktop Folio */}
      <section className="bg-[#F5EFE4] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div
            data-animate="reveal"
            className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-end mb-6 sm:mb-8 pb-4 border-b border-[#D8CDBA]"
          >
            <div className="lg:col-span-7">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {whatToExpect.heading}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="font-serif text-lg sm:text-xl italic text-[#4B463F]">
                {whatToExpect.subheading}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            <ol
              data-animate="expect-list"
              className="lg:col-span-6 divide-y divide-[#D8CDBA] border-b border-[#D8CDBA]"
            >
              {leftExpectItems.map((item, idx) => (
                <li
                  key={item.number}
                  data-animate="expect-item"
                  data-expect-index={idx}
                  className="py-3.5 sm:py-4 first:pt-0 grid grid-cols-12 gap-3 items-baseline will-change-transform"
                >
                  <span className="col-span-2 font-serif text-2xl sm:text-3xl italic text-[#B08D57] tabular-nums">
                    {item.number}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-serif text-xl sm:text-[1.35rem] font-medium text-[#1D1B18]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F] max-w-md">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="lg:col-span-5 lg:col-start-8 space-y-5">
              <div className="lg:max-w-[330px] lg:ml-auto">
                <LayeredImagePair
                  primary={EDITORIAL_MEDIA.hospitalCorridor}
                  secondary={EDITORIAL_MEDIA.rideshareCommute}
                  primaryDirection="rtl"
                  secondaryPosition="bottom-left"
                  surface="ivory"
                />
              </div>

              <ol
                data-animate="expect-list"
                className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
              >
                {rightExpectItems.map((item, idx) => (
                  <li
                    key={item.number}
                    data-animate="expect-item"
                    data-expect-index={idx + 4}
                    className="py-3 sm:py-3.5 grid grid-cols-12 gap-3 items-baseline will-change-transform"
                  >
                    <span className="col-span-2 font-serif text-2xl sm:text-3xl italic text-[#B08D57] tabular-nums">
                      {item.number}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-serif text-xl sm:text-[1.35rem] font-medium text-[#1D1B18]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p data-animate="reveal" className="mt-5 text-[11.5px] sm:text-xs text-[#4B463F]">
            {whatToExpect.footnote}
          </p>
        </div>
      </section>

      {/* Your Health Comes First — Atmospheric Deep Forest Opener + Hospital Dossier */}
      <section className="relative overflow-hidden bg-[#1E3530] text-[#F5EFE4] border-b border-[#D8CDBA]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            data-animate="bg-pan"
            src={EDITORIAL_MEDIA.highwayDocumentary.src}
            srcSet={EDITORIAL_MEDIA.highwayDocumentary.srcSet}
            sizes="100vw"
            width={EDITORIAL_MEDIA.highwayDocumentary.width}
            height={EDITORIAL_MEDIA.highwayDocumentary.height}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover grayscale opacity-20 will-change-transform"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E3530] via-[#1E3530]/92 to-[#1E3530]/78" />
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-14 lg:py-14 xl:py-16">
          <div className="max-w-3xl" data-animate="reveal">
            <div className="flex items-center gap-2.5 mb-3.5">
              <div data-animate="rule" className="w-8 h-[1.5px] bg-[#B08D57]" />
              <span className="text-[11px] sm:text-xs font-medium text-[#ECE4D5]">
                Health, first
              </span>
            </div>
            <h2
              data-animate="split-words"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.1rem] xl:text-[3.5rem] font-medium leading-[1.06] text-[#F5EFE4]"
            >
              {yourHealthComesFirst.heading}.
            </h2>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl lg:text-[2rem] italic text-[#B08D57] leading-[1.15]">
              {yourHealthComesFirst.subheading}
            </p>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#ECE4D5] max-w-xl">
              Do not delay medical care because you are unsure about a claim. In an emergency, call 911 or seek emergency care.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => onOpenReview()}
                className="btn-editorial-light inline-flex items-center gap-2.5 px-6 py-3 bg-[#FBF8F2] text-[#1D1B18] text-xs sm:text-sm font-medium cursor-pointer"
              >
                <span>Get a second opinion</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <EditorialMarquee
          variant="forest"
          className="relative border-b-0"
          items={[
            'Hospital-affiliated physicians',
            'Procedures in hospital settings',
            'Care, not a case strategy',
            'No referral fees',
          ]}
        />
      </section>

      <section
        data-seq-section="true"
        className="bg-[#ECE4D5] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div data-animate="reveal">
                <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
                <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#1D1B18] max-w-xl">
                  {yourHealthComesFirst.intro}
                </p>
              </div>

              <ol
                data-animate="stagger-group"
                className="mt-4 divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
              >
                {yourHealthComesFirst.items.map((item) => (
                  <li
                    key={item.number}
                    data-animate="stagger-item"
                    className="py-3 grid grid-cols-12 gap-3 items-baseline"
                  >
                    <span className="col-span-2 sm:col-span-1 font-serif text-xl sm:text-2xl italic text-[#B08D57] tabular-nums">
                      {item.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-[#1D1B18]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <p data-animate="reveal" className="mt-4 text-[11px] sm:text-xs leading-relaxed text-[#4B463F] max-w-xl">
                {yourHealthComesFirst.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-24 order-1 lg:order-2 relative">
              <div className="lg:max-w-[440px] lg:ml-auto relative">
                <EditorialSeal
                  variant="sand"
                  size="sm"
                  label="HOSPITAL AFFILIATED · CARE FIRST · "
                  className="hidden lg:flex absolute -top-6 -right-4 z-30"
                />
                <ScrollImageSequence
                  frames={[
                    {
                      asset: EDITORIAL_MEDIA.medicalIllustration,
                      label: 'Imaging & diagnostics',
                    },
                    {
                      asset: EDITORIAL_MEDIA.hospitalCorridor,
                      label: 'Hospital setting',
                    },
                    {
                      asset: EDITORIAL_MEDIA.attorneyLibrary,
                      label: 'Medical case review',
                    },
                  ]}
                  caption={yourHealthComesFirst.illustrationCaption}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What a Second Look Can Uncover — Compact Editorial Dossier Spread */}
      <section className="bg-[#F5EFE4] py-11 sm:py-14 lg:py-10 xl:py-12 border-b border-[#D8CDBA] overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-6 sm:mb-8">
            <div data-animate="reveal" className="lg:col-span-6">
              <div data-animate="rule" className="w-10 h-[1.5px] bg-[#B08D57] mb-3" />
              <h2
                data-animate="split-words"
                className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-[2.85rem] font-medium leading-[1.06] text-[#1D1B18]"
              >
                {whatASecondLookCanUncover.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4B463F] max-w-lg">
                {whatASecondLookCanUncover.subheading}
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="lg:max-w-[300px] lg:ml-auto">
                <LayeredImagePair
                  primary={EDITORIAL_MEDIA.consultation}
                  secondary={EDITORIAL_MEDIA.passengerPortrait}
                  primaryDirection="rtl"
                  secondaryPosition="bottom-left"
                  surface="ivory"
                />
              </div>
            </div>
          </div>

          <div
            data-animate="stagger-group"
            data-mobile-stagger="static"
            className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
          >
            {whatASecondLookCanUncover.items.map((item) => (
              <article
                key={item.number}
                data-animate="stagger-item"
                className="editorial-row-interactive py-3.5 sm:py-4 grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-8 items-baseline"
              >
                <div className="lg:col-span-4 flex items-baseline gap-3">
                  <span className="font-serif text-2xl sm:text-2xl italic text-[#B08D57] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-xl sm:text-[1.35rem] font-medium text-[#1D1B18]">
                    {item.title}
                  </h3>
                </div>

                <div className="lg:col-span-4 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#4B463F]">
                  <p className="text-[11px] font-semibold text-[#4B463F] mb-0.5">Before:</p>
                  <p>{item.before}</p>
                </div>

                <div className="lg:col-span-4 text-[13.5px] sm:text-[14.5px] leading-relaxed">
                  <p className="text-[11px] font-semibold text-[#1E3530] mb-0.5">
                    A second look may ask:
                  </p>
                  <p className="font-serif text-lg sm:text-[1.15rem] text-[#1D1B18] leading-snug">
                    {item.secondLook}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p data-animate="reveal" data-mobile-static="true" className="mt-4 text-[11px] sm:text-xs text-[#4B463F]">
            {whatASecondLookCanUncover.footnote}
          </p>
        </div>
      </section>
    </>
  );
}
