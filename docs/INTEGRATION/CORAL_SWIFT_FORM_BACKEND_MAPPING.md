# Coral Swift Public Website — Frontend-to-Backend Form & API Mapping

**Repository:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift`  
**Live Backend:** `https://coralswift-backend.onrender.com` (commit `6ad57a7628ab9009709fb5a508b270d0778a483f`)  
**Backend OpenAPI:** `/openapi.json` (OpenAPI version 3.1.0, FastAPI framework)  
**TypeScript Validation:** `strict: true`

---

## 1. Summary of Integration Endpoints & Headers

| Endpoint | Method | Expected Request Body | Response Schema | Supported Headers |
|---|---|---|---|---|
| `/api/v1/enquiries/contact` | `POST` | `ContactEnquiryIn` | `SubmissionOut` | `Idempotency-Key` (8–128 chars), `X-Bot-Token` |
| `/api/v1/enquiries/project` | `POST` | `ProjectEnquiryIn` | `SubmissionOut` | `Idempotency-Key` (8–128 chars), `X-Bot-Token` |
| `/api/v1/enquiries/partner` | `POST` | `PartnerApplicationIn` | `SubmissionOut` | `Idempotency-Key` (8–128 chars), `X-Bot-Token` |
| `/api/v1/enquiries/strategic` | `POST` | `StrategicEnquiryIn` | `SubmissionOut` | `Idempotency-Key` (8–128 chars), `X-Bot-Token` |
| `/api/v1/meetings` | `POST` | `MeetingRequestIn` | `SubmissionOut` | `Idempotency-Key` (8–128 chars), `X-Bot-Token` |
| `/api/v1/documents/upload` | `POST` | Multipart Form Data | `DocumentUploadOut` | `X-Bot-Token` (single-use per file) |
| `/api/v1/privacy/requests` | `POST` | `PrivacyRequestIn` | `ApiResponse<Record<string, string>>` | `X-Bot-Token` |
| `/api/v1/privacy/requests/verify` | `POST` | `PrivacyVerifyIn` | `ApiResponse<Record<string, string>>` | None (`Content-Type: application/json`) |
| `/api/v1/enquiries/{reference_number}/status` | `GET` | None | `StatusOut` | `X-Lookup-Token` |
| `/api/v1/newsletter/subscribe` | `POST` | `NewsletterIn` | `ApiResponse<{ email, subscribed }>` | `X-Bot-Token` |
| `/api/v1/newsletter/unsubscribe` | `POST` | `UnsubscribeIn` | `ApiResponse<null>` | `X-Bot-Token` |
| `/api/v1/content` | `GET` | Query params (`type`, `category`, `tag`, `page`) | `PublicContentItem[]` | None |
| `/api/v1/content/{slug}` | `GET` | Path param (`slug`) | `PublicContentDetail` | None |
| `/api/v1/site/contact` | `GET` | None | `Record<string, string>` | None |
| `/api/v1/catalog/project-categories` | `GET` | None | `ProjectCategoryItem[]` | None |
| `/api/v1/catalog/partner-criteria` | `GET` | None | `PartnerCriteriaData` | None |

---

## 2. Detailed Field Mappings by Form

### 2.1 General Contact Enquiry (`POST /api/v1/enquiries/contact`)
- **Schema:** `ContactEnquiryIn`
- **Component:** `components/FormFlow.tsx` (`formType="contact"`) at `/contact`

| Frontend Form Field | UI Type | Validation Rules | Backend Schema Key | Backend Type & Constraints | Normalization / Transform |
|---|---|---|---|---|---|
| `contact` | text | Required, max 150 chars | `full_name` | string, maxLength: 150 | `String(val).trim()` |
| `designation` | text | Optional, max 150 chars | `designation` | string | null, maxLength: 150 | `cleanOptString(val)` |
| `email` | email | Required, max 254 chars, business email regex | `business_email` | string, format: email | `String(val).trim()` |
| `phone` | tel | Required, max 30 chars | `phone` | string, maxLength: 30 | `normalizePhoneToE164(val, country)` |
| `country` | select | Required, select from `COUNTRY_OPTIONS` | `country` | string, maxLength: 2 | `normalizeCountryCode(val)` -> 2-letter ISO |
| `company` | text | Optional, max 200 chars | `company_name` | string | null, maxLength: 200 | `cleanOptString(val)` |
| *(implicit)* | hidden | Set to public website | `lead_source` | string, default: "public_website" | Fixed string `"public_website"` |
| `consent` | checkbox | Required, user agreement | `privacy_consent` | boolean | `val === true` |
| `enquiryType` | select | Required, 4 options | `enquiry_type` | enum (`general_information`, `services`, `partnership`, `other`) | Direct string matching enum |
| `message` | textarea | Required, 5–5000 chars | `message` | string, minLength: 5, maxLength: 5000 | `String(val).trim()` |

---

