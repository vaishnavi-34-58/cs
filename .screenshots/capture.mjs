import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = process.argv[2] || ".screenshots/before";

const routes = [
  ["home", "/"],
  ["services", "/services"],
  ["service-erp", "/services/erp-solutions"],
  ["partnerships", "/partnerships"],
  ["partner-apply", "/partnerships/apply"],
  ["project-opportunities", "/project-opportunities"],
  ["strategic-discussions", "/strategic-discussions"],
  ["contact", "/contact"],
  ["meetings", "/meetings"],
  ["about", "/about"],
  ["insights", "/insights"],
  ["legal-privacy", "/privacy"],
  ["privacy-verify", "/privacy/verify"],
];

const viewports = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [375, 812],
  [320, 720],
];

await fs.mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const report = [];

for (const [w, h] of viewports) {
  const context = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const [name, route] of routes) {
    const url = `${BASE}${route}`;
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 90000 });
    } catch {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
    }
    await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
    // Trigger lazy images
    await page.evaluate(async () => {
      const step = Math.max(300, window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    }).catch(() => {});
    await page.waitForTimeout(250);

    const metrics = await page.evaluate(() => {
      const de = document.documentElement;
      const overflowing = [];
      for (const el of Array.from(document.body.querySelectorAll("*"))) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1)) {
          overflowing.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className && String(el.className).slice(0, 90)) || "",
            left: Math.round(r.left),
            right: Math.round(r.right),
          });
        }
      }
      return {
        scrollWidth: de.scrollWidth,
        clientWidth: de.clientWidth,
        scrollHeight: de.scrollHeight,
        overflowCount: overflowing.length,
        overflowSample: overflowing.slice(0, 5),
      };
    }).catch(() => ({}));

    report.push({ viewport: w, route: name, ...metrics });
    await page.screenshot({
      path: path.join(OUT, `${w}__${name}.png`),
      fullPage: true,
      animations: "disabled",
    });
    console.log(`shot ${w} ${name} h=${metrics.scrollHeight} overflow=${metrics.overflowCount}`);
  }

  await context.close();
}

await fs.writeFile(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));
await browser.close();
console.log("DONE");
