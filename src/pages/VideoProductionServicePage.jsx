import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, Check, Clock, Film, Play, Sparkles } from 'lucide-react';
import { CREATIVE_SERVICE_PILLARS } from '../data/services';
import {
  VIDEO_FILTER_CATEGORIES,
  VIDEO_PORTFOLIO_ITEMS,
  resolveVideoWithPoster,
} from '../data/mediaPortfolio';
import { LazyVideoPlayer } from '../components/LazyVideoPlayer';
import { VideoGalleryModal } from '../components/VideoGalleryModal';
import { ServiceRelatedNav } from '../components/ServiceRelatedNav';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';
import { fadeInUp } from '../utils/animations';

const PRODUCTION_PROCESS = [
  {
    step: '01',
    title: 'Project Brief',
    description: 'Define target platforms, aspect ratios (16:9 or 9:16), messaging, and visual tone.',
  },
  {
    step: '02',
    title: 'Concept Development',
    description: 'Establish pacing structure, visual direction, script flow, or AI scene planning.',
  },
  {
    step: '03',
    title: 'Production & Editing',
    description: 'Cut footage, build motion graphics, refine color/sound, or generate AI scenes.',
  },
  {
    step: '04',
    title: 'Review & Refinement',
    description: 'Gather frame-accurate feedback and polish timing, typography, and transitions.',
  },
  {
    step: '05',
    title: 'Final Delivery',
    description: 'Deliver fast-start H.264 MP4 exports optimized for web, YouTube, Reels, and ads.',
  },
];

