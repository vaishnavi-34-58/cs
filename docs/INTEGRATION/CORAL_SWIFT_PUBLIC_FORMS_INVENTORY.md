# Coral Swift Public Website — Complete Public Forms & Integrations Inventory

**Workspace:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14.2.15 App Router, React 18.3.1, TypeScript `strict: true`)  
**Live Backend Source of Truth:** `https://coralswift-backend.onrender.com` (commit `6ad57a7628ab9009709fb5a508b270d0778a483f`, OpenAPI `0.1.0`)  
**Swagger Docs:** `https://coralswift-backend.onrender.com/docs`  
**Assessment Scope:** Public website only (Partner Portal and Admin Console excluded).

---

## 1. Complete Public Forms & Integrations Matrix (12 Workflows)

| # | Integration / Workflow | Route & Page Component | Client Component / Engine | Live Backend Endpoint | Method | Key Headers / Security | Status & Behavior |
|---|---|---|---|---|---|---|---|
| 1 | **General Corporate Contact** | `/contact` (`app/contact/page.tsx`) | `components/FormFlow.tsx` (`formType="contact"`) | `/api/v1/enquiries/contact` | `POST` | `Idempotency-Key`, `X-Bot-Token` | Validates `full_name`, business email, E.164 normalized phone, 2-letter ISO country, boolean consent, `enquiry_type`, and message (5–5000 chars). Generates `Idempotency-Key` (8–128 chars). |
| 2 | **Project Requirement Scoping** | `/project-opportunities` (`app/project-opportunities/page.tsx`) | `components/ProjectOpportunityForm.tsx` -> `components/FormFlow.tsx` | `/api/v1/documents/upload`, `/api/v1/enquiries/project` | `POST` | `Idempotency-Key`, `X-Bot-Token` | 4-step guided intake (`Organization`, `Service & Scope`, `Engagement & Brief`, `Review`). `?category=` prefill support; uploads up to 10 files sequentially to `/api/v1/documents/upload` (`purpose="project_attachment"`), then submits `ProjectEnquiryIn` with `document_ids`. |
| 3 | **Partner Qualification Application** | `/partnerships/apply` (`app/partnerships/apply/page.tsx`) | `components/FormFlow.tsx` (`formType="partner-application"`) | `/api/v1/documents/upload`, `/api/v1/enquiries/partner` | `POST` | `Idempotency-Key`, `X-Bot-Token` | 6-step diligence intake (`Company`, `Contact`, `Scale & Capabilities`, `Operations`, `Evidence & Consent`, `Review`). Dynamic 2–5 client references; uploads evidence files with exact `EvidenceCategory` enums, then submits `PartnerApplicationIn`. |
| 4 | **Confidential Strategic / M&A Intake** | `/strategic-discussions` (`app/strategic-discussions/page.tsx`) | `components/FormFlow.tsx` (`formType="strategic-discussion"`, `variant="executive"`) | `/api/v1/documents/upload`, `/api/v1/enquiries/strategic` | `POST` | `Idempotency-Key`, `X-Bot-Token` | Single-step executive intake with pre-NDA security styling, `authorized_representative: true`, optional brief file uploads (`purpose="strategic_attachment"`), and `StrategicEnquiryIn` submission. |
| 5 | **Introductory Meeting Request** | `/meetings` (`app/meetings/page.tsx`) | `components/FormFlow.tsx` (`formType="meeting-request"`), `components/TimezoneHelper.tsx` | `/api/v1/meetings` | `POST` | `Idempotency-Key`, `X-Bot-Token` | Single-step scheduling intake with `+30m`/`+45m`/`+60m` duration presets, live timezone equivalence preview, collapsible optional 3rd slot (`slot3`), `TimezoneHelper` ET/PT/UTC/IST overlap clock, and `MeetingRequestIn` submission. |
| 6 | **Document Upload Pipeline** | Integrated across Project, Partner, and Strategic forms | `components/FormFlow.tsx` (`uploadAttachedFiles`) | `/api/v1/documents/upload` | `POST` | `X-Bot-Token` (multipart `FormData`) | Single-file multipart upload per request (`file`, `purpose`, and `category` when `purpose="partner_evidence"`). Browser-generated multipart boundary. Up to 10 files per enquiry (max 5 MB/file). Caches returned `document_id` for partial retries. |
| 7 | **Privacy / Data Subject Request** | `/privacy#privacy-request` (`app/[legal]/page.tsx`) | `components/FormFlow.tsx` (`formType="privacy-request"`) | `/api/v1/privacy/requests` | `POST` | `X-Bot-Token` | Allows consumer emails (`allowFreeEmail: true`); submits `PrivacyRequestIn` (`email`, `kind`, `details`). Renders dedicated confirmation receipt linking to `/privacy/verify`. |
| 8 | **Privacy Request Email Verification** | `/privacy/verify` (`app/privacy/verify/page.tsx`) | `components/PrivacyVerifyForm.tsx` | `/api/v1/privacy/requests/verify` | `POST` | None (`Content-Type: application/json`) | Confirms email ownership using single-use verification token (`PrivacyVerifyIn`). Pre-fills from `?token=` query param. No bot token or idempotency key required. |
| 9 | **Public Enquiry Status Lookup** | `/contact#status` (`app/contact/page.tsx`) | `components/EnquiryStatusLookup.tsx` + `app/api/enquiries/[reference]/status/route.ts` | `/api/v1/enquiries/{reference_number}/status` | `GET` | `X-Lookup-Token` | Secure same-origin Next.js Route Handler proxy forwards `X-Lookup-Token`, protects client from CORS preflight issues in development, enforces 15s upstream timeout, and strictly whitelists public `StatusOut` fields. |
| 10 | **Newsletter Subscription & Unsubscribe** | Tested & typed in `lib/api.ts` (`subscribeNewsletter`, `unsubscribeNewsletter`) | `lib/api.ts` | `/api/v1/newsletter/subscribe`, `/api/v1/newsletter/unsubscribe` | `POST` | `X-Bot-Token` | Submits `NewsletterIn` (`email`, `consent`) and `UnsubscribeIn` (`email`, `token`). Contract fully typed and unit tested; backend notes `"nothing is sent by this API"`. |
| 11 | **Insights CMS Publishing Integration** | `/insights` (`app/insights/page.tsx`), `/insights/[slug]` (`app/insights/[slug]/page.tsx`) | Server components + `lib/api.ts` (`getPublishedContent`, `getPublishedContentBySlug`) | `/api/v1/content`, `/api/v1/content/{slug}`, `/api/v1/content/{slug}/download`, `/api/v1/content/sitemap` | `GET` | None | Live feed verified against backend. Gracefully handles `data: []` empty list by rendering planned publication focus areas without error alerts. 404 cleanly triggers Next.js `notFound()`. |
| 12 | **Corporate Contact Directory & Catalogs** | `/contact`, `/project-opportunities`, `/partnerships/apply` | Server components + `lib/api.ts` (`getSiteContact`, `getProjectCategories`, `getPartnerCriteria`) | `/api/v1/site/contact`, `/api/v1/catalog/project-categories`, `/api/v1/catalog/partner-criteria` | `GET` | None | Live backend verified. `/api/v1/site/contact` returning empty object `{}` cleanly displays verification status note without error banner. Catalogs dynamically hydrate options with illustrative PRD §9/§28 disclaimers. |

