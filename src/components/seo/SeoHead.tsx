import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  buildStructuredDataGraph,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  getRouteSeo,
  SITE_BRAND,
} from '../../data/seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string): void {
  if (!href) return;
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const configuredSiteUrl =
      typeof import.meta.env.VITE_SITE_URL === 'string' &&
      import.meta.env.VITE_SITE_URL.trim().startsWith('http')
        ? import.meta.env.VITE_SITE_URL.trim().replace(/\/+$/, '')
        : window.location.origin;

    const canonicalUrl = `${configuredSiteUrl}${seo.path === '/' ? '/' : seo.path}`;
    const ogImageUrl = `${configuredSiteUrl}${DEFAULT_OG_IMAGE}`;

    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);
    upsertMeta('name', 'keywords', [seo.primaryKeyword, ...seo.secondaryKeywords].join(', '));

    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', SITE_BRAND);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:alt', DEFAULT_OG_IMAGE_ALT);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', DEFAULT_OG_IMAGE_ALT);

    const gscToken =
      typeof import.meta.env.VITE_GSC_VERIFICATION === 'string'
        ? import.meta.env.VITE_GSC_VERIFICATION.trim()
        : '';
    if (gscToken) {
      upsertMeta('name', 'google-site-verification', gscToken);
    }

    const ldJsonId = 'emi-structured-data';
    let scriptEl = document.getElementById(ldJsonId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = ldJsonId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildStructuredDataGraph(pathname, configuredSiteUrl));
  }, [pathname]);

  return null;
}
