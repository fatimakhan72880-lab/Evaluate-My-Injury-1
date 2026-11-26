import { EditorialImageAsset } from '../../data/media';

export interface ScrollSequenceFrame {
  asset: EditorialImageAsset;
  label: string;
}

interface ScrollImageSequenceProps {
  frames: ScrollSequenceFrame[];
  caption?: string;
  className?: string;
}

/**
 * Scroll-synchronized multi-plate editorial frame.
 * Stacked landscape plates wipe cleanly via GSAP ScrollTrigger scrub without
 * changing container height or introducing layout shifts.
 */
export function ScrollImageSequence({
  frames,
  caption,
  className = '',
}: ScrollImageSequenceProps) {
  if (!frames.length) return null;

  return (
    <figure className={`m-0 group ${className}`}>
      <div
        data-animate="scroll-seq"
        className="relative overflow-hidden bg-[#ECE4D5] border border-[#D8CDBA] shadow-[0_18px_40px_-28px_rgba(29,27,24,0.22)] aspect-[16/10] sm:aspect-[4/3]"
      >
        {frames.map((frame, idx) => (
          <div
            key={frame.asset.src}
            data-seq-layer={idx}
            style={idx > 0 ? { clipPath: 'inset(0% 0% 0% 100%)' } : undefined}
            className="absolute inset-0 w-full h-full will-change-[clip-path]"
          >
            <img
              data-seq-img={idx}
              src={frame.asset.src}
              srcSet={frame.asset.srcSet}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 60vw, 520px"
              alt={frame.asset.alt}
              width={frame.asset.width}
              height={frame.asset.height}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover will-change-transform"
            />
          </div>
        ))}

        {/* Quiet Corner Plate Counter & Label */}
        <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-20">
          <div className="inline-grid bg-[#FBF8F2]/95 border border-[#D8CDBA] px-2.5 py-1 text-[10.5px] sm:text-[11px] font-medium text-[#1D1B18] tabular-nums shadow-[0_6px_16px_-10px_rgba(29,27,24,0.28)]">
            {frames.map((frame, idx) => (
              <span
                key={frame.label}
                data-seq-label={idx}
                style={{ opacity: idx === 0 ? 1 : 0 }}
                className="col-start-1 row-start-1 whitespace-nowrap"
              >
                <span className="text-[#B08D57] mr-1.5">
                  0{idx + 1}/0{frames.length}
                </span>
                {frame.label}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll-synchronized champagne gold progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#D8CDBA]/50 z-20"
        >
          <div
            data-seq-progress="true"
            className="h-full w-full bg-[#B08D57] origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-[#4B463F] font-sans">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
