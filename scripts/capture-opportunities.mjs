import fs from "fs";
import path from "path";
import { chromium } from "playwright";

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/6f81d4e4-10ff-40e5-b504-4733064f0f99";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const viewports = [
    { width: 1440, height: 900, device: "desktop" },
    { width: 768, height: 1024, device: "tablet" },
    { width: 375, height: 812, device: "mobile" },
  ];

  console.log("Verifying Opportunities page without Illustrative Categories...");

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("http://localhost:3000/project-opportunities", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );

    const headingCount = await page.getByRole("heading", { name: /Illustrative Project Opportunity Categories/i }).count();
    const categoriesPanelCount = await page.getByRole("tab", { name: "IT Solutions" }).count();

    const filename = `opportunities-without-categories-${vp.device}.png`;
    const filepath = path.join(ARTIFACT_DIR, filename);
    await page.screenshot({ path: filepath, fullPage: true });

    console.log(`[${vp.device} - ${vp.width}px] Overflow: ${overflow}px | Heading Count: ${headingCount} | Tabs Count: ${categoriesPanelCount} | Screenshot: ${filename}`);
  }

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
