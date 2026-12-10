import {
  API_BASE_URL,
  fetchBackendGet,
  type ApiPaginationMeta,
  type ApiResult,
} from "./api";

export interface AvailableProjectPublicOut {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string | null;
  description: string;
  scope: string | null;
  location: string | null;
  timeline: string | null;
  budget_range: string | null;
  required_capabilities: string[];
  engagement_type: string | null;
  application_deadline: string | null;
  image_url: string | null;
  cta_label: string | null;
  cta_url: string | null;
  is_featured: boolean;
  display_order: number;
  published_at: string | null;
}

export interface CertificationPublicOut {
  id: string;
  slug: string;
  name: string;
  code: string | null;
  issuing_body: string;
  category: string | null;
  summary: string | null;
  description: string | null;
  certificate_number: string | null;
  issued_date: string | null;
  valid_until: string | null;
  badge_image_url: string | null;
  verification_url: string | null;
  scope: string | null;
  display_order: number;
  published_at: string | null;
}

export interface CompanyStatisticPublicOut {
  id: string;
  key: string;
  label: string;
  value: string;
  unit: string | null;
  category: string | null;
  description: string | null;
  icon: string | null;
  display_order: number;
  published_at: string | null;
}

export interface CaseStudyPublicOut {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  client_name: string | null;
  is_client_anonymized: boolean;
  industry: string | null;
  category: string | null;
  summary: string | null;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: Array<Record<string, string>>;
  tags: string[];
  cover_image_url: string | null;
  testimonial_quote: string | null;
  testimonial_author: string | null;
  testimonial_role: string | null;
  is_featured: boolean;
  display_order: number;
  published_at: string | null;
}

export interface LeadershipMemberPublicOut {
  id: string;
  slug: string;
  full_name: string;
  role_title: string;
  department: string | null;
  bio: string;
  short_bio: string | null;
  photo_url: string | null;
  email: string | null;
  linkedin_url: string | null;
  is_featured: boolean;
  display_order: number;
  published_at: string | null;
}

export interface CompanyValueItem {
  title?: string;
  description?: string;
  label?: string;
  [key: string]: string | undefined;
}

export interface CompanyInfoPublicOut {
  id: string;
  company_name: string;
  tagline: string | null;
  overview: string;
  mission: string | null;
  vision: string | null;
  values: CompanyValueItem[];
  founded_year: number | null;
  headquarters: string | null;
  registration_number: string | null;
  website_url: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  extra: Record<string, unknown> | null;
  published_at: string | null;
}

export interface SecurityHandlingPublicOut {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  summary: string | null;
  description: string;
  controls: string[];
  compliance_frameworks: string[];
  icon: string | null;
  last_reviewed_at: string | null;
  display_order: number;
  published_at: string | null;
}

export type SiteListQueryParams = {
  category?: string;
  featured_only?: boolean;
  q?: string;
  page?: number;
  page_size?: number;
};

export type SiteRequestOptions = {
  revalidate?: number | false;
  baseUrl?: string;
  signal?: AbortSignal;
};