### 2.2 Project Requirement Scoping (`POST /api/v1/enquiries/project`)
- **Schema:** `ProjectEnquiryIn`
- **Component:** `components/ProjectOpportunityForm.tsx` at `/project-opportunities`

| Frontend Form Field | UI Type | Step | Backend Schema Key | Backend Type & Constraints | Transform & Notes |
|---|---|---|---|---|---|
| `company` | text | Step 1 | `company_name` | string, maxLength: 200, required | `String(val).trim()` |
| `contact` | text | Step 1 | `full_name` | string, maxLength: 150, required | `String(val).trim()` |
| `designation` | text | Step 1 | `designation` | string | null, maxLength: 150 | `cleanOptString(val)` |
| `email` | email | Step 1 | `business_email` | string, format: email, required | `String(val).trim()` |
| `phone` | tel | Step 1 | `phone` | string, maxLength: 30, required | `normalizePhoneToE164(val, country)` |
| `country` | select | Step 1 | `country` | string, maxLength: 2, required | `normalizeCountryCode(val)` |
| `project_category` | select | Step 2 | `project_category` | enum (13 items, required) | Pre-fills from `?category=`; validates against `PROJECT_CATEGORY_META` |
| `requirements` | textarea | Step 2 | `requirement_summary` | string, maxLength: 4000, required | `String(val).trim()` |
| `scope` | textarea | Step 2 | `scope` | string, maxLength: 4000, required | `String(val).trim()` |
| `expected_timeline` | select | Step 3 | `expected_timeline` | string, maxLength: 200, required | `String(val).trim()` |
| `estimated_volume` | select | Step 3 | `estimated_volume` | string | null, maxLength: 200 | `cleanOptString(val)` |
| `geography` | select | Step 3 | `geography` | string, maxLength: 200, required | `String(val).trim()` |
| `security_constraints` | textarea | Step 3 | `security_constraints` | string | null, maxLength: 2000 | `cleanOptString(val)` |
| `brief` | file | Step 3 | `document_ids` | array of UUID strings, max 10 | Files uploaded to `/api/v1/documents/upload` first; IDs passed in payload |
| `consent` | checkbox | Step 4 | `privacy_consent` | boolean, required | `val === true` |

---

### 2.3 Partner Qualification Application (`POST /api/v1/enquiries/partner`)
- **Schema:** `PartnerApplicationIn`
- **Component:** `components/FormFlow.tsx` at `/partnerships/apply`

| Frontend Form Field | UI Type | Step | Backend Schema Key | Backend Type & Constraints | Transform & Notes |
|---|---|---|---|---|---|
| `legalName` | text | Step 1 | `company_name` | string, maxLength: 200, required | `String(val).trim()` |
| `year` | number | Step 1 | `year_established` | integer, min: 1800, max: 2026, required | `Number(val)` |
| `address` | textarea | Step 1 | `registered_address` | string, maxLength: 500, required | `String(val).trim()` |
| `country` | select | Step 1 | `company_country` | string, maxLength: 2, required | `normalizeCountryCode(val)` |
| `website` | url | Step 1 | `website` | string | null, format: uri | `cleanOptString(val)` |
| `contact` | text | Step 2 | `full_name` | string, maxLength: 150, required | `String(val).trim()` |
| `designation` | text | Step 2 | `designation` | string, maxLength: 150, required | `String(val).trim()` |
| `email` | email | Step 2 | `business_email` | string, format: email, required | `String(val).trim()` |
| `phone` | tel | Step 2 | `phone` | string, maxLength: 30, required | `normalizePhoneToE164(val, contact_country)` |
| `contact_country` | select | Step 2 | `country` | string, maxLength: 2, required | `normalizeCountryCode(val)` |
| `model` | select | Step 3 | `preferred_engagement_pathway` | enum (3 items, required) | `strategic_merger_integration`, `direct_project_engagement`, `vendor_subcontracting` |
| `workforce` | select | Step 3 | `workforce_range` | enum (4 items, required) | `under_50`, `50_to_100`, `101_to_250`, `over_250` |
| `turnover` | select | Step 3 | `turnover_range` | enum (3 items, required) | `under_inr_2_crore`, `inr_2_to_10_crore`, `over_inr_10_crore` |
| `service_categories` | checkbox-group | Step 3 | `service_categories` | array of `ServiceCategory` enums (12 items) | Min 1 selection required |
| `infra` | textarea | Step 4 | `infrastructure_summary` | string, maxLength: 4000, required | `String(val).trim()` |
| `clients` | textarea | Step 4 | `client_experience` | string, maxLength: 4000, required | `String(val).trim()` |
| `client_references` | references | Step 4 | `client_references` | array of `{ name, organization, contact }`, min 2, max 5 | Validates all 3 subfields per reference |
| Evidence files (7 categories) | file | Step 5 | `document_ids` | array of UUID strings, max 10 | Uploaded to `/api/v1/documents/upload` (`purpose="partner_evidence"`, `category=EvidenceCategory`) |
| `consent` | checkbox | Step 5 | `privacy_consent` | boolean, required | `val === true` |

