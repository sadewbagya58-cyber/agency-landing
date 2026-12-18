import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { m } from 'framer-motion';
import { fadeInUp } from '../utils/animations';

export const ProjectCard = ({ project }) => {
  const srcSetValue = project.thumbnailSm
    ? `${project.thumbnailSm} 640w, ${project.thumbnail} 1280w`
    : undefined;

  return (
    <m.article
      variants={fadeInUp}
      className="surface-card rounded-2xl overflow-hidden flex flex-col hover:bg-surface-hover hover:border-white/15 transition-colors duration-300 group"
    >
      <Link
        to={`/work/${project.slug}`}
        className="relative block aspect-video overflow-hidden bg-bg-primary border-b border-white/[0.08]"
        aria-label={`View ${project.name} case study`}
      >
        <img
          src={project.thumbnail}
          srcSet={srcSetValue}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          alt={`${project.name} — ${project.category}`}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary font-medium">
            {project.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-text-primary mb-2">
          <Link
            to={`/work/${project.slug}`}
            className="hover:text-accent-secondary transition-colors"
          >
            {project.name}
          </Link>
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-grow">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-bg-primary/80 border border-white/[0.08] text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary hover:text-accent-secondary transition-colors"
          >
            View Case Study <ArrowRight size={15} />
          </Link>

          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Live Site <span className="sr-only">({project.name})</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </m.article>
  );
};
