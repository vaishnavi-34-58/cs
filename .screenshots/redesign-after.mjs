import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = ".screenshots/after-home";
await fs.mkdir(OUT, { recursive: true });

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
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  const metrics = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    overflow:
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    images: Array.from(document.images).map((img) => ({
      src: img.currentSrc,
      ok: img.complete && img.naturalWidth > 0,
    })),
  }));

  await page.screenshot({ path: `${OUT}/${w}__home.png`, fullPage: true });

  if (w === 1440) {
    const sections = page.locator("main section");
    const count = await sections.count();
    for (let i = 0; i < count; i++) {
      await sections.nth(i).screenshot({ path: `${OUT}/section-${i + 1}.png` });
    }
  }

  const links = await page.evaluate(() =>
    Array.from(document.querySelectorAll("main a")).map((a) => a.getAttribute("href"))
  );

  report.push({
    viewport: `${w}x${h}`,
    height: metrics.height,
    overflow: metrics.overflow,
    brokenImages: metrics.images.filter((i) => !i.ok).map((i) => i.src),
    links: [...new Set(links)],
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
await page.close();

await browser.close();

console.log(JSON.stringify({ report, statuses }, null, 2));
