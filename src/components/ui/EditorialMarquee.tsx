interface EditorialMarqueeProps {
  items: readonly string[];
  variant?: 'ivory' | 'sand' | 'forest';
  className?: string;
}

/**
 * Quiet, museum-grade continuous editorial text ticker built strictly
 * from existing copy. Animated smoothly via GSAP inside useScrollReveal.
 */
export function EditorialMarquee({
  items,
  variant = 'ivory',
  className = '',
}: EditorialMarqueeProps) {
  const surfaceClass =
    variant === 'forest'
      ? 'bg-[#172A26] text-[#ECE4D5] border-[#F5EFE4]/15'
      : variant === 'sand'
      ? 'bg-[#ECE4D5] text-[#1D1B18] border-[#D8CDBA]'
      : 'bg-[#FBF8F2] text-[#1D1B18] border-[#D8CDBA]';

  const separatorColor = variant === 'forest' ? 'text-[#B08D57]' : 'text-[#B08D57]';

  const renderTrack = (copyIndex: number) => (
    <div key={copyIndex} className="flex items-center shrink-0">
      {items.map((phrase, idx) => (
        <span
          key={`${copyIndex}-${idx}`}
          className="inline-flex items-center whitespace-nowrap px-4 sm:px-6"
        >
          <span className="font-serif text-base sm:text-lg italic tracking-[-0.01em]">
            {phrase}
          </span>
          <span aria-hidden="true" className={`ml-8 sm:ml-12 text-xs ${separatorColor}`}>
            ◆
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-t border-b py-2.5 sm:py-3 select-none ${surfaceClass} ${className}`}
    >
      <div
        data-animate="marquee-track"
        className="flex w-max will-change-transform"
      >
        {renderTrack(0)}
        {renderTrack(1)}
      </div>
    </div>
  );
}
