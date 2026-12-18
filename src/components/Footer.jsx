import { Link } from 'react-router-dom';
import { FaDribbble, FaLinkedin } from 'react-icons/fa';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { LEGAL_LINKS, NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_PILLARS } from '../data/services';
import { FEATURED_PROJECTS } from '../data/projects';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-bg-primary relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex rounded-lg">
              <BrandLogo size="sm" showAgencyLabel />
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              {SITE_CONFIG.footerSummary}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SITE_CONFIG.social.map((item) => {
                const Icon = item.name === 'LinkedIn' ? FaLinkedin : FaDribbble;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="w-9 h-9 rounded-lg border border-white/[0.08] bg-surface hover:bg-surface-hover text-text-secondary hover:text-text-primary inline-flex items-center justify-center transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-primary font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-text-primary font-semibold mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Work & Verified Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-primary font-semibold mb-4">
                Featured Projects
              </h3>
              <ul className="space-y-2.5">
                {FEATURED_PROJECTS.map((project) => (
                  <li key={project.id}>
                    <Link
                      to={`/work/${project.slug}`}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-1"
                    >
                      {project.name}
                      <ArrowUpRight size={13} className="opacity-60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-text-primary font-semibold mb-3">
                Direct Inquiry
              </h3>
              <a
                href={SITE_CONFIG.buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-accent-secondary hover:text-text-primary transition-colors"
              >
                <MessageCircle size={15} />
                WhatsApp ({SITE_CONFIG.whatsappDisplay})
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandFullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
