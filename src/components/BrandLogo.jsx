import { cn } from '../utils/cn';
import { SITE_CONFIG } from '../data/siteConfig';

export const BrandLogo = ({ size = 'md', showAgencyLabel = false, className }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-xl' : 'text-2xl';

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg
        className={cn(iconSize, 'flex-shrink-0')}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill="#2563EB" />
        <path d="M20 9L10.5 30H15.2L20 18.8L24.8 30H29.5L20 9Z" fill="#F8FAFC" />
        <rect x="15.5" y="23.5" width="9" height="3.2" rx="1.6" fill="#38BDF8" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={cn(textSize, 'font-display font-bold text-text-primary tracking-tight')}>
          Aura<span className="text-accent-secondary">Web</span>.
        </span>
        {showAgencyLabel && (
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-text-secondary mt-1">
            {SITE_CONFIG.positioning}
          </span>
        )}
      </span>
    </span>
  );
};
