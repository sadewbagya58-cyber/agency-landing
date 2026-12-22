import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, Check, Cloud, Film, Globe, Layers, Share2 } from 'lucide-react';
import { CREATIVE_SERVICE_PILLARS, SERVICE_PILLARS } from '../data/services';
import { fadeInUp, staggerContainer } from '../utils/animations';

const PILLAR_ICONS = {
  globe: Globe,
  layers: Layers,
  cloud: Cloud,
  share: Share2,
  film: Film,
};

export const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="max-w-3xl mb-14"
        >
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
            Core Services
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary tracking-tight leading-tight">
            Technology Solutions Built Around Your Business.
          </h2>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {SERVICE_PILLARS.map((service) => {
            const Icon = PILLAR_ICONS[service.iconName] || Globe;

            return (
              <m.div
                key={service.id}
                variants={fadeInUp}
                className="surface-card rounded-2xl p-7 flex flex-col hover:bg-surface-hover hover:border-white/15 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center">
                    <Icon size={21} />
                  </div>
                  <span className="text-xs font-mono text-text-secondary">{service.number}</span>
                </div>

                <h3 className="text-xl font-bold text-text-primary mb-3">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2.5 mb-8 flex-grow">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-text-primary/90">
                      <Check size={15} className="text-accent-secondary shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-white/[0.08]">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary hover:text-text-primary transition-colors"
                  >
                    Explore Service <ArrowRight size={15} />
                  </Link>
                </div>
              </m.div>
            );
          })}
        </m.div>
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
        >
          {CREATIVE_SERVICE_PILLARS.map((service) => {
            const Icon = PILLAR_ICONS[service.iconName] || Share2;

            return (
              <m.div
                key={service.id}
                variants={fadeInUp}
                className="surface-card rounded-2xl p-7 flex flex-col hover:bg-surface-hover hover:border-white/15 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center">
                    <Icon size={21} />
                  </div>
                  <span className="text-xs font-mono text-text-secondary">{service.number}</span>
                </div>

                <h3 className="text-xl font-bold text-text-primary mb-3">{service.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2.5 mb-8 flex-grow">
                  {service.capabilities.slice(0, 6).map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-text-primary/90">
                      <Check size={15} className="text-accent-secondary shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-white/[0.08]">
                  <Link
                    to={service.detailTo}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary hover:text-text-primary transition-colors"
                  >
                    Explore Service <ArrowRight size={15} />
                  </Link>
                </div>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
};
