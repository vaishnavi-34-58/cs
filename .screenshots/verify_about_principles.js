const { chromium } = require("playwright");
const path = require("path");

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/271d05de-a58f-4487-9782-09dc570fd6c5";

async function run() {
  const browser = await chromium.launch({ headless: true });

  // 1. Desktop (1440px)
  const contextDesktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const pageDesktop = await contextDesktop.newPage();
  console.log("Navigating to /about on desktop...");
  await pageDesktop.goto("http://localhost:3000/about", {
    waitUntil: "networkidle",
    timeout: 30000,
  });

  const principlesDesktop = pageDesktop.locator("#principles");
  if (await principlesDesktop.count() > 0) {
    await principlesDesktop.scrollIntoViewIfNeeded();
    await pageDesktop.waitForTimeout(500);
    await principlesDesktop.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-about-principles-desktop-1440.png"),
    });
    console.log("Saved verify-about-principles-desktop-1440.png");

    // Also take a hover screenshot on card 1 to show the hover effect
    const firstCard = principlesDesktop.locator(".group").first();
    if (await firstCard.count() > 0) {
      await firstCard.hover();
      await pageDesktop.waitForTimeout(400);
      await principlesDesktop.screenshot({
        path: path.join(ARTIFACT_DIR, "verify-about-principles-hover.png"),
      });
      console.log("Saved verify-about-principles-hover.png");
    }
  }

  // 2. Tablet (768px)
  const contextTablet = await browser.newContext({
    viewport: { width: 768, height: 1024 },
  });
  const pageTablet = await contextTablet.newPage();
  console.log("Navigating to /about on tablet...");
  await pageTablet.goto("http://localhost:3000/about", {
    waitUntil: "networkidle",
    timeout: 30000,
  });

  const principlesTablet = pageTablet.locator("#principles");
  if (await principlesTablet.count() > 0) {
    await principlesTablet.scrollIntoViewIfNeeded();
    await pageTablet.waitForTimeout(500);
    await principlesTablet.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-about-principles-tablet-768.png"),
    });
    console.log("Saved verify-about-principles-tablet-768.png");
  }

  // 3. Mobile (375px)
  const contextMobile = await browser.newContext({
    viewport: { width: 375, height: 812 },
    isMobile: true,
  });
  const pageMobile = await contextMobile.newPage();
  console.log("Navigating to /about on mobile...");
  await pageMobile.goto("http://localhost:3000/about", {
    waitUntil: "networkidle",
    timeout: 30000,
  });

  const principlesMobile = pageMobile.locator("#principles");
  if (await principlesMobile.count() > 0) {
    await principlesMobile.scrollIntoViewIfNeeded();
    await pageMobile.waitForTimeout(500);
    await principlesMobile.screenshot({
      path: path.join(ARTIFACT_DIR, "verify-about-principles-mobile-375.png"),
    });
    console.log("Saved verify-about-principles-mobile-375.png");
  }

  await browser.close();
  console.log("All about principles screenshots captured successfully!");
}

run().catch((err) => {
  console.error("Screenshot error:", err);
  process.exit(1);
});

