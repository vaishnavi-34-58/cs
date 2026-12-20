export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://coralswift-backend.onrender.com"
).replace(/\/$/, "");

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
  meta: Record<string, unknown> | null;
};

export type ApiErrorResponse = {
  success: false;
  message: string;
  error?: {
    code?: string;
    details?: unknown[];
  };
};

export type ApiPaginationMeta = {
  page?: number;
  page_size?: number;
  total?: number;
  pages?: number;
  [key: string]: unknown;
};

export type ApiResult<T> =
  | {
      ok: true;
      status: number;
      data: T;
      message: string;
      meta?: ApiPaginationMeta | null;
    }
  | { ok: false; status: number; message: string; code?: string };

export type ProjectCategoryItem = {
  value: string;
  group: "it" | "non_it";
  illustrative: boolean;
  label_note: string;
};

export type PartnerCriterion = {
  key: string;
  threshold: string;
  applies_to: string | string[];
};

export type PartnerCriteriaData = {
  status: string;
  disclaimer: string;
  criteria: PartnerCriterion[];
  pathways: string[];
  submission_checklist: string[];
};

export type SiteContactData = Record<string, string | undefined>;

export type ContentAttachment = {
  filename: string;
  content_type: string | null;
  size: number | null;
  version_label: string | null;
};

export type PublicContentType =
  | "article"
  | "faq"
  | "page"
  | "resource"
  | "hero"
  | "service"
  | "industry"
  | "navigation";

export type PublicContentItem = {
  slug: string;
  content_type: PublicContentType;
  title: string;
  summary: string | null;
  category: string | null;
  tags: string[];
  published_at: string | null;
  last_reviewed_at: string | null;
  body_format?: string;
  data?: Record<string, unknown> | null;
  attachment?: ContentAttachment | null;
  seo_title?: string | null;
  seo_description?: string | null;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
};

export type PublicContentDetail = PublicContentItem & {
  attachment: ContentAttachment | null;
  body: string;
  related: PublicContentItem[];
};

export type ContentSitemapItem = {
  slug: string;
  content_type?: string;
  updated_at?: string;
  last_modified?: string;
};

export type SubmissionOut = {
  reference_number: string;
  lookup_token?: string;
  enquiry_type: string;
  status: string;
  submitted_at: string;
  documents_attached?: number;
};

export type EnquiryStatusOut = {
  reference_number: string;
  enquiry_type: string;
  status: string;
  submitted_at: string;
};

export type DocumentUploadOut = {
  document_id: string;
  original_filename: string;
  content_type: string;
  file_size: number;
  checksum_sha256: string;
  upload_status: string;
};

export type NewsletterIn = {
  email: string;
  consent: boolean;
};

export type UnsubscribeIn = {
  email: string;
  token: string;
};

export type PrivacyRequestIn = {
  email: string;
  kind: "access" | "correction" | "deletion";
  details?: string | null;
};

export type PrivacyVerifyIn = {
  token: string;
};

function extractErrorMessage(body: unknown, fallbackStatus: number): {
  message: string;
  code?: string;
} {
  if (body && typeof body === "object") {
    const record = body as Record<string, unknown>;
    if (typeof record.message === "string" && record.message.trim()) {
      const errObj = record.error as Record<string, unknown> | undefined;
      return {
        message: record.message,
        code: typeof errObj?.code === "string" ? errObj.code : undefined,
      };
    }
    if (Array.isArray(record.detail) && record.detail.length > 0) {
      const first = record.detail[0] as Record<string, unknown>;
      if (typeof first?.msg === "string") {
        return { message: first.msg, code: "VALIDATION_ERROR" };
      }
    }
  }
  return {
    message: `Backend request failed with status ${fallbackStatus}.`,
  };
}

export async function fetchBackendGet<T>(
  path: string,
  options?: {
    revalidate?: number | false;
    headers?: Record<string, string>;
    baseUrl?: string;
    timeoutMs?: number;
    signal?: AbortSignal;
  }
): Promise<ApiResult<T>> {
  const isLocalhost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");
  const base = (
    options?.baseUrl ?? (isLocalhost ? "" : API_BASE_URL)
  ).replace(/\/$/, "");
  const url = `${base}${path}`;
  const controller =
    typeof AbortController !== "undefined" ? new AbortController() : null;
  const externalSignal = options?.signal;
  const abortFromExternal = () => controller?.abort();
  if (externalSignal && controller) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", abortFromExternal, { once: true });
    }
  }
  const timeoutId =
    controller !== null
      ? setTimeout(() => controller.abort(), options?.timeoutMs ?? 8000)
      : null;

  try {
    const init: RequestInit & { next?: { revalidate: number } } = {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(options?.headers ?? {}),
      },
      ...(controller ? { signal: controller.signal } : {}),
    };

    if (options?.revalidate === false) {
      init.cache = "no-store";
    } else {
      init.next = { revalidate: options?.revalidate ?? 60 };
    }

    let res = await fetch(url, init);
    for (let attempt = 0; attempt < 2 && res.status === 429; attempt += 1) {
      const retryAfterRaw = res.headers.get("retry-after");
      const retryAfterSec = retryAfterRaw ? Number(retryAfterRaw) : NaN;
      const delayMs =
        Number.isFinite(retryAfterSec) && retryAfterSec > 0
          ? Math.min(2000, retryAfterSec * 1000)
          : 400 * (attempt + 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      if (controller?.signal.aborted) break;
      res = await fetch(url, init);
    }
    if (timeoutId) clearTimeout(timeoutId);
    const contentType = res.headers.get("content-type") ?? "";
    const parsed = contentType.includes("application/json")
      ? await res.json().catch(() => null)
      : null;

    if (!res.ok) {
      const err = extractErrorMessage(parsed, res.status);
      return {
        ok: false,
        status: res.status,
        message: err.message,
        code: err.code,
      };
    }

    if (parsed && typeof parsed === "object" && "data" in parsed) {
      const apiBody = parsed as ApiSuccess<T> | ApiErrorResponse;
      if (apiBody.success === false) {
        const err = extractErrorMessage(parsed, res.status);
        return {
          ok: false,
          status: res.status,
          message: err.message,
          code: err.code,
        };
      }
      return {
        ok: true,
        status: res.status,
        data: apiBody.data,
        message: apiBody.message,
        meta: (apiBody.meta as ApiPaginationMeta | null | undefined) ?? null,
      };
    }

    return {
      ok: false,
      status: res.status || 502,
      message: "Unexpected response format from backend API.",
    };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return {
        ok: false,
        status: 0,
        message: "Request cancelled or timed out.",
        code: options?.signal?.aborted ? "ABORTED" : "TIMEOUT",
      };
    }
    return {
      ok: false,
      status: 0,
      message: "Unable to reach the Coral Swift backend API.",
      code: "NETWORK_ERROR",
    };
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", abortFromExternal);
    }
  }
}

