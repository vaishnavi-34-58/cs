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
    description: "IT delivery, Non-IT operations, and partnership governance.",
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
    label: "Partnership Ecosystem",
    description: "Global-to-local delivery model and evaluation workflow.",
  },
  {
    href: "/partnerships#pathways",
    label: "Engagement Pathways",
    description: "Strategic merger, direct project, and vendor/subcontracting tracks.",
  },
  {
    href: "/partnerships#criteria",
    label: "Proposed Screening Criteria",
    description: "Live catalog benchmarks pending pathway confirmation.",
  },
  {
    href: "/partnerships/apply",
    label: "Partner Application",
    description: "Multi-step qualification intake and capability submission.",
  },
  {
    href: "/strategic-discussions",
    label: "Strategic & M&A Discussions",
    description: "Confidential structural integration and long-term alignment.",
  },
];

export const PILLARS = [
  {
    eyebrow: "Demand & Delivery",
    title: "Project Solutions",
    description:
      "International project requirement discovery, scope validation, technical alignment, and structured delivery coordination across IT and Non-IT domains.",
    href: "/services",
    cta: "Explore IT & Non-IT solutions",
  },
  {
    eyebrow: "Qualification",
    title: "Partner Ecosystem",
    description:
      "Disciplined vendor discovery, capability assessment, operational due diligence, staffing alignment, and structured onboarding of qualified delivery firms.",
    href: "/partnerships",
    cta: "Review partnership pathways",
  },
  {
    eyebrow: "Governance & Growth",
    title: "Governance & Growth",
    description:
      "Transparent commercial frameworks, milestone reporting, client-aligned quality assurance, and sustainable cross-border business relationships.",
    href: "/about",
    cta: "Learn about our governance",
  },
] as const;

export const STAGES = [
  [
    "International demand",
    "An international business defines a software, infrastructure, or operational delivery need.",
  ],
  [
    "Requirement validation",
    "Scope boundaries, expected volumes, security expectations, and timelines are clarified.",
  ],
  [
    "Partner due diligence",
    "Candidate delivery organizations are assessed against technical, operational, and financial criteria.",
  ],
  [
    "Scoping and contracting",
    "Responsibilities, commercial milestones, confidentiality, and governance terms are formally agreed.",
  ],
  [
    "Delivery and QA",
    "Execution proceeds against agreed deliverables, turnaround metrics, and quality controls.",
  ],
  [
    "Reporting and improvement",
    "Progress is reviewed regularly, bottlenecks are resolved, and long-term capacity scales thoughtfully.",
  ],
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Expression of Interest & Discovery",
    detail:
      "Submission of company profile, core service portfolio, infrastructure overview, and preferred engagement pathway.",
    gate: "Initial Track & Portfolio Intake",
    outputs: [
      "Organization identity & year-established record",
      "Selected IT / Non-IT service capabilities",
      "Preferred engagement track selection",
    ],
  },
  {
    step: "02",
    title: "Eligibility Verification",
    detail:
      "Review of registration records, operating history, workforce evidence, and turnover thresholds where applicable.",
    gate: "Registration & Baseline Confirmation",
    outputs: [
      "Corporate registration documentation review",
      "Workforce scale & operating age verification",
      "Annual turnover threshold check for direct track",
    ],
  },
  {
    step: "03",
    title: "Capability & Reference Review",
    detail:
      "Evaluation of domain depth, management strength, technical governance, information security practices, and references.",
    gate: "Reference & Operational Readiness",
    outputs: [
      "Domain delivery track-record assessment",
      "Two client reference checks",
      "Infrastructure & data-boundary summary review",
    ],
  },
  {
    step: "04",
    title: "Commercial & Legal Alignment",
    detail:
      "Structured review of scope boundaries, pricing transparency, confidentiality, IP terms, and payment milestones.",
    gate: "Commercial Terms & Confidentiality",
    outputs: [
      "Clear milestone pricing & acceptance alignment",
      "IP ownership & confidentiality obligations",
      "Mutual governance escalation boundaries",
    ],
  },
  {
    step: "05",
    title: "Pilot / Structured Onboarding",
    detail:
      "Controlled kickoff anchored by documented milestones, reporting cadence, and acceptance criteria.",
    gate: "Controlled Mobilization Gate",
    outputs: [
      "Documented initial pilot deliverables",
      "Authorized portal invitation upon reviewer approval",
      "Kickoff reporting cadence establishment",
    ],
  },
  {
    step: "06",
    title: "Scale-Up & Ongoing Evaluation",
    detail:
      "Measured expansion of assignments aligned to verified delivery quality, capacity, and international client demand.",
    gate: "Sustained QA & Capacity Expansion",
    outputs: [
      "Ongoing turnaround and quality reviews",
      "Measured expansion matched to buyer demand",
      "Long-term commercial partnership continuity",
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
    scope: "Bespoke backend services, middleware integrations, and workflow automation.",
    serviceSlug: "custom-software-development",
  },
  cloud_infrastructure: {
    title: "Cloud & Infrastructure Support",
    scope: "Environment architecture, migrations, CI/CD pipelines, and observability.",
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
    scope: "Reconciliation preparation, transfer-agency admin, and reporting checks.",
    serviceSlug: "mutual-fund-operations",
  },
  back_office: {
    title: "Back-Office Support",
    scope: "Order administration, invoice matching, vendor onboarding, and CRM hygiene.",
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
    tag: "Executive Track",
    title: "Strategic merger / integration",
    description:
      "For established organizations exploring deeper structural alignment, shared international reach, or strategic integration, subject to comprehensive legal, financial, and operational due diligence.",
    href: "/strategic-discussions",
    cta: "Start a confidential discussion",
    criteriaNote: "Confidential executive review",
  },
  {
    key: "direct_project_engagement",
    tag: "Direct Track",
    title: "Direct project engagement",
    description:
      "For financially established delivery partners meeting proposed direct-allocation thresholds (including INR 2 crore turnover benchmark) and project-specific technical qualifications.",
    href: "/partnerships/apply",
    cta: "Apply for direct engagement",
    criteriaNote: "Proposed criteria apply",
  },
  {
    key: "vendor_subcontracting",
    tag: "Specialized Track",
    title: "Vendor / subcontracting",
    description:
      "For specialized technology or operational firms demonstrating strong domain execution and service-level discipline, subject to separate scoping and commercial approval.",
    href: "/partnerships/apply",
    cta: "Apply as a vendor partner",
    criteriaNote: "Domain & SLA approval",
  },
] as const;

