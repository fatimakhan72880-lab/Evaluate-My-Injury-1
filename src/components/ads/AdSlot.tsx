import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, type AdPlacementKey } from '../../config/adsense';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>> & {
      requestNonPersonalizedAds?: number;
    };
  }
}

interface AdSlotProps {
  placement: AdPlacementKey;
  className?: string;
}

const ADSENSE_SCRIPT_ID = 'google-adsense-script';

function ensureAdSenseScript(clientId: string): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(ADSENSE_SCRIPT_ID)) return;

  const script = document.createElement('script');
  script.id = ADSENSE_SCRIPT_ID;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    clientId
  )}`;
  document.head.appendChild(script);
}

/**
 * CLS-safe, configurable Google AdSense placement component.
 * Renders null until a real publisher ID (VITE_ADSENSE_CLIENT_ID),
 * VITE_ADSENSE_ENABLED=true, and a numeric slot ID for the placement are provided.
 */
export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const spec = ADSENSE_CONFIG.placements[placement];
  const canRender = ADSENSE_CONFIG.enabled && Boolean(spec.slotId);

  useEffect(() => {
    if (!canRender) return;

    ensureAdSenseScript(ADSENSE_CONFIG.publisherId);

    const insEl = insRef.current;
    if (!insEl || insEl.dataset.adInitialized === 'true') return;

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      insEl.dataset.adInitialized = 'true';
    } catch {
      // Ignore ad blocker or delayed script initialization errors gracefully
    }
  }, [canRender, spec.slotId]);

  if (!canRender) {
    return null;
  }

  return (
    <aside
      aria-label={spec.label}
      data-ad-placement={placement}
      className={`my-6 w-full overflow-hidden border border-[#D8CDBA] bg-[#ECE4D5]/45 px-3 py-3 text-center ${spec.minHeightClass} flex flex-col items-center justify-center ${className}`}
    >
      <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#4B463F]">
        {spec.label}
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CONFIG.publisherId}
        data-ad-slot={spec.slotId}
        data-ad-format={spec.format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