export function getProjectCategories() {
  return fetchBackendGet<ProjectCategoryItem[]>(
    "/api/v1/catalog/project-categories",
    { revalidate: 60 }
  );
}

export function getPartnerCriteria() {
  return fetchBackendGet<PartnerCriteriaData>(
    "/api/v1/catalog/partner-criteria",
    { revalidate: 60 }
  );
}

export function getSiteContact() {
  return fetchBackendGet<SiteContactData>("/api/v1/site/contact", {
    revalidate: 60,
  });
}

export function getPublishedContent(type: PublicContentType) {
  return fetchBackendGet<PublicContentItem[]>(
    `/api/v1/content?type=${encodeURIComponent(type)}`,
    { revalidate: 60 }
  );
}

export function getPublishedContentBySlug(slug: string) {
  return fetchBackendGet<PublicContentDetail>(
    `/api/v1/content/${encodeURIComponent(slug)}`,
    { revalidate: 60 }
  );
}

export function getContentAttachmentUrl(slug: string): string {
  return `${API_BASE_URL}/api/v1/content/${encodeURIComponent(slug)}/download`;
}

export function getContentSitemap() {
  return fetchBackendGet<ContentSitemapItem[]>("/api/v1/content/sitemap", {
    revalidate: 60,
  });
}

export async function fetchBackendPost<T>(
  path: string,
  body: unknown,
  options?: { headers?: Record<string, string>; baseUrl?: string }
): Promise<ApiResult<T>> {
  const isLocalhost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");
  const base = (
    options?.baseUrl ?? (isLocalhost ? "" : API_BASE_URL)
  ).replace(/\/$/, "");
  const url = `${base}${path}`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options?.headers ?? {}),
      },
      body: JSON.stringify(body),
    });

    const contentType = res.headers.get("content-type") ?? "";
    const parsed = contentType.includes("application/json")
      ? await res.json().catch(() => null)
      : null;

    if (!res.ok) {
      const err = extractErrorMessage(parsed, res.status);
      return {
        ok: false,
        status: res.status,
        message: err.message,
        code: err.code,
      };
    }

    if (parsed && typeof parsed === "object" && "data" in parsed) {
      const apiBody = parsed as ApiSuccess<T> | ApiErrorResponse;
      if (apiBody.success === false) {
        const err = extractErrorMessage(parsed, res.status);
        return {
          ok: false,
          status: res.status,
          message: err.message,
          code: err.code,
        };
      }
      return {
        ok: true,
        status: res.status,
        data: apiBody.data,
        message: apiBody.message,
      };
    }

    return {
      ok: false,
      status: res.status || 502,
      message: "Unexpected response format from backend API.",
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message: "Unable to reach the Coral Swift backend API.",
      code: "NETWORK_ERROR",
    };
  }
}

export function subscribeNewsletter(
  data: NewsletterIn,
  options?: { baseUrl?: string }
) {
  return fetchBackendPost<{ email: string; subscribed: boolean }>(
    "/api/v1/newsletter/subscribe",
    data,
    { baseUrl: options?.baseUrl }
  );
}

export function unsubscribeNewsletter(
  data: UnsubscribeIn,
  options?: { baseUrl?: string }
) {
  return fetchBackendPost<null>(
    "/api/v1/newsletter/unsubscribe",
    data,
    { baseUrl: options?.baseUrl }
  );
}

export function submitPrivacyRequest(
  data: PrivacyRequestIn,
  options?: { baseUrl?: string }
) {
  return fetchBackendPost<Record<string, string>>(
    "/api/v1/privacy/requests",
    data,
    { baseUrl: options?.baseUrl }
  );
}

export function verifyPrivacyRequest(
  data: PrivacyVerifyIn,
  options?: { baseUrl?: string }
) {
  return fetchBackendPost<Record<string, string>>(
    "/api/v1/privacy/requests/verify",
    data,
    { baseUrl: options?.baseUrl }
  );
}

export function lookupEnquiryStatus(
  referenceNumber: string,
  options?: { baseUrl?: string }
) {
  return fetchBackendGet<EnquiryStatusOut>(
    `/api/v1/enquiries/${encodeURIComponent(referenceNumber)}/status`,
    {
      revalidate: false,
      baseUrl: options?.baseUrl,
    }
  );
}
