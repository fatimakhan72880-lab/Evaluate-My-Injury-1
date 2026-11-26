import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { CONTACT_PAGE_CONTENT, SHARED_FOOTER } from '../../data/siteContent';

interface DisclosureModalProps {
  docId: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function DisclosureModal({ docId, onClose }: DisclosureModalProps) {
  useEffect(() => {
    if (!docId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docId, onClose]);

  if (!docId) return null;

  const title = docId === 'privacy' ? 'Privacy policy' : 'Terms and disclaimer';
  const targetPath = docId === 'privacy' ? '/privacy-policy' : '/terms';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclosure-modal-title"
      className="fixed inset-0 z-50 bg-[#1D1B18]/65 flex items-center justify-center p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-[#F5EFE4] border border-[#D8CDBA] text-[#1D1B18]">
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#D8CDBA] bg-[#ECE4D5]">
          <h2 id="disclosure-modal-title" className="font-serif text-2xl sm:text-3xl font-medium">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close disclosure"
            className="w-10 h-10 border border-[#D8CDBA] bg-[#FBF8F2] flex items-center justify-center text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-[#4B463F]">
          {docId === 'privacy' && (
            <div className="p-4 bg-[#FBF8F2] border border-[#D8CDBA]">
              <p className="font-medium text-[#1D1B18]">
                {CONTACT_PAGE_CONTENT.documentNotice.heading}
              </p>
              <p className="mt-1">{CONTACT_PAGE_CONTENT.documentNotice.body}</p>
            </div>
          )}

          {SHARED_FOOTER.disclosures.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <Link
              to={targetPath}
              onClick={onClose}
              className="text-xs font-medium text-[#1D1B18] underline decoration-[#B08D57] underline-offset-4 hover:text-[#1E3530]"
            >
              Read full standalone {docId === 'privacy' ? 'privacy policy' : 'terms'} page
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium hover:bg-[#1E3530] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
