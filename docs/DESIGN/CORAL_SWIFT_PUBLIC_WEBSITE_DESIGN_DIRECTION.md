# Coral Swift Public Website — Enterprise Design Direction

## 1. Purpose and Enterprise Benchmark

The Coral Swift public website is the primary international B2B corporate front door for the Coral Swift digital platform. The design is benchmarked at a structural quality level against mature international enterprise technology websites, including HPE, without copying layout, branding, assets, or proprietary content.

- **Core positioning:** International IT and Non-IT project solutions and strategic partnership platform connecting enterprise requirements with qualified delivery organizations in India and other markets.
- **Brand tagline:** *Connecting Global Opportunities with Delivery Excellence*
- **Brand principles:** *Technology · Operations · Partnerships · Growth*
- **Editorial restraint:** Authoritative corporate maturity built on calm typography, documentary-style corporate photography, architectural hairline grids, structured tables and ledgers, and purposeful whitespace.
- **Conversion posture:** Clear, honest intake paths for project enquiries, partner applications, meetings, strategic discussions, contact, and privacy requests, with no fabricated success states or invented corporate proof.

### Repetitive Patterns Explicitly Eliminated

| Previous Pattern (Removed) | Enterprise Replacement |
| --- | --- |
| Uniform `rounded-2xl shadow-card` white boxes on every section | Borderless architectural hairline columns, structured index ledgers, dark contrast bands, and split photography sections |
| Repetitive gradient pill bar plus uppercase eyebrow on every heading | Restrained typographic labels used selectively, without decorative pills |
| Decorative icons inside rounded boxes beside headings | Icons reserved for functional controls: navigation chevrons, arrows, upload, status, validation, and checklists |
| Abstract dark-mode glowing card diagram in the hero | Editorial photography paired with Midnight Navy typography and a balanced action hierarchy |
| Single-column vertically stacked form dumps | Section-grouped enterprise forms with logical headings, desktop field pairing, consistent `h-12` field geometry, and `(Optional)` markers |
| Internal API endpoint paths shown in visitor copy | Clean B2B copy communicating operational state without developer jargon |
| Excessively rounded cards, glassmorphism, floating icon tiles, and decorative motion | `rounded-sm` geometry, hairline borders, flat surfaces, and restrained interaction transitions |

---

## 2. Typography and Brand Color System

- **Headings (`h1`–`h4`):** Manrope Variable (`--font-manrope`), locally bundled from `app/fonts/`.
- **Body, labels, controls:** Inter Variable (`--font-inter`), locally bundled from `app/fonts/`.
- **Type scale:** `display` (`clamp(2.75rem, 5.2vw, 4.5rem)`), `display-sm`, and `section-title` tokens provide a consistent editorial hierarchy. Body copy uses balanced wrapping and `68ch` maximum prose width.
- **Layout:** Shared `1280px` shell with responsive gutters; section spacing uses a consistent vertical rhythm.
- **Palette foundation:** White and Midnight Navy (`#080B2E`) lead. Soft Grey (`#F5F6FA`) and Warm White (`#FFF7F2`) provide quiet section transitions. Secondary Navy (`#25294D`) anchors body legibility. Magenta (`#D21D61`) and Coral Ink (`#B8291A`) handle accessible interactive accents.
- **Signature gradient:** `#F98F33 -> #F05E47 -> #E73B50 -> #D21D61 -> #950B6D`, strictly restrained to 3px structural lines, active navigation states, and selective focal CTAs.
- **Borders and surfaces:** Hairline `#E2E5F0` borders, `rounded-sm` corners, and low-contrast `card`, `elevated`, and `header` shadow tokens.
- **Motion:** Restrained `cubic-bezier(0.22, 1, 0.36, 1)` transitions for menus, links, and panels; reduced-motion preferences are respected.
- **Focus and accessibility:** Visible `focus-visible` rings, keyboard-operable menus, skip link, and semantic landmarks.

