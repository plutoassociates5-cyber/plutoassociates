/**
 * Presentation layer for the Corporate & Business service group.
 *
 * The taxonomy and the service store hold the canonical names and copy.
 * This file only maps each published corporate service to a local image and
 * a short editorial line, so the public listing can render picture cards
 * without duplicating CMS content.
 */
export const CORPORATE_SHOWCASE = {
  'company-registration-incorporation': {
    image: '/images/corporate-formation-nepal.jpg',
    kicker: 'Formation',
    blurb:
      'Private companies, branches and representative offices, from name reservation to PAN, VAT and ward registration.',
  },
  'foreign-direct-investment-fdi': {
    image: '/images/fdi-business-meeting-nepal.jpg',
    kicker: 'Foreign investment',
    blurb:
      'Entry route, sector eligibility, Department of Industry approval and capital recording with Nepal Rastra Bank.',
  },
  'corporate-compliance-governance': {
    image: '/images/corporate-governance-boardroom.jpg',
    kicker: 'Governance',
    blurb:
      'Board resolutions, statutory registers, annual returns and the filings that keep a company in good standing.',
  },
  'business-licensing': {
    image: '/images/business-licensing-approval.jpg',
    kicker: 'Licensing',
    blurb:
      'Sector licences, operating approvals and renewals for regulated businesses, coordinated with incorporation.',
  },
  'mergers-acquisitions-restructuring': {
    image: '/images/mergers-acquisitions-handshake.jpg',
    kicker: 'Transactions',
    blurb:
      'Share purchases, asset deals, mergers, demergers and post-deal integration, from term sheet to closing.',
  },
  'legal-due-diligence': {
    image: '/images/legal-due-diligence-review.jpg',
    kicker: 'Due diligence',
    blurb:
      'Corporate, regulatory, land and litigation checks before you sign, invest or take a controlling stake.',
  },
  'commercial-contracts-agreements': {
    image: '/images/commercial-contracts-signing.jpg',
    kicker: 'Contracts',
    blurb:
      'Supply, service, distribution, manufacturing and technology agreements drafted for enforceability in Nepal.',
  },
  'shareholder-founders-agreements': {
    image: '/images/founders-agreement-meeting.jpg',
    kicker: 'Founders',
    blurb:
      'Founders arrangements, shareholder rights, reserved matters, transfer restrictions, exits and deadlock.',
  },
  'tax-vat-pan-compliance': {
    image: '/images/tax-vat-documents.jpg',
    kicker: 'Tax',
    blurb:
      'PAN and VAT registration, returns, assessments and transaction-level tax advice for companies and investors.',
  },
};

export const CORPORATE_SERVICE_ORDER = [
  'company-registration-incorporation',
  'foreign-direct-investment-fdi',
  'business-licensing',
  'corporate-compliance-governance',
  'shareholder-founders-agreements',
  'tax-vat-pan-compliance',
  'legal-due-diligence',
  'mergers-acquisitions-restructuring',
  'commercial-contracts-agreements',
];

export const CORPORATE_SERVICE_PHASES = [
  {
    id: 'establish',
    number: '01',
    label: 'Establish',
    title: 'Set up and enter the market',
    blurb:
      'Choose the right vehicle, secure approvals and complete the registrations and licences your business needs.',
    slugs: [
      'company-registration-incorporation',
      'foreign-direct-investment-fdi',
      'business-licensing',
    ],
  },
  {
    id: 'govern',
    number: '02',
    label: 'Govern',
    title: 'Run a compliant company',
    blurb:
      'Keep board process, shareholder arrangements and tax filings in order as the business grows.',
    slugs: [
      'corporate-compliance-governance',
      'shareholder-founders-agreements',
      'tax-vat-pan-compliance',
    ],
  },
  {
    id: 'transact',
    number: '03',
    label: 'Transact',
    title: 'Test, negotiate and close',
    blurb:
      'Check the position before signing, document the deal and manage the transaction through to closing.',
    slugs: [
      'legal-due-diligence',
      'mergers-acquisitions-restructuring',
      'commercial-contracts-agreements',
    ],
  },
];

export function getCorporateShowcase(slug) {
  return CORPORATE_SHOWCASE[slug] || null;
}

export function orderCorporateServices(services) {
  const bySlug = new Map((services || []).map((service) => [service.slug, service]));
  const ordered = CORPORATE_SERVICE_ORDER.map((slug) => bySlug.get(slug)).filter(Boolean);
  const known = new Set(CORPORATE_SERVICE_ORDER);
  return [...ordered, ...(services || []).filter((service) => !known.has(service.slug))];
}

