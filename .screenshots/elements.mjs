import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = process.argv[2] || ".screenshots/elements-before";
await fs.mkdir(OUT, { recursive: true });

const jobs = [
  [1440, "/", "section:has-text('Structured accountability') div.mt-14", "home-ecosystem"],
  [1440, "/", "section:has-text('Integrated IT systems engineering') [role='tablist']", "home-portfolio-tabs"],
  [1440, "/", "section:has-text('Three distinct partnership pathways') > div > div", "home-pathways"],
  [1440, "/", "footer", "footer"],
  [1440, "/services", "#it-solutions .shell > div.grid:last-child", "services-it-cards"],
  [1440, "/partnerships", "#pathways", "partnerships-pathways"],
  [1440, "/project-opportunities", "aside", "project-opp-aside"],
  [1440, "/contact", "aside", "contact-aside"],
  [1440, "/about", "section:has-text('Validation before engagement')", "about-architecture"],
  [1440, "/insights", "section:has-text('Planned publication')", "insights-empty"],
  [768, "/partnerships/apply", "form", "apply-form-768"],
  [375, "/partnerships/apply", "aside", "apply-aside-375"],
  [375, "/project-opportunities", "aside", "project-opp-aside-375"],
  [375, "/", "footer", "footer-375"],
];

const browser = await chromium.launch();
for (const [w, route, sel, name] of jobs) {
  const context = await browser.newContext({
    viewport: { width: w, height: w < 500 ? 812 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 90000 }).catch(() => {});
  await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  }).catch(() => {});
  await page.waitForTimeout(150);
  try {
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded({ timeout: 5000 });
    await el.screenshot({ path: path.join(OUT, `${w}__${name}.png`), animations: "disabled" });
    console.log("ok", w, name);
  } catch (e) {
    console.log("fail", w, name, e.message.slice(0, 80));
  }
  await context.close();
}
await browser.close();
