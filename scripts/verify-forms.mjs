import fs from "fs";
import path from "path";
import { chromium } from "playwright";

const ARTIFACT_DIR = "C:/Users/Dell/.gemini/antigravity/brain/6f81d4e4-10ff-40e5-b504-4733064f0f99";
fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const results = [];

  const routes = [
    {
      url: "http://localhost:3000/partnerships/apply",
      name: "partner-apply",
      title: "Partner Application Form",
    },
    {
      url: "http://localhost:3000/contact",
      name: "contact",
      title: "Contact Form",
    },
    {
      url: "http://localhost:3000/project-opportunities",
      name: "project-opportunities",
      title: "Project Submission Form",
    },
    {
      url: "http://localhost:3000/strategic-discussions",
      name: "strategic-discussions",
      title: "Strategic Discussions Form",
    },
  ];

  const viewports = [
    { width: 1440, height: 900, device: "desktop" },
    { width: 768, height: 1024, device: "tablet" },
    { width: 375, height: 812, device: "mobile" },
  ];

  for (const route of routes) {
    console.log(`\nTesting ${route.title} (${route.url})...`);

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route.url, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );

      const filename = `form-${route.name}-${vp.device}.png`;
      const filepath = path.join(ARTIFACT_DIR, filename);
      await page.screenshot({ path: filepath, fullPage: true });

      const check = {
        route: route.name,
        device: vp.device,
        width: vp.width,
        overflow,
        screenshot: filename,
        status: overflow <= 0 ? "PASS" : "FAIL_OVERFLOW",
      };
      results.push(check);
      console.log(`  [${vp.device} - ${vp.width}px] Overflow: ${overflow}px | Screenshot: ${filename} | ${check.status}`);
    }
  }

  // Also test interactive flow for Partner Application (Step 1 -> Step 2)
  console.log("\nTesting Partner Application step navigation...");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/partnerships/apply", { waitUntil: "networkidle" });
  await page.getByLabel(/Legal company name/i).fill("Acme Software Systems Pvt Ltd");
  await page.getByLabel(/Year established/i).fill("2019");
  await page.getByLabel(/^Country/i).selectOption("IN");
  await page.getByLabel(/Corporate website/i).fill("https://acmesoftware.example");
  await page.getByLabel(/Registered address/i).fill("Survey 12, HITEC City, Hyderabad");
  await page.getByLabel(/Authorized contact name|Full name/i).fill("Sarah Jenkins");
  await page.getByLabel(/Designation/i).fill("Director of Delivery");
  await page.getByLabel(/Corporate email|Business email/i).fill("sarah@acmesoftware.example");
  await page.getByLabel(/Phone/i).fill("+91 98765 43210");
  await page.getByLabel(/Authorized contact country/i).selectOption("IN");

  const step1Shot = path.join(ARTIFACT_DIR, "form-partner-apply-step1-filled.png");
  await page.screenshot({ path: step1Shot, fullPage: true });
  console.log("  Step 1 filled captured.");

  await page.getByRole("button", { name: "Next step" }).click();
  await page.waitForTimeout(600);
  const step2Heading = await page.getByText("Step 2 of 4").isVisible();
  console.log(`  Navigated to Step 2: ${step2Heading ? "PASS" : "FAIL"}`);

  const step2Shot = path.join(ARTIFACT_DIR, "form-partner-apply-step2.png");
  await page.screenshot({ path: step2Shot, fullPage: true });

  await browser.close();
  console.log("\nVerification complete!");
  console.log(JSON.stringify(results, null, 2));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
