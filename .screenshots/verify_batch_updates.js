const { chromium } = require("playwright");
const path = require("path");

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/271d05de-a58f-4487-9782-09dc570fd6c5";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  // 1. About Page: Vision, Mission, Core Values cards
  console.log("Navigating to /about...");
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  const purposeSection = page.locator("#purpose");
  if (await purposeSection.count() > 0) {
    await purposeSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await purposeSection.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-about-three-cards-navy.png"),
    });
    console.log("Saved verify-about-three-cards-navy.png");
  }

  // 2. Navigation Bar: Become a Partner button (default and hover)
  console.log("Capturing Header Become a Partner button...");
  const header = page.locator("header");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await header.screenshot({
    path: path.join(ARTIFACT_DIR, "verify-header-become-partner-btn.png"),
  });
  console.log("Saved verify-header-become-partner-btn.png");

  // Hover over Become a Partner
  const partnerBtn = page.locator("header a:has-text('Become a Partner')").first();
  if (await partnerBtn.count() > 0) {
    await partnerBtn.hover();
    await page.waitForTimeout(300);
    await header.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-header-become-partner-btn-hover.png"),
    });
    console.log("Saved verify-header-become-partner-btn-hover.png");
  }

  // 3. Strategic Discussions Hero (vertical spacing right below navbar)
  console.log("Navigating to /strategic-discussions...");
  await page.goto("http://localhost:3000/strategic-discussions", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "verify-strategic-discussions-spacing.png"),
  });
  console.log("Saved verify-strategic-discussions-spacing.png");

  // 4. Project Opportunities (verify no Important safeguards)
  console.log("Navigating to /project-opportunities...");
  await page.goto("http://localhost:3000/project-opportunities", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);
  const oppSection = page.locator("aside").first();
  if (await oppSection.count() > 0) {
    await oppSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await oppSection.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-project-opportunities-no-safeguards.png"),
    });
    console.log("Saved verify-project-opportunities-no-safeguards.png");
  }

  // 5. Partnerships Apply (verify no disclaimer caption)
  console.log("Navigating to /partnerships/apply...");
  await page.goto("http://localhost:3000/partnerships/apply", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const heroApply = page.locator("section").first();
  await heroApply.screenshot({
    path: path.join(ARTIFACT_DIR, "verify-partnerships-apply-no-disclaimer.png"),
  });
  console.log("Saved verify-partnerships-apply-no-disclaimer.png");

  await browser.close();
  console.log("All batch screenshots captured successfully!");
}

run().catch((err) => {
  console.error("Screenshot error:", err);
  process.exit(1);
});
