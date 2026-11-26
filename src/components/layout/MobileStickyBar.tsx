import { SHARED_NAV, SITE_PHONE_HREF, SITE_WHATSAPP_HREF } from '../../data/siteContent';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface MobileStickyBarProps {
  onOpenReview: (initialRole?: string) => void;
}

export function MobileStickyBar({ onOpenReview }: MobileStickyBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1D1B18] text-[#F5EFE4] border-t border-[#D8CDBA]/25"
    >
      <div className="grid grid-cols-2 divide-x divide-[#F5EFE4]/15 h-12">
        <button
          type="button"
          onClick={() => onOpenReview()}
          className="flex items-center justify-center px-2 min-[375px]:px-3 text-[11.5px] min-[375px]:text-[12.5px] font-medium text-[#F5EFE4] hover:bg-[#1E3530] transition-colors whitespace-nowrap truncate cursor-pointer"
        >
          {SHARED_NAV.mobileStickyBar.primary}
        </button>
        <div className="flex items-center justify-center gap-1.5 px-2 min-w-0 hover:bg-[#1E3530] transition-colors">
          <a
            href={SITE_PHONE_HREF}
            className="flex items-center justify-center py-2 text-[11px] min-[375px]:text-[12.5px] font-medium text-[#B08D57] whitespace-nowrap truncate tabular-nums"
          >
            {SHARED_NAV.mobileStickyBar.call}
          </a>
          <a
            href={SITE_WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp"
            className="inline-flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
          >
            <WhatsAppIcon className="w-[18px] h-[18px] min-[375px]:w-5 min-[375px]:h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