---

## 3. Navigation and Information Architecture

- **Desktop header (`components/Header.tsx`):**
  - **3px signature gradient line** at the top of the sticky header.
  - **Utility strip** visible from `md` upward: *International IT & Non-IT Project Solutions* on the left; *Check Enquiry Status*, *Request a Meeting*, and *Contact* on the right.
  - **Primary header** at `h-[76px]`: official unmodified Coral Swift logo on the left; six primary navigation items (`Solutions`, `Partnerships`, `Opportunities`, `Strategic Discussions`, `About`, `Insights`); restrained `Become a Partner` CTA on the right.
  - **Solutions mega menu:** two-column IT and Non-IT navigation with overview link, partnership services link, active-page treatment, and outside-click/Escape dismissal.
  - **Partnerships menu:** structured links with short descriptions.
- **Responsive navigation:** Desktop navigation appears at `xl` (`1280px`) and above. Below `xl`, an accessible hamburger opens an absolute overlay drawer with expandable Solutions and Partnerships sections, utility links, and the partner CTA. Using the overlay prevents page content from shifting when the drawer opens. The hamburger at `1024px` is intentional to avoid navigation overflow.
- **Footer (`components/Footer.tsx`):** Midnight Navy footer with a 3px gradient top line, white logo panel, brand statement, and four link columns covering Solutions, Engagement, Company & Legal, and brand principles. Legal links retain Title Case labels: `Privacy Policy`, `Terms & Conditions`, `Cookie Policy`, `Data Protection Notice`, and `Partner Guidelines`.
- **Route preservation:** Existing public routes and page workflows are retained, including service details, partner application, project enquiry, strategic discussions, contact, meetings, insights, legal documents, privacy requests, and privacy verification.

---

## 4. Page and Content Architecture

- **Home (`app/page.tsx`):** Editorial hero, the Coral Swift model, integrated IT and Non-IT service portfolio, six-stage delivery pipeline, illustrative opportunity categories, three partnership pathways, and final engagement CTA.
- **About (`app/about/page.tsx`):** Corporate profile, vision/mission/operating principles, validation and governance architecture, geographic positioning with transparent disclosures, and warm closing CTA.
- **Services (`app/services/page.tsx`):** IT disciplines, alternating Non-IT operational splits, partnership services and delivery coordination, sample scope table, and compliance disclosure.
- **Service detail (`app/services/[slug]/page.tsx`):** Service summary and use cases, core capabilities, four-step engagement approach, scoping readiness guidance, and related services.
- **Partnerships (`app/partnerships/page.tsx`):** Partner ecosystem overview, three partnership pathways, qualification process, proposed eligibility benchmarks, value proposition, and navy closing CTA.
- **Partner application (`app/partnerships/apply/page.tsx`):** Multi-step qualification intake with review and submit.
- **Project opportunities (`app/project-opportunities/page.tsx`):** Requirement intake, opportunity categories, and safeguard notices.
- **Strategic discussions (`app/strategic-discussions/page.tsx`):** Confidential executive track for partnerships, integration, and merger discussions.
- **Contact (`app/contact/page.tsx`):** Enquiry routing, general contact form, corporate contact verification notice, and enquiry status lookup.
- **Meetings (`app/meetings/page.tsx`):** Scheduling intake with timezone context and meeting-slot selection.
- **Insights (`app/insights/page.tsx`, `app/insights/[slug]/page.tsx`):** Editorial index, article detail, attachments, editorial governance, and publication-control notices.
- **Legal and privacy (`app/[legal]/page.tsx`, `app/privacy/verify/page.tsx`):** Legal document shell, publication control, data subject rights, and privacy request verification.
- **Shared primitives (`components/ui.tsx`):** `Container`, `Breadcrumb`, `Eyebrow`, `EditorialHero`, `PageHero`, `Section`, `Cta`, `TextLink`, and `Note` provide consistent spacing, hierarchy, and action styling.