---

## 2. Core Architecture & Validation Rules

### A. Idempotency Key Specification
- **Endpoints supported:** 5 enquiry & meeting POST endpoints:
  - `/api/v1/enquiries/contact`
  - `/api/v1/enquiries/project`
  - `/api/v1/enquiries/partner`
  - `/api/v1/enquiries/strategic`
  - `/api/v1/meetings`
- **Key Generation:** Standard RFC 4122 UUIDv4 string (36 characters, within the backend 8–128 character requirement).
- **Lifecycle & Deduplication:**
  - Generated on initial submit click.
  - Preserved across network retries and 503/timeout retries to guarantee at-most-once processing.
  - Reset to `null` whenever any form field value changes, so updated submissions generate a distinct key.
  - Reset to `null` on HTTP 409 conflict.

### B. Cloudflare Turnstile & Anti-Bot Protection (`X-Bot-Token`)
- **Single-Use Contract:** Turnstile tokens are single-use per mutation.
- **Upload Lifecycle:** When uploading multiple files, each upload request to `/api/v1/documents/upload` requires a distinct `X-Bot-Token`.
- **Submission Lifecycle:** The final submission request to any of the 9 POST endpoints requires a fresh `X-Bot-Token`.
- **Excluded Endpoints:**
  - `POST /api/v1/privacy/requests/verify` (does NOT require `X-Bot-Token`)
  - `GET /api/v1/enquiries/{reference_number}/status` (does NOT require `X-Bot-Token`)
- **Honest Fallback Behavior:** When `NEXT_PUBLIC_BOT_PROTECTION_ENABLED === "true"` and no site key / bot token is available, the UI displays an honest blocked alert explaining that bot verification is required, preserving all user inputs without fabricating fake tokens.

### C. Phone Normalization (E.164)
- **Standard:** International ITU-T E.164 standard format (`+<country_code><subscriber_digits>`).
- **Implementation:** `normalizePhoneToE164(phone, country)` in `lib/forms.ts`:
  - Strips spaces, hyphens, parentheses, and dots.
  - If input begins with `+`, preserves `+` and digits.
  - If input begins with `00`, replaces with `+` and digits.
  - If input is local digits without `+`, resolves country dialing code from the selected country (e.g., US/CA -> +1, IN -> +91, GB -> +44, AU -> +61, SG -> +65, AE -> +971, DE -> +49, FR -> +33) and removes any national trunk prefix `0`.
  - Guaranteed `maxLength: 30`.

### D. Country Code Normalization (ISO 3166-1 Alpha-2)
- **Standard:** Strict 2-letter uppercase ISO code (`maxLength: 2`).
- **Implementation:** `normalizeCountryCode(country)` in `lib/forms.ts`:
  - Validates existing 2-letter codes (e.g., `"US"`, `"in"` -> `"IN"`).
  - Normalizes common country labels (e.g., `"United States"` -> `"US"`, `"India"` -> `"IN"`, `"United Kingdom"` -> `"GB"`).
  - Ensures `country`, `company_country`, and `contact_country` payloads conform to strict backend schema.

### E. Single-File Multipart Document Uploads
- **Endpoint:** `POST /api/v1/documents/upload`
- **File format:** PDF, PNG, JPG, JPEG, DOCX, XLSX (max 5 MB/file, max 10 files attached per submission).
- **Fields:**
  - `file`: Binary file.
  - `purpose`: `project_attachment` | `partner_evidence` | `strategic_attachment`.
  - `category`: Strictly included only when `purpose === "partner_evidence"`, matching one of the 7 `EvidenceCategory` enums:
    1. `registration_proof`
    2. `operating_history`
    3. `employee_strength`
    4. `financial_statements`
    5. `service_portfolio`
    6. `infrastructure_summary`
    7. `client_references`
- **Header:** `Accept: application/json` and `X-Bot-Token: <token>`. `Content-Type` is intentionally left unset so the browser/runtime automatically appends the multipart boundary.
