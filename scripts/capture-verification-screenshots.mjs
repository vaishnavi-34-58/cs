import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/6f81d4e4-10ff-40e5-b504-4733064f0f99";

async function run() {
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop 1440x900 - Cloud & Infrastructure
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/services/cloud-and-infrastructure", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    // Full page screenshot
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-cloud-desktop-full.png"), fullPage: true });

    // Purpose-Built Services Section & Closing CTA
    const purposeSection = await page.locator('section[aria-label="Purpose-Built Services"]');
    await purposeSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-cloud-purpose-built-desktop.png") });

    // Test tab switching
    const tabs = await page.locator('button[role="tab"]');
    if (await tabs.count() >= 2) {
      await tabs.nth(1).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-cloud-purpose-built-tab2.png") });

      await tabs.nth(2).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-cloud-purpose-built-tab3.png") });
    }

    // Scroll to Closing CTA
    const closingSection = await page.locator('section[aria-label="Discuss requirements"]');
    await closingSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-cloud-closing-cta-desktop.png") });

    await page.close();
  }

  // 2. Tablet 768x1024 - Web Applications
  {
    const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-webapps-tablet-full.png"), fullPage: true });

    const purposeSection = await page.locator('section[aria-label="Purpose-Built Services"]');
    await purposeSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-webapps-tablet-purpose.png") });

    await page.close();
  }

  // 3. Mobile 375x812 - Banking KYC Operations
  {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    await page.goto("http://localhost:3000/services/banking-kyc-operations", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-kyc-mobile-full.png"), fullPage: true });

    const heroSection = await page.locator('section[aria-label*="hero"]');
    await heroSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-kyc-mobile-hero.png") });

    const purposeSection = await page.locator('section[aria-label="Purpose-Built Services"]');
    await purposeSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-kyc-mobile-purpose.png") });

    const closingSection = await page.locator('section[aria-label="Discuss requirements"]');
    await closingSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-kyc-mobile-closing.png") });

    await page.close();
  }

  // 4. Desktop 1440x900 - ERP Solutions
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto("http://localhost:3000/services/erp-solutions", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000);

    const purposeSection = await page.locator('section[aria-label="Purpose-Built Services"]');
    await purposeSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "verify-erp-purpose-built-desktop.png") });

    await page.close();
  }

  await browser.close();
  console.log("All screenshots captured successfully!");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
