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
    image: '/images/company-registration-nepal-2026.jpg',
    kicker: 'Formation',
    blurb:
      'Private companies, branches and representative offices, from name reservation to PAN, VAT and ward registration.',
  },
  'foreign-direct-investment-fdi': {
    image: '/images/fdi-investment-nepal.jpg',
    kicker: 'Foreign investment',
    blurb:
      'Entry route, sector eligibility, Department of Industry approval and capital recording with Nepal Rastra Bank.',
  },
  'corporate-compliance-governance': {
    image: '/images/corporate-law-nepal.jpg',
    kicker: 'Governance',
    blurb:
      'Board resolutions, statutory registers, annual returns and the filings that keep a company in good standing.',
  },
  'business-licensing': {
    image: '/images/company-registration-steps-nepal.jpg',
    kicker: 'Licensing',
    blurb:
      'Sector licences, operating approvals and renewals for regulated businesses, coordinated with incorporation.',
  },
  'mergers-acquisitions-restructuring': {
    image: '/images/company-registration-nepal.jpg',
    kicker: 'Transactions',
    blurb:
      'Share purchases, asset deals, mergers, demergers and post-deal integration, from term sheet to closing.',
  },
  'legal-due-diligence': {
    image: '/images/minimum-investment-check-nepal.jpg',
    kicker: 'Due diligence',
    blurb:
      'Corporate, regulatory, land and litigation checks before you sign, invest or take a controlling stake.',
  },
  'commercial-contracts-agreements': {
    image: '/images/property-ownership-nepal.jpg',
    kicker: 'Contracts',
    blurb:
      'Supply, service, distribution, manufacturing and technology agreements drafted for enforceability in Nepal.',
  },
  'shareholder-founders-agreements': {
    image: '/images/branch-liaison-subsidiary-nepal-2026.jpg',
    kicker: 'Founders',
    blurb:
      'Founders arrangements, shareholder rights, reserved matters, transfer restrictions, exits and deadlock.',
  },
  'tax-vat-pan-compliance': {
    image: '/images/pan-vat-tax-nepal.jpg',
    kicker: 'Tax',
    blurb:
      'PAN and VAT registration, returns, assessments and transaction-level tax advice for companies and investors.',
  },
};

export function getCorporateShowcase(slug) {
  return CORPORATE_SHOWCASE[slug] || null;
}

/**
 * Visuals for the corporate practice-area list, indexed to the published
 * order of the Corporate & Commercial services. Kept separate from the
 * services taxonomy because the practice-area list uses its own editorial
 * wording.
 */
export const CORPORATE_PRACTICE_VISUALS = [
  {
    to: '/services/company-registration-incorporation/',
    image: '/images/company-registration-nepal-2026.jpg',
    kicker: 'Formation',
    blurb: 'Incorporate, structure capital and complete the post-registration registrations.',
  },
  {
    to: '/services/corporate-compliance-governance/',
    image: '/images/corporate-law-nepal.jpg',
    kicker: 'Governance',
    blurb: 'Board process, shareholder support and a clean statutory record.',
  },
  {
    to: '/services/mergers-acquisitions-restructuring/',
    image: '/images/company-registration-nepal.jpg',
    kicker: 'M&A',
    blurb: 'Mergers, amalgamations and acquisitions, from term sheet to closing.',
  },
  {
    to: '/services/legal-due-diligence/',
    image: '/images/minimum-investment-check-nepal.jpg',
    kicker: 'Due diligence',
    blurb: 'Legal and financial checks before you sign or invest.',
  },
  {
    to: '/services/commercial-contracts-agreements/',
    image: '/images/property-ownership-nepal.jpg',
    kicker: 'Contracts',
    blurb: 'Commercial and technology agreements negotiated for enforceability.',
  },
  {
    to: '/services/shareholder-founders-agreements/',
    image: '/images/branch-liaison-subsidiary-nepal-2026.jpg',
    kicker: 'Founders',
    blurb: "Founders' and joint-venture terms that hold under pressure.",
  },
  {
    to: '/services/corporate-compliance-governance/',
    image: '/images/company-registration-steps-nepal.jpg',
    kicker: 'Filings',
    blurb: 'Annual returns, registers and Companies Act record-keeping.',
  },
  {
    to: '/services/mergers-acquisitions-restructuring/',
    image: '/images/branch-liaison-subsidiary-comparison.jpg',
    kicker: 'Restructuring',
    blurb: 'Shareholding changes, group reorganisation and exit planning.',
  },
];
