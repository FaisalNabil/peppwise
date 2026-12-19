export interface MandateMilestone {
  date: string;
  label: string;
  status: 'live' | 'next' | 'later';
}

export interface MandateFaq {
  q: string;
  a: string;
}

export interface Mandate {
  slug: string;
  country: string;
  flag: string;
  model: string;
  network: string;
  headline: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  milestones: MandateMilestone[];
  facts: { label: string; value: string }[];
  pitfalls: { title: string; body: string }[];
  helpWith: string[];
  faqs: MandateFaq[];
  sources: { label: string; url: string }[];
}

export const LAST_REVIEWED = 'December 2026';

export const mandates: Mandate[] = [
  {
    slug: 'belgium',
    country: 'Belgium',
    flag: 'be',
    model: 'Decentralised · Peppol',
    network: 'Peppol BIS Billing 3.0',
    headline: 'Belgium B2B e-invoicing is enforced. E-reporting is next.',
    summary:
      'Since 1 January 2026, Belgian-established VAT-registered businesses must issue and receive structured e-invoices for domestic B2B supplies. Peppol is the default channel. The tolerance period ended on 31 March 2026, so fines now apply. Near-real-time e-reporting over Peppol follows from 1 January 2028.',
    metaTitle: 'Belgium E-Invoicing Mandate 2026–2028: Peppol B2B and E-Reporting | Peppwise',
    metaDescription:
      'Belgium B2B e-invoicing via Peppol has been mandatory since 1 January 2026, with fines applying since April. E-reporting starts in 2028. Here are the dates, penalties and integration pitfalls.',
    milestones: [
      { date: '1 Jan 2026', label: 'Structured B2B e-invoicing mandatory (issue + receive)', status: 'live' },
      { date: '31 Mar 2026', label: 'General tolerance period ended — fines apply', status: 'live' },
      { date: '30 Jun 2026', label: 'Self-billing tolerance ended', status: 'live' },
      { date: '1 Jan 2028', label: 'E-reporting via Peppol (within 5 calendar days), replaces annual client listing', status: 'next' },
    ],
    facts: [
      { label: 'Scope', value: 'Domestic B2B between Belgian-established VAT-registered businesses' },
      { label: 'Format', value: 'Peppol BIS Billing 3.0 / EN 16931 — a PDF is not a valid invoice' },
      { label: 'Channel', value: 'Peppol by default; other channels only by mutual agreement' },
      { label: 'Penalty (no technical means)', value: 'EUR 1,500 / 3,000 / 5,000 per infringement' },
      { label: 'Next change', value: 'E-reporting from 1 Jan 2028 — dataset defined by Royal Decree' },
    ],
    pitfalls: [
      { title: 'Registered to send, not to receive', body: 'Many SMP registrations publish only the Invoice document type. Credit notes and self-billing need their own registrations, or inbound documents bounce.' },
      { title: 'Participant identifier scheme', body: 'Belgian participants appear as 0208 (enterprise number) and sometimes as 9925 (VAT). If the lookup scheme does not match what the receiver registered, delivery fails.' },
      { title: 'Self-billing flows', body: 'Self-billing uses its own customisation and process identifiers. Many ERPs bolted it on late, which is why it had a longer tolerance window.' },
      { title: 'E-reporting in 2028', body: 'Reporting will reuse Peppol. If your invoice data model is weak today, the 2028 reporting build will expose it on both the sales and purchase sides.' },
    ],
    helpWith: [
      'Gap scan of your ERP or billing platform against Peppol BIS 3.0 and the Belgian rules',
      'SMP registration review: document types, identifier schemes, credit notes, self-billing',
      'Access Point selection, or integrating an AP API into your product',
      'E-reporting 2028 readiness design for software vendors',
    ],
    faqs: [
      { q: 'Is Peppol mandatory in Belgium?', a: 'Peppol BIS is the default standard and channel for the B2B obligation. Businesses can use another structured channel only if both parties agree, and every business must still be able to receive via Peppol.' },
      { q: 'Is the Belgian grace period still running?', a: 'No. The general tolerance ended on 31 March 2026, and the self-billing tolerance ended on 30 June 2026. FPS Finance assesses non-compliance case by case and has said there will be no general postponement.' },
      { q: 'When does Belgian e-reporting start?', a: 'Parliament adopted the law on 3 December 2026 for application from 1 January 2028. Suppliers and customers report transaction data via Peppol within a maximum of five calendar days. The exact dataset will be set by Royal Decree.' },
    ],
    sources: [
      { label: 'FPS Finance — einvoice.belgium.be', url: 'https://einvoice.belgium.be/en' },
    ],
  },
  {
    slug: 'france',
    country: 'France',
    flag: 'fr',
    model: 'Hybrid · Certified platforms',
    network: 'Plateformes agréées (PA) + e-reporting',
    headline: 'France went live in September 2026. SMEs issue from September 2027.',
    summary:
      'Since 1 September 2026, every VAT-registered business in France must be able to receive e-invoices through a plateforme agréée (PA), and large and mid-size companies must issue them. SMEs and micro-businesses must issue from 1 September 2027. B2C and international transactions are covered by e-reporting instead.',
    metaTitle: 'France E-Invoicing Reform 2026–2027: Plateformes Agréées and E-Reporting | Peppwise',
    metaDescription:
      'France e-invoicing has been live since 1 September 2026, with SMEs issuing from September 2027. Covers PA platforms, UBL/CII/Factur-X formats, e-reporting and integration pitfalls for ERP and SaaS vendors.',
    milestones: [
      { date: '1 Sep 2026', label: 'All businesses receive via a PA; large and mid-size companies issue + e-report', status: 'live' },
      { date: '31 Dec 2026', label: 'Good-faith tolerance on penalties ends', status: 'next' },
      { date: '1 Sep 2027', label: 'SMEs and micro-businesses issue + e-report', status: 'next' },
    ],
    facts: [
      { label: 'Scope', value: 'Domestic B2B between VAT-registered businesses established in France' },
      { label: 'Formats', value: 'UBL, UN/CEFACT CII, Factur-X (base set)' },
      { label: 'Channel', value: 'Must route through a registered plateforme agréée (159 listed as of Nov 2026)' },
      { label: 'E-reporting', value: 'B2C and international transaction and payment data go to the tax authority via the PA' },
      { label: 'Peppol', value: 'Used as an interoperability layer between some platforms; not the legal channel on its own' },
    ],
    pitfalls: [
      { title: 'Choosing a PA is not integration', body: 'Picking a platform covers the legal channel. Your ERP still has to produce the right data: SIREN/SIRET, routing codes, VAT categories and lifecycle statuses.' },
      { title: 'Invoice lifecycle statuses', body: 'France requires lifecycle statuses (received, approved, refused, paid, and so on) to flow back. Systems built only to send rarely handle inbound statuses well.' },
      { title: 'Payment data e-reporting', body: 'For services, VAT becomes due on payment, so payment data has to be reported too. This usually sits outside the invoicing module.' },
      { title: 'Foreign suppliers and subsidiaries', body: 'Non-established suppliers fall outside the e-invoicing duty but may still have e-reporting duties. Group structures need a per-entity mapping.' },
    ],
    helpWith: [
      'ERP and SaaS data-model gap scan against the French base set',
      'PA API integration design: send, receive, lifecycle statuses',
      'E-reporting mapping for B2C, cross-border and payment data',
      'SME-wave readiness plan for September 2027',
    ],
    faqs: [
      { q: 'Did the French reform go live in 2026?', a: 'Yes. It came into force on 1 September 2026. All VAT-registered businesses must be able to receive e-invoices, and large and mid-size companies must issue them.' },
      { q: 'When do SMEs in France have to issue e-invoices?', a: 'From 1 September 2027. A November 2026 amendment that would have exempted SMEs fell with the budget vote, so the legal date stands. Watch the final 2027 Finance Bill.' },
      { q: 'Is Peppol used in France?', a: 'Several plateformes agréées use Peppol to exchange documents with each other, but the legal requirement is to route through a registered PA. Peppol alone does not satisfy the French mandate.' },
    ],
    sources: [
      { label: 'impots.gouv.fr — Facturation électronique', url: 'https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees' },
    ],
  },
  {
    slug: 'germany',
    country: 'Germany',
    flag: 'de',
    model: 'Decentralised · Post-audit',
    network: 'XRechnung / ZUGFeRD (EN 16931)',
    headline: 'Germany: issuing e-invoices becomes mandatory from January 2027.',
    summary:
      'Since 1 January 2025, every German business must be able to receive structured e-invoices. From 1 January 2027, businesses with prior-year turnover above EUR 800,000 must issue them for domestic B2B supplies. Everyone else follows from 1 January 2028. There is no central clearance platform, and the transmission channel is free: email, Peppol or EDI.',
    metaTitle: 'Germany E-Rechnung 2027–2028: XRechnung, ZUGFeRD and Peppol | Peppwise',
    metaDescription:
      'German B2B e-invoicing: receiving has been mandatory since 2025; issuing starts in 2027 for turnover above EUR 800k and in 2028 for all. Covers XRechnung, ZUGFeRD, Peppol and the integration pitfalls.',
    milestones: [
      { date: '1 Jan 2025', label: 'All businesses must be able to receive e-invoices', status: 'live' },
      { date: '1 Jan 2027', label: 'Issuing mandatory if prior-year turnover > EUR 800k', status: 'next' },
      { date: '1 Jan 2028', label: 'Issuing mandatory for all; EDI transitional rule ends', status: 'later' },
    ],
    facts: [
      { label: 'Scope', value: 'Domestic B2B between German-established businesses' },
      { label: 'Formats', value: 'XRechnung, or ZUGFeRD 2.0.1+ (not MINIMUM / BASIC-WL)' },
      { label: 'Channel', value: 'Free choice: email, Peppol, EDI, portal' },
      { label: 'Exempt', value: 'Invoices up to EUR 250, travel tickets, small businesses (Kleinunternehmer), B2C' },
      { label: 'B2G', value: 'XRechnung via Peppol or federal/state portals' },
    ],
    pitfalls: [
      { title: 'A PDF with an XML attachment is not enough', body: 'ZUGFeRD MINIMUM and BASIC-WL profiles do not qualify. The XML is the legal invoice, so it must carry every mandatory field.' },
      { title: 'XML and PDF disagree', body: 'In hybrid invoices the XML prevails. Templates that compute totals separately for the PDF create silent compliance risk.' },
      { title: 'Leitweg-ID and buyer reference', body: 'Public-sector invoices are rejected without the correct routing ID. Many B2B receivers also start enforcing a buyer reference.' },
      { title: 'Archiving', body: 'The structured file must be archived in its original form (GoBD). Keeping only a rendered PDF is not compliant.' },
    ],
    helpWith: [
      'XRechnung / ZUGFeRD output review against the EN 16931 and KoSIT validators',
      'Peppol onboarding for German suppliers selling to the public sector or into Belgium and the Netherlands',
      'Inbound e-invoice processing design for AP automation tools',
      '2027 readiness scan for software vendors serving German SMEs',
    ],
    faqs: [
      { q: 'Who must issue e-invoices in Germany from 2027?', a: 'Businesses whose total turnover in 2026 exceeded EUR 800,000 must issue structured e-invoices for domestic B2B supplies made from 1 January 2027. Smaller businesses have until 1 January 2028.' },
      { q: 'Is Peppol mandatory in Germany?', a: 'No. Germany does not prescribe a channel for B2B. Peppol is widely used for B2G and is a practical default for businesses that also trade with Peppol-mandated countries.' },
      { q: 'Is a PDF invoice still valid in Germany?', a: 'A plain PDF is an "other invoice". It is only allowed during the transitional periods, and in 2027 only for businesses at or below the EUR 800k threshold.' },
    ],
    sources: [
      { label: 'BMF — FAQ E-Rechnung', url: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html' },
    ],
  },
  {
    slug: 'poland',
    country: 'Poland',
    flag: 'pl',
    model: 'Centralised clearance',
    network: 'KSeF 2.0 (FA(3) schema)',
    headline: 'Poland KSeF covers everyone from January 2027. Fines start in 2028.',
    summary:
      'KSeF is Poland\'s central clearance platform. It became mandatory for large taxpayers on 1 February 2026 and for almost all others on 1 April 2026. From 1 January 2027 it covers the smallest businesses and receipt-based invoices too. A December 2026 amendment pushed KSeF fines back to 1 January 2028.',
    metaTitle: 'Poland KSeF 2026–2028: Mandatory E-Invoicing Dates and Penalties | Peppwise',
    metaDescription:
      'Poland KSeF has been mandatory since February/April 2026 and covers all businesses from January 2027. Fines are deferred to 2028. Covers the FA(3) schema, offline mode and integration pitfalls.',
    milestones: [
      { date: '1 Feb 2026', label: 'Large taxpayers (2024 sales > PLN 200M) issue; everyone receives', status: 'live' },
      { date: '1 Apr 2026', label: 'All other taxpayers issue in KSeF', status: 'live' },
      { date: '1 Jan 2027', label: 'Micro-businesses and cash-register invoices; KSeF number on payments', status: 'next' },
      { date: '1 Jan 2028', label: 'Administrative fines become applicable', status: 'later' },
    ],
    facts: [
      { label: 'Model', value: 'Clearance: the invoice exists legally once KSeF assigns its number' },
      { label: 'Schema', value: 'FA(3) structured XML' },
      { label: 'Scope', value: 'B2B by Polish-established taxpayers; B2C optional' },
      { label: 'Fines', value: 'Up to 100% of VAT on an invoice issued outside KSeF — from 2028' },
      { label: 'Peppol', value: 'Not the legal channel; foreign buyers receive a KSeF invoice copy, often via Peppol' },
    ],
    pitfalls: [
      { title: 'Offline and outage modes', body: 'Invoices issued offline must be sent to KSeF within deadlines and carry QR verification codes. Most early integrations skipped this path.' },
      { title: 'Payment reference from 2027', body: 'From 2027, buyers must quote the KSeF number, or a batch identifier, on transfers. That touches AP and treasury, not just billing.' },
      { title: 'Foreign group entities', body: 'Non-established sellers are out of scope, but Polish fixed establishments that take part in a supply are in scope. Entity mapping matters.' },
      { title: 'Certificates and tokens', body: 'KSeF 2.0 authentication changed. Integrations still using legacy token flows break on renewal.' },
    ],
    helpWith: [
      'KSeF integration architecture review: online, offline and outage modes, retries',
      'FA(3) mapping review for ERP and SaaS vendors entering Poland',
      'Cross-border flows: KSeF for domestic, Peppol for foreign buyers',
      '2027 micro-business wave readiness for billing platforms',
    ],
    faqs: [
      { q: 'When are KSeF penalties applied?', a: 'A VAT Act amendment signed on 16 December 2026 moves KSeF administrative fines to 1 January 2028. The obligation dates themselves did not change.' },
      { q: 'Does KSeF use Peppol?', a: 'No. KSeF is a national clearance API with its own schema (FA(3)). Peppol can still deliver invoice copies to foreign customers.' },
      { q: 'Who joins KSeF on 1 January 2027?', a: 'Taxpayers whose monthly invoiced sales are up to PLN 10,000 gross, plus invoices previously issued from cash registers. From that date, all B2B invoices go through KSeF.' },
    ],
    sources: [
      { label: 'ksef.podatki.gov.pl', url: 'https://ksef.podatki.gov.pl/' },
    ],
  },
  {
    slug: 'saudi-arabia',
    country: 'Saudi Arabia',
    flag: 'sa',
    model: 'Clearance + reporting',
    network: 'ZATCA FATOORA (Phase 2)',
    headline: 'ZATCA Wave 25: integrate with FATOORA by 1 February 2027.',
    summary:
      'Saudi Phase 2 (Integration) connects taxpayers\' invoicing systems to ZATCA\'s FATOORA platform in waves. Wave 25 covers revenue subject to VAT above SAR 187,500 in any of 2022–2025, with a deadline of 1 February 2027. Standard (B2B) invoices are cleared in real time. Simplified (B2C) invoices are reported within 24 hours.',
    metaTitle: 'ZATCA Phase 2 Wave 25 (Feb 2027): Saudi E-Invoicing Integration | Peppwise',
    metaDescription:
      'ZATCA FATOORA Phase 2: Wave 25 covers revenue above SAR 187,500, integrating by 1 February 2027. Covers clearance vs reporting, CSID onboarding, XML signing and common rejections.',
    milestones: [
      { date: '4 Dec 2021', label: 'Phase 1 (Generation) — electronic invoices + QR', status: 'live' },
      { date: '1 Jan 2023', label: 'Phase 2 (Integration) waves begin', status: 'live' },
      { date: '30 Jun 2026', label: 'Wave 24 deadline (> SAR 375,000)', status: 'live' },
      { date: '1 Feb 2027', label: 'Wave 25 deadline (> SAR 187,500 in 2022–2025)', status: 'next' },
    ],
    facts: [
      { label: 'Standard (B2B)', value: 'Cleared by ZATCA before sharing with the buyer' },
      { label: 'Simplified (B2C)', value: 'Reported to ZATCA within 24 hours' },
      { label: 'Format', value: 'UBL 2.1 XML with XAdES signature, hash chain, QR code' },
      { label: 'Onboarding', value: 'CSR → Compliance CSID → compliance checks → Production CSID per EGS unit' },
      { label: 'Notice', value: 'ZATCA notifies each wave at least six months ahead' },
    ],
    pitfalls: [
      { title: 'Hash chain breaks', body: 'Every invoice carries the previous invoice hash for its device (EGS). Parallel workers or retries that reorder documents break the chain.' },
      { title: 'Canonicalisation and signing', body: 'Most signature rejections come from canonicalisation or excluded-element mistakes, not from the certificate itself.' },
      { title: 'CSID per unit and renewal', body: 'Each EGS unit needs its own CSID. Multi-branch and multi-POS estates have to plan certificate provisioning and expiry.' },
      { title: 'Clearance latency in the flow', body: 'B2B invoices cannot be shared until cleared. Synchronous designs stall checkout and billing runs when FATOORA slows down.' },
    ],
    helpWith: [
      'Wave 25 readiness scan for your ERP or POS',
      'Onboarding: CSR generation, compliance CSID, production CSID per EGS',
      'Signature, hash-chain and QR debugging for rejected invoices',
      'Queue and retry architecture for clearance at volume',
    ],
    faqs: [
      { q: 'What is ZATCA Wave 25?', a: 'Wave 25 covers taxpayers whose revenue subject to VAT exceeded SAR 187,500 in 2022, 2023, 2024 or 2025. They must integrate with FATOORA no later than 1 February 2027.' },
      { q: 'What is the difference between clearance and reporting?', a: 'Standard tax invoices (B2B) are cleared: ZATCA validates and stamps them before they reach the buyer. Simplified invoices (B2C) are issued immediately and reported within 24 hours.' },
      { q: 'Has ZATCA announced Wave 26?', a: 'As of December 2026, no Wave 26 has been announced. ZATCA says it notifies each wave at least six months before its integration date.' },
    ],
    sources: [
      { label: 'ZATCA — Wave 25 announcement', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
    ],
  },
];

export const existingMarkets = [
  { country: 'Singapore', flag: 'sg', href: '/peppol-singapore', model: 'Peppol · InvoiceNow + IRAS C5', status: 'GST InvoiceNow live' },
  { country: 'UAE', flag: 'ae', href: '/peppol-uae', model: 'Peppol PINT AE · 5-corner', status: 'Phase 1 mandatory Jan 2027' },
  { country: 'Malaysia', flag: 'my', href: '/malaysia', model: 'Clearance · MyInvois', status: 'All phases live' },
];
