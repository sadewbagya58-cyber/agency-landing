import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Accessible lightbox modal for inspecting social media campaign creatives.
 */
export const ImageLightboxModal = ({ items = [], activeIndex, onClose, onSelectIndex }) => {
  const closeButtonRef = useRef(null);
  const isOpen = typeof activeIndex === 'number' && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-bg-primary/90 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-card rounded-2xl overflow-hidden border border-white/15 shadow-2xl w-full max-w-4xl flex flex-col max-h-[92vh]">
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              {currentItem.placement && (
                <span className="text-[11px] font-mono uppercase tracking-wider text-accent-secondary">
                  {currentItem.placement}
                </span>
              )}
              {currentItem.aspectRatio && (
                <span className="text-[11px] font-mono text-text-secondary">
                  {currentItem.aspectRatio}
                </span>
              )}
            </div>
            <h2
              id="lightbox-title"
              className="text-base sm:text-lg font-bold text-text-primary truncate"
            >
              {currentItem.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous design"
                  className="p-2 rounded-lg bg-bg-primary hover:bg-surface-hover text-text-secondary hover:text-text-primary border border-white/10 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                  aria-label="Next design"
                  className="p-2 rounded-lg bg-bg-primary hover:bg-surface-hover text-text-secondary hover:text-text-primary border border-white/10 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="p-2 rounded-lg bg-bg-primary hover:bg-surface-hover text-text-secondary hover:text-text-primary border border-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="bg-bg-primary/95 p-4 sm:p-6 flex items-center justify-center flex-1 overflow-auto">
          {currentItem.url ? (
            <img
              src={currentItem.url}
              alt={currentItem.alt}
              width={currentItem.width}
              height={currentItem.height}
              className={cn(
                'max-h-[72vh] w-auto rounded-xl object-contain border border-white/[0.08]'
              )}
            />
          ) : (
            <p className="text-sm text-text-secondary py-12">Preview image unavailable.</p>
          )}
        </div>
      </div>
    </div>
  );
};
