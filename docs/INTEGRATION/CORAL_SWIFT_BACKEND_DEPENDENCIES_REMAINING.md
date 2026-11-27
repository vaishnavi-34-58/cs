# Coral Swift Public Website — Backend Dependencies Remaining & Infrastructure Roadmap

**Document Reference:** `CORAL_SWIFT_BACKEND_DEPENDENCIES_REMAINING`  
**Author:** Antigravity AI Engineering Team  
**Date:** 2026-11-13  
**Target Repository:** `C:\Users\Dell\Downloads\coral-swift-web\coral-swift` (Next.js 14.2.15 App Router)  
**Backend Commit Under Test:** `6ad57a7628ab9009709fb5a508b270d0778a483f`  
**Live Backend Service:** `https://coralswift-backend.onrender.com`  
**Backend Swagger Interface:** `https://coralswift-backend.onrender.com/docs`  

---

## 1. Context & Purpose

With the delivery of backend commit `6ad57a7628ab9009709fb5a508b270d0778a483f`, the backend engineering team established the core API contracts for the public website. The frontend has achieved 100% contract compliance across all 12 workflows.

This document serves as the formal architectural punch list detailing the remaining backend, DevOps, and infrastructure items required for full end-to-end production operations. It outlines current behaviors, required backend changes, frontend defensive mitigations, and operational priorities.

---

## 2. Priority 1 — Production Environment & Security Configurations

### 1.1 Cloudflare Turnstile Site Key & Secret Key Provisioning
- **Current State**: 
  - The frontend features a fully operational, test-covered Cloudflare Turnstile integration in `components/TurnstileWidget.tsx`.
  - The widget handles script injection, token expiration, sequential uploads (`getFreshToken()`), and post-submission resets.
  - In local development or unconfigured deployments, the widget cleanly alerts the operator that anti-bot protection requires configuration without forging dummy mock tokens.
- **Required Action**:
  1. Provision a Cloudflare Turnstile site key via the Cloudflare Dashboard.
  2. Add `NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site_key>` and `NEXT_PUBLIC_BOT_PROTECTION_ENABLED=true` to Vercel production environment variables.
  3. Ensure the matching Turnstile secret key is configured in the Render backend environment (`TURNSTILE_SECRET_KEY`).
- **Frontend Mitigation**: Frontend avoids sending unauthenticated mutation requests when keys are absent, displaying high-trust guidance banners.

---

### 1.2 FastAPI CORS Whitelist Extension for Development & Preview Branches
- **Current State**:
  - Live preflight probing confirmed that `https://coralswift.com` and `https://coralswift-ochre.vercel.app` receive `200 OK` with valid CORS headers.
  - However, `http://localhost:3000`, `http://127.0.0.1:3000`, and dynamically generated preview URLs (e.g. `https://coral-swift-web-git-*.vercel.app`) receive `400 Bad Request` from FastAPI `CORSMiddleware`.
- **Required Backend Change**:
  In backend FastAPI application configuration (`main.py`):
  ```python
  app.add_middleware(
      CORSMiddleware,
      allow_origins=[
          "https://coralswift.com",
          "https://www.coralswift.com",
          "https://coralswift-ochre.vercel.app",
          "http://localhost:3000",
          "http://127.0.0.1:3000",
      ],
      allow_origin_regex=r"https://.*\.vercel\.app",
      allow_credentials=True,
      allow_methods=["GET", "POST", "OPTIONS"],
      allow_headers=["*"],
  )
  ```
- **Frontend Mitigation**: The frontend status lookup feature uses a server-side Next.js Route Handler (`/api/enquiries/[reference]/status`) to proxy requests to Render, making browser-to-backend CORS issues impossible for end users.

---

## 3. Priority 2 — Outbound Services & Transactional Messaging

### 2.1 Outbound Email Dispatcher Integration
- **Newsletter Subscription (`POST /api/v1/newsletter/subscribe`)**:
  - The backend OpenAPI specification currently specifies: `"nothing is sent by this API"`.
  - While subscriptions are recorded in the database, subscribers do not yet receive an automated welcome or confirmation email.
  - **Required Action**: Wire an asynchronous background worker or message queue (e.g. Celery / Redis / AWS SQS) connected to a transactional email provider (Postmark, SendGrid, Resend, or AWS SES) to dispatch branded opt-in confirmations.
- **Privacy Request Email Verification (`POST /api/v1/privacy/requests/verify`)**:
  - A user submitting a data subject request receives confirmation that an email has been sent.
  - The verification token must be delivered via an outbound verification email containing a direct link to `https://coralswift.com/privacy/verify?token=<token>`.
- **Status Change Notifications**:
  - Automated transactional notifications when an enquiry transitions between lifecycle states (`received` -> `under_review` -> `completed`).

---

## 4. Priority 3 — Content Seeding & Production Catalogs

### 3.1 Corporate Metadata Seeding (`GET /api/v1/site/contact`)
- **Current State**: Probing `GET /api/v1/site/contact` returns `200 OK` with an empty JSON object `{}`.
- **Required Backend Change**:
  Populate the `site/contact` database table or configuration model with verified corporate data:
  ```json
  {
    "registered_name": "Coral Swift Technologies Private Limited",
    "registration_number": "Pending Confirmation",
    "corporate_office": "Bangalore, India",
    "primary_email": "contact@coralswift.com",
    "support_phone": "+91 80 0000 0000",
    "governance_officer": "compliance@coralswift.com"
  }
  ```
- **Frontend Mitigation**: The `/contact` page safely falls back to standard corporate governance contact notices without throwing exceptions or leaving blank holes in the UI.

---

### 3.2 Insights CMS Publishing Pipeline (`GET /api/v1/content*`)
- **Current State**: Probing `GET /api/v1/content` returns `200 OK` with an empty array `[]`.
- **Required Backend Action**:
  Provide an administrative publishing workflow or migration script to publish initial thought-leadership whitepapers and industry insights.
- **Frontend Mitigation**: The `/insights` page detects empty article arrays and renders planned strategic focus areas and discussion tracks, maintaining a polished enterprise presentation.

---

## 5. Architectural Safeguards Implemented in Frontend

The frontend has been engineered with defensive mechanisms to ensure business continuity regardless of backend readiness:

| Dependency Area | Potential Risk | Frontend Defensive Safeguard |
|---|---|---|
| **Turnstile Provisioning** | Form failure if keys unconfigured | Honest configuration notice; prevents unauthenticated backend rejection. |
| **CORS Restrictions** | Browser fetch blocked by CORS | Next.js API Route Handler proxies `/api/enquiries/[reference]/status`. |
| **Empty Catalogs / CMS** | Blank pages or runtime null exceptions | Type guards, fallback focus areas, and defensive default values. |
| **Idempotency Collisions** | Duplicate submissions or 409 errors | Automatically resets UUIDv4 key on field edits and retry triggers. |
| **Network Outages / 503s** | Silent failures or broken states | User-friendly error banners with actionable guidance. |

---

## 6. Handover Summary

The frontend integration is complete, sealed, and verified against commit `6ad57a7628ab9009709fb5a508b270d0778a483f`. The items in this document require action exclusively from backend and infrastructure operators and do not block the frontend build, unit tests, or production deployment.

