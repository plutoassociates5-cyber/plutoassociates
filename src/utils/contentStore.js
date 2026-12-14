/**
 * Central content store for the Pluto Associates CMS.
 *
 * Every editable collection lives here and is backed by localStorage, seeded
 * with the same content the public site currently ships so that, on first load
 * with no stored overrides, the site renders exactly as it does today.
 *
 * Public pages consume these getters (via fallbacks) so admin edits persist
 * and reflect immediately on the website without touching code.
 */
import logo from '../assets/logo.png';
import paFdi from '../assets/pa-fdi.jpg';
import paCorporate from '../assets/pa-corporate.jpg';
import paEnergy from '../assets/pa-energy.jpg';
import paBanking from '../assets/pa-banking.jpg';
import paLitigation from '../assets/pa-litigation.jpg';
import paIp from '../assets/pa-ip.jpg';
import paLabor from '../assets/pa-labor.jpg';
import paRealestate from '../assets/pa-realestate.jpg';
import paTax from '../assets/pa-tax.jpg';
import teamSudeep from '../assets/team-sudeep.jpg';
import teamNikesh from '../assets/team-nikesh.jpeg';
import teamSujan from '../assets/team-sujan.jpeg';
import teamNeehal from '../assets/team-motey.jpeg';
import { FAQ_SEED } from '../knowledge/faqSeed.js';
import { LOGO_CONFIG_DEFAULTS } from './logoDefaults';

/* ------------------------------------------------------------------ */
/* SSR-safe localStorage shim (used only during Node prerender so the  */
/* seed content renders; the browser gets the real localStorage)       */
/* ------------------------------------------------------------------ */
if (typeof localStorage === 'undefined') {
  globalThis.localStorage = {
    _d: {},
    getItem(k) { return this._d[k] ?? null; },
    setItem(k, v) { this._d[k] = String(v); },
    removeItem(k) { delete this._d[k]; },
  };
}

/* ------------------------------------------------------------------ */
/* Generic localStorage collection with seed fallback + merge          */
/* ------------------------------------------------------------------ */
function makeCollection(key, seed = []) {
  const DEL = `${key}_deleted`;
  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  };
  const readDeleted = () => {
    try {
      return JSON.parse(localStorage.getItem(DEL)) || [];
    } catch {
      return [];
    }
  };

  const get = () => {
    const stored = read();
    const deleted = readDeleted();
    const storedMap = new Map(stored.map((s) => [s.id, s]));
    const seedIds = new Set(seed.map((s) => s.id));
    const merged = [];
    for (const s of seed) {
      if (deleted.includes(s.id)) continue;
      merged.push(storedMap.get(s.id) || s);
    }
    for (const s of stored) {
      if (!seedIds.has(s.id)) merged.push(s);
    }
    return merged;
  };

  const set = (list) => localStorage.setItem(key, JSON.stringify(list));

  const upsert = (item) => {
    const list = get();
    const idx = list.findIndex((s) => s.id === item.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...item };
    else list.push(item);
    set(list);
    return get();
  };

  const remove = (id) => {
    const deleted = readDeleted();
    if (!deleted.includes(id)) deleted.push(id);
    localStorage.setItem(DEL, JSON.stringify(deleted));
    set(get().filter((s) => s.id !== id));
  };

  const isSeed = (id) => seed.some((s) => s.id === id);

  return { get, set, upsert, remove, isSeed, seed };
}

