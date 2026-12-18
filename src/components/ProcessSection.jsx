import { m } from 'framer-motion';
import { ENGINEERING_PROCESS } from '../data/company';
import { fadeInUp, staggerContainer } from '../utils/animations';

export const ProcessSection = () => {
  return (
    <section className="py-20 lg:py-28 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="max-w-3xl mb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
            Engineering Process
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary tracking-tight leading-tight">
            From Business Challenge to Digital Solution.
          </h2>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
        >
          {ENGINEERING_PROCESS.map((item, idx) => (
            <m.div
              key={item.step}
              variants={fadeInUp}
              className="surface-card rounded-2xl p-6 relative flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-accent-primary/15 border border-accent-primary/30 text-xs font-mono font-semibold text-accent-secondary">
                  {item.step}
                </span>
                {idx < ENGINEERING_PROCESS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block h-px flex-grow ml-4 bg-white/[0.08]"
                  />
                )}
              </div>

              <h3 className="text-lg font-bold text-text-primary mb-2.5">{item.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
};
