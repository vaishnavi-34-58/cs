export interface ServicePresentationCard {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  businessValue?: string;
}

export interface ServicePresentationCategory {
  id: string;
  label: string;
  cards: [ServicePresentationCard, ServicePresentationCard, ServicePresentationCard];
}

export interface ServicePresentationData {
  slug: string;
  heading?: string;
  categories: [
    ServicePresentationCategory,
    ServicePresentationCategory,
    ServicePresentationCategory
  ];
}

export const SERVICES_PRESENTATION_MAP: Record<string, ServicePresentationData> = {
  // ---------------------------------------------------------------------------
  // 1. ERP SOLUTIONS
  // ---------------------------------------------------------------------------
  "erp-solutions": {
    slug: "erp-solutions",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "financial-operations",
        label: "Core Financial Operations",
        cards: [
          {
            title: "General Ledger & Multi-Entity Consolidation",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-0.jpg",
              alt: "Accounting ledger and corporate financial balance statements",
            },
            description:
              "Unifies accounting records, currency translations, and automated balancing across corporate entities for fast monthly closes.",
          },
          {
            title: "Automated Bank & Payment Matching",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-1.jpg",
              alt: "Automated digital banking feeds and payment matching",
            },
            description:
              "Ingests digital bank feeds and transaction records, automatically identifying discrepancies and eliminating manual spreadsheet matching.",
          },
          {
            title: "Tax Classification & Compliance Reporting",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-2.jpg",
              alt: "Tax classification audit and regional regulatory compliance documents",
            },
            description:
              "Formats regional sales, value-added, and corporate tax reports with tamper-evident audit trails that satisfy regulatory examiners.",
          },
        ],
      },
      {
        id: "workforce-operations",
        label: "Human Capital & Workforce",
        cards: [
          {
            title: "Employee Lifecycle & Record Governance",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-0.jpg",
              alt: "Corporate human resources team reviewing employee governance records",
            },
            description:
              "Centralizes staff records, contractual agreements, and certifications with strict role-based data protection policies.",
          },
          {
            title: "Integrated Payroll & Leave Automation",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-1.jpg",
              alt: "Integrated payroll calculation and attendance tracking systems",
            },
            description:
              "Connects biometric attendance, leave approval hierarchies, and regional labor rules directly into disbursement calculations.",
          },
          {
            title: "Workforce Utilization & Resource Planning",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-2.jpg",
              alt: "Department workforce capacity planning and resource allocation metrics",
            },
            description:
              "Delivers clear department utilization metrics to help management balance team workloads and project allocations.",
          },
        ],
      },
      {
        id: "supply-chain-procurement",
        label: "Supply Chain & Procurement",
        cards: [
          {
            title: "Supplier Onboarding & Purchase Workflows",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-0.jpg",
              alt: "Supplier procurement contracts and purchase order workflow verification",
            },
            description:
              "Standardizes vendor credential verification, purchase order approvals, and delivery milestones within a single pipeline.",
          },
          {
            title: "Real-Time Inventory & Reorder Triggers",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-1.jpg",
              alt: "Automated warehouse inventory tracking and reorder threshold monitoring",
            },
            description:
              "Monitors warehouse stock levels continuously and automates replenishment thresholds to prevent stockouts without holding excess cash.",
          },
          {
            title: "Enterprise API Connectors & Data Bridges",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-2.jpg",
              alt: "Enterprise API connectors synchronizing ERP data with external logistics",
            },
            description:
              "Synchronizes ERP transaction records seamlessly with modern CRMs, ecommerce stores, and warehouse logistics platforms.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. WEB APPLICATIONS AND BUSINESS PORTALS
  // ---------------------------------------------------------------------------
  "web-applications-and-business-portals": {
    slug: "web-applications-and-business-portals",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "customer-partner-portals",
        label: "Customer & Partner Portals",
        cards: [
          {
            title: "B2B Client Onboarding Portals",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-0.jpg",
              alt: "B2B client onboarding interface and secure self-service portal",
            },
            description:
              "Replaces unencrypted email chains with guided intake workspaces that collect client documents and display live onboarding progress.",
          },
          {
            title: "Vendor & Supplier Collaboration Hubs",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-1.jpg",
              alt: "Vendor collaboration hub with structured intake profiles",
            },
            description:
              "Gives external vendors restricted workspaces to submit deliverables, track milestone acceptances, and upload invoices securely.",
          },
          {
            title: "Self-Service Document Submission Queues",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-2.jpg",
              alt: "Self-service document intake queues and status tracking",
            },
            description:
              "Enables customers to upload, view, and verify contract documents securely with immediate format validation and indexing.",
          },
        ],
      },
      {
        id: "business-operations",
        label: "Business Operations",
        cards: [
          {
            title: "Centralized Task & Case Triage",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-0.jpg",
              alt: "Operational task management and case triage console",
            },
            description:
              "Organizes incoming operational requests into prioritized queues, routing items to available specialists based on urgency and SLA terms.",
          },
          {
            title: "Operational Milestone & SLA Trackers",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-1.jpg",
              alt: "Real-time delivery milestone and service level agreement dashboard",
            },
            description:
              "Visualizes workflow progress, elapsed cycle times, and upcoming deadlines so supervisors resolve bottlenecks before commitments slip.",
          },
          {
            title: "Role-Based Approvals & Governance",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-2.jpg",
              alt: "Enterprise role-based access approvals and governance console",
            },
            description:
              "Enforces multi-tier managerial approval gates on high-value actions, discount overrides, and sensitive policy exceptions.",
          },
        ],
      },
      {
        id: "system-integrations",
        label: "System Integrations",
        cards: [
          {
            title: "Enterprise REST & Webhook Connectors",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-0.jpg",
              alt: "Enterprise REST and webhook API architecture and connectors",
            },
            description:
              "Establishes dependable two-way connections between web frontends, backend databases, and third-party cloud apps.",
          },
          {
            title: "Single Sign-On (SSO) & Access Federation",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-1.jpg",
              alt: "Single sign-on identity federation and access management security",
            },
            description:
              "Integrates corporate identity providers (SAML, Okta, Azure AD) for unified login and instant user permission synchronization.",
          },
          {
            title: "High-Performance Accessible Interfaces",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-2.jpg",
              alt: "Accessible, responsive web user interface across multiple devices",
            },
            description:
              "Delivers clean Next.js and TypeScript user interfaces optimized for rapid page loads across desktop, tablet, and mobile browsers.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. CUSTOM SOFTWARE DEVELOPMENT
  // ---------------------------------------------------------------------------
  "custom-software-development": {
    slug: "custom-software-development",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "workflow-automation",
        label: "Workflow Automation Engines",
        cards: [
          {
            title: "Custom Business Process Automation",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-0.jpg",
              alt: "Automated business workflow engine and execution logic",
            },
            description:
              "Replaces brittle manual handoffs with custom automation engines engineered specifically around your organization's operating rules.",
          },
          {
            title: "Policy-Enforced Approval Routing",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-1.jpg",
              alt: "Policy-enforced decision rules and multi-tier approval routing",
            },
            description:
              "Enforces mandatory compliance checkpoints and departmental sign-offs automatically before transactions can advance.",
          },
          {
            title: "Background Data Transformation Pipelines",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-2.jpg",
              alt: "Background data transformation pipelines and event streaming",
            },
            description:
              "Converts, validates, and cleanses high-volume data streams between disparate operational software packages automatically.",
          },
        ],
      },
      {
        id: "integration-middleware",
        label: "Enterprise Integration & Middleware",
        cards: [
          {
            title: "Heritage & Legacy System Bridges",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-0.jpg",
              alt: "Legacy mainframe and relational database integration bridges",
            },
            description:
              "Builds secure API wrappers around legacy databases and mainframes, enabling modern applications to interact with heritage records.",
          },
          {
            title: "Cross-Database Synchronization",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-1.jpg",
              alt: "Cross-database synchronization with conflict resolution protocols",
            },
            description:
              "Replicates and reconciles transaction data continuously between operational databases and analytical data warehouses.",
          },
          {
            title: "Modular Microservices Architecture",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-2.jpg",
              alt: "Modular microservices architecture and distributed message queues",
            },
            description:
              "Replaces rigid monolithic applications with independent, scalable backend services that update without system-wide downtime.",
          },
        ],
      },
      {
        id: "application-modernization",
        label: "Application Modernization",
        cards: [
          {
            title: "Codebase Refactoring & Technical Debt Cleanup",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-0.jpg",
              alt: "Legacy software refactoring and technical debt reduction",
            },
            description:
              "Restructures fragile legacy code into modular, maintainable components with automated testing protection.",
          },
          {
            title: "Cloud-Native Re-Architecture",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-1.jpg",
              alt: "Cloud-native re-architecture with containerized infrastructure",
            },
            description:
              "Optimizes on-premise software for cloud containers, elastic scaling, and managed databases to lower maintenance overhead.",
          },
          {
            title: "Security Hardening & Dependency Upgrades",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-2.jpg",
              alt: "Application security hardening and modern dependency updates",
            },
            description:
              "Patches vulnerabilities, upgrades outdated software libraries, and enforces end-to-end data encryption across systems.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. CLOUD AND INFRASTRUCTURE
  // ---------------------------------------------------------------------------
  "cloud-and-infrastructure": {
    slug: "cloud-and-infrastructure",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "cloud-migration",
        label: "Cloud Architecture & Migration",
        cards: [
          {
            title: "Phased Workload Migration",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-0.jpg",
              alt: "Phased enterprise workload migration to high-performance cloud",
            },
            description:
              "Assesses dependencies and transitions servers to the cloud in controlled phases with full rollback and disaster contingency plans.",
          },
          {
            title: "Multi-Region High-Availability Design",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-1.jpg",
              alt: "Multi-region high-availability architecture and global data replication",
            },
            description:
              "Structures cloud infrastructure across redundant zones to ensure zero customer interruption during hardware or network outages.",
          },
          {
            title: "Cloud Resource & Cost Optimization",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-2.jpg",
              alt: "Cloud resource telemetry and cost optimization analytics",
            },
            description:
              "Audits cloud utilization, right-sizes overprovisioned compute instances, and shuts down idle assets to lower monthly cloud expenditures.",
          },
        ],
      },
      {
        id: "devops-automation",
        label: "DevOps & Release Automation",
        cards: [
          {
            title: "Automated CI/CD Deployment Pipelines",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-0.jpg",
              alt: "Automated CI/CD build pipelines and zero-downtime deployment",
            },
            description:
              "Automates build, test, and production deployment cycles to release software updates reliably with zero user downtime.",
          },
          {
            title: "Infrastructure as Code (IaC)",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-1.jpg",
              alt: "Infrastructure as Code automation using reproducible templates",
            },
            description:
              "Codifies server, network, and database setups into version-controlled scripts, ensuring identical staging and production environments.",
          },
          {
            title: "Container Management & Scaling",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-2.jpg",
              alt: "Container management and automated horizontal scaling",
            },
            description:
              "Deploys containerized applications with automated self-healing, health checking, and horizontal capacity autoscaling.",
          },
        ],
      },
      {
        id: "reliability-security",
        label: "Stability & Security Operations",
        cards: [
          {
            title: "24/7 Monitoring & Incident Alerting",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-0.jpg",
              alt: "24/7 network operations centre monitoring and real-time incident alerting",
            },
            description:
              "Tracks response times, server health, and error spikes with automated on-call alerts before issues affect end users.",
          },
          {
            title: "Automated Backups & Disaster Rehearsal",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-1.jpg",
              alt: "Automated multi-tier cloud backups and disaster recovery rehearsals",
            },
            description:
              "Performs daily encrypted data snapshots and regularly tests restore procedures to guarantee business continuity.",
          },
          {
            title: "Perimeter Security & Access Isolation",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-2.jpg",
              alt: "Network perimeter firewalls, private VPC subnets, and access isolation",
            },
            description:
              "Implements strict network firewalls, virtual private clouds, and least-privilege IAM policies to protect cloud assets.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. SOFTWARE TESTING AND MAINTENANCE
  // ---------------------------------------------------------------------------
  "software-testing-and-maintenance": {
    slug: "software-testing-and-maintenance",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "qa-automation",
        label: "Quality Assurance & Automation",
        cards: [
          {
            title: "Automated Regression Test Suites",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-0.jpg",
              alt: "Automated regression test suites validating critical software paths",
            },
            description:
              "Runs automated functional tests across every code change, catching software bugs early and accelerating release frequency.",
          },
          {
            title: "End-to-End User Journey Validation",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-1.jpg",
              alt: "End-to-end user journey validation and visual regression testing",
            },
            description:
              "Verifies that forms, payment checkouts, and account workflows execute flawlessly under all real-world conditions.",
          },
          {
            title: "Multi-Device & Browser Matrix Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-2.jpg",
              alt: "Cross-device and browser matrix compatibility verification",
            },
            description:
              "Confirms that applications render crisply and function without error across modern browsers, smartphones, and tablets.",
          },
        ],
      },
      {
        id: "performance-security-testing",
        label: "Performance & Security Testing",
        cards: [
          {
            title: "Stress & Scalability Load Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-0.jpg",
              alt: "Scalability load testing measuring concurrent peak system throughput",
            },
            description:
              "Simulates peak traffic volumes to discover database bottlenecks, memory leaks, and bandwidth limits before public launches.",
          },
          {
            title: "Vulnerability & Penetration Audits",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-1.jpg",
              alt: "Automated security penetration audits and vulnerability scanning",
            },
            description:
              "Examines authentication gates, API endpoints, and database queries to identify and patch security exposure points.",
          },
          {
            title: "API Schema & Contract Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-2.jpg",
              alt: "API schema validation and backward compatibility contract testing",
            },
            description:
              "Validates that data structures, parameters, and response formats adhere strictly to agreed technical contracts across teams.",
          },
        ],
      },
      {
        id: "ongoing-maintenance",
        label: "Ongoing Application Maintenance",
        cards: [
          {
            title: "Regular Dependency & Security Patching",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-0.jpg",
              alt: "Scheduled dependency updates and critical security patches",
            },
            description:
              "Audits open-source libraries continuously, applying security updates promptly to prevent external vulnerabilities.",
          },
          {
            title: "Defect Triage & Production Bug Fixes",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-1.jpg",
              alt: "Production defect triage and rapid hotfix deployment",
            },
            description:
              "Prioritizes reported issues by operational severity, providing tested fixes and clear change documentation.",
          },
          {
            title: "Database Performance & Index Tuning",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-2.jpg",
              alt: "Relational database index optimization and slow query remediation",
            },
            description:
              "Optimizes slow database queries, indexes transaction tables, and cleans historical logs to keep systems snappy.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. DIGITAL TRANSFORMATION
  // ---------------------------------------------------------------------------
  "digital-transformation": {
    slug: "digital-transformation",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "process-modernization",
        label: "Process Modernization",
        cards: [
          {
            title: "Paper-to-Digital Workflow Conversion",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-0.jpg",
              alt: "Digitizing manual paper records into structured electronic workflows",
            },
            description:
              "Replaces manual paper forms, physical filing, and ink signatures with authenticated digital workflows and instant search.",
          },
          {
            title: "Operational Bottleneck Analysis",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-1.jpg",
              alt: "Operational bottleneck analysis and workflow streamlining",
            },
            description:
              "Maps day-to-day administrative handoffs to pinpoint exact delay points, establishing high-impact digital solutions.",
          },
          {
            title: "Inter-Departmental Collaboration Workspaces",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-2.jpg",
              alt: "Inter-departmental workspaces unifying operational communication",
            },
            description:
              "Bridges communications between sales, operations, and accounting with shared project tracking and document access.",
          },
        ],
      },
      {
        id: "legacy-migration",
        label: "Legacy Migration & Transition",
        cards: [
          {
            title: "Step-by-Step System Migration",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-0.jpg",
              alt: "Phased enterprise modernization plan with clear delivery milestones",
            },
            description:
              "Transitions business units gradually onto modern digital platforms without the operational shock of all-at-once cutovers.",
          },
          {
            title: "Historical Data Scrubbing & Migration",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-1.jpg",
              alt: "Historical data cleansing and automated schema migration",
            },
            description:
              "Cleanses, standardizes, and deduplicates legacy records before importing them into new enterprise software tools.",
          },
          {
            title: "Dual-Run Validation & Parallel Auditing",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-2.jpg",
              alt: "Dual-run system validation ensuring zero transactional loss during cutover",
            },
            description:
              "Runs old and new platforms concurrently during changeovers to verify financial balances and operational parity.",
          },
        ],
      },
      {
        id: "adoption-governance",
        label: "Adoption & Governance",
        cards: [
          {
            title: "Standard Operating Procedure (SOP) Digitalization",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-0.jpg",
              alt: "Standard operating procedures converted into searchable digital guides",
            },
            description:
              "Embeds step-by-step procedures and compliance checklists directly into digital interfaces for team consistency.",
          },
          {
            title: "Role-Based Staff Training & Enablement",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-1.jpg",
              alt: "Interactive team training and system enablement workshops",
            },
            description:
              "Equips teams with practical walkthroughs, clear guides, and coaching to build confidence on new digital tools.",
          },
          {
            title: "Executive Performance & KPI Dashboards",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-2.jpg",
              alt: "Executive KPI dashboards tracking enterprise transformation metrics",
            },
            description:
              "Delivers live leadership visibility into process cycle times, cost per transaction, and employee adoption rates.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. MEDICAL CODING AND BILLING
  // ---------------------------------------------------------------------------
  "medical-coding-and-billing": {
    slug: "medical-coding-and-billing",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "coding-accuracy",
        label: "Clinical Coding Accuracy",
        cards: [
          {
            title: "ICD-10, CPT & HCPCS Chart Coding",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-0.jpg",
              alt: "Clinical documentation review and ICD-10 medical chart coding",
            },
            description:
              "Certified coders review medical encounters to assign precise diagnostic and procedure codes that meet payer rules.",
          },
          {
            title: "Surgical & Specialty Record Auditing",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-1.jpg",
              alt: "Surgical and specialty procedure record auditing",
            },
            description:
              "Analyzes complex multi-specialty clinical documentation to ensure accurate code selection and modifier utilization.",
          },
          {
            title: "Physician Documentation Query Workflows",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-2.jpg",
              alt: "Physician clinical documentation query and clarification workflows",
            },
            description:
              "Clarifies incomplete or ambiguous doctor notes through standardized queries, preventing downstream billing delays.",
          },
        ],
      },
      {
        id: "claims-management",
        label: "Claims Management & Submission",
        cards: [
          {
            title: "Pre-Submission Claim Scrubbing",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-0.jpg",
              alt: "Automated electronic claim scrubbing prior to payer submission",
            },
            description:
              "Verifies patient demographic accuracy, policy eligibility, and modifier pairings to stop preventable claim rejections.",
          },
          {
            title: "Daily Payment Posting & Remittance",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-1.jpg",
              alt: "Daily electronic remittance posting and payment matching",
            },
            description:
              "Accurately matches electronic remittance advice (ERA) and explanation of benefits (EOB) against patient accounts.",
          },
          {
            title: "Secondary & Crossover Billing",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-2.jpg",
              alt: "Secondary and tertiary insurance crossover claims processing",
            },
            description:
              "Automates remaining balance billing to secondary insurers with primary payment vouchers to capture all entitled revenue.",
          },
        ],
      },
      {
        id: "denial-resolution",
        label: "Denial Resolution & Recovery",
        cards: [
          {
            title: "Payer Denial Root-Cause Classification",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-0.jpg",
              alt: "Payer claim denial root-cause analysis and categorization",
            },
            description:
              "Groups claim denials by specific issue (medical necessity, pre-auth, timing) to eliminate recurring billing errors.",
          },
          {
            title: "Comprehensive Appeals & Resubmission",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-1.jpg",
              alt: "Structured clinical appeals and supporting documentation submission",
            },
            description:
              "Prepares clinical appeal packages with relevant medical records and refiles disputed claims within payer deadlines.",
          },
          {
            title: "Aging Accounts Receivable (A/R) Follow-Up",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-2.jpg",
              alt: "Aging accounts receivable resolution and payer follow-up",
            },
            description:
              "Proactively tracks outstanding claims past 60 and 90 days with insurance adjusters to speed up cash recovery.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. HEALTHCARE SUPPORT
  // ---------------------------------------------------------------------------
  "healthcare-support": {
    slug: "healthcare-support",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "patient-access",
        label: "Patient Access & Scheduling",
        cards: [
          {
            title: "Inbound Appointment Coordination",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-0.jpg",
              alt: "Patient appointment coordination and clinical schedule management",
            },
            description:
              "Manages patient booking, schedule adjustments, and provider calendar optimization across clinic branches.",
          },
          {
            title: "Patient Demographic & Intake Entry",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-1.jpg",
              alt: "Digital patient intake and demographic registration entry",
            },
            description:
              "Captures patient contact information, medical histories, and photo IDs directly into EHR systems with high accuracy.",
          },
          {
            title: "Appointment Reminders & No-Show Reduction",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-2.jpg",
              alt: "Automated patient appointment notifications and clinic reminders",
            },
            description:
              "Executes automated and personalized outreach to confirm upcoming visits, keeping clinical calendars full.",
          },
        ],
      },
      {
        id: "prior-auth-verification",
        label: "Prior Authorization & Verification",
        cards: [
          {
            title: "48-Hour Eligibility & Benefits Verification",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-0.jpg",
              alt: "Real-time insurance coverage and benefits eligibility verification",
            },
            description:
              "Confirms insurance coverage, copay levels, deductibles, and network status prior to scheduled appointments.",
          },
          {
            title: "Diagnostic & Procedure Prior Authorization",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-1.jpg",
              alt: "Diagnostic imaging and procedure prior authorization coordination",
            },
            description:
              "Compiles medical documentation and submits pre-authorization requests to insurers, tracking prompt decisions.",
          },
          {
            title: "Patient Financial Responsibility Clearance",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-2.jpg",
              alt: "Patient financial responsibility estimation and clearance",
            },
            description:
              "Estimates out-of-pocket expenses for patients before treatment begins, establishing clear payment arrangements.",
          },
        ],
      },
      {
        id: "health-records-coordination",
        label: "Health Records & Care Coordination",
        cards: [
          {
            title: "Medical Records Indexing & Triage",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-0.jpg",
              alt: "Electronic medical records indexing and digital chart triage",
            },
            description:
              "Categorizes incoming faxes, lab results, and hospital discharge notes into the correct electronic patient charts.",
          },
          {
            title: "HIPAA-Compliant Release of Information",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-1.jpg",
              alt: "HIPAA-compliant medical release of information handling",
            },
            description:
              "Reviews and fulfills legal records requests from patients and third parties under strict healthcare privacy standards.",
          },
          {
            title: "Specialist Referral Routing & Tracking",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-2.jpg",
              alt: "Specialist referral routing and post-consultation tracking",
            },
            description:
              "Coordinates documentation transfers between primary care physicians and specialists, confirming completed loops.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 9. DATA ENTRY AND DOCUMENT PROCESSING
  // ---------------------------------------------------------------------------
  "data-entry-and-document-processing": {
    slug: "data-entry-and-document-processing",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "document-ingestion",
        label: "Document Ingestion & Indexing",
        cards: [
          {
            title: "High-Volume Batch Document Ingestion",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-0.jpg",
              alt: "High-volume batch document scanning and intake preparation",
            },
            description:
              "Ingests scanned or digital files, categorizing batches by document class and assigning unique tracking IDs.",
          },
          {
            title: "OCR & Intelligent Data Extraction",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-1.jpg",
              alt: "OCR optical character recognition and automated field extraction",
            },
            description:
              "Uses optical character recognition paired with human verification to extract text and numerical fields swiftly.",
          },
          {
            title: "Multi-Page Document Splitting",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-2.jpg",
              alt: "Multi-page document splitting and automated barcode classification",
            },
            description:
              "Breaks bulk multi-page scanned PDFs into separate, individually indexed files with consistent naming conventions.",
          },
        ],
      },
      {
        id: "verification-cleansing",
        label: "Verification & Cleansing",
        cards: [
          {
            title: "Dual-Key Verification & Quality Checks",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-0.jpg",
              alt: "Dual-operator data comparison and quality control verification",
            },
            description:
              "Employs independent double-entry cross-verification to achieve 99.5%+ field-level data accuracy on critical records.",
          },
          {
            title: "Database Normalization & Scrubbing",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-1.jpg",
              alt: "Database record normalization and postal address standardization",
            },
            description:
              "Standardizes addresses, eliminates duplicate contacts, and formats phone numbers across existing corporate records.",
          },
          {
            title: "Legacy System Data Re-Keying",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-2.jpg",
              alt: "Structured legacy record transcription and validation",
            },
            description:
              "Accurately transcribes archived historical forms and ledger books into modern searchable database tables.",
          },
        ],
      },
      {
        id: "secure-archiving",
        label: "Secure Archiving & Formatting",
        cards: [
          {
            title: "Compliance-Ready PDF/A Archiving",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-0.jpg",
              alt: "Long-term compliance PDF/A digital archiving and storage",
            },
            description:
              "Converts documents into standardized searchable formats with indexed metadata tags for quick retrieval during audits.",
          },
          {
            title: "Automated PII & Financial Redaction",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-1.jpg",
              alt: "Automated redaction of personally identifiable and financial data",
            },
            description:
              "Permanently masks sensitive identifiers such as Social Security numbers and bank accounts before files are distributed.",
          },
          {
            title: "Structured XML & JSON Schema Exports",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-2.jpg",
              alt: "Standardized XML and JSON structured data export packages",
            },
            description:
              "Formats cleansed data into structured payloads ready for direct automated ingestion by enterprise backend systems.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 10. BANKING AND KYC OPERATIONS
  // ---------------------------------------------------------------------------
  "banking-kyc-operations": {
    slug: "banking-kyc-operations",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "customer-kyc",
        label: "Customer Identification & KYC",
        cards: [
          {
            title: "Individual Identity Verification",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-0.jpg",
              alt: "Biometric passport and government identity document verification",
            },
            description:
              "Validates government identification documents and residential proofs against authoritative registries to verify identity.",
          },
          {
            title: "Corporate Entity Due Diligence (KYB)",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-1.jpg",
              alt: "Corporate ultimate beneficial owner registry due diligence",
            },
            description:
              "Analyzes company ownership charts, business registrations, and bylaws to identify and verify ultimate beneficial owners (UBOs).",
          },
          {
            title: "Periodic Account KYC Remediation",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-2.jpg",
              alt: "Periodic banking account remediation and profile refresh",
            },
            description:
              "Routinely refreshes high-risk and existing account documentation to maintain compliance with updated regulatory requirements.",
          },
        ],
      },
      {
        id: "sanctions-aml",
        label: "Sanctions & Watchlist Screening",
        cards: [
          {
            title: "Global Sanctions & PEP Screening",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-0.jpg",
              alt: "Global sanctions, OFAC lists, and politically exposed persons screening",
            },
            description:
              "Checks client names against international sanctions lists (OFAC, UN, EU) and politically exposed persons databases.",
          },
          {
            title: "Adverse Media & Reputational Scans",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-1.jpg",
              alt: "Automated adverse media scans across international regulatory news",
            },
            description:
              "Searches worldwide news archives and regulatory actions to identify potential financial crime risks early.",
          },
          {
            title: "False-Positive Adjudication",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-2.jpg",
              alt: "False-positive screening adjudication and formal audit records",
            },
            description:
              "Analyzes biographical data and secondary identifiers to clear false-positive matches quickly and document the rationale.",
          },
        ],
      },
      {
        id: "account-operations",
        label: "Account Operations & Governance",
        cards: [
          {
            title: "Account Opening Document Packages",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-0.jpg",
              alt: "Institutional account opening documentation and signature verifications",
            },
            description:
              "Coordinates signature cards, onboarding disclosures, and identity checklists for swift, compliant account activations.",
          },
          {
            title: "Regulatory Audit Trail Compilation",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-1.jpg",
              alt: "Tamper-evident regulatory audit trail documentation",
            },
            description:
              "Assembles complete, time-stamped screening logs and document copies into audit-ready packages for banking examiners.",
          },
          {
            title: "Risk-Based Customer Profiling",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-2.jpg",
              alt: "Dynamic risk-based customer profiling and transaction limit models",
            },
            description:
              "Applies standardized risk matrices to categorize accounts into appropriate risk tiers, establishing proper ongoing monitoring.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 11. MORTGAGE OPERATIONS
  // ---------------------------------------------------------------------------
  "mortgage-operations": {
    slug: "mortgage-operations",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "loan-setup",
        label: "Loan Setup & File Indexing",
        cards: [
          {
            title: "Loan Package Intake & Document Indexing",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-0.jpg",
              alt: "Residential mortgage loan application and documentation intake",
            },
            description:
              "Ingests 100+ page loan submissions, categorizing income docs, disclosures, and assets into standard lender folder structures.",
          },
          {
            title: "Initial Disclosures Compliance Stacking",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-1.jpg",
              alt: "Initial loan disclosures and regulatory compliance document stacking",
            },
            description:
              "Verifies that Loan Estimates and mandatory state disclosures were issued and acknowledged within legal deadlines.",
          },
          {
            title: "Pre-Underwriting Completeness Audits",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-2.jpg",
              alt: "Pre-underwriting loan file completeness and accuracy review",
            },
            description:
              "Reviews incoming loan files against comprehensive investor checklists, catching missing documents before underwriting begins.",
          },
        ],
      },
      {
        id: "income-asset-verification",
        label: "Income & Asset Verification",
        cards: [
          {
            title: "W-2 & Tax Transcript Income Calculation",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-0.jpg",
              alt: "W-2 tax form and IRS tax transcript income calculation",
            },
            description:
              "Cross-checks paystubs, W-2s, and tax transcripts to compute qualifying monthly income according to agency guidelines.",
          },
          {
            title: "Down Payment Sourcing & Asset Review",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-1.jpg",
              alt: "Borrower bank statement down payment sourcing and asset review",
            },
            description:
              "Inspects bank statements to confirm sufficient closing funds and verifies documented paper trails for gift funds.",
          },
          {
            title: "Credit Report & Liability Matching",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-2.jpg",
              alt: "Credit report liability matching and debt calculation",
            },
            description:
              "Compares credit report obligations against the mortgage application to ensure accurate debt-to-income (DTI) calculations.",
          },
        ],
      },
      {
        id: "title-closing-support",
        label: "Title, Appraisal & Closing Support",
        cards: [
          {
            title: "Title Commitment & Property Lien Clearance",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-0.jpg",
              alt: "Title commitment review and real estate property lien clearance",
            },
            description:
              "Identifies unreleased mortgages, judgments, and municipal liens in title commitments that must be resolved prior to closing.",
          },
          {
            title: "Appraisal Review & Quality Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-1.jpg",
              alt: "Real estate property appraisal review and quality verification",
            },
            description:
              "Inspects property appraisal reports against uniform underwriting standards to verify completeness and property marketability.",
          },
          {
            title: "Post-Closing Document Audit & Trailing Docs",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-2.jpg",
              alt: "Post-closing document audit and county trailing deed recording",
            },
            description:
              "Audits executed closing packages, obtains trailing recorded mortgages, and preps clean files for secondary market sale.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 12. MUTUAL FUND OPERATIONS
  // ---------------------------------------------------------------------------
  "mutual-fund-operations": {
    slug: "mutual-fund-operations",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "trade-processing",
        label: "Trade Processing & Subscriptions",
        cards: [
          {
            title: "Subscription & Redemption Order Entry",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-0.jpg",
              alt: "Institutional mutual fund share subscription and redemption entry",
            },
            description:
              "Accurately records investor purchase, redemption, and transfer requests within daily operational cutoff windows.",
          },
          {
            title: "Order Validation & Valuation Timing",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-1.jpg",
              alt: "Net Asset Value (NAV) pricing validation and order timing verification",
            },
            description:
              "Enforces transaction cutoff timestamps and funding confirmations before releasing orders for net asset value (NAV) execution.",
          },
          {
            title: "Multi-Fund Share Class Switching",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-2.jpg",
              alt: "Shareholder multi-class fund exchange and portfolio switching",
            },
            description:
              "Validates investor share class eligibility and processes simultaneous fund switches without intermediate cash delays.",
          },
        ],
      },
      {
        id: "cash-reconciliation",
        label: "Cash & Portfolio Matching",
        cards: [
          {
            title: "Daily Bank & Custody Matching",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-0.jpg",
              alt: "Daily fund custody cash and custodian bank account matching",
            },
            description:
              "Matches opening cash balances, broker settlements, and investor inflows against bank custodian records every morning.",
          },
          {
            title: "Securities Position & Holdings Verification",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-1.jpg",
              alt: "Fund securities holding verification and position balance audits",
            },
            description:
              "Cross-verifies fund inventory holdings against prime broker reports to confirm accurate portfolio quantities.",
          },
          {
            title: "Dividend & Distribution Calculations",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-2.jpg",
              alt: "Portfolio dividend entitlement and distribution accounting schedules",
            },
            description:
              "Calculates per-share dividend schedules, tax withholdings, and automatic reinvestment allocations with strict precision.",
          },
        ],
      },
      {
        id: "investor-servicing",
        label: "Investor Servicing & Compliance",
        cards: [
          {
            title: "Shareholder Registry Maintenance",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-0.jpg",
              alt: "Official mutual fund shareholder register and ownership ledger",
            },
            description:
              "Updates beneficial ownership records, bank disbursement instructions, and address changes across the unitholder database.",
          },
          {
            title: "Periodic Investor Statement Generation",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-1.jpg",
              alt: "Periodic investor performance statements and holding reports",
            },
            description:
              "Produces accurate transaction confirmations, tax summaries, and periodic account statements on scheduled release dates.",
          },
          {
            title: "FATCA & CRS Tax Classification",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-2.jpg",
              alt: "International FATCA and CRS tax compliance documentation",
            },
            description:
              "Gathers W-8/W-9 certifications and verifies investor tax residencies to ensure seamless annual regulatory reporting.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 13. BACK-OFFICE SUPPORT
  // ---------------------------------------------------------------------------
  "back-office-support": {
    slug: "back-office-support",
    heading: "Our Purpose-Built Services for Impact",
    categories: [
      {
        id: "financial-admin",
        label: "Financial & Accounting Administration",
        cards: [
          {
            title: "Accounts Payable & Invoice Verification",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-0.jpg",
              alt: "Corporate accounts payable and vendor invoice matching",
            },
            description:
              "Matches incoming vendor invoices against purchase orders and receipts, routing verified items for timely payment.",
          },
          {
            title: "Accounts Receivable & Customer Billing",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-1.jpg",
              alt: "Customer billing generation and accounts receivable ledger maintenance",
            },
            description:
              "Generates and dispatches client invoices on schedule based on approved contract milestones or service rates.",
          },
          {
            title: "Expense Report Auditing & Verification",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-2.jpg",
              alt: "Corporate expense report verification and receipt audits",
            },
            description:
              "Reviews employee travel and operational expense submissions against company spending guidelines before reimbursement.",
          },
        ],
      },
      {
        id: "crm-data-hygiene",
        label: "Data Management & CRM Cleanup",
        cards: [
          {
            title: "CRM Lead & Account Data Enrichment",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-0.jpg",
              alt: "Enterprise CRM account records and contact data enrichment",
            },
            description:
              "Updates contact information, verifies corporate websites, and fills missing company details to support sales productivity.",
          },
          {
            title: "Database Deduplication & Record Scrubbing",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-1.jpg",
              alt: "Customer database deduplication and record cleansing",
            },
            description:
              "Merges duplicate customer records, standardizes address formatting, and cleanses outdated entries across business systems.",
          },
          {
            title: "Product Catalog & Pricing Table Maintenance",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-2.jpg",
              alt: "Commercial product catalog and pricing matrix governance",
            },
            description:
              "Keeps product descriptions, item SKUs, and pricing sheets accurate across back-office catalogs and sales tools.",
          },
        ],
      },
      {
        id: "operational-coordination",
        label: "Operational Assistance & Coordination",
        cards: [
          {
            title: "Customer Inquiry & Ticket Triage",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-0.jpg",
              alt: "Operational ticket queue management and priority triage",
            },
            description:
              "Categorizes incoming administrative inquiries, answers routine procedural questions, and escalates complex issues promptly.",
          },
          {
            title: "Vendor Communications & Logistics Tracking",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-1.jpg",
              alt: "Vendor correspondence and supply shipment logistics coordination",
            },
            description:
              "Handles routine supplier follow-ups, tracks shipment milestones, and logs delivery confirmations reliably.",
          },
          {
            title: "Administrative Compliance & File Maintenance",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-2.jpg",
              alt: "Corporate records administration and compliance file archive",
            },
            description:
              "Organizes corporate licenses, vendor contracts, and insurance policies into secure, searchable digital repositories.",
          },
        ],
      },
    ],
  },
};

export function getServicePresentationData(slug: string): ServicePresentationData | undefined {
  return SERVICES_PRESENTATION_MAP[slug];
}
