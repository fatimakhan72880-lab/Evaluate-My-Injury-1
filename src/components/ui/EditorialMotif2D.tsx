interface EditorialMotif2DProps {
  variant?: 'ivory' | 'forest';
  className?: string;
}

/**
 * Pure 2D SVG architectural equilibrium motif animated with GSAP transforms.
 */
export function EditorialMotif2D({
  variant = 'ivory',
  className = '',
}: EditorialMotif2DProps) {
  const strokePrimary = variant === 'forest' ? '#F5EFE4' : '#1D1B18';
  const strokeGold = '#B08D57';
  const strokeMuted = variant === 'forest' ? 'rgba(245,239,228,0.22)' : '#D8CDBA';

  return (
    <div
      aria-hidden="true"
      data-animate="float"
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <circle cx="110" cy="110" r="88" stroke={strokeMuted} strokeWidth="1" />
        <circle
          cx="110"
          cy="110"
          r="64"
          stroke={strokeGold}
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <line x1="30" y1="126" x2="190" y2="94" stroke={strokePrimary} strokeWidth="1.25" />
        <line x1="110" y1="22" x2="110" y2="198" stroke={strokeMuted} strokeWidth="1" />
        <circle cx="52" cy="121.5" r="5" fill={strokeGold} />
        <circle cx="168" cy="98.5" r="5" stroke={strokePrimary} strokeWidth="1.25" />
        <rect x="86" y="182" width="48" height="4" fill={strokePrimary} />
      </svg>
    </div>
  );
}
