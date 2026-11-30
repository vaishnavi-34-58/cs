import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/6f81d4e4-10ff-40e5-b504-4733064f0f99";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  // 1. Homepage
  console.log("Navigating to Homepage...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-home-desktop.png") });

  // 2. About Page
  console.log("Navigating to About Page...");
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-about-desktop.png") });

  // 3. Solutions Overview Page
  console.log("Navigating to Solutions Page...");
  await page.goto("http://localhost:3000/services", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-services-desktop.png") });

  // 4. Individual Service - Web Applications
  console.log("Navigating to Web Applications Page...");
  await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-webapps-desktop.png") });

  // 5. Individual Service - Mutual Fund
  console.log("Navigating to Mutual Fund Operations Page...");
  await page.goto("http://localhost:3000/services/mutual-fund-operations", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-mutualfund-desktop.png") });

  // 6. Partnerships Page
  console.log("Navigating to Partnerships Page...");
  await page.goto("http://localhost:3000/partnerships", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-partnerships-desktop.png") });

  // 7. Mobile Verification - Homepage and About
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-home-mobile.png") });

  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "simplified-about-mobile.png") });

  await browser.close();
  console.log("All verification screenshots captured.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
