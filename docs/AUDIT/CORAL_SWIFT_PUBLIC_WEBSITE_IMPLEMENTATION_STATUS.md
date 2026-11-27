# Coral Swift Public Website — Implementation & Audit Status

**Date:** 2026-11-10  
**Project Root:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift`  
**Stack:** Next.js 14.2.15 (App Router), React 18.3.1, TypeScript (`strict: true`), Tailwind CSS 3.4.14, Lucide React

---

## 1. Repository & Packaging Integration Status

- **Standalone workspace status:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` is a standalone Next.js project and is **not** under git version control (no `.git` directory).
- **Relationship to sibling portal repository:** The separate Vite/React 19 SPA repository at `C:\Users\Dell\Downloads\coralswift-main\coralswift-main` hosts the **Admin Console (`/admin/*`)** and **Partner Portal (`/partner/*`)** and was left untouched. This Next.js public website remains packaged cleanly in `coral-swift-web\coral-swift`.

---

## 2. Logo Asset Verification & Font Reliability

### Logo Asset Audit

- **Initial asset found in `coral-swift-web`:** `public/logo.png` (`1075x769`, RGB `colorType=2`, `304,365` bytes) was a white-background raster crop from the PRD PDF containing a black horizontal artifact along the top edge.
- **Sibling repository check (`coralswift-main`):** Located `coralswift-main/public/logo.png` (and `src/assets/coralswift-logo.png`, `749x556`, RGBA `colorType=6` transparent PNG, `378,607` bytes) without the white background box or black crop artifact. No `.svg` vector master exists in either repository.
- **Action taken:** Replaced `public/logo.png` with the unmodified transparent PNG (`749x556`) from `coralswift-main/public/logo.png` without redrawing or recoloring it. In the dark Midnight Navy footer (`components/Footer.tsx`), the logo sits cleanly inside a crisp white badge so the dark navy `CoralSwift TECHNOLOGIES` wordmark preserves legibility.
- **Remaining dependency:** The asset remains an interim raster PNG placeholder until the business supplies the approved production SVG vector brand master and compact favicon assets (PRD §4 / §25).

### Build-Safe Font Setup

- Replaced `next/font/google` (which depended on downloading fonts from `fonts.googleapis.com` during production builds) with `next/font/local` in `app/layout.tsx`, loading locally stored variable `.woff2` files (`app/fonts/manrope-latin-wght-normal.woff2`, `manrope-latin-ext-wght-normal.woff2`, `inter-latin-wght-normal.woff2`, `inter-latin-ext-wght-normal.woff2`) sourced from `@fontsource-variable/manrope` and `@fontsource-variable/inter`.
- Production builds now execute deterministically with zero external font network calls.

---

## 3. Completed Pages and Routes (33 Static/SSG + 2 Dynamic Build Outputs)

| Route | Purpose | Rendering | Status |
| --- | --- | --- | --- |
| `/` | Homepage (Editorial Split Hero, Borderless 3 Pillars, Portfolio Splits, Dark 6-Stage Delivery Model, Opportunity Ledger, 3 Pathways, Executive Closing Band) | Static (`○`) | Complete |
| `/about` | Corporate Profile, Vision, Mission, Operating Approach, US/Hyderabad Transparency | Static (`○`) | Complete |
| `/services` | Solutions Hub covering 6 IT Services, 7 Non-IT Operations, 4 Partnership Services, Sample Opportunities | Static (`○`) | Complete |
| `/services/erp-solutions` | IT Service Detail | SSG (`●`) | Complete |
| `/services/web-applications-and-business-portals` | IT Service Detail | SSG (`●`) | Complete |
| `/services/custom-software-development` | IT Service Detail | SSG (`●`) | Complete |
| `/services/cloud-and-infrastructure` | IT Service Detail | SSG (`●`) | Complete |
| `/services/software-testing-and-maintenance` | IT Service Detail | SSG (`●`) | Complete |
| `/services/digital-transformation` | IT Service Detail | SSG (`●`) | Complete |
| `/services/medical-coding-and-billing` | Non-IT Service Detail (with non-certification notice) | SSG (`●`) | Complete |
| `/services/healthcare-support` | Non-IT Service Detail (with non-certification notice) | SSG (`●`) | Complete |
| `/services/data-entry-and-document-processing` | Non-IT Service Detail | SSG (`●`) | Complete |
| `/services/banking-kyc-operations` | Non-IT Service Detail (with non-certification notice) | SSG (`●`) | Complete |
| `/services/mortgage-operations` | Non-IT Service Detail (with non-certification notice) | SSG (`●`) | Complete |
| `/services/mutual-fund-operations` | Non-IT Service Detail (with non-certification notice) | SSG (`●`) | Complete |
| `/services/back-office-support` | Non-IT Service Detail | SSG (`●`) | Complete |
| `/partnerships` | Engagement Pathways, 6-Stage Evaluation Process, Proposed Screening Criteria, Submission Checklist | Static (`○`) | Complete |
| `/partnerships/apply` | Multi-Step Partner Application (7 input steps + Step 8 Review & Submit) | Static (`○`) | Complete |
| `/project-opportunities` | Illustrative Opportunity Categories + 4-Step Project Enquiry Form (`?category=` prefill + multi-file upload) | Static (`○`) | Complete |
| `/strategic-discussions` | Confidential Executive / M&A Enquiry Form (`variant="executive"`) & Safeguards | Static (`○`) | Complete |
| `/insights` | Editorial Focus Areas Roadmap & Live CMS Articles Feed | Static (`○`) | Complete |
| `/insights/[slug]` | Live CMS Briefing Detail, Metadata & Attachment Download | Dynamic (`ƒ`) | Complete |
| `/contact` | General Enquiry Form + Live Enquiry Status Lookup + Intake Routing Guide | Static (`○`) | Complete |
| `/meetings` | Scheduling Request Form (`MeetingRequestIn`, duration helpers, live timezone conversion) & Overlap Clock | Static (`○`) | Complete |
| `/privacy`, `/terms`, `/cookies`, `/data-protection`, `/partner-guidelines` | Legal & Governance Notices + Data Subject Privacy Request Form on `/privacy` | SSG (`●`) | Complete |
| `/privacy/verify` | Single-Use Email Verification Form (`PrivacyVerifyIn`) | Dynamic (`ƒ`) | Complete |
| `/api/enquiries/[reference]/status`, `/sitemap.xml`, `/robots.txt`, `/_not-found` | Status Lookup Server Proxy, Technical SEO & Custom 404 Page | Dynamic/Static | Complete |

