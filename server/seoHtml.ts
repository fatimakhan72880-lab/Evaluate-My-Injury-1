import {
  buildStructuredDataGraph,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  getRouteSeo,
  normalizePathname,
  resolveSiteOrigin,
  ROUTE_SEO_MAP,
  SITE_BRAND,
} from '../src/data/seoConfig.ts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderRouteSeoHtml(
  templateHtml: string,
  pathname: string,
  origin: string,
  gscVerificationToken?: string
): string {
  const normalized = normalizePathname(pathname);
  const seo = getRouteSeo(normalized);
  const cleanOrigin = resolveSiteOrigin(origin);
  const canonicalUrl = `${cleanOrigin}${seo.path === '/' ? '/' : seo.path}`;
  const ogImageUrl = `${cleanOrigin}${DEFAULT_OG_IMAGE}`;
  const keywords = [seo.primaryKeyword, ...seo.secondaryKeywords].join(', ');
  const ldJson = JSON.stringify(buildStructuredDataGraph(normalized, cleanOrigin)).replace(
    /</g,
    '\\u003c'
  );

  const verificationTag =
    gscVerificationToken && gscVerificationToken.trim()
      ? `\n    <meta name="google-site-verification" content="${escapeHtml(
          gscVerificationToken.trim()
        )}" />`
      : '';

  const headInjection = `<title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="robots" content="${escapeHtml(seo.robots)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:site_name" content="${escapeHtml(SITE_BRAND)}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta property="og:image:alt" content="${escapeHtml(DEFAULT_OG_IMAGE_ALT)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />${verificationTag}
    <script id="emi-structured-data" type="application/ld+json">${ldJson}</script>`;

  // Replace default title/meta block between <title> and <link rel="dns-prefetch" or </head>
  const replaced = templateHtml.replace(
    /<title>[\s\S]*?<meta\s+name="twitter:image"[^>]*>/i,
    headInjection
  );

  if (replaced !== templateHtml) {
    return replaced;
  }

  return templateHtml.replace('</head>', `    ${headInjection}\n  </head>`);
}

export function renderRobotsTxt(origin: string): string {
  const cleanOrigin = resolveSiteOrigin(origin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    'Disallow: /server/',
    'Disallow: /data/',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function renderSitemapXml(origin: string): string {
  const cleanOrigin = resolveSiteOrigin(origin);
  const urls = Object.values(ROUTE_SEO_MAP).map((entry) => {
    const loc = `${cleanOrigin}${entry.path === '/' ? '/' : entry.path}`;
    const priority =
      entry.path === '/'
        ? '1.0'
        : entry.path === '/privacy-policy' || entry.path === '/terms'
        ? '0.4'
        : entry.path === '/contact'
        ? '0.7'
        : '0.8';
    const changefreq =
      entry.path === '/'
        ? 'weekly'
        : entry.path === '/privacy-policy' || entry.path === '/terms'
        ? 'yearly'
        : 'monthly';

    return [
      '  <url>',
      `    <loc>${escapeHtml(loc)}</loc>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}