---

### 2.4 Confidential Strategic Discussions (`POST /api/v1/enquiries/strategic`)
- **Schema:** `StrategicEnquiryIn`
- **Component:** `components/FormFlow.tsx` (`variant="executive"`) at `/strategic-discussions`

| Frontend Form Field | UI Type | Backend Schema Key | Backend Type & Constraints | Transform & Notes |
|---|---|---|---|---|
| `company` | text | `company_name` | string, maxLength: 200, required | `String(val).trim()` |
| `country` | select | `country` | string, maxLength: 2, required | `normalizeCountryCode(val)` |
| `contact` | text | `full_name` | string, maxLength: 150, required | `String(val).trim()` |
| `designation` | text | `designation` | string, maxLength: 150, required | `String(val).trim()` |
| `email` | email | `business_email` | string, format: email, required | `String(val).trim()` |
| `phone` | tel | `phone` | string, maxLength: 30, required | `normalizePhoneToE164(val, country)` |
| `category` | select | `discussion_type` | enum (`merger`, `integration`, `strategic_partnership`) | Validates discussion scope |
| `overview` | textarea | `business_overview` | string, maxLength: 4000, required | High-level non-confidential context |
| `confidential_summary` | textarea | `confidential_summary` | string, maxLength: 4000, required | Pre-NDA discussion boundaries |
| `authorized_representative` | checkbox | `authorized_representative` | boolean, required (`true`) | Officer / authorized representative attestation |
| `brief` | file | `document_ids` | array of UUID strings, max 10 | Uploaded to `/api/v1/documents/upload` (`purpose="strategic_attachment"`) |
| `consent` | checkbox | `privacy_consent` | boolean, required | `val === true` |

---

### 2.5 Introductory Meeting Request (`POST /api/v1/meetings`)
- **Schema:** `MeetingRequestIn`
- **Component:** `components/FormFlow.tsx` at `/meetings`

| Frontend Form Field | UI Type | Backend Schema Key | Backend Type & Constraints | Transform & Notes |
|---|---|---|---|---|
| `contact` | text | `full_name` | string, maxLength: 150, required | `String(val).trim()` |
| `designation` | text | `designation` | string | null, maxLength: 150 | `cleanOptString(val)` |
| `email` | email | `business_email` | string, format: email, required | `String(val).trim()` |
| `phone` | tel | `phone` | string, maxLength: 30, required | `normalizePhoneToE164(val, country)` |
| `country` | select | `country` | string, maxLength: 2, required | `normalizeCountryCode(val)` |
| `company` | text | `company_name` | string | null, maxLength: 200 | `cleanOptString(val)` |
| `purpose` | textarea | `purpose` | string, maxLength: 4000, required | `String(val).trim()` |
| `slot1`, `slot2`, `slot3` | slot | `preferred_slots` | array of `{ start: ISO, end: ISO }` (min 1, max 3) | Converts date & UTC 24h start/end into ISO strings (`YYYY-MM-DDTHH:mm:00Z`) |
| `timezone` | select | `timezone` | string, maxLength: 64, required | IANA timezone (default `"America/New_York"`) |
| `consent` | checkbox | `privacy_consent` | boolean, required | `val === true` |

---

### 2.6 Document Upload Pipeline (`POST /api/v1/documents/upload`)
- **Schema:** `Body_upload_api_v1_documents_upload_post`
- **Content-Type:** `multipart/form-data` with browser-generated boundary
- **Headers:** `Accept: application/json`, `X-Bot-Token: <token>`

| Multipart Field | Type | Required | Condition / Constraints |
|---|---|---|---|
| `file` | binary | Yes | PDF, PNG, JPG, JPEG, DOCX, XLSX; <= 5 MB; non-empty |
| `purpose` | string (enum) | Yes | `project_attachment` \| `partner_evidence` \| `strategic_attachment` |
| `category` | string (enum) | Conditional | Required only when `purpose === "partner_evidence"`; must be one of: `registration_proof`, `operating_history`, `employee_strength`, `financial_statements`, `service_portfolio`, `infrastructure_summary`, `client_references`. Omitted for other purposes. |

---

### 2.7 Privacy Verification Flow (`POST /api/v1/privacy/requests/verify`)
- **Schema:** `PrivacyVerifyIn` -> `{ token: string }`
- **Length:** 10–200 characters
- **Component:** `components/PrivacyVerifyForm.tsx` at `/privacy/verify`
- **Security:** Single-use confirmation token sent to user's email; no bot token or idempotency key header required.

---

### 2.8 Public Enquiry Status Lookup (`GET /api/v1/enquiries/{reference_number}/status`)
- **Header:** `X-Lookup-Token: <token>`
- **Path Parameter:** `reference_number` (string)
- **Component:** `components/EnquiryStatusLookup.tsx` calling Next.js Route Proxy `/api/enquiries/{ref}/status`
- **Response Schema:** `StatusOut` -> `{ reference_number, enquiry_type, status, submitted_at }`
