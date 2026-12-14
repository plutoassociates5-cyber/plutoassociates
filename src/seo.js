import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getArticles, getSeedArticles } from './utils/storage';
import { getPracticeAreas, getFaqs, getSettings } from './utils/contentStore';
import { getServiceBySlug, getServiceGroups } from './services/store.js';
import { getGuides, getGuideBySlug } from './content/propertyGuides';
import { getPublishedFaqs } from './knowledge/faqEngine.js';
import { getAllFaqCategories } from './knowledge/faqCategories.js';

/**
 * Central SEO configuration for Pluto Associates (Vite + React SPA).
 * The <RouteSEO /> component applies per-route metadata (title, description,
 * canonical, Open Graph, Twitter, robots) and JSON-LD structured data to the
 * document head. Routes that are not prerendered still receive correct
 * metadata once the client renders, and prerendered pages carry the same
 * markup in the static HTML.
 */

export const SITE = {
  name: 'Pluto Associates',
  legalName: 'Pluto Associates',
  url: 'https://plutoassociates.com',
  description:
    'Pluto Associates | Advocates and Legal Consultants. Expert legal solutions in Corporate Law, FDI, Litigation, IP, and more across Nepal.',
  ogImage: 'https://plutoassociates.com/og-image.png',
  logo: 'https://plutoassociates.com/apple-touch-icon.png',
  telephone: '+977-9802356987',
  email: 'info@plutoassociates.com',
  address: { streetAddress: '', addressLocality: 'Kathmandu', addressCountry: 'NP' },
  openingHours: 'Su,Mo,Tu,We,Th,Fr 10:00-18:00',
  geo: { latitude: 27.7172, longitude: 85.324 },
};

/**
 * Merge the static SITE defaults with live settings (brand identity) so all
 * SEO metadata, canonical URLs and JSON-LD reflect admin-controlled values.
 * Returns a fresh object each call (cheap: reads settings + merges).
 */
export function identity() {
  const s = getSettings();
  const b = s.brand || {};
  const seo = b.seo || {};
  const office = b.office || {};
  const cc = office.country
    ? office.country.length === 2
      ? office.country.toUpperCase()
      : office.country === 'Nepal' ? 'NP' : office.country
    : SITE.address.addressCountry;
  return {
    ...SITE,
    name: s.name || SITE.name,
    tagline: s.tagline || SITE.tagline,
    legalName: seo.legalName || SITE.legalName,
    orgName: seo.orgName || s.name || SITE.name,
    url: seo.canonicalUrl || SITE.url,
    description: seo.description || SITE.description,
    ogImage: seo.ogImage || (b.assets && b.assets.ogImage) || SITE.ogImage,
    logo: seo.logoForSchema || SITE.logo,
    telephone: s.phone || SITE.telephone,
    email: s.email || SITE.email,
    address: {
      streetAddress: office.street || SITE.address.streetAddress,
      addressLocality: office.city || SITE.address.addressLocality,
      addressCountry: cc,
    },
    openingHours: seo.openingHours || SITE.openingHours,
    geo: {
      latitude: office.latitude || SITE.geo.latitude,
      longitude: office.longitude || SITE.geo.longitude,
    },
    twitterCard: seo.twitterCard || 'summary_large_image',
    robots: seo.robots || 'index, follow',
    metaTitle: seo.metaTitle || '',
    metaDescription: seo.metaDescription || '',
    schemaEnabled: seo.schema !== false,
  };
}

/* ------------------------------------------------------------------ */
/* Route metadata                                                      */
/* ------------------------------------------------------------------ */

const DEFAULT_DESC = identity().description;

