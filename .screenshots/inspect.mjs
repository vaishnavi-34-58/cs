import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = process.argv[2] || ".screenshots/inspect-before";

const plan = [
  ["home", "/", ["Structured accountability", "Integrated IT systems engineering", "Six structured stages", "Illustrative project opportunity", "Three distinct pathways", "Initiate a requirement"]],
  ["services", "/services", ["IT solutions", "Non-IT & business operations", "Partnership services & delivery"]],
  ["service-erp", "/services/erp-solutions", ["How ERP Solutions", "Core delivery capabilities", "Four-step engagement", "Information helpful", "Adjacent delivery"]],
  ["partnerships", "/partnerships", ["Three distinct partnership pathways", "How partner qualification", "Proposed screening criteria", "Why delivery organizations"]],
  ["partner-apply", "/partnerships/apply", ["Partner Application", "Legal company name", "Service categories", "Core Screening Evidence"]],
  ["project-opportunities", "/project-opportunities", ["Project Opportunities", "Prefer an introductory scoping call", "Illustrative categories"]],
  ["strategic-discussions", "/strategic-discussions", ["Strategic Partnerships, Integration", "Confidential Strategic, Integration"]],
  ["contact", "/contact", ["Contact Coral Swift", "Enquiry status lookup", "Dedicated Intake Routes"]],
  ["meetings", "/meetings", ["Request an Introductory Meeting", "International Overlap Clock", "How Meeting Confirmation Works"]],
  ["about", "/about", ["Vision, mission", "Validation before engagement", "Cross-border orientation"]],
  ["insights", "/insights", ["Planned publication focus areas", "Editorial Standard"]],
  ["legal-privacy", "/privacy", ["Interim operating posture", "Pending business and legal"]],
  ["privacy-verify", "/privacy/verify", ["Verify privacy request"]],
];

const sizes = [
  [1440, 900],
  [375, 812],
];

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch();

for (const [w, h] of sizes) {
  const context = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const [name, route, targets] of plan) {
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 90000 }).catch(() => {});
    await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
    await page.evaluate(async () => {
      const step = Math.max(300, window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 50));
      }
      window.scrollTo(0, 0);
    }).catch(() => {});
    await page.waitForTimeout(200);

    await page.screenshot({ path: path.join(OUT, `${w}__${name}__top.png`), animations: "disabled" });

    for (const t of targets) {
      const heading = page.getByRole("heading", { name: t, exact: false }).first();
      const fallback = page.getByText(t, { exact: false }).first();
      const loc = (await heading.count()) > 0 ? heading : fallback;
      if ((await loc.count()) === 0) continue;
      try {
        await loc.scrollIntoViewIfNeeded({ timeout: 5000 });
        await page.evaluate(() => window.scrollBy(0, -135));
        await page.waitForTimeout(120);
        const slug = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
        await page.screenshot({ path: path.join(OUT, `${w}__${name}__${slug}.png`), animations: "disabled" });
      } catch {}
    }
  }
  await context.close();
}

// header crops at all widths
for (const [w] of [[1440], [1024], [768], [375], [320]]) {
  const context = await browser.newContext({ viewport: { width: w, height: 300 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 90000 }).catch(() => {});
  await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
  await page.locator("header").screenshot({ path: path.join(OUT, `${w}__header.png`) });
  await context.close();
}

await browser.close();
console.log("DONE");
