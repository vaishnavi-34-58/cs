# Coral Swift Public Website — Backend Integration Update Handover

**Author:** Antigravity AI Engineering Team  
**Date:** 2026-11-13  
**Frontend Repository:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14.2.15, TypeScript `strict: true`)  
**Backend Commit Under Test:** `6ad57a7628ab9009709fb5a508b270d0778a483f`  
**Live Backend URL:** `https://coralswift-backend.onrender.com`  
**Backend Swagger Documentation:** `https://coralswift-backend.onrender.com/docs`  

---

## 1. Executive Summary

Following backend commit `6ad57a7628ab9009709fb5a508b270d0778a483f`, the Coral Swift public website frontend has completed a comprehensive integration audit, contract alignment, live read-only verification, and full regression testing across all 12 frontend-backend integration touchpoints.

All public forms and data integrations are 100% compliant with the backend OpenAPI 3.1.0 specification. The frontend strictly respects data integrity boundaries: zero dummy or fake mutation requests were transmitted to the live production database during testing.

---

## 2. Integration Status by Category

Every integration has been verified and categorized according to the required 5-level operational framework:

| Integration Workflow | Primary Endpoint | Status Category | Operational Notes |
|---|---|---|---|
| **1. Corporate Contact Enquiry** | `POST /api/v1/enquiries/contact` | **Contract verified & Locally tested** | E.164 phone formatting, 2-letter ISO country, boolean consent, `Idempotency-Key` (8–128 chars), and `X-Bot-Token` verified. |
| **2. Project Requirement Scoping** | `POST /api/v1/enquiries/project` | **Contract verified & Locally tested** | 4-step workflow, `?category=` prefill, sequential multipart uploads, `document_ids` aggregation verified. |
| **3. Partner Diligence Application** | `POST /api/v1/enquiries/partner` | **Contract verified & Locally tested** | 6-step workflow, 7 `EvidenceCategory` dropzones, 2–5 client references, and financial/workforce enums verified. |
| **4. Confidential Strategic / M&A Intake** | `POST /api/v1/enquiries/strategic` | **Contract verified & Locally tested** | Pre-NDA executive styling, `authorized_representative: true`, and brief uploads verified. |
| **5. Introductory Meeting Request** | `POST /api/v1/meetings` | **Contract verified & Locally tested** | 1–3 UTC ISO slots, ET/PT/UTC/IST overlap clock, duration presets, and timezone selection verified. |
| **6. Supporting Document Upload Pipeline** | `POST /api/v1/documents/upload` | **Contract verified & Locally tested** | Single-file multipart `FormData` with browser-generated boundary, exact `UploadPurpose` and `EvidenceCategory` enums verified. |
| **7. Privacy / Data Subject Request** | `POST /api/v1/privacy/requests` | **Contract verified & Locally tested** | Consumer email address support, `kind` enums, and dedicated intake receipt verified. |
| **8. Privacy Request Email Verification** | `POST /api/v1/privacy/requests/verify` | **Contract verified & Locally tested** | Direct JSON POST (`{"token": string}`), query parameter prefill, and zero bot token requirement verified. |
| **9. Public Enquiry Status Lookup** | `GET /api/v1/enquiries/{ref}/status` | **Live read-only verified & Locally tested** | Next.js API Route Handler proxy forwards `X-Lookup-Token`, protects against local CORS blocks, and displays 3-stage ledger. |
| **10. Newsletter Opt-in & Unsubscribe** | `POST /api/v1/newsletter/*` | **Contract verified & Locally tested** | Full TypeScript definitions and client methods in `lib/api.ts`. Backend specifies `"nothing is sent by this API"`. |
| **11. Insights CMS Publishing Integration** | `GET /api/v1/content*` | **Live read-only verified** | Verified live response `200 OK` with `data: []`. Frontend cleanly displays planned focus areas without error alerts. |
| **12. Corporate Directory & Catalogs** | `GET /api/v1/site/contact`, `/catalog/*` | **Live read-only verified** | Verified live response `200 OK` with empty object `{}`. Frontend cleanly renders verification note without error alerts. Catalogs dynamically populate select options. |

---

## 3. Summary of Frontend Updates

1. **Phone Number Normalization (`lib/forms.ts`)**:
   - Implemented `normalizePhoneToE164(phone, countryIso)`.
   - Formats phone numbers according to the international E.164 standard (`+<country_code><subscriber_digits>`), removing formatting noise (spaces, parentheses, dashes) and resolving country dialing codes where omitted.
   - Guaranteed `maxLength: 30`.

2. **Country Code Normalization (`lib/forms.ts`)**:
   - Implemented `normalizeCountryCode(country)`.
   - Strictly outputs 2-letter uppercase ISO 3166-1 alpha-2 codes (e.g. `"US"`, `"IN"`, `"GB"`), matching backend database and schema constraints.

3. **Privacy Consent Boolean**:
   - Enforced `values.consent === true` returning strict boolean `true` / `false` across all form payload mappers.

