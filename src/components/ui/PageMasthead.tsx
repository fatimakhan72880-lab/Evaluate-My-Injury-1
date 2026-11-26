interface PageMastheadProps {
  sectionLabel: string;
  chapter?: string;
  tone?: 'ivory' | 'forest';
}

export function PageMasthead({
  sectionLabel,
  chapter,
  tone = 'ivory',
}: PageMastheadProps) {
  const isForest = tone === 'forest';

  return (
    <div
      className={`border-b ${
        isForest
          ? 'bg-[#1E3530] border-[#F5EFE4]/15 text-[#ECE4D5]/80'
          : 'bg-[#F5EFE4] border-[#D8CDBA] text-[#4B463F]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3 flex items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs font-medium">
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          <span className={isForest ? 'text-[#F5EFE4]' : 'text-[#1D1B18]'}>
            Evaluate My Injury
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#B08D57]">
            ·
          </span>
          <span className="hidden sm:inline">New Jersey &amp; New York</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 whitespace-nowrap">
          {chapter && (
            <>
              <span className="text-[#B08D57] tabular-nums shrink-0">{chapter}</span>
              <span aria-hidden="true" className="text-[#B08D57] shrink-0">
                ·
              </span>
            </>
          )}
          <span className="truncate">{sectionLabel}</span>
        </div>
      </div>
    </div>
  );
}
