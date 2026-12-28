import {useEffect, useRef} from 'react';
import {X} from 'lucide-react';

interface PhotoLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  onClose: () => void;
}

export function PhotoLightbox({isOpen, src, alt, onClose}: PhotoLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full photograph viewer"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0F13]/92 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="w-full max-w-5xl flex items-center justify-between gap-4 pb-3">
        <p className="text-sm text-white/80 font-sans">
          <span className="font-serif italic">Us, always</span>
          <span aria-hidden="true" className="mx-2 text-white/40">
            ·
          </span>
          <time dateTime="2026-12-23T15:49" className="tabular-nums text-[13px]">
            12/23/2026 3:49pm
          </time>
        </p>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Close full photo"
        >
          <span className="hidden sm:inline">Close</span>
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex items-center justify-center max-w-5xl w-full flex-1 min-h-0"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="max-h-[82dvh] max-w-full w-auto h-auto rounded-xl object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        />
      </div>
    </div>
  );
}