export const ROUTES = {
  '/': {
    title: 'Corporate & FDI Law Firm in Kathmandu, Nepal | Pluto Associates',
    description: DEFAULT_DESC,
    keywords: 'law firm Nepal, advocates Nepal, legal consultants Kathmandu, corporate lawyer Nepal, FDI Nepal legal, litigation lawyer Nepal, intellectual property Nepal',
    canonical: '/',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/about': {
    title: 'About Us | Pluto Associates Nepal',
    description: clipDesc(
      'Learn about Pluto Associates, a Kathmandu law firm established in 2003 by Adv. Sudeep Nepal, delivering corporate, FDI, litigation and IP legal services across Nepal.'
    ),
    keywords: 'about Pluto Associates, law firm Kathmandu, legal consultants Nepal, Adv. Sudeep Nepal, law firm history Nepal',
    canonical: '/about',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/practice-areas': {
    title: 'Practice Areas | Pluto Associates Nepal',
    description: clipDesc(
      "Explore Pluto Associates' practice areas: FDI and investment, corporate and commercial law, energy and project finance, banking, litigation, intellectual property, labor, real estate and taxation in Nepal."
    ),
    keywords: 'practice areas law firm Nepal, FDI Nepal, corporate law Nepal, energy law Nepal, banking law Nepal, litigation Nepal, intellectual property Nepal, tax law Nepal',
    canonical: '/practice-areas',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/teams': {
    title: 'Our Team | Pluto Associates Nepal',
    description: clipDesc(
      'Meet the legal team at Pluto Associates: Adv. Sudeep Nepal (Founder and Senior Partner) and our associates specialising in corporate law, litigation, compliance and more.'
    ),
    keywords: 'advocates Nepal, lawyers Kathmandu, legal team Nepal, Adv. Sudeep Nepal, law firm team',
    canonical: '/teams',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/publications': {
    title: 'Nepal Legal Guides, FDI & Corporate Law Articles | Pluto Associates',
    description: clipDesc(
      "Read legal updates, articles and insights from Pluto Associates on Nepal's evolving corporate, FDI, litigation and regulatory landscape."
    ),
    keywords: 'legal articles Nepal, law blog Nepal, corporate law insights Nepal, FDI analysis Nepal, legal updates Nepal',
    canonical: '/publications',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/guides': {
    title: 'Guides for Foreign Investors in Nepal | Pluto Associates',
    description: clipDesc(
      'Practical legal guides for foreign investors and property buyers in Nepal: can foreigners buy property, can Indians buy property, and the routes, documents and approvals that apply.'
    ),
    keywords: 'foreign investor guides Nepal, buy property Nepal foreigner, property law Nepal, FDI guide Nepal, legal guide Nepal',
    canonical: '/guides',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/contact': {
    title: 'Contact Us | Pluto Associates Nepal',
    description: clipDesc(
      'Contact Pluto Associates in Kathmandu, Nepal. Call +977-9802356987, email info@plutoassociates.com or request a legal consultation within 24 hours.'
    ),
    keywords: 'contact law firm Nepal, lawyer consultation Kathmandu, law firm phone Nepal, legal advice Nepal contact',
    canonical: '/contact',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/faq': {
    title: 'Frequently Asked Questions | Pluto Associates',
    description: clipDesc(
      "Frequently asked questions about Pluto Associates' services: FDI, corporate law, energy, litigation, intellectual property and legal consultations in Nepal."
    ),
    keywords: 'law firm FAQ Nepal, legal questions Nepal, Pluto Associates FAQs, legal consultation questions, corporate law FAQ Nepal',
    canonical: '/faq',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/services': {
    title: 'Corporate & Commercial Legal Services | Pluto Associates Nepal',
    description: clipDesc(
      "Explore Pluto Associates' corporate and commercial legal services in Nepal: company registration, foreign investment, governance, licensing, mergers, due diligence, contracts, shareholder agreements and tax compliance."
    ),
    keywords: 'corporate legal services Nepal, company registration Nepal, FDI Nepal, corporate compliance Nepal, business licensing Nepal, mergers acquisitions Nepal, legal due diligence Nepal, commercial contracts Nepal, shareholder agreements Nepal, tax compliance Nepal',
    canonical: '/services',
    ogType: 'website',
    robots: 'index, follow',
  },
  '/404': {
    title: 'Page Not Found | Pluto Associates',
    description: 'The page you are looking for could not be found. Explore Pluto Associates legal services in Nepal.',
    keywords: '',
    canonical: null,
    ogType: 'website',
    robots: 'noindex, follow',
  },
};

const ADMIN_ROUTE = {
  title: 'Admin | Pluto Associates',
  description: '',
  keywords: '',
  canonical: null,
  ogType: 'website',
  robots: 'noindex, nofollow',
};

/* ------------------------------------------------------------------ */
/* Article lookup (published articles, seed + admin overrides)         */
/* ------------------------------------------------------------------ */

function articleSource() {
  const merged = getArticles();
  return merged && merged.length ? merged : getSeedArticles();
}

export function getPublishedArticles() {
  return articleSource().filter((a) => a.status === 'published');
}