/* ------------------------------------------------------------------ */
/* Seeds                                                               */
/* ------------------------------------------------------------------ */
const PRACTICE_AREAS_SEED = [
  {
    id: 'fdi', img: paFdi, icon: '🌐', title: 'Foreign Direct Investment (FDI)',
    heading: 'FDI Lawyer in Nepal: Foreign Investment & FITTA Legal Advice',
    seoTitle: 'FDI Lawyer in Nepal | Foreign Investment & FITTA Lawyers',
    seoDescription: 'Pluto Associates advises foreign investors on FDI approval, FITTA compliance, company setup, joint ventures, capital injection and repatriation in Nepal.',
    keywords: 'FDI lawyer Nepal, foreign investment law firm Nepal, FITTA lawyer Nepal, foreign direct investment Nepal, FDI approval Nepal, foreign investment lawyer Kathmandu',
    desc: 'Pluto Associates is a Nepal law firm for foreign investors. We advise on FDI approval, FITTA compliance, company registration, joint ventures, capital injection and profit repatriation, from the first eligibility check through post-investment compliance.',
    highlights: ['Sector eligibility & entry strategy', 'FITTA & regulatory approvals', 'Joint ventures & investment structuring', 'Capital recording & repatriation'],
    intro: [
      `Nepal regulates foreign investment through the Foreign Investment and Technology Transfer Act (FITTA) 2019 and the Foreign Investment and Technology Transfer Regulations (FITTR) 2021. The framework works on a negative-list basis: most activities are open to foreign investors, subject to sector caps, minimum-investment rules and approval conditions. The practical challenge is not finding the law. It is sequencing the approval, incorporation, capital injection and tax steps so the investment is valid from the first rupee.`,
      `Pluto Associates advises foreign investors, multinational groups, joint-venture partners and non-resident Nepalis on entering and operating in Nepal. We combine regulatory work with commercial drafting, so the structure you approve is the structure you can actually run. If you need the filing team rather than background, start with our <a href="/services/foreign-direct-investment-fdi/">FDI approval and company-registration services</a>. For the statutory sequence, read our <a href="/publications/fdi-registration-process-in-nepal/">FDI registration guide</a> and <a href="/publications/minimum-foreign-investment-nepal/">minimum investment guide</a>.`
    ],
    reviewer: { name: 'Adv. Sudeep Nepal', role: 'Founder & Senior Partner', href: '/teams/' },
    lastReviewed: 'October 2026',
    servicesHeading: 'Foreign Investment Legal Services in Nepal',
    services: [
      'FDI eligibility and negative-list review',
      'Entry-route advice: subsidiary, branch, liaison office or joint venture',
      'Department of Industry (DOI) FDI approval',
      'Investment Board Nepal (IBN) approval for larger projects',
      'Company incorporation at the Office of the Company Registrar',
      'Joint-venture and shareholder agreements',
      'Technology-transfer and licensing agreements',
      'Capital-injection planning and Nepal Rastra Bank recording',
      'PAN, VAT and local registration coordination',
      'Sector-specific licensing and regulatory approvals',
      'Foreign-employee work permits and immigration compliance',
      'Profit, dividend and capital repatriation',
      'Post-investment FITTA compliance and annual filings',
      'Exit planning, share transfers and wind-down'
    ],
    howHeading: 'How We Help Foreign Investors',
    how: [
      {
        title: 'Entry strategy and sector eligibility',
        body: `<p>We start with the activity, not the paperwork. We check the FITTA negative list, foreign-equity caps and any sector regulator's requirements, then compare subsidiary, branch, liaison office and joint-venture routes. This prevents a structure that cannot be approved, or one that is approved but cannot be operated as planned. For the filing sequence, see our <a href="/publications/automatic-route-of-fdi-in-nepal/">automatic-route guide</a> and our <a href="/publications/establishing-an-industry-in-nepal-as-a-foreigner/">guide to establishing an industry in Nepal</a>.</p>`,
      },
      {
        title: 'FDI approval and company registration',
        body: `<p>We prepare and file the DOI or IBN application, then incorporate at the Office of the Company Registrar once approval issues. We coordinate PAN and VAT registration, ward registration and sector licences so the company can trade, open a bank account and record the investment with Nepal Rastra Bank. The <a href="/publications/company-registration-in-nepal-costs-documents-timeline/">company registration guide</a> explains the incorporation documents and timeline.</p>`,
      },
      {
        title: 'Investment structuring and joint ventures',
        body: `<p>We draft shareholders' agreements, share subscriptions, technology-transfer terms and governance provisions that match the approved investment. For joint ventures, we address board control, reserved matters, deadlock, transfer restrictions and exit. If you are weighing a local entity against a branch or liaison office, see our <a href="/publications/branch-vs-liaison-office-registration-in-nepal/">comparison of branch, liaison and subsidiary structures</a>.</p>`,
      },
      {
        title: 'Capital injection, NRB recording and repatriation',
        body: `<p>We plan the remittance schedule, the evidence trail and the Nepal Rastra Bank recording, then handle dividend, royalty and share-sale repatriation with the required tax clearance. The original investment must be approved and recorded correctly, or later remittances become difficult to support. Our <a href="/publications/repatriating-profits-from-nepal/">repatriation guide</a> sets out the documents and approvals.</p>`,
      },
      {
        title: 'Post-investment compliance and exits',
        body: `<p>We monitor approval conditions, annual filings, changes in shareholding and sector compliance, and advise on share transfers, mergers and wind-down. For foreign staff, we also coordinate <a href="/publications/work-permits-for-foreign-employees-in-nepal/">work permits and immigration compliance</a>. If a transaction or exit is planned, we review the investment history before the file is presented to the regulator.</p>`,
      },
    ],
    sectorsHeading: 'Sectors We Advise',
    sectors: `<p>We advise across the sectors where foreign investment is most active in Nepal:</p>
<ul>
<li>Energy, hydropower, solar and storage</li>
<li>Manufacturing and industrial production</li>
<li>Information technology, software and digital services</li>
<li>Tourism, hotels and hospitality</li>
<li>Healthcare, pharmaceuticals and diagnostics</li>
<li>Education and training</li>
<li>Agriculture, food processing and agritech</li>
<li>Infrastructure, construction and project development</li>
<li>Financial services, where foreign-equity caps apply</li>
</ul>
<p>Sector eligibility is not static. The negative list and equity caps are amended, and some activities need a separate licence from a sector regulator. We confirm the position for your exact activity before you commit capital. For the current list and approval routes, see our <a href="/publications/automatic-route-of-fdi-in-nepal/">automatic-route guide</a> and <a href="/publications/establishing-an-industry-in-nepal-as-a-foreigner/">guide to establishing an industry in Nepal</a>.</p>`,
    frameworkHeading: "Nepal's FDI Legal Framework",
    framework: `<p>Foreign investment in Nepal is governed principally by FITTA 2019 and FITTR 2021, alongside the Companies Act 2063, the Industrial Enterprises Act 2020, the Foreign Exchange Regulation Act and Nepal Rastra Bank directives. FITTA sets the approval route, investor protections and repatriation framework. The Companies Act governs incorporation and governance. The Industrial Enterprises Act classifies industries and incentives. Nepal Rastra Bank controls foreign exchange and capital recording.</p>
<h3>Key issues we assess</h3>
<ul>
<li><strong>Negative list and equity caps.</strong> Some activities are prohibited, some are restricted to a maximum foreign shareholding, and some need a local partner or a separate sector licence.</li>
<li><strong>Minimum investment.</strong> The general threshold applies per foreign investor and can differ by sector. A joint venture with several foreign shareholders must satisfy it for each investor.</li>
<li><strong>Approval route.</strong> Most qualifying applications use the automatic route at the Department of Industry. Larger projects, share acquisitions and conditional sectors follow the standard route, and projects above the statutory threshold go to Investment Board Nepal.</li>
<li><strong>Capital injection and recording.</strong> Capital must enter through banking channels and be recorded with Nepal Rastra Bank. The approval amount, the remittance and the recording should match.</li>
<li><strong>Repatriation and tax.</strong> Dividends, profits, sale proceeds and approved royalties can be repatriated after tax clearance and Nepal Rastra Bank procedures.</li>
<li><strong>Approval conditions.</strong> The approval letter can impose reporting, shareholding, employment or sector conditions that continue after incorporation.</li>
</ul>
<p><strong>Minimum investment, current position.</strong> As of October 2026, the general minimum foreign investment under FITTA is NPR 20 million per foreign investor, with sector-specific exceptions such as information technology and digital services. The threshold, negative list and caps are amended from time to time, so confirm the current position before committing capital. Our <a href="/publications/minimum-foreign-investment-nepal/">minimum investment guide</a> explains the present rules.</p>
<p>This page was last reviewed in October 2026.</p>`,
    whyHeading: 'Why Choose Pluto Associates?',
    why: `<ul>
<li><strong>Regulatory depth.</strong> We work with FITTA, FITTR, the Companies Act, the Industrial Enterprises Act and Nepal Rastra Bank rules as a single sequence, not isolated filings.</li>
<li><strong>Commercial drafting.</strong> The shareholders' agreement, technology-transfer terms and governance documents are prepared to match the approved investment and the way the business will actually be run.</li>
<li><strong>One team from approval to repatriation.</strong> We stay involved through incorporation, capital recording, tax registration, compliance and exit, so the file does not fragment between advisers.</li>
<li><strong>Clear scope and timeline.</strong> We tell you what the route requires, what documents are needed, what the likely timeline is and what the fee covers before work begins.</li>
<li><strong>Senior attention.</strong> The practice is led by a founder with decades of experience, supported by associates who manage the day-to-day filing and drafting.</li>
</ul>
<p>Our FDI practice is led by <a href="/teams/">Adv. Sudeep Nepal</a>, Founder and Senior Partner, who has advised foreign investors and multinational clients on Nepal entry, corporate structuring and regulatory matters for more than 30 years. He is supported by associates who manage the day-to-day filing, drafting and compliance work.</p>`,
    faqLimit: 6,
    ctaHeading: 'Speak to an FDI Lawyer in Nepal',
    ctaBody: 'Tell us what you plan to do in Nepal, the sector, the proposed shareholding and the amount you intend to invest. We will explain the approval route, the documents, the likely timeline and the fee before you commit.',
    disclaimer: 'This page provides general information about foreign direct investment in Nepal and does not constitute legal advice. FDI eligibility, sector restrictions, approval requirements and timelines depend on the specific facts and current law. Please obtain advice for your proposed investment.'
  },
  {
    id: 'corporate', img: paCorporate, icon: '🏢', title: 'Corporate & Commercial Law',
    desc: 'End-to-end corporate services covering company registration, corporate governance, mergers & acquisitions, due diligence, and commercial contracts. We help businesses structure, grow, and transact with confidence.',
    highlights: ['Company registration & formation', 'Corporate governance & compliance', 'Mergers, acquisitions & due diligence', 'Contract drafting & negotiation'],
    heading: 'Corporate & Commercial Advisory for Business',
    intro: [
      'Every business, from a single-founder start-up to an established group, relies on a sound corporate foundation. We support that foundation end-to-end, incorporating entities, structuring shareholdings and boards, and keeping every filing precise and timely under the Companies Act.',
      'Our commercial practice also supports the everyday legal work of doing business: negotiating and drafting supply, service, distribution and joint-venture arrangements, as well as the governance that binds a company together.'
    ],
    quote: 'We make corporate compliance routine rather than an afterthought, with annual filings, board resolutions and records kept continuously audit-ready.',
    servicesHeading: 'Our Corporate & Commercial Services',
    services: [
      'Company registration, formation and capital structuring',
      'Corporate governance, board and shareholder support',
      'Mergers, amalgamations and acquisitions',
      'Legal and financial due diligence',
      'Commercial and technology contract drafting and negotiation',
      'Shareholders\u0027 and joint-venture agreements',
      'Annual filings and record-keeping under the Companies Act',
      'Corporate restructuring and shareholding advisory'
    ],
    sectorsHeading: 'Who We Serve',
    sectors: 'We advise local and international companies across manufacturing, technology, trading and services, including start-ups, private and public companies, family businesses, and established groups at expansion.',
    whyHeading: 'Why Choose Pluto Associates?',
    why: 'We pair commercial sense with clear drafting. We structure companies compliantly and negotiate terms that truly protect yours, from incorporation to exit, we stay with you through every stage.'
  },
  {
    id: 'energy', img: paEnergy, icon: '⚡', title: 'Energy, Infrastructure & Project Finance',
    desc: 'Strategic legal advisory for energy and infrastructure, from hydropower to solar. We negotiate power purchase agreements, secure approvals, and structure project financing to keep projects on track.',
    highlights: ['Power purchase agreements (PPAs)', 'Regulatory approvals & licensing', 'Project finance & structuring', 'Infrastructure dispute resolution'],
    heading: 'Legal Advisory across the Energy Sector',
    intro: [
      'Hydropower and renewables sit at the centre of Nepal\u2019s growth story, and developing and financing an energy project demands a team that understands risk and reward in equal measure. We advise throughout the project life, from a first survey application to energisation.',
      'Developers, lenders and operators rely on us to negotiate power purchase agreements (PPAs), secure generation and environmental approvals, and structure financing that is genuinely bankable.'
    ],
    quote: 'A strong PPA and a clean set of regulatory, environmental and financing documents are what separate a viable project from one that stalls.',
    servicesHeading: 'Our Energy & Infrastructure Services',
    services: [
      'Power purchase agreement (PPA) negotiation',
      'Survey, generation and other regulatory approvals',
      'Project financing and special purpose vehicle structuring',
      'Environmental and statutory compliance',
      'Construction and engineering contract review',
      'Grid, interconnection and offtake advisory',
      'Energy disputes and arbitration',
      'Investment protection and incentive advisory'
    ],
    sectorsHeading: 'Sectors We Cover',
    sectors: 'Hydropower and small-hydro, solar PV and storage, transmission and distribution, and the ancillary infrastructure such as access roads and power evacuation works that bring energy to market.',
    whyHeading: 'Why Choose Pluto Associates?',
    why: 'Years of involvement in hydro and renewable financing means we speak the language of the regulator, the lender and the developer. We keep your project moving and bankable.'
  },
  {
    id: 'banking', img: paBanking, icon: '🏦', title: 'Banking & Finance',
    desc: 'Regulatory compliance, lending documentation, financial restructuring, and secured financing advice for banks, financial institutions, and borrowers.',
    highlights: ['Loan & facility documentation', 'Regulatory compliance advisory', 'Restructuring & resolution', 'Default & recovery representation'],
    heading: 'Banking & Finance Advisory',
    intro: [
      'Lending is built on documentation that ranks, secures and recovers value, and we help both banks and borrowers get every stage of it right. From facilities and security to regulatory compliance, we make financing that works.',
      'When it is working, our practice conducts restructuring, and when it is not, we represent lenders and borrowers navigate defaults and recoveries.'
    ],
    quote: '“Good due diligence and precise documentation are what protect a facility when it matures in default.”',
    servicesHeading: 'Our Banking & Finance Services',
    services: [
      'Facility and loan documentation',
      'Security creation over movable and immovable property',
      'Regulatory compliance advisory for financial institutions',
      'Loan analysis by way of restructuring and settlement',
      'Recovery proceedings and enforcement advisory',
      'Non-performing asset management and write-offs',
      'Syndicated and project finance documentation',
      'Representation in lender and borrower disputes'
    ],
    sectorsHeading: 'Sectors We Cover',
    sectors: 'We advise commercial banks, development finance institutions, microfinance providers, non-bank financial institutions and borrowers across consumer, retail, corporate, SME and project finance.',
    why: 'We approach every matter the way a bank does, quickly and precisely, while always guarding the position of the lender or the borrower. When money is at play, we protect value and clarity.'
  },
  {
    id: 'litigation', img: paLitigation, icon: '⚖️', title: 'Litigation & Dispute Resolution',
    desc: 'Trial-tested representation across all levels of the Nepali judiciary, together with arbitration, mediation, and alternative dispute resolution.',
    highlights: ['Civil & commercial litigation', 'Arbitration & mediation', 'Appellate representation', 'Strategic dispute resolution'],
    heading: 'Representation across the Courts of Nepal',
    intro: [
      'Dispute resolution calls for representation that is strategic, thorough and persuasive. Our team appears before every level of the Nepali judiciary, district courts, appellate courts, the Supreme Court and specialist tribunals.',
      'We begin with realism: what outcome is achievable, on what timeline and in what cost. That discipline then informs detailed, effective advocacy at every hearing and in every submission.'
    ],
    quote: 'The best time to understand a dispute is before it starts, but we are equally at our best when the case is at its hardest.',
    servicesHeading: 'Our Dispute Resolution Services',
    services: [
      'Civil and commercial litigation',
      'Arbitration and alternative dispute resolution',
      'Mediation and negotiated settlement',
      'Appellate and appellate-level representation',
      'Writ and constitutional remedies before the Supreme Court',
      'Enforcement of judgments and recovery',
      'Corporate and shareholder disputes',
      'Comprehensive pre-litigation and adverse strategy advice'
    ],
    sectorsHeading: 'Areas of Practice',
    sectors: 'We represent companies, directors, and individuals across commercial contracts, shareholding and partner matters, property, intellectual property, employment, regulatory and taxation disputes.',
    whyHeading: 'Why Choose Pluto Associates?',
    why: 'We combine sharp commercial understanding with a strong and credible presence before the courts. We prepare thoroughly, argue precisely, and pursue the most efficient route to your outcome.'
  },
  {
    id: 'ip', img: paIp, icon: '💡', title: 'Intellectual Property',
    desc: 'From trademark registration to patent and design filings and copyright protection, we secure and enforce the IP portfolio so the value you create stays yours.',
    highlights: ['Trademark & renewal', 'Patent & design filings', 'Copyright protection', 'IP enforcement & enforcement'],
    heading: 'Protecting the Ideas That Drive Value',
    intro: [
      'Brands, patents, designs and original works are among a business\u2019s hardest-won assets. We help you obtain rights to them, register them correctly, defend them against misuse, and licence the value they create.',
      'Our IP team guides you through registration and renewals in Nepal and internationally, and supports the agreements, licensing, confidentiality and employment, that keep your rights inside your business.'
    ],
    quote: 'An IP right that is not protected is simply an idea. We help you turn it into property.',
    servicesHeading: 'Our Intellectual Property Services',
    services: [
      'Trademark search, filing and registration',
      'Patent and design filing',
      'Copyright protection and drafting',
      'Trademark and design renewals and oppositions',
      'IP infringement notices and enforcement',
      'Licensing, assignments and confidentiality agreements',
      'Domain name disputes and procedures',
      'IP litigation and ADR'
    ],
    sectorsHeading: 'What We Protect',
    sectors: 'We advise brands and rights across technology, media, publishing, consumer goods, pharmaceuticals and the creative industries, the businesses whose worth sits largely in their intellectual property.',
    why: 'We focus on making IP enforceable, transferable and valuable. From the search report at the start to litigation at the end, we manage the full life of your rights.'
  },
  {
    id: 'labor', img: paLabor, icon: '👥', title: 'Labor & Employment Law',
    desc: 'Practical employment advice spanning contracts, workplace compliance, disputes, collective bargaining, and HR policy, keeping your workforce and your business aligned.',
    highlights: ['Employment contracts & policies', 'Labour compliance', 'Collective bargaining', 'Work redundancy & dispute resolution'],
    heading: 'Labor & Employment Advisory',
    intro: [
      'A well-managed workforce begins with clear, lawful contracts and workplace policies. We draft employment agreements that meet the Labor Act, set out rights and responsibilities, and protect confidential information and developments.',
      'We also keep employers aligned with consistent, recurrent requirements across employees, leaves, working hours, social security and the full annual compliance calendar.'
    ],
    quote: 'Clear and lawful employment documents are the foundation of an engaged, low-conflict workforce.',
    servicesHeading: 'Our Services',
    services: [
      'Employment contract and HR policy drafting',
      'Workplace compliance under the Labor Act',
      'Social security registration and contributions',
      'Disciplinary procedures and grievance handling',
      'Termination, severance and settlement',
      'Collective bargaining and trade unions',
      'Retrenchment and workforce restructuring',
      'Employment and industrial disputes'
    ],
    sectorsHeading: 'Who We Serve',
    sectors: 'We advise employers of all sizes, from start to fully-operating companies, and a wide range of sectors where a fair and compliant workforce is essential to the business.',
    why: 'Our employment team gives practical, timely advice that keeps you compliant without slowing your business. When a dispute arrives, we resolve it fairly and protectively.'
  },
  {
    id: 'realestate', img: paRealestate, icon: '🏠', title: 'Real Estate & Property',
    desc: 'Property due diligence, title verification, land acquisition, lease arrangements, and property dispute resolution, so you transact with certainty and minimum risk.',
    highlights: ['Title & due diligence', 'Land acquisition & transfers', 'Lease & property agreements', 'Real-estate dispute resolution'],
    heading: 'Property and Real Estate Advisory',
    intro: [
      'Every land and property deal in Nepal carries title, boundary and the interaction of all the zoning and approval layers around it. We run thorough and verified title and due-diligence so that you buy exactly what you intend.',
      'We prepare the documentation to transfer, register and complete purchases and leases, coordinating with land revenue offices and planning authorities on both commercial and development projects.'
    ],
    quote: 'A clean title check upfront is the cheapest protection a property transaction can buy.',
    servicesHeading: 'Our Services',
    services: [
      'Title checks, title and due diligence',
      'Land acquisition and transfer',
      'Land use and verification of boundaries',
      'Sale, purchase and construction agreements',
      'Lease and license documentation',
      'Development and co-operation framework',
      'Registration and valuation of transactions',
      'Property litigation and mediation'
    ],
    sectorsHeading: 'Who We Serve',
    sectors: 'We advise developers, investors, businesses and home buyers, on land purchase, commercial property, leasing, and property related to projects and funding.',
    why: 'We combine meticulous title and due diligence with trustworthy documentation and practical closing. When the deal is important, we make it certain and secure.'
  },
  {
    id: 'tax', img: paTax, icon: '📊', title: 'Taxation',
    desc: 'Strategic tax planning, tax compliance, VAT advisory, international tax structuring, and representation in tax disputes. Helping you stay compliant while you optimise what you keep.',
    highlights: ['Tax planning & compliance', 'VAT advisory & filing', 'International tax structuring', 'Tax dispute representation'],
    heading: 'Taxation Advisory & Compliance',
    intro: [
      'Compliance begins with planning. Our tax team supports companies and individuals with advance tax planning, structuring transactions correctly, and ongoing compliance with the Income Tax Act and the VAT regime in Nepal.',
      'We prepare, file and defend tax positions: VAT registration and returns, withholding, and support the international documentation that cross-border and large corporate structures require.'
    ],
    quote: 'Good tax planning starts on day one. We help you pay the correct amount of tax and no more.',
    servicesHeading: 'Our Taxation Services',
    services: [
      'Corporate and personal tax planning',
      'Annual return preparation and review',
      'Tax compliance and registration',
      'VAT advisory, registration and returns',
      'Withholding and payroll tax',
      'Cross-border tax structuring and transfer pricing',
      'Representation before tax authorities',
      'Tax dispute and assessment strategy'
    ],
    sectorsHeading: 'Who We Serve',
    sectors: 'We advise domestic and international companies, investors, professionals and individuals, from start-ups to established corporates, across all sectors.',
    why: 'We help you pay the correct amount of tax and no more. Precisely filing and a clear strategy on disputes means you keep more of what you earn. Territory lab results.'
  },
  {
    id: 'licensing', img: paCorporate, icon: '📄', title: 'Licensing & Regulatory Approvals',
    desc: 'We help businesses and investors secure the licences, permits and sector approvals they need to operate lawfully in Nepal, from real estate project approvals to everyday business, industry and operating permits.',
    highlights: ['Operating licences & sector permits', 'Business approvals & registrations', 'Real estate project approvals', 'Renewals, compliance & representations'],
    heading: 'Getting Business Licensing Right in Nepal',
    intro: [
      'Registering a company in Nepal is rarely the end of the compliance story. Most activities carry a second layer: operating licences, sector permits and approvals issued by a specific ministry, department or municipality, each with its own fee, conditions, renewal date and reporting duty. Our licensing practice sits right at that point. We map which approvals your activity genuinely triggers, prepare the applications, negotiate conditions with the authorities, and keep renewals from slipping so a lapse never becomes a stoppage.',
      'Two areas come up again and again. Real estate: land-use verification, building permits, developer registrations and project level approvals before construction or sales can proceed. Business approvals: operating licences, industry permits, import and export authorisations, and the operational registrations that banks, insurers and counterparties routinely ask to see. Rather than handing you a checklist, we take ownership of the process from the first application to the final approval.'
    ],
    quote: 'An approval obtained at the right time, with the right conditions, is an asset. One that is missed quietly stalls a project for months.',
    servicesHeading: 'Licensing & Approval Services',
    services: [
      'Licensing strategy and applicability mapping',
      'Operating licence applications and renewals',
      'Real estate project approvals and developer registration',
      'Commercial land-use and building permits',
      'Industry-specific permits: telecom, finance, food, pharma and more',
      'Import and export licences and authorisations',
      'Regulatory compliance filings, audits and representations',
      'Operational registrations: PAN, VAT, provident fund, work permits'
    ],
    sectorsHeading: 'Who Needs Licensing Help',
    sectors: 'Hospitality and food businesses, real estate developers, manufacturers and producers, importers and exporters, financial and fintech operators, telecom and digital companies, and any business stepping into a regulated sector for the first time.',
    whyHeading: 'Why Choose Pluto Associates?',
    why: 'Regulatory work rewards people who have done it before. We have worked across Nepal\u2019s approval processes with multiple ministries, departments and municipalities, and we know where delays typically hide. We keep applications moving and, when a permit is refused or burdened with conditions, we know the proper route to challenge it.'
  }
];
const LAWYERS_SEED = [
  { id: 'nikesh', img: teamNikesh, name: 'Nikesh Nepal', designation: 'Legal Associate', bio: 'Civil Law, Corporate Law, Contract Drafting', email: 'nikesh@plutoassociates.com', phone: '', linkedin: '', focus: 'Corporate Law, Contract Drafting', featured: true },
  { id: 'sujan', img: teamSujan, name: 'Sujan Subedi', designation: 'Legal Associate', bio: 'Corporate Law, Litigation, Compliance', email: 'sujan@plutoassociates.com', phone: '', linkedin: '', focus: 'Corporate Law, Litigation, Compliance', featured: false },
  { id: 'neehal', img: teamNeehal, name: 'Neehal Pokharel', designation: 'Legal Associate', bio: 'Corporate Law, Litigation, Compliance', email: 'neehal@plutoassociates.com', phone: '', linkedin: '', focus: 'Corporate Law, Litigation, Compliance', featured: false, hidden: true },
  {
    id: 'sudeep',
    img: teamSudeep,
    name: 'Adv. Sudeep Nepal',
    designation: 'Founder & Senior Partner',
    bio: 'Adv. Sudeep Nepal is the founding partner of Pluto Associates, bringing years of extensive experience in corporate law, FDI, litigation, and regulatory affairs. He has represented clients before the Supreme Court of Nepal, appellate courts, and various tribunals.',
    email: 'sudeep@plutoassociates.com',
    phone: '+977-9802356987',
    linkedin: '',
    focus: 'Cross-border investments, commercial litigation, strategic legal advisory',
    featured: false,
  },
];