export function groupCorporateServicesByPhase(services) {
  const ordered = orderCorporateServices(services);
  return CORPORATE_SERVICE_PHASES.map((phase) => ({
    ...phase,
    services: ordered.filter((service) => phase.slugs.includes(service.slug)),
  })).filter((phase) => phase.services.length > 0);
}

/**
 * Visuals for the corporate practice-area list, keyed to the exact service
 * names used on the Corporate & Commercial practice page. Keying by name (not
 * array position) guarantees each picture and link matches the service label,
 * even if the list order or wording changes.
 */
export const CORPORATE_PRACTICE_VISUALS = {
  'Company registration, formation and capital structuring': {
    to: '/services/company-registration-incorporation/',
    image: '/images/corporate-formation-nepal.jpg',
    kicker: 'Formation',
    blurb: 'Incorporate, structure capital and complete the post-registration registrations.',
  },
  'Corporate governance, board and shareholder support': {
    to: '/services/corporate-compliance-governance/',
    image: '/images/corporate-governance-boardroom.jpg',
    kicker: 'Governance',
    blurb: 'Board process, shareholder support and a clean statutory record.',
  },
  'Mergers, amalgamations and acquisitions': {
    to: '/services/mergers-acquisitions-restructuring/',
    image: '/images/mergers-acquisitions-handshake.jpg',
    kicker: 'M&A',
    blurb: 'Mergers, amalgamations and acquisitions, from term sheet to closing.',
  },
  'Legal and financial due diligence': {
    to: '/services/legal-due-diligence/',
    image: '/images/legal-due-diligence-review.jpg',
    kicker: 'Due diligence',
    blurb: 'Legal and financial checks before you sign or invest.',
  },
  'Commercial and technology contract drafting and negotiation': {
    to: '/services/commercial-contracts-agreements/',
    image: '/images/commercial-contracts-signing.jpg',
    kicker: 'Contracts',
    blurb: 'Commercial and technology agreements negotiated for enforceability.',
  },
  "Shareholders' and joint-venture agreements": {
    to: '/services/shareholder-founders-agreements/',
    image: '/images/founders-agreement-meeting.jpg',
    kicker: 'Founders',
    blurb: "Founders' and joint-venture terms that hold under pressure.",
  },
  'Annual filings and record-keeping under the Companies Act': {
    to: '/services/corporate-compliance-governance/',
    image: '/images/tax-vat-documents.jpg',
    kicker: 'Filings',
    blurb: 'Annual returns, registers and Companies Act record-keeping.',
  },
  'Corporate restructuring and shareholding advisory': {
    to: '/services/mergers-acquisitions-restructuring/',
    image: '/images/corporate-law-team-meeting.jpg',
    kicker: 'Restructuring',
    blurb: 'Shareholding changes, group reorganisation and exit planning.',
  },
};

const PRACTICE_VISUAL_FALLBACK = Object.values(CORPORATE_PRACTICE_VISUALS);

const PRACTICE_VISUAL_KEYWORDS = [
  [/due diligence/i, 'Legal and financial due diligence'],
  [/merger|amalgamat|acquisition/i, 'Mergers, amalgamations and acquisitions'],
  [/restructur|shareholding advisory/i, 'Corporate restructuring and shareholding advisory'],
  [/annual filing|record-keeping|filings under/i, 'Annual filings and record-keeping under the Companies Act'],
  [/shareholder|joint-venture|founders/i, "Shareholders' and joint-venture agreements"],
  [/contract|drafting|negotiation/i, 'Commercial and technology contract drafting and negotiation'],
  [/governance|board/i, 'Corporate governance, board and shareholder support'],
  [/regist|incorporat|formation|capital/i, 'Company registration, formation and capital structuring'],
];

/**
 * Resolve the picture/link for a practice-area service by its name.
 * Exact-name match first, then a semantic keyword match, then a positional
 * fallback so a card is never left without a visual.
 */
export function getCorporatePracticeVisual(name, index = 0) {
  if (CORPORATE_PRACTICE_VISUALS[name]) return CORPORATE_PRACTICE_VISUALS[name];
  const label = String(name || '');
  for (const [pattern, key] of PRACTICE_VISUAL_KEYWORDS) {
    if (pattern.test(label)) return CORPORATE_PRACTICE_VISUALS[key];
  }
  return PRACTICE_VISUAL_FALLBACK[index % PRACTICE_VISUAL_FALLBACK.length];
}