export function findArticleBySlug(slug) {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function findPracticeAreaBySlug(slug) {
  return getPracticeAreas().find((a) => a.id === slug);
}

function plainText(html) {
  return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Cap a meta description at ~155 characters, ending on a word boundary. */
function clipDesc(value, max = 155) {
  const t = String(value || '').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  const base = sp > max * 0.6 ? cut.slice(0, sp) : cut;
  return base.replace(/[,;:.!\-\s]+$/, '') + '...';
}

const CATEGORY_LABELS = {
  fdi: 'Foreign Investment',
  corporate: 'Corporate Law',
  licensing: 'Licensing & Approvals',
  energy: 'Energy & Infrastructure',
  ip: 'Intellectual Property',
  labor: 'Employment Law',
  family: 'Family Law',
  ngo: 'NGO / INGO',
  nrn: 'NRN Investment',
  property: 'Property Law',
  realestate: 'Real Estate',
  tax: 'Taxation',
  criminal: 'Criminal Law',
};

function articleSection(article) {
  return CATEGORY_LABELS[article.category] || 'Legal Insights';
}

function isoDate(value, fallback) {
  if (!value) return fallback;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallback : date.toISOString();
}

function articleMeta(article) {
  const I = identity();
  const plain = plainText(article.content);
  const publishedTime = isoDate(article.createdAt || article.date);
  const modifiedTime = isoDate(article.modifiedAt, publishedTime);
  return {
    title: article.seoTitle || `${article.title} | Pluto Associates Nepal`,
    description: clipDesc(article.seoDesc || article.excerpt || plain.substring(0, 155)),
    keywords: article.metaKeywords || '',
    canonical: article.canonical || `/publications/${article.slug}`,
    ogType: 'article',
    robots: 'index, follow, max-image-preview:large',
    ogImage: article.featuredImage ? `${I.url}${article.featuredImage}` : I.ogImage,
    ogImageAlt: article.featuredImageAlt || article.title,
    articleSection: articleSection(article),
    articleTags: Array.isArray(article.tags) ? article.tags : [],
    publishedTime,
    modifiedTime,
    article,
  };
}

/**
 * Resolve the metadata object for any pathname (static routes + article URLs).
 * Used by both the client <RouteSEO /> and the build-time prerenderer so the
 * prerendered <head> matches what the SPA renders.
 */
export function resolveRouteMeta(path) {
  const p = normalizePath(path);
  const route = resolveRawRoute(p);
  return decorateRoute(route);
}

function resolveRawRoute(p) {
  if (p.startsWith('/admin')) return ADMIN_ROUTE;
  if (p.startsWith('/publications/')) {
    const m = p.match(/^\/publications\/([^/]+)\/?$/);
    const article = m ? findArticleBySlug(decodeURIComponent(m[1])) : undefined;
    return article ? articleMeta(article) : ROUTES['/404'];
  }
  if (p.startsWith('/practice-areas/')) {
    const m = p.match(/^\/practice-areas\/([^/]+)\/?$/);
    const area = m ? findPracticeAreaBySlug(decodeURIComponent(m[1])) : undefined;
    return area ? practiceAreaMeta(area) : ROUTES['/404'];
  }
  if (p.startsWith('/services/')) {
    const m = p.match(/^\/services\/([^/]+)\/?$/);
    const service = m ? getServiceBySlug(decodeURIComponent(m[1])) : undefined;
    return service ? serviceMeta(service) : ROUTES['/404'];
  }
  if (p.startsWith('/guides/')) {
    const m = p.match(/^\/guides\/([^/]+)\/?$/);
    const guide = m ? getGuideBySlug(decodeURIComponent(m[1])) : undefined;
    return guide ? guideMeta(guide) : ROUTES['/404'];
  }
  return ROUTES[p] || ROUTES['/404'];
}

/**
 * Apply live brand/SEO identity on top of a static route definition: title
 * template, site name, description override, canonical base URL, robots and
 * the Open Graph image fallback.
 */
function decorateRoute(route) {
  if (!route) return route;
  const I = identity();
  let title = route.title || I.name;
  if (I.metaTitle) {
    const page = String(title).split('|')[0].trim();
    title = I.metaTitle.replace('{page}', page);
  } else {
    title = String(title).replace(/Pluto Associates/g, I.name);
  }
  let description = clipDesc(route.description || I.description);
  if (I.metaDescription && route === ROUTES['/']) description = clipDesc(I.metaDescription);
  const ogImage = route.ogImage && !route.ogImage.startsWith('http') ? `${I.url}${route.ogImage}` : route.ogImage || I.ogImage;
  return {
    ...route,
    title,
    description,
    ogImage,
    robots: route.robots || I.robots,
    twitterCard: I.twitterCard,
    baseUrl: I.url,
  };
}

function practiceAreaMeta(area) {
  const I = identity();
  const desc = clipDesc(area.seoDescription || area.desc || area.heading || area.title);
  return {
    title: area.seoTitle || `${area.heading || area.title} | Pluto Associates Nepal`,
    description: desc,
    keywords: area.keywords || `${area.title}, legal services Nepal, ${area.title} lawyer, Pluto Associates law firm Nepal`,
    canonical: `/practice-areas/${area.id}`,
    ogType: 'website',
    robots: 'index, follow',
    ogImage: area.img ? `${I.url}${area.img}` : I.ogImage,
    area,
  };
}

function serviceMeta(service) {
  const I = identity();
  return {
    title: service.seoTitle || `${service.name} | Pluto Associates Nepal`,
    description: clipDesc(service.seoDescription || service.shortDescription || plainText(service.content).substring(0, 155)),
    keywords: service.keywords || `${service.name}, legal services Nepal, Pluto Associates law firm Kathmandu`,
    canonical: `/services/${service.slug}`,
    ogType: 'website',
    robots: 'index, follow',
    ogImage: service.ogImage || (service.featuredImage ? `${I.url}${service.featuredImage}` : I.ogImage),
    service,
  };
}

function guideMeta(guide) {
  const I = identity();
  return {
    title: guide.title,
    description: clipDesc(guide.description),
    keywords: guide.keywords || '',
    canonical: `/guides/${guide.slug}`,
    ogType: 'article',
    robots: 'index, follow, max-image-preview:large',
    ogImage: guide.heroImage ? `${I.url}${guide.heroImage}` : I.ogImage,
    ogImageAlt: guide.heroImageAlt || guide.h1,
    articleSection: guide.category,
    articleTags: Array.isArray(guide.tags) ? guide.tags : [],
    publishedTime: isoDate(guide.publishedAt || guide.lastUpdated),
    modifiedTime: isoDate(guide.lastUpdated, isoDate(guide.publishedAt || guide.lastUpdated)),
    guide,
  };
}

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '');
}

