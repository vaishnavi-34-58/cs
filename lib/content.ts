import { IT_SERVICES, NON_IT_SERVICES } from "./services-data";
import {
  COLLABORATION_GUIDELINES_DOC,
  DATA_PROTECTION_NOTICE_DOC,
  PRIVACY_POLICY_DOC,
  TERMS_AND_CONDITIONS_DOC,
  type LegalRichSection,
  type LegalTextRun,
} from "./legal-documents";

export type NavItem = {
  href: string;
  label: string;
};

export const NAV: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Solutions" },
  { href: "/collaborate", label: "Collaborate" },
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

export const PROJECTS_MENU = [
  {
    href: "/projects",
    label: "Available Projects",
    description: "Explore projects currently available for collaboration.",
  },
  {
    href: "/projects/completed",
    label: "Completed Projects",
    description: "View completed delivery projects and outcomes.",
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    description: "Read detailed project case studies and success stories.",
  },
];

export const COLLABORATE_MENU = [
  {
    href: "/collaborate",
    label: "Collaboration Overview",
    description: "How we connect international client initiatives with qualified delivery teams.",
  },
  {
    href: "/collaborate#pathways",
    label: "Collaboration Models",
    description: "Explore direct project delivery and specialized vendor collaboration tracks.",
  },
  {
    href: "/collaborate#corridor",
    label: "Global Delivery Model",
    description: "How international demand is scoped and allocated to capable teams.",
  },
  {
    href: "/collaborate/apply",
    label: "Collaboration Application",
    description: "Submit your company profile, capabilities, and supporting documents.",
  },
];

export const PILLARS = [
  {
    eyebrow: "Client Delivery",
    title: "Project Solutions",
    description:
      "We help businesses clarify their software, cloud, and operational requirements, assign suitable delivery teams, and coordinate work from scoping to handover.",
    href: "/services",
    cta: "Explore all solutions",
  },
  {
    eyebrow: "Delivery Collaboration",
    title: "Structured Collaboration",
    description:
      "Specialist engineering and back-office organizations work within clear engagement tracks aligned to domain capabilities and agreed expectations.",
    href: "/collaborate",
    cta: "Explore collaboration tracks",
  },
  {
    eyebrow: "Clear Governance",
    title: "Open & Dependable Operations",
    description:
      "Written scopes, transparent commercial terms, milestone checkpoints, and regular progress reviews keep delivery aligned for both clients and teams.",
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
    "Team review & allocation",
    "We evaluate candidate delivery teams on technical skills, capacity, and proven track record.",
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
    key: "direct_project_engagement",
    tag: "",
    title: "Direct project delivery",
    description:
      "For established delivery organizations with end-to-end engineering or operations capability ready to manage complete client projects.",
    href: "/collaborate/apply?pathway=direct_project_engagement",
    cta: "Collaborate on direct delivery",
    criteriaNote: "End-to-end delivery track",
  },
  {
    key: "vendor_subcontracting",
    tag: "",
    title: "Vendor & specialist collaboration",
    description:
      "For specialized technology or operations teams delivering focused project modules with dependable quality and clear service standards.",
    href: "/collaborate/apply?pathway=vendor_subcontracting",
    cta: "Collaborate with us",
    criteriaNote: "Specialized module delivery",
  },
] as const;

export const OPPS = [
  {
    domain: "IT",
    title: "Enterprise ERP Implementation",
    scope: "HRMS, finance, workflow automation, reporting, and enterprise integrations.",
    serviceSlug: "erp-solutions",
  },
  {
    domain: "IT",
    title: "Web Applications & Business Portals",
    scope: "Corporate portals, customer-facing applications, APIs, QA, and support.",
    serviceSlug: "web-applications-and-business-portals",
  },
  {
    domain: "Non-IT Operations",
    title: "Medical Coding & Billing",
    scope:
      "Coding review, charge verification, claims preparation, and billing queues.",
    serviceSlug: "medical-coding-and-billing",
  },
  {
    domain: "Non-IT Operations",
    title: "Banking KYC Operations",
    scope:
      "Entity KYC documentation review, checklist verification, and refresh queues.",
    serviceSlug: "banking-kyc-operations",
  },
  {
    domain: "Non-IT Operations",
    title: "Document Processing & Conversion",
    scope:
      "Digitization, XML conversion, indexing, verification, and quality control.",
    serviceSlug: "data-entry-and-document-processing",
  },
] as const;

export const WHY_COLLABORATE = [
  {
    title: "Pre-Checked Client Requirements",
    description:
      "We clarify project goals, technical needs, and budgets with clients before matching delivery teams, saving you wasted sales time.",
  },
  {
    title: "Fair & Transparent Evaluation",
    description:
      "Every delivery organization is evaluated fairly on real capabilities, team depth, and proven work—never black-box algorithms.",
  },
  {
    title: "Clear Pricing & Contracts",
    description:
      "Milestone-based payments, well-defined sign-offs, and fair commercial terms protect both clients and delivery organizations.",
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
    title: "Structuring Cross-Border Project Scoping Before Team Allocation",
    summary:
      "Planned brief examining how upfront requirement validation, volume baselining, and milestone acceptance criteria prevent mid-project drift.",
    status: "Editorial review in progress",
  },
  {
    category: "Delivery Readiness",
    title: "Preparing Operational & Financial Evidence for Enterprise Due Diligence",
    summary:
      "Planned guidance for IT and BPO delivery firms preparing registration, staffing, infrastructure, and reference packages.",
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
    category: "Collaboration Models",
    title: "Evaluating Direct Engagement vs. Subcontracted Module Delivery",
    summary:
      "Planned executive note comparing commercial trade-offs and governance requirements across cross-border collaboration tracks.",
    status: "Editorial review in progress",
  },
] as const;

export type LegalSlug =
  | "privacy"
  | "terms"
  | "cookies"
  | "data-protection"
  | "collaboration-guidelines";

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
  introRuns?: LegalTextRun[];
  points: string[];
  pendingItems: string[];
  lastUpdated?: string;
  isFinalized?: boolean;
  heroCaption?: string;
  overviewHeading?: string;
  sections?: LegalSection[];
  richSections?: LegalRichSection[];
  noteTitle?: string;
  noteBody?: string;
};

export const LEGAL_DOCS: Record<LegalSlug, LegalDoc> = {
  privacy: PRIVACY_POLICY_DOC,
  terms: TERMS_AND_CONDITIONS_DOC,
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
          "Temporary in-memory browser state while you complete multi-step forms.",
          "Self-hosted website assets (fonts and icons) served directly from the site.",
        ],
      },
      {
        heading: "3. Essential Security",
        paragraphs: [
          "Public forms transmit directly over HTTPS to Coral Swift backend endpoints with standard transport and server-side validation controls.",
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
          "When you visit the website, standard hosting infrastructure may process basic network request information (such as IP address and browser details) required to deliver pages reliably.",
          "Coral Swift stores zero persistent first-party cookies on your device, and hosting logs remain subject to standard operational limits rather than long-term behavioral profiling.",
        ],
      },
      {
        heading: "7. Managing Cookies",
        paragraphs: [
          "You can manage, block, or clear cookies and site data at any time through your web browser's privacy settings, or browse using a private window.",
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
  "data-protection": DATA_PROTECTION_NOTICE_DOC,
  "collaboration-guidelines": COLLABORATION_GUIDELINES_DOC,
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
