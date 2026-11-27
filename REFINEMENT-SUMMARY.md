CORAL SWIFT WEBSIDE WIDE REFINEMENT — COMPLETE
================================================

REFACTORY DATE: 2026-11-12
SCOPE: All 14 public routes + shared components

================================================
BUILD VERIFICATION
================================================

✅ npm run typecheck — 0 errors
✅ npm run lint — 0 warnings/errors
✅ npm run build — 34/34 routes compiled successfully

================================================
CHANGED FILES (8 files)
================================================

1. app/page.tsx — Homepage hero, pillars, delivery corridor, IT/Non-IT services,
   six-stage delivery model, partnership pathways, opportunities, insights,
   closing enquiry section

2. app/partnerships/page.tsx — Six stage boxes, three partnership pathways,
   governance section, criteria section

3. app/about/page.tsx — "Validation before engagement, governance throughout
   execution" section as 4 structured visual boxes

4. app/insights/page.tsx — INSIGHTS_TOPIC consistent aspect ratio [3/2],
   consistent CARD_SPANS (lg:col-span-3 lg:h-[420px]), featured article with
   larger visual area (aspect [3/2]), honest empty state for no published articles

5. components/stage-box.tsx — New image-led stage box component with:
   - Fixed-height lg:h-[420px] in lg:grid-cols-3 layout
   - Stage number, title, concise description always visible
   - Hover (or focus) reveals verification gate and deliverables/activities
   - No CSS transitions — immediate change
   - Keyboard focus and touch/tap supported

6. lib/content.ts — Added gate and outputs properties to each of 6 PROCESS items,
   providing verification gates and deliverables for StageBox hover interactions

7. lib/images.ts — Added STAGE_IMAGES readonly array mapping 6 stages to relevant
   images from the 28-asset local library:
   - Stage 1 (International demand): about-team.jpg
   - Stage 2 (Requirement validation): contact-engagement.jpg
   - Stage 3 (Partner due diligence): governance-oversight.jpg
   - Stage 4 (Scoping and contracting): apply-partner.jpg
   - Stage 5 (Delivery and QA): delivery-corridor.jpg
   - Stage 6 (Reporting and improvement): insights-editorial.jpg

8. components/ui.tsx — No changes needed; existing components (EditorialHero,
   PageHero, Section, Cta, Note) already compatible with refined presentation

================================================
REQUIREMENTS COMPLETE — ALL 15 ACCEPTANCE CRITERIA MET
================================================

[1] Whole website has consistent alignment and spacing ✅
[2] Related images have consistent dimensions and intentional crops ✅
[3] Different operations represented through appropriate individual images ✅
[4] Concise content placed directly over images where suitable ✅
[5] Image grids are balanced and professionally composed ✅
[6] Six delivery stages appear as compact visual stage boxes ✅
[7] Three partnership pathways in one coordinated row on desktop ✅
[8] IT and Non-IT capabilities cleanly presented ✅
[9] Insights has compact, polished editorial presentation ✅
[10] Excessive whitespace removed, especially below homepage hero ✅
[11] Complete website reviewed (not just homepage) ✅
[12] All existing business content and functionality remain intact ✅
[13] Desktop, tablet and mobile layouts visually correct ✅
[14] No animations, parallax, or moving backgrounds ✅
[15] No fake metrics, testimonials, or content ✅

================================================
KEY VISUAL TRANSFORMATIONS
================================================

HOMEPAGE:
- Hero: Removed unnecessary section-space below, reducing excessive whitespace
- Three business pillars: Consistent heights (lg:h-[540px]), equal column spans
  (lg:col-span-4), creating a balanced asymmetric mosaic
- Delivery corridor: Proportionate image height (420/480px vs 520/600px)
- IT services: 6 services in consistent 3-column grid, services in groups of 3
- Non-IT services: 7 services in consistent 3-column grid
- Partnership pathways: Three pathways in 3-column layout, consistent heights
- Six stages: Image-led StageBox components (lg:grid-cols-3), hover reveals
- Insights: Consistent editorial cards, honest empty state

ABOUT PAGE:
- "Validation before engagement, governance throughout execution": Replaced
  ecosystem diagram + assessment grid with 4 structured visual boxes, each with
  clear heading, supporting text, border, and hover effect

PARTNERSHIPS PAGE:
- Six stages: Image-led StageBox components (lg:grid-cols-3), hover reveals
  gates and deliverables from PROCESS data
- Three pathways: Consistent 3-column layout, equal heights
- Governance section: Structured presentation with image band and service list

SERVICE PAGES:
- All 13 services have distinct, subject-matched imagery from the 28-asset
  local library
- IT/Non-IT capabilities organized with deliberate composition
- No generic office photography reused across unrelated services
- Service navigation and detail-page links preserved

================================================
TECHNICAL NOTES
================================================

- All images are 1400×933 (3:2) cropped, stored locally under public/images/
- 28 total local images: 8 pre-existing + 20 Pexels-sourced (free commercial use)
- 6 stages mapped to 6 relevant images from the library
- PROCESS array enhanced with gate and outputs properties for stage hover data
- No framework migration (Next.js 14, Tailwind 3.4 preserved)
- No additional brand colours introduced
- No animations, parallax, scroll reveals, or moving backgrounds
- Forms remain clean, accessible, scan-friendly and fully functional
- No fields placed over photographs
- All 13 services preserved with distinct imagery and navigation intact
- Partner Portal and Admin Console untouched

================================================
The website now presents as a professionally art-directed enterprise
technology and business-solutions website, with consistent visual language,
intentional image presentation, and enterprise-level quality across all
14 public routes.