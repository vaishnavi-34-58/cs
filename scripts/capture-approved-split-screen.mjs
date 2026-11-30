import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/6f81d4e4-10ff-40e5-b504-4733064f0f99";

async function run() {
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop - Web Applications & Business Portals
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);

    // Hero section screenshot (top of page)
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "restored-hero-webapps-desktop.png") });

    // Scroll to split-screen section
    const splitSection = await page.locator('#capabilities');
    await splitSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "aligned-split-screen-webapps-desktop.png") });

    // Full page screenshot
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "full-page-webapps-desktop.png"), fullPage: true });
    await page.close();
  }

  // 2. Desktop - Cloud & Infrastructure
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/services/cloud-and-infrastructure", { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "restored-hero-cloud-desktop.png") });

    const splitSection = await page.locator('#capabilities');
    await splitSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "aligned-split-screen-cloud-desktop.png") });
    await page.close();
  }

  // 3. Desktop - Mortgage Operations
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/services/mortgage-operations", { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "restored-hero-mortgage-desktop.png") });

    const splitSection = await page.locator('#capabilities');
    await splitSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "aligned-split-screen-mortgage-desktop.png") });
    await page.close();
  }

  // 4. Mobile - Web Applications & Business Portals
  {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);

    // Mobile Hero
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "restored-hero-webapps-mobile.png") });

    // Mobile Split Screen
    const splitSection = await page.locator('#capabilities');
    await splitSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "aligned-split-screen-webapps-mobile.png") });
    await page.close();
  }

  // 5. Desktop - Homepage (Typography Check)
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "typography-homepage-desktop.png") });
    await page.close();
  }

  await browser.close();
  console.log("All updated screenshots successfully captured.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
