import { getPublishedArticles } from '../seo';

const PRACTICE_AREAS_LANDING = '/practice-areas/';

export const HUBS = {
  fdi: {
    label: 'FDI & Cross-Border Investment',
    service: '/services/foreign-direct-investment-fdi/',
    serviceLabel: 'FDI & market entry',
    practice: '/practice-areas/fdi/',
    practiceLabel: 'FDI practice',
    intro: 'This guide sits within our foreign investment and market-entry practice, where we advise investors on approvals, structuring and getting money in and out of Nepal.',
    midText: 'Before you commit capital or file, it helps to confirm which route and approvals apply to your exact project.',
    ctaLabel: 'Book an FDI eligibility check',
    ctaHeading: 'Planning a foreign investment or entry into Nepal?',
    ctaBody: 'Tell us your sector, capital and planned structure. We will map the approvals, timeline and compliance steps for your project.',
    hubAnchor: 'Explore our FDI and investment services in Nepal',
  },
  corporate: {
    label: 'Corporate & Commercial Law',
    service: '/services/company-registration-incorporation/',
    serviceLabel: 'company registration & structuring',
    practice: '/practice-areas/corporate/',
    practiceLabel: 'corporate practice',
    intro: 'This guide is part of our corporate and commercial practice, covering company formation, governance and the agreements that hold a business together.',
    midText: 'The right structure and paperwork now saves costly restructuring later.',
    ctaLabel: 'Book a corporate structuring review',
    ctaHeading: 'Setting up or restructuring a company in Nepal?',
    ctaBody: 'We will review your structure, shareholders and filings, then set out the agreements and compliance steps you need.',
    hubAnchor: 'Explore our corporate and commercial services in Nepal',
  },
  licensing: {
    label: 'Licensing & Regulatory Approvals',
    service: '/services/business-licensing/',
    serviceLabel: 'business licensing',
    practice: '/practice-areas/licensing/',
    practiceLabel: 'licensing practice',
    intro: 'This guide belongs to our licensing and regulatory approvals practice, which tracks the permits and renewals a business must hold in Nepal.',
    midText: 'Most delays come from one missing approval, so it pays to map the full sequence early.',
    ctaLabel: 'Request a licensing roadmap',
    ctaHeading: 'Need a licence or regulatory approval in Nepal?',
    ctaBody: 'Tell us your business activity. We will identify the permits you need, the documents involved and a realistic timeline.',
    hubAnchor: 'Explore our licensing and approvals services in Nepal',
  },
  tax: {
    label: 'Taxation',
    service: '/services/tax-vat-pan-compliance/',
    serviceLabel: 'tax & VAT compliance',
    practice: '/practice-areas/tax/',
    practiceLabel: 'tax practice',
    intro: 'This guide is part of our tax practice, covering registration, filings and the compliance that keeps a business in good standing with the IRD.',
    midText: 'Getting registration and filing right from the start avoids penalties and audits later.',
    ctaLabel: 'Request a tax and compliance review',
    ctaHeading: 'Need your tax registration or filings sorted?',
    ctaBody: 'We will review your position and set out the registrations, returns and records you need to stay compliant.',
    hubAnchor: 'Explore our tax and compliance services in Nepal',
  },
  energy: {
    label: 'Energy, Infrastructure & Project Finance',
    service: null,
    serviceLabel: 'project and energy work',
    practice: '/practice-areas/energy/',
    practiceLabel: 'energy practice',
    intro: 'This guide sits within our energy and infrastructure practice, which advises on project approvals, licensing and finance in Nepal.',
    midText: 'Energy projects turn on approvals and contracts, so the sequence matters.',
    ctaLabel: 'Request a project licensing assessment',
    ctaHeading: 'Developing an energy or infrastructure project in Nepal?',
    ctaBody: 'Tell us the project and stage. We will outline the approvals, agreements and regulatory steps involved.',
    hubAnchor: 'Explore our energy and infrastructure practice',
  },
  ip: {
    label: 'Intellectual Property',
    service: null,
    serviceLabel: 'IP protection',
    practice: '/practice-areas/ip/',
    practiceLabel: 'IP practice',
    intro: 'This guide is part of our intellectual property practice, covering trademarks, registration and protecting your brand in Nepal.',
    midText: 'Registering early is the simplest way to protect a name or mark.',
    ctaLabel: 'Request a trademark and IP consultation',
    ctaHeading: 'Need to protect your brand or intellectual property?',
    ctaBody: 'Tell us what you want to protect. We will explain the registration options and enforcement steps in Nepal.',
    hubAnchor: 'Explore our intellectual property practice',
  },
  labor: {
    label: 'Labor & Employment',
    service: null,
    serviceLabel: 'employment compliance',
    practice: '/practice-areas/labor/',
    practiceLabel: 'employment practice',
    intro: 'This guide belongs to our labor and employment practice, covering contracts, workplace compliance and disputes under Nepali law.',
    midText: 'Clear contracts and compliant policies prevent most employment disputes.',
    ctaLabel: 'Book an employment compliance review',
    ctaHeading: 'Need your employment contracts and policies in order?',
    ctaBody: 'We will review your contracts and workplace practices against Nepali labor law and flag what needs fixing.',
    hubAnchor: 'Explore our labor and employment practice',
  },
  litigation: {
    label: 'Litigation & Dispute Resolution',
    service: null,
    serviceLabel: 'dispute resolution',
    practice: '/practice-areas/litigation/',
    practiceLabel: 'litigation practice',
    intro: 'This guide is part of our litigation and dispute resolution practice, covering court process, deadlines and enforcement in Nepal.',
    midText: 'Deadlines decide outcomes, so early advice on strategy matters.',
    ctaLabel: 'Speak with a litigation advocate',
    ctaHeading: 'Facing a dispute or an approaching deadline?',
    ctaBody: 'Tell us what has happened and any dates. We will explain your options and the strength of your position.',
    hubAnchor: 'Explore our litigation and dispute resolution practice',
  },
  criminal: {
    label: 'Criminal Law',
    service: null,
    serviceLabel: 'criminal defence',
    practice: '/practice-areas/litigation/',
    practiceLabel: 'litigation practice',
    intro: 'This guide sits within our litigation and criminal defence work, covering procedure, rights and representation in Nepal.',
    midText: 'Early representation makes the biggest difference in criminal matters.',
    ctaLabel: 'Speak with a criminal defence advocate',
    ctaHeading: 'Need representation in a criminal matter?',
    ctaBody: 'Tell us the situation and any dates. We will explain your rights and the next steps.',
    hubAnchor: 'Explore our litigation and criminal defence practice',
  },
  family: {
    label: 'Family Law',
    service: null,
    serviceLabel: 'family law',
    practice: PRACTICE_AREAS_LANDING,
    practiceLabel: 'practice areas',
    intro: 'This guide is part of our family law work, covering separation, property and family matters under Nepali law.',
    midText: 'Family matters are sensitive, so confidential advice early helps.',
    ctaLabel: 'Book a confidential family-law consultation',
    ctaHeading: 'Need confidential advice on a family-law matter?',
    ctaBody: 'Tell us what you are facing. We will explain your options with discretion and care.',
    hubAnchor: 'Explore our practice areas in Nepal',
  },
  ngo: {
    label: 'NGO / INGO Registration & Compliance',
    service: '/services/business-licensing/',
    serviceLabel: 'NGO registration',
    practice: '/practice-areas/licensing/',
    practiceLabel: 'licensing practice',
    intro: 'This guide sits within our NGO and INGO work, covering registration, approvals and ongoing compliance in Nepal.',
    midText: 'NGO approvals follow a set sequence, and one gap can stall the whole process.',
    ctaLabel: 'Request an NGO registration roadmap',
    ctaHeading: 'Registering an NGO or INGO in Nepal?',
    ctaBody: 'We will map the approvals, documents and compliance obligations for your organisation.',
    hubAnchor: 'Explore our NGO registration and approvals services',
  },
  nrn: {
    label: 'NRN & International',
    service: '/services/foreign-direct-investment-fdi/',
    serviceLabel: 'NRN investment',
    practice: '/practice-areas/fdi/',
    practiceLabel: 'FDI practice',
    intro: 'This guide is part of our NRN and international work, covering investment, property and repatriation for non-resident Nepalis.',
    midText: 'NRN rules differ from resident and foreign-investor rules, so confirm your position first.',
    ctaLabel: 'Book an NRN investment consultation',
    ctaHeading: 'Investing or buying property in Nepal as an NRN?',
    ctaBody: 'Tell us what you plan to do. We will explain the rules, approvals and repatriation steps that apply.',
    hubAnchor: 'Explore our NRN and investment services in Nepal',
  },
  property: {
    label: 'Property & Real Estate',
    service: null,
    serviceLabel: 'property due diligence',
    practice: '/practice-areas/realestate/',
    practiceLabel: 'real estate practice',
    intro: 'This guide is part of our real estate practice, covering due diligence, transfer and ownership rules for property in Nepal.',
    midText: 'Title and approval checks should happen before any money changes hands.',
    ctaLabel: 'Request a property due-diligence review',
    ctaHeading: 'Buying, selling or transferring property in Nepal?',
    ctaBody: 'Tell us about the property and the parties. We will outline the title checks, approvals and transfer steps involved.',
    hubAnchor: 'Explore our real estate and property practice',
  },
  general: {
    label: 'Legal Insights',
    service: null,
    serviceLabel: 'legal services',
    practice: PRACTICE_AREAS_LANDING,
    practiceLabel: 'practice areas',
    intro: 'This guide is part of our wider legal commentary on doing business and resolving matters in Nepal.',
    midText: 'Every matter turns on its facts, so it helps to get advice on your exact situation.',
    ctaLabel: 'Request a legal consultation',
    ctaHeading: 'Need legal guidance for your situation?',
    ctaBody: 'Tell us what you are dealing with and our team will explain what is possible.',
    hubAnchor: 'Explore our legal practice areas in Nepal',
  },
};

