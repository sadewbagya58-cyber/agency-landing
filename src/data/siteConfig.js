const rawDiscoveryUrl = (import.meta.env.VITE_DISCOVERY_CALL_URL || '').trim();
const safeDiscoveryUrl = rawDiscoveryUrl.startsWith('https://') ? rawDiscoveryUrl : null;

export const SITE_CONFIG = {
  brandName: 'AuraWeb',
  brandFullName: 'AuraWeb Digital Agency',
  positioning: 'Digital Product & Software Engineering Agency',
  tagline: 'We Build Digital Experiences That Drive Business Growth.',
  footerSummary:
    'Digital Product & Software Engineering Agency building business websites, custom web applications, and scalable SaaS platforms.',
  domain: 'https://auraweb.lk',
  whatsappNumber: '94761434289',
  whatsappDisplay: '+94 76 143 4289',
  whatsappDefaultMessage:
    "Hi AuraWeb Digital Agency, I'd like to discuss a software engineering or web development project.",
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact').trim(),
  turnstileSiteKey: (import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim(),
  discoveryCallUrl: safeDiscoveryUrl,
  buildWhatsAppUrl(customText) {
    const message = customText || this.whatsappDefaultMessage;
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  assets: {
    logo: '/brand/auraweb-logo.svg',
    icon: '/brand/auraweb-icon.svg',
    favicon: '/favicon.svg',
    ogImage: '/og-image.jpg',
    socialShare: '/brand/social-share.jpg',
  },
  social: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sadew-bagya-44b516401?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
    {
      name: 'Dribbble',
      href: 'https://dribbble.com/sadew-bagya',
    },
  ],
};

export const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Services', to: '/services' },
  { name: 'Work', to: '/work' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
];

export const LEGAL_LINKS = [
  { name: 'Privacy Policy', to: '/privacy-policy' },
  { name: 'Terms & Conditions', to: '/terms' },
];
