import type { ServiceDetail } from "@/lib/services-data";

export interface SolutionDetailCopy {
  identitySummary: string;
  summary: string;
  workflowSteps: [string, string, string, string];
}

export const SOLUTION_DETAIL_COPY: Record<string, SolutionDetailCopy> = {
  "erp-solutions": {
    identitySummary:
      "Connect your accounting, HR, payroll, inventory, and daily planning in one organized business system.",
    summary:
      "Business planning, accounting, HR, payroll, and inventory tools set up and connected by experienced implementation partners.",
    workflowSteps: [
      "Review your current workflows, needed modules, user count, and system links before matching partners.",
      "Select delivery partners verified for relevant ERP module experience and strong data-security habits.",
      "Agree on clear milestone deliverables, team testing sign-offs, and weekly progress updates.",
      "Move the live system smoothly into regular ongoing support and planned future improvements.",
    ],
  },
  "web-applications-and-business-portals": {
    identitySummary:
      "Build fast, easy-to-use customer portals, team dashboards, and web tools shaped around how you work.",
    summary:
      "Customer portals, partner workspaces, team dashboards, and connected web apps designed for smooth daily work.",
    workflowSteps: [
      "Define user groups, main portal steps, access limits, and connected tools during initial planning.",
      "Select delivery partners checked for clear web design, accessibility, and clean code documentation.",
      "Build and share working test stages so your team can review real screens and security checks early.",
      "Support your live launch, hand over clear setup guides, and help plan future portal updates.",
    ],
  },
  "custom-software-development": {
    identitySummary:
      "Get custom software applications, system connections, and automation tools built for your exact needs.",
    summary:
      "Custom software tools, database connections, and workflow systems built around the exact way your business works.",
    workflowSteps: [
      "Clarify software goals, speed and volume expectations, and ownership terms before development begins.",
      "Match your project with engineering teams checked for clean code, code reviews, and automated tests.",
      "Deliver saved, trackable milestone releases with regular technical check-ins along the way.",
      "Complete thorough quality checks and hand over well-organized code and documentation at launch.",
    ],
  },
  "cloud-and-infrastructure": {
    identitySummary:
      "Move your applications safely to the cloud and keep servers backed up, fast, and dependable.",
    summary:
      "Moving servers to the cloud, automating software updates, and protecting business systems with round-the-clock monitoring.",
    workflowSteps: [
      "Review your current server setup, app connections, uptime goals, and data-storage rules.",
      "Check prospective partners for proven cloud engineering skills and fast incident response habits.",
      "Test all server and network updates in safe staging areas before touching live business systems.",
      "Set up steady daily monitoring, clear health alerts, and scheduled system maintenance.",
    ],
  },
  "software-testing-and-maintenance": {
    identitySummary:
      "Keep your websites and software running smoothly with thorough checks, quick fixes, and regular updates.",
    summary:
      "Automated testing, speed checks, security updates, and ongoing care to keep your software running reliably.",
    workflowSteps: [
      "Review your current software layout, release schedule, and recurring customer or team issues.",
      "Assign quality and support teams experienced in automated checks and organized issue tracking.",
      "Agree on which features need priority testing, how issues are ranked, and release approval steps.",
      "Share clear test summaries, fix logs, and practical suggestions to keep improving software quality.",
    ],
  },
  "digital-transformation": {
    identitySummary:
      "Replace slow paper steps and separate spreadsheets with clear digital tools your team can rely on.",
    summary:
      "Practical digital upgrades that replace manual paperwork and disconnected spreadsheets with clear, connected business tools.",
    workflowSteps: [
      "Spot time-consuming manual tasks and delays across departments before choosing new software.",
      "Bring together technical and operations partners matched to your step-by-step upgrade plan.",
      "Deliver an early pilot release so staff can try real tools and confirm they fit daily work.",
      "Track how teams adopt the new tools and refine the next stages based on real feedback.",
    ],
  },
  "medical-coding-and-billing": {
    identitySummary:
      "Improve billing accuracy and claim turnaround with trained healthcare coding and review teams.",
    summary:
      "Accurate medical chart coding, claim preparation, denial follow-up, and billing support by experienced healthcare partners.",
    workflowSteps: [
      "Confirm medical specialties, billing software workflow, monthly claim counts, and privacy requirements.",
      "Check candidate partners for healthcare billing experience, staff qualifications, and secure work setups.",
      "Agree on pilot quality goals, turnaround speeds, and clear contact paths before expanding volume.",
      "Track coding accuracy and claim turnaround regularly through structured quality reviews.",
    ],
  },
  "healthcare-support": {
    identitySummary:
      "Support clinics and healthcare providers with insurance checks, pre-approvals, scheduling, and records.",
    summary:
      "Non-clinical healthcare office support for insurance checks, pre-approvals, patient scheduling, and medical record organization.",
    workflowSteps: [
      "Clarify non-clinical tasks, work instructions, turnaround goals, and strict system access rules.",
      "Screen operations partners for healthcare office experience and secure workstation controls.",
      "Run a small starter pilot with clear escalation rules before expanding daily task queues.",
      "Share regular turnaround summaries and keep refining daily work steps together.",
    ],
  },
  "data-entry-and-document-processing": {
    identitySummary:
      "Convert paper files, scanned forms, and business records into clean, searchable digital data.",
    summary:
      "Fast, double-checked data entry, document scanning, file sorting, and database cleanup for busy operations teams.",
    workflowSteps: [
      "Review sample anonymized forms, output templates, accuracy expectations, and expected batch sizes.",
      "Select operations partners equipped for high-volume document handling and strict quality checks.",
      "Verify data accuracy on a sample test batch before scaling up to full daily production.",
      "Track batch turnaround times, error rates, and file exceptions through regular reviews.",
    ],
  },
  "banking-kyc-operations": {
    identitySummary:
      "Keep customer onboarding and account checks compliant with careful identity verification support.",
    summary:
      "Customer identity checks, watchlist screening, account updates, and clear audit records for financial teams.",
    workflowSteps: [
      "Confirm target regions, internal policy guides, system access rules, and strict security boundaries.",
      "Review partners for financial operations experience, staff background checks, and secure workspaces.",
      "Run a controlled pilot batch with full quality checks before scaling daily account volume.",
      "Maintain daily review logs and meet regularly with your compliance team.",
    ],
  },
  "mortgage-operations": {
    identitySummary:
      "Speed up loan file setup, income and bank statement reviews, title tracking, and closing checks.",
    summary:
      "Loan file setup, income and bank statement checks, title tracking, and closing file reviews for mortgage lenders.",
    workflowSteps: [
      "Confirm the exact loan stages needed, loan system rules, and required accuracy targets.",
      "Screen partners for US mortgage operations experience and secure remote workspace standards.",
      "Check accuracy on sample loan files during a pilot phase with direct feedback loops.",
      "Adjust team capacity smoothly for busy and quiet lending seasons under agreed targets.",
    ],
  },
  "mutual-fund-operations": {
    identitySummary:
      "Keep investor accounts, daily share trades, cash balancing, and fund reports accurate and timely.",
    summary:
      "Fund office support covering investor accounts, daily share trades, cash balancing, and scheduled statements.",
    workflowSteps: [
      "Confirm daily market deadlines, balancing templates, escalation steps, and system access limits.",
      "Select partner teams verified for fund accounting experience and two-person accuracy checks.",
      "Run side-by-side test checks during onboarding to confirm balances and error detection match.",
      "Track daily deadline timing and issue closure closely through weekly review meetings.",
    ],
  },
  "back-office-support": {
    identitySummary:
      "Handle daily office work, supplier bill checks, order follow-ups, and clean customer databases.",
    summary:
      "Organized daily administrative support covering supplier bill checks, order follow-ups, CRM cleanup, and office queues.",
    workflowSteps: [
      "Review daily task volumes, existing work guides, and software access needs before starting.",
      "Match your workload with qualified partners able to supply dedicated or flexible support teams.",
      "Measure turnaround speed and accuracy during an initial starter phase.",
      "Improve speed and handle edge cases smoothly through regular team check-ins.",
    ],
  },
};

export function getSolutionDetailCopy(service: ServiceDetail): SolutionDetailCopy {
  const custom = SOLUTION_DETAIL_COPY[service.slug];
  if (custom) return custom;
  const fallback = service.engagementApproach;
  return {
    identitySummary: service.shortSummary,
    summary: service.shortSummary,
    workflowSteps: [
      fallback[0] ?? "",
      fallback[1] ?? "",
      fallback[2] ?? "",
      fallback[3] ?? "",
    ],
  };
}
