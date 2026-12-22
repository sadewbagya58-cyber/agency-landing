import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { FaFacebook, FaInstagram, FaTiktok } from 'react-icons/fa';
import {
  ArrowRight,
  Calendar,
  Check,
  Layers,
  MessageSquare,
  Sparkles,
  ZoomIn,
} from 'lucide-react';
import { CREATIVE_SERVICE_PILLARS } from '../data/services';
import { SOCIAL_MEDIA_CAMPAIGNS, resolveMediaAsset } from '../data/mediaPortfolio';
import { FinalCTA } from '../components/FinalCTA';
import { ImageLightboxModal } from '../components/ImageLightboxModal';
import { ServiceRelatedNav } from '../components/ServiceRelatedNav';
import { usePageMeta } from '../hooks/usePageMeta';
import { fadeInUp, staggerContainer } from '../utils/animations';

const PLATFORM_META = [
  { name: 'Instagram', Icon: FaInstagram, detail: 'Feed posts (1:1 & 4:5), Carousels & 9:16 Stories' },
  { name: 'Facebook', Icon: FaFacebook, detail: 'Brand pages, promotional campaigns & offer boards' },
  { name: 'TikTok', Icon: FaTiktok, detail: 'Vertical brand creatives & short-form campaign alignment' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Business Understanding',
    description: 'Review your offerings, target customers, tone of voice, and current social channels.',
  },
  {
    step: '02',
    title: 'Content Planning',
    description: 'Organize campaign themes, promotional offers, and visual formats per platform.',
  },
  {
    step: '03',
    title: 'Design Creation',
    description: 'Produce consistent, brand-aligned posts, Stories, and promotional graphics.',
  },
  {
    step: '04',
    title: 'Client Review',
    description: 'Share campaign layouts cleanly for feedback, copy refinements, and sign-off.',
  },
  {
    step: '05',
    title: 'Publishing & Delivery',
    description:
      'Deliver final platform-ready assets or manage scheduled publishing based on your agreed scope.',
  },
];

function CreativeCard({ asset, isStory = false, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="surface-card rounded-2xl overflow-hidden text-left group hover:bg-surface-hover hover:border-white/15 transition-colors flex flex-col w-full"
    >
      <div
        className={
          isStory
            ? 'relative aspect-[9/16] w-full bg-bg-primary border-b border-white/[0.08] overflow-hidden'
            : 'relative aspect-[4/5] w-full bg-bg-primary border-b border-white/[0.08] overflow-hidden flex items-center justify-center'
        }
      >
        {asset.url ? (
          <img
            src={asset.url}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            loading="lazy"
            decoding="async"
            className={
              isStory
                ? 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]'
                : 'w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]'
            }
          />
        ) : (
          <div className="p-6 text-center text-xs text-text-secondary">Image unavailable</div>
        )}

        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-bg-primary/85 border border-white/10 text-text-primary inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ZoomIn size={15} />
        </span>
      </div>

      <div className="p-4 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-accent-secondary">
          <span>{asset.placement}</span>
          <span className="text-text-secondary">{asset.aspectRatio}</span>
        </div>
        <h4 className="text-sm font-semibold text-text-primary leading-snug">{asset.title}</h4>
      </div>
    </button>
  );
}

