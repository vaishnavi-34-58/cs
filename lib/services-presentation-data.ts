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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "financial-operations",
        label: "Core Financial Operations",
        cards: [
          {
            title: "Shared Ledgers & Company Accounts",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-0.jpg",
              alt: "Accounting ledger and corporate financial balance statements",
            },
            description:
              "Brings accounting records, currency conversions, and company-wide balances into one place for faster monthly closes.",
          },
          {
            title: "Automated Bank & Payment Matching",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-1.jpg",
              alt: "Automated digital banking feeds and payment matching",
            },
            description:
              "Pulls in digital bank records and payments, automatically flagging differences so your team spends less time checking spreadsheets.",
          },
          {
            title: "Tax Grouping & Audit Reports",
            image: {
              src: "/images/capabilities/erp-solutions-financial-operations-2.jpg",
              alt: "Tax classification audit and regional regulatory compliance documents",
            },
            description:
              "Prepares local sales and company tax reports with clear, protected activity logs ready for financial reviews.",
          },
        ],
      },
      {
        id: "workforce-operations",
        label: "HR & Workforce Systems",
        cards: [
          {
            title: "Staff Records & Access Controls",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-0.jpg",
              alt: "Corporate human resources team reviewing employee governance records",
            },
            description:
              "Keeps staff files, contracts, and training records organized in one place with clear role-based viewing permissions.",
          },
          {
            title: "Connected Payroll & Leave Tracking",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-1.jpg",
              alt: "Integrated payroll calculation and attendance tracking systems",
            },
            description:
              "Links daily attendance, time-off approvals, and local labor rules straight into your regular payroll runs.",
          },
          {
            title: "Team Capacity & Workload Planning",
            image: {
              src: "/images/capabilities/erp-solutions-workforce-operations-2.jpg",
              alt: "Department workforce capacity planning and resource allocation metrics",
            },
            description:
              "Shows clear department workload summaries so managers can balance staff schedules and project assignments.",
          },
        ],
      },
      {
        id: "supply-chain-procurement",
        label: "Supply Chain & Purchasing",
        cards: [
          {
            title: "Vendor Onboarding & Purchase Approvals",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-0.jpg",
              alt: "Supplier procurement contracts and purchase order workflow verification",
            },
            description:
              "Keeps supplier checks, purchase orders, and delivery confirmations in one clear approval flow.",
          },
          {
            title: "Live Stock Tracking & Reorder Alerts",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-1.jpg",
              alt: "Automated warehouse inventory tracking and reorder threshold monitoring",
            },
            description:
              "Tracks warehouse stock levels and alerts your team to reorder on time, avoiding shortages without holding extra inventory.",
          },
          {
            title: "Connecting ERP to Other Business Tools",
            image: {
              src: "/images/capabilities/erp-solutions-supply-chain-procurement-2.jpg",
              alt: "Enterprise API connectors synchronizing ERP data with external logistics",
            },
            description:
              "Shares updates automatically between your ERP software, sales tools, online store, and shipping systems.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "customer-partner-portals",
        label: "Customer & Partner Portals",
        cards: [
          {
            title: "Client Onboarding Portals",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-0.jpg",
              alt: "B2B client onboarding interface and secure self-service portal",
            },
            description:
              "Replaces long email chains with guided online portals where business clients can upload documents and view live progress.",
          },
          {
            title: "Vendor & Partner Workspaces",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-1.jpg",
              alt: "Vendor collaboration hub with structured intake profiles",
            },
            description:
              "Gives external vendors private workspaces to submit completed work, track project stages, and upload bills safely.",
          },
          {
            title: "Self-Service Document Uploads",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-customer-partner-portals-2.jpg",
              alt: "Self-service document intake queues and status tracking",
            },
            description:
              "Lets customers upload, review, and organize contract files safely with instant file checks and status updates.",
          },
        ],
      },
      {
        id: "business-operations",
        label: "Business Operations",
        cards: [
          {
            title: "Central Task & Request Sorting",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-0.jpg",
              alt: "Operational task management and case triage console",
            },
            description:
              "Sorts incoming work requests into clear priority lists and routes them to available team members based on deadlines.",
          },
          {
            title: "Milestone & Deadline Dashboards",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-1.jpg",
              alt: "Real-time delivery milestone and service level agreement dashboard",
            },
            description:
              "Shows project progress, turnaround times, and upcoming due dates so managers can spot delays early.",
          },
          {
            title: "Step-by-Step Team Approvals",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-business-operations-2.jpg",
              alt: "Enterprise role-based access approvals and governance console",
            },
            description:
              "Applies clear manager sign-offs for high-value actions, special pricing requests, and policy exceptions.",
          },
        ],
      },
      {
        id: "system-integrations",
        label: "System Connections",
        cards: [
          {
            title: "Two-Way App & Database Links",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-0.jpg",
              alt: "Enterprise REST and webhook API architecture and connectors",
            },
            description:
              "Creates steady two-way connections between web portals, company databases, and cloud business software.",
          },
          {
            title: "Single Sign-On (SSO) & User Access",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-1.jpg",
              alt: "Single sign-on identity federation and access management security",
            },
            description:
              "Connects your company login system so staff sign in once and user permissions stay up to date automatically.",
          },
          {
            title: "Fast, Accessible Web Design",
            image: {
              src: "/images/capabilities/web-applications-and-business-portals-system-integrations-2.jpg",
              alt: "Accessible, responsive web user interface across multiple devices",
            },
            description:
              "Builds clean, easy-to-use web screens that load quickly and work smoothly across desktop, tablet, and mobile browsers.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "workflow-automation",
        label: "Automated Business Workflows",
        cards: [
          {
            title: "Custom Workflow Automation",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-0.jpg",
              alt: "Automated business workflow engine and execution logic",
            },
            description:
              "Replaces repetitive manual handoffs with automated workflows built around your company's exact business rules.",
          },
          {
            title: "Rule-Based Approval Routing",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-1.jpg",
              alt: "Policy-enforced decision rules and multi-tier approval routing",
            },
            description:
              "Applies required compliance checks and department sign-offs automatically before requests move to the next step.",
          },
          {
            title: "Automated Data Formatting & Transfers",
            image: {
              src: "/images/capabilities/custom-software-development-workflow-automation-2.jpg",
              alt: "Background data transformation pipelines and event streaming",
            },
            description:
              "Checks, cleans, and reformats large batches of business data as it moves between your different software tools.",
          },
        ],
      },
      {
        id: "integration-middleware",
        label: "Connecting Existing Systems",
        cards: [
          {
            title: "Bridges for Older Systems",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-0.jpg",
              alt: "Legacy mainframe and relational database integration bridges",
            },
            description:
              "Builds secure connection layers around older databases so newer apps can read and update records safely.",
          },
          {
            title: "Cross-Database Sync",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-1.jpg",
              alt: "Cross-database synchronization with conflict resolution protocols",
            },
            description:
              "Keeps transaction records matched and up to date between daily working databases and reporting systems.",
          },
          {
            title: "Independent Backend Services",
            image: {
              src: "/images/capabilities/custom-software-development-integration-middleware-2.jpg",
              alt: "Modular microservices architecture and distributed message queues",
            },
            description:
              "Splits large all-in-one software into smaller, independent services that can be updated without stopping your system.",
          },
        ],
      },
      {
        id: "application-modernization",
        label: "Software Updates & Cleanup",
        cards: [
          {
            title: "Code Cleanup & Reorganization",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-0.jpg",
              alt: "Legacy software refactoring and technical debt reduction",
            },
            description:
              "Reorganizes older software code into cleaner, easier-to-maintain sections backed by automated test checks.",
          },
          {
            title: "Preparing Software for the Cloud",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-1.jpg",
              alt: "Cloud-native re-architecture with containerized infrastructure",
            },
            description:
              "Updates office-hosted software to run smoothly on cloud servers that adjust capacity automatically as demand changes.",
          },
          {
            title: "Security Fixes & Library Updates",
            image: {
              src: "/images/capabilities/custom-software-development-application-modernization-2.jpg",
              alt: "Application security hardening and modern dependency updates",
            },
            description:
              "Applies security patches, updates older software tools, and protects stored and transferred data with encryption.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "cloud-migration",
        label: "Cloud Setup & Moving Systems",
        cards: [
          {
            title: "Step-by-Step Cloud Moves",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-0.jpg",
              alt: "Phased enterprise workload migration to high-performance cloud",
            },
            description:
              "Reviews system links and moves servers to the cloud in planned stages with clear backup and rollback plans.",
          },
          {
            title: "Multi-Zone Availability Setup",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-1.jpg",
              alt: "Multi-region high-availability architecture and global data replication",
            },
            description:
              "Spreads cloud servers across backup regions so customers stay online even if local hardware or networks have an issue.",
          },
          {
            title: "Cloud Usage & Cost Review",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-cloud-migration-2.jpg",
              alt: "Cloud resource telemetry and cost optimization analytics",
            },
            description:
              "Checks cloud usage, adjusts oversized servers, and turns off unused resources to keep monthly hosting bills down.",
          },
        ],
      },
      {
        id: "devops-automation",
        label: "Automated Software Releases",
        cards: [
          {
            title: "Automated Testing & Release Flows",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-0.jpg",
              alt: "Automated CI/CD build pipelines and zero-downtime deployment",
            },
            description:
              "Automates building, testing, and releasing software updates smoothly without interrupting active users.",
          },
          {
            title: "Repeatable Server Setups",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-1.jpg",
              alt: "Infrastructure as Code automation using reproducible templates",
            },
            description:
              "Saves server, network, and database setups in reusable templates so test and live environments always match.",
          },
          {
            title: "Flexible App Hosting & Growth",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-devops-automation-2.jpg",
              alt: "Container management and automated horizontal scaling",
            },
            description:
              "Runs apps in organized software packages that check their own health and add capacity when traffic grows.",
          },
        ],
      },
      {
        id: "reliability-security",
        label: "Monitoring & Security",
        cards: [
          {
            title: "24/7 Health Monitoring & Alerts",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-0.jpg",
              alt: "24/7 network operations centre monitoring and real-time incident alerting",
            },
            description:
              "Watches loading speeds, server health, and error alerts around the clock so teams can fix issues before users notice.",
          },
          {
            title: "Automated Backups & Restore Drills",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-1.jpg",
              alt: "Automated multi-tier cloud backups and disaster recovery rehearsals",
            },
            description:
              "Saves encrypted daily data copies and tests recovery steps regularly to protect business records.",
          },
          {
            title: "Network Protection & Access Limits",
            image: {
              src: "/images/capabilities/cloud-and-infrastructure-reliability-security-2.jpg",
              alt: "Network perimeter firewalls, private VPC subnets, and access isolation",
            },
            description:
              "Sets up firewalls, private cloud networks, and strict staff access permissions to keep company systems safe.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "qa-automation",
        label: "Quality Checks & Automation",
        cards: [
          {
            title: "Automated Repeat Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-0.jpg",
              alt: "Automated regression test suites validating critical software paths",
            },
            description:
              "Runs automatic checks after every code update to catch issues early and help your team release updates faster.",
          },
          {
            title: "Full User Journey Checks",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-1.jpg",
              alt: "End-to-end user journey validation and visual regression testing",
            },
            description:
              "Tests key steps like forms, checkouts, and account logins under realistic conditions to make sure everything works.",
          },
          {
            title: "Device & Browser Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-qa-automation-2.jpg",
              alt: "Cross-device and browser matrix compatibility verification",
            },
            description:
              "Checks that pages look clean and work smoothly across common web browsers, phones, and tablets.",
          },
        ],
      },
      {
        id: "performance-security-testing",
        label: "Speed & Security Checks",
        cards: [
          {
            title: "High-Traffic Speed & Load Testing",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-0.jpg",
              alt: "Scalability load testing measuring concurrent peak system throughput",
            },
            description:
              "Tests how your system handles busy traffic spikes to spot slow database queries and limits before major launches.",
          },
          {
            title: "Security Checks & Risk Scanning",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-1.jpg",
              alt: "Automated security penetration audits and vulnerability scanning",
            },
            description:
              "Reviews logins, system links, and data queries to find and close security gaps before they become problems.",
          },
          {
            title: "System Connection Format Checks",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-performance-security-testing-2.jpg",
              alt: "API schema validation and backward compatibility contract testing",
            },
            description:
              "Confirms that connected software tools exchange data in the exact format each team expects.",
          },
        ],
      },
      {
        id: "ongoing-maintenance",
        label: "Ongoing Software Care",
        cards: [
          {
            title: "Routine Updates & Security Fixes",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-0.jpg",
              alt: "Scheduled dependency updates and critical security patches",
            },
            description:
              "Reviews third-party software libraries regularly and applies security fixes promptly to keep apps safe.",
          },
          {
            title: "Issue Sorting & Bug Fixes",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-1.jpg",
              alt: "Production defect triage and rapid hotfix deployment",
            },
            description:
              "Sorts reported software issues by urgency and delivers tested fixes along with clear change notes.",
          },
          {
            title: "Database Cleanup & Speed Tuning",
            image: {
              src: "/images/capabilities/software-testing-and-maintenance-ongoing-maintenance-2.jpg",
              alt: "Relational database index optimization and slow query remediation",
            },
            description:
              "Speeds up slow data lookups, organizes database tables, and clears old system logs so apps stay responsive.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "process-modernization",
        label: "Updating Daily Workflows",
        cards: [
          {
            title: "Moving Paper Forms Online",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-0.jpg",
              alt: "Digitizing manual paper records into structured electronic workflows",
            },
            description:
              "Turns paper forms, filing cabinets, and wet signatures into searchable digital steps with clear approval records.",
          },
          {
            title: "Finding & Fixing Process Delays",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-1.jpg",
              alt: "Operational bottleneck analysis and workflow streamlining",
            },
            description:
              "Maps out daily handoffs between teams to spot slow steps and design practical digital tools that save time.",
          },
          {
            title: "Shared Team Workspaces",
            image: {
              src: "/images/capabilities/digital-transformation-process-modernization-2.jpg",
              alt: "Inter-departmental workspaces unifying operational communication",
            },
            description:
              "Connects sales, operations, and finance teams around shared project tracking and easy file access.",
          },
        ],
      },
      {
        id: "legacy-migration",
        label: "Moving Off Older Systems",
        cards: [
          {
            title: "Phased System Rollouts",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-0.jpg",
              alt: "Phased enterprise modernization plan with clear delivery milestones",
            },
            description:
              "Moves departments onto modern tools step by step so daily work stays steady without sudden switches.",
          },
          {
            title: "Cleaning & Moving Past Records",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-1.jpg",
              alt: "Historical data cleansing and automated schema migration",
            },
            description:
              "Cleans up old records, formats fields consistently, and removes duplicate entries before importing into new tools.",
          },
          {
            title: "Side-by-Side Launch Checks",
            image: {
              src: "/images/capabilities/digital-transformation-legacy-migration-2.jpg",
              alt: "Dual-run system validation ensuring zero transactional loss during cutover",
            },
            description:
              "Runs both the old and new systems side by side during transition so balances and records match completely.",
          },
        ],
      },
      {
        id: "adoption-governance",
        label: "Team Adoption & Tracking",
        cards: [
          {
            title: "Digital Step-by-Step Guides",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-0.jpg",
              alt: "Standard operating procedures converted into searchable digital guides",
            },
            description:
              "Places clear work instructions and checklists directly inside daily tools so teams follow consistent steps.",
          },
          {
            title: "Hands-On Staff Training",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-1.jpg",
              alt: "Interactive team training and system enablement workshops",
            },
            description:
              "Provides practical walkthroughs, plain guides, and team coaching so staff feel confident using new software.",
          },
          {
            title: "Clear Management Reports",
            image: {
              src: "/images/capabilities/digital-transformation-adoption-governance-2.jpg",
              alt: "Executive KPI dashboards tracking enterprise transformation metrics",
            },
            description:
              "Gives managers simple charts showing turnaround times, task costs, and how teams are adopting new tools.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "coding-accuracy",
        label: "Medical Chart Coding",
        cards: [
          {
            title: "ICD-10, CPT & HCPCS Coding",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-0.jpg",
              alt: "Clinical documentation review and ICD-10 medical chart coding",
            },
            description:
              "Trained coders review treatment records and assign accurate diagnosis and procedure codes matching insurer rules.",
          },
          {
            title: "Surgical & Specialty Record Checks",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-1.jpg",
              alt: "Surgical and specialty procedure record auditing",
            },
            description:
              "Reviews detailed specialist and surgical notes to make sure every code and modifier is billed correctly.",
          },
          {
            title: "Doctor Note Clarification",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-coding-accuracy-2.jpg",
              alt: "Physician clinical documentation query and clarification workflows",
            },
            description:
              "Follows up on unclear or missing clinical notes using standard questions so billing stays on schedule.",
          },
        ],
      },
      {
        id: "claims-management",
        label: "Claims Review & Submission",
        cards: [
          {
            title: "Pre-Submission Claim Checks",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-0.jpg",
              alt: "Automated electronic claim scrubbing prior to payer submission",
            },
            description:
              "Checks patient details, active insurance, and code pairings before sending claims so avoidable rejections drop.",
          },
          {
            title: "Daily Payment Posting",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-1.jpg",
              alt: "Daily electronic remittance posting and payment matching",
            },
            description:
              "Matches daily insurer payment notices and benefit statements cleanly against patient billing accounts.",
          },
          {
            title: "Secondary Insurance Billing",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-claims-management-2.jpg",
              alt: "Secondary and tertiary insurance crossover claims processing",
            },
            description:
              "Sends remaining balances to secondary insurers with primary payment proof so practices collect what is owed.",
          },
        ],
      },
      {
        id: "denial-resolution",
        label: "Handling Denied Claims",
        cards: [
          {
            title: "Finding Why Claims Were Denied",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-0.jpg",
              alt: "Payer claim denial root-cause analysis and categorization",
            },
            description:
              "Groups rejected claims by cause—such as missing approvals or timing—to help stop repeat billing errors.",
          },
          {
            title: "Appeals & Corrected Claims",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-1.jpg",
              alt: "Structured clinical appeals and supporting documentation submission",
            },
            description:
              "Prepares appeal letters with supporting visit records and resubmits corrected claims within insurer deadlines.",
          },
          {
            title: "Overdue Balance Follow-Up",
            image: {
              src: "/images/capabilities/medical-coding-and-billing-denial-resolution-2.jpg",
              alt: "Aging accounts receivable resolution and payer follow-up",
            },
            description:
              "Tracks unpaid claims older than 60 and 90 days and follows up with insurers to speed up payments.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "patient-access",
        label: "Patient Scheduling & Intake",
        cards: [
          {
            title: "Appointment Booking & Calendars",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-0.jpg",
              alt: "Patient appointment coordination and clinical schedule management",
            },
            description:
              "Manages patient appointment bookings, rescheduling requests, and doctor calendar availability across clinic locations.",
          },
          {
            title: "Patient Registration & Records Entry",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-1.jpg",
              alt: "Digital patient intake and demographic registration entry",
            },
            description:
              "Enters patient contact details, health histories, and ID copies accurately into your clinic software.",
          },
          {
            title: "Visit Reminders & Follow-Ups",
            image: {
              src: "/images/capabilities/healthcare-support-patient-access-2.jpg",
              alt: "Automated patient appointment notifications and clinic reminders",
            },
            description:
              "Sends friendly appointment confirmations and reminders to reduce missed visits and keep clinic days on track.",
          },
        ],
      },
      {
        id: "prior-auth-verification",
        label: "Insurance & Pre-Approvals",
        cards: [
          {
            title: "Pre-Visit Coverage Checks",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-0.jpg",
              alt: "Real-time insurance coverage and benefits eligibility verification",
            },
            description:
              "Confirms active health coverage, copay amounts, deductibles, and network status before scheduled appointments.",
          },
          {
            title: "Treatment Pre-Authorization Requests",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-1.jpg",
              alt: "Diagnostic imaging and procedure prior authorization coordination",
            },
            description:
              "Gathers required medical notes and sends pre-approval requests to insurers, tracking responses on time.",
          },
          {
            title: "Patient Cost Estimates",
            image: {
              src: "/images/capabilities/healthcare-support-prior-auth-verification-2.jpg",
              alt: "Patient financial responsibility estimation and clearance",
            },
            description:
              "Calculates expected patient out-of-pocket costs before care begins so payment expectations are clear.",
          },
        ],
      },
      {
        id: "health-records-coordination",
        label: "Medical Records & Referrals",
        cards: [
          {
            title: "Medical Record Sorting & Filing",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-0.jpg",
              alt: "Electronic medical records indexing and digital chart triage",
            },
            description:
              "Sorts incoming faxes, lab reports, and hospital discharge summaries into the right patient folders.",
          },
          {
            title: "Privacy-Safe Record Sharing",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-1.jpg",
              alt: "HIPAA-compliant medical release of information handling",
            },
            description:
              "Handles authorized medical record requests from patients and partners under strict healthcare privacy rules.",
          },
          {
            title: "Specialist Referral Tracking",
            image: {
              src: "/images/capabilities/healthcare-support-health-records-coordination-2.jpg",
              alt: "Specialist referral routing and post-consultation tracking",
            },
            description:
              "Sends patient referral records between primary doctors and specialists and confirms follow-up notes return.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "document-ingestion",
        label: "Document Intake & Sorting",
        cards: [
          {
            title: "High-Volume File Preparation",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-0.jpg",
              alt: "High-volume batch document scanning and intake preparation",
            },
            description:
              "Receives scanned and digital batches, groups them by document type, and assigns clear tracking labels.",
          },
          {
            title: "Text Scanning & Human Checking",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-1.jpg",
              alt: "OCR optical character recognition and automated field extraction",
            },
            description:
              "Combines text-reading software with careful human checks to pull names, dates, and figures from forms quickly.",
          },
          {
            title: "Splitting & Naming Multi-Page Files",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-document-ingestion-2.jpg",
              alt: "Multi-page document splitting and automated barcode classification",
            },
            description:
              "Separates large multi-page PDF packets into clearly named individual files for easy filing.",
          },
        ],
      },
      {
        id: "verification-cleansing",
        label: "Accuracy Checks & Cleanup",
        cards: [
          {
            title: "Double-Entry Accuracy Checks",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-0.jpg",
              alt: "Dual-operator data comparison and quality control verification",
            },
            description:
              "Uses independent two-person verification checks to keep important entered records accurate and dependable.",
          },
          {
            title: "Address & Contact Cleanup",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-1.jpg",
              alt: "Database record normalization and postal address standardization",
            },
            description:
              "Formats mailing addresses, merges duplicate contacts, and fixes phone details across your company databases.",
          },
          {
            title: "Digitizing Archived Paper Records",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-verification-cleansing-2.jpg",
              alt: "Structured legacy record transcription and validation",
            },
            description:
              "Enters older paper forms and physical account books carefully into modern searchable computer tables.",
          },
        ],
      },
      {
        id: "secure-archiving",
        label: "Filing & Ready-to-Use Exports",
        cards: [
          {
            title: "Searchable Long-Term PDF Archives",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-0.jpg",
              alt: "Long-term compliance PDF/A digital archiving and storage",
            },
            description:
              "Saves documents as clean, searchable files with helpful labels so records are easy to find during audits.",
          },
          {
            title: "Hiding Sensitive Personal Details",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-1.jpg",
              alt: "Automated redaction of personally identifiable and financial data",
            },
            description:
              "Permanently removes sensitive details like ID numbers and bank figures before files are shared.",
          },
          {
            title: "Organized Data File Exports",
            image: {
              src: "/images/capabilities/data-entry-and-document-processing-secure-archiving-2.jpg",
              alt: "Standardized XML and JSON structured data export packages",
            },
            description:
              "Delivers cleaned records in clean spreadsheets or standard XML and JSON formats ready to upload to your systems.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "customer-kyc",
        label: "Customer Identity Checks",
        cards: [
          {
            title: "Personal Identity & Address Checks",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-0.jpg",
              alt: "Biometric passport and government identity document verification",
            },
            description:
              "Checks government photo IDs and proof of address against trusted records to confirm who is opening an account.",
          },
          {
            title: "Business Ownership Checks (KYB)",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-1.jpg",
              alt: "Corporate ultimate beneficial owner registry due diligence",
            },
            description:
              "Reviews company filings, ownership structures, and business licenses to identify the people behind corporate accounts.",
          },
          {
            title: "Ongoing Account File Refreshes",
            image: {
              src: "/images/capabilities/banking-kyc-operations-customer-kyc-2.jpg",
              alt: "Periodic banking account remediation and profile refresh",
            },
            description:
              "Updates expired ID documents and account profiles on regular review schedules to stay aligned with banking rules.",
          },
        ],
      },
      {
        id: "sanctions-aml",
        label: "Sanctions & Watchlist Screening",
        cards: [
          {
            title: "Sanctions & Public Official Checks",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-0.jpg",
              alt: "Global sanctions, OFAC lists, and politically exposed persons screening",
            },
            description:
              "Screens client names against official international watchlists and lists of politically exposed individuals.",
          },
          {
            title: "News & Regulatory Risk Checks",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-1.jpg",
              alt: "Automated adverse media scans across international regulatory news",
            },
            description:
              "Checks public news reports and regulatory notices to spot potential financial risks before onboarding clients.",
          },
          {
            title: "Alert Review & Match Clearance",
            image: {
              src: "/images/capabilities/banking-kyc-operations-sanctions-aml-2.jpg",
              alt: "False-positive screening adjudication and formal audit records",
            },
            description:
              "Compares dates of birth and secondary details to clear mistaken name matches and record clear review notes.",
          },
        ],
      },
      {
        id: "account-operations",
        label: "Account Setup & Records",
        cards: [
          {
            title: "Account Opening File Preparation",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-0.jpg",
              alt: "Institutional account opening documentation and signature verifications",
            },
            description:
              "Gathers signature cards, onboarding forms, and ID checklists so new accounts can open smoothly and safely.",
          },
          {
            title: "Clear Review Logs for Audits",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-1.jpg",
              alt: "Tamper-evident regulatory audit trail documentation",
            },
            description:
              "Organizes dated screening results and document copies into clean review packets ready for compliance checks.",
          },
          {
            title: "Customer Risk Grouping",
            image: {
              src: "/images/capabilities/banking-kyc-operations-account-operations-2.jpg",
              alt: "Dynamic risk-based customer profiling and transaction limit models",
            },
            description:
              "Places accounts into standard risk levels using your guidelines so high-priority reviews happen on time.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "loan-setup",
        label: "Loan Setup & File Sorting",
        cards: [
          {
            title: "Loan Packet Intake & Organization",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-0.jpg",
              alt: "Residential mortgage loan application and documentation intake",
            },
            description:
              "Sorts lengthy loan submissions—separating income proof, disclosures, and bank records—into standard lender folders.",
          },
          {
            title: "Checking Initial Loan Disclosures",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-1.jpg",
              alt: "Initial loan disclosures and regulatory compliance document stacking",
            },
            description:
              "Confirms that Loan Estimates and required state forms were sent and signed within required timelines.",
          },
          {
            title: "Pre-Underwriting File Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-loan-setup-2.jpg",
              alt: "Pre-underwriting loan file completeness and accuracy review",
            },
            description:
              "Checks incoming loan files against lender checklists to catch missing pages before underwriting starts.",
          },
        ],
      },
      {
        id: "income-asset-verification",
        label: "Income & Savings Checks",
        cards: [
          {
            title: "Paystub & Tax Return Income Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-0.jpg",
              alt: "W-2 tax form and IRS tax transcript income calculation",
            },
            description:
              "Reviews paystubs, W-2 forms, and tax transcripts to calculate monthly qualifying income using standard lender rules.",
          },
          {
            title: "Down Payment & Bank Statement Review",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-1.jpg",
              alt: "Borrower bank statement down payment sourcing and asset review",
            },
            description:
              "Reviews bank statements to confirm closing funds are available and documented clearly, including gift letters.",
          },
          {
            title: "Credit Report & Debt Matching",
            image: {
              src: "/images/capabilities/mortgage-operations-income-asset-verification-2.jpg",
              alt: "Credit report liability matching and debt calculation",
            },
            description:
              "Matches credit report accounts against the loan application so monthly debt-to-income ratios are accurate.",
          },
        ],
      },
      {
        id: "title-closing-support",
        label: "Title, Appraisal & Closing",
        cards: [
          {
            title: "Property Title & Lien Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-0.jpg",
              alt: "Title commitment review and real estate property lien clearance",
            },
            description:
              "Flags unpaid property liens or older mortgages on title reports so issues are cleared before the closing date.",
          },
          {
            title: "Property Appraisal Quality Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-1.jpg",
              alt: "Real estate property appraisal review and quality verification",
            },
            description:
              "Reviews property appraisal reports against standard lender checklists to confirm figures and details are complete.",
          },
          {
            title: "Post-Closing File & Deed Checks",
            image: {
              src: "/images/capabilities/mortgage-operations-title-closing-support-2.jpg",
              alt: "Post-closing document audit and county trailing deed recording",
            },
            description:
              "Checks signed closing packets for missing signatures and tracks recorded county deeds until files are complete.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "trade-processing",
        label: "Order & Trade Processing",
        cards: [
          {
            title: "Share Purchases & Redemptions",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-0.jpg",
              alt: "Institutional mutual fund share subscription and redemption entry",
            },
            description:
              "Records investor share buys, redemptions, and transfers accurately within daily market cutoff times.",
          },
          {
            title: "Order Cutoff & Pricing Checks",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-1.jpg",
              alt: "Net Asset Value (NAV) pricing validation and order timing verification",
            },
            description:
              "Checks order timestamps and payment confirmations before releasing trades for daily fund pricing.",
          },
          {
            title: "Fund & Share Class Transfers",
            image: {
              src: "/images/capabilities/mutual-fund-operations-trade-processing-2.jpg",
              alt: "Shareholder multi-class fund exchange and portfolio switching",
            },
            description:
              "Confirms share class eligibility and records fund switches cleanly without unnecessary payment delays.",
          },
        ],
      },
      {
        id: "cash-reconciliation",
        label: "Cash & Balance Matching",
        cards: [
          {
            title: "Daily Bank & Custody Balancing",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-0.jpg",
              alt: "Daily fund custody cash and custodian bank account matching",
            },
            description:
              "Matches opening cash totals, broker settlements, and investor deposits against custody bank records each morning.",
          },
          {
            title: "Portfolio Holdings Checks",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-1.jpg",
              alt: "Fund securities holding verification and position balance audits",
            },
            description:
              "Compares fund holdings against broker statements to confirm all share and asset quantities match.",
          },
          {
            title: "Dividend & Payout Calculations",
            image: {
              src: "/images/capabilities/mutual-fund-operations-cash-reconciliation-2.jpg",
              alt: "Portfolio dividend entitlement and distribution accounting schedules",
            },
            description:
              "Prepares per-share dividend amounts, tax withholdings, and automatic reinvestment entries accurately.",
          },
        ],
      },
      {
        id: "investor-servicing",
        label: "Investor Accounts & Reporting",
        cards: [
          {
            title: "Shareholder Record Updates",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-0.jpg",
              alt: "Official mutual fund shareholder register and ownership ledger",
            },
            description:
              "Updates investor ownership records, bank payout details, and contact changes accurately in the fund register.",
          },
          {
            title: "Scheduled Account Statements",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-1.jpg",
              alt: "Periodic investor performance statements and holding reports",
            },
            description:
              "Prepares clear trade confirmations, annual tax summaries, and quarterly investor statements on schedule.",
          },
          {
            title: "Investor Tax Form Verification",
            image: {
              src: "/images/capabilities/mutual-fund-operations-investor-servicing-2.jpg",
              alt: "International FATCA and CRS tax compliance documentation",
            },
            description:
              "Collects W-8/W-9 forms and verifies investor tax residency records (FATCA and CRS) for annual tax filings.",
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
    heading: "Key Focus Areas",
    categories: [
      {
        id: "financial-admin",
        label: "Billing & Invoice Support",
        cards: [
          {
            title: "Vendor Bill & Invoice Checking",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-0.jpg",
              alt: "Corporate accounts payable and vendor invoice matching",
            },
            description:
              "Matches incoming supplier bills against purchase orders and delivery receipts before routing them for payment.",
          },
          {
            title: "Customer Invoicing & Payment Logs",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-1.jpg",
              alt: "Customer billing generation and accounts receivable ledger maintenance",
            },
            description:
              "Creates and sends client invoices on time based on approved project milestones or agreed service rates.",
          },
          {
            title: "Expense Claim Checking",
            image: {
              src: "/images/capabilities/back-office-support-financial-admin-2.jpg",
              alt: "Corporate expense report verification and receipt audits",
            },
            description:
              "Reviews staff travel and work expense claims against receipts and company spending guidelines before payout.",
          },
        ],
      },
      {
        id: "crm-data-hygiene",
        label: "Customer Data & Catalog Cleanup",
        cards: [
          {
            title: "Updating CRM Contact Records",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-0.jpg",
              alt: "Enterprise CRM account records and contact data enrichment",
            },
            description:
              "Refreshes contact details, checks company websites, and fills missing client information in your CRM.",
          },
          {
            title: "Removing Duplicate Records",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-1.jpg",
              alt: "Customer database deduplication and record cleansing",
            },
            description:
              "Merges repeat customer entries, standardizes addresses, and removes outdated details across company lists.",
          },
          {
            title: "Product Catalog & Price Updates",
            image: {
              src: "/images/capabilities/back-office-support-crm-data-hygiene-2.jpg",
              alt: "Commercial product catalog and pricing matrix governance",
            },
            description:
              "Keeps item descriptions, SKU codes, and pricing tables accurate across internal catalogs and sales tools.",
          },
        ],
      },
      {
        id: "operational-coordination",
        label: "Daily Office & Vendor Coordination",
        cards: [
          {
            title: "Support Inbox & Request Routing",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-0.jpg",
              alt: "Operational ticket queue management and priority triage",
            },
            description:
              "Sorts incoming administrative emails, answers routine questions, and passes complex requests to the right team.",
          },
          {
            title: "Supplier Follow-Ups & Delivery Logs",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-1.jpg",
              alt: "Vendor correspondence and supply shipment logistics coordination",
            },
            description:
              "Follows up on vendor orders, tracks delivery milestones, and saves shipping confirmations clearly.",
          },
          {
            title: "Contract & License File Keeping",
            image: {
              src: "/images/capabilities/back-office-support-operational-coordination-2.jpg",
              alt: "Corporate records administration and compliance file archive",
            },
            description:
              "Keeps business licenses, supplier contracts, and policy records organized in searchable digital folders.",
          },
        ],
      },
    ],
  },
};

export function getServicePresentationData(slug: string): ServicePresentationData | undefined {
  return SERVICES_PRESENTATION_MAP[slug];
}
