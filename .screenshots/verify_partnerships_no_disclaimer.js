const { chromium } = require("playwright");
const path = require("path");

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/271d05de-a58f-4487-9782-09dc570fd6c5";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log("Navigating to /partnerships...");
  await page.goto("http://localhost:3000/partnerships", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1000);

  const section = page.locator("section:has-text('Proposed screening benchmarks')");
  if (await section.count() > 0) {
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await section.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-partnerships-no-screening-disclaimer.png"),
    });
    console.log("Saved verify-partnerships-no-screening-disclaimer.png");
  }

  await browser.close();
  console.log("Done.");
}

run().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});

