import defaultManifest from './mediaManifest.json';
import { SITE_CONFIG } from './siteConfig';

const rawBlobBaseUrl = (import.meta.env.VITE_BLOB_PUBLIC_BASE_URL || '').trim().replace(/\/+$/, '');
const safeBlobBaseUrl = rawBlobBaseUrl.startsWith('https://') ? rawBlobBaseUrl : null;

export function isSafeMediaUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) {
    return !trimmed.startsWith('//') && !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function formatDurationLabel(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) {
    return null;
  }
  const rounded = Math.round(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = String(rounded % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function resolveMediaAsset(assetDef, manifest = defaultManifest) {
  const entry = manifest?.assets?.[assetDef.id] || null;
  const candidateUrl =
    entry?.url || (safeBlobBaseUrl && assetDef.blobPath ? `${safeBlobBaseUrl}/${assetDef.blobPath}` : null);
  const safeUrl = isSafeMediaUrl(candidateUrl) ? candidateUrl : null;

  return {
    id: assetDef.id,
    blobPath: assetDef.blobPath,
    url: safeUrl,
    ready: Boolean(safeUrl),
    contentType: entry?.contentType || assetDef.contentType,
    width: entry?.width ?? assetDef.width,
    height: entry?.height ?? assetDef.height,
    aspectRatio: entry?.aspectRatio || assetDef.aspectRatio,
    durationSeconds: entry?.durationSeconds ?? assetDef.durationSeconds ?? null,
    sizeBytes: entry?.sizeBytes ?? null,
  };
}

export function resolveVideoWithPoster(videoItem, manifest = defaultManifest) {
  const video = resolveMediaAsset(videoItem, manifest);
  const posterEntry = manifest?.assets?.[videoItem.posterId] || null;
  const posterCandidate =
    posterEntry?.url ||
    (safeBlobBaseUrl && videoItem.posterBlobPath
      ? `${safeBlobBaseUrl}/${videoItem.posterBlobPath}`
      : null);
  const posterUrl = isSafeMediaUrl(posterCandidate) ? posterCandidate : null;

  return {
    ...videoItem,
    videoUrl: video.url,
    posterUrl,
    ready: Boolean(video.url && posterUrl),
    width: video.width,
    height: video.height,
    durationSeconds: video.durationSeconds,
    durationLabel: formatDurationLabel(video.durationSeconds),
  };
}

export const SOCIAL_MEDIA_CAMPAIGNS = [
  {
    id: 'glamora-beauty-salon',
    slug: 'glamora-beauty-salon',
    title: 'Glamora Beauty Salon Campaign',
    category: 'Social Media Management',
    projectLabel: 'Concept Project',
    platforms: ['Instagram', 'Facebook'],
    isConcept: true,
    overview:
      'A cohesive beauty and salon social campaign pairing warm editorial typography with service-specific feed posts, package offer boards, and vertical 9:16 Stories designed for Instagram and Facebook.',
    note: 'Concept campaign demonstrating brand introduction posts, treatment promotions, offer boards, and 9:16 story formats.',
    coverAssetId: 'social-glamora-elegance-intro',
    assets: [
      {
        id: 'social-glamora-elegance-intro',
        title: 'Brand Introduction — Your Beauty, Our Expertise',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/elegance-intro.webp',
        contentType: 'image/webp',
        width: 1199,
        height: 1312,
        aspectRatio: '9:10',
        placement: 'Feed Intro',
        alt: 'Glamora Beauty Salon brand introduction post showcasing Hair, Beauty, Skin, and Bridal services',
      },
      {
        id: 'social-glamora-haircare-experience',
        title: 'Elegant Haircare Experience',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/elegant-haircare-experience.webp',
        contentType: 'image/webp',
        width: 1254,
        height: 1254,
        aspectRatio: '1:1',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon square feed post highlighting salon haircare services',
      },
      {
        id: 'social-glamora-hair-styling',
        title: 'Hair Styling Services',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/hair-styling-services.webp',
        contentType: 'image/webp',
        width: 1122,
        height: 1402,
        aspectRatio: '4:5',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon 4:5 portrait design promoting haircut, styling, and treatment services',
      },
      {
        id: 'social-glamora-facial-treatments',
        title: 'Facial & Skin Care Treatments',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/facial-treatments.webp',
        contentType: 'image/webp',
        width: 1122,
        height: 1402,
        aspectRatio: '4:5',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon facial and skin care promotional graphic',
      },
      {
        id: 'social-glamora-hair-colouring',
        title: 'Hair Coloring, Highlights & Balayage',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/hair-colouring-services.webp',
        contentType: 'image/webp',
        width: 1122,
        height: 1402,
        aspectRatio: '4:5',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon portrait promo for hair color, highlights, and balayage',
      },
      {
        id: 'social-glamora-manicure-pedicure',
        title: 'Manicure & Pedicure Elegance',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/manicure-pedicure-elegance.webp',
        contentType: 'image/webp',
        width: 1254,
        height: 1254,
        aspectRatio: '1:1',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon square promo featuring manicure, pedicure, and nail art offers',
      },
      {
        id: 'social-glamora-bridal-party',
        title: 'Bridal & Party Makeup',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/bridal-and-party-beauty.webp',
        contentType: 'image/webp',
        width: 1122,
        height: 1402,
        aspectRatio: '4:5',
        placement: 'Feed Post',
        alt: 'Glamora Beauty Salon bridal and party makeup campaign design',
      },
      {
        id: 'social-glamora-special-offers-board',
        title: 'Limited-Time Packages Offer Board',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/special-offers-packages.webp',
        contentType: 'image/webp',
        width: 1199,
        height: 1312,
        aspectRatio: '9:10',
        placement: 'Promotional Offer',
        alt: 'Glamora Beauty Salon promotional board showcasing discounted beauty packages',
      },
      {
        id: 'social-glamora-story-hair-botox',
        title: 'New Service Story — Hair Botox Treatment',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/story-hair-botox-treatment.webp',
        contentType: 'image/webp',
        width: 941,
        height: 1672,
        aspectRatio: '9:16',
        placement: 'Story (9:16)',
        alt: 'Glamora Beauty Salon 9:16 story graphic introducing Hair Botox treatment',
      },
      {
        id: 'social-glamora-story-special-offer',
        title: 'Special Offer Story — Limited-Time Packages',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/story-special-offer.webp',
        contentType: 'image/webp',
        width: 941,
        height: 1672,
        aspectRatio: '9:16',
        placement: 'Story (9:16)',
        alt: 'Glamora Beauty Salon 9:16 vertical story highlighting package discounts',
      },
      {
        id: 'social-glamora-story-hair-rebonding',
        title: 'Service Spotlight Story — Hair Rebonding',
        blobPath: 'portfolio/v1/social/glamora-beauty-salon/story-hair-rebonding-spotlight.webp',
        contentType: 'image/webp',
        width: 941,
        height: 1672,
        aspectRatio: '9:16',
        placement: 'Story (9:16)',
        alt: 'Glamora Beauty Salon 9:16 service spotlight story for hair rebonding treatments',
      },
    ],
  },
  {
    id: 'the-garden-restaurant',
    slug: 'the-garden-restaurant',
    title: 'The Garden Restaurant Campaign',
    category: 'Social Media Management',
    projectLabel: 'Concept Project',
    platforms: ['Instagram', 'Facebook'],
    isConcept: true,
    overview:
      'A dedicated restaurant social campaign combining bold dish spotlights, A/B layout variations, combo promotions, and daily-special 9:16 story graphics for food & beverage marketing.',
    note: 'Concept hospitality social campaign featuring signature dish feed posts, A/B layout variants, combo promotions, and 9:16 stories.',
    coverAssetId: 'social-garden-chicken-platter',
    assets: [
      {
        id: 'social-garden-chicken-platter',
        title: 'Signature Dish — Grilled Chicken Platter',
        blobPath: 'portfolio/v1/social/restaurant-campaign/grilled-chicken-garden-platter.webp',
        contentType: 'image/webp',
        width: 1254,
        height: 1254,
        aspectRatio: '1:1',
        placement: 'Feed Post',
        alt: 'The Garden Restaurant square promotional post for Grilled Chicken Platter',
      },
      {
        id: 'social-garden-chicken-platter-promo',
        title: "Signature Dish Variant — Chef's Pick Framed Layout",
        blobPath: 'portfolio/v1/social/restaurant-campaign/grilled-chicken-platter-promo.webp',
        contentType: 'image/webp',
        width: 1254,
        height: 1254,
        aspectRatio: '1:1',
        placement: 'Feed Post (Variant B)',
        alt: 'The Garden Restaurant framed variant post featuring Chef Pick Grilled Chicken Platter',
      },
      {
        id: 'social-garden-combo-deal',
        title: 'Special Offer — Burger Combo Deal',
        blobPath: 'portfolio/v1/social/restaurant-campaign/combo-deal.webp',
        contentType: 'image/webp',
        width: 1254,
        height: 1254,
        aspectRatio: '1:1',
        placement: 'Promotional Offer',
        alt: 'The Garden Restaurant square feed promo offering 20% off Burger, Fries, and Drink combo',
      },
      {
        id: 'social-garden-story-burger-combo',
        title: 'Combo Offer Story — Burger + Fries + Drink',
        blobPath: 'portfolio/v1/social/restaurant-campaign/story-burger-combo-deal.webp',
        contentType: 'image/webp',
        width: 941,
        height: 1672,
        aspectRatio: '9:16',
        placement: 'Story (9:16)',
        alt: 'The Garden Restaurant 9:16 vertical story promoting the Burger Combo Deal',
      },
      {
        id: 'social-garden-story-daily-special',
        title: 'Daily Special Story — Grilled Chicken Bowl',
        blobPath: 'portfolio/v1/social/restaurant-campaign/story-daily-special.webp',
        contentType: 'image/webp',
        width: 941,
        height: 1672,
        aspectRatio: '9:16',
        placement: 'Story (9:16)',
        alt: 'The Garden Restaurant 9:16 daily special story featuring Grilled Chicken Bowl',
      },
    ],
  },
];

export const VIDEO_PORTFOLIO_ITEMS = [
  {
    id: 'video-logo-showreel-master',
    posterId: 'poster-logo-showreel-master',
    title: 'Portfolio Showreel — Motion & Brand Identity',
    category: 'Logo Animation',
    categories: ['Logo Animation', 'Motion Graphics'],
    featuredShowreel: true,
    description:
      'Consolidated motion design and brand animation showreel highlighting typography timing, kinetic reveals, and clean studio compositing.',
    blobPath: 'portfolio/v1/logo-animation/portfolio-showreel-master.mp4',
    posterBlobPath: 'portfolio/v1/posters/portfolio-showreel-master.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 30.02,
    alt: 'Motion graphics and logo animation portfolio showreel preview',
  },
  {
    id: 'video-logo-ember-reveal',
    posterId: 'poster-logo-ember-reveal',
    title: 'Ember Restaurant Logo Reveal',
    category: 'Logo Animation',
    categories: ['Logo Animation', 'Motion Graphics'],
    description:
      'Focused 5-second illuminated brand mark reveal designed for video intros, commercial end-cards, and hospitality identity bumpers.',
    blobPath: 'portfolio/v1/logo-animation/restaurant-ember-logo-reveal.mp4',
    posterBlobPath: 'portfolio/v1/posters/restaurant-ember-logo-reveal.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 5.01,
    alt: 'Ember Restaurant animated brand logo reveal video preview',
  },
  {
    id: 'video-logo-ember-promo',
    posterId: 'poster-logo-ember-promo',
    title: 'Ember Restaurant Promotional Video',
    category: 'Motion Graphics',
    categories: ['Motion Graphics', 'Commercials', 'Logo Animation'],
    description:
      'Hospitality promotional motion piece pairing animated titles, culinary highlights, and Ember brand lockups.',
    blobPath: 'portfolio/v1/logo-animation/restaurant-ember-promo.mp4',
    posterBlobPath: 'portfolio/v1/posters/restaurant-ember-promo.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 18.0,
    alt: 'Ember Restaurant animated promotional commercial preview',
  },
  {
    id: 'video-ai-nexstock-ad',
    posterId: 'poster-ai-nexstock-ad',
    title: 'NexStock AI Video Advertisement',
    category: 'AI Videos',
    categories: ['AI Videos', 'Product / SaaS Videos', 'Commercials'],
    description:
      'AI-assisted software promotional video showcasing the NexStock multi-branch ERP, inventory, and point-of-sale SaaS platform.',
    blobPath: 'portfolio/v1/videos/ai-nexstock-youtube-ad.mp4',
    posterBlobPath: 'portfolio/v1/posters/ai-nexstock-youtube-ad.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 42.77,
    alt: 'NexStock AI-assisted SaaS promotional video ad preview',
  },
  {
    id: 'video-edit-comparison-10vs50',
    posterId: 'poster-edit-comparison-10vs50',
    title: 'Editing Comparison Video ($10 vs $50 Tier)',
    category: 'Video Editing',
    categories: ['Video Editing', 'Motion Graphics'],
    description:
      'Side-by-side editing breakdown comparing basic raw cuts against dynamic pacing, callouts, b-roll layering, and sound design.',
    blobPath: 'portfolio/v1/videos/edit-comparison-10vs50-eric.mp4',
    posterBlobPath: 'portfolio/v1/posters/edit-comparison-10vs50-eric.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 33.47,
    alt: 'Side-by-side comparison demonstrating pacing, sound, and motion polish',
  },
  {
    id: 'video-edit-pro-eric-masterclass',
    posterId: 'poster-edit-pro-eric-masterclass',
    title: 'Professional Editing Showcase — Masterclass Cut',
    category: 'Video Editing',
    categories: ['Video Editing'],
    description:
      'Polished talking-head and masterclass edit combining clean motion graphics, chapter emphasis, and tight audio rhythm.',
    blobPath: 'portfolio/v1/videos/edit-pro-eric-masterclass.mp4',
    posterBlobPath: 'portfolio/v1/posters/edit-pro-eric-masterclass.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 33.47,
    alt: 'High-retention creator masterclass video edit preview',
  },
  {
    id: 'video-edit-podcast-mixed-media',
    posterId: 'poster-edit-podcast-mixed-media',
    title: 'Podcast Mixed-Media Edit',
    category: 'Video Editing',
    categories: ['Video Editing', 'Motion Graphics'],
    description:
      'Widescreen podcast segment enhanced with mixed-media overlays, kinetic captions, and visual pacing.',
    blobPath: 'portfolio/v1/videos/edit-podcast-mixed-media-pro.mp4',
    posterBlobPath: 'portfolio/v1/posters/edit-podcast-mixed-media-pro.webp',
    contentType: 'video/mp4',
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    durationSeconds: 39.51,
    alt: 'Mixed-media widescreen podcast editing showcase',
  },
  {
    id: 'video-edit-podcast-raw-vs-edited-reel',
    posterId: 'poster-edit-podcast-raw-vs-edited-reel',
    title: 'Raw vs Edited Podcast Reel',
    category: 'Reels',
    categories: ['Reels', 'Video Editing'],
    description:
      '9:16 vertical short-form comparison showing raw podcast camera footage transformed into a captioned, high-engagement Reel.',
    blobPath: 'portfolio/v1/videos/edit-podcast-raw-vs-edited-reel.mp4',
    posterBlobPath: 'portfolio/v1/posters/edit-podcast-raw-vs-edited-reel.webp',
    contentType: 'video/mp4',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    durationSeconds: 39.51,
    alt: '9:16 vertical reel showing raw clip vs edited short-form output',
  },
  {
    id: 'video-commercial-elora-salon',
    posterId: 'poster-commercial-elora-salon',
    title: 'ELORA Luxury Hair Studio Commercial',
    category: 'Commercials',
    categories: ['Commercials', 'Reels', 'AI Videos'],
    description:
      'Dedicated 9:16 luxury beauty commercial concept produced for ELORA Luxury Hair Studio with vertical-first cinematography and pacing.',
    blobPath: 'portfolio/v1/videos/commercial-elora-luxury-hair-studio.mp4',
    posterBlobPath: 'portfolio/v1/posters/commercial-elora-luxury-hair-studio.webp',
    contentType: 'video/mp4',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    durationSeconds: 22.02,
    alt: 'ELORA Luxury Hair Studio 9:16 vertical promotional commercial video preview',
  },
  {
    id: 'video-commercial-aurelia-restaurant',
    posterId: 'poster-commercial-aurelia-restaurant',
    title: 'AURELIA Restaurant Commercial',
    category: 'Commercials',
    categories: ['Commercials', 'Reels', 'AI Videos'],
    description:
      'Dedicated 9:16 culinary commercial spot produced for AURELIA featuring atmospheric food visuals and vertical Reel framing.',
    blobPath: 'portfolio/v1/videos/commercial-aurelia-restaurant.mp4',
    posterBlobPath: 'portfolio/v1/posters/commercial-aurelia-restaurant.webp',
    contentType: 'video/mp4',
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    durationSeconds: 28.5,
    alt: 'AURELIA culinary 9:16 vertical promotional commercial video preview',
  },
];

export const VIDEO_FILTER_CATEGORIES = [
  'All',
  'Reels',
  'Commercials',
  'AI Videos',
  'Motion Graphics',
  'Logo Animation',
  'Video Editing',
  'Product / SaaS Videos',
];

export const BLOB_MEDIA_STORE = {
  storeName: defaultManifest.storeName || 'auraweb-portfolio-media',
  canonicalHostHint: SITE_CONFIG.domain,
};
