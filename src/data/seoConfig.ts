import {
  FAQ_PAGE_CONTENT,
  HOME_CONTENT,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
} from './siteContent.ts';

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  ogType: 'website' | 'article';
  robots: string;
  breadcrumbs: BreadcrumbEntry[];
  pageType: 'WebPage' | 'FAQPage' | 'ContactPage' | 'CollectionPage' | 'AboutPage';
}

export const SITE_BRAND = 'Evaluate My Injury';
export const DEFAULT_SITE_URL = 'https://evaluatemyinjury.com';
export const DEFAULT_OG_IMAGE = '/src/assets/images/courthouse-plaza.webp';
export const DEFAULT_OG_IMAGE_ALT =
  'Limestone courthouse columns and sunlit plaza overlooking New Jersey and New York';

export const ROUTE_SEO_MAP: Record<string, RouteSeoConfig> = {
  '/': {
    path: '/',
    title: 'Auto Accident Case Review & Second Opinion | Evaluate My Injury',
    description:
      'Get a free, no-obligation auto accident case review or second opinion in New Jersey and New York. Connect with independent participating injury attorneys.',
    primaryKeyword: 'auto accident case review',
    secondaryKeywords: [
      'car accident second opinion',
      'New Jersey auto accident attorney',
      'New York car accident lawyer',
      'free injury case evaluation',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    pageType: 'WebPage',
  },
  '/how-it-works': {
    path: '/how-it-works',
    title: 'How Free Auto Accident Case Reviews Work | Evaluate My Injury',
    description:
      'Learn how our free 1-minute auto accident questionnaire connects drivers, passengers, and pedestrians in NJ and NY with independent participating attorneys.',
    primaryKeyword: 'how auto accident case review works',
    secondaryKeywords: [
      'free car accident case evaluation process',
      'independent injury attorney review',
      'New Jersey New York accident help',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'How It Works', path: '/how-it-works' },
    ],
    pageType: 'WebPage',
  },
  '/already-represented': {
    path: '/already-represented',
    title: 'Second Opinion on an Existing Injury Case | Evaluate My Injury',
    description:
      'Already have a car accident lawyer? Request a confidential second opinion in New Jersey or New York. We never contact your current attorney.',
    primaryKeyword: 'car accident second opinion already have a lawyer',
    secondaryKeywords: [
      'second opinion personal injury case',
      'questions about current injury attorney',
      'independent auto accident review NJ NY',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Already Represented', path: '/already-represented' },
    ],
    pageType: 'WebPage',
  },
  '/participating-attorneys': {
    path: '/participating-attorneys',
    title: 'Participating NJ & NY Injury Attorneys | Evaluate My Injury',
    description:
      'Explore our network of independent personal injury attorneys in New Jersey and New York handling serious injuries, commercial crashes, and trial litigation.',
    primaryKeyword: 'New Jersey and New York auto accident attorneys',
    secondaryKeywords: [
      'NJ certified civil trial attorneys',
      'independent personal injury lawyers NY NJ',
      'auto accident trial lawyers',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Participating Attorneys', path: '/participating-attorneys' },
    ],
    pageType: 'AboutPage',
  },
  '/case-types': {
    path: '/case-types',
    title: 'Auto Accident & Injury Case Types (NJ & NY) | Evaluate My Injury',
    description:
      'Review auto accident case types handled across NJ and NY: commercial trucks, Uber and Lyft rideshare crashes, spinal injuries, PIP claims, and disputed fault.',
    primaryKeyword: 'auto accident case types New Jersey New York',
    secondaryKeywords: [
      'rideshare accident claim Uber Lyft',
      'commercial truck crash injury claim',
      'NJ PIP benefits and arbitration',
      'spinal injury MRI surgery claim',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Types', path: '/case-types' },
    ],
    pageType: 'CollectionPage',
  },
  '/faq': {
    path: '/faq',
    title: 'Auto Accident Review & Second Opinion FAQ | Evaluate My Injury',
    description:
      'Straight answers to common questions about free auto accident case reviews, second opinions, contingency fees, immigration status, and attorney selection.',
    primaryKeyword: 'auto accident case evaluation FAQ',
    secondaryKeywords: [
      'car accident second opinion questions',
      'contingency fee auto accident lawyer',
      'group attorney advertising FAQ',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    pageType: 'FAQPage',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Evaluate My Injury | NJ & NY Case Review Support',
    description:
      'Call +92 3412683864 or email Evaluate My Injury for questions about starting a free auto accident case review in New Jersey or New York.',
    primaryKeyword: 'contact Evaluate My Injury',
    secondaryKeywords: [
      'auto accident review phone number',
      'NJ NY car accident inquiry support',
    ],
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    pageType: 'ContactPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    title: 'Privacy Policy & Cookie Disclosures | Evaluate My Injury',
    description:
      'Read how Evaluate My Injury handles case review submissions, privacy safeguards, third-party advertising cookies, and user consent choices.',
    primaryKeyword: 'Evaluate My Injury privacy policy',
    secondaryKeywords: [
      'case review privacy disclosures',
      'advertising cookie consent preferences',
    ],
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
    pageType: 'WebPage',
  },
  '/terms': {
    path: '/terms',
    title: 'Terms of Use & Legal Disclosures | Evaluate My Injury',
    description:
      'Review Evaluate My Injury attorney advertising disclosures, terms of use, New Jersey and New York notices, and independent counsel terms.',
    primaryKeyword: 'Evaluate My Injury terms and legal disclosures',
    secondaryKeywords: [
      'attorney advertising disclaimer NJ NY',
      'group legal advertisement terms',
    ],
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms & Disclosures', path: '/terms' },
    ],
    pageType: 'WebPage',
  },
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRouteSeo(pathname: string): RouteSeoConfig {
  const normalized = normalizePathname(pathname);
  return ROUTE_SEO_MAP[normalized] ?? ROUTE_SEO_MAP['/'];
}

export function resolveSiteOrigin(runtimeOrigin?: string): string {
  const configured =
    typeof runtimeOrigin === 'string' && runtimeOrigin.startsWith('http')
      ? runtimeOrigin
      : DEFAULT_SITE_URL;
  return configured.replace(/\/+$/, '');
}

export function buildStructuredDataGraph(pathname: string, origin: string): Record<string, unknown> {
  const normalized = normalizePathname(pathname);
  const seo = getRouteSeo(normalized);
  const cleanOrigin = resolveSiteOrigin(origin);
  const canonicalUrl = `${cleanOrigin}${seo.path === '/' ? '/' : seo.path}`;
  const ogImageUrl = `${cleanOrigin}${DEFAULT_OG_IMAGE}`;

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${cleanOrigin}/#organization`,
      name: SITE_BRAND,
      url: `${cleanOrigin}/`,
      email: SITE_EMAIL,
      telephone: SITE_PHONE_DISPLAY,
      description:
        'A free, no-obligation way for people with questions about an auto accident case to reach independent participating attorneys across New Jersey and New York.',
      areaServed: [
        { '@type': 'State', name: 'New Jersey' },
        { '@type': 'State', name: 'New York' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+92-3412683864',
        contactType: 'customer support',
        email: SITE_EMAIL,
        availableLanguage: ['English', 'Spanish'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${cleanOrigin}/#website`,
      url: `${cleanOrigin}/`,
      name: SITE_BRAND,
      inLanguage: 'en-US',
      publisher: { '@id': `${cleanOrigin}/#organization` },
    },
    {
      '@type': seo.pageType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${cleanOrigin}/#website` },
      about: { '@id': `${cleanOrigin}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
      },
    },
  ];

  if (seo.breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: seo.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${cleanOrigin}${crumb.path === '/' ? '/' : crumb.path}`,
      })),
    });
  }

  if (normalized === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: FAQ_PAGE_CONTENT.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  } else if (normalized === '/') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${cleanOrigin}/#home-faq`,
      mainEntity: HOME_CONTENT.questionsPeopleAsk.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
