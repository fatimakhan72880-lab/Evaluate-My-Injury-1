import { useState } from 'react';
import { EditorialImageAsset } from '../../data/media';
import { EditorialImage } from './EditorialImage';

interface LayeredImagePairProps {
  primary: EditorialImageAsset;
  secondary: EditorialImageAsset;
  primaryDirection?: 'up' | 'rtl' | 'ltr';
  primaryAspectClass?: string;
  secondaryPosition?: 'bottom-right' | 'bottom-left';
  caption?: string;
  surface?: 'ivory' | 'sand' | 'forest';
  className?: string;
}

/**
 * Dual-layer editorial image composition combining a primary architectural
 * frame with an offset floating secondary plate moving at differential parallax speed.
 */
export function LayeredImagePair({
  primary,
  secondary,
  primaryDirection = 'rtl',
  primaryAspectClass,
  secondaryPosition = 'bottom-right',
  caption,
  surface = 'ivory',
  className = '',
}: LayeredImagePairProps) {
  const [secondaryFailed, setSecondaryFailed] = useState(false);

  const frameBg =
    surface === 'forest'
      ? 'bg-[#1E3530] border-[#F5EFE4]/25'
      : surface === 'sand'
      ? 'bg-[#ECE4D5] border-[#D8CDBA]'
      : 'bg-[#FBF8F2] border-[#D8CDBA]';

  const placementClass =
    secondaryPosition === 'bottom-left'
      ? '-bottom-5 left-2 sm:-bottom-7 sm:-left-6'
      : '-bottom-5 right-2 sm:-bottom-7 sm:-right-6';

  const floatDirection = secondaryPosition === 'bottom-left' ? 'ltr' : 'rtl';

  return (
    <div className={`relative pb-7 sm:pb-10 ${className}`}>
      {/* Architectural Champagne-Gold Offset Frame Hairline */}
      <div
        aria-hidden="true"
        className={`hidden sm:block absolute top-3 bottom-12 border border-[#B08D57]/35 pointer-events-none ${
          secondaryPosition === 'bottom-left' ? 'left-3 right-0' : 'left-0 right-3'
        }`}
      />

      <div className={secondaryPosition === 'bottom-left' ? 'sm:pl-5' : 'sm:pr-5'}>
        <EditorialImage
          asset={primary}
          aspectOverride={primaryAspectClass}
          revealDirection={primaryDirection}
          parallax
          caption={caption}
        />
      </div>

      {/* Floating Differential-Speed Secondary Plate */}
      <div
        data-animate="float-plate"
        data-float-dir={floatDirection}
        className={`absolute ${placementClass} w-[42%] sm:w-[40%] max-w-[210px] z-10 p-1.5 sm:p-2 border shadow-[0_22px_44px_-20px_rgba(29,27,24,0.38)] will-change-transform ${frameBg}`}
      >
        <div
          data-animate="diagonal-in"
          data-diag-dir={floatDirection}
          className="aspect-[4/3] w-full overflow-hidden bg-[#ECE4D5]"
        >
          {!secondaryFailed ? (
            <img
              src={secondary.src}
              srcSet={secondary.srcSet}
              sizes="(max-width: 640px) 46vw, 240px"
              alt={secondary.alt}
              width={secondary.width}
              height={secondary.height}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setSecondaryFailed(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-3 text-center text-[11px] text-[#4B463F]">
              {secondary.alt}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
