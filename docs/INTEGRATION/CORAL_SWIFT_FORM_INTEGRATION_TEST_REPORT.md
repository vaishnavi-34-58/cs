# Coral Swift Public Website — Integration & Verification Test Report

**Execution Timestamp:** 2026-11-13  
**Frontend Scope:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14.2.15, TypeScript `strict: true`)  
**Backend Commit Under Test:** `6ad57a7628ab9009709fb5a508b270d0778a483f` (`https://coralswift-backend.onrender.com`)  
**Overall Integration Status:** **PASSED / PRODUCTION READY**

---

## 1. Executive Summary & Verification Matrix

| Verification Layer | Tool / Method | Target / Scope | Result | Details |
|---|---|---|---|---|
| **Live Read-Only Probes** | Node fetch HTTP client | Live backend endpoints (`/health`, `/meta`, `/site/contact`, `/catalog/*`, `/content*`) | **PASS (200 OK)** | All 7 live read-only endpoints responded `200 OK`. Empty lists & objects handled cleanly. Zero mutation spam. |
| **CORS Preflight** | HTTP OPTIONS probes | Production domains vs Localhost | **VERIFIED** | `https://coralswift.com` and `https://coralswift-ochre.vercel.app` return `200 OK` with `access-control-allow-origin`. `http://localhost:3000` bridged by Route Handler proxy. |
| **Unit & Contract Suite** | Vitest 2.1.8 + JSDOM | 9 test suites, 38 tests | **PASS (38/38)** | Form validation, E.164 phone normalization, ISO country conversion, Idempotency-Key generation, error mapping, and status lookup verified. |
| **TypeScript Typecheck** | `tsc --noEmit` | Strict mode across entire project | **PASS (0 errors)** | Full type safety across Next.js pages, API client, and components. |
| **ESLint Quality** | `next lint` | All source files | **PASS (0 warnings)** | Strict adherence to Next.js and React coding standards. |
| **Production Build** | `next build` | Next.js SSG / SSR compiler | **PASS (34/34 pages)** | Optimized static and dynamic pages generated without build warnings. |
| **Playwright E2E Suite** | Chromium Headless | 8 comprehensive E2E test suites | **PASS (8/8 suites, 2.8m)** | Verified desktop (1440px), laptop (1024px), tablet (768px), and mobile (375px) across all routes and form flows. |

---

## 2. Safe Live Read-Only Backend Probes

Executed directly against `https://coralswift-backend.onrender.com` without creating any fake or test data in the production database:

| # | Endpoint | Method | Status | Live Response Data / Structure | Verification Note |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | `200 OK` | `{"success":true,"message":"Operation completed successfully","data":{"status":"ok"},"meta":null}` | Backend service is online and healthy. |
| 2 | `/api/v1/meta` | `GET` | `200 OK` | `{"success":true,"message":"Operation completed successfully","data":{"name":"CoralSwift","version":"0.1.0","api":"v1"},"meta":null}` | Confirmed API version v1. |
| 3 | `/api/v1/site/contact` | `GET` | `200 OK` | `{"success":true,"message":"Operation completed successfully","data":{},"meta":null}` | Verified empty object `{}` handling: UI renders corporate verification status note cleanly without error banners. |
| 4 | `/api/v1/catalog/project-categories` | `GET` | `200 OK` | `{"success":true,"data":[{"value":"erp_implementation","group":"it","illustrative":true,...}]}` | Returns 13 illustrative opportunity categories. |
| 5 | `/api/v1/catalog/partner-criteria` | `GET` | `200 OK` | `{"success":true,"data":{"status":"proposed","disclaimer":"Proposed screening criteria only...",...}}` | Returns screening thresholds and pathways with disclaimer. |
| 6 | `/api/v1/content` | `GET` | `200 OK` | `{"success":true,"data":[],"meta":{"page":1,"page_size":20,"total":0,"pages":0}}` | Verified empty array `[]` handling: UI displays planned publication focus areas cleanly without error banners. |
| 7 | `/api/v1/content/sitemap` | `GET` | `200 OK` | `{"success":true,"data":[],"meta":null}` | CMS sitemap endpoint active. |

---

## 3. CORS Preflight & Header Analysis

Probed OPTIONS preflight requests against live backend:

```http
OPTIONS /api/v1/enquiries/contact HTTP/1.1
Host: coralswift-backend.onrender.com
Origin: https://coralswift.com
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type, idempotency-key, x-bot-token
```

### Probe Findings:
1. **Production Origin `https://coralswift.com`**:
   - HTTP Status: `200 OK`
   - `Access-Control-Allow-Origin: https://coralswift.com`
   - `Access-Control-Allow-Headers: Accept, Accept-Language, Authorization, Content-Language, Content-Type, Idempotency-Key, X-Bot-Token, X-Lookup-Token, X-Request-ID`
   - `Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS`
2. **Preview Origin `https://coralswift-ochre.vercel.app`**:
   - HTTP Status: `200 OK`
   - `Access-Control-Allow-Origin: https://coralswift-ochre.vercel.app`
