import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage = ({
  title = 'Page Not Found',
  message = 'The page you are looking for does not exist or may have moved.',
}) => {
  usePageMeta({
    title: '404 — Page Not Found | AuraWeb Digital Agency',
    description: 'The requested page could not be found on AuraWeb Digital Agency.',
    path: '/404',
  });

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="surface-card rounded-2xl p-8 sm:p-12">
          <div className="w-12 h-12 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary inline-flex items-center justify-center mb-5">
            <Compass size={22} />
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-2">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">{title}</h1>
          <p className="text-base text-text-secondary mb-8">{message}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
            >
              <ArrowLeft size={15} /> Return Home
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center justify-center gap-2 bg-bg-primary hover:bg-surface-hover text-text-primary border border-white/[0.12] px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
            >
              Explore Case Studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
