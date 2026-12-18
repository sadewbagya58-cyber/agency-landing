import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, Code2, Database, Layers, ShieldCheck } from 'lucide-react';
import { HERO_CAPABILITIES } from '../data/company';
import { SITE_CONFIG } from '../data/siteConfig';

const ARCHITECTURE_LAYERS = [
  {
    icon: Code2,
    label: 'Presentation Layer',
    detail: 'Business Websites, Storefronts & Responsive SaaS UIs',
  },
  {
    icon: Layers,
    label: 'Domain & API Layer',
    detail: 'ERP Ledgers, Shift-Gated POS, Order Routing & Workflows',
  },
  {
    icon: Database,
    label: 'Data & Tenant Isolation',
    detail: 'PostgreSQL, Row-Level Security, Offline Sync & Cloud Deployments',
  },
];

export const Hero = () => {
  return (
    <section className="relative py-20 lg:py-28 border-b border-white/[0.08] bg-engineering-grid overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden sm:block absolute -top-24 right-0 w-[480px] h-[480px] bg-accent-primary/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column — Immediately visible for fast FCP/LCP */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-5">
              {SITE_CONFIG.positioning}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-text-primary leading-[1.1] mb-6">
              Engineering Digital Experiences That Move Businesses Forward.
            </h1>

            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl mb-8">
              We design and build high-performance websites, custom business applications, and
              scalable SaaS platforms that help ambitious businesses operate smarter and grow faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors shadow-sm"
              >
                Start a Project <ArrowRight size={17} />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center justify-center gap-2 bg-surface hover:bg-surface-hover text-text-primary border border-white/[0.12] px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                Explore Our Work
              </Link>
            </div>

            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2">
              {HERO_CAPABILITIES.map((capability) => (
                <span
                  key={capability}
                  className="inline-flex items-center gap-2 text-xs font-mono text-text-secondary"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" aria-hidden="true" />
                  {capability}
                </span>
              ))}
            </div>
          </div>

          {/* Right Engineering Architecture Composition */}
          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5"
          >
            <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <span className="text-xs font-mono uppercase tracking-wider text-text-secondary">
                  System Architecture Focus
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-secondary">
                  <ShieldCheck size={14} /> Production Ready
                </span>
              </div>

              <div className="space-y-3.5">
                {ARCHITECTURE_LAYERS.map((layer, index) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.label}
                      className="rounded-xl bg-bg-primary/90 border border-white/[0.08] p-4 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-lg bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-mono text-accent-secondary">
                            0{index + 1}
                          </span>
                          <h2 className="text-sm font-semibold text-text-primary">{layer.label}</h2>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">{layer.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-text-secondary">
                <span>Featured Case Studies</span>
                <Link
                  to="/work"
                  className="text-accent-secondary hover:text-text-primary font-medium inline-flex items-center gap-1 transition-colors"
                >
                  NexStock · WSNexa · KL Lanka Natural <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
};
