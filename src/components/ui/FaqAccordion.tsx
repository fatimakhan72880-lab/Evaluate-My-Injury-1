import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FaqItem } from '../../data/siteContent';

interface FaqAccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
  headingLevel?: 'h2' | 'h3';
}

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  headingLevel = 'h3',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();
  const HeadingTag = headingLevel;

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div
      data-animate="stagger-group"
      className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]"
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-btn-${idx}`;

        return (
          <div
            key={item.number}
            data-animate="stagger-item"
            className="py-3.5 sm:py-5 transition-colors duration-300"
          >
            <HeadingTag className="m-0 font-sans text-base sm:text-lg font-medium text-[#1D1B18]">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(idx)}
                className="w-full flex items-start justify-between gap-4 sm:gap-6 text-left group cursor-pointer py-0.5"
              >
                <span className="flex items-baseline gap-3 sm:gap-5">
                  <span className="font-serif text-lg sm:text-xl italic text-[#B08D57] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <span className="font-serif text-lg sm:text-xl lg:text-2xl font-medium text-[#1D1B18] group-hover:text-[#1E3530] group-hover:translate-x-1 transition-all duration-300 leading-snug">
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 w-7 h-7 sm:w-8 sm:h-8 border flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'border-[#1D1B18] bg-[#1D1B18] text-[#F5EFE4] rotate-180'
                      : 'border-[#D8CDBA] bg-[#FBF8F2] text-[#1D1B18] group-hover:border-[#1D1B18]'
                  }`}
                >
                  {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
            </HeadingTag>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pl-7 sm:pl-11 pr-2 sm:pr-10 pt-2.5 pb-1 text-[13.5px] sm:text-[15px] leading-relaxed text-[#4B463F] max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
