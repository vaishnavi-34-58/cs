import { resolveBackendMediaUrl } from "@/lib/site-sections";

export type ProjectVisualSet = {
  featured: string;
  background: string;
  floatingTop: string;
  floatingBottom: string;
  gallery: string[];
};

const EDITORIAL_POOL = [
  "/images/web-applications.jpg",
  "/images/erp-systems.jpg",
  "/images/cloud-systems.jpg",
  "/images/it-engineering.jpg",
  "/images/software-testing.jpg",
  "/images/digital-transformation.jpg",
  "/images/business-operations.jpg",
  "/images/financial-operations.jpg",
  "/images/banking-kyc.jpg",
  "/images/healthcare-operations.jpg",
  "/images/healthcare-support.jpg",
  "/images/medical-coding.jpg",
  "/images/document-processing.jpg",
  "/images/back-office.jpg",
  "/images/delivery-corridor.jpg",
  "/images/governance-oversight.jpg",
] as const;

const KEYWORD_MATCHERS: Array<{ pattern: RegExp; images: string[] }> = [
  {
    pattern: /fin|bank|account|charter|kyc|mortgage|fund|audit/i,
    images: [
      "/images/financial-operations.jpg",
      "/images/banking-kyc.jpg",
      "/images/mortgage-operations.jpg",
      "/images/mutual-fund-operations.jpg",
    ],
  },
  {
    pattern: /medi|health|clinic|patient|hospital|pharma/i,
    images: [
      "/images/healthcare-operations.jpg",
      "/images/healthcare-support.jpg",
      "/images/medical-coding.jpg",
      "/images/document-processing.jpg",
    ],
  },
  {
    pattern: /procure|erp|sap|supply|cargo|logis|warehouse/i,
    images: [
      "/images/erp-systems.jpg",
      "/images/business-operations.jpg",
      "/images/delivery-corridor.jpg",
      "/images/back-office.jpg",
    ],
  },
  {
    pattern: /field|cloud|infra|server|devops|network|crest/i,
    images: [
      "/images/cloud-systems.jpg",
      "/images/it-engineering.jpg",
      "/images/delivery-corridor-globe.jpg",
      "/images/governance-oversight.jpg",
    ],
  },
  {
    pattern: /qa|test|usability|portal|web|seva|app|edu|rescue/i,
    images: [
      "/images/web-applications.jpg",
      "/images/software-testing.jpg",
      "/images/digital-transformation.jpg",
      "/images/about-team.jpg",
    ],
  },
  {
    pattern: /core|fusion|nexa|aurex|amplivo|growth|tech/i,
    images: [
      "/images/digital-transformation.jpg",
      "/images/it-engineering.jpg",
      "/images/web-applications.jpg",
      "/images/business-operations.jpg",
    ],
  },
];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Resolves a cohesive, non-repeating set of project imagery.
 * Always prioritizes any published backend image URL first, filling supporting
 * editorial compositions deterministically from existing domain photography.
 */
export function resolveProjectVisualSet(input: {
  slug: string;
  title?: string | null;
  category?: string | null;
  industry?: string | null;
  primaryImageUrl?: string | null;
}): ProjectVisualSet {
  const backendImg = resolveBackendMediaUrl(input.primaryImageUrl);
  const haystack = `${input.slug} ${input.title ?? ""} ${input.category ?? ""} ${input.industry ?? ""}`;

  let candidates: string[] = [];
  for (const matcher of KEYWORD_MATCHERS) {
    if (matcher.pattern.test(haystack)) {
      candidates = [...candidates, ...matcher.images];
    }
  }

  const seed = hashSlug(input.slug || input.title || "coralswift");
  for (let i = 0; i < EDITORIAL_POOL.length; i += 1) {
    const pick = EDITORIAL_POOL[(seed + i) % EDITORIAL_POOL.length];
    if (!candidates.includes(pick)) {
      candidates.push(pick);
    }
  }

  const uniqueCandidates = Array.from(new Set(candidates));
  const offset = seed % Math.min(3, uniqueCandidates.length);
  const ordered = [
    ...uniqueCandidates.slice(offset),
    ...uniqueCandidates.slice(0, offset),
  ];

  const featured = backendImg ?? ordered[0];
  const supporting = ordered.filter((src) => src !== featured);

  return {
    featured,
    background: supporting[0] ?? featured,
    floatingTop: supporting[1] ?? supporting[0] ?? featured,
    floatingBottom: supporting[2] ?? supporting[1] ?? featured,
    gallery: [featured, ...supporting.slice(0, 3)],
  };
}
