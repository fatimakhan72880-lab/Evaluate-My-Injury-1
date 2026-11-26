import { useId } from 'react';

interface EditorialSealProps {
  variant?: 'light' | 'forest' | 'sand';
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Engraved editorial journal seal with rotating circular typography
 * and architectural compass hairline geometry. Uses only brand palette tokens.
 */
export function EditorialSeal({
  variant = 'light',
  label = 'INDEPENDENT SECOND LOOK · NEW JERSEY & NEW YORK · ',
  size = 'md',
  className = '',
}: EditorialSealProps) {
  const pathId = useId();

  const sizeClass =
    size === 'sm' ? 'w-20 h-20' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24 sm:w-28 sm:h-28';

  const bgRing =
    variant === 'forest'
      ? 'bg-[#1E3530]/92 text-[#F5EFE4] border-[#B08D57]/45'
      : variant === 'sand'
      ? 'bg-[#ECE4D5]/95 text-[#1D1B18] border-[#B08D57]/55'
      : 'bg-[#FBF8F2]/95 text-[#1D1B18] border-[#D8CDBA]';

  const textFill = variant === 'forest' ? '#ECE4D5' : '#1D1B18';
  const strokeGold = '#B08D57';
  const strokeSubtle = variant === 'forest' ? 'rgba(245,239,228,0.22)' : '#D8CDBA';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none rounded-full border shadow-[0_10px_28px_-14px_rgba(29,27,24,0.3)] flex items-center justify-center ${sizeClass} ${bgRing} ${className}`}
    >
      <div data-animate="seal-spin" className="w-full h-full will-change-transform">
        <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
          <defs>
            <path
              id={pathId}
              d="M 70,70 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
            />
          </defs>

          <circle cx="70" cy="70" r="64" fill="none" stroke={strokeSubtle} strokeWidth="0.9" />
          <circle
            cx="70"
            cy="70"
            r="34"
            fill="none"
            stroke={strokeGold}
            strokeWidth="0.9"
            strokeDasharray="2.5 3.5"
          />

          <text
            fill={textFill}
            fontSize="8.2"
            fontWeight="600"
            letterSpacing="2.35"
            className="font-sans uppercase"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {label}
            </textPath>
          </text>

          {/* Center Architectural Arch & Compass Crosshair */}
          <g data-seal-ring="true">
            <line x1="70" y1="50" x2="70" y2="90" stroke={strokeGold} strokeWidth="1" />
            <line x1="50" y1="70" x2="90" y2="70" stroke={strokeGold} strokeWidth="1" />
            <path
              d="M 60 80 V 66 C 60 59.5 64.5 55 70 55 C 75.5 55 80 59.5 80 66 V 80"
              fill="none"
              stroke={textFill}
              strokeWidth="1.25"
            />
            <circle cx="70" cy="70" r="2.6" fill={strokeGold} />
          </g>
        </svg>
      </div>
    </div>
  );
}