export const PRACTICE_CATEGORIES = {
  fdi: ['fdi', 'nrn'],
  corporate: ['corporate'],
  licensing: ['licensing', 'ngo'],
  energy: ['energy'],
  tax: ['tax'],
  ip: ['ip'],
  labor: ['labor'],
  realestate: ['property', 'realestate'],
  litigation: ['litigation', 'criminal'],
  banking: [],
};

export const SERVICE_CATEGORIES = {
  'foreign-direct-investment-fdi': ['fdi', 'nrn'],
  'company-registration-incorporation': ['corporate', 'fdi'],
  'corporate-compliance-governance': ['corporate'],
  'business-licensing': ['licensing', 'ngo'],
  'mergers-acquisitions-restructuring': ['corporate'],
  'legal-due-diligence': ['corporate'],
  'commercial-contracts-agreements': ['corporate'],
  'shareholder-founders-agreements': ['corporate'],
  'tax-vat-pan-compliance': ['tax'],
};

export function normalizeCategory(cat) {
  return cat === 'realestate' ? 'property' : cat;
}

export function getHub(category) {
  return HUBS[normalizeCategory(category)] || HUBS.general;
}

export function getHubForArticle(article) {
  const hub = getHub(article?.category);
  const servicePath = hub.service;
  return {
    ...hub,
    primaryPath: servicePath || hub.practice,
    primaryLabel: servicePath ? hub.serviceLabel : hub.practiceLabel,
  };
}

