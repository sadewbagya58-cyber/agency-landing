export const SERVICE_PILLARS = [
  {
    id: 'business-websites',
    number: '01',
    iconName: 'globe',
    title: 'Business Website Development',
    inquiryValue: 'Business Website Development',
    shortDescription:
      'Professional digital experiences that establish credibility, communicate value, and convert visitors into customers.',
    overview:
      'We design and engineer fast, responsive, and search-ready websites tailored to how modern buyers evaluate service and commerce businesses. Every build prioritizes clear messaging hierarchy, reliable performance, and clean maintainability.',
    capabilities: [
      'Corporate Websites',
      'Landing Pages',
      'E-commerce Platforms',
      'Website Redesign',
      'Performance & SEO Foundations',
    ],
    businessProblems: [
      'Outdated or template-heavy websites that undermine credibility with international buyers.',
      'Slow page loads, inconsistent mobile layouts, and weak technical SEO foundations.',
      'Unclear user journeys that fail to guide visitors toward qualified inquiries or purchases.',
    ],
    useCases: [
      'B2B service company websites and multi-page product showcases',
      'Custom direct-to-consumer and bulk/MOQ e-commerce storefronts',
      'High-intent campaign landing pages and full site modernizations',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'custom-web-apps',
    number: '02',
    iconName: 'layers',
    title: 'Custom Web Application Development',
    inquiryValue: 'Custom Web Application',
    shortDescription:
      'Purpose-built business applications that simplify operations, improve workflows, and connect business processes.',
    overview:
      'Off-the-shelf tools rarely match real operational workflows across inventory, retail counters, purchasing, or fulfillment. We engineer custom web and cross-platform business applications built around your exact domain rules, permissions, and reporting needs.',
    capabilities: [
      'ERP & Management Systems',
      'POS Applications',
      'Inventory Management',
      'Business Automation',
      'API Integrations',
      'Admin Dashboards',
    ],
    businessProblems: [
      'Disconnected spreadsheets and manual data entry across branches, warehouses, and counters.',
      'Lack of auditable inventory tracking, role-based access control, or real-time operational visibility.',
      'Fragile workflows that stall when internet connectivity drops or teams expand.',
    ],
    useCases: [
      'Multi-branch inventory, purchasing, GRN, and shift-gated POS systems',
      'Internal operations portals, workflow automation, and executive reporting dashboards',
      'Third-party payment, shipping, maps, and accounting API integrations',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Fastify', 'PostgreSQL', 'SQLite', 'Tauri'],
  },
  {
    id: 'saas-platforms',
    number: '03',
    iconName: 'cloud',
    title: 'SaaS Platform Development',
    inquiryValue: 'SaaS Platform Development',
    shortDescription:
      'Scalable cloud-based software platforms engineered for multiple customers, reliable operations, and long-term growth.',
    overview:
      'Building software-as-a-service requires sound database isolation, clean domain modeling, and predictable multi-tenant security from day one. We partner with founders and product teams to architect and ship SaaS products built to evolve.',
    capabilities: [
      'Multi-tenant Architecture',
      'Subscription-based Platforms',
      'SaaS Dashboards',
      'Authentication & Authorization',
      'Database Architecture',
      'Cloud Deployment',
    ],
    businessProblems: [
      'Early prototypes that break when onboarding multiple organizations, branches, or staff roles.',
      'Weak tenant isolation or ad-hoc permission checks creating security and maintenance risks.',
      'Tight coupling that slows down shipping new product modules and customer-requested features.',
    ],
    useCases: [
      'Multi-tenant vertical SaaS platforms (hospitality, retail, B2B operations)',
      'Role-based workspaces for admins, staff, operators, and end customers',
      'Subscription-ready web platforms with tenant onboarding and audit trails',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Vercel'],
  },
];
