import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = ".screenshots/techm-redesign";
await fs.mkdir(`${OUT}/sections`, { recursive: true });

const viewports = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [375, 812],
  [320, 720],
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

  // Force every lazy image into view before auditing or capturing.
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
  await page.waitForTimeout(400);

  const metrics = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflow:
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    images: Array.from(document.images).map((img) => ({
      src: img.currentSrc,
      ok: img.complete && img.naturalWidth > 0,
      alt: img.getAttribute("alt"),
    })),
    headings: Array.from(
      document.querySelectorAll("main h1,main h2,main h3,main h4")
    ).map((el) => ({ tag: el.tagName, text: el.textContent.trim().slice(0, 90) })),
    h1: document.querySelectorAll("main h1").length,
    links: Array.from(document.querySelectorAll("main a")).map((a) =>
      a.getAttribute("href")
    ),
  }));

  // Playwright's fullPage stitching can offset captures around sticky headers.
  // Capture against a tall viewport sized to the real document instead.
  await page.setViewportSize({ width: w, height: metrics.height });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/${w}__home.png` });
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(300);

  if (w === 1440 || w === 768 || w === 375) {
    await page.evaluate(() => {
      const header = document.querySelector("header");
      if (header) header.style.visibility = "hidden";
    });
    const sections = page.locator("main section");
    const count = await sections.count();
    for (let i = 0; i < count; i++) {
      await sections.nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(120);
      await sections
        .nth(i)
        .screenshot({ path: `${OUT}/sections/${w}__section-${i + 1}.png` });
    }
  }

  report.push({
    viewport: `${w}x${h}`,
    height: metrics.height,
    overflow: metrics.overflow,
    brokenImages: metrics.images.filter((i) => !i.ok).map((i) => i.src),
    imagesMissingAlt: metrics.images.filter((i) => i.alt === null).length,
    h1: metrics.h1,
    headings: w === 1440 ? metrics.headings : undefined,
    links: [...new Set(metrics.links)],
  });

  await ctx.close();
}

const internal = [...new Set(report.flatMap((r) => r.links || []))].filter(
  (href) => href && href.startsWith("/")
);
const statuses = {};
const page = await browser.newPage();
for (const href of internal) {
  const response = await page.request.get(`${BASE}${href}`, {
    maxRedirects: 5,
  });
  statuses[href] = response.status();
}

const anchors = [
  "/services#it-solutions",
  "/services#non-it-operations",
  "/services#partnership-services",
  "/partnerships#pathways",
  "/partnerships#criteria",
  "/about#operating-model",
];
const anchorChecks = {};
for (const href of anchors) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${BASE}${href}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(500);
  anchorChecks[href] = await page.evaluate(() => {
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    return {
      hash: location.hash,
      scrollY: Math.round(window.scrollY),
      top: el ? Math.round(el.getBoundingClientRect().top) : null,
    };
  });
}
await page.close();
await browser.close();

console.log(JSON.stringify({ report, statuses, anchorChecks }, null, 2));
