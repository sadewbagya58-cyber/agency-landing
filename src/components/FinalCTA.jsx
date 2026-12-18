import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeInUp } from '../utils/animations';

export const FinalCTA = ({
  headline = 'Have a Project in Mind?',
  supportingText = "Let's discuss how the right digital solution can help move your business forward.",
  primaryLabel = 'Start a Project',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Our Work',
  secondaryTo = '/work',
}) => {
  return (
    <section className="py-20 lg:py-28 bg-surface/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="surface-card rounded-2xl p-8 sm:p-12 lg:p-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary tracking-tight mb-4">
            {headline}
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-8">
            {supportingText}
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
            >
              {primaryLabel} <ArrowRight size={17} />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex items-center justify-center gap-2 bg-bg-primary hover:bg-surface-hover text-text-primary border border-white/[0.12] px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
            >
              {secondaryLabel}
            </Link>
          </div>
        </m.div>
      </div>
    </section>
  );
};
