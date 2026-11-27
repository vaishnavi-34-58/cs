# Coral Swift Frontend–Backend Integration Matrix

**Audit Date:** 2026-11-10  
**Target Workspace:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14 Public Website)  
**Live Backend Source of Truth:** `https://coralswift-backend.onrender.com` (OpenAPI 3.1.0, **162 unique paths**, **183 path+method operations**)  
**Sibling Repository Note:** `C:\Users\Dell\Downloads\coralswift-main\coralswift-main` hosts the separate Vite/React Partner Portal (and Admin Console on backup branches) and was left unmodified per Option A architecture.

---

## 1. Public Website Module-to-Endpoint Mapping

| Module | Frontend Operation | Backend Endpoint | Method | Auth Required | Integration Status | Remarks |
| --- | --- | --- | --- | --- | --- | --- |
| **API Client & Health** | Server/backend connectivity & metadata inspection | `/health`, `/health/live`, `/health/ready`, `/api/v1/meta` | `GET` | No | Fully Integrated | Verified live `200`; unified client in `lib/api.ts` using `NEXT_PUBLIC_API_BASE_URL` |
| **Homepage (`/`)** | Fetch illustrative project opportunity categories | `/api/v1/catalog/project-categories` | `GET` | No | Fully Integrated | Verified live `200` (`13` items with `group`, `illustrative: true`, `label_note`); server-fetched |
| **Homepage (`/`)** | Fetch proposed screening benchmarks & pathway keys | `/api/v1/catalog/partner-criteria` | `GET` | No | Fully Integrated | Verified live `200`; displays proposed benchmarks & disclaimer |
| **Homepage (`/`)** | Hero, 3 pillars, 6-stage delivery model, Why Partner copy | — | — | — | Endpoint Missing | No homepage/site-tree CMS endpoint exists (`BDR-B09`); corporate-profile copy preserved cleanly |
| **About (`/about`)** | Vision, Mission, Operating Approach, US/Hyderabad disclosures | `/api/v1/content/{slug}` | `GET` | No | Endpoint Missing / No Published Slugs | `/api/v1/content` returns `200 OK` (`data: []`) as of 2026-11-11, with no static-page CMS slugs published yet |
| **Solutions Hub (`/services`)** | Illustrative opportunity categories section | `/api/v1/catalog/project-categories` | `GET` | No | Fully Integrated | Verified live `200`; synced with official `ProjectCategory` catalog |
| **Solutions Hub & 13 Detail Pages (`/services/[slug]`)** | IT (6) & Non-IT (7) service descriptions, use cases, capabilities, enquiry inputs | — | — | — | Endpoint Missing | No Services portfolio endpoint in backend OpenAPI spec; uses validated corporate-profile copy in `lib/services-data.ts` |
| **Partnerships Hub (`/partnerships`)** | Proposed screening criteria, engagement pathways, initial checklist | `/api/v1/catalog/partner-criteria` | `GET` | No | Fully Integrated | Verified live `200`; renders live `status`, `disclaimer`, `criteria`, `pathways`, `submission_checklist` |
| **Partner Application (`/partnerships/apply`)** | Submission checklist sidebar | `/api/v1/catalog/partner-criteria` | `GET` | No | Fully Integrated | Verified live `200`; dynamically reflects `submission_checklist` |
| **Partner Application (`/partnerships/apply`)** | Upload registration proof & financial statements (`reg`, `fin`) | `/api/v1/documents/upload` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Multipart client aligned (`file`, `purpose: "partner_evidence"`, `category`); live `POST` blocked until backend provides `X-Bot-Token` issuer + CORS allow-listing (`403 BOT_CHECK_FAILED` live) |
| **Partner Application (`/partnerships/apply`)** | Submit multi-step Partner Application (`PartnerApplicationIn`) | `/api/v1/enquiries/partner` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Schema aligned (`ISO-2` country, `WorkforceRange`, `TurnoverRange`, `EngagementPathway`, `ServiceCategory[]`, structured `ClientReference[]`, `document_ids`); blocked on `X-Bot-Token` + CORS |
| **Project Opportunities (`/project-opportunities`)** | Load illustrative project categories & domain dropdown | `/api/v1/catalog/project-categories` | `GET` | No | Fully Integrated | Verified live `200`; populates 13 exact `ProjectCategory` options |
| **Project Opportunities (`/project-opportunities`)** | Upload optional supporting scope document | `/api/v1/documents/upload` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Aligned to `purpose: "project_attachment"`; blocked on `X-Bot-Token` + CORS |
| **Project Opportunities (`/project-opportunities`)** | Submit project enquiry (`ProjectEnquiryIn`) | `/api/v1/enquiries/project` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Schema aligned (`project_category`, `requirement_summary`, `scope`, `expected_timeline`, `estimated_volume`, `geography`, `security_constraints`, `document_ids`, ISO-2 country); blocked on `X-Bot-Token` + CORS |
| **Strategic Discussions (`/strategic-discussions`)** | Upload optional introductory brief | `/api/v1/documents/upload` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Aligned to `purpose: "strategic_attachment"`; blocked on `X-Bot-Token` + CORS |
| **Strategic Discussions (`/strategic-discussions`)** | Submit confidential strategic/M&A enquiry (`StrategicEnquiryIn`) | `/api/v1/enquiries/strategic` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Schema aligned (`discussion_type`, `business_overview`, `confidential_summary`, `authorized_representative`, `designation`, `phone`, ISO-2 country); blocked on `X-Bot-Token` + CORS |
| **Contact (`/contact`) & Footer** | Load verified corporate contact channels | `/api/v1/site/contact` | `GET` | No | Fully Integrated | Verified live `200` (`data: {}`); displays verified fields when populated or honest pending-verification notice when `{}` |
| **Contact (`/contact`)** | Submit general enquiry (`ContactEnquiryIn`) | `/api/v1/enquiries/contact` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Schema aligned (`enquiry_type: ContactTopic`, `full_name`, `business_email`, `phone`, ISO-2 `country`, `message`, `privacy_consent`); blocked on `X-Bot-Token` + CORS |
| **Contact (`/contact#status`)** | Check submitted enquiry / meeting status by reference + token | `/api/v1/enquiries/{reference_number}/status` | `GET` | `X-Lookup-Token` header | Fully Integrated | Wired via server route `/api/enquiries/[reference]/status` forwarding `X-Lookup-Token`; live probe verified (`404 NOT_FOUND` on unknown reference) |
| **Meeting Requests (`/meetings`)** | Request introductory meeting slots (`MeetingRequestIn`) | `/api/v1/meetings` | `POST` | No (`X-Bot-Token` required) | Partially Integrated / Blocked by Backend | Form & schema aligned (`purpose`, `preferred_slots` 1–3 `{start,end}`, `timezone`, ISO-2 country, `phone`); blocked on `X-Bot-Token` + CORS |
| **Insights (`/insights`)** | List published articles (`type=article`) | `/api/v1/content` | `GET` | No | Fully Integrated (Empty Live Data) | Verified `200 OK` on 2026-11-11 (`data: []`, previous `seo_title` error resolved on backend); UI renders editorial roadmap cleanly until articles are published |
| **Insights Detail / Resource Download** | Read article detail (`/insights/[slug]`) & download attachment | `/api/v1/content/{slug}`, `/api/v1/content/{slug}/download` | `GET` | No | Wired — Awaiting Published Articles | Dynamic route `/insights/[slug]` implemented (`getPublishedContentBySlug`, download link to `/api/v1/content/{slug}/download`) |
| **Technical SEO (`app/sitemap.ts`)** | Include published CMS content slugs in XML sitemap | `/api/v1/content/sitemap` | `GET` | No | Fully Integrated | Verified live `200` (`data: []`); dynamically merges published CMS slugs when available |
| **Legal / Privacy (`/privacy#privacy-request` & `/privacy/verify`)** | Submit Data Access / Correction / Deletion request (`PrivacyRequestIn`) & verify email token (`PrivacyVerifyIn`) | `/api/v1/privacy/requests`, `/api/v1/privacy/requests/verify` | `POST` | Request: `X-Bot-Token`; Verify: Email token | Partially Integrated / Blocked by Backend | Request form & dedicated receipt + `/privacy/verify` page (`PrivacyVerifyForm`) wired; live browser `POST` blocked until backend enables CORS origins and `X-Bot-Token` |
| **Newsletter Opt-In** | Newsletter subscribe / unsubscribe | `/api/v1/newsletter/subscribe`, `/api/v1/newsletter/unsubscribe` | `POST` | No (`X-Bot-Token` required) | Not Integrated / Blocked by Backend | Backend notes `"nothing is sent by this API"`; omitted from UI until email provider & `X-Bot-Token` are approved |

