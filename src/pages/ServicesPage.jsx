import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, Check, Cloud, Film, Globe, Layers, Share2 } from 'lucide-react';
import { CREATIVE_SERVICE_PILLARS, SERVICE_PILLARS } from '../data/services';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';
import { fadeInUp } from '../utils/animations';

const PILLAR_ICONS = {
  globe: Globe,
  layers: Layers,
  cloud: Cloud,
};

export const ServicesPage = () => {
  usePageMeta({
    title: 'Services | AuraWeb Digital Agency',
    description:
      'Explore AuraWeb Digital Agency core services: Business Website Development, Custom Web Application Development (ERP, POS, Inventory), and Scalable SaaS Platform Development.',
    path: '/services',
  });

  return (
    <>
      {/* Page Hero */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Engineering Services
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Technology Solutions Built Around Your Business.
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8">
              Whether launching an international company website, replacing disconnected operational
              spreadsheets with custom ERP/POS workflows, or engineering a multi-tenant SaaS
              product, we deliver structured, maintainable software.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {SERVICE_PILLARS.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-white/[0.08] text-xs font-medium text-text-primary transition-colors"
                >
                  <span className="font-mono text-accent-secondary">{service.number}</span>
                  {service.title}
                </a>
              ))}
              {CREATIVE_SERVICE_PILLARS.map((service) => (
                <Link
                  key={service.id}
                  to={service.detailTo}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-white/[0.08] text-xs font-medium text-text-primary transition-colors"
                >
                  <span className="font-mono text-accent-secondary">{service.number}</span>
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Pillars */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICE_PILLARS.map((service) => {
            const Icon = PILLAR_ICONS[service.iconName] || Globe;

            return (
              <m.article
                key={service.id}
                id={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                variants={fadeInUp}
                className="surface-card rounded-2xl p-7 sm:p-10 scroll-mt-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                  {/* Left Overview Column */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center">
                        <Icon size={21} />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary">
                        Service {service.number}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
                      {service.overview}
                    </p>

                    <div className="mb-8">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-text-secondary mb-3">
                        Relevant Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-2.5 py-1 rounded-md bg-bg-primary border border-white/[0.08] text-text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.inquiryValue)}`}
                        className="inline-flex items-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
                      >
                        Inquire About {service.title} <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="rounded-xl bg-bg-primary/80 border border-white/[0.08] p-5 sm:col-span-2">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-3">
                        Business Problems Addressed
                      </h3>
                      <ul className="space-y-2.5">
                        {service.businessProblems.map((problem) => (
                          <li
                            key={problem}
                            className="text-sm text-text-secondary leading-relaxed flex items-start gap-2.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0 mt-2" />
                            <span>{problem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-bg-primary/80 border border-white/[0.08] p-5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-3">
                        Core Capabilities
                      </h3>
                      <ul className="space-y-2.5">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="text-sm text-text-primary flex items-start gap-2"
                          >
                            <Check size={15} className="text-accent-secondary shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-bg-primary/80 border border-white/[0.08] p-5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-3">
                        Typical Use Cases
                      </h3>
                      <ul className="space-y-2.5">
                        {service.useCases.map((useCase) => (
                          <li
                            key={useCase}
                            className="text-sm text-text-secondary leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-accent-secondary font-mono text-xs mt-0.5">→</span>
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      </section>

      {/* Creative & Media Services (04 & 05) */}
      <section className="py-16 lg:py-20 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Digital Media &amp; Content Growth
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              Creative Campaign &amp; Video Production Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CREATIVE_SERVICE_PILLARS.map((service) => {
              const Icon = service.iconName === 'share' ? Share2 : Film;

              return (
                <m.article
                  key={service.id}
                  id={service.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  variants={fadeInUp}
                  className="surface-card rounded-2xl p-7 sm:p-9 flex flex-col scroll-mt-24"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center">
                      <Icon size={21} />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary">
                      Service {service.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-text-primary mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
                    {service.overview}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8 flex-grow">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="text-sm text-text-primary/90 flex items-start gap-2"
                      >
                        <Check size={15} className="text-accent-secondary shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.08]">
                    <Link
                      to={service.detailTo}
                      className="inline-flex items-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Explore {service.title} <ArrowRight size={15} />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.inquiryValue)}`}
                      className="inline-flex items-center gap-2 bg-bg-primary hover:bg-surface-hover text-text-primary border border-white/[0.12] px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Request a Custom Quote
                    </Link>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA
        headline="Need Help Choosing the Right Architecture?"
        supportingText="Share your business requirements and we will outline a structured technical approach."
        primaryLabel="Start a Project"
        primaryTo="/contact"
        secondaryLabel="View Case Studies"
        secondaryTo="/work"
      />
    </>
  );
};
