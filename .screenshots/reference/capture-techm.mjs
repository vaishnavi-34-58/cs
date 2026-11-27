import { chromium } from "playwright";
import fs from "node:fs/promises";

const OUT = ".screenshots/reference";
await fs.mkdir(OUT, { recursive: true });

const viewports = [
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [375, 812],
];

const browser = await chromium.launch();
const results = [];

for (const [width, height] of viewports) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  });
  const page = await ctx.newPage();
  let status = null;
  try {
    const response = await page.goto("https://www.techmahindra.com/", {
      waitUntil: "domcontentloaded",
      timeout: 90000,
    });
    status = response?.status() ?? null;
  } catch (error) {
    results.push({ width, status, error: String(error).slice(0, 300) });
    await ctx.close();
    continue;
  }

  await page.waitForTimeout(4000);

  // Dismiss common cookie/consent banners without assuming a specific vendor.
  for (const label of [
    "Accept All",
    "Accept all",
    "Accept",
    "I Agree",
    "Got it",
    "Close",
  ]) {
    const button = page.getByRole("button", { name: label, exact: false }).first();
    if (await button.count().catch(() => 0)) {
      await button.click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(500);
    }
  }

  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.85);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  });
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(() => {
    const header = document.querySelector("header");
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    const rect = (el) =>
      el
        ? {
            top: Math.round(el.getBoundingClientRect().top + scrollY),
            height: Math.round(el.getBoundingClientRect().height),
            left: Math.round(el.getBoundingClientRect().left),
            width: Math.round(el.getBoundingClientRect().width),
          }
        : null;
    const sections = Array.from(document.querySelectorAll("main section")).map(
      (s, i) => {
        const r = s.getBoundingClientRect();
        return {
          index: i + 1,
          top: Math.round(r.top + scrollY),
          height: Math.round(r.height),
          width: Math.round(r.width),
          bg: getComputedStyle(s).backgroundColor,
          heading: s.querySelector("h1,h2")?.textContent?.trim().slice(0, 100),
        };
      }
    );
    return {
      title: document.title,
      height: document.documentElement.scrollHeight,
      header: rect(header),
      main: rect(main),
      footer: rect(footer),
      sections,
      h1: Array.from(document.querySelectorAll("h1")).map((h) =>
        h.textContent?.trim().slice(0, 120)
      ),
      bodyFont: getComputedStyle(document.body).fontFamily,
    };
  });

  await page.screenshot({ path: `${OUT}/techm-${width}-top.png` });
  await page.screenshot({ path: `${OUT}/techm-${width}-full.png`, fullPage: true });

  results.push({ width, status, ...metrics });
  await ctx.close();
}

await fs.writeFile(`${OUT}/techm-metrics.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