/**
 * Cloudflare Pages serves prerendered routes at their trailing-slash URL
 * (`/about/` -> 200) and 308-redirects the slashless form. Canonicals must
 * point at the URL that actually returns 200 so they never point at a redirect.
 */
function withTrailingSlash(path) {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') + '/';
}

/* ------------------------------------------------------------------ */
/* JSON-LD structured data builders                                    */
/* ------------------------------------------------------------------ */

function legalServiceLd() {
  const I = identity();
  return {
    '@type': ['LegalService', 'LocalBusiness'],
    name: I.legalName,
    url: I.url,
    image: I.ogImage,
    logo: I.logo,
    telephone: I.telephone,
    email: I.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: I.address.streetAddress,
      addressLocality: I.address.addressLocality,
      addressCountry: I.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: I.geo.latitude,
      longitude: I.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '18:00',
      },
    ],
    areaServed: { '@type': 'Country', name: 'Nepal' },
    foundingDate: '2003',
    slogan: 'Practical Legal Advice. A Commitment to Your Interests.',
    sameAs: [
      'https://www.facebook.com/p/Pluto-Associates-61585738830173/',
      'https://www.instagram.com/plutoassociates/',
      'https://www.linkedin.com/company/pluto-associates',
    ],
    knowsAbout: [
      'Corporate Law',
      'Foreign Direct Investment',
      'Litigation & Dispute Resolution',
      'Intellectual Property',
      'Energy & Infrastructure',
      'Banking & Finance',
      'Taxation',
      'Labor & Employment Law',
      'Real Estate',
    ],
  };
}

function organizationLd() {
  const I = identity();
  return {
    '@type': 'Organization',
    name: I.legalName,
    url: I.url,
    logo: I.logo,
    image: I.ogImage,
    email: I.email,
    telephone: I.telephone,
  };
}

