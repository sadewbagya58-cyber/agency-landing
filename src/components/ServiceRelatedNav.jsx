import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ALL_SERVICE_PILLARS } from '../data/services';
import { cn } from '../utils/cn';

/**
 * Navigation strip across all five AuraWeb services for cross-discovery on detail pages.
 */
export const ServiceRelatedNav = ({ currentId }) => {
  return (
    <section className="py-14 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-2">
              All Agency Services
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary">
              Explore Our Full Capabilities
            </h2>
          </div>
          <Link
            to="/services"
            className="text-sm font-semibold text-accent-secondary hover:text-text-primary inline-flex items-center gap-1.5 transition-colors"
          >
            All Services Overview <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {ALL_SERVICE_PILLARS.map((service) => {
            const isCurrent = service.id === currentId;
            return (
              <Link
                key={service.id}
                to={service.detailTo}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'rounded-xl p-4 border transition-colors flex flex-col justify-between gap-3',
                  isCurrent
                    ? 'bg-accent-primary/15 border-accent-primary/40 text-text-primary'
                    : 'surface-card hover:bg-surface-hover hover:border-white/15 text-text-secondary hover:text-text-primary'
                )}
              >
                <span className="text-xs font-mono text-accent-secondary">{service.number}</span>
                <span className="text-sm font-semibold text-text-primary leading-snug">
                  {service.title}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
