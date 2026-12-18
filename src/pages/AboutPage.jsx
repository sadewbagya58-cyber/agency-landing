import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_PILLARS, WHY_AURAWEB_POINTS } from '../data/company';
import { SERVICE_PILLARS } from '../data/services';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';
import { fadeInUp, staggerContainer } from '../utils/animations';

export const AboutPage = () => {
  usePageMeta({
    title: 'About | AuraWeb Digital Agency',
    description:
      'Learn about AuraWeb Digital Agency—our engineering-focused approach to business websites, custom web applications, and scalable multi-tenant SaaS platforms.',
    path: '/about',
  });

  return (
    <>
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              About AuraWeb Digital Agency
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Digital Product &amp; Software Engineering Built for Long-Term Reliability.
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
              AuraWeb Digital Agency partners with growing businesses to design and engineer
              high-performing websites, custom operational web applications, and scalable SaaS
              platforms. Our focus is clear business utility, sound software architecture, and clean
              execution.
            </p>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Development Philosophy
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
              How We Approach Every Engagement
            </h3>
          </div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {ABOUT_PILLARS.map((pillar) => (
              <m.div key={pillar.title} variants={fadeInUp} className="surface-card rounded-2xl p-7">
                <h4 className="text-lg font-bold text-text-primary mb-2.5">{pillar.title}</h4>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* Core Service Focus & Standards */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Core Focus Areas
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
              Three Pillars of Digital Delivery
            </h3>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
              Every project fits within a structured engineering discipline—ensuring design quality
              and system reliability reinforce one another.
            </p>
            <div className="space-y-3">
              {SERVICE_PILLARS.map((service) => (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="surface-card rounded-xl p-4 flex items-center justify-between hover:bg-surface-hover transition-colors"
                >
                  <div>
                    <span className="text-xs font-mono text-accent-secondary block">
                      {service.number}
                    </span>
                    <span className="text-sm font-semibold text-text-primary">{service.title}</span>
                  </div>
                  <ArrowRight size={15} className="text-text-secondary" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Engineering Standards
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-6">
              What Clients Can Expect
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_AURAWEB_POINTS.map((point) => (
                <div key={point.title} className="surface-card rounded-xl p-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-accent-secondary shrink-0 mt-1" />
                    <div>
                      <h4 className="text-sm font-bold text-text-primary mb-1">{point.title}</h4>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA
        headline="Ready to Discuss Your Roadmap?"
        supportingText="Share your project scope and explore how AuraWeb can support your build."
        primaryLabel="Start a Project"
        primaryTo="/contact"
        secondaryLabel="Explore Our Work"
        secondaryTo="/work"
      />
    </>
  );
};