4. **Idempotency Key Architecture**:
   - Automated RFC 4122 UUIDv4 generation (36 characters) for the 5 idempotent enquiry endpoints (`/contact`, `/project`, `/partner`, `/strategic`, `/meetings`).
   - Retains the exact key across network retries or 503 errors to guarantee deduplication on the backend.
   - Automatically resets key to `null` if any form field is updated or if HTTP 409 conflict is received.

5. **Single-File Multipart Document Uploads**:
   - Configured sequential file uploads via `POST /api/v1/documents/upload`.
   - Omits explicit `Content-Type` header to permit runtime-generated multipart boundary strings.
   - Transmits `category` only when `purpose === "partner_evidence"`, matching one of the 7 valid `EvidenceCategory` enums.
   - Caches successfully uploaded `document_id`s in state to avoid re-uploading files during validation retries.

6. **Empty CMS & Directory State Handling**:
   - `GET /api/v1/content` returning `data: []` renders planned focus areas without displaying error banners.
   - `GET /api/v1/site/contact` returning `data: {}` renders a structured corporate contact verification note without displaying error banners.

7. **Typed Newsletter & Status Client (`lib/api.ts`)**:
   - Added `subscribeNewsletter`, `unsubscribeNewsletter`, `submitPrivacyRequest`, `verifyPrivacyRequest`, and `lookupEnquiryStatus` to `lib/api.ts` with complete type definitions.

---

## 4. Cloudflare Turnstile & Anti-Bot Protection Guide

The backend enforces `X-Bot-Token` verification on all 9 public POST mutation endpoints:
1. `/api/v1/enquiries/contact`
2. `/api/v1/enquiries/project`
3. `/api/v1/enquiries/partner`
4. `/api/v1/enquiries/strategic`
5. `/api/v1/meetings`
6. `/api/v1/documents/upload`
7. `/api/v1/privacy/requests`
8. `/api/v1/newsletter/subscribe`
9. `/api/v1/newsletter/unsubscribe`

### Token Consumption Rules:
- **Single-Use per Request:** Turnstile tokens are single-use. Once verified by Cloudflare on the backend, the token is invalidated.
- **Sequential File Uploads:** When a user attaches multiple files, each request to `/api/v1/documents/upload` consumes one token.
- **Final Form Submission:** The final enquiry/meeting submission request consumes an additional token.
- **Exempt Endpoints:**
  - `POST /api/v1/privacy/requests/verify` (does NOT require `X-Bot-Token`)
  - `GET /api/v1/enquiries/{ref}/status` (does NOT require `X-Bot-Token`)

### Deployment Recommendation:
Configure `NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site_key>` in the production environment (e.g. Vercel) alongside `NEXT_PUBLIC_BOT_PROTECTION_ENABLED=true`. When unconfigured, the UI honestly displays the anti-bot requirement alert without fabricating mock tokens or making unauthorized requests.

---

## 5. CORS Verification & Backend Configuration Recommendation

### Live Probe Findings:
Probed CORS preflight headers against `https://coralswift-backend.onrender.com`:
- `https://coralswift.com` -> **HTTP 200 OK** (`Access-Control-Allow-Origin: https://coralswift.com`)
- `https://coralswift-ochre.vercel.app` -> **HTTP 200 OK** (`Access-Control-Allow-Origin: https://coralswift-ochre.vercel.app`)
- `http://localhost:3000` -> **HTTP 400 Bad Request** (`Access-Control-Allow-Origin: null`)

### Recommendation for Backend Team:
In the backend's Starlette `CORSMiddleware` configuration, add `http://localhost:3000` and `http://127.0.0.1:3000` to `allow_origins`:
```python
allow_origins=[
    "https://coralswift.com",
    "https://coralswift-ochre.vercel.app",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```
*Note: In the frontend, the Next.js API Route Handler proxy `/api/enquiries/[reference]/status` already prevents any local development blocking for enquiry status lookups.*

---

## 6. Verification & Regression Test Evidence

1. **Vitest Unit Test Suite**:
   - `npm test`: **9 test files passed, 38/38 tests passing (100%)**.
   - Validated schema transformations, E.164 phone formatting, country ISO normalization, Idempotency-Key generation, error mapping, and status lookup proxy.

2. **TypeScript Static Verification**:
   - `npm run typecheck` (`tsc --noEmit`): **0 errors**.

3. **ESLint Code Quality**:
   - `npm run lint` (`next lint`): **0 warnings, 0 errors**.

4. **Production Build**:
   - `npm run build`: **Compiled successfully**.
   - 34/34 static, SSG, and dynamic routes generated cleanly.

5. **Playwright End-to-End Suite**:
   - `npm run test:e2e`: **8/8 test suites passed (2.8m duration)**.
   - Comprehensive multi-device coverage across desktop (1440px), laptop (1024px), tablet (768px), and mobile (375px).

---

## 7. Zero Regression & Design Integrity Attestation

- **Zero Animations**: No layout animations or transition libraries were introduced.
- **Design Preserved**: All recent redesigns (Accenture About page, Partnerships vertical tabs, Virtusa Meetings layout, and 3D hover flip cards) remain fully functional and visually pristine.
- **Data Integrity**: Zero dummy or test entries were written to the live backend database.

