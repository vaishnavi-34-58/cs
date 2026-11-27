import { chromium } from "playwright";
import fs from "node:fs/promises";

const BASE = process.env.BASE_URL || "http://localhost:3001";
const OUT = ".screenshots/after-home/sections";
await fs.mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [768, 1024], [375, 812]]) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 90000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.visibility = "hidden";
  });
  await page.waitForTimeout(200);

  const sections = page.locator("main section");
  const count = await sections.count();
  for (let i = 0; i < count; i++) {
    await sections.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
    await sections
      .nth(i)
      .screenshot({ path: `${OUT}/${w}__section-${i + 1}.png` });
  }
  await ctx.close();
}
await browser.close();
console.log("DONE");
