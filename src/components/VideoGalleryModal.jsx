import { useEffect, useRef } from 'react';
import { Clock, X } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Accessible modal video player for 16:9 horizontal and 9:16 vertical MP4 playback.
 * Mounts the `<video>` element only while open so no video bytes are fetched prematurely.
 */
export const VideoGalleryModal = ({ item, onClose }) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isVertical = item.aspectRatio === '9:16';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-bg-primary/90 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          'surface-card rounded-2xl overflow-hidden border border-white/15 shadow-2xl w-full flex flex-col max-h-[92vh]',
          isVertical ? 'max-w-md' : 'max-w-4xl'
        )}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
          <div className="min-w-0">
            {item.category && (
              <span className="text-[11px] font-mono uppercase tracking-wider text-accent-secondary block">
                {item.category}
              </span>
            )}
            <h2
              id="video-modal-title"
              className="text-base sm:text-lg font-bold text-text-primary truncate"
            >
              {item.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {item.durationLabel && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-text-secondary px-2.5 py-1 rounded-md bg-bg-primary border border-white/[0.08]">
                <Clock size={12} aria-hidden="true" />
                {item.durationLabel}
              </span>
            )}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="p-2 rounded-lg bg-bg-primary hover:bg-surface-hover text-text-secondary hover:text-text-primary border border-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="bg-black flex items-center justify-center flex-1 overflow-hidden">
          {item.videoUrl ? (
            <video
              key={item.videoUrl}
              src={item.videoUrl}
              poster={item.posterUrl || undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className={cn(
                'w-full h-full max-h-[75vh] object-contain',
                isVertical ? 'aspect-[9/16]' : 'aspect-video'
              )}
            />
          ) : (
            <div className="p-10 text-center text-sm text-text-secondary">
              Video asset URL is not yet available in the public media manifest.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
