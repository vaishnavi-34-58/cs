# Coral Swift — Missing Backend Endpoints, Schema Defects & Blockers

**Audit Date:** 2026-11-10  
**Live Backend Inspected:** `https://coralswift-backend.onrender.com` (`openapi.json` — 162 paths / 183 operations)  
**Scope:** Public Website (`C:\Users\Dell\Downloads\coral-swift-web\coral-swift`)

---

## 1. Blockers, Backend Defects & Missing Capabilities

| Module | Required Operation | Existing Endpoint Checked | Classification | Missing Capability / Defect | Required Backend Behavior | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| **All Public `POST` Forms & Uploads** (`contact`, `project`, `partner`, `strategic`, `meetings`, `documents/upload`, `privacy/requests`, `newsletter`) | Obtain valid `X-Bot-Token` for anti-bot verification | Full OpenAPI spec (`162` paths) + live `POST /api/v1/enquiries/contact` (`403 BOT_CHECK_FAILED`) | **Genuinely Missing Contract / Blocker** | Backend validates `X-Bot-Token`, but no endpoint or documented provider contract (e.g., Cloudflare Turnstile / reCAPTCHA site key + verification flow) specifies how the browser obtains `X-Bot-Token` | Document exact bot-protection provider, public site key, token lifetime, and header format (or expose a public config endpoint `GET /api/v1/site/config`) | **P1 (Critical)** |
| **All Browser Client API Calls** | Cross-origin browser `fetch` from deployed Public Website & localhost dev | Live `OPTIONS` preflight on `/api/v1/enquiries/contact` & `/api/v1/catalog/partner-criteria` (`400 Disallowed CORS origin`) | **Configuration Issue (CORS)** | Backend CORS allow-list rejects `http://localhost:3000` and `https://coralswift.com`, blocking direct browser `POST` submissions and uploads | Add production, staging, and local public-web origins to backend `CORS_ALLOWED_ORIGINS` allowing `Content-Type`, `X-Bot-Token`, `X-Lookup-Token`, `Idempotency-Key` | **P1 (Critical)** |
| **Insights & Published CMS Pages** | Fetch published articles, FAQs, and legal pages | Live `GET /api/v1/content` (`200 OK`, `data: []` verified 2026-11-11) | **Resolved on Backend — Awaiting Content** | Previous `UndefinedColumn: content_items.seo_title` 500 error is resolved on Render; feed returns `200 OK` with `0` published records | Publish approved articles/resources via CMS editorial workflow when ready | **P2** |
| **Contact & Footer** | Display verified corporate email, phone, registered address, and office disclosures | Live `GET /api/v1/site/contact` (`200`, `data: {}`) | **Operational Data Pending** | Endpoint exists and works (`200`), but returns `{}` because business contact settings have not been populated in Admin Settings | Populate verified official email, phone, domain, and registered address once confirmed by the business owner | **P1 (Launch Gate)** |
| **Homepage / About / Solutions Architecture** | Manage homepage hero, 3 pillars, 6-stage model, and 13 service detail pages from CMS | `GET /api/v1/content`, `GET /api/v1/catalog/*` | **Genuinely Missing Endpoint (`BDR-B09`)** | No structured endpoint exists for homepage sections, navigation tree, or IT/Non-IT service detail portfolios | Optional Phase 2+ enhancement: add structured `/api/v1/catalog/services` & page-tree CMS resources if dynamic editing is required | **P3** |
| **Enquiry / Application Reference Lookup** | Allow users to inspect submitted status using `reference_number` + `lookup_token` | `GET /api/v1/enquiries/{reference_number}/status` | **Existing Endpoint — CORS Blocked Direct Client Call** | Works cleanly server-side (`404 NOT_FOUND` verified), but blocked from browser origins by CORS | Allow-list public site origin for `GET` + `X-Lookup-Token` (currently handled safely via Next.js server route `/api/enquiries/[reference]/status`) | **P2** |
| **Public Privacy Requests (`access`/`correction`/`deletion`)** | Allow data subjects to submit privacy requests directly from `/privacy#privacy-request` | `POST /api/v1/privacy/requests`, `POST /api/v1/privacy/requests/verify` | **Existing Endpoint — Client Wired / Bot-Blocked** | Form & `PrivacyRequestIn` payload wired on `/privacy`, guarded by `X-Bot-Token` + CORS and pending approved privacy policy text | Confirm `X-Bot-Token` contract, CORS origin allow-listing, and final legal copy | **P2** |
| **Newsletter Opt-In** | Allow insights newsletter subscription | `POST /api/v1/newsletter/subscribe`, `/unsubscribe` | **Existing Endpoint — Pending Provider Choice** | OpenAPI summary explicitly notes `"nothing is sent by this API"`; email provider & double opt-in workflow pending business decision (PRD §25) | Select transactional email provider and confirm `X-Bot-Token` before exposing subscribe UI | **P3** |

---

## 2. Proposed API Contracts for Missing Public Capabilities (Proposals Only — Not Existing Endpoints)

> **Notice:** The contracts below are **engineering proposals** for backend backlog consideration and do **not** exist on `https://coralswift-backend.onrender.com` today.

### Proposal A — Public Client Bootstrapping Config (`GET /api/v1/site/public-config`)
- **Purpose:** Expose non-secret public runtime metadata (active bot-protection provider + public site key, enabled engagement features like newsletter/meetings, verified brand spelling) so the public frontend does not hardcode deployment flags.
- **Method & Route:** `GET /api/v1/site/public-config` (no auth, `Cache-Control: public, max-age=300`)
- **Proposed Response (`200`):**
  ```json
  {
    "success": true,
    "data": {
      "bot_protection": {
        "enabled": true,
        "provider": "turnstile",
        "site_key": "0x4AAAAAAA...",
        "header_name": "X-Bot-Token"
      },
      "features": {
        "meetings_enabled": true,
        "newsletter_enabled": false,
        "privacy_requests_enabled": true
      }
    }
  }
  ```
- **Workflow Dependencies:** Eliminates hardcoded guesswork around `X-Bot-Token` issuance across all 10 public `POST` endpoints (`BDR-B14`).

### Proposal B — Service Portfolio Catalog (`GET /api/v1/catalog/services` & `GET /api/v1/catalog/services/{slug}`)
- **Purpose:** Serve the 6 IT and 7 Non-IT service definitions (summary, use cases, capabilities, enquiry inputs, regulatory disclaimers) dynamically alongside `/api/v1/catalog/project-categories` and `/api/v1/catalog/partner-criteria`.
- **Method & Route:** `GET /api/v1/catalog/services`, `GET /api/v1/catalog/services/{slug}`
- **Proposed Response (`200`):**
  ```json
  {
    "success": true,
    "data": [
      {
        "slug": "erp-solutions",
        "category": "it",
        "title": "ERP Solutions",
        "short_summary": "...",
        "use_cases": ["..."],
        "capabilities": [{ "title": "...", "description": "..." }],
        "enquiry_inputs": ["..."],
        "disclaimer": "..."
      }
    ]
  }
  ```
- **Workflow Dependencies:** Syncs `/services` and `/services/[slug]` dynamically with `ProjectCategory` and `ServiceCategory` enums in `ProjectEnquiryIn` / `PartnerApplicationIn`.

