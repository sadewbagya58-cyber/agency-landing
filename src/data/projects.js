/**
 * AuraWeb Digital Agency — Portfolio & Case Study Data Architecture
 *
 * Strictly contains verified product capabilities, public architecture notes,
 * and genuine captured visuals from live production deployments.
 * Unverified metrics, backend internals, or testimonials are set to null.
 */

export const PROJECTS = [
  {
    id: 'nexstock',
    slug: 'nexstock',
    name: 'NexStock',
    tagline: 'Universal Real-Time Inventory & Multi-Branch Point of Sale',
    category: 'ERP, Inventory & POS Management Platform',
    websiteUrl: 'https://www.getnexstock.com/',
    shortDescription:
      'Multi-tenant inventory, purchasing, and offline-capable multi-branch POS SaaS with an immutable append-only stock ledger, MAC/FIFO valuation, and PostgreSQL Row-Level Security.',
    overview:
      'NexStock is a multi-tenant cloud business management SaaS platform engineered for retail, wholesale, and multi-branch commercial operations. It unifies real-time warehouse stock balances, Purchasing & GRN workflows, batch/FEFO expiry controls, scale-tier Serial Registry tracking, and shift-gated touch POS registers across web PWA and native Windows desktop clients.',
    targetAudience: [
      'Single-counter retail & wholesale stores',
      'Multi-register commercial teams',
      'Multi-branch retail chains and wholesalers',
      'Warehousing operations requiring batch/FEFO and serial tracking',
    ],
    challenge:
      'Retail and wholesale businesses operating across multiple branches struggle with fragmented stock visibility, un-auditable inventory adjustments, inaccurate COGS cost valuation, perishable batch waste, and counter downtime during internet interruptions.',
    solution:
      'Engineered an append-only Stock Movement & Cost Ledger supporting Moving Average Cost (MAC) and FIFO valuation, shift-gated POS registers with opening floats and blind close, 3D RBAC with PostgreSQL Row-Level Security tenant isolation, and offline resilience via IndexedDB PWA sync and a Tauri v2 desktop client backed by embedded SQLite.',
    features: [
      {
        title: 'Inventory & Append-Only Stock Ledger',
        description:
          'Real-time multi-warehouse stock balances with immutable movement history, reversals, waste & loss logging, stock counts, and MAC/FIFO cost valuation.',
      },
      {
        title: 'Shift-Gated Point of Sale (POS)',
        description:
          'Touch POS checkout with opening floats, blind shift close, Cash/Card/Customer Credit/Split Payments, USB/HID & camera barcode scanning, UoM conversion, auto tax groups, and 58mm/80mm thermal or A4 receipts.',
      },
      {
        title: 'Purchasing & GRN Workflows',
        description:
          'End-to-end supplier purchasing, Goods Received Notes (GRN) feeding directly into auditable cost ledger movements, and expense tracking.',
      },
      {
        title: 'Batch / FEFO & Serial Registry',
        description:
          'Batch inventory with expiry alerts and First-Expired, First-Out (FEFO) lot allocation (Growth+), plus individual item Serial Registry tracking (Scale+).',
      },
      {
        title: 'Multi-Branch & Multi-Currency Operations',
        description:
          'Multi-branch & multi-warehouse isolation, inter-branch transfers, Branch P&L, 3D role/branch/warehouse RBAC, and support for 11 store currencies with FX tracking.',
      },
      {
        title: 'Offline-Ready PWA & Desktop Sync',
        description:
          'Service Worker + IndexedDB offline Cash POS on mobile/web (Growth+) and Tauri v2 Windows desktop client with encrypted SQLite storage and conflict quarantine (Scale+).',
      },
    ],
    technologies: [
      'HTML5 / CSS3 / Vanilla JS SPA',
      'Progressive Web App (Service Worker & IndexedDB)',
      'Fastify API',
      'Supabase Auth',
      'PostgreSQL with Row-Level Security (RLS)',
      'Tauri v2 + Embedded SQLite (Desktop)',
      'Vercel & Render',
    ],
    screenshots: [
      {
        src: '/projects/nexstock-thumbnail.webp',
        alt: 'NexStock platform overview and unified multi-branch inventory and POS engine preview',
        caption: 'NexStock Platform Overview & Engine Architecture Preview',
        layout: 'composite',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/nexstock-hero.webp',
        alt: 'NexStock public landing interface showcasing multi-branch POS and inventory capabilities',
        caption: 'Desktop Hero — Universal Inventory & Multi-Branch POS',
        layout: 'desktop',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/nexstock-engine.webp',
        alt: 'NexStock unified multi-branch inventory ledger, MAC/FIFO valuation, and POS engine card',
        caption: 'Core Engine Modules — Stock Ledger, Valuation & Shift-Gated POS',
        layout: 'desktop',
        width: 1280,
        height: 720,
      },
    ],
    thumbnail: '/projects/nexstock-thumbnail.webp',
    thumbnailSm: '/projects/nexstock-thumbnail-sm.webp',
    featured: true,
    status: 'Live (Public Beta / SaaS)',
    verifiedResults: null,
    testimonial: null,
  },
  {
    id: 'wsnexa',
    slug: 'wsnexa',
    name: 'WSNexa',
    tagline: 'Smart Hospitality. Simplified.',
    category: 'Hospitality Management SaaS',
    websiteUrl: 'https://wsnexa.app/',
    shortDescription:
      'Browser-based multi-tenant hospitality operating system uniting contactless QR ordering, digital menus, waiter workspace, kitchen display (KDS), table management, and cashier POS.',
    overview:
      'WSNexa is a multi-tenant Hospitality Operating System built to run restaurant, cafe, bar, and hotel dining operations directly in modern mobile and desktop browsers without requiring proprietary terminal hardware or app downloads. It connects guest QR ordering, floor service, kitchen preparation, cashier settlement, and recipe BOM inventory in real time.',
    targetAudience: [
      'Independent cafes, bakeries, and bistros',
      'Full-service restaurants, bars, and hotel dining outlets',
      'Multi-branch hospitality groups, resorts, food courts, and cloud kitchens',
    ],
    challenge:
      'Hospitality venues often suffer from misplaced paper or verbal orders, slow communication between floor staff and kitchen teams, fake or off-site QR orders, unaccounted ingredient waste, and rigid hardware lock-in.',
    solution:
      'Architected a unified real-time browser SaaS platform with instant state synchronization across Guest QR Menus, Waiter Workspace, Kitchen Display System (KDS), and Cashier POS—secured with PostgreSQL Row-Level Security, branch/service-area RBAC, encrypted QR tokens, table PINs, and GPS geofencing.',
    features: [
      {
        title: 'Digital Menu & Contactless QR Ordering',
        description:
          'Instant menu price & availability updates, modifier option groups, printable table QR cards, guest cart caching, table security PINs, and GPS geofencing anti-fake validation.',
      },
      {
        title: 'Waiter Workspace & Table Management',
        description:
          'Visual floor and service-area layouts (dining halls, rooftop bars, lounges), area-scoped waiter order entry, pending guest order approval, and guest call handling.',
      },
      {
        title: 'Kitchen Display System (KDS)',
        description:
          'Real-time ticket routing, preparation timers, item modifiers and prep notes, stage progression, item completion updates, and audio cancellation alerts.',
      },
      {
        title: 'Cashier POS & Payment Settlement',
        description:
          'Counter order entry, bill generation, cash and card settlements, multi-payment and cash drawer reconciliation, validated refunds, and receipt printing.',
      },
      {
        title: 'Multi-Tenant Security & Audit Governance',
        description:
          'Multi-tenant PostgreSQL RLS isolation, multi-branch and multi-department hierarchy, granular Staff & Permissions RBAC, and immutable audit logs for high-impact actions.',
      },
      {
        title: 'Recipe BOM Inventory & Venue Discovery',
        description:
          'Bill of Materials (BOM) ingredient deduction, stock reversal, food waste logging, sales/cancellation analytics, and public venue discovery with Google Maps integration.',
      },
    ],
    technologies: [
      'Next.js (App Router + Turbopack)',
      'React',
      'Tailwind CSS v4',
      'PostgreSQL with Row-Level Security (RLS)',
      'Supabase Storage',
      'JWT Multi-Tenant Auth & RBAC',
      'Google Maps Places API',
      'Progressive Web App (Manifest)',
    ],
    screenshots: [
      {
        src: '/projects/wsnexa-thumbnail.webp',
        alt: 'WSNexa hospitality operating system hero and connected operations suite',
        caption: 'WSNexa Hospitality OS — Connected Venue Operations',
        layout: 'composite',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/wsnexa-hero.webp',
        alt: 'WSNexa public homepage hero section',
        caption: 'Desktop Hero — Smart Hospitality. Simplified.',
        layout: 'desktop',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/wsnexa-modules.webp',
        alt: 'WSNexa platform module cards for Live Orders Queue, Digital Menu, QR Ordering, Waiter Workspace, KDS, and Cashier POS',
        caption: 'Connected Modules — ORD, MNU, QRC, WTR, KDS & POS',
        layout: 'desktop',
        width: 1280,
        height: 720,
      },
    ],
    thumbnail: '/projects/wsnexa-thumbnail.webp',
    thumbnailSm: '/projects/wsnexa-thumbnail-sm.webp',
    featured: true,
    status: 'Live (Pre-Commercial Evaluation)',
    verifiedResults: null,
    testimonial: null,
  },
  {
    id: 'kl-lanka-natural',
    slug: 'kllankanatural',
    name: 'KL Lanka Natural',
    tagline: 'Multi-Category Online Marketplace with Global Delivery',
    category: 'E-commerce & Business Website',
    websiteUrl: 'https://kllankanatural.com/',
    shortDescription:
      'Full-stack Next.js e-commerce storefront priced in USD with multi-category product catalog, MOQ rules, custom portrait photo-upload ordering, wishlist, and Google OAuth checkout flow.',
    overview:
      'KL Lanka Natural is a custom-built multi-category e-commerce storefront serving domestic and international customers with USD-denominated pricing and island-wide plus international (including Europe) delivery support. The platform pairs a clean category-driven catalog with account authentication, wishlist management, minimum order quantity (MOQ) logic, and custom personalized order workflows.',
    targetAudience: [
      'Direct-to-consumer and bulk/MOQ buyers of wellness, essential oil, and Ayurvedic products',
      'International customers ordering specialty products and custom handcrafted portrait gifts',
    ],
    challenge:
      'The business needed a custom multi-category e-commerce platform outside rigid SaaS templates—capable of handling both standard retail/MOQ products and custom made-to-order items requiring customer reference photo uploads.',
    solution:
      'Developed a custom Next.js App Router storefront backed by dedicated `/api/*` endpoints for catalog, categories, brands, settings, and auth sessions—supporting keyword & category search, sorting, persistent cart with server-side MOQ enforcement, promo codes, wishlist, and Google Sign-In.',
    features: [
      {
        title: 'Multi-Category Catalog & Search',
        description:
          '29 active products across Ayurvedic & Herbal Products, Beauty & Personal Care Oils, Vitamins & Supplements, Custom Portrait Art, and Fashion Jewelry with keyword search, stock filter, and 7 sort modes.',
      },
      {
        title: 'Product Detail Galleries & Verified Reviews',
        description:
          'Multi-image product gallery with fullscreen/thumbnail controls, stock badges, related products, and moderated verified-purchaser reviews.',
      },
      {
        title: 'MOQ Cart & Custom Order Photo Upload',
        description:
          'Persistent shopping cart with product-level Minimum Order Quantity (MOQ) enforcement, promo code support, and dedicated Custom Portrait ordering with JPEG/PNG/WEBP image upload.',
      },
      {
        title: 'Customer Accounts, Wishlist & Shipping Rules',
        description:
          'Email/password registration, password reset, and Google Sign-In authentication, persistent wishlist, and regional shipping rate calculation for Sri Lanka and International/Europe delivery.',
      },
    ],
    technologies: [
      'Next.js (App Router + Turbopack)',
      'React',
      'Next.js Image Optimization',
      'Custom REST API (`/api/*`)',
      'Google OAuth Sign-In',
      'Schema.org JSON-LD (OnlineStore / WebSite)',
      'Web App Manifest',
    ],
    screenshots: [
      {
        src: '/projects/kllankanatural-thumbnail.webp',
        alt: 'KL Lanka Natural desktop and mobile responsive e-commerce storefront',
        caption: 'Desktop & Mobile Responsive E-commerce Storefront',
        layout: 'composite',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/kllankanatural-desktop.webp',
        alt: 'KL Lanka Natural desktop storefront hero and category navigation',
        caption: 'Desktop Storefront — Search, Categories & Hero',
        layout: 'desktop',
        width: 1280,
        height: 720,
      },
      {
        src: '/projects/kllankanatural-mobile.webp',
        alt: 'KL Lanka Natural mobile responsive storefront view',
        caption: 'Mobile Storefront — Responsive Navigation & Collection Tabs',
        layout: 'mobile',
        width: 640,
        height: 1120,
      },
    ],
    thumbnail: '/projects/kllankanatural-thumbnail.webp',
    thumbnailSm: '/projects/kllankanatural-thumbnail-sm.webp',
    featured: true,
    status: 'Live (Online Storefront)',
    verifiedResults: null,
    testimonial: null,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}