---

## 2. Backend Endpoints Outside Public Website Scope (Owned by Separate Portals)

Per Option A architecture, the remaining **161 operations** in the 183-operation OpenAPI specification belong strictly to the separate **Partner Portal** (`coralswift-main`), **Admin Console**, and **Authentication** SPA layers and are intentionally **not** embedded into the public Next.js website:

- **`auth` (18 operations):** `/api/v1/auth/{login, refresh, logout, me, permissions, change-password, invitations/accept, password-reset/*, mfa/*, sessions/*}`
- **`partner-*` & `document-requests` partner routes (25 operations):** `/api/v1/partner/{applications/*, organization/*, documents/*, document-requests/*, notifications/*, messages, enquiries, privacy-requests}`
- **`admin*` & `reviewer` routes (118 operations):** `/api/v1/admin/*` (`overview`, `workload`, `enquiries/*`, `organizations/*`, `users/*`, `accounts/*`, `audit/*`, `reports/*`, `settings/*`, `notification-templates/*`, `notifications/*`, `feed/*`, `follow-ups/*`, `content/*`, `content-claims/*`, `meetings/*`, `privacy-requests/*`, `profile-change-requests/*`, `documents/*`, `launch-readiness`, `security-policy`), `/api/v1/reviewer/*` (`applications/*`, `invitations`, `transitions`, `document-requests/*`)

---

## 3. Public Frontend Actions Without a Confirmed Backend Operation

1. **Homepage Hero, 3 Business Pillars, 6-Stage Delivery Model, Why Partner:** No structured homepage/landing-page CMS endpoint exists in backend OpenAPI (`GET /api/v1/content` supports only flat `article | faq | page | resource` items).
2. **IT (6) & Non-IT (7) Service Portfolio Detail Pages & Partnership Governance Services:** No `/api/v1/catalog/services` or structured service-detail CMS endpoint exists.
3. **Insights Editorial Roadmap (Unpublished Topics):** Only published content is returned by `/api/v1/content`; upcoming draft editorial topics remain static until CMS DB migration & editorial approvals complete.
4. **Pending Legal Texts (`/privacy`, `/terms`, `/cookies`, `/data-protection`, `/partner-guidelines`):** Placeholder interim legal disclosures awaiting legal review and CMS publishing.
5. **Anti-Bot Verification Token Acquisition (`X-Bot-Token`):** Backend enforces `X-Bot-Token` across all 10 public `POST` endpoints (`403 BOT_CHECK_FAILED`), but exposes no public endpoint or provider metadata specifying how a browser obtains the token.