export const VideoProductionServicePage = () => {
  const service = CREATIVE_SERVICE_PILLARS.find((item) => item.id === 'video-production');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);

  const resolvedVideos = useMemo(
    () => VIDEO_PORTFOLIO_ITEMS.map((item) => resolveVideoWithPoster(item)),
    []
  );

  const showreel = useMemo(
    () => resolvedVideos.find((item) => item.featuredShowreel) || resolvedVideos[0],
    [resolvedVideos]
  );

  const availableFilters = useMemo(
    () =>
      VIDEO_FILTER_CATEGORIES.filter(
        (cat) =>
          cat === 'All' || resolvedVideos.some((video) => (video.categories || []).includes(cat))
      ),
    [resolvedVideos]
  );

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'All') return resolvedVideos;
    return resolvedVideos.filter((video) => (video.categories || []).includes(activeCategory));
  }, [activeCategory, resolvedVideos]);

  usePageMeta({
    title: 'Video Production & Editing | AuraWeb Digital Agency',
    description:
      'Create powerful visual stories through professional video editing, motion graphics, logo animation, commercial Reels, SaaS demo videos, and AI-assisted video production.',
    path: '/services/video-production',
    ogImage: showreel?.posterUrl || undefined,
  });

  const contactHref = `/contact?service=${encodeURIComponent(service.inquiryValue)}`;

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary">
                Service {service.number}
              </span>
              <span className="text-white/20">/</span>
              <span className="text-xs font-mono text-text-secondary">
                16:9 Widescreen · 9:16 Reels
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Video Production &amp; Editing
            </h1>

            <p className="text-lg sm:text-xl text-text-primary/90 font-medium leading-relaxed mb-4">
              {service.shortDescription}
            </p>
            <p className="text-base text-text-secondary leading-relaxed mb-8">{service.overview}</p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                to={contactHref}
                className="inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                Request a Custom Quote <ArrowRight size={17} />
              </Link>
              <a
                href="#video-portfolio"
                className="inline-flex items-center justify-center gap-2 bg-surface hover:bg-surface-hover text-text-primary border border-white/[0.12] px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                Explore Video Portfolio
              </a>
            </div>
          </div>

          {/* Featured Showreel Card */}
          {showreel && (
            <div className="lg:col-span-6">
              <div className="surface-card rounded-2xl overflow-hidden border border-white/[0.12]">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent-secondary">
                    <Sparkles size={13} aria-hidden="true" />
                    Featured Showreel
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                    <span>{showreel.aspectRatio}</span>
                    {showreel.durationLabel && (
                      <span className="inline-flex items-center gap-1 text-text-primary">
                        <Clock size={12} aria-hidden="true" />
                        {showreel.durationLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative aspect-video bg-bg-primary overflow-hidden">
                  {showreel.posterUrl && (
                    <img
                      src={showreel.posterUrl}
                      alt={showreel.alt}
                      width={showreel.width}
                      height={showreel.height}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent pointer-events-none"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveVideo(showreel)}
                    disabled={!showreel.videoUrl}
                    aria-label={`Play showreel: ${showreel.title}`}
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <span className="w-16 h-16 rounded-full bg-accent-primary/95 group-hover:bg-blue-500 text-white flex items-center justify-center shadow-xl border border-white/20 transition-transform duration-200 group-hover:scale-105">
                      <Play size={26} className="ml-0.5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold text-text-primary">{showreel.title}</h2>
                    <p className="text-xs text-text-secondary mt-0.5">{showreel.description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Service Categories & Deliverables */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="lg:col-span-7 surface-card rounded-2xl p-7 sm:p-9"
          >
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Production Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-6">
              Video Services We Deliver
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.categories.map((cat) => (
                <div
                  key={cat}
                  className="rounded-xl bg-bg-primary/80 border border-white/[0.08] p-4 flex items-center gap-3"
                >
                  <Film size={16} className="text-accent-secondary shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-text-primary">{cat}</span>
                </div>
              ))}
            </div>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeInUp}
            className="lg:col-span-5 surface-card rounded-2xl p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
                Deliverables
              </p>
              <h2 className="text-2xl font-bold text-text-primary mb-5">Technical Standards</h2>
              <ul className="space-y-3 mb-8">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-primary/90">
                    <Check size={16} className="text-accent-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-bg-primary/90 border border-white/[0.08] p-5">
              <h3 className="text-sm font-bold text-text-primary mb-1.5">
                Custom Production Quotes
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                Pricing depends on footage complexity, motion graphics, duration, and turnaround.
                Share your project brief to request a custom quote.
              </p>
              <Link
                to={contactHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
              >
                Start a Project <ArrowRight size={15} />
              </Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* Filterable Video Portfolio */}
      <section
        id="video-portfolio"
        className="py-16 lg:py-24 border-b border-white/[0.08] bg-surface/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Video Portfolio
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-3">
              Selected Video Projects &amp; Commercials
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Includes motion graphics, logo reveals, podcast &amp; masterclass editing, NexStock
              AI software promotion, and standalone commercial productions.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter videos by category"
          >
            {availableFilters.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={cn(
                  'px-4 py-2 rounded-lg text-xs font-medium border transition-colors',
                  activeCategory === category
                    ? 'bg-accent-primary border-accent-primary text-white'
                    : 'bg-surface border-white/[0.08] text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <LazyVideoPlayer
                key={video.id}
                title={video.title}
                category={video.category}
                description={video.description}
                videoUrl={video.videoUrl}
                posterUrl={video.posterUrl}
                alt={video.alt}
                aspectRatio={video.aspectRatio}
                durationLabel={video.durationLabel}
                onPlayClick={() => setActiveVideo(video)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Production Process */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Production Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              Structured Post-Production &amp; Creative Workflow.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PRODUCTION_PROCESS.map((item) => (
              <div key={item.step} className="surface-card rounded-2xl p-6 flex flex-col">
                <span className="text-xs font-mono text-accent-secondary mb-3">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceRelatedNav currentId="video-production" />

      <FinalCTA
        headline="Have a Video Project or Campaign in Mind?"
        supportingText="Tell us whether you need editing from existing footage, logo animation, Reels, or AI-assisted video production."
        primaryLabel="Request a Custom Quote"
        primaryTo={contactHref}
        secondaryLabel="Discuss Your Project"
        secondaryTo={contactHref}
      />

      <VideoGalleryModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
};
