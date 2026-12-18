import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { WHY_AURAWEB_POINTS } from '../data/company';
import { fadeInUp, staggerContainer } from '../utils/animations';

export const WhyChooseUs = () => {
  return (
    <section id="about" className="py-20 lg:py-28 border-b border-white/[0.08] bg-surface/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="lg:col-span-5"
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Why AuraWeb
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary tracking-tight leading-tight mb-5">
              Engineering You Can Build Your Business On.
            </h2>
            <p className="text-base text-text-secondary leading-relaxed mb-8">
              We focus on sound software architecture, clean implementation, and dependable post-launch
              support—giving businesses digital foundations they can operate and scale with confidence.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary hover:text-text-primary transition-colors"
            >
              Learn About Our Approach <ArrowRight size={15} />
            </Link>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {WHY_AURAWEB_POINTS.map((point) => (
              <m.div
                key={point.title}
                variants={fadeInUp}
                className="surface-card rounded-xl p-5 hover:bg-surface-hover transition-colors"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent-secondary shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-text-primary mb-1.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </m.div>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
};
