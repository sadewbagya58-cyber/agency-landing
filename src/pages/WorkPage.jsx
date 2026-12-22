import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import {
  SOCIAL_MEDIA_CAMPAIGNS,
  VIDEO_PORTFOLIO_ITEMS,
  resolveMediaAsset,
  resolveVideoWithPoster,
} from '../data/mediaPortfolio';
import { ProjectCard } from '../components/ProjectCard';
import { LazyVideoPlayer } from '../components/LazyVideoPlayer';
import { VideoGalleryModal } from '../components/VideoGalleryModal';
import { FinalCTA } from '../components/FinalCTA';
import { usePageMeta } from '../hooks/usePageMeta';
import { staggerContainer } from '../utils/animations';
import { cn } from '../utils/cn';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'saas-erp', label: 'SaaS & ERP Platforms' },
  { id: 'ecommerce', label: 'E-commerce & Web' },
  { id: 'social-media', label: 'Social Media Campaigns' },
  { id: 'video-production', label: 'Video Production' },
];

export const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeVideo, setActiveVideo] = useState(null);

  usePageMeta({
    title: 'Selected Work & Case Studies | AuraWeb Digital Agency',
    description:
      'Explore live software platforms (NexStock, WSNexa, KL Lanka Natural), social media concept campaigns, and video production & motion projects.',
    path: '/work',
  });

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter((project) => {
        if (activeFilter === 'all') return true;
        if (activeFilter === 'saas-erp') {
          return project.id === 'nexstock' || project.id === 'wsnexa';
        }
        if (activeFilter === 'ecommerce') {
          return project.id === 'kl-lanka-natural';
        }
        return false;
      }),
    [activeFilter]
  );

  const showSoftwareSection =
    activeFilter === 'all' || activeFilter === 'saas-erp' || activeFilter === 'ecommerce';
  const showSocialSection = activeFilter === 'all' || activeFilter === 'social-media';
  const showVideoSection = activeFilter === 'all' || activeFilter === 'video-production';

  const resolvedCampaigns = useMemo(
    () =>
      SOCIAL_MEDIA_CAMPAIGNS.map((campaign) => {
        const coverAsset =
          campaign.assets.find((item) => item.id === campaign.coverAssetId) || campaign.assets[0];
        const resolvedCover = resolveMediaAsset(coverAsset);
        return {
          ...campaign,
          coverUrl: resolvedCover.url,
          coverAlt: coverAsset.alt,
          coverWidth: resolvedCover.width,
          coverHeight: resolvedCover.height,
        };
      }),
    []
  );

  const resolvedVideos = useMemo(
    () => VIDEO_PORTFOLIO_ITEMS.map((item) => resolveVideoWithPoster(item)),
    []
  );

  return (
    <>
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Portfolio &amp; Case Studies
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Selected Work. Real Execution.
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8">
              Examine the system architecture behind our live software platforms alongside our social
              media campaign designs, motion graphics, and commercial video production samples.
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

      {showSoftwareSection && (
        <section className="py-16 lg:py-24 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-2">
                Software &amp; Web Engineering
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
                Production Platforms &amp; E-Commerce Builds
              </h2>
            </div>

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
      )}

      {showSocialSection && (
        <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-surface/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-2">
                  Service 04 — Creative Media
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
                  Social Media Concept Campaigns
                </h2>
              </div>
              <Link
                to="/services/social-media-management"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary hover:text-text-primary transition-colors shrink-0"
              >
                Explore Service 04 &amp; Full Galleries <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resolvedCampaigns.map((campaign) => (
                <article
                  key={campaign.id}
                  className="surface-card rounded-2xl overflow-hidden flex flex-col hover:bg-surface-hover hover:border-white/15 transition-colors"
                >
                  <Link
                    to={`/services/social-media-management#${campaign.slug}`}
                    className="relative block aspect-[4/3] bg-bg-primary border-b border-white/[0.08] overflow-hidden"
                  >
                    {campaign.coverUrl && (
                      <img
                        src={campaign.coverUrl}
                        alt={campaign.coverAlt}
                        width={campaign.coverWidth}
                        height={campaign.coverHeight}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain p-3"
                      />
                    )}
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary">
                        {campaign.category}
                      </span>
                      <span className="text-xs font-mono text-text-primary px-2 py-0.5 rounded bg-bg-primary border border-white/[0.1]">
                        {campaign.projectLabel}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-text-primary mb-2">{campaign.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-grow">
                      {campaign.overview}
                    </p>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <Link
                        to={`/services/social-media-management#${campaign.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary hover:text-accent-secondary transition-colors"
                      >
                        View {campaign.assets.length} Campaign Designs <ArrowRight size={15} />
                      </Link>
                      <span className="text-xs font-mono text-text-secondary">
                        {campaign.platforms.join(' · ')}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {showVideoSection && (
        <section className="py-16 lg:py-24 border-b border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-2">
                  Service 05 — Motion &amp; Video
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
                  Video Production, Reels &amp; Logo Animation
                </h2>
              </div>
              <Link
                to="/services/video-production"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-secondary hover:text-text-primary transition-colors shrink-0"
              >
                Filter All {resolvedVideos.length} Videos <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resolvedVideos.map((video) => (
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
      )}

      <FinalCTA
        headline="Have a Similar Product or Campaign in Mind?"
        supportingText="Tell us about your software, social media, or video goals and we will outline a clear scope."
        primaryLabel="Start a Project"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />

      <VideoGalleryModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
};