function byDateDesc(a, b) {
  return new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0);
}

export function getRelatedSpokes(article, limit = 4) {
  const cat = normalizeCategory(article?.category);
  const sameCategory = getPublishedArticles()
    .filter((a) => a.id !== article?.id && normalizeCategory(a.category) === cat)
    .sort(byDateDesc);
  if (sameCategory.length >= 3) return sameCategory.slice(0, limit);
  const fill = getPublishedArticles()
    .filter((a) => a.id !== article?.id && !sameCategory.some((s) => s.id === a.id))
    .sort(byDateDesc);
  return [...sameCategory, ...fill].slice(0, limit);
}

export function getArticlesForCategories(categories = [], limit = 6) {
  const cats = new Set(categories);
  return getPublishedArticles()
    .filter((a) => a.status === 'published' && cats.has(normalizeCategory(a.category)))
    .sort(byDateDesc)
    .slice(0, limit);
}

export function getArticlesForPracticeArea(areaId, limit = 6) {
  return getArticlesForCategories(PRACTICE_CATEGORIES[areaId] || [], limit);
}

export function getArticlesForService(serviceSlug, limit = 6) {
  return getArticlesForCategories(SERVICE_CATEGORIES[serviceSlug] || [], limit);
}

export function splitArticleHtml(html = '') {
  const parts = html.split(/(?=<h2[\s>])/);
  if (parts.length < 3) return [html, ''];
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join(''), parts.slice(mid).join('')];
}