---

## 4. Form Engine & Backend Integration Dependency

- `components/FormFlow.tsx` and `lib/forms.ts` preserve client-side validation (required fields, corporate email requirement blocking free providers `gmail`, `yahoo`, `hotmail`, `outlook`, international phone regex, URL check, PDF/PNG/JPG <= 5 MB file validation, consent checkbox, and honeypot field).
- **Honest disconnected state:** `NEXT_PUBLIC_FORMS_ENDPOINT` is unset by default. Submitting any valid form displays an explicit amber notice confirming nothing was transmitted and keeping all user-entered fields intact. Failed network/HTTP responses show an error alert, preserve entered data, and never render a success state.
- **Documented Backend Dependency (matches `coralswift-main` register `BDR-B14`):** Live public intake endpoints on the backend (`POST /enquiries/partner`, `/enquiries/project`, `/enquiries/strategic`, `/enquiries/contact`) require an approved `X-Bot-Token` anti-bot handshake contract, documented rate-limit/idempotency headers, and CORS allow-listing for the deployed public site origin before `NEXT_PUBLIC_FORMS_ENDPOINT` can be wired.

---

## 5. Verification Results (Run 2026-11-11)

| Check | Command | Outcome | Scope / Notes |
| --- | --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | **Pass** | Strict mode, zero errors |
| Linter | `npm run lint` (`next lint`) | **Pass** | Zero ESLint warnings or errors (`next/core-web-vitals`, `next/typescript`) |
| Unit & Component Tests | `npm test` (`vitest run`) | **35 / 35 Pass** | 9 files: `lib/api.test.ts` (3), `lib/forms.test.ts` (12), `lib/content.test.ts` (3), `app/api/enquiries/[reference]/status/route.test.ts` (2), `components/TimezoneHelper.test.tsx` (1), `components/HeaderFooter.test.tsx` (3), `components/PrivacyVerifyForm.test.tsx` (1), `components/EnquiryStatusLookup.test.tsx` (2), `components/FormFlow.test.tsx` (8) |
| Production Build | `$env:NEXT_DIST_DIR=".next-e2e"; npm run build` | **Pass** | 34 static/SSG routes + 3 dynamic routes (`/api/enquiries/[reference]/status`, `/insights/[slug]`, `/privacy/verify`) |
| Browser & Responsive E2E | `npx playwright test --reporter=list` | **5 / 5 Pass** | Real headless Chromium against `next start`: desktop (`1440x900`, `1280x800`), laptop (`1024x768`), tablet (`768x1024`), mobile (`375x812`), zero overflow, zero console/page errors, zero broken images |

---

## 6. Remaining Open Decisions & External Dependencies

1. **Official Brand Package (PRD §4 / §25):** Supply approved vector SVG logo master, compact favicon variant, and final brand-spelling sign-off (*Coral Swift* vs *CoralSwift Technologies*).
2. **Backend Form Wiring & Bot Protection (`BDR-B14`):** Confirm `NEXT_PUBLIC_FORMS_ENDPOINT` routing (or per-form endpoint map) and `X-Bot-Token` verification flow with the FastAPI backend.
3. **Corporate Identity & Legal Sign-Off (PRD §25 / §29):** Confirm legal entity name, registered address, official domain (`NEXT_PUBLIC_SITE_URL`), verified contact email/phone, Hyderabad status, pathway-specific eligibility applicability (3 yr / 50 staff / INR 2 crore), and approved Privacy/Terms/Cookie/Data Protection legal copy.
4. **Optional Production Image Optimizer (`sharp`):** Installing `sharp` is recommended in production Node deployments running `next start` for faster `next/image` optimization.

