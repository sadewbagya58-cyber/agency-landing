import { useState } from 'react';
import { m } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';
import { staggerContainer } from '../utils/animations';
import { cn } from '../utils/cn';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'saas-erp', label: 'SaaS & ERP Platforms' },
  { id: 'ecommerce', label: 'E-commerce & Web' },
];

export const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  usePageMeta({
    title: 'Selected Work & Case Studies | AuraWeb Digital Agency',
    description:
      'Explore live software platforms and web products engineered across ERP, Inventory & POS (NexStock), Hospitality SaaS (WSNexa), and E-commerce (KL Lanka Natural).',
    path: '/work',
  });

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'saas-erp') {
      return project.id === 'nexstock' || project.id === 'wsnexa';
    }
    if (activeFilter === 'ecommerce') {
      return project.id === 'kl-lanka-natural';
    }
    return true;
  });

  return (
    <>
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Selected Work. Real Engineering.
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8">
              Examine the system architecture, operational workflows, and verified features behind our
              live web applications, multi-tenant SaaS platforms, and commerce builds.
            </p>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={activeFilter === option.id}
                  className={cn(
                    'px-4 py-2 rounded-lg text-xs font-medium border transition-colors',
                    activeFilter === option.id
                      ? 'bg-accent-primary border-accent-primary text-white'
                      : 'bg-surface border-white/[0.08] text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <m.div
            key={activeFilter}
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </m.div>
        </div>
      </section>

      <FinalCTA
        headline="Have a Similar Product or Platform in Mind?"
        supportingText="Tell us about your operational requirements and we can discuss the right engineering plan."
        primaryLabel="Start a Project"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
};
