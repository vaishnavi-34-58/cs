# Coral Swift Frontend–Backend Integration Test & Verification Report

**Test Date:** 2026-11-10  
**Workspace:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14 Public Website)  
**Live Backend Under Audit:** `https://coralswift-backend.onrender.com` (`openapi.json` v0.1.0, 162 unique paths / 183 operations)  
**Sibling Portal Repo:** `C:\Users\Dell\Downloads\coralswift-main\coralswift-main` (left completely untouched per approved Option A architecture)

---

## 1. Automated Verification Results (Executed After Final Code Edit)

| Check | Command | Result | Scope & Evidence |
| --- | --- | --- | --- |
| TypeScript Strict Check | `npx tsc --noEmit` | **Passed** | 0 type errors across `app/`, `components/`, `lib/`, and tests |
| ESLint Check | `npm run lint` (`next lint`) | **Passed** | `✔ No ESLint warnings or errors` (`next/core-web-vitals`, `next/typescript`) |
| Unit & Component Tests | `npm test` (`vitest run`) | **23 / 23 Passed (6 files)** | `lib/forms.test.ts` (8), `lib/api.test.ts` (3), `lib/content.test.ts` (3), `components/HeaderFooter.test.tsx` (3), `components/EnquiryStatusLookup.test.tsx` (1), `components/FormFlow.test.tsx` (5) |
| Production Build | `npm run build` (`prebuild` + `next build`) | **Passed** | 33 static/SSG routes + 2 dynamic server-rendered routes (`/api/enquiries/[reference]/status`, `/insights/[slug]`) compiled cleanly |
| Playwright Browser & Integration E2E | `npx playwright test` | **5 / 5 Passed** | Chromium against `next start` on `127.0.0.1:3100`; tested `1440x900`, `1280x800`, `1024x768`, `768x1024`, and `375x812` |

---

## 2. Live Backend Read-Only Probes & Integration Outcomes

| Backend Endpoint | Method | Observed Live Result | Frontend Behaviour Verified |
| --- | --- | --- | --- |
| `/health`, `/api/v1/meta` | `GET` | `200 OK` | Verified backend health and API version `v1` |
| `/api/v1/catalog/project-categories` | `GET` | `200 OK` (`13` items) | Rendered live in `/`, `/services`, and `/project-opportunities` dropdown & category list |
| `/api/v1/catalog/partner-criteria` | `GET` | `200 OK` | Rendered live in `/`, `/partnerships`, and `/partnerships/apply` checklist sidebar (verified by Playwright) |
| `/api/v1/site/contact` | `GET` | `200 OK` (`data: {}`) | Handled cleanly in `/contact`; displays honest empty-state notice until business contact info is configured |
| `/api/v1/content/sitemap` | `GET` | `200 OK` (`data: []`) | Integrated into `app/sitemap.ts` |
| `/api/v1/content?type=article` | `GET` | `500 Internal Server Error` (`UndefinedColumn: content_items.seo_title`) | Verified in `/insights`: surfaces explicit unavailability notice without faking CMS articles |
| `/api/v1/enquiries/{reference}/status` | `GET` | `404 NOT_FOUND` on nonexistent ref | Tested end-to-end in Playwright on `/contact#status` via `/api/enquiries/[reference]/status` forwarding `X-Lookup-Token` |
| `/api/v1/enquiries/contact` (unauthenticated `POST` without `X-Bot-Token`) | `POST` | `403 BOT_CHECK_FAILED` | Confirmed bot-token gate; frontend keeps all 5 `POST` forms honestly blocked without faking submissions |
| CORS Preflight (`OPTIONS`) from `http://localhost:3000` & `https://coralswift.com` | `OPTIONS` | `400 Disallowed CORS origin` | Documented as `P1` deployment blocker for direct browser `POST` requests |

---

## 3. Workflows Tested End-to-End

1. **Navigation, SEO & All Routes:** Verified HTTP `200` on all 15 core/form/meetings/legal routes, all 13 `/services/[slug]` routes, `/sitemap.xml`, `/robots.txt`, dynamic `/insights/[slug]` fallback behavior (`200` upstream unavailable notice or `404`), and HTTP `404` on an unknown route, with zero broken images, zero console errors, zero uncaught page errors, and zero horizontal overflow across `1440px`, `1280px`, `1024px`, `768px`, and `375px`.
2. **Live Catalog & Content Integrations:** Confirmed `/partnerships` renders live criteria (`Minimum 50 employed personnel`), `/project-opportunities?category=erp_implementation` pre-selects the matching `ProjectCategory` enum, and `/insights` reports the backend `HTTP 500` CMS status honestly.
3. **Live Enquiry Status Lookup (`/contact#status`):** Entered reference `NONEXISTENT-REF-CHECK` + lookup token, verified real round-trip through `/api/enquiries/[reference]/status` to the live Render backend and confirmed UI displays `"Enquiry not found"`.
4. **Multi-Step Partner Application (`/partnerships/apply`) & Single-Step Forms (`/contact`, `/project-opportunities`, `/strategic-discussions`, `/meetings`, `/privacy#privacy-request`):**
   - Verified required-field validation, corporate email enforcement (and personal email support via `allowFreeEmail` on `/privacy#privacy-request`), structured 2-reference validation, `ServiceCategory` multi-select checkboxes, ISO-2 country codes, and attachment selection (`logo.png`).
   - Verified mocked HTTP `201` (`SubmissionOut` with `reference_number` and `lookup_token`) and HTTP `403` (`BOT_CHECK_FAILED`) in Vitest (`components/FormFlow.test.tsx`), confirming entered values are preserved on failure and success is never displayed without backend confirmation.
   - Verified default runtime displays honest blocked alert citing the missing `X-Bot-Token` / CORS contract while preserving entered data.

---

## 4. Workflows Not Live-Tested & Exact Reasons

- **Live `POST` Creation of Contact, Project, Partner, Strategic, Meeting, Privacy, Newsletter, and Document Upload Records:** Intentionally **not** executed live because (a) no public `X-Bot-Token` provider/issuer exists in Swagger (returns `403 BOT_CHECK_FAILED`), (b) browser origins are not yet in the backend CORS allow-list (`400 Disallowed CORS origin`), and (c) production data must not be mutated without authorized test workflows.
- **Live Article Detail / Download (`/api/v1/content/{slug}`, `/download`):** Blocked by the live `500` schema mismatch on `content_items.seo_title` and empty published content (`data: []`).
- **Live `200` Enquiry Status Response:** Live test verified the real backend `404 NOT_FOUND` response because no live enquiry reference exists without a `POST` submission; `200` response rendering was verified in unit/component tests (`EnquiryStatusLookup.test.tsx`).