function buildSiteQuery(params?: SiteListQueryParams): string {
  if (!params) return "";
  const sp = new URLSearchParams();
  if (params.category?.trim()) sp.set("category", params.category.trim());
  if (params.featured_only === true) sp.set("featured_only", "true");
  if (params.q?.trim()) sp.set("q", params.q.trim());
  if (typeof params.page === "number" && params.page >= 1) {
    sp.set("page", String(Math.floor(params.page)));
  }
  if (typeof params.page_size === "number" && params.page_size >= 1) {
    sp.set("page_size", String(Math.min(100, Math.floor(params.page_size))));
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export function getAvailableProjects(
  params?: SiteListQueryParams,
  options?: SiteRequestOptions
): Promise<ApiResult<AvailableProjectPublicOut[]>> {
  return fetchBackendGet<AvailableProjectPublicOut[]>(
    `/api/v1/site/available-projects${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getAvailableProjectBySlug(
  slug: string,
  options?: SiteRequestOptions
): Promise<ApiResult<AvailableProjectPublicOut>> {
  return fetchBackendGet<AvailableProjectPublicOut>(
    `/api/v1/site/available-projects/${encodeURIComponent(slug)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCertifications(
  params?: Omit<SiteListQueryParams, "featured_only">,
  options?: SiteRequestOptions
): Promise<ApiResult<CertificationPublicOut[]>> {
  return fetchBackendGet<CertificationPublicOut[]>(
    `/api/v1/site/certifications${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCertificationBySlug(
  slug: string,
  options?: SiteRequestOptions
): Promise<ApiResult<CertificationPublicOut>> {
  return fetchBackendGet<CertificationPublicOut>(
    `/api/v1/site/certifications/${encodeURIComponent(slug)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCompanyStatistics(
  params?: Pick<SiteListQueryParams, "category" | "page" | "page_size">,
  options?: SiteRequestOptions
): Promise<ApiResult<CompanyStatisticPublicOut[]>> {
  return fetchBackendGet<CompanyStatisticPublicOut[]>(
    `/api/v1/site/statistics${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCaseStudies(
  params?: SiteListQueryParams,
  options?: SiteRequestOptions
): Promise<ApiResult<CaseStudyPublicOut[]>> {
  return fetchBackendGet<CaseStudyPublicOut[]>(
    `/api/v1/site/case-studies${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCaseStudyBySlug(
  slug: string,
  options?: SiteRequestOptions
): Promise<ApiResult<CaseStudyPublicOut>> {
  return fetchBackendGet<CaseStudyPublicOut>(
    `/api/v1/site/case-studies/${encodeURIComponent(slug)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getLeadershipMembers(
  params?: Omit<SiteListQueryParams, "category">,
  options?: SiteRequestOptions
): Promise<ApiResult<LeadershipMemberPublicOut[]>> {
  return fetchBackendGet<LeadershipMemberPublicOut[]>(
    `/api/v1/site/leadership${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getLeadershipMemberBySlug(
  slug: string,
  options?: SiteRequestOptions
): Promise<ApiResult<LeadershipMemberPublicOut>> {
  return fetchBackendGet<LeadershipMemberPublicOut>(
    `/api/v1/site/leadership/${encodeURIComponent(slug)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getCompanyInfo(
  options?: SiteRequestOptions
): Promise<ApiResult<CompanyInfoPublicOut>> {
  return fetchBackendGet<CompanyInfoPublicOut>("/api/v1/site/company-info", {
    revalidate: options?.revalidate ?? 60,
    baseUrl: options?.baseUrl,
    signal: options?.signal,
  });
}

export function getSecurityItems(
  params?: Omit<SiteListQueryParams, "featured_only">,
  options?: SiteRequestOptions
): Promise<ApiResult<SecurityHandlingPublicOut[]>> {
  return fetchBackendGet<SecurityHandlingPublicOut[]>(
    `/api/v1/site/security${buildSiteQuery(params)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

export function getSecurityItemBySlug(
  slug: string,
  options?: SiteRequestOptions
): Promise<ApiResult<SecurityHandlingPublicOut>> {
  return fetchBackendGet<SecurityHandlingPublicOut>(
    `/api/v1/site/security/${encodeURIComponent(slug)}`,
    { revalidate: options?.revalidate ?? 60, baseUrl: options?.baseUrl, signal: options?.signal }
  );
}

/**
 * Resolves public backend media paths safely (`/media/{id}/file`, `/api/v1/media/{id}/file`,
 * local `/images/...`, or approved `https://` URLs) while rejecting admin routes and unsafe schemes.
 */
export function resolveBackendMediaUrl(
  rawUrl: string | null | undefined,
  baseUrl = API_BASE_URL
): string | undefined {
  if (typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  // Never expose admin endpoints or unsafe pseudo-protocols
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("vbscript:") ||
    lower.includes("/api/v1/admin/")
  ) {
    return undefined;
  }

  if (trimmed.startsWith("https://")) {
    return trimmed;
  }

  const normalizedBase = baseUrl.replace(/\/$/, "");

  if (trimmed.startsWith("/api/v1/media/")) {
    return `${normalizedBase}${trimmed}`;
  }

  if (trimmed.startsWith("/media/")) {
    return `${normalizedBase}/api/v1${trimmed}`;
  }

  if (trimmed.startsWith("/images/")) {
    return trimmed;
  }

  return undefined;
}

/**
 * Resolves external or internal CTA links returned by published backend items safely.
 */
export function resolveSafeLinkUrl(
  rawUrl: string | null | undefined
): string | undefined {
  if (typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (trimmed.startsWith("https://")) return trimmed;
  return undefined;
}

/**
 * Strictly suppresses client identity whenever `is_client_anonymized` is true.
 */
export function resolveCaseStudyClientDisplay(
  caseStudy: Pick<CaseStudyPublicOut, "is_client_anonymized" | "client_name">
): string | null {
  if (caseStudy.is_client_anonymized) {
    return null;
  }
  const name = caseStudy.client_name?.trim();
  return name && name.length > 0 ? name : null;
}

/**
 * Exposes corporate `@coralswift.com` email addresses only, guarding against personal email leaks.
 */
export function resolveApprovedCorporateEmail(
  email: string | null | undefined
): string | null {
  if (typeof email !== "string") return null;
  const trimmed = email.trim();
  if (!trimmed) return null;
  return /^[^\s@]+@coralswift\.com$/i.test(trimmed) ? trimmed : null;
}

export function normalizePaginationMeta(
  meta: ApiPaginationMeta | null | undefined,
  fallbackCount: number,
  page = 1,
  pageSize = 20
): { page: number; page_size: number; total: number; pages: number } {
  const safePage =
    typeof meta?.page === "number" && meta.page >= 1 ? meta.page : page;
  const safePageSize =
    typeof meta?.page_size === "number" && meta.page_size >= 1
      ? meta.page_size
      : pageSize;
  const safeTotal =
    typeof meta?.total === "number" && meta.total >= 0
      ? meta.total
      : fallbackCount;
  const safePages =
    typeof meta?.pages === "number" && meta.pages >= 0
      ? meta.pages
      : safeTotal === 0
        ? 0
        : Math.ceil(safeTotal / safePageSize);
  return {
    page: safePage,
    page_size: safePageSize,
    total: safeTotal,
    pages: safePages,
  };
}

export function formatPublicDate(isoOrDate: string | null | undefined): string | null {
  if (!isoOrDate) return null;
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function hasNonEmptyStatisticValue(
  stat: Pick<CompanyStatisticPublicOut, "label" | "value">
): boolean {
  const label = stat.label?.trim() ?? "";
  const val = stat.value?.trim() ?? "";
  if (!label || !val) return false;
  // Exclude bare empty/zero placeholders such as "0", "0%", "0.0" unless meaningful text accompanies it
  if (/^0+(?:\.0+)?%?$/.test(val)) return false;
  return true;
}
