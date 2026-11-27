import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://localhost:3100";
const OUT = ".screenshots/visual-correction";
await fs.mkdir(`${OUT}/after-sections`, { recursive: true });

const viewports = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [375, 812],
];

const browser = await chromium.launch();
const report = [];

for (const [w, h] of viewports) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(() => document.fonts.ready);

  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 250));
  });
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete),
    null,
    { timeout: 30000 }
  );
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
  await page.waitForTimeout(300);

  const metrics = await page.evaluate(() => {
    const round = (n) => Math.round(n);
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: round(r.left),
        right: round(r.right),
        width: round(r.width),
        top: round(r.top + scrollY),
        height: round(r.height),
      };
    };
    const shell = document.querySelector(".shell");
    const header = document.querySelector("header");
    const sections = Array.from(document.querySelectorAll("main section")).map(
      (s, i) => {
        const r = box(s);
        const shellEl = s.querySelector(".shell");
        const heading = s.querySelector("h1,h2");
        return {
          index: i + 1,
          bg: getComputedStyle(s).backgroundColor,
          height: r.height,
          top: r.top,
          shell: box(shellEl),
          heading: heading?.textContent?.trim().slice(0, 90),
          headingBox: box(heading),
        };
      }
    );
    return {
      height: document.documentElement.scrollHeight,
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      header: box(header),
      shell: box(shell),
      sections,
      h1Count: document.querySelectorAll("main h1").length,
      brokenImages: Array.from(document.images)
        .filter((img) => !(img.complete && img.naturalWidth > 0))
        .map((img) => img.getAttribute("src")),
    };
  });

  await page.setViewportSize({ width: w, height: metrics.height });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/after-${w}.png` });
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(250);

  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.visibility = "hidden";
  });
  const sections = page.locator("main section");
  const count = await sections.count();
  for (let i = 0; i < count; i++) {
    await sections.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(80);
    await sections
      .nth(i)
      .screenshot({ path: `${OUT}/after-sections/${w}__section-${i + 1}.png` });
  }
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.visibility = "";
  });

  report.push({ viewport: `${w}x${h}`, ...metrics });
  await ctx.close();
}

await fs.writeFile(`${OUT}/after-metrics.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
