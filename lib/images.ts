export type ImageAsset = {
  src: string;
  alt: string;
  subject: string;
  source: string;
  credit: string;
  license: string;
  position?: string;
};

/**
 * Central image manifest. Every public photograph used by the site is stored
 * locally under /public/images and mapped here to the business subject it
 * represents. See IMAGE-MANIFEST.md for the full mapping and licensing notes.
 */
export const IMAGES = {
  homeHero: {
    src: "/images/hero-collaboration.jpg",
    alt: "Two senior leaders and a delivery architect reviewing an enterprise cloud programme at a city office window",
    subject: "Homepage hero — international enterprise delivery",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  aboutHero: {
    src: "/images/about-team.jpg",
    alt: "Cross-functional delivery team in discussion around a modern office table",
    subject: "About Coral Swift — operating team",
    source: "https://www.pexels.com/photo/5945799/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  servicesHero: {
    src: "/images/digital-transformation.jpg",
    alt: "Technology and operations colleagues reviewing a digital delivery plan on a laptop",
    subject: "Solutions overview — coordinated delivery",
    source: "https://www.pexels.com/photo/8134173/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  partnershipsHero: {
    src: "/images/executive-partnerships.jpg",
    alt: "Three senior executives reviewing partnership standards in a boardroom overlooking the city",
    subject: "Partnerships — executive alignment",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  opportunitiesHero: {
    src: "/images/opportunities-scoping.jpg",
    alt: "Project team mapping requirements with notes during a scoping workshop",
    subject: "Project opportunities — requirement scoping",
    source: "https://www.pexels.com/photo/38397848/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  strategicHero: {
    src: "/images/strategic-advisory.jpg",
    alt: "Two executives in a confidential strategic discussion at a city office table",
    subject: "Strategic discussions — executive track",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  insightsHero: {
    src: "/images/insights-editorial.jpg",
    alt: "Colleagues reviewing a printed business brief together in an office",
    subject: "Insights — editorial review",
    source: "https://www.pexels.com/photo/36733314/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  contactHero: {
    src: "/images/contact-engagement.jpg",
    alt: "Warm timber reception desk in a contemporary corporate office",
    subject: "Contact — corporate engagement",
    source: "https://www.pexels.com/photo/36631639/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  meetingsHero: {
    src: "/images/financial-operations.jpg",
    alt: "Two colleagues reviewing a briefing document during a scheduled business meeting",
    subject: "Meeting request — introductory discussion",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  applyHero: {
    src: "/images/apply-partner.jpg",
    alt: "Authorized representative signing corporate qualification documents at a desk",
    subject: "Partner application — qualification intake",
    source: "https://www.pexels.com/photo/6814526/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  deliveryCorridor: {
    src: "/images/delivery-corridor.jpg",
    alt: "International business colleagues walking between meetings in a city business district",
    subject: "Delivery corridor — international demand to local delivery",
    source: "https://www.pexels.com/photo/4963369/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  governance: {
    src: "/images/governance-oversight.jpg",
    alt: "Executive review board meeting around a formal conference table",
    subject: "Governance & growth — oversight review",
    source: "https://www.pexels.com/photo/6949494/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  partnershipDirect: {
    src: "/images/partnership-direct.jpg",
    alt: "Business leaders concluding a direct project engagement agreement across a table",
    subject: "Direct project engagement pathway",
    source: "https://www.pexels.com/photo/5668512/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  partnershipVendor: {
    src: "/images/partnership-vendor.jpg",
    alt: "Specialist delivery team presenting domain capability to a client group",
    subject: "Vendor / subcontracting pathway",
    source: "https://www.pexels.com/photo/8555771/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  healthcareSupport: {
    src: "/images/healthcare-support.jpg",
    alt: "Healthcare administration colleagues reviewing records at a clinic workstation",
    subject: "Healthcare support operations",
    source: "https://www.pexels.com/photo/6285362/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  businessOps: {
    src: "/images/business-operations.jpg",
    alt: "Operations specialists reviewing business performance dashboards",
    subject: "Delivery governance briefing",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  financialOps: {
    src: "/images/financial-operations.jpg",
    alt: "Financial operations colleagues reviewing documentation at a desk",
    subject: "Financial operations briefing",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  healthcareOps: {
    src: "/images/healthcare-operations.jpg",
    alt: "Healthcare operations staff reviewing an administrative dashboard",
    subject: "Healthcare controls briefing",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
} as const satisfies Record<string, ImageAsset>;

export type ServiceImageKey =
  | "erp-solutions"
  | "web-applications-and-business-portals"
  | "custom-software-development"
  | "cloud-and-infrastructure"
  | "software-testing-and-maintenance"
  | "digital-transformation"
  | "medical-coding-and-billing"
  | "healthcare-support"
  | "data-entry-and-document-processing"
  | "banking-kyc-operations"
  | "mortgage-operations"
  | "mutual-fund-operations"
  | "back-office-support";

/** One distinct, subject-matched photograph per service. */
export const SERVICE_IMAGES: Record<ServiceImageKey, ImageAsset> = {
  "erp-solutions": {
    src: "/images/erp-systems.jpg",
    alt: "Enterprise resource planning team reviewing finance and operations dashboards",
    subject: "ERP solutions — enterprise systems and reporting",
    source: "https://www.pexels.com/photo/38984817/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "web-applications-and-business-portals": {
    src: "/images/web-applications.jpg",
    alt: "Web application engineer building a business portal interface",
    subject: "Web applications — portal engineering",
    source: "https://www.pexels.com/photo/3861951/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "custom-software-development": {
    src: "/images/it-engineering.jpg",
    alt: "Software engineering team reviewing application architecture at a development workstation",
    subject: "Custom software — engineering team",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  "cloud-and-infrastructure": {
    src: "/images/cloud-systems.jpg",
    alt: "Infrastructure specialists walking through a secure data centre corridor",
    subject: "Cloud and infrastructure — data centre operations",
    source: "Pre-existing Coral Swift project asset",
    credit: "Supplied with the project",
    license: "Project asset",
  },
  "software-testing-and-maintenance": {
    src: "/images/software-testing.jpg",
    alt: "Close view of an automated test and code review environment on screen",
    subject: "Software testing — automated verification",
    source: "https://www.pexels.com/photo/4976712/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "digital-transformation": {
    src: "/images/digital-transformation.jpg",
    alt: "Cross-functional team aligning a phased digital transformation roadmap",
    subject: "Digital transformation — modernization planning",
    source: "https://www.pexels.com/photo/8134173/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "medical-coding-and-billing": {
    src: "/images/medical-coding.jpg",
    alt: "Medical coding professional entering clinical coding records at a workstation",
    subject: "Medical coding and billing — healthcare records",
    source: "https://www.pexels.com/photo/39192379/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "healthcare-support": {
    src: "/images/healthcare-support.jpg",
    alt: "Healthcare administrative team coordinating provider support workflows",
    subject: "Healthcare support — administrative operations",
    source: "https://www.pexels.com/photo/6285362/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "data-entry-and-document-processing": {
    src: "/images/document-processing.jpg",
    alt: "Document operations specialist preparing high-volume records for structured capture",
    subject: "Data entry and document processing — records handling",
    source: "https://www.pexels.com/photo/12911215/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "banking-kyc-operations": {
    src: "/images/banking-kyc.jpg",
    alt: "Compliance analyst verifying KYC documentation against a checklist",
    subject: "Banking KYC operations — identity documentation review",
    source: "https://www.pexels.com/photo/8296977/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "mortgage-operations": {
    src: "/images/mortgage-operations.jpg",
    alt: "Mortgage operations specialist reviewing a loan file with a client",
    subject: "Mortgage operations — loan documentation",
    source: "https://www.pexels.com/photo/8292844/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "mutual-fund-operations": {
    src: "/images/mutual-fund-operations.jpg",
    alt: "Fund operations analyst presenting account matching charts during a review",
    subject: "Mutual fund operations — account balance review",
    source: "https://www.pexels.com/photo/7877023/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
  "back-office-support": {
    src: "/images/back-office.jpg",
    alt: "Back-office administrator processing invoices and vendor records at a desk",
    subject: "Back-office support — invoice and record administration",
    source: "https://www.pexels.com/photo/8296972/",
    credit: "Pexels",
    license: "Pexels License (free commercial use)",
  },
};
