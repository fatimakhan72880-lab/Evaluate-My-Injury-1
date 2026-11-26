import { useState } from 'react';
import { Check } from 'lucide-react';
import { HOME_CONTENT } from '../../data/siteContent';

interface PhoneMockupPreviewProps {
  onSelectOption?: (option: string) => void;
}

export function PhoneMockupPreview({ onSelectOption }: PhoneMockupPreviewProps) {
  const { phoneMockup } = HOME_CONTENT.howItWorksPreview;
  const [selectedOption, setSelectedOption] = useState<string>(phoneMockup.options[0]);

  const handleChoose = (option: string) => {
    setSelectedOption(option);
    onSelectOption?.(option);
  };

  return (
    <div className="max-w-[350px] mx-auto lg:mx-0 bg-[#FBF8F2] border border-[#D8CDBA] p-4 sm:p-5 shadow-[0_18px_45px_-28px_rgba(29,27,24,0.22)]">
      <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#D8CDBA]">
        <span className="font-serif text-sm font-semibold text-[#1D1B18]">
          Evaluate My Injury
        </span>
        <span className="text-[11px] text-[#4B463F] tabular-nums">3 / 6</span>
      </div>

      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1D1B18] leading-snug">
        {phoneMockup.question}
      </h3>
      <p className="mt-1 text-xs sm:text-sm text-[#4B463F]">{phoneMockup.subtext}</p>

      <div className="mt-3.5 space-y-1.5">
        {phoneMockup.options.map((option) => {
          const isSelected = selectedOption === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleChoose(option)}
              aria-pressed={isSelected}
              className={`group w-full px-3 py-2.5 border text-left text-[12.5px] sm:text-[13px] flex items-center justify-between gap-2.5 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer active:scale-[0.99] ${
                isSelected
                  ? 'bg-[#1D1B18] text-[#F5EFE4] border-[#1D1B18] translate-x-0.5 shadow-[0_8px_20px_-14px_rgba(29,27,24,0.45)]'
                  : 'bg-[#F5EFE4]/55 text-[#1D1B18] border-[#D8CDBA] hover:border-[#1D1B18]'
              }`}
            >
              <span>{option}</span>
              <span
                className={`w-4 h-4 flex items-center justify-center transition-all duration-200 ${
                  isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
              >
                <Check className="w-3.5 h-3.5 shrink-0 text-[#B08D57]" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-[#D8CDBA]">
        <button
          type="button"
          onClick={() => onSelectOption?.(selectedOption)}
          className="w-full text-left px-3 py-2 bg-[#ECE4D5] hover:bg-[#E4DAC7] border border-[#D8CDBA] text-[11px] sm:text-xs font-medium text-[#1D1B18] transition-colors cursor-pointer"
        >
          {phoneMockup.badge}
        </button>
      </div>
    </div>
  );
}
