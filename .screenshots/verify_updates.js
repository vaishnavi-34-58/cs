const { chromium } = require("playwright");
const path = require("path");

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/271d05de-a58f-4487-9782-09dc570fd6c5";

async function run() {
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop screenshots
  const contextDesktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await contextDesktop.newPage();

  // 1a. Services detail Four-step engagement approach
  console.log("Navigating to service detail...");
  await page.goto("http://localhost:3000/services/web-applications-and-business-portals", {
    waitUntil: "networkidle",
    timeout: 30000,
  });
  const fourStepSection = page.locator("#approach");
  if (await fourStepSection.count() > 0) {
    await fourStepSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await fourStepSection.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-four-step-engagement.png"),
    });
    console.log("Saved verify-four-step-engagement.png");
  }

  // 1b. Partnerships screening criteria
  console.log("Navigating to partnerships...");
  await page.goto("http://localhost:3000/partnerships", {
    waitUntil: "networkidle",
    timeout: 30000,
  });
  const screeningSection = page.locator("section:has-text('Proposed screening benchmarks')");
  if (await screeningSection.count() > 0) {
    await screeningSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await screeningSection.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-partnerships-screening-repositioned.png"),
    });
    console.log("Saved verify-partnerships-screening-repositioned.png");
  }

  // 1c. Strategic discussions
  console.log("Navigating to strategic-discussions...");
  await page.goto("http://localhost:3000/strategic-discussions", {
    waitUntil: "networkidle",
    timeout: 30000,
  });
  const asideSection = page.locator("aside");
  if (await asideSection.count() > 0) {
    await asideSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await asideSection.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-strategic-discussions-no-pre-nda.png"),
    });
    console.log("Saved verify-strategic-discussions-no-pre-nda.png");
  }

  // 1d. Footer Desktop
  console.log("Capturing Desktop Footer...");
  const footerDesktop = page.locator("footer");
  if (await footerDesktop.count() > 0) {
    await footerDesktop.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await footerDesktop.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-footer-redesign-desktop.png"),
    });
    console.log("Saved verify-footer-redesign-desktop.png");
  }

  // 2. Mobile Footer screenshot
  const contextMobile = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
  });
  const pageMobile = await contextMobile.newPage();
  console.log("Capturing Mobile Footer...");
  await pageMobile.goto("http://localhost:3000", {
    waitUntil: "networkidle",
    timeout: 30000,
  });
  const footerMobile = pageMobile.locator("footer");
  if (await footerMobile.count() > 0) {
    await footerMobile.scrollIntoViewIfNeeded();
    await pageMobile.waitForTimeout(500);
    await footerMobile.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-footer-redesign-mobile.png"),
    });
    console.log("Saved verify-footer-redesign-mobile.png");
  }

  await browser.close();
  console.log("All screenshots captured successfully.");
}

run().catch((err) => {
  console.error("Screenshot error:", err);
  process.exit(1);
});