export const SocialMediaServicePage = () => {
  const service = CREATIVE_SERVICE_PILLARS.find((item) => item.id === 'social-media-management');
  const [lightboxState, setLightboxState] = useState({ items: [], index: -1 });

  const campaigns = useMemo(
    () =>
      SOCIAL_MEDIA_CAMPAIGNS.map((campaign) => {
        const resolvedAssets = campaign.assets.map((asset) => {
          const resolved = resolveMediaAsset(asset);
          return { ...asset, url: resolved.url, ready: resolved.ready };
        });
        return {
          ...campaign,
          feedAssets: resolvedAssets.filter((item) => !item.placement.startsWith('Story')),
          storyAssets: resolvedAssets.filter((item) => item.placement.startsWith('Story')),
          allAssets: resolvedAssets,
        };
      }),
    []
  );

  const coverAsset = campaigns[0]?.allAssets[0]?.url;

  usePageMeta({
    title: 'Social Media Management | AuraWeb Digital Agency',
    description:
      'Build a stronger social presence with strategic content planning, platform-ready social media designs, Stories, and optional account management across Instagram, Facebook, and TikTok.',
    path: '/services/social-media-management',
    ogImage: coverAsset || undefined,
  });

  const contactHref = `/contact?service=${encodeURIComponent(service.inquiryValue)}`;

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08] bg-engineering-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary">
                Service {service.number}
              </span>
              <span className="text-white/20">/</span>
              <span className="text-xs font-mono text-text-secondary">
                Instagram · Facebook · TikTok
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight mb-5">
              Social Media Management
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
                href="#social-portfolio"
                className="inline-flex items-center justify-center gap-2 bg-surface hover:bg-surface-hover text-text-primary border border-white/[0.12] px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                View Campaign Designs
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Platforms */}
      <section className="py-12 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PLATFORM_META.map((platform) => {
              const PlatformIcon = platform.Icon;
              return (
                <div
                  key={platform.name}
                  className="surface-card rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent-primary/15 border border-accent-primary/30 text-accent-secondary flex items-center justify-center shrink-0">
                    <PlatformIcon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-text-primary mb-1">{platform.name}</h2>
                    <p className="text-sm text-text-secondary leading-relaxed">{platform.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Included & Client Deliverables */}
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
              Scope &amp; Services Included
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
              Content Creation &amp; Social Support
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-7">
              Content creation packages focus on ready-to-publish visual campaigns and planning.
              Full publishing and ongoing account management are available as an optional scope
              depending on your workflow.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Layers,
                  title: 'Social Media Post Design',
                  desc: 'Brand-aligned feed visuals tailored in 1:1 square and 4:5 portrait ratios.',
                },
                {
                  icon: Sparkles,
                  title: 'Instagram Stories Design',
                  desc: 'Vertical 9:16 story layouts for new service launches, spotlights, and offers.',
                },
                {
                  icon: Calendar,
                  title: 'Promotional Campaign Designs',
                  desc: 'Coordinated multi-asset creatives for seasonal promos, combos, and packages.',
                },
                {
                  icon: MessageSquare,
                  title: 'Content Planning & Creation',
                  desc: 'Structured visual themes, offer messaging, and creative campaign direction.',
                },
                {
                  icon: Check,
                  title: 'Social Media Content Creation',
                  desc: 'Consistent typography, clean layouts, and platform-appropriate sizing.',
                },
                {
                  icon: ArrowRight,
                  title: 'Social Media Account Management',
                  desc: 'Optional ongoing scheduling, publishing coordination, and page support by agreed scope.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-bg-primary/80 border border-white/[0.08] p-4"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <Icon size={16} className="text-accent-secondary shrink-0" />
                      <h3 className="text-sm font-bold text-text-primary">{item.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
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
              <h2 className="text-2xl font-bold text-text-primary mb-5">What Clients Receive</h2>
              <ul className="space-y-3.5 mb-8">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-text-primary/90">
                    <Check size={16} className="text-accent-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-bg-primary/90 border border-white/[0.08] p-5">
              <h3 className="text-sm font-bold text-text-primary mb-1.5">
                Custom Scope &amp; Monthly Support
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4">
                Every business has a different publishing cadence and campaign volume. Share your
                channels and goals for a tailored proposal.
              </p>
              <Link
                to={contactHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent-primary hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors"
              >
                Discuss Your Project <ArrowRight size={15} />
              </Link>
            </div>
          </m.div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section id="social-portfolio" className="py-16 lg:py-24 border-b border-white/[0.08] bg-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Portfolio Showcase
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight mb-3">
              Social Media Campaign Designs
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Concept campaigns demonstrating visual consistency across feed posts, promotional offer
              boards, and 9:16 vertical Stories. Click any design to inspect full details.
            </p>
          </div>

          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              id={campaign.slug}
              className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10 scroll-mt-24 space-y-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-accent-secondary px-2.5 py-1 rounded-md bg-accent-primary/15 border border-accent-primary/30">
                      {campaign.category}
                    </span>
                    <span className="text-xs font-mono text-text-primary px-2.5 py-1 rounded-md bg-bg-primary border border-white/[0.12]">
                      {campaign.projectLabel}
                    </span>
                    {campaign.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="text-xs font-mono text-text-secondary px-2.5 py-1 rounded-md bg-bg-primary border border-white/[0.08]"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
                    {campaign.title}
                  </h3>
                  <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                    {campaign.overview}
                  </p>
                </div>

                <span className="text-xs font-mono text-text-secondary shrink-0">
                  {campaign.allAssets.length} Campaign Designs
                </span>
              </div>

              {/* Feed Posts & Offers */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-4">
                  Feed Posts &amp; Promotional Graphics ({campaign.feedAssets.length})
                </h4>
                <m.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  variants={staggerContainer}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                >
                  {campaign.feedAssets.map((asset) => (
                    <CreativeCard
                      key={asset.id}
                      asset={asset}
                      onOpen={() =>
                        setLightboxState({
                          items: campaign.allAssets,
                          index: campaign.allAssets.findIndex((item) => item.id === asset.id),
                        })
                      }
                    />
                  ))}
                </m.div>
              </div>

              {/* Stories 9:16 */}
              {campaign.storyAssets.length > 0 && (
                <div className="pt-4 border-t border-white/[0.08]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-accent-secondary mb-4">
                    Vertical Story Formats — 9:16 ({campaign.storyAssets.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl">
                    {campaign.storyAssets.map((asset) => (
                      <CreativeCard
                        key={asset.id}
                        asset={asset}
                        isStory
                        onOpen={() =>
                          setLightboxState({
                            items: campaign.allAssets,
                            index: campaign.allAssets.findIndex((item) => item.id === asset.id),
                          })
                        }
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent-secondary mb-3">
              Our Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              From Brand Direction to Ready-to-Publish Creatives.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((item) => (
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

      <ServiceRelatedNav currentId="social-media-management" />

      <FinalCTA
        headline="Ready to Elevate Your Social Presence?"
        supportingText="Share your channels, visual goals, and target platforms to request a tailored social media scope."
        primaryLabel="Request a Custom Quote"
        primaryTo={contactHref}
        secondaryLabel="Start a Project"
        secondaryTo={contactHref}
      />

      <ImageLightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: -1 })}
        onSelectIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
      />
    </>
  );
};