function websiteLd() {
  const I = identity();
  return {
    '@type': 'WebSite',
    name: I.orgName,
    url: I.url,
    description: I.description,
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: I.legalName, url: I.url },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${I.url}/publications?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

const breadcrumbLd = (items) => {
  const I = identity();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${I.url}${item.path}`,
    })),
  };
};

const webPageLd = (name, path, description) => {
  const I = identity();
  return {
    '@type': 'WebPage',
    name,
    url: `${I.url}${path}`,
    description,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: I.orgName, url: I.url },
    breadcrumb: breadcrumbLd([
      { name: 'Home', path: '/' },
      { name, path },
    ]),
  };
};

const PERSONAS = [
  {
    name: 'Adv. Sudeep Nepal',
    jobTitle: 'Founder & Senior Partner',
    email: 'sudeep@plutoassociates.com',
    description:
      'Founder and Senior Partner at Pluto Associates, a Kathmandu law firm established in 2003. Advises foreign investors and Nepali businesses on corporate law, foreign direct investment, energy and hydropower licensing, and commercial litigation.',
    knowsAbout: [
      'Corporate Law',
      'Foreign Direct Investment',
      'Energy & Infrastructure',
      'Hydropower Licensing',
      'Commercial Litigation',
    ],
  },
  {
    name: 'Nikesh Nepal',
    jobTitle: 'Legal Associate',
    email: '',
    description: 'Legal Associate at Pluto Associates, advising on corporate compliance and commercial matters.',
    knowsAbout: ['Corporate Law', 'Commercial Contracts', 'Compliance'],
  },
  {
    name: 'Sujan Subedi',
    jobTitle: 'Legal Associate',
    email: 'sujan@plutoassociates.com',
    description: 'Legal Associate at Pluto Associates, advising on corporate and regulatory matters.',
    knowsAbout: ['Corporate Law', 'Regulatory Compliance', 'Foreign Investment'],
  },
  {
    name: 'Neehal Pokharel',
    jobTitle: 'Legal Associate',
    email: '',
    description: 'Legal Associate at Pluto Associates, advising on litigation and dispute resolution.',
    knowsAbout: ['Litigation', 'Dispute Resolution', 'Civil Procedure'],
    hidden: true,
  },
];

const PRACTICE_SERVICES = [
  { name: 'Foreign Direct Investment (FDI)', urlPath: '/practice-areas/fdi' },
  { name: 'Corporate & Commercial Law', urlPath: '/practice-areas/corporate' },
  { name: 'Energy, Infrastructure & Project Finance', urlPath: '/practice-areas/energy' },
  { name: 'Banking & Finance', urlPath: '/practice-areas/banking' },
  { name: 'Litigation & Dispute Resolution', urlPath: '/practice-areas/litigation' },
  { name: 'Intellectual Property', urlPath: '/practice-areas/ip' },
  { name: 'Labor & Employment Law', urlPath: '/practice-areas/labor' },
  { name: 'Real Estate & Property', urlPath: '/practice-areas/realestate' },
  { name: 'Taxation', urlPath: '/practice-areas/tax' },
];

function practiceAreasLd() {
  const I = identity();
  return {
    '@type': 'ItemList',
    name: `${I.orgName} Practice Areas`,
    itemListElement: PRACTICE_SERVICES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: `${I.url}${s.urlPath}`,
    })),
  };
}

/**
 * Build the JSON-LD @graph for a given route path.
 * @param {string} path ,  route pathname
 * @returns {Object} schema.org @graph
 */
export function buildJsonLd(path) {
  const I = identity();
  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'LegalService', ...legalServiceLd() },
        { '@type': 'Organization', ...organizationLd() },
        { '@type': 'WebSite', ...websiteLd() },
        {
          '@type': 'WebPage',
          name: ROUTES['/'].title,
          url: `${I.url}/`,
          description: ROUTES['/'].description,
          isPartOf: { '@type': 'WebSite', name: I.orgName, url: I.url },
        },
        breadcrumbLd([{ name: 'Home', path: '/' }]),
        {
          '@type': 'Person',
          name: 'Adv. Sudeep Nepal',
          jobTitle: 'Founder & Senior Partner',
          worksFor: { '@type': 'LegalService', name: I.legalName, url: I.url },
          email: 'mailto:sudeep@plutoassociates.com',
          description:
            'Founder and Senior Partner at Pluto Associates. Advises foreign investors and Nepali businesses on corporate law, foreign direct investment, energy licensing and commercial litigation.',
          knowsAbout: [
            'Corporate Law',
            'Foreign Direct Investment',
            'Energy & Infrastructure',
            'Commercial Litigation',
          ],
          url: `${I.url}/teams`,
          sameAs: [`${I.url}/teams`],
        },
        {
          '@type': 'ContactPage',
          name: 'Contact Pluto Associates',
          url: `${I.url}/contact`,
          inLanguage: 'en',
          telephone: I.telephone,
          email: I.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: I.address.streetAddress,
            addressLocality: I.address.addressLocality,
            addressCountry: I.address.addressCountry,
          },
        },
      ],
    };
  }

  if (path === '/practice-areas') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPageLd('Practice Areas', '/practice-areas', ROUTES['/practice-areas'].description),
        practiceAreasLd(),
      ],
    };
  }

  if (path === '/teams') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPageLd('Our Team', '/teams', ROUTES['/teams'].description),
        ...PERSONAS.filter((p) => !p.hidden).map((p) => ({
          '@type': 'Person',
          name: p.name,
          jobTitle: p.jobTitle,
          worksFor: { '@type': 'LegalService', name: I.legalName, url: I.url },
          ...(p.email ? { email: `mailto:${p.email}` } : {}),
          ...(p.description ? { description: p.description } : {}),
          ...(p.knowsAbout ? { knowsAbout: p.knowsAbout } : {}),
          url: `${I.url}/teams`,
          sameAs: [`${I.url}/teams`],
        })),
      ],
    };
  }

  if (path === '/faq') {
    const faqs = getFaqs();
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: '/faq' },
        ]),
        webPageLd('FAQs', '/faq', ROUTES['/faq'].description),
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    };
  }

  const practiceAreaMatch = path.match(/^\/practice-areas\/([^/]+)\/?$/);
  if (practiceAreaMatch) {
    const area = findPracticeAreaBySlug(decodeURIComponent(practiceAreaMatch[1]));
    if (!area) return null;
    const areaUrl = `${I.url}/practice-areas/${area.id}`;
    const image = area.img ? `${I.url}${area.img}` : I.ogImage;
    const graph = [
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Practice Areas', path: '/practice-areas' },
        { name: area.title, path: `/practice-areas/${area.id}` },
      ]),
      {
        '@type': 'Service',
        name: area.heading || area.title,
        url: areaUrl,
        image,
        description: area.desc || area.heading || area.title,
        provider: {
          '@type': 'LegalService',
          name: I.legalName,
          url: I.url,
          telephone: I.telephone,
          address: {
            '@type': 'PostalAddress',
            addressLocality: I.address.addressLocality,
            addressCountry: I.address.addressCountry,
          },
        },
        areaServed: { '@type': 'Country', name: 'Nepal' },
        serviceType: area.title,
      },
    ];
    if (area.services && area.services.length) {
      graph.push({
        '@type': 'ItemList',
        name: 'Services',
        itemListElement: area.services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s,
        })),
      });
    }
    if (area.reviewer) {
      graph.push({
        '@type': 'Person',
        '@id': `${I.url}${area.reviewer.href || '/teams/'}#sudeep-nepal`,
        name: area.reviewer.name,
        jobTitle: area.reviewer.role,
        url: `${I.url}${area.reviewer.href || '/teams/'}`,
        worksFor: {
          '@type': 'LegalService',
          name: I.legalName,
          url: I.url,
        },
      });
    }
    const faqCatIds = getAllFaqCategories()
      .filter((c) => (c.practiceAreas || []).includes(area.id))
      .map((c) => c.id);
    let areaFaqs = getPublishedFaqs()
      .filter((f) => faqCatIds.includes(f.category))
      .sort((a, b) => Number(b.category === area.id) - Number(a.category === area.id));
    if (area.faqLimit) areaFaqs = areaFaqs.slice(0, area.faqLimit);
    if (areaFaqs.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: areaFaqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const articleMatch = path.match(/^\/publications\/([^/]+)\/?$/);
  if (articleMatch) {
    const article = findArticleBySlug(decodeURIComponent(articleMatch[1]));
    if (!article) return null;
    const plain = plainText(article.content);
    const desc = clipDesc(article.seoDesc || article.excerpt || plain.substring(0, 155));
    const datePublished = isoDate(article.createdAt || article.date);
    const dateModified = isoDate(article.modifiedAt, datePublished);
    const articleUrl = `${I.url}/publications/${article.slug}`;
    const imageAlt = article.featuredImageAlt || article.title;
    const image = article.featuredImage ? `${I.url}${article.featuredImage}` : I.ogImage;
    const wordCount = plain ? plain.split(/\s+/).filter(Boolean).length : 0;
    const tags = Array.isArray(article.tags) ? article.tags : [];
    const graph = [
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Publications', path: '/publications' },
        { name: article.title, path: `/publications/${article.slug}` },
      ]),
      {
        '@type': 'Article',
        headline: article.title,
        description: desc,
        image: {
          '@type': 'ImageObject',
          url: image,
          caption: imageAlt,
        },
        author: {
          '@type': 'Person',
          name: article.authorName || I.legalName,
          url: `${I.url}/teams`,
          worksFor: { '@type': 'Organization', name: I.legalName, url: I.url },
        },
        publisher: {
          '@type': 'Organization',
          name: I.legalName,
          url: I.url,
          logo: { '@type': 'ImageObject', url: I.logo },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
        datePublished,
        dateModified,
        inLanguage: 'en',
        articleSection: articleSection(article),
        keywords: tags.join(', '),
        wordCount,
        about: tags.map((tag) => ({ '@type': 'Thing', name: tag })),
        isPartOf: { '@type': 'WebPage', name: 'Publications', url: `${I.url}/publications` },
      },
    ];
    const faqs = (article.faqs || []).filter((f) => f && f.q && f.a);
    if (faqs.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  if (path === '/services') {
    const groups = getServiceGroups();
    return {
      '@context': 'https://schema.org',
      '@graph': [
        webPageLd('Corporate Services', '/services', ROUTES['/services'].description),
        ...groups.map((g, gi) => ({
          '@type': 'ItemList',
          name: g.name,
          itemListElement: g.services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: s.name,
            url: `${I.url}/services/${s.slug}`,
          })),
          itemListOrder: 'Ascending',
          ...(gi === 0 ? {} : {}),
        })),
      ],
    };
  }

  const serviceMatch = path.match(/^\/services\/([^/]+)\/?$/);
  if (serviceMatch) {
    const service = getServiceBySlug(decodeURIComponent(serviceMatch[1]));
    if (!service) return null;
    const svcUrl = `${I.url}/services/${service.slug}`;
    const desc = clipDesc(service.seoDescription || service.shortDescription || plainText(service.content).substring(0, 155));
    const image = service.featuredImage ? `${I.url}${service.featuredImage}` : I.ogImage;
    const graph = [
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Corporate Services', path: '/services' },
        { name: service.name, path: `/services/${service.slug}` },
      ]),
      {
        '@type': 'Service',
        name: service.h1 || service.name,
        url: svcUrl,
        image,
        description: desc,
        serviceType: service.name,
        provider: {
          '@type': 'LegalService',
          name: I.legalName,
          url: I.url,
          telephone: I.telephone,
          email: I.email,
          address: {
            '@type': 'PostalAddress',
            addressLocality: I.address.addressLocality,
            addressCountry: I.address.addressCountry,
          },
        },
        areaServed: { '@type': 'Country', name: 'Nepal' },
        hasOfferCatalog: service.pricing
          ? {
              '@type': 'OfferCatalog',
              name: `${service.name} ,  Engagement`,
              itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.name }, description: service.pricing }],
            }
          : undefined,
      },
    ];
    const faqs = (service.faqs || []).filter((f) => f.q && f.a);
    if (faqs.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  if (path === '/guides') {
    const guides = getGuides();
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Guides', path: '/guides/' },
        ]),
        webPageLd('Guides for Foreign Investors', '/guides/', ROUTES['/guides'].description),
        {
          '@type': 'ItemList',
          name: 'Guides for Foreign Investors in Nepal',
          itemListElement: guides.map((g, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: g.h1,
            url: `${I.url}/guides/${g.slug}/`,
          })),
        },
      ],
    };
  }

  const guideMatch = path.match(/^\/guides\/([^/]+)\/?$/);
  if (guideMatch) {
    const guide = getGuideBySlug(decodeURIComponent(guideMatch[1]));
    if (!guide) return null;
    const guideUrl = `${I.url}/guides/${guide.slug}/`;
    const image = guide.heroImage ? `${I.url}${guide.heroImage}` : I.ogImage;
    const datePublished = isoDate(guide.publishedAt || guide.lastUpdated);
    const dateModified = isoDate(guide.lastUpdated, datePublished);
    const graph = [
      breadcrumbLd([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides/' },
        { name: guide.h1, path: `/guides/${guide.slug}/` },
      ]),
      webPageLd(guide.h1, `/guides/${guide.slug}/`, guide.description),
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.description,
        image: { '@type': 'ImageObject', url: image, caption: guide.heroImageAlt || guide.h1 },
        author: { '@type': 'Organization', name: I.legalName, url: I.url },
        publisher: {
          '@type': 'Organization',
          name: I.legalName,
          url: I.url,
          logo: { '@type': 'ImageObject', url: I.logo },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': guideUrl },
        datePublished,
        dateModified,
        inLanguage: 'en',
        articleSection: guide.category,
        keywords: (guide.tags || []).join(', '),
        isPartOf: { '@type': 'WebPage', name: 'Guides', url: `${I.url}/guides/` },
      },
    ];
    if (guide.faqs && guide.faqs.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  if (path === '/contact') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]),
        {
          '@type': 'ContactPage',
          name: 'Contact Pluto Associates',
          url: `${I.url}/contact`,
          description: ROUTES['/contact'].description,
          inLanguage: 'en',
          isPartOf: { '@type': 'WebSite', name: I.orgName, url: I.url },
          telephone: I.telephone,
          email: I.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: I.address.streetAddress,
            addressLocality: I.address.addressLocality,
            addressCountry: I.address.addressCountry,
          },
        },
      ],
    };
  }

  const map = {
    '/about': 'About Us',
    '/publications': 'Publications',
  };
  if (map[path]) {
    return {
      '@context': 'https://schema.org',
      '@graph': [webPageLd(map[path], path, ROUTES[path].description)],
    };
  }

  return null;
}

