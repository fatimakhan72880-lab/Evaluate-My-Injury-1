import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ADSENSE_CONFIG } from '../../config/adsense';

export type ConsentChoice = 'all' | 'essential';

const CONSENT_COOKIE_NAME = 'emi_ad_consent';

export function readConsentChoice(): ConsentChoice | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
  const value = match?.split('=')[1];
  if (value === 'all' || value === 'essential') {
    return value;
  }
  return null;
}

export function writeConsentChoice(choice: ConsentChoice): void {
  if (typeof document === 'undefined') return;
  const maxAge = 180 * 24 * 60 * 60; // 180 days
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;

  if (typeof window !== 'undefined') {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = choice === 'essential' ? 1 : 0;
    window.dispatchEvent(new CustomEvent('emi:consent-updated', { detail: choice }));
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = readConsentChoice();
    if (existing) {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.requestNonPersonalizedAds = existing === 'essential' ? 1 : 0;
      return;
    }

    if (ADSENSE_CONFIG.enabled) {
      setVisible(true);
    }

    const onOpenBanner = () => setVisible(true);
    window.addEventListener('emi:open-consent-banner', onOpenBanner);
    return () => window.removeEventListener('emi:open-consent-banner', onOpenBanner);
  }, []);

  if (!visible) return null;

  const handleSelect = (choice: ConsentChoice) => {
    writeConsentChoice(choice);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie and advertising preferences"
      className="fixed bottom-16 md:bottom-5 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-45 bg-[#1D1B18] text-[#F5EFE4] border border-[#D8CDBA]/35 p-5 shadow-[0_24px_60px_-20px_rgba(29,27,24,0.55)]"
    >
      <p className="font-serif text-lg font-medium text-[#F5EFE4]">
        Privacy &amp; cookie preferences
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#ECE4D5]/85">
        We use essential cookies to keep inquiry sessions secure. When advertising is active,
        third-party partners such as Google may use cookies to serve standard or personalized ads.{' '}
        <Link
          to="/privacy-policy"
          className="underline decoration-[#B08D57] underline-offset-4 hover:text-[#B08D57]"
        >
          Privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleSelect('all')}
          className="px-4 py-2 bg-[#F5EFE4] text-[#1D1B18] text-xs font-medium hover:bg-[#B08D57] transition-colors cursor-pointer"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => handleSelect('essential')}
          className="px-4 py-2 border border-[#F5EFE4]/30 text-[#F5EFE4] text-xs font-medium hover:border-[#B08D57] transition-colors cursor-pointer"
        >
          Essential &amp; non-personalized ads only
        </button>
      </div>
    </div>
  );
}
