/**
 * Per-service seed overrides.
 *
 * The service catalogue is generated from taxonomy.js, which keeps the
 * /services index consistent. This file lets high-value pages carry bespoke
 * copy, FAQs and metadata without duplicating the whole catalogue.
 *
 * Keyed by the generated service slug. Overrides are merged over the seed in
 * store.js, so any field omitted here keeps its generated default.
 */
export const SERVICE_OVERRIDES = {
  'foreign-direct-investment-fdi': {
    h1: 'Foreign Direct Investment (FDI) Legal Services in Nepal',
    shortDescription:
      'Pluto Associates advises foreign investors, multinational companies, NRNs and Nepali businesses on FDI approval, company incorporation, FITTA compliance, capital injection, repatriation and post-approval compliance in Nepal.',
    whyHeading: 'Why Choose Pluto Associates',
    processHeading: 'Our FDI Process',
    documentsHeading: 'Documents We Commonly Review',
    faqsHeading: 'FDI FAQs',
    seoTitle: 'FDI Lawyer in Nepal | Foreign Investment Approval & Company Registration',
    seoDescription:
      'Pluto Associates advises foreign investors on FDI approval, company registration, FITTA compliance, capital injection, repatriation and compliance in Nepal',
    keywords:
      'FDI lawyer Nepal, foreign investment lawyer Nepal, FDI approval Nepal, foreign investment approval Nepal, FDI company registration Nepal, FITTA compliance Nepal, foreign investor company registration Nepal, repatriation of profits Nepal',
    tags: ['FDI', 'Foreign Investment', 'FITTA', 'Company Registration', 'Repatriation', 'Nepal'],
    content: `
<p>Pluto Associates advises foreign investors, multinational companies, NRNs and Nepali businesses on foreign direct investment in Nepal. We assist clients from initial structuring and FDI approval through company incorporation, capital injection, regulatory compliance and profit repatriation.</p>
<p>Our <a href="/publications/fdi-registration-process-in-nepal/">FDI registration guide</a> explains the step-by-step process, while our <a href="/publications/minimum-foreign-investment-nepal/">minimum investment guide</a> covers the NPR 20 million threshold and the main exceptions.</p>

<h2>FDI Services We Provide</h2>
<p>We support foreign investors across the full investment lifecycle, including:</p>
<ul>
<li>FDI eligibility and sector-restriction advice</li>
<li>Investment structuring for subsidiaries, joint ventures and branch or liaison offices</li>
<li>FDI approval and foreign investment registration</li>
<li><a href="/publications/company-registration-in-nepal-costs-documents-timeline/">Company registration</a> and post-incorporation compliance</li>
<li>FITTA and negative-list compliance</li>
<li>Capital injection and Nepal Rastra Bank (NRB) reporting</li>
<li><a href="/publications/repatriating-profits-from-nepal/">Repatriation of profits, dividends and sale proceeds</a></li>
<li>Technology-transfer and licensing arrangements</li>
<li><a href="/publications/work-permits-for-foreign-employees-in-nepal/">Work permits, visas and expatriate employment compliance</a></li>
<li>Ongoing corporate, tax and regulatory compliance</li>
</ul>

<h2>Who We Advise</h2>
<ul>
<li>Foreign companies establishing a subsidiary or branch in Nepal</li>
<li>Individual foreign investors and founders</li>
<li>Joint ventures between foreign and Nepali partners</li>
<li><a href="/publications/nrn-investment-in-nepal-guide/">Non-Resident Nepalis (NRNs)</a></li>
<li>Multinational employers hiring foreign nationals</li>
<li>Investors acquiring or restructuring an existing Nepali business</li>
</ul>

<h2>How We Support Foreign Investors</h2>

<h3>1. Investment structuring</h3>
<p>We help you choose the right investment vehicle, ownership structure and entry route. That includes reviewing sector eligibility, the negative list, shareholding rules, approval thresholds and the practical differences between a subsidiary, joint venture, branch and liaison office. Where land or property forms part of the project, we also advise on <a href="/publications/can-foreigners-buy-property-in-nepal/">property ownership by foreigners in Nepal</a>.</p>

<h3>2. FDI approval and regulatory filings</h3>
<p>We prepare and file the foreign investment application with the Department of Industry (DOI), or the Investment Board Nepal (IBN) where the project meets the applicable threshold. We review the project report, corporate documents, shareholder details, funding plan and sector consents, and we coordinate responses during the approval process.</p>

<h3>3. Company registration and post-incorporation compliance</h3>
<p>Once approval is in place, we support incorporation at the Office of the Company Registrar, PAN and VAT registration, local ward registration, industry registration and the opening of corporate bank accounts. We also help with annual filings, board and shareholder records, and ongoing regulatory compliance.</p>

<h3>4. Capital injection and NRB reporting</h3>
<p>We advise on the documentation required to bring foreign capital into Nepal through banking channels and to have it recorded with Nepal Rastra Bank. Proper recording matters for future repatriation, whether you intend to remit dividends, sale proceeds or capital on exit.</p>

<h3>5. Repatriation and exit planning</h3>
<p>We review the approval conditions, tax position and NRB documentation before a repatriation application is made. Our work covers dividends, sale proceeds, capital reduction and related regulatory filings so that the exit route is clear before funds are moved.</p>

<h3>6. Work permits, visas and employment compliance</h3>
<p>Where the investment requires foreign employees, we advise on work permits, business visas, expatriate quotas and employment documentation, alongside the company's broader labour-law obligations.</p>
`,
    why: [
      'Focused advice on Nepal\'s foreign-investment framework',
      'Practical, commercially oriented legal support',
      'Clear documentation and structured execution',
      'Support from initial assessment through post-approval compliance',
      'One dedicated point of contact throughout the engagement',
    ],
    process: [
      'Initial consultation - we understand your investment objective, business activity, ownership structure and timeline.',
      'Legal assessment - we review sector eligibility, FITTA restrictions, ownership caps, approval requirements and structural options.',
      'Scope and fee proposal - we agree the work required, timeline and professional fees before starting.',
      'Documentation and filing - we prepare or review the applications, agreements and corporate documents.',
      'Approval and incorporation - we support the FDI approval and company-registration process.',
      'Post-approval support - we assist with capital injection, tax registration, compliance, visas and repatriation.',
    ],
    documents: `
<p>Depending on the matter, we may ask for:</p>
<ul>
<li>Passport and identity documents of the foreign investors</li>
<li>Parent-company incorporation documents, board resolutions and powers of attorney</li>
<li>Project report, business plan and funding plan</li>
<li>Proposed memorandum and articles of association</li>
<li>Joint-venture, shareholder or technology-transfer agreements</li>
<li>Bank credibility letters and evidence of funds</li>
<li>Lease or registered-address documents</li>
<li>Sector-specific licences or approvals</li>
<li>Employment and expatriate documents, where relevant</li>
<li>Existing tax, corporate and regulatory records for acquisitions or restructuring</li>
</ul>
<p>We confirm the exact list during the initial consultation.</p>
`,
    faqs: [
      {
        q: 'Can a foreigner invest in Nepal?',
        a: 'Yes. Foreign investors can invest in most sectors through equity, loan or reinvestment, subject to FITTA, the negative list and sector-specific rules. Some activities are restricted or require local participation, so eligibility should be checked for the exact activity.',
      },
      {
        q: 'Do foreigners need FDI approval in Nepal?',
        a: 'Yes, in most cases. Foreign investment is approved by the Department of Industry (DOI), or by the Investment Board Nepal (IBN) for projects above the statutory threshold. Approval should be obtained before capital is remitted or the company is incorporated.',
      },
      {
        q: 'Can a foreigner own 100% of a Nepali company?',
        a: 'Yes, in many sectors. FITTA permits wholly foreign-owned companies unless the activity is on the negative list or a specific law requires local shareholding. The position should be checked for the exact activity.',
      },
      {
        q: 'What is the minimum FDI amount in Nepal?',
        a: 'The general minimum is NPR 20 million per foreign investor under FITTA. Some sectors, including information technology and digital services, have exemptions or different thresholds. Confirm the current rule for your activity before structuring.',
      },
      {
        q: 'Can profits be repatriated from Nepal?',
        a: 'Yes. FITTA provides for repatriation of profits, dividends and sale proceeds, subject to tax clearance and NRB procedures. The original investment and inbound capital must be properly approved and recorded.',
      },
      {
        q: 'Do you help with company registration for foreign investors?',
        a: 'Yes. We support the full sequence: FDI approval, company incorporation at the OCR, PAN and VAT registration, local registration, industry registration, bank account opening and NRB capital recording.',
      },
      {
        q: 'Do you advise on FITTA compliance?',
        a: 'Yes. We advise on FITTA eligibility, the negative list, approval conditions, reporting, capital recording, repatriation and ongoing compliance.',
      },
    ],
    closing: `
<h2>Speak to an FDI Lawyer in Nepal</h2>
<p>If you are planning to invest in Nepal, establish a subsidiary, enter a joint venture or repatriate profits, Pluto Associates can help you understand the legal requirements and structure the investment correctly. <a href="/contact/">Contact our team</a> to discuss your proposed investment, or <a href="#consult">request a consultation</a>.</p>
<p>Our FDI practice is led by <a href="/teams/">Adv. Sudeep Nepal</a>, Founder and Senior Partner. For the wider practice, including FITTA advisory and sector eligibility, see <a href="/practice-areas/fdi/">our FDI legal practice in Nepal</a>.</p>
<p><small><em>Disclaimer: This page provides general information about foreign direct investment in Nepal and does not constitute legal advice. FDI eligibility, sector restrictions, approval requirements and timelines depend on the specific facts and current law. Please obtain advice for your proposed investment.</em></small></p>
`,
  },
};
