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

  // 1. Capture Footer on /about
  console.log("Navigating to /about...");
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  const footer = page.locator("footer");
  await footer.screenshot({
    path: path.join(ARTIFACT_DIR, "footer-cleaned-desktop.png"),
  });
  console.log("Saved footer-cleaned-desktop.png");

  // 2. Capture Individual Solution Page - Web Apps (/services/web-applications-and-business-portals)
  console.log("Navigating to /services/web-applications-and-business-portals...");
  await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  // Capture the closing CTA section with the updated "Submit a Requirement" button
  const closingSection = page.locator("section[aria-label='Discuss requirements']");
  await closingSection.screenshot({
    path: path.join(ARTIFACT_DIR, "solution-cta-webapps.png"),
  });
  console.log("Saved solution-cta-webapps.png");

  // Also full page screenshot
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, "full-solution-webapps.png"),
    fullPage: true,
  });
  console.log("Saved full-solution-webapps.png");

  // 3. Capture another service page - ERP Solutions (/services/erp-solutions)
  console.log("Navigating to /services/erp-solutions...");
  await page.goto("http://localhost:3000/services/erp-solutions", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);

  const closingSectionErp = page.locator("section[aria-label='Discuss requirements']");
  await closingSectionErp.screenshot({
    path: path.join(ARTIFACT_DIR, "solution-cta-erp.png"),
  });
  console.log("Saved solution-cta-erp.png");

  // 4. Capture Mobile Footer
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000/about", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);

  await page.locator("footer").screenshot({
    path: path.join(ARTIFACT_DIR, "footer-cleaned-mobile.png"),
  });
  console.log("Saved footer-cleaned-mobile.png");

  // 5. Capture Mobile Solution CTA
  await page.goto("http://localhost:3000/services/web-applications-and-business-portals", { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await page.locator("section[aria-label='Discuss requirements']").screenshot({
    path: path.join(ARTIFACT_DIR, "solution-cta-mobile.png"),
  });
  console.log("Saved solution-cta-mobile.png");

  await browser.close();
  console.log("All screenshots captured successfully.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