const CATEGORIES_SEED = [
  { id: 'fdi', name: 'FDI & Investment', slug: 'fdi' },
  { id: 'corporate', name: 'Corporate Law', slug: 'corporate' },
  { id: 'energy', name: 'Energy Law', slug: 'energy' },
  { id: 'ip', name: 'Intellectual Property', slug: 'ip' },
  { id: 'labor', name: 'Labor & Employment', slug: 'labor' },
  { id: 'tax', name: 'Taxation', slug: 'tax' },
  { id: 'litigation', name: 'Litigation', slug: 'litigation' },
  { id: 'family', name: 'Family Law', slug: 'family' },
  { id: 'ngo', name: 'NGO / INGO', slug: 'ngo' },
  { id: 'nrn', name: 'NRN & International', slug: 'nrn' },
  { id: 'property', name: 'Property & Real Estate', slug: 'property' },
  { id: 'criminal', name: 'Criminal Law', slug: 'criminal' },
  { id: 'general', name: 'General', slug: 'general' },
];

const TAGS_SEED = [
  'FDI',
  'Company Registration',
  'Nepal Investment',
  'Corporate Law',
  'Directors Duties',
  'Governance',
  'Trademark',
  'Intellectual Property',
  'Renewable Energy',
  'Hydropower',
  'Employment Law',
  'Labor Act 2074',
].map((t, i) => ({ id: 't' + (i + 1), name: t, slug: t.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));

const FAQS_SEED = FAQ_SEED;

const HOMEPAGE_SEED = {
  hero: {
    badge: 'Est. 2003 · Nepal Bar Association Registered',
    headline: 'Corporate, FDI & Property Lawyers in Kathmandu, Nepal',
    subheadline: "Pluto Associates delivers strategic, results-driven legal counsel across Nepal, combining deep regulatory insight with unwavering commitment to our clients' success.",
    ctaPrimary: 'Schedule a Consultation',
    ctaSecondary: 'Explore Our Services',
  },
  stats: [],
  servicesSection: {
    visible: true,
    title: 'Corporate & Commercial Services',
    subtitle: 'Focused corporate and commercial support for companies, investors and founders in Nepal.',
    ctaLabel: 'View All Corporate Services',
  },
};

const BRAND_ASSETS_SEED = {
  logo: '', logoDark: '', logoLight: '', logoSticky: '', logoFooter: '',
  logoPrint: '', logoEmail: '', favicon: '', appleTouchIcon: '', androidIcon: '',
  ogImage: '', twitterCardImage: '', heroImage: '', placeholderImage: '',
  notFoundImage: '', loaderLogo: '', watermark: '',
};

const BRAND_COLORS_SEED = {
  primary: '#0a1628', secondary: '#0d4f4f', accent: '#c9a84c',
  background: '#ffffff', surface: '#f8f7f4', surfaceAlt: '#f0eeeb',
  header: '#0a1628', footer: '#0a1628',
  button: '#c9a84c', buttonHover: '#ffffff',
  link: '#0a1628', linkHover: '#c9a84c',
  border: '#e0ddd8', text: '#1a1a1a', textBody: '#4a4a4a', muted: '#7a7a7a',
  success: '#27ae60', warning: '#e67e22', error: '#e74c3c', info: '#2980b9',
  darkBg: '#0a1628', darkSurface: '#132038', darkText: '#ffffff',
};

const BRAND_TYPOGRAPHY_SEED = {
  headingFont: "'Playfair Display', Georgia, serif",
  bodyFont: "'Inter', -apple-system, sans-serif",
  navFont: "'Inter', -apple-system, sans-serif",
  buttonFont: "'Inter', -apple-system, sans-serif",
  headingWeight: 700, bodyWeight: 400,
  headingSize: 1, paragraphSize: 1,
  letterSpacing: 0, lineHeight: 1.6,
};

const BRAND_HEADER_SEED = {
  height: 96, stickyHeight: 72, mobileHeight: 78,
  logoSize: 80, stickyLogoSize: 58,
  navAlign: 'center', navSpacing: 28,
  searchVisible: true, ctaVisible: true, shadow: true,
  transparent: true, fixed: true, sticky: true,
  announcementBar: false, announcementText: '',
  topContactBar: false,
};

const BRAND_FOOTER_SEED = {
  layout: '4col', description: '',
  quickLinks: true, practiceAreas: true, services: false, resources: false,
  newsletter: false, copyright: '', privacyPolicy: '', terms: '',
  hours: true, map: false,
};

const BRAND_OFFICE_SEED = {
  officeName: 'Pluto Associates', street: 'Babarmahal', city: 'Kathmandu', province: 'Bagmati', postalCode: '44600',
  country: 'Nepal', mapsLink: '', latitude: 27.6933, longitude: 85.3275,
  hours: '', holidayHours: '', officeImages: [],
};

const BRAND_SEO_SEED = {
  title: '', description: '', metaTitle: '', metaDescription: '', keywords: '',
  orgName: '', legalName: '', logoForSchema: '', ogImage: '',
  twitterCard: 'summary_large_image', canonicalUrl: 'https://plutoassociates.com',
  robots: 'index, follow', schema: true,
  googleVerification: '', bingVerification: '', gaId: '', metaPixel: '',
};

export const BRAND_SEED = {
  assets: { ...BRAND_ASSETS_SEED },
  colors: { ...BRAND_COLORS_SEED },
  typography: { ...BRAND_TYPOGRAPHY_SEED },
  header: { ...BRAND_HEADER_SEED },
  footer: { ...BRAND_FOOTER_SEED },
  office: { ...BRAND_OFFICE_SEED },
  seo: { ...BRAND_SEO_SEED },
};

const SITE_SETTINGS_SEED = {
  name: 'Pluto Associates',
  tagline: 'Advocates & Legal Consultants',
  logo,
  address: 'Babarmahal, Kathmandu 44600, Nepal',
  phone: '+977-9802356987',
  whatsapp: '9779802356987',
  email: 'info@plutoassociates.com',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.2!2d85.324!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQzJzAxLjkiTiA4NcKwMTknMjYuNCJF!5e0!3m2!1sen!2snp!4v1',
  hours: 'Sunday to Friday, 10:00 AM to 6:00 PM',
  hoursSat: 'Saturday: Closed',
  social: { facebook: 'https://www.facebook.com/p/Pluto-Associates-61585738830173/', linkedin: '', twitter: '', instagram: 'https://www.instagram.com/plutoassociates/', youtube: '', tiktok: '', telegram: '', threads: '', gbp: '' },
  footerAbout: 'Pluto Associates is a full-service law firm based in Kathmandu, Nepal, providing expert legal solutions across corporate law, FDI, litigation, intellectual property, and more.',
  copyright: '© {year} Pluto Associates. All rights reserved.',
  imgMaxWidth: 1600,
  imgQuality: 85,
  logoConfig: { ...LOGO_CONFIG_DEFAULTS },
  brand: deepClone(BRAND_SEED),
};

/* ------------------------------------------------------------------ */
/* Media library (uploads stored as data URLs in localStorage)         */
/* ------------------------------------------------------------------ */
const MEDIA_KEY = 'pluto_media';
export function getMedia() {
  try {
    return JSON.parse(localStorage.getItem(MEDIA_KEY)) || [];
  } catch {
    return [];
  }
}
export function getMediaById(id) {
  return getMedia().find((m) => m.id === id) || null;
}
export function saveMedia(list) {
  localStorage.setItem(MEDIA_KEY, JSON.stringify(list));
}

/* ------------------------------------------------------------------ */
/* Contact messages (inbox)                                            */
/* ------------------------------------------------------------------ */
const MSG_KEY = 'pluto_messages';
export function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(MSG_KEY)) || [];
  } catch {
    return [];
  }
}
export function saveMessages(list) {
  localStorage.setItem(MSG_KEY, JSON.stringify(list));
}
export function addMessage(msg) {
  const list = getMessages();
  list.push(msg);
  saveMessages(list);
  return msg;
}

