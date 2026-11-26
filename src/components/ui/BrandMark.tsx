interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Architectural arch monogram mark for Evaluate My Injury.
 */
export function BrandMark({
  variant = 'light',
  size = 'sm',
  className = '',
}: BrandMarkProps) {
  const isDark = variant === 'dark';
  const boxClass = size === 'md' ? 'w-9 h-9' : 'w-8 h-8';
  const strokeMain = isDark ? '#F5EFE4' : '#1D1B18';
  const borderClass = isDark ? 'border-[#F5EFE4]/25 bg-[#26231F]' : 'border-[#D8CDBA] bg-[#FBF8F2]';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center border shrink-0 ${boxClass} ${borderClass} ${className}`}
    >
      <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5">
        <path
          d="M8.5 22V12.5C8.5 9.18629 10.9624 6.5 14 6.5C17.0376 6.5 19.5 9.18629 19.5 12.5V22"
          stroke={strokeMain}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <circle cx="14" cy="14.5" r="1.8" fill="#B08D57" />
      </svg>
    </span>
  );
}
