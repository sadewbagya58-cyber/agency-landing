import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

function upsertMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Updates per-route document title, meta description, canonical URL, and Open Graph / Twitter metadata.
 */
export function usePageMeta({ title, description, path = '/', ogImage = SITE_CONFIG.assets.ogImage }) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.brandName)
      ? title
      : `${title} | ${SITE_CONFIG.brandFullName}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${path === '/' ? '/' : path}`;
    const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.domain}${ogImage}`;

    document.title = fullTitle;
    upsertCanonical(canonicalUrl);

    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', absoluteOgImage);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteOgImage);
  }, [title, description, path, ogImage]);
}
