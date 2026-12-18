import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { fadeInUp, staggerContainer } from '../utils/animations';

export const Projects = () => {
  return (
    <section id="work" className="py-20 lg:py-28 border-b border-white/[0.08] bg-surface/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Featured Projects
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-text-primary tracking-tight leading-tight mb-3">
              Selected Work. Real Engineering.
            </h2>
            <p className="text-base text-text-secondary">
              Explore digital products and platforms designed to solve real business challenges.
            </p>
          </div>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent-secondary transition-colors shrink-0"
          >
            View All Case Studies <ArrowRight size={16} />
          </Link>
        </m.div>

        <m.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </m.div>
      </div>
    </section>
  );
};