/* ------------------------------------------------------------------ */
/* Exported collections + helpers                                      */
/* ------------------------------------------------------------------ */
export const collections = {
  practiceAreas: makeCollection('pa_areas', PRACTICE_AREAS_SEED),
  lawyers: makeCollection('pa_lawyers', LAWYERS_SEED),
  categories: makeCollection('pa_categories', CATEGORIES_SEED),
  tags: makeCollection('pa_tags', TAGS_SEED),
  faqs: makeCollection('pa_faqs', FAQS_SEED),
};

export function getPracticeAreas() { return collections.practiceAreas.get(); }
export function savePracticeAreas(list) { collections.practiceAreas.set(list); }

export function getLawyers() {
  const hiddenIds = new Set(LAWYERS_SEED.filter((l) => l.hidden).map((l) => l.id));
  return collections.lawyers.get().filter((l) => !l.hidden && !hiddenIds.has(l.id));
}
export function saveLawyers(list) { collections.lawyers.set(list); }

export function getCategories() { return collections.categories.get(); }
export function saveCategories(list) { collections.categories.set(list); }

export function getTags() { return collections.tags.get(); }
export function saveTags(list) { collections.tags.set(list); }

export function getFaqs() { return collections.faqs.get(); }
export function saveFaqs(list) { collections.faqs.set(list); }