---

## 5. Photography and Editorial Assets (`public/images/`)

| Asset | Domain Usage | Aspect / Crop |
| --- | --- | --- |
| `hero-collaboration.jpg` | Homepage hero, Web Applications & Business Portals | Landscape `16:10` / `object-cover` |
| `it-engineering.jpg` | Homepage IT showcase, `/services`, ERP Solutions, Software Testing & Maintenance | Landscape `16:10` / `object-cover` |
| `cloud-systems.jpg` | Custom Software, Cloud & Infrastructure, `/project-opportunities` | Landscape `16:10` / `object-cover` |
| `business-operations.jpg` | Homepage Non-IT showcase, Data Entry & Document Processing, Back-Office Support | Landscape `16:10` / `object-cover` |
| `healthcare-operations.jpg` | Medical Coding & Billing, Healthcare Support | Landscape `16:10` / `object-cover` |
| `financial-operations.jpg` | Banking KYC, Mortgage, Mutual Fund Operations | Landscape `16:10` / `object-cover` |
| `executive-partnerships.jpg` | Homepage partnership band, Digital Transformation, `/partnerships`, `/about` | Landscape `16:10` / `object-cover` |
| `strategic-advisory.jpg` | `/strategic-discussions` executive briefing page | Landscape `16:10` / `object-cover` |

Images use editorial cropping, restrained overlays, and descriptive alt text. No stock imagery implies named clients, offices, certifications, or commercial relationships that Coral Swift cannot substantiate.

---

## 6. Enterprise Form Architecture (`components/FormFlow.tsx`)

All public intake forms preserve the existing backend contracts in `lib/forms.ts` and `lib/api.ts` while sharing a consistent visual and interaction system:

1. **Partner Application (`/partnerships/apply`):** Multi-step onboarding flow with horizontal step rail, paired fields, service-category checklist, structured reference blocks, document upload controls (`PDF, PNG, JPG, DOCX, XLSX <= 5 MB`), and section-level Edit actions.
2. **Project Enquiry (`/project-opportunities`):** Grouped into Organization & Contact Details, Service Category & Requirement, Timeline/Volume/Security, and Documents & Consent sections.
3. **Strategic Discussions (`/strategic-discussions`):** Focused confidential executive layout paired with editorial photography and restricted-routing guidance.
4. **General Contact (`/contact`):** Grouped contact desk paired with the live Enquiry Status Lookup and dedicated route links.
5. **Meeting Request (`/meetings`):** Grouped timezone and dual-slot scheduling selector with clear confirmation-pending guidance.
6. **Privacy Request and Verification:** Privacy intake remains available through the legal/privacy flow; `components/PrivacyVerifyForm.tsx` provides the separate data-subject verification screen with the heading `Confirm data subject request`.

Form styling uses `rounded-sm` fields, `h-12` inputs, grouped section headings, optional-field markers, border-left status and error notices, navy primary actions, and compact upload controls. Loading, blocked, validation, timeout, success, and failure states remain honest and preserve user input where required.

---

## 7. Accessibility, Responsive Behavior, and Validation

- Semantic header, navigation, main, and footer landmarks; skip-to-content link; visible focus states; `aria-expanded`, `aria-controls`, and `aria-current` where applicable.
- Keyboard support for menus and Escape dismissal; functional controls meet practical touch-target sizing.
- Responsive validation at `1440`, `1280`, `1024`, `768`, `375`, and `320` pixels across all public routes and form states.
- No horizontal overflow in the final screenshot pass. Mobile navigation uses an absolute overlay drawer, and the desktop navigation breakpoint is intentionally `xl`.
- Quality gates: `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, and the Playwright suite. Final screenshot validation covers 17 routes at 6 widths (102 captures) with console-error and overflow checks.
- Public form integration remains contract-compatible with the existing backend endpoints; live backend availability is verified separately from the visual redesign.
