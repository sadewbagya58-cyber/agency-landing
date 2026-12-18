import { m } from 'framer-motion';
import { TECH_STACK_CATEGORIES } from '../data/company';
import { fadeInUp, staggerContainer } from '../utils/animations';

export const TechStack = () => {
  return (
    <section id="tech" className="py-20 lg:py-24 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Technology Stack
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              Proven Tools for Modern Web, Mobile &amp; Cloud Systems.
            </h2>
          </div>
          <p className="text-xs text-text-secondary max-w-md">
            Selected per engagement based on product architecture, offline requirements, and operational scale.
          </p>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {TECH_STACK_CATEGORIES.map((group) => (
            <m.div
              key={group.category}
              variants={fadeInUp}
              className="surface-card rounded-xl p-5"
            >
              <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary font-semibold mb-4">
                {group.category}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((tech) => (
                  <li key={tech} className="text-sm font-medium text-text-primary">
                    {tech}
                  </li>
                ))}
              </ul>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
};