/* ------------------------------------------------------------------ */
/* DOM metadata helpers                                                */
/* ------------------------------------------------------------------ */

function upsertMeta(attr, key, content) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertMetaList(attr, key, values) {
  document.head.querySelectorAll(`meta[${attr}="${key}"]`).forEach((el) => el.remove());
  for (const value of values || []) {
    if (!value) continue;
    const el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute('content', value);
    document.head.appendChild(el);
  }
}

function upsertJsonLd(jsonLd) {
  document.head.querySelectorAll('script[data-seo-jsonld]').forEach((s) => s.remove());
  if (!jsonLd) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-jsonld', 'true');
  script.textContent = JSON.stringify(jsonLd);
  document.head.appendChild(script);
}

function applyRoute(route) {
  const I = identity();
  const canonical = route.canonical
    ? route.canonical.startsWith('http')
      ? route.canonical
      : `${I.url}${withTrailingSlash(route.canonical)}`
    : null;
  const ogImage = route.ogImage || I.ogImage;

  document.title = route.title;
  upsertMeta('name', 'description', route.description);
  upsertMeta('name', 'keywords', route.keywords);
  upsertMeta('name', 'robots', route.robots);
  upsertLink('canonical', canonical);

  upsertMeta('property', 'og:title', route.title);
  upsertMeta('property', 'og:description', route.description || I.description);
  upsertMeta('property', 'og:url', canonical || I.url);
  upsertMeta('property', 'og:type', route.ogType || 'website');
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:image:alt', route.ogImageAlt || route.title);

  const isArticle = route.ogType === 'article';
  upsertMeta('property', 'article:published_time', isArticle ? route.publishedTime : '');
  upsertMeta('property', 'article:modified_time', isArticle ? route.modifiedTime : '');
  upsertMeta('property', 'article:section', isArticle ? route.articleSection : '');
  upsertMetaList('property', 'article:tag', isArticle ? route.articleTags : []);

  upsertMeta('name', 'twitter:title', route.title);
  upsertMeta('name', 'twitter:description', route.description || I.description);
  upsertMeta('name', 'twitter:image', ogImage);
  upsertMeta('name', 'twitter:image:alt', route.ogImageAlt || route.title);
  upsertMeta('name', 'twitter:card', route.twitterCard || I.twitterCard);
}

/**
 * <RouteSEO /> ,  apply per-route metadata + JSON-LD whenever the URL changes.
 */
export default function RouteSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = normalizePath(pathname);
    const route = resolveRouteMeta(normalized);
    applyRoute(route);
    const enabled = identity().schemaEnabled;
    upsertJsonLd(normalized.startsWith('/admin') || !enabled ? null : buildJsonLd(normalized));
  }, [pathname]);

  return null;
}
