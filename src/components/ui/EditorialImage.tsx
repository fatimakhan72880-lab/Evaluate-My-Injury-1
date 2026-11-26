import { useState } from 'react';
import { EditorialImageAsset } from '../../data/media';

interface EditorialImageProps {
  asset: EditorialImageAsset;
  priority?: boolean;
  caption?: string;
  className?: string;
  imgClassName?: string;
  aspectOverride?: string;
  clipAnimate?: boolean;
  revealDirection?: 'up' | 'rtl' | 'ltr';
  parallax?: boolean;
}

export function EditorialImage({
  asset,
  priority = false,
  caption,
  className = '',
  imgClassName = '',
  aspectOverride,
  clipAnimate = true,
  revealDirection = 'up',
  parallax = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  const clipAttr =
    clipAnimate && !priority
      ? revealDirection === 'rtl'
        ? 'image-clip-rtl'
        : revealDirection === 'ltr'
        ? 'image-clip-ltr'
        : 'image-clip'
      : undefined;

  const responsiveAspect =
    aspectOverride ??
    (asset.aspectClass === 'aspect-[4/3]'
      ? 'aspect-[16/10] sm:aspect-[4/3]'
      : asset.aspectClass);

  return (
    <figure className={`m-0 group ${className}`}>
      <div
        data-animate={clipAttr}
        className={`relative overflow-hidden bg-[#ECE4D5] border border-[#D8CDBA] shadow-[0_18px_40px_-28px_rgba(29,27,24,0.22)] transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-24px_rgba(29,27,24,0.3)] ${responsiveAspect}`}
      >
        {!failed ? (
          <div
            data-animate={parallax ? 'parallax-img' : undefined}
            className="w-full h-full will-change-transform"
          >
            <img
              src={asset.src}
              srcSet={asset.srcSet}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 600px"
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : 'auto'}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${imgClassName}`}
            />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#ECE4D5] text-[#4B463F]">
            <span className="font-serif text-lg text-[#1D1B18]">{asset.alt}</span>
          </div>
        )}
        {/* Subtle Champagne Gold hairline accent on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#B08D57] scale-x-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-[#4B463F] font-sans">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