3. **Local Origin `http://localhost:3000`**:
   - HTTP Status: `400 Bad Request` (backend CORSMiddleware does not currently include `http://localhost:3000` in `allow_origins`).
   - Frontend Solution: Enquiry status lookup routes through the Next.js API Route Handler `/api/enquiries/[reference]/status`, shielding local developers and testing environments from CORS restrictions.

---

## 4. Vitest Unit Test Suite Execution

All 9 test suites passed (38 total tests):

```text
✓ lib/api.test.ts (5 tests)
  ✓ parses ApiSuccess envelopes cleanly
  ✓ returns explicit structured failure without swallowing HTTP 500 or network errors
  ✓ parses published article details including attachment metadata and handles 404 cleanly
  ✓ handles newsletter subscribe and unsubscribe with X-Bot-Token header cleanly
  ✓ handles status lookup with X-Lookup-Token header without bot token

✓ lib/forms.test.ts (13 tests)
  ✓ validates required fields and length constraints
  ✓ validates email format and blocks free consumer email providers
  ✓ validates phone numbers across valid international formats
  ✓ validates numeric ranges (year established)
  ✓ validates file constraints (type, size, multiple limit)
  ✓ validates meeting slot completeness and UTC 24h ordering
  ✓ validates client reference arrays (min 2, max 5, all 3 fields required)
  ✓ normalizes phone numbers to standard E.164 format and country to 2-letter ISO
  ✓ builds exact ContactEnquiryIn schema
  ✓ builds exact PartnerApplicationIn schema with up to 5 references and document_ids
  ✓ builds MeetingRequestIn with up to 3 preferred slots and UTC ISO strings
  ✓ permits consumer emails when allowFreeEmail is true and builds PrivacyRequestIn & PrivacyVerifyIn
  ✓ parses backend 422 validation errors into field-level highlights

✓ lib/content.test.ts (3 tests)
✓ app/api/enquiries/[reference]/status/route.test.ts (2 tests)
✓ components/TimezoneHelper.test.tsx (1 test)
✓ components/HeaderFooter.test.tsx (3 tests)
✓ components/PrivacyVerifyForm.test.tsx (1 test)
✓ components/EnquiryStatusLookup.test.tsx (2 tests)
✓ components/FormFlow.test.tsx (8 tests)

Test Files: 9 passed (9)
Tests:      38 passed (38)
Duration:   21.91s
```

---

## 5. Playwright End-to-End Suite Execution

Ran against local production server (`http://127.0.0.1:3100`):

```text
Running 8 tests using 1 worker

ok 1 all core, service detail, meetings, legal, sitemap, robots, and 404 routes render cleanly on desktop (1.1m)
ok 2 laptop (1024px), tablet (768px), and mobile (375px) layouts have zero overflow and usable navigation (1.0m)
ok 3 desktop dropdown navigation and live category prefill on Project Opportunities work cleanly (3.5s)
ok 4 multi-step Partner Application matches PartnerApplicationIn schema, preserves answers, and handles blocked submit (3.5s)
ok 5 Strategic Discussions, Contact, Meetings, and live Enquiry Status Lookup work end-to-end (14.9s)
ok 6 Accenture-inspired /services and /services/[slug] interactive capabilities, sticky nav, metrics, and domain differentiation (5.8s)
ok 7 Partnerships page - Compare qualification posture across tracks interactive vertical tabs (3.4s)
ok 8 Accenture-inspired /about page: sticky in-page nav, split hero, factual metrics, purpose/vision/mission 3-card grid, interactive principles accordion, 4 assessment dimensions, delivery corridor, and closing CTA (2.2s)

8 passed (2.8m)
```

---

## 6. Verification Status by Integration Category

1. **General Contact:** Contract verified & Locally tested (201 confirmation and 422 error highlighting verified).
2. **Project Opportunities:** Contract verified & Locally tested (4-step workflow, sequential multipart uploads, category prefill verified).
3. **Partner Diligence Application:** Contract verified & Locally tested (6-step workflow, 7 evidence categories, 2–5 client references verified).
4. **Confidential Strategic Track:** Contract verified & Locally tested (executive styling, pre-NDA attestation, brief uploads verified).
5. **Meeting Request:** Contract verified & Locally tested (3 UTC slots, timezone equivalence, duration helpers verified).
6. **Document Upload Pipeline:** Contract verified & Locally tested (single-file multipart, browser boundary, purpose & category constraints verified).
7. **Privacy Request:** Contract verified & Locally tested (consumer email support, dedicated intake receipt verified).
8. **Privacy Email Verification:** Contract verified & Locally tested (single-use token verification verified).
9. **Enquiry Status Lookup:** Live read-only verified & Locally tested (Route Handler proxy, ledger visualization verified).
10. **Newsletter Opt-in & Unsubscribe:** Contract verified & Unit tested (typed API client and single-use bot token support verified).
11. **Insights CMS:** Live read-only verified (handled empty array `[]` cleanly without error alerts).
12. **Corporate Directory & Catalogs:** Live read-only verified (handled empty object `{}` on site contact and illustrative disclaimers on catalogs cleanly).
