import { SERVICE_IMAGES } from "./images";

export type ServiceCategory = "it" | "non-it";

export type ServiceCapability = {
  title: string;
  description: string;
};

export type ServiceDetail = {
  slug: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  shortSummary: string;
  heroLead: string;
  overview: string[];
  useCases: string[];
  capabilities: ServiceCapability[];
  engagementApproach: string[];
  enquiryInputs: string[];
  disclaimer: string;
  relatedSlugs: string[];
  enquiryDomain: "IT" | "Non-IT operations";
};

export const SERVICES: ServiceDetail[] = [
  // ---------------------------------------------------------------------------
  // IT SOLUTIONS (6)
  // ---------------------------------------------------------------------------
  {
    slug: "erp-solutions",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "ERP Solutions",
    shortSummary:
      "Core enterprise planning, finance, HRMS, inventory, and workflow automation coordinated with specialized implementation partners.",
    heroLead:
      "Structured delivery coordination for enterprise resource planning initiatives spanning finance, human capital, procurement, and multi-system integrations.",
    overview: [
      "Enterprise ERP programs require deep domain alignment across accounting, supply chain, HR operations, and legacy data migration. Coral Swift scopes international business requirements and aligns them with qualified delivery partners experienced in disciplined rollout governance.",
      "Rather than treating ERP implementation as isolated software configuration, engagements are structured around clear milestone acceptance criteria, documentation standards, user-acceptance cycles, and controlled post-go-live stabilization.",
    ],
    useCases: [
      "Finance, general ledger, multi-entity consolidation, and automated reconciliation workflows",
      "HRMS, payroll readiness integrations, employee lifecycle records, and role-based access workflows",
      "Procurement, inventory tracking, vendor order orchestration, and fulfillment reporting",
      "Legacy ERP data cleansing, schema mapping, and phased cutover execution",
      "Custom API bridges connecting ERP cores to CRM, billing, and operational reporting platforms",
    ],
    capabilities: [
      {
        title: "Functional Scoping & Gap Analysis",
        description:
          "Translating business processes into documented module requirements, interface maps, and clear milestone boundaries before partner allocation.",
      },
      {
        title: "Configuration & Extension Engineering",
        description:
          "Workflow automation, approval hierarchies, custom report builders, and modular extensions aligned with client governance.",
      },
      {
        title: "Enterprise System Integration",
        description:
          "Controlled data synchronization across CRM, payroll, banking feeds, warehouse tools, and operational dashboards.",
      },
      {
        title: "Cutover Verification & Hypercare",
        description:
          "Structured UAT tracking, data reconciliation checks, runbooks, and transition into scheduled maintenance support.",
      },
    ],
    engagementApproach: [
      "Validate current business workflows, target modules, user count, and integration constraints prior to partner matching.",
      "Qualify implementation partners against relevant ERP module experience, delivery track record, and information-security practices.",
      "Establish fixed milestone deliverables, UAT sign-off gates, and weekly executive status visibility.",
      "Transition completed rollouts into documented operational support and enhancement governance.",
    ],
    enquiryInputs: [
      "Target ERP platform or whether platform evaluation is part of the requirement",
      "Priority functional modules (finance, HRMS, inventory, procurement, or reporting)",
      "Existing systems requiring integration and approximate user or entity footprint",
      "Expected timeline, phased rollout priorities, and internal stakeholder structure",
      "Data-residency, access-control, or documentation requirements (no personal or financial records)",
    ],
    disclaimer:
      "Service categories reflect capabilities coordinated through qualified delivery partners. Listing ERP Solutions does not imply software vendor partnership status or specific platform certifications unless independently verified.",
    relatedSlugs: [
      "custom-software-development",
      "digital-transformation",
      "web-applications-and-business-portals",
    ],
    enquiryDomain: "IT",
  },
  {
    slug: "web-applications-and-business-portals",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "Web Applications and Business Portals",
    shortSummary:
      "Customer portals, partner workspaces, internal dashboards, and API-driven web systems designed for operational reliability.",
    heroLead:
      "Role-aware web applications and corporate portals engineered around structured workflows, clear data boundaries, and maintainable front-to-back architecture.",
    overview: [
      "Modern B2B organizations depend on reliable web portals for partner onboarding, customer self-service, internal operations review, and document workflows. Coral Swift matches international portal requirements with engineering partners able to execute clean UI systems and resilient API integrations.",
      "Every engagement emphasizes accessible interfaces, clear authorization boundaries between user roles, predictable API contracts, and clean maintainability after launch.",
    ],
    useCases: [
      "B2B client and vendor onboarding portals with structured profile and document submission",
      "Internal operations consoles for intake triage, task assignment, and review queues",
      "Role-restricted executive reporting dashboards and export workflows",
      "Customer-facing self-service request hubs integrated with backend ticketing or CRM systems",
      "Multi-step web intake workflows with server-side validation and audit-ready state tracking",
    ],
    capabilities: [
      {
        title: "Responsive Frontend Engineering",
        description:
          "Modern TypeScript and React/Next.js application architectures built for desktop, tablet, and mobile accessibility.",
      },
      {
        title: "API Design & Backend Integration",
        description:
          "RESTful and webhook-driven integrations linking portals to databases, document storage, and identity providers.",
      },
      {
        title: "Role-Based Workflow Architecture",
        description:
          "Explicit separation between public intake, partner workspaces, and internal administrative approval routes.",
      },
      {
        title: "Quality Assurance & Cross-Browser Verification",
        description:
          "Automated component, integration, and responsive layout testing prior to staging and production release.",
      },
    ],
    engagementApproach: [
      "Define user roles, primary portal journeys, data boundaries, and integration touchpoints during requirement validation.",
      "Select delivery partners vetted for full-stack TypeScript/web architecture, accessibility discipline, and code documentation.",
      "Deliver iterative staging milestones with testable user journeys and formal security/validation checks.",
      "Support production deployment readiness, runbook handover, and ongoing feature evolution.",
    ],
    enquiryInputs: [
      "Primary user groups (customers, partners, internal staff) and core workflows",
      "Existing APIs, authentication systems, or legacy portals to integrate with or replace",
      "Preferred technology stack constraints, hosting environment, and browser support expectations",
      "Target launch window and whether ongoing maintenance support is required post-release",
      "Document or file-handling requirements (business-level overview only)",
    ],
    disclaimer:
      "Categories represent coordinated partner delivery capabilities. Portal accessibility, security, and hosting compliance remain governed by project-specific technical specifications and client-approved acceptance testing.",
    relatedSlugs: [
      "custom-software-development",
      "software-testing-and-maintenance",
      "cloud-and-infrastructure",
    ],
    enquiryDomain: "IT",
  },
  {
    slug: "custom-software-development",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "Custom Software Development",
    shortSummary:
      "Bespoke backend services, middleware integrations, workflow engines, and domain-specific software built to exact operational specs.",
    heroLead:
      "Tailored software engineering for business-critical logic, legacy system bridges, and specialized operational tools where off-the-shelf software falls short.",
    overview: [
      "When proprietary operational workflows or complex system integrations dictate custom architecture, delivery success relies on disciplined specification, modular engineering, and transparent source-code governance.",
      "Coral Swift structures custom development scopes clearly before partner assignment, ensuring engineering teams work from unambiguous acceptance criteria, documented APIs, and continuous code-quality verification.",
    ],
    useCases: [
      "Custom workflow automation engines and approval routing services tailored to internal policy",
      "Middleware layers synchronizing disparate legacy databases, third-party APIs, and reporting stores",
      "Data ingestion, transformation, validation, and structured export pipelines",
      "Re-engineering monolithic internal utilities into modular, maintainable services",
      "API-first product extensions supporting specialized commercial or partner operations",
    ],
    capabilities: [
      {
        title: "Architecture & Technical Design",
        description:
          "Data modeling, API contract specification, separation of concerns, and maintainable repository structure.",
      },
      {
        title: "Full-Lifecycle Application Build",
        description:
          "Backend services, relational database schemas, asynchronous processing, and automated unit/integration test suites.",
      },
      {
        title: "Legacy Modernization & Refactoring",
        description:
          "Incremental decoupling of brittle legacy components into documented, testable modules without operational disruption.",
      },
      {
        title: "Documentation & Knowledge Transfer",
        description:
          "Clean developer documentation, deployment guides, and structured handover to client engineering teams.",
      },
    ],
    engagementApproach: [
      "Clarify functional scope, non-functional latency/throughput needs, and intellectual-property governance.",
      "Match requirements with partners vetted for engineering rigor, code review standards, and automated testing maturity.",
      "Enforce version-controlled milestone deliveries with peer-reviewed architecture checkpoints.",
      "Conduct structured QA verification and clean codebase handover at project closure.",
    ],
    enquiryInputs: [
      "Problem statement and why off-the-shelf platforms do not fit the workflow",
      "Expected system integrations, database environment, or preferred programming ecosystem",
      "Estimated transaction/user scale and critical reliability expectations",
      "Team collaboration model (dedicated delivery pod vs milestone-scoped build)",
      "Expected timeline and documentation/handover requirements",
    ],
    disclaimer:
      "All intellectual property, source-code ownership, and commercial terms are governed solely by executed project agreements. Illustrative scopes do not guarantee partner availability prior to formal due diligence.",
    relatedSlugs: [
      "erp-solutions",
      "web-applications-and-business-portals",
      "software-testing-and-maintenance",
    ],
    enquiryDomain: "IT",
  },
  {
    slug: "cloud-and-infrastructure",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "Cloud and Infrastructure",
    shortSummary:
      "Environment architecture, cloud migration support, CI/CD automation, observability, and ongoing infrastructure operations.",
    heroLead:
      "Disciplined cloud architecture, deployment automation, and infrastructure support designed for predictability, environment isolation, and operational visibility.",
    overview: [
      "Reliable digital platforms depend on cleanly separated development, staging, and production environments, reproducible infrastructure definitions, and clear operational monitoring.",
      "Coral Swift coordinates infrastructure support engagements with qualified technical partners capable of structured cloud migrations, containerization, automated deployment pipelines, and ongoing operational runbooks.",
    ],
    useCases: [
      "Structured migration of on-premise workloads to managed cloud hosting environments",
      "Environment separation (dev, staging, production) with infrastructure-as-code definitions",
      "CI/CD build, automated test gating, and controlled rollback pipeline setup",
      "Centralized logging, uptime alerting, backup verification, and disaster-recovery rehearsal support",
      "Cloud cost hygiene, resource right-sizing, and access-control hardening reviews",
    ],
    capabilities: [
      {
        title: "Cloud Migration & Environment Setup",
        description:
          "Systematic workload assessment, dependency mapping, and staged environment cutovers with rollback paths.",
      },
      {
        title: "Automation & Release Pipelines",
        description:
          "Reproducible build/deploy workflows, environment variable isolation, and release verification gates.",
      },
      {
        title: "Monitoring & Reliability Engineering",
        description:
          "Health checks, structured log aggregation, incident escalation runbooks, and scheduled backup verification.",
      },
      {
        title: "Network & Access Hygiene",
        description:
          "Least-privilege IAM alignment, private storage configuration, TLS enforcement, and security-header hardening.",
      },
    ],
    engagementApproach: [
      "Audit current hosting topology, application dependencies, uptime expectations, and data-residency constraints.",
      "Verify delivery partner operational maturity, incident-response workflows, and infrastructure engineering skills.",
      "Execute infrastructure changes in staged environments before touching production workloads.",
      "Establish ongoing operational cadence with transparent monitoring metrics and maintenance windows.",
    ],
    enquiryInputs: [
      "Current hosting setup (on-premise, single cloud, or hybrid) and target cloud direction",
      "Key workloads (web applications, databases, private file storage, background workers)",
      "Target time-zone coverage for operational monitoring or support windows",
      "Backup, retention, or regional hosting preferences (no credentials or private keys)",
      "Expected milestone timeline and whether migration or ongoing operations is needed",
    ],
    disclaimer:
      "Cloud infrastructure services are delivered through vetted partner organizations under agreed scope and operational SLAs. Listing this category does not assert SOC 2, ISO 27001, or cloud provider tier certifications.",
    relatedSlugs: [
      "custom-software-development",
      "software-testing-and-maintenance",
      "digital-transformation",
    ],
    enquiryDomain: "IT",
  },
  {
    slug: "software-testing-and-maintenance",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "Software Testing and Maintenance",
    shortSummary:
      "Structured QA automation, regression verification, release readiness checks, defect triage, and long-term application upkeep.",
    heroLead:
      "Dedicated verification and lifecycle maintenance disciplines that keep production applications stable, regression-free, and responsive to business change.",
    overview: [
      "Software value erodes quickly without disciplined regression testing, dependency hygiene, and structured defect triage. Coral Swift connects organizations with QA and maintenance partners that treat quality verification as an engineering discipline rather than an afterthought.",
      "Engagements cover manual exploratory verification, automated browser and API regression suites, responsive checks, accessibility verification, and structured ongoing enhancement support.",
    ],
    useCases: [
      "End-to-end automated regression suites covering critical business intake and portal journeys",
      "Cross-browser and responsive verification across desktop, tablet, and mobile viewports",
      "Structured UAT coordination, defect reproduction, and release readiness sign-off reporting",
      "Scheduled dependency updates, vulnerability patching, and legacy bug resolution",
      "Ongoing L2/L3 application maintenance governed by clear response and escalation tiers",
    ],
    capabilities: [
      {
        title: "Functional & Regression Automation",
        description:
          "Maintainable browser and API test suites integrated into release pipelines to catch regressions early.",
      },
      {
        title: "Accessibility & Responsive Verification",
        description:
          "Keyboard navigation, focus management, contrast verification, and zero-overflow layout auditing.",
      },
      {
        title: "Managed Defect Triage & Resolution",
        description:
          "Reproducible issue tracking, root-cause diagnostics, hotfix governance, and release notes.",
      },
      {
        title: "Long-Term Application Stewardship",
        description:
          "Minor feature enhancements, runtime upgrades, performance tuning, and documentation upkeep.",
      },
    ],
    engagementApproach: [
      "Baseline existing application architecture, release cadence, and recurring defect patterns.",
      "Assign vetted QA/maintenance partners with proven automated testing and defect-management discipline.",
      "Establish clear test coverage priorities, bug severity classifications, and release approval workflows.",
      "Provide regular quality metrics, test execution summaries, and continuous improvement recommendations.",
    ],
    enquiryInputs: [
      "Application type (web portal, ERP extension, APIs, internal tools) and technology stack",
      "Current testing state (manual only, partial automation, or greenfield QA setup)",
      "Desired mix of standalone QA verification vs ongoing code maintenance and bug fixes",
      "Release frequency and required overlap with US or international product teams",
      "Key quality priorities (functional reliability, mobile responsiveness, accessibility, or uptime)",
    ],
    disclaimer:
      "Testing and maintenance scopes are defined per engagement. No specific availability percentage or security certification is implied unless formally agreed in executed service contracts.",
    relatedSlugs: [
      "web-applications-and-business-portals",
      "custom-software-development",
      "cloud-and-infrastructure",
    ],
    enquiryDomain: "IT",
  },
  {
    slug: "digital-transformation",
    category: "it",
    categoryLabel: "IT Solutions",
    title: "Digital Transformation",
    shortSummary:
      "Phased modernization of manual processes, fragmented spreadsheets, and legacy workflows into integrated digital operating models.",
    heroLead:
      "Pragmatic, staged modernization programs replacing disconnected manual operations with unified digital workflows, clear governance, and measurable outcomes.",
    overview: [
      "Effective digital transformation does not require disruptive rip-and-replace projects. Coral Swift focuses on pragmatic, milestone-driven modernization—turning paper-heavy, spreadsheet-bound, or siloed processes into structured digital workflows.",
      "By combining IT software engineering partners with operational process expertise, initiatives align technical implementation with actual day-to-day team adoption.",
    ],
    useCases: [
      "Replacing email-and-spreadsheet intake chains with structured web portals and routing workflows",
      "Modernizing legacy internal databases into cloud-ready web applications with audit trails",
      "Digitizing physical and PDF document workflows into indexed, searchable operational queues",
      "Consolidating fragmented regional operational reporting into standardized executive metrics",
      "Phased transition planning connecting software modernization with operational team onboarding",
    ],
    capabilities: [
      {
        title: "Process Discovery & Modernization Roadmap",
        description:
          "Mapping bottlenecks across current manual steps and sequencing high-impact digitization milestones.",
      },
      {
        title: "Cross-System Workflow Orchestration",
        description:
          "Connecting front-office intake, back-office verification, and executive reporting without manual re-keying.",
      },
      {
        title: "Controlled Phased Rollout",
        description:
          "Pilot deployments with defined acceptance gates before broader operational cutover.",
      },
      {
        title: "Operational Alignment & Documentation",
        description:
          "SOP documentation, user guides, and governance dashboards supporting smooth team adoption.",
      },
    ],
    engagementApproach: [
      "Identify high-friction manual workflows and quantify operational bottlenecks before writing code.",
      "Assemble cross-functional IT and operational partners matched to the modernization roadmap.",
      "Deliver tangible pilot milestones early so business stakeholders validate operational fit.",
      "Review adoption metrics and refine subsequent phases through continuous improvement governance.",
    ],
    enquiryInputs: [
      "Current operational bottlenecks (manual workflows, legacy tools, or disconnected systems)",
      "Primary business objectives (turnaround speed, audit visibility, error reduction, or scalability)",
      "Departments or regions affected by the modernization effort",
      "Existing core platforms that must remain in place during transition",
      "Target pilot timeline and phased implementation expectations",
    ],
    disclaimer:
      "Transformation engagements are scoped iteratively with formal milestone sign-offs. All timelines and commercial terms depend on finalized discovery and partner due diligence.",
    relatedSlugs: [
      "erp-solutions",
      "cloud-and-infrastructure",
      "data-entry-and-document-processing",
    ],
    enquiryDomain: "IT",
  },

  // ---------------------------------------------------------------------------
  // NON-IT & BUSINESS OPERATIONS (7)
  // ---------------------------------------------------------------------------
  {
    slug: "medical-coding-and-billing",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Medical Coding and Billing",
    shortSummary:
      "Structured coding review, charge capture support, claims preparation, and billing workflow coordination through vetted healthcare-operations partners.",
    heroLead:
      "Disciplined revenue-cycle documentation, coding support, and billing operations coordinated with specialized delivery organizations under client-defined quality controls.",
    overview: [
      "Healthcare revenue-cycle workflows demand accuracy, consistent documentation standards, and strict respect for client data-handling governance. Coral Swift facilitates engagements between international healthcare businesses and vetted operational partners experienced in medical coding and billing support.",
      "Every engagement is structured around client-specified coding guidelines, multi-tier quality sampling, turnaround tracking, and strict data-minimization rules during scoping.",
    ],
    useCases: [
      "Structured diagnostic and procedural coding support aligned with client-supplied guidelines",
      "Charge-entry verification, claim scrubbing preparation, and submission queue checks",
      "Denial categorization, explanation-of-benefits reconciliation, and follow-up documentation support",
      "Accounts-receivable workflow organization and aging queue reporting",
      "Periodic coding quality-audit sampling and variance feedback reporting",
    ],
    capabilities: [
      {
        title: "Workflow-Aligned Coding Support",
        description:
          "Structured coding assistance operating within client-designated practice management or billing platforms.",
      },
      {
        title: "Billing & Claim Preparation Discipline",
        description:
          "Pre-submission completeness checks, modifier verification protocols, and payer-rule checklists.",
      },
      {
        title: "Denial & A/R Queue Coordination",
        description:
          "Systematic tracking of pending claims, rejection reasons, and documentation follow-up queues.",
      },
      {
        title: "Multi-Stage Quality Assurance",
        description:
          "Client-defined accuracy sampling, audit logs, and recurring variance review cadence.",
      },
    ],
    engagementApproach: [
      "Confirm specialty scope, billing software workflow, volume bands, and client-mandated security terms before partner review.",
      "Assess prospective delivery partners on operational track record, team qualification processes, and infrastructure controls.",
      "Establish pilot quality benchmarks, turnaround expectations, and escalation pathways prior to scale-up.",
      "Monitor ongoing operational reporting and accuracy reviews continuously.",
    ],
    enquiryInputs: [
      "High-level specialty focus and billing/coding workflow scope (no patient or PHI records)",
      "Estimated monthly claim or chart volume and target turnaround expectations",
      "Target billing or EHR workflow environment (system name only, no credentials)",
      "Specific quality-audit, staffing-overlap, or security governance requirements",
      "Expected pilot start timeline",
    ],
    disclaimer:
      "Important: Listing Medical Coding and Billing does not constitute or imply HIPAA compliance, HITRUST, SOC 2, ISO, or any regulatory certification on the part of Coral Swift. Regulatory and data-processing obligations must be verified and governed directly within executed client-partner agreements. Do not submit any patient health information (PHI) via public forms.",
    relatedSlugs: [
      "healthcare-support",
      "data-entry-and-document-processing",
      "back-office-support",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "healthcare-support",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Healthcare Support",
    shortSummary:
      "Non-clinical healthcare administrative workflows including eligibility verification, prior-authorization prep, scheduling support, and documentation coordination.",
    heroLead:
      "Operational back-office support for non-clinical healthcare administration, reducing administrative friction while operating under strict client governance.",
    overview: [
      "Beyond coding and billing, healthcare organizations face continuous administrative overhead across coverage verification, authorization documentation, referral tracking, and record indexing.",
      "Coral Swift structures non-clinical healthcare support scopes with vetted operational partners capable of consistent documentation hygiene, predictable turnaround times, and disciplined escalation protocols.",
    ],
    useCases: [
      "Pre-visit insurance eligibility and benefits verification documentation",
      "Prior-authorization packet assembly and payer status tracking workflows",
      "Patient-intake paperwork indexing, demographic verification, and referral queue coordination",
      "Provider credentialing administrative tracking and expiry calendar upkeep",
      "Non-clinical administrative record organization and quality-control audits",
    ],
    capabilities: [
      {
        title: "Eligibility & Authorization Coordination",
        description:
          "Structured documentation preparation and payer follow-up tracking aligned to client SOPs.",
      },
      {
        title: "Administrative Queue Management",
        description:
          "Timely triage of referral packets, intake forms, and scheduling support queues.",
      },
      {
        title: "Credentialing Administration Support",
        description:
          "Organized tracking of administrative renewal checklists and documentation completeness.",
      },
      {
        title: "Audit-Ready Process Reporting",
        description:
          "Daily throughput logs, pending-item exception tracking, and turnaround metrics.",
      },
    ],
    engagementApproach: [
      "Document non-clinical operational boundaries, SOP expectations, and access-control rules during discovery.",
      "Screen operational partners for healthcare-support delivery experience and secure workspace practices.",
      "Run a controlled pilot with clear exception-handling rules before expanding queue coverage.",
      "Maintain regular operational reporting and continuous process refinement.",
    ],
    enquiryInputs: [
      "Specific non-clinical administrative workflows required (e.g. eligibility, authorizations, indexing)",
      "Estimated daily or monthly transaction volume and US time-zone alignment needs",
      "SOP documentation availability and training expectations",
      "Security, privacy, and contractual requirements (do not include patient data)",
      "Target pilot schedule",
    ],
    disclaimer:
      "Important: Coral Swift does not provide clinical care or claim HIPAA, SOC 2, or regulatory certifications through this listing. All healthcare support operations are governed by client-verified partner controls and executed privacy/business-associate agreements where legally required. Never include patient information in website forms.",
    relatedSlugs: [
      "medical-coding-and-billing",
      "data-entry-and-document-processing",
      "back-office-support",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "data-entry-and-document-processing",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Data Entry and Document Processing",
    shortSummary:
      "High-volume digitization, XML conversion, document indexing, metadata tagging, and multi-pass verification workflows.",
    heroLead:
      "Structured document conversion, high-accuracy data capture, indexing, and quality-verified formatting built for high-volume enterprise content.",
    overview: [
      "Organizations managing high volumes of forms, contracts, scanned archives, catalogs, or structured XML datasets require repeatable accuracy and clear quality sampling rather than ad-hoc manual entry.",
      "Coral Swift matches high-volume document processing requirements with experienced operational partners running dual-pass verification, schema validation, and predictable batch-turnaround governance.",
    ],
    useCases: [
      "Document digitization, PDF-to-structured-data extraction, and batch metadata indexing",
      "XML, HTML, and structured schema conversion with automated validation checks",
      "Catalog normalization, SKU attribute standardization, and vendor spreadsheet cleansing",
      "Archive classification, optical character verification, and exception resolution",
      "Multi-pass quality assurance sampling for business forms and operational records",
    ],
    capabilities: [
      {
        title: "Structured Capture & Normalization",
        description:
          "Consistent field extraction, formatting rules, and validation checks across mixed document inputs.",
      },
      {
        title: "XML & Format Conversion",
        description:
          "Schema-compliant transformation of unstructured business documents into machine-readable formats.",
      },
      {
        title: "Taxonomy Tagging & Indexing",
        description:
          "Search-ready metadata enrichment and document classification aligned with client repositories.",
      },
      {
        title: "Dual-Pass Quality Controls",
        description:
          "Configurable sampling verification and batch error-rate reporting prior to delivery.",
      },
    ],
    engagementApproach: [
      "Analyze sample anonymized layouts, output schemas, accuracy thresholds, and batch volumes.",
      "Select delivery partners with proven high-volume document workflow capacity and QA tooling.",
      "Validate output quality through a defined sample-batch pilot before full production ramp.",
      "Track batch turnaround, exception patterns, and accuracy trends through regular governance.",
    ],
    enquiryInputs: [
      "Input file types (PDF, scanned images, spreadsheets, XML, web forms) and target output format",
      "Estimated batch volume (weekly or monthly) and required turnaround SLA",
      "Expected accuracy verification approach and exception-handling rules",
      "Preferred file-transfer mechanism and retention expectations (upload anonymized samples only if needed)",
      "Target start timeframe",
    ],
    disclaimer:
      "Do not upload confidential personal records, payment data, or live regulated files during initial enquiry. Sample descriptions should remain anonymized and business-level until formal NDA and secure transfer protocols are established.",
    relatedSlugs: [
      "back-office-support",
      "mortgage-operations",
      "digital-transformation",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "banking-kyc-operations",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Banking KYC Operations",
    shortSummary:
      "Structured Know Your Customer documentation review support, entity verification preparation, and periodic refresh workflows under client compliance frameworks.",
    heroLead:
      "Disciplined KYC documentation review, checklist verification, and remediation queue support operated strictly under client-defined compliance policies.",
    overview: [
      "Financial institutions and regulated fintech platforms face recurring backlogs across customer onboarding checks, periodic KYC refresh cycles, and corporate entity documentation assembly.",
      "Coral Swift connects international organizations with vetted operational partners trained in structured document verification workflows, checklist adherence, and clear exception escalation—always operating inside client-owned compliance frameworks.",
    ],
    useCases: [
      "Business and entity KYC document completeness reviews against client-defined checklists",
      "Periodic KYC refresh queue preparation and missing-document outreach tracking",
      "Corporate ownership structure documentation assembly and registry cross-referencing",
      "Exception flagging and escalation routing to client compliance officers for final decisioning",
      "Audit-trail packaging and documentation indexing for internal client review cycles",
    ],
    capabilities: [
      {
        title: "Document Completeness Verification",
        description:
          "Structured review of corporate registration, signatory, and address documents against client SOPs.",
      },
      {
        title: "Remediation & Refresh Support",
        description:
          "Methodical processing of periodic review queues and outdated-record flag resolution.",
      },
      {
        title: "Escalation-First Governance",
        description:
          "Strict separation between operational preparation and regulated compliance decisioning by the client.",
      },
      {
        title: "Structured Quality Sampling",
        description:
          "Multi-tier checklist auditing and daily queue status reporting.",
      },
    ],
    engagementApproach: [
      "Confirm jurisdiction scope, client policy playbooks, environment access model, and strict security boundaries.",
      "Qualify operational partners based on financial-process delivery history, background-check practices, and infrastructure governance.",
      "Execute controlled pilot queues with 100% quality review before expanding operational throughput.",
      "Maintain daily exception logs and governance reviews with client compliance leads.",
    ],
    enquiryInputs: [
      "Scope type (corporate onboarding prep, periodic refresh, or remediation backlog)",
      "Approximate monthly case volume and expected turnaround windows",
      "Client-managed platform model (remote virtual desktop / client environment) and training plan",
      "Jurisdiction context and operational escalation rules (no customer or bank data)",
      "Expected pilot start timeline",
    ],
    disclaimer:
      "Important: Coral Swift is not a regulated financial institution, and listing Banking KYC Operations does not imply PCI DSS, SOC 2, ISO 27001, BSA/AML, or regulatory certification. Partners support operational workflows exclusively under client-approved compliance policies and legal agreements. Never submit personal or banking customer data through public website forms.",
    relatedSlugs: [
      "mortgage-operations",
      "mutual-fund-operations",
      "data-entry-and-document-processing",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "mortgage-operations",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Mortgage Operations",
    shortSummary:
      "Loan file indexing, pre-underwriting document checks, title/closing support coordination, and post-closing quality review workflows.",
    heroLead:
      "End-to-end mortgage back-office documentation support covering loan setup, completeness checks, and post-closing file audits.",
    overview: [
      "US mortgage originators, servicers, and title organizations manage fluctuating loan volumes across origination, processing, and post-closing stages—where missing pages or indexing errors delay closings.",
      "Coral Swift aligns mortgage operational requirements with vetted delivery teams capable of disciplined loan-file stacking, checklist verification, and responsive turnaround aligned to US lending calendars.",
    ],
    useCases: [
      "Loan file indexing, document classification, and trailing-document tracking",
      "Pre-underwriting completeness verification against client-provided loan checklists",
      "Title order coordination, commitment review preparation, and tax/recording status checks",
      "Closing package pre-audit checks and post-closing file trailing-doc reconciliation",
      "Servicing transfer data verification and loan boarding quality audits",
    ],
    capabilities: [
      {
        title: "Origination & File Stacking Support",
        description:
          "Consistent classification and completeness verification across borrower and property packages.",
      },
      {
        title: "Title & Closing Coordination",
        description:
          "Administrative preparation, curative document tracking, and pre-closing checklist verification.",
      },
      {
        title: "Post-Closing & Boarding QA",
        description:
          "Systematic post-close file audits, trailing-document follow-ups, and servicing-data checks.",
      },
      {
        title: "US-Aligned Turnaround Windows",
        description:
          "Shift structures designed for overnight file preparation or real-time US business-hour overlap.",
      },
    ],
    engagementApproach: [
      "Map specific mortgage workflow stages, LOS environment rules, and quality tolerances.",
      "Vet partner organizations for US mortgage operations experience and secure virtual-workspace discipline.",
      "Validate accuracy through sample loan-file pilot batches and structured exception feedback.",
      "Scale capacity cleanly around seasonal volume shifts under agreed governance metrics.",
    ],
    enquiryInputs: [
      "Mortgage lifecycle stage (origination setup, processing support, title, or post-closing QA)",
      "Estimated monthly loan file volume and expected shift/turnaround coverage",
      "Loan origination or title platform environment (system name only)",
      "Key accuracy targets and audit reporting format",
      "Expected pilot start timeline (no borrower PII in enquiry)",
    ],
    disclaimer:
      "Important: Coral Swift does not provide regulated lending, underwriting decisions, or certified financial compliance services. All mortgage operational support is delivered through qualified partners inside client-governed environments. Do not enter borrower personal or financial data into public website forms.",
    relatedSlugs: [
      "banking-kyc-operations",
      "mutual-fund-operations",
      "data-entry-and-document-processing",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "mutual-fund-operations",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Mutual Fund Operations",
    shortSummary:
      "Fund administration back-office support, transaction reconciliation preparation, investor-record maintenance support, and reporting workflows.",
    heroLead:
      "Structured back-office operations support for asset servicing, transaction exception checking, reconciliation preparation, and corporate-action tracking.",
    overview: [
      "Mutual-fund and asset-servicing teams handle tight daily cutoffs across subscription/redemption documentation, cash and position reconciliations, and investor-record updates.",
      "Coral Swift scopes fund-operations support engagements carefully with qualified operational partners experienced in financial back-office discipline, dual-control verification, and audit-ready exception logs.",
    ],
    useCases: [
      "Cash, position, and NAV input reconciliation preparation and break categorization",
      "Transfer-agency administrative documentation checks and investor-record maintenance queues",
      "Corporate action notice tracking and data-verification support",
      "Fee accrual schedules, periodic reporting packet assembly, and variance checks",
      "Audit support documentation indexing and historical transaction log verification",
    ],
    capabilities: [
      {
        title: "Reconciliation Support & Break Triage",
        description:
          "Timely identification, categorization, and documentation of cash and position discrepancies.",
      },
      {
        title: "Record & Account Administration Prep",
        description:
          "Checklist-driven validation of account maintenance requests prior to client approval.",
      },
      {
        title: "Reporting Package Assembly",
        description:
          "Consistent data compilation and cross-checking for recurring investor or internal fund reports.",
      },
      {
        title: "Cutoff-Driven Shift Execution",
        description:
          "Process scheduling synchronized with daily market and fund-accounting deadlines.",
      },
    ],
    engagementApproach: [
      "Define cutoff schedules, reconciliation templates, escalation thresholds, and access governance.",
      "Qualify partner teams on financial-operations track record, maker-checker controls, and staff continuity.",
      "Run parallel shadow processing during pilot onboarding to verify break-detection accuracy.",
      "Track daily cutoff adherence and exception closure metrics through weekly operational reviews.",
    ],
    enquiryInputs: [
      "Operational function focus (reconciliations, transfer-agency admin, corporate actions, or reporting)",
      "Daily/monthly transaction volume and required market cutoff time zones",
      "Maker-checker review model and internal escalation protocols",
      "Hosting/VDI environment and security expectations (no investor or account records)",
      "Planned transition or pilot schedule",
    ],
    disclaimer:
      "Important: Listing Mutual Fund Operations does not constitute SEC, FINRA, SEBI, SOC 2, or regulatory registration or certification. Operational workflows remain subject to client compliance oversight and executed commercial/data-processing agreements. Never submit investor or financial account data in public enquiries.",
    relatedSlugs: [
      "banking-kyc-operations",
      "mortgage-operations",
      "back-office-support",
    ],
    enquiryDomain: "Non-IT operations",
  },
  {
    slug: "back-office-support",
    category: "non-it",
    categoryLabel: "Non-IT & Business Operations",
    title: "Back-office Support",
    shortSummary:
      "Structured administrative processing, order management, vendor coordination, billing reconciliation, and ongoing operational queues.",
    heroLead:
      "Reliable, metric-driven back-office execution across order processing, billing administration, CRM hygiene, and cross-functional business operations.",
    overview: [
      "Growing enterprises often hit operational bottlenecks across routine administrative functions—order verification, vendor invoice matching, CRM record hygiene, and partner onboarding checks.",
      "Coral Swift connects international organizations with vetted back-office delivery teams governed by documented SOPs, measurable turnaround standards, and clear exception escalation.",
    ],
    useCases: [
      "Order-to-cash administrative verification, invoice matching, and billing exception follow-up",
      "CRM and ERP master-data cleansing, deduplication, and contact enrichment",
      "Vendor onboarding paperwork verification, W-9/tax-form completeness checks, and expiry tracking",
      "Customer and partner email queue triage, categorization, and administrative ticket routing",
      "Weekly operational KPI compilation and cross-system ledger reconciliation",
    ],
    capabilities: [
      {
        title: "Process Standardization & SOP Execution",
        description:
          "Turning tribal knowledge into clear, repeatable step-by-step operational checklists.",
      },
      {
        title: "Finance & Order Administration Support",
        description:
          "Structured verification of purchase orders, invoices, credits, and billing adjustments.",
      },
      {
        title: "Master Data & CRM Stewardship",
        description:
          "Ongoing validation and enrichment keeping commercial systems accurate and duplicate-free.",
      },
      {
        title: "Transparent Operational Reporting",
        description:
          "Regular visibility into queue volume, turnaround speed, accuracy rate, and open exceptions.",
      },
    ],
    engagementApproach: [
      "Assess operational queue volumes, existing SOP clarity, and tool access requirements.",
      "Match needs with vetted delivery organizations capable of dedicated or scalable back-office pods.",
      "Baseline turnaround and accuracy during an initial structured pilot phase.",
      "Drive continuous operational efficiency improvements through regular performance reviews.",
    ],
    enquiryInputs: [
      "Back-office functions in scope (order ops, invoicing admin, vendor checks, CRM hygiene, etc.)",
      "Daily or monthly task volume and preferred time-zone coverage",
      "Core software tools used (ERP, CRM, ticketing, or spreadsheets)",
      "Documentation availability and expected quality benchmarks",
      "Target kickoff timeline",
    ],
    disclaimer:
      "Back-office support services are delivered through qualified partner organizations under mutually agreed scopes and service expectations. Categories shown do not imply regulatory audit certifications.",
    relatedSlugs: [
      "data-entry-and-document-processing",
      "digital-transformation",
      "erp-solutions",
    ],
    enquiryDomain: "Non-IT operations",
  },
];

export const IT_SERVICES = SERVICES.filter((s) => s.category === "it");
export const NON_IT_SERVICES = SERVICES.filter((s) => s.category === "non-it");

export const PARTNERSHIP_SERVICES = [
  {
    title: "Vendor Discovery & Capability Assessment",
    description:
      "Structured sourcing and screening of established technology and operational companies against operational age, staffing, infrastructure, and domain fit.",
  },
  {
    title: "Staffing Alignment & Project Allocation Coordination",
    description:
      "Translating validated international scopes into realistic team structures and matching qualified delivery partners to project milestones.",
  },
  {
    title: "Reporting & Quality Assurance",
    description:
      "Independent milestone tracking, deliverable verification, turnaround visibility, and disciplined corrective-action reviews.",
  },
  {
    title: "Commercial Engagement Support",
    description:
      "Transparent contracting structures, scope governance, payment milestone alignment, and multi-year partner relationship management.",
  },
] as const;

export { SERVICE_IMAGES };

export function getServiceImage(slug: string): { src: string; alt: string } {
  return (
    SERVICE_IMAGES[slug as keyof typeof SERVICE_IMAGES] ?? {
      src: "/images/hero-collaboration.jpg",
      alt: "Coral Swift technology and operations specialists collaborating across delivery teams",
    }
  );
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

// ---------------------------------------------------------------------------
// ENGAGEMENT APPROACH 3D FLIP CARDS MAPPING & HELPERS
// ---------------------------------------------------------------------------

export type EngagementStep = {
  number: string;
  title: string;
  description: string;
};

export const SERVICE_ENGAGEMENT_TITLES: Record<string, string[]> = {
  "erp-solutions": [
    "Validate Current Business Workflows",
    "Qualify Implementation Partners",
    "Establish Fixed Milestones",
    "Transition Completed Rollouts",
  ],
  "web-applications-and-business-portals": [
    "Define User Roles & Portals",
    "Select Vetted Web Partners",
    "Iterative Staging Milestones",
    "Deployment & Runbook Handover",
  ],
  "custom-software-development": [
    "Clarify Functional Scope",
    "Match Engineering Rigor",
    "Enforce Versioned Milestones",
    "Structured QA Handover",
  ],
  "cloud-and-infrastructure": [
    "Audit Hosting Topology",
    "Verify Infrastructure Skills",
    "Execute Staged Changes",
    "Establish Operational Cadence",
  ],
  "software-testing-and-maintenance": [
    "Baseline Defect Patterns",
    "Assign Vetted QA Partners",
    "Establish Coverage Priorities",
    "Transparent Regression Cycles",
  ],
  "digital-transformation": [
    "Assess Legacy Bottlenecks",
    "Map Phased Modernization",
    "Execute Phased Cutovers",
    "Continuous Observability",
  ],
  "medical-coding-and-billing": [
    "Review Specialty Rules & HIPAA",
    "Screen Certified Coder Depth",
    "Run Calibration Pilot Batches",
    "Enforce Weekly Quality Metrics",
  ],
  "healthcare-support": [
    "Confirm EHR Access Protocols",
    "Qualify Healthcare Teams",
    "Pilot Supervisory QA",
    "Maintain Daily Governance",
  ],
  "data-entry-and-document-processing": [
    "Analyze Sample Schemas",
    "Select High-Volume Partners",
    "Validate Sample-Batch Pilot",
    "Track Batch Turnaround",
  ],
  "banking-kyc-operations": [
    "Confirm Policy & Jurisdiction",
    "Qualify Financial Partners",
    "Execute Controlled Pilots",
    "Maintain Compliance Logs",
  ],
  "mortgage-operations": [
    "Map LOS Environment Rules",
    "Vet US Mortgage Partners",
    "Validate Loan-File Batches",
    "Scale Seasonal Capacity",
  ],
  "mutual-fund-operations": [
    "Define Cutoff & Reconciliation",
    "Qualify Maker-Checker Teams",
    "Run Shadow Processing Pilots",
    "Track Cutoff Adherence",
  ],
  "back-office-support": [
    "Assess Operational Queue SOPs",
    "Match Dedicated Pods",
    "Baseline Pilot Metrics",
    "Continuous Efficiency Reviews",
  ],
};

export function getServiceEngagementSteps(
  slug: string,
  rawSteps: readonly string[]
): EngagementStep[] {
  const titles = SERVICE_ENGAGEMENT_TITLES[slug] || [];

  return rawSteps.slice(0, 4).map((desc, idx) => {
    const fallbackTitle = desc.split(",")[0].slice(0, 40).trim();
    return {
      number: String(idx + 1).padStart(2, "0"),
      title: titles[idx] || fallbackTitle,
      description: desc,
    };
  });
}


