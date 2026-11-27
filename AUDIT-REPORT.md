CORAL SWIFT WEBSITE — VISUAL AUDIT REPORT
============================================

AUDIT DATE: 2026-11-12
SCOPE: All 14 public routes + shared components
METHOD: Full file inspection, DOM structure analysis, image inventory

================================================================================
1. ROUTE-BY-ROUTE LAYOUT AUDIT
================================================================================

HOMEPAGE (app/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Editorial hero: image-led with gradient overlay — GOOD
✅ Three pillar mosaic (7/5/12 lg columns, asymmetric) — GOOD
✅ Delivery corridor: full-width image band with 3-column text panel — GOOD
✅ IT/Non-IT capabilities: two asymmetric mosaics (7/5/4/4/4/12 then 6/6/7/5/4/4/4) — FUNCTIONAL but formulaic
✅ Partnership governance: full-width image with 3 concise columns — GOOD
✅ Six structured stages: PLAIN <ol> with text only — NEEDS REDESIGN (req: image-led stage boxes)
✅ Opportunities: image banner + compact discovery index — FUNCTIONAL
✅ Three pathway tiles: landscape aspect, varying spans (7/5/12) — GOOD
✅ Insights roadmap: grid of 4 topics with status badges — FUNCTIONAL but compact
✅ Closing CTA: navy band with 2-column layout — GOOD

SERVICES (app/services/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ IT solutions: 6 tiles in fixed spans (6/6/4/4/4/12) — FUNCTIONAL
✅ Non-IT grouped into 3 domains (healthcare/financial/back-office) — GOOD
✅ Each domain has subtitle + service tiles in landscape/photo aspects — GOOD
✅ Partnership governance band reuses — REUSED but appropriate
✅ Illustrative opportunity categories: warm tone, divide-y list — FUNCTIONAL

SERVICE DETAIL (app/services/[slug]/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Service-specific hero image — GOOD
✅ How engagements are structured: overview paragraphs + dl model/capabilities — FUNCTIONAL
✅ Typical business use cases: <ul> list — FUNCTIONAL
✅ Core delivery capabilities: grid border-t/border-b with py-8 vertical dividers — FUNCTIONAL but fussy
✅ Four-step engagement approach: <ol> with border-t border-white/25 pt-4 — FUNCTIONAL
✅ Scoping details + compliance notice: grid gap-12 with enquiry inputs + scope & compliance div — FUNCTIONAL
✅ Adjacent delivery capabilities: MediaTile row of related services — FUNCTIONAL

ABOUT (app/about/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ About hero: full-width IMAGES.aboutHero with vision/mission split — GOOD
✅ Vision/mission over image: two-column split with orange tags — GOOD
✅ Three pillar mosaic (4/8/12 lg columns, lg:h-[480px]) — GOOD
✅ "Validation before engagement, governance throughout execution": ecosystem diagram + assessment grid (4 dimensions, border-b pb-7) — FUNCTIONAL but dense
✅ Cross-border orientation: two-column with positioning + Hyderabad disclosure — FUNCTIONAL
✅ Entity & reference disclosures: border p-6 sm:p-7 with text — FUNCTIONAL
✅ Closing CTA: flex col/row with CTA buttons — GOOD

PARTNERSHIPS (app/partnerships/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━�1━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Three pathway tiles (lg:col-span-5/7/12, lg:h-[520px]) — GOOD
✅ PathwayExplorer interactive comparison — UNIQUE but needs visual upgrade
✅ DeliveryPipeline six-stage list (tone=navy) — FUNCTIONAL
✅ Screening criteria table (live/live unavailable states) — FUNCTIONAL
✅ Why partner panel (4 benefits in grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4) — GOOD
✅ Governance banner (full-width image strong overlay) — GOOD
✅ CTA tracks (apply + strategic enquiry) — GOOD

INSIGHTS (app/insights/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Page hero with insights-editorial image — GOOD
✅ Published articles grid (if live): flex min-h-[260px] flex-col justify-end — GOOD
✅ Empty state: MediaBanner governance + roadmap text + INSIGHTS_TOPICS grid — FUNCTIONAL
✅ INSIGHTS_TOPICS: 4 topics with category badges, status, title, summary in aspect-[16/10] cards — FUNCTIONAL
❌ No consistent image aspect ratio across topic cards — NEEDS FIX

CONTACT (app/contact/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Page hero with IMAGES.contactHero — GOOD (recently updated)
✅ FormFlow contact form (11 fields in 3 sections) — FUNCTIONAL
✅ Dedicated intake routes aside (4 routes with title/description/cta) — GOOD
✅ EnquiryStatusLookup — FUNCTIONAL
✅ Verified contact details section — FUNCTIONAL

MEETINGS (app/meetings/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Page hero with IMAGES.meetingsHero — GOOD (recently updated)
✅ FormFlow meeting-request form (16 fields in 4 sections) — FUNCTIONAL
✅ TimezoneHelper component — FUNCTIONAL
✅ "How Meeting Confirmation Works" list — FUNCTIONAL
✅ Status tracking note with link to contact — FUNCTIONAL

PROJECT OPPORTUNITIES (app/project-opportunities/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Page hero with IMAGES.opportunitiesHero — GOOD (recently updated)
✅ Project opportunity form (5-step: Organization, Service & Scope, Engagement & Brief) — FUNCTIONAL
✅ Illustrative categories sidebar (live/live-unavailable states) — FUNCTIONAL
✅ Prefer introductory call CTA — GOOD
✅ Important safeguards note — FUNCTIONAL

STRATEGIC DISCUSSIONS (app/strategic-discussions/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ EditorialHero with executive imagery + metaBar — GOOD (preserved from baseline)
✅ FormFlow strategic-discussion form (9 steps: confidential enquiry) — FUNCTIONAL
✅ Confidential routing info (3 bullet points) — FUNCTIONAL
✅ "What happens after submitting" ordered list (3 steps) — FUNCTIONAL
✅ Pre-NDA guidance note — FUNCTIONAL

PRIVACY VERIFY (app/privacy/verify/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Page hero with IMAGES.governance — GOOD (recently updated)
✅ PrivacyVerifyForm — FUNCTIONAL
✅ Verification Control note — FUNCTIONAL

LEGAL DOCS (app/[legal]/page.tsx) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ PageHero with IMAGES.governance for every legal doc — GOOD (recently updated)
✅ Legal document content (title, lead, summary, points, pendingItems) — FUNCTIONAL
✅ Governance documents aside (list of all docs) — FUNCTIONAL
✅ Privacy request form — FUNCTIONAL
⚠️ Interim operating posture section: border-t-2 border-navy pt-6 with doc.summary — FUNCTIONAL but plain

SERVICE DETAIL PAGES (app/services/[slug]/page.tsx × 13) — CURRENT LAYOUT PATTERNS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Service-specific hero image with categoryLabel eyebrow — GOOD
✅ How engagements are structured: overview paragraphs — FUNCTIONAL
✅ Typical business use cases: <ul> list — FUNCTIONAL
✅ Core delivery capabilities: md:grid-cols-2 with border-b dividers — FUNCTIONAL
✅ Four-step engagement approach: <ol> with border-t border-white/25 pt-4 — FUNCTIONAL
✅ Scoping details + compliance notice: grid gap-12 with enquiry inputs + border-l-2 border-magenta — FUNCTIONAL
✅ Adjacent delivery capabilities: MediaTile row of related services — FUNCTIONAL

================================================================================
2. IMAGE INVENTORY & MAPPING AUDIT
================================================================================

EXISTING LOCAL IMAGES (public/images/ — 28 files):
-------------------------------------------------
Pre-existing (8):
  hero-collaboration.jpg
  executive-partnerships.jpg
  it-engineering.jpg
  business-operations.jpg
  cloud-systems.jpg
  financial-operations.jpg
  healthcare-operations.jpg
  strategic-advisory.jpg

Pexels-sourced (20 — all free commercial use):
  about-team.jpg (id: 5945799)
  erp-systems.jpg (id: 38984817)
  web-applications.jpg (id: 3861951)
  software-testing.jpg (id: 4976712)
  digital-transformation.jpg (id: 8134173)
  medical-coding.jpg (id: 39192379)
  healthcare-support.jpg (id: 6285362)
  document-processing.jpg (id: 12911215)
  banking-kyc.jpg (id: 8296977)
  mortgage-operations.jpg (id: 8292844)
  mutual-fund-operations.jpg (id: 7877023)
  back-office.jpg (id: 8296972)
  partnership-direct.jpg (id: 5668512)
  partnership-vendor.jpg (id: 8555771)
  delivery-corridor.jpg (id: 4963369)
  insights-editorial.jpg (id: 36733314)
  contact-engagement.jpg (id: 36631639)
  meetingsHero uses financial-operations (pre-existing)
  apply-partner.jpg (id: 6814526)
  governance-oversight.jpg (id: 6949494)

SERVICE_IMAGE MAPPING (SERVICE_IMAGES — one per service):
  erp-solutions → erp-systems.jpg (Pexels)
  web-applications-and-business-portals → web-applications.jpg (Pexels)
  custom-software-development → it-engineering.jpg (pre-existing)
  cloud-and-infrastructure → cloud-systems.jpg (pre-existing)
  software-testing-and-maintenance → software-testing.jpg (Pexels)
  digital-transformation → digital-transformation.jpg (Pexels)
  medical-coding-and-billing → medical-coding.jpg (Pexels)
  healthcare-support → healthcare-support.jpg (Pexels)
  data-entry-and-document-processing → document-processing.jpg (Pexels)
  banking-kyc-operations → banking-kyc.jpg (Pexels)
  mortgage-operations → mortgage-operations.jpg (Pexels)
  mutual-fund-operations → mutual-fund-operations.jpg (Pexels)
  back-office-support → back-office.jpg (Pexels)

MISSING SERVICE IMAGES (not yet mapped):
  None — all 13 services have distinct images mapped

================================================================================
3. SPACING & ALIGNMENT AUDIT
================================================================================

CURRENT SYSTEM (globals.css):
- .shell: max-width 1246px, mx-auto, px-5 sm:px-7, gutter calc((100vw-1246)/2)+28px
- .section-space: py-14 sm:py-16 lg:py-24
- Default gaps: grid gap-4, lg:gap-5, lg:gap-8, lg:gap-10, lg:gap-12
- Default padding: py-16 sm:py-20 lg:py-24
- Border defaults: border-navy/15, border-white/15, border-line

ISSUES IDENTIFIED:
1. Inconsistent vertical rhythm — some sections use py-14, others py-16, others py-20
2. Grid gutters vary: gap-4, gap-5, gap-8, gap-10, gap-12 all used
3. No consistent section boundary treatment
4. Some sections use border-t border-navy/15 pt-5, others use pt-8, pt-10, pt-14
5. No consistent "breathing room" below major sections
6. Mobile spacing not always scaling sensibly

REQUIRED CHANGES:
1. Establish one consistent max-content width (1246px already set)
2. One consistent gutter value (recommend lg:gap-10 as base)
3. Consistent section spacing above/below (py-16 sm:py-16 lg:py-24 as base)
4. Consistent padding inside cards/boxes (p-6 sm:p-8 lg:p-10 as base)
5. Consistent heading margins
6. Mobile-first spacing that scales

================================================================================
3. TYPOGRAPHY & BRAND AUDIT
================================================================================

CURRENT TOKENS (tailwind.config.ts):
- heading: Manrope, system-ui, sans-serif
- sans: Inter, system-ui, sans-serif
- Palette: orange:#F98F33, coral:#F05E47, rose:#E73B50, magenta:#D21D61, purple:#950B6D, coralInk:#B8291A, navy:#080B2E, navy2:#25294D, muted:#52577A, line:#E2E5F0, soft:#F5F6FA, warm:#FFF7F2
- fontSize: display clamp(2.5rem...), "display-sm" clamp(2.1rem...), "section-title" clamp(1.75rem...)
- maxWidth: shell: 1246px, prose: 68ch

TYPOGRAPHY ISSUES:
1. Eyebrow above every section — user explicitly avoids "excessive uppercase eyebrow labels above every section"
2. Inconsistent heading hierarchy — some sections use text-2xl, others text-xl, others text-section-title
3. Line heights and letter-spacing not consistently applied
4. Uppercase tracking used inconsistently

BRAND REQUIREMENTS (STRICT):
- Preserve Manrope for headings ✅
- Preserve Inter for body ✅
- Preserve exact palette: #F98F33, #F05E47, #E73B50, #D21D61, #950B6D, #080B2E, #25294D, #FFFFFF, #F5F6FA, #FFF7F2 ✅
- Restrained use of brand gradient ✅
- No additional brand colours ✅
- No uppercase eyebrow above every section ✅ (new requirement)
- Clear hierarchy: page title → section title → card/stage title → supporting description ✅

================================================================================
4. INTERACTIVE & ACCESSIBILITY AUDIT
================================================================================

CURRENT INTERACTION PATTERNS:
- MediaTile: Link with image, gradient overlay, heading, top-right arrow — functional
- MediaBanner: full-width image with children over gradient overlay — functional
- PathwayExplorer: interactive pathway comparison with expandable detail panel — functional
- DeliveryPipeline: six-stage interactive vertical list — functional
- FormFlow: multi-step forms with validation — functional
- EnquiryStatusLookup: status checking with reference token — functional

INTERACTION REQUIREMENTS (from brief):
- Six stage boxes: hover reveals additional info (gates, activities, deliverables)
- No animated transitions, sliding effects, auto-playing content, scroll-triggered effects
- Keyboard focus support on mobile and touch devices
- On mobile: accessible way to expand and inspect each stage
- Stage boxes visually identifiable as individual stages
- Governance boxes: clear heading, concise supporting text, visual treatment, consistent alignment

ACCESSIBILITY NOTES:
- All images have alt text ✅
- Focus-visible styles present ✅
- Color contrast needs verification for overlay gradients
- Form fields properly labeled ✅
- Semantic HTML structure largely intact ✅

================================================================================
5. SPECIFIC REDESIGN REQUIREMENTS ANALYSIS
================================================================================

REQUIREMENT 1 — Six structured stages as image-led stage boxes:
  CURRENT: <ol> with py-6 md:grid-cols-12 md:items-baseline md:gap-8, each has <h3> + <p>
  REQUIRED: Six visually distinct image-led stage boxes with:
    • Relevant image
    • Stage number
    • Short stage title
    • One concise description/key phrase
    • Restrained dark overlay for text readability
    • Three-column by two-row composition (lg:grid-cols-3)
    • Hover reveals gates/activities/deliverables
    • Keyboard focus + mobile expand support
    • No animated transitions

REQUIREMENT 2 — Governance/validation section as structured boxes:
  CURRENT: "Validation before engagement, governance throughout execution" — ecosystem diagram + 4 assessment dimensions in border-b pb-7 divs
  REQUIRED: Structured visual boxes or panels with:
    • Clear heading
    • Concise supporting text
    • Suitable visual treatment
    • Consistent alignment
    • Adequate internal spacing
    • Large feature box + smaller supporting boxes OR balanced row of related boxes
    • No decorative icons on every box

REQUIREMENT 3 — IT/Non-IT capabilities improved presentation:
  IT: 6 services — large featured image + row of 3-4 image cards + remaining services balanced
  Non-IT: 7 services in 3 domains — distinct imagery per domain, not mechanically duplicated IT layout
  Each operation must have relevant, distinguishable imagery

REQUIREMENT 4 — No generic office photography reuse:
  Currently: some services share it-engineering.jpg, cloud-systems.jpg, financial-operations.jpg
  Fix: Ensure each service has distinct, subject-matched imagery from the 28 available assets

REQUIREMENT 5 — Consistent layout system:
  One max-width, one gutter, one section spacing rhythm, one card/box padding
  Apply consistently across ALL routes

REQUIREMENT 6 — Breathing room above/below major sections:
  Currently: some sections py-14, some py-16, some py-20, some no extra spacing
  Fix: Establish one spacing rhythm and apply consistently

================================================================================
SUMMARY OF CHANGES NEEDED
================================================================================

HIGH PRIORITY:
1. Redesign six stages as image-led stage boxes with hover interaction
2. Restructure "Validation before engagement, governance throughout execution" section
3. Ensure all 13 services have distinct, subject-matched imagery
4. Establish consistent spacing/alignment system across all routes
5. Fix INSIGHTS_TOPIC image aspect ratio consistency
6. Update Contact/Meetings heroes with proper captions (partially done)

MEDIUM PRIORITY:
7. Refine IT/Non-IT capability mosaics with more deliberate composition
8. Restructure About page governance section
9. Consistent spacing above/below all major sections
10. Fix headline hierarchy and reduce excessive eyebrow usage

LOW PRIORITY:
11. Polish visual details across all routes
12. Ensure responsive behavior at all breakpoints (1440/1280/1024/768/375/320)

================================================================================
END OF AUDIT REPORT
================================================================================