import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { FinalCTA } from '../components/FinalCTA';
import { NotFoundPage } from './NotFoundPage';
import { usePageMeta } from '../hooks/usePageMeta';

export const CaseStudyPage = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project
      ? `${project.name} — Case Study | AuraWeb Digital Agency`
      : 'Case Study Not Found | AuraWeb Digital Agency',
    description: project
      ? project.shortDescription
      : 'The requested project case study could not be found.',
    path: project ? `/work/${project.slug}` : `/work/${slug || ''}`,
    ogImage: project ? project.thumbnail : undefined,
  });

  if (!project) {
    return (
      <NotFoundPage
        title="Case Study Not Found"
        message="The requested project case study does not exist or may have moved."
      />
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      {/* A. Project Hero */}
      <section className="py-14 lg:py-20 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft size={14} /> Back to All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary px-3 py-1 rounded-md bg-accent-primary/15 border border-accent-primary/30">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-text-secondary px-3 py-1 rounded-md bg-surface border border-white/[0.08]">
                  {project.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight mb-3">
                {project.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-accent-secondary mb-5">
                {project.tagline}
              </p>
              <p className="text-base text-text-secondary leading-relaxed mb-8">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-3.5">
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
                >
                  Visit Live Website <ExternalLink size={15} />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-surface hover:bg-surface-hover text-text-primary border border-white/[0.12] px-6 py-3 rounded-lg text-sm font-semibold transition-colors"
                >
                  Discuss a Similar Build
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card rounded-2xl overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={`${project.name} main showcase`}
                  width={1280}
                  height={720}
                  className="w-full h-auto aspect-video object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Project Overview & Target Audience */}
      <section className="py-16 lg:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Project Overview
            </h2>
            <p className="text-base sm:text-lg text-text-primary/90 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <h3 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-4">
                Target Users &amp; Operations
              </h3>
              <ul className="space-y-2.5">
                {project.targetAudience.map((audience) => (
                  <li key={audience} className="text-sm text-text-secondary flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary shrink-0 mt-2" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* C. Challenge & D. Solution */}
      <section className="py-16 lg:py-20 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              The Challenge
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">{project.challenge}</p>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              The Solution
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">{project.solution}</p>
          </div>
        </div>
      </section>

      {/* E. Key Features & F. Technology Stack */}
      <section className="py-16 lg:py-20 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Verified Capabilities
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-8">
              Key Implemented Features
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.features.map((feature) => (
                <div key={feature.title} className="surface-card rounded-xl p-6">
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <CheckCircle2 size={18} className="text-accent-secondary shrink-0 mt-0.5" />
                    <h4 className="text-base font-bold text-text-primary">{feature.title}</h4>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <div className="flex items-center gap-2.5 mb-5">
              <Layers size={18} className="text-accent-secondary" />
              <h3 className="text-sm font-mono uppercase tracking-wider text-text-primary font-semibold">
                Verified Project Technology Stack
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs sm:text-sm font-mono px-3.5 py-2 rounded-lg bg-bg-primary border border-white/[0.08] text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Visual Showcase */}
      <section className="py-16 lg:py-20 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Visual Showcase
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
              Captured Product Views
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.screenshots.map((shot) => {
              const isMobile = shot.layout === 'mobile';
              return (
                <figure
                  key={shot.src}
                  className="surface-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="bg-bg-primary border-b border-white/[0.08] flex items-center justify-center">
                    {isMobile ? (
                      <div className="py-6 px-4 flex justify-center w-full">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          loading="lazy"
                          className="max-h-[420px] w-auto rounded-xl object-contain"
                        />
                      </div>
                    ) : (
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        className="w-full h-auto aspect-video object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="px-5 py-4 text-xs sm:text-sm text-text-secondary">
                    {shot.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. Project Navigation */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/work/${prevProject.slug}`}
            className="surface-card rounded-xl p-5 hover:bg-surface-hover transition-colors flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-text-secondary block mb-1">
                Previous Project
              </span>
              <span className="text-base font-bold text-text-primary">{prevProject.name}</span>
            </div>
            <ArrowLeft size={18} className="text-accent-secondary shrink-0" />
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            className="surface-card rounded-xl p-5 hover:bg-surface-hover transition-colors flex items-center justify-between gap-4 sm:text-right sm:flex-row-reverse"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-text-secondary block mb-1">
                Next Project
              </span>
              <span className="text-base font-bold text-text-primary">{nextProject.name}</span>
            </div>
            <ArrowRight size={18} className="text-accent-secondary shrink-0" />
          </Link>
        </div>
      </section>

      {/* I. Final CTA */}
      <FinalCTA
        headline="Have a Similar Project in Mind?"
        supportingText="Let's discuss your requirements and plan a scalable, maintainable solution."
        primaryLabel="Start a Project"
        primaryTo="/contact"
        secondaryLabel="Explore All Projects"
        secondaryTo="/work"
      />
    </>
  );
};
