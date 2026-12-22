import { useEffect, useRef, useState } from 'react';
import { Clock, Play, Video } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Lazy-loading video card/player for 16:9 horizontal and 9:16 vertical MP4 videos.
 * Renders only the WebP poster thumbnail on initial load; never fetches the MP4 file
 * until the visitor explicitly clicks Play.
 */
export const LazyVideoPlayer = ({
  title,
  category,
  description,
  videoUrl,
  posterUrl,
  alt,
  aspectRatio = '16:9',
  durationLabel,
  onPlayClick,
  className,
}) => {
  const [isActivated, setIsActivated] = useState(false);
  const videoRef = useRef(null);
  const isVertical = aspectRatio === '9:16';

  useEffect(() => {
    if (isActivated && videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Ignore browser autoplay block; visitor can press native Play control
        });
      }
    }
  }, [isActivated]);

  const handleActivate = () => {
    if (!videoUrl) return;
    if (typeof onPlayClick === 'function') {
      onPlayClick();
      return;
    }
    setIsActivated(true);
  };

  return (
    <article
      className={cn(
        'surface-card rounded-2xl overflow-hidden flex flex-col border border-white/[0.08] hover:bg-surface-hover hover:border-white/15 transition-colors duration-300',
        className
      )}
    >
      <div
        className={cn(
          'relative bg-bg-primary border-b border-white/[0.08] overflow-hidden w-full',
          isVertical ? 'aspect-[9/16] max-w-[320px] mx-auto my-4 rounded-xl border' : 'aspect-video'
        )}
      >
        {isActivated && videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl || undefined}
            controls
            playsInline
            preload="metadata"
            aria-label={title}
            className="w-full h-full object-contain bg-black"
          />
        ) : (
          <>
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={alt || title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-text-secondary p-6 text-center">
                <Video size={28} className="text-accent-secondary/70" aria-hidden="true" />
                <span className="text-xs font-mono">Poster preview pending Blob upload</span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-bg-primary/20 pointer-events-none"
            />

            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-bg-primary/85 border border-white/10 text-text-primary">
                {aspectRatio}
              </span>
              {durationLabel && (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-bg-primary/85 border border-white/10 text-accent-secondary">
                  <Clock size={11} aria-hidden="true" />
                  {durationLabel}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleActivate}
              disabled={!videoUrl}
              aria-label={videoUrl ? `Play video: ${title}` : `${title} (video pending upload)`}
              className="absolute inset-0 flex items-center justify-center group disabled:cursor-not-allowed"
            >
              <span className="w-14 h-14 rounded-full bg-accent-primary/95 group-hover:bg-blue-500 text-white flex items-center justify-center shadow-lg border border-white/20 transition-transform duration-200 group-hover:scale-105 group-disabled:opacity-50">
                <Play size={22} className="ml-0.5" fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          </>
        )}
      </div>

      <div className="p-5 flex flex-col gap-2 flex-grow">
        {category && (
          <span className="text-[11px] font-mono uppercase tracking-wider text-accent-secondary">
            {category}
          </span>
        )}
        <h3 className="text-base font-bold text-text-primary leading-snug">{title}</h3>
        {description && (
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mt-0.5">
            {description}
          </p>
        )}
      </div>
    </article>
  );
};