/* ---------------- single-object stores (homepage, site settings) ---------------- */
export function getHomepage() {
  try {
    const s = JSON.parse(localStorage.getItem('pa_homepage'));
    return s ? { ...structuredClone(HOMEPAGE_SEED), ...s } : HOMEPAGE_SEED;
  } catch {
    return HOMEPAGE_SEED;
  }
}

export function deepClone(v) {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(deepClone);
  const out = {};
  for (const k of Object.keys(v)) out[k] = deepClone(v[k]);
  return out;
}

export function deepMerge(base, override) {
  if (override === null || typeof override !== 'object') return override;
  const out = deepClone(base);
  for (const k of Object.keys(override)) {
    const ov = override[k];
    if (ov !== null && typeof ov === 'object' && !Array.isArray(ov) &&
        out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) {
      out[k] = deepMerge(out[k], ov);
    } else {
      out[k] = deepClone(ov);
    }
  }
  return out;
}

function getSite() {
  try {
    const s = JSON.parse(localStorage.getItem('pa_site'));
    if (!s) return deepClone(SITE_SETTINGS_SEED);
    const merged = { ...SITE_SETTINGS_SEED, ...s };
    merged.brand = deepMerge(BRAND_SEED, s.brand || {});
    merged.social = deepMerge(SITE_SETTINGS_SEED.social, s.social || {});
    return merged;
  } catch {
    return deepClone(SITE_SETTINGS_SEED);
  }
}
export function getSettings() { return getSite(); }
export function saveSettings(settings) { localStorage.setItem('pa_site', JSON.stringify(settings)); }
export function saveHomepage(homepage) { localStorage.setItem('pa_homepage', JSON.stringify(homepage)); }

/* small helper: stable id */
export function uid(prefix = 'p') {
  return prefix + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}

export function slugify(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 60);
}