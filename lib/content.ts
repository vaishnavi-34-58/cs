import { IT_SERVICES, NON_IT_SERVICES } from "./services-data";

export type NavItem = {
  href: string;
  label: string;
};

export const NAV: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Solutions" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/project-opportunities", label: "Opportunities" },
  { href: "/strategic-discussions", label: "Strategic Discussions" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const SOLUTIONS_MENU = {
  overview: {
    href: "/services",
    label: "Solutions Overview",
    description: "Software development, business operations, and delivery management.",
  },
  it: IT_SERVICES.map((s) => ({
    href: `/services/${s.slug}`,
    label: s.title,
  })),
  nonIt: NON_IT_SERVICES.map((s) => ({
    href: `/services/${s.slug}`,
    label: s.title,
  })),
};

export const PARTNERSHIPS_MENU = [
  {
    href: "/partnerships",
    label: "Partner Network",
    description: "How we connect international clients with qualified delivery partners.",
  },
  {
    href: "/partnerships#pathways",
    label: "Partnership Tracks",
    description: "Mergers, direct project delivery, or subcontractor partnerships.",
  },
  {
    href: "/partnerships#criteria",
    label: "Partner Requirements",
    description: "Clear checks on experience, team size, and delivery readiness.",
  },
  {
    href: "/partnerships/apply",
    label: "Partner Application",
    description: "Apply to join our qualified delivery partner network.",
  },
  {
    href: "/strategic-discussions",
    label: "Strategic & Merger Talks",
    description: "Confidential discussions on mergers, acquisitions, and deep collaboration.",
  },
];

export const PILLARS = [
  {
    eyebrow: "Client Delivery",
    title: "Project Solutions",
    description:
      "We help international businesses define their software, cloud, and operational needs, match them with verified teams, and oversee delivery from start to finish.",
    href: "/services",
    cta: "Explore all solutions",
  },
  {
    eyebrow: "Partner Network",
    title: "Delivery Partners",
    description:
      "We carefully review and onboard experienced engineering and back-office partners so clients work with proven teams.",
    href: "/partnerships",
    cta: "Explore partnership tracks",
  },
  {
    eyebrow: "Clear Governance",
    title: "Open & Dependable Operations",
    description:
      "Clear contracts, transparent pricing, regular progress reports, and strict quality checks ensure every project delivers real value.",
    href: "/about",
    cta: "Learn how we work",
  },
] as const;

export const STAGES = [
  [
    "Client project needs",
    "An international business defines a software, infrastructure, or operational need.",
  ],
  [
    "Scope & requirement check",
    "We confirm project goals, technical needs, security rules, and clear delivery timelines.",
  ],
  [
    "Partner review & matching",
    "We evaluate candidate delivery partners on technical skills, team capacity, and proven track record.",
  ],
  [
    "Clear terms & contracts",
    "Roles, delivery milestones, pricing, and confidentiality terms are agreed in writing.",
  ],
  [
    "Delivery & quality checks",
    "Work proceeds against clear milestones, regular reviews, and agreed quality benchmarks.",
  ],
  [
    "Reporting & continuous growth",
    "We review progress regularly, remove blockers, and help teams scale smoothly over time.",
  ],
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Initial Application & Profile Review",
    detail:
      "Submit your company background, core service strengths, office locations, and preferred partnership track.",
    gate: "Initial Profile Review",
    outputs: [
      "Company background and operating history",
      "Selected IT or Non-IT services",
      "Preferred partnership track",
    ],
  },
  {
    step: "02",
    title: "Background & Registration Check",
    detail:
      "We verify corporate registration, operating history, full-time staff count, and annual revenue.",
    gate: "Registration & Baseline Check",
    outputs: [
      "Verified corporate registration documents",
      "Active team size and operating history",
      "Annual revenue review for direct project allocation",
    ],
  },
  {
    step: "03",
    title: "Track Record & Reference Check",
    detail:
      "We evaluate real project experience, engineering standards, data security practices, and past client feedback.",
    gate: "Quality & Security Review",
    outputs: [
      "Past project delivery track record",
      "Two verified client references",
      "Data security and workspace review",
    ],
  },
  {
    step: "04",
    title: "Commercial & Legal Terms",
    detail:
      "We agree on clear milestone pricing, intellectual property rights, non-disclosure terms, and payment schedules.",
    gate: "Commercial & Legal Agreement",
    outputs: [
      "Clear pricing milestones and sign-off rules",
      "Full IP ownership and confidentiality terms",
      "Mutual escalation and communication guidelines",
    ],
  },
  {
    step: "05",
    title: "Pilot Project & Onboarding",
    detail:
      "New partners begin with a structured pilot project with defined milestones and dedicated support.",
    gate: "Pilot Launch Gate",
    outputs: [
      "Documented pilot deliverables and goals",
      "Partner portal access after review approval",
      "Regular check-ins and progress updates",
    ],
  },
  {
    step: "06",
    title: "Ongoing Work & Growth",
    detail:
      "Partners with proven quality and dependable delivery receive larger, recurring client projects.",
    gate: "Long-Term Growth Review",
    outputs: [
      "Ongoing delivery quality and turnaround reviews",
      "Expanded project allocation based on client demand",
      "Long-term partnership continuity",
    ],
  },
] as const;

export const SCREENING_CRITERIA_LABELS: Record<string, string> = {
  business_age: "Business Age",
  workforce: "Workforce Strength",
  annual_turnover: "Direct Project Allocation",
  additional_assessment: "Additional Assessment",
};

export const PATHWAY_LABELS: Record<string, string> = {
  strategic_merger_integration: "Strategic merger / integration",
  direct_project_engagement: "Direct project engagement",
  vendor_subcontracting: "Vendor / subcontracting",
};

export const PROJECT_CATEGORY_META: Record<
  string,
  { title: string; scope: string; serviceSlug: string }
> = {
  erp_implementation: {
    title: "Enterprise ERP Implementation",
    scope: "HRMS, finance, workflow automation, reporting, and enterprise integrations.",
    serviceSlug: "erp-solutions",
  },
  web_app_development: {
    title: "Web Applications & Business Portals",
    scope: "Corporate portals, customer-facing applications, APIs, QA, and support.",
    serviceSlug: "web-applications-and-business-portals",
  },
  custom_software: {
    title: "Custom Software Development",
    scope: "Custom backend services, system integrations, and automated workflows.",
    serviceSlug: "custom-software-development",
  },
  cloud_infrastructure: {
    title: "Cloud & Infrastructure Support",
    scope: "Cloud setup, system migrations, automated updates, and system monitoring.",
    serviceSlug: "cloud-and-infrastructure",
  },
  testing_maintenance: {
    title: "Software Testing & Maintenance",
    scope: "Automated regression suites, accessibility audits, and ongoing maintenance.",
    serviceSlug: "software-testing-and-maintenance",
  },
  medical_coding_billing: {
    title: "Medical Coding & Billing",
    scope: "Coding review, charge verification, claims preparation, and billing queues.",
    serviceSlug: "medical-coding-and-billing",
  },
  healthcare_support: {
    title: "Healthcare Support Operations",
    scope: "Non-clinical eligibility verification, authorization prep, and record indexing.",
    serviceSlug: "healthcare-support",
  },
  data_entry: {
    title: "High-Volume Data Entry",
    scope: "Structured field capture, catalog normalization, and multi-pass QC.",
    serviceSlug: "data-entry-and-document-processing",
  },
  document_processing: {
    title: "Document Processing & Conversion",
    scope: "Digitization, XML conversion, indexing, verification, and quality control.",
    serviceSlug: "data-entry-and-document-processing",
  },
  banking_kyc: {
    title: "Banking KYC Operations",
    scope: "Entity KYC documentation review, checklist verification, and refresh queues.",
    serviceSlug: "banking-kyc-operations",
  },
  mortgage_processing: {
    title: "Mortgage Operations",
    scope: "Loan file stacking, title coordination, and post-closing QA audits.",
    serviceSlug: "mortgage-operations",
  },
  mutual_fund_operations: {
    title: "Mutual Fund Operations",
    scope: "Account and transaction matching, transfer-agency admin, and reporting checks.",
    serviceSlug: "mutual-fund-operations",
  },
  back_office: {
    title: "Back-Office Support",
    scope: "Order processing, invoice matching, vendor onboarding, and CRM data cleanup.",
    serviceSlug: "back-office-support",
  },
};

export const SERVICE_CATEGORY_OPTIONS = [
  { value: "erp", label: "ERP Solutions" },
  { value: "web_applications", label: "Web Applications & Business Portals" },
  { value: "custom_software", label: "Custom Software Development" },
  { value: "cloud_infrastructure", label: "Cloud & Infrastructure" },
  { value: "testing_maintenance", label: "Software Testing & Maintenance" },
  { value: "digital_transformation", label: "Digital Transformation" },
  { value: "medical_coding_billing", label: "Medical Coding & Billing" },
  { value: "healthcare_support", label: "Healthcare Support" },
  { value: "data_entry_document_processing", label: "Data Entry & Document Processing" },
  { value: "banking_kyc_mortgage", label: "Banking KYC & Mortgage Operations" },
  { value: "mutual_fund_operations", label: "Mutual Fund Operations" },
  { value: "back_office", label: "Back-Office Support" },
] as const;

export const PATHWAYS = [
  {
    key: "strategic_merger_integration",
    tag: "",
    title: "Strategic merger / integration",
    description:
      "For established organizations exploring deeper collaboration, shared international reach, or mergers, supported by clear legal, financial, and operational reviews.",
    href: "/strategic-discussions",
    cta: "Start a confidential discussion",
    criteriaNote: "Confidential executive review",
  },
  {
    key: "direct_project_engagement",
    tag: "",
    title: "Direct project delivery",
    description:
      "For financially sound delivery partners meeting our baseline revenue and team size criteria, ready to manage and deliver full client projects.",
    href: "/partnerships/apply",
    cta: "Apply for direct delivery",
    criteriaNote: "Baseline criteria apply",
  },
  {
    key: "vendor_subcontracting",
    tag: "",
    title: "Vendor / subcontractor partner",
    description:
      "For specialized technology or operations teams delivering focused project modules with dependable quality and clear service standards.",
    href: "/partnerships/apply",
    cta: "Apply as a vendor partner",
    criteriaNote: "Domain & SLA approval",
  },
] as const;

export const OPPS = [
  {
    domain: "IT",
    title: "Enterprise ERP implementation",
    scope: "HR systems, finance workflows, process automation, reporting, and enterprise software connections.",
    serviceSlug: "erp-solutions",
  },
  {
    domain: "IT",
    title: "Web and application development",
    scope: "Business portals, client web apps, internal dashboards, secure APIs, and ongoing technical support.",
    serviceSlug: "web-applications-and-business-portals",
  },
  {
    domain: "Non-IT operations",
    title: "Healthcare operations",
    scope:
      "Medical coding, billing claims, and administrative paperwork workflows under verified quality standards.",
    serviceSlug: "medical-coding-and-billing",
  },
  {
    domain: "Non-IT operations",
    title: "Financial process operations",
    scope:
      "Customer identity checks, mortgage file processing, mutual fund recordkeeping, and daily account balancing.",
    serviceSlug: "banking-kyc-operations",
  },
  {
    domain: "Non-IT operations",
    title: "High-volume document operations",
    scope:
      "Data entry, digital conversion, file indexing, multi-pass review, and quality control.",
    serviceSlug: "data-entry-and-document-processing",
  },
] as const;

export const WHY_PARTNER = [
  {
    title: "Pre-Checked Client Requirements",
    description:
      "We clarify project goals, technical needs, and budgets with clients before matching partners, saving you wasted sales time.",
  },
  {
    title: "Fair & Transparent Evaluation",
    description:
      "Every partner is evaluated fairly on real capabilities, team depth, and proven work—never black-box algorithms.",
  },
  {
    title: "Clear Pricing & Contracts",
    description:
      "Milestone-based payments, well-defined sign-offs, and fair commercial terms protect both clients and delivery partners.",
  },
  {
    title: "Long-Term Growth",
    description:
      "Consistent delivery quality leads to repeat projects, larger engagements, and long-term multi-year collaboration.",
  },
] as const;

export const INSIGHTS_TOPICS = [
  {
    category: "Delivery Governance",
    title: "Structuring Cross-Border Project Scoping Before Partner Allocation",
    summary:
      "Planned brief examining how upfront requirement validation, volume baselining, and milestone acceptance criteria prevent mid-project drift.",
    status: "Editorial review in progress",
  },
  {
    category: "Partner Readiness",
    title: "Preparing Operational & Financial Evidence for Enterprise Due Diligence",
    summary:
      "Planned guidance for Indian IT and BPO firms preparing registration, staffing, infrastructure, and reference packages.",
    status: "Editorial review in progress",
  },
  {
    category: "Operations & Controls",
    title: "Data Minimization and Access Boundaries in Regulated-Sector Outsourcing",
    summary:
      "Planned overview on separating intake scoping from sensitive production data environments across healthcare and banking workflows.",
    status: "Editorial review in progress",
  },
  {
    category: "Strategic Growth",
    title: "Evaluating Direct Engagement vs. Subcontracting vs. Structural Integration",
    summary:
      "Planned executive note comparing commercial trade-offs and governance requirements across different cross-border partnership tracks.",
    status: "Editorial review in progress",
  },
] as const;

export type LegalSlug =
  | "privacy"
  | "terms"
  | "cookies"
  | "data-protection"
  | "partner-guidelines";

export type LegalSectionLink = {
  label: string;
  href: string;
};

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: LegalSectionLink[];
};

export type LegalDoc = {
  title: string;
  eyebrow: string;
  lead: string;
  summary: string;
  points: string[];
  pendingItems: string[];
  lastUpdated?: string;
  isFinalized?: boolean;
  heroCaption?: string;
  overviewHeading?: string;
  sections?: LegalSection[];
  noteTitle?: string;
  noteBody?: string;
};

export const LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Legal & Governance",
    lead: "This privacy policy is currently pending final legal review and business-owner sign-off prior to commercial launch.",
    summary:
      "Until the final approved legal notice is published, Coral Swift applies strict data minimization across all public web forms. Forms request only business contact and capability details and require explicit user consent before submission.",
    points: [
      "Public enquiry and partner intake forms prohibit submitting personal health records (PHI), payment card data, or personal banking details.",
      "Where public form intake awaits anti-bot verification setup, no submission data is transmitted over the network.",
      "Uploaded corporate documents (registration proof and financial statements) are routed to private quarantined storage once anti-bot verification is active.",
    ],
    pendingItems: [
      "Confirmed legal entity name, registered jurisdiction, and designated privacy contact email.",
      "Approved data retention schedules, purge timelines, and cross-border transfer disclosures.",
      "Formal data-subject access, correction, and deletion request procedure.",
    ],
  },
  terms: {
    title: "Terms and Conditions",
    eyebrow: "Legal & Governance",
    lead: "Website terms of use are pending final legal counsel review and official entity confirmation.",
    summary:
      "Materials presented on this website describe Coral Swift's proposed platform model, service categories, and indicative partnership workflows for informational purposes only.",
    points: [
      "Illustrative project categories and service descriptions do not represent binding offers, live tenders, or guaranteed project allocations.",
      "Submitting a partner application, project enquiry, or strategic discussion request does not establish a commercial contract, vendor agreement, or partnership commitment.",
      "Proposed eligibility criteria (such as 3 years of operations, 50 personnel, and INR 2 crore annual turnover) are indicative screening inputs subject to business confirmation and formal due diligence.",
    ],
    pendingItems: [
      "Confirmed contracting legal entity and governing law jurisdiction.",
      "Approved intellectual property, liability limitation, and acceptable use clauses.",
      "Official corporate domain and legal correspondence address.",
    ],
  },
  cookies: {
    title: "Cookie Policy",
    eyebrow: "Legal & Governance",
    lastUpdated: "December 2026",
    isFinalized: true,
    lead: "How Coral Swift handles cookies, browser storage, and essential form security.",
    summary:
      "This Cookie Policy explains what browser technologies are used on the Coral Swift website, what is not used, and how you can manage your browser settings.",
    points: [],
    pendingItems: [],
    sections: [
      {
        heading: "1. What Cookies and Similar Technologies Are",
        paragraphs: [
          "Cookies are small text files that a website can ask your browser to store on your device. Similar technologies include built-in browser storage (such as localStorage and sessionStorage) and security scripts that check whether a form is being submitted by a real person.",
        ],
      },
      {
        heading: "2. Technologies We Use",
        paragraphs: [
          "Our public website uses minimal browser technologies:",
        ],
        bullets: [
          "Cloudflare Turnstile on interactive form pages for anti-bot security verification.",
          "Temporary in-memory browser state while you complete multi-step forms.",
          "Self-hosted website assets (fonts and icons) served directly from the site.",
        ],
      },
      {
        heading: "3. Essential Security",
        paragraphs: [
          "Interactive enquiry, meeting, partnership, and privacy request forms use Cloudflare Turnstile, provided by Cloudflare, Inc. Turnstile helps protect our forms from automated spam and abuse. Because it only runs to verify form submissions you initiate, it operates as an essential security measure rather than a marketing tracker.",
        ],
      },
      {
        heading: "4. Browser Storage and Cache",
        paragraphs: [
          "Coral Swift does not currently create or read first-party cookies, and the application does not store persistent data in browser localStorage or sessionStorage.",
          "When you fill out a multi-step form, your entries are kept only in temporary working memory while the browser tab remains open and are cleared when you refresh or close the tab. Your browser may also cache static files (such as images and self-hosted fonts) to help pages load faster.",
        ],
      },
      {
        heading: "5. Analytics and Advertising",
        paragraphs: [
          "Coral Swift does not currently use analytics trackers or advertising cookies on this website. If optional analytics or preference tools are added in the future, this policy will be updated accordingly.",
        ],
      },
      {
        heading: "6. Data and Retention",
        paragraphs: [
          "When you visit the website, standard hosting infrastructure may process basic network request information (such as IP address and browser details) required to deliver pages reliably. On form pages, Cloudflare Turnstile processes technical challenge signals to issue a single-use verification token sent with your submission.",
          "Coral Swift stores zero persistent first-party cookies on your device. Hosting logs and Cloudflare security verification processing remain subject to standard operational limits rather than long-term behavioral profiling.",
        ],
      },
      {
        heading: "7. Managing Cookies",
        paragraphs: [
          "You can manage, block, or clear cookies and site data at any time through your web browser's privacy settings, or browse using a private window.",
          "Please note that blocking all scripts or third-party security checks may prevent Cloudflare Turnstile from running, which can stop online forms from submitting.",
        ],
      },
      {
        heading: "8. Privacy and Security",
        paragraphs: [
          "Website traffic is protected over HTTPS in production, and we minimize client-side storage to reduce unnecessary data exposure. Please avoid entering sensitive personal, health, or financial records into public enquiry forms.",
        ],
      },
      {
        heading: "9. Privacy Policy",
        paragraphs: [
          "To learn how Coral Swift handles business contact details and enquiry records you submit through our forms, please review our Privacy Policy.",
        ],
        links: [{ label: "Read our Privacy Policy", href: "/privacy" }],
      },
      {
        heading: "10. Contact",
        paragraphs: [
          "If you have any questions about this Cookie Policy or how your information is handled, please reach out through our Contact page or submit a data privacy request.",
        ],
        links: [
          { label: "Contact Coral Swift", href: "/contact" },
          { label: "Submit a privacy request", href: "/privacy#privacy-request" },
        ],
      },
    ],
  },
  "data-protection": {
    title: "Data Protection Notice",
    eyebrow: "Legal & Governance",
    lead: "Operational data-handling controls and regulatory transfer disclosures are pending formal security and legal validation.",
    summary:
      "Coral Swift separates public website intake from sensitive partner diligence records and prohibits the collection of regulated consumer, patient, or banking records via public web forms.",
    points: [
      "Strategic merger/integration enquiries and uploaded corporate financial records are designed to be restricted to authorized reviewers only and excluded from public search indexing.",
      "Service listings covering healthcare or financial operations do not imply HIPAA, SOC 2, ISO 27001, or PCI DSS certification unless separately verified and authorized.",
      "Client-specific data-processing addenda (DPAs) or business-associate terms are governed by executed project agreements rather than public web intake.",
    ],
    pendingItems: [
      "Confirmed backend object-storage encryption, malware scanning, and automated retention-purge controls.",
      "Designated Data Protection Officer / security incident contact.",
    ],
  },
  "partner-guidelines": {
    title: "Partner Guidelines",
    eyebrow: "Legal & Governance",
    lead: "Basic submission standards and code of conduct for organizations working with the Coral Swift partner network.",
    summary:
      "Prospective delivery organizations are asked to submit accurate, verifiable corporate information and refrain from sharing confidential third-party client or individual records during initial screening.",
    points: [
      "Authorized representatives should provide verifiable registration, workforce, financial, and reference information when completing the Partner Application.",
      "Applicant claims regarding capabilities, staffing, and certifications must reflect current verified status.",
      "Publication of any partner relationship, case study, or corporate logo on Coral Swift channels requires prior written verification and mutual approval.",
    ],
    pendingItems: [
      "Business confirmation of uniform vs. pathway-specific eligibility thresholds.",
      "Approved Partner Portal terms of access and onboarding SLA documentation.",
    ],
  },
};

export const COUNTRY_OPTIONS = [
  // Primary delivery corridor & key corporate markets
  { value: "US", label: "United States" },
  { value: "IN", label: "India" },
  { value: "GB", label: "United Kingdom" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  { value: "SG", label: "Singapore" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "NL", label: "Netherlands" },
  { value: "IE", label: "Ireland" },
  { value: "CH", label: "Switzerland" },
  { value: "JP", label: "Japan" },
  // Additional international ISO 3166-1 alpha-2 jurisdictions
  { value: "AT", label: "Austria" },
  { value: "BH", label: "Bahrain" },
  { value: "BE", label: "Belgium" },
  { value: "BR", label: "Brazil" },
  { value: "DK", label: "Denmark" },
  { value: "FI", label: "Finland" },
  { value: "HK", label: "Hong Kong SAR" },
  { value: "ID", label: "Indonesia" },
  { value: "IL", label: "Israel" },
  { value: "IT", label: "Italy" },
  { value: "KW", label: "Kuwait" },
  { value: "LU", label: "Luxembourg" },
  { value: "MY", label: "Malaysia" },
  { value: "MX", label: "Mexico" },
  { value: "NZ", label: "New Zealand" },
  { value: "NO", label: "Norway" },
  { value: "OM", label: "Oman" },
  { value: "PH", label: "Philippines" },
  { value: "PL", label: "Poland" },
  { value: "PT", label: "Portugal" },
  { value: "QA", label: "Qatar" },
  { value: "SA", label: "Saudi Arabia" },
  { value: "ZA", label: "South Africa" },
  { value: "KR", label: "South Korea" },
  { value: "ES", label: "Spain" },
  { value: "SE", label: "Sweden" },
  { value: "TW", label: "Taiwan" },
  { value: "TH", label: "Thailand" },
  { value: "VN", label: "Vietnam" },
] as const;

export const COUNTRIES = COUNTRY_OPTIONS;