export const OPPS = [
  {
    domain: "IT",
    title: "Enterprise ERP implementation",
    scope: "HRMS, finance, workflow automation, reporting, and enterprise integrations.",
    serviceSlug: "erp-solutions",
  },
  {
    domain: "IT",
    title: "Web and application development",
    scope: "Corporate portals, customer-facing applications, APIs, QA, and long-term maintenance.",
    serviceSlug: "web-applications-and-business-portals",
  },
  {
    domain: "Non-IT operations",
    title: "Healthcare operations",
    scope:
      "Medical coding, billing, and administrative documentation workflows under client-defined quality controls.",
    serviceSlug: "medical-coding-and-billing",
  },
  {
    domain: "Non-IT operations",
    title: "Financial process operations",
    scope:
      "KYC review support, mortgage documentation, mutual-fund data processing, and reconciliation.",
    serviceSlug: "banking-kyc-operations",
  },
  {
    domain: "Non-IT operations",
    title: "High-volume document operations",
    scope:
      "Data entry, XML conversion, taxonomy indexing, multi-pass verification, and quality control.",
    serviceSlug: "data-entry-and-document-processing",
  },
] as const;

export const WHY_PARTNER = [
  {
    title: "Pre-Validated International Requirements",
    description:
      "Scopes are clarified with international buyers prior to partner allocation, reducing ambiguity and wasted pre-sales cycles.",
  },
  {
    title: "Structured Qualification & Fairness",
    description:
      "Every partner is evaluated consistently on verifiable capabilities, operational depth, and execution readiness—never automated black-box scoring.",
  },
  {
    title: "Transparent Commercial Governance",
    description:
      "Clear milestone definitions, commercial alignment, and documented acceptance gates protect both buyers and delivery partners.",
  },
  {
    title: "Measurable Quality & Long-Term Continuity",
    description:
      "Structured QA reviews and continuous improvement loops support pilot-to-scale growth grounded in real delivery outcomes.",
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

export type LegalDoc = {
  title: string;
  eyebrow: string;
  lead: string;
  summary: string;
  points: string[];
  pendingItems: string[];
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
    lead: "Formal cookie and analytics consent disclosures are pending business confirmation of hosting and telemetry tooling.",
    summary:
      "This public website currently operates without third-party advertising trackers, behavioral profiling scripts, or marketing cookies.",
    points: [
      "No third-party analytics or advertising cookies are loaded in the current build.",
      "If privacy-respecting analytics or bot-protection cookies are introduced prior to production launch, an explicit consent preference mechanism will be enabled where legally required.",
      "Strictly necessary technical browser state (such as navigation state in memory) does not persist personal tracking profiles.",
    ],
    pendingItems: [
      "Final selection of hosting CDN, spam/bot-protection provider, and consent-aware analytics tools.",
      "Jurisdiction-specific cookie preference banner and granular opt-in controls if non-essential scripts are added.",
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
    lead: "Indicative submission standards and conduct expectations for organizations engaging with the Coral Swift partner ecosystem.",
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
