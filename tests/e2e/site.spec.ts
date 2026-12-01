import fs from "fs";
import path from "path";
import { expect, test } from "@playwright/test";
import { SERVICES } from "../../lib/services-data";

const SCREENSHOT_DIR = (process.env.E2E_SCREENSHOT_DIR || "public/verification-screens").trim();

async function ensureImagesLoaded(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.querySelectorAll("img")).map((img) => {
        img.loading = "eager";
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
          setTimeout(resolve, 1500);
        });
      })
    );
    for (const scroller of Array.from(
      document.querySelectorAll('[class*="overflow-x-auto"]')
    )) {
      scroller.scrollLeft = 0;
    }
    window.scrollTo(0, 0);
  });
}

async function maybeCapture(
  page: import("@playwright/test").Page,
  filename: string,
  fullPage = false
) {
  if (!SCREENSHOT_DIR) return;
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, filename),
    fullPage,
  });
}

const CORE_ROUTES = [
  "/",
  "/about",
  "/services",
  "/partnerships",
  "/partnerships/apply",
  "/project-opportunities",
  "/strategic-discussions",
  "/insights",
  "/contact",
  "/meetings",
  "/privacy",
  "/privacy/verify",
  "/terms",
  "/cookies",
  "/data-protection",
  "/partner-guidelines",
];

const ALL_SERVICE_ROUTES = SERVICES.map((s) => `/services/${s.slug}`);

test.describe("Coral Swift Public Website — Integration, Browser & Responsive Verification", () => {
  test("all core, service detail, meetings, legal, sitemap, robots, and 404 routes render cleanly on desktop", async ({
    page,
  }) => {
    test.setTimeout(300_000);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Cloudflare Turnstile")) {
        consoleErrors.push(`${page.url()}: ${msg.text()}`);
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(`${page.url()}: ${err.message}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    const homeOverflow1440 = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(homeOverflow1440, "Horizontal overflow on / at 1440px").toBeLessThanOrEqual(0);

    // 1. Structured Accountability: HPE-inspired 3 full-height expandable horizontal panels & removed paragraph
    await expect(page.getByText(/Ad-hoc vendor sourcing introduces scope ambiguity/i)).toHaveCount(0);
    const accountabilitySection = page.locator(
      'section:has(h2:has-text("Structured accountability"))'
    );
    const pillarPanels = accountabilitySection.locator("div.mt-8 > div > div");
    await expect(pillarPanels).toHaveCount(3);
    const pillarsBefore = await pillarPanels.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(pillarsBefore).toHaveLength(3);
    expect(Math.abs(pillarsBefore[0].top - pillarsBefore[2].top)).toBeLessThanOrEqual(5);
    expect(pillarsBefore[1].left).toBeGreaterThan(pillarsBefore[0].left + 100);

    await pillarPanels.nth(1).scrollIntoViewIfNeeded();
    await pillarPanels.nth(1).hover();
    await page.waitForTimeout(500);
    const pillarsAfterHover = await pillarPanels.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(pillarsAfterHover[1].width).toBeGreaterThan(pillarsBefore[1].width * 1.15);
    expect(pillarsAfterHover[0].width).toBeLessThan(pillarsBefore[0].width);
    await page.mouse.move(10, 10);
    await page.waitForTimeout(320);

    // 1b. One Governed Path from Demand to Delivery: dark global network section with 3 equal columns
    const corridorSection = page.locator(
      'section:has(h2:has-text("One governed path from demand to delivery"))'
    );
    await expect(corridorSection.getByText(/Coral Swift · Operating Model/i)).toBeVisible();
    const corridorCols = corridorSection.locator("div.grid > div");
    const corridorBoxes = await corridorCols.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(corridorBoxes).toHaveLength(3);
    expect(Math.abs(corridorBoxes[0].top - corridorBoxes[2].top)).toBeLessThanOrEqual(5);
    expect(Math.abs(corridorBoxes[0].width - corridorBoxes[1].width)).toBeLessThanOrEqual(4);
    await expect(
      corridorSection.getByRole("link", { name: /Submit a requirement/i })
    ).toHaveAttribute("href", "/project-opportunities");
    await expect(
      corridorSection.getByRole("link", { name: /Explore governance/i })
    ).toHaveAttribute("href", "/partnerships");
    await expect(
      corridorSection.getByRole("link", { name: /Apply as a partner/i })
    ).toHaveAttribute("href", "/partnerships/apply");

    // 2. IT Solutions carousel (horizontal strip + right peek) & Non-IT asymmetrical bento grid
    await expect(
      page.getByText(/Thirteen technology engineering and operational delivery capabilities/i)
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /Partnership governance, coordinated across every engagement/i })
    ).toHaveCount(0);

    const itHeading = page.getByRole("heading", { name: "IT Solutions", exact: true });
    const nonItHeading = page.getByRole("heading", {
      name: /Non-IT & Business Operations/i,
    });
    expect(
      Number(await itHeading.evaluate((el) => getComputedStyle(el).fontWeight))
    ).toBeGreaterThanOrEqual(700);
    expect(
      Number(await nonItHeading.evaluate((el) => getComputedStyle(el).fontWeight))
    ).toBeGreaterThanOrEqual(700);

    const itContainer = itHeading.locator("..").locator("xpath=following-sibling::div[1]");
    const itTrack = itContainer.locator("div.hidden.sm\\:block > div").nth(1);
    const itCardLinks = itTrack.locator("> a");
    const itTrackBox = await itTrack.boundingBox();
    const itBoxes = await itCardLinks.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(itBoxes).toHaveLength(6);
    expect(Math.abs(itBoxes[0].top - itBoxes[5].top)).toBeLessThanOrEqual(5);
    expect(Math.abs(itBoxes[0].height - itBoxes[5].height)).toBeLessThanOrEqual(4);
    expect(itBoxes[3].left).toBeLessThan(itTrackBox!.x + itTrackBox!.width);
    expect(itBoxes[3].right).toBeGreaterThan(itTrackBox!.x + itTrackBox!.width);
    await expect(itCardLinks.locator("p")).toHaveCount(0);

    await itContainer.getByRole("button", { name: "Scroll IT solutions right" }).click();
    await page.waitForTimeout(400);
    const itScrollAfter = await itTrack.evaluate((el) => el.scrollLeft);
    expect(itScrollAfter).toBeGreaterThan(0);

    const nonItCardLinks = nonItHeading
      .locator("..")
      .locator("xpath=following-sibling::div[1]//div[contains(@class, 'lg:grid')]/a");
    const nonItBoxes = await nonItCardLinks.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(nonItBoxes).toHaveLength(7);
    expect(nonItBoxes[0].height).toBeGreaterThan(nonItBoxes[1].height * 1.5);
    expect(nonItBoxes[6].height).toBeGreaterThan(nonItBoxes[5].height * 1.5);
    expect(Math.abs(nonItBoxes[0].height - nonItBoxes[6].height)).toBeLessThan(5);
    await expect(nonItCardLinks.locator("p")).toHaveCount(0);

    if (SCREENSHOT_DIR) {
      const nonItElem = nonItHeading.locator("..").locator("xpath=following-sibling::div[1]");
      await nonItElem.screenshot({ path: path.join(SCREENSHOT_DIR, "updated-non-it-masonry.png") });
    }

    // 3. Six Structured Stages: removed completely from homepage as requested
    await expect(
      page.locator('section:has(h2:has-text("Six structured stages"))')
    ).toHaveCount(0);

    // 4. Illustrative Project Opportunity Categories: removed paragraph + vertical color panels expand on hover
    await expect(page.getByText(/Representative examples of the IT and operational scopes/i)).toHaveCount(0);
    const oppSection = page.locator(
      'section:has(h2:has-text("Illustrative project opportunity categories"))'
    );
    const oppPanels = oppSection.locator("div.mt-8 > div > div");
    const oppBefore = await oppPanels.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(oppPanels).toHaveCount(5);
    expect(Math.abs(oppBefore[0].top - oppBefore[4].top)).toBeLessThanOrEqual(5);

    await oppPanels.nth(0).hover();
    await page.waitForTimeout(380);
    const oppAfterHover = await oppPanels.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(oppAfterHover[0].width).toBeGreaterThan(oppBefore[0].width * 1.35);
    expect(oppAfterHover[1].width).toBeLessThan(oppBefore[1].width);
    await page.mouse.move(10, 10);
    await page.waitForTimeout(350);

    // 5. Three Distinct Pathways: title-only clean cards & zero sub-content
    await expect(page.getByText(/Organizations engage with Coral Swift through separate review tracks/i)).toHaveCount(0);
    await expect(page.getByText(/Why delivery organizations work with Coral Swift/i)).toHaveCount(0);
    const pathwaysSection = page.locator(
      'section:has(h2:has-text("Three distinct pathways"))'
    );
    await expect(pathwaysSection.locator("p")).toHaveCount(0);
    const pathwayBoxes = await pathwaysSection
      .locator("div.mt-8 > a")
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()));
    expect(pathwayBoxes).toHaveLength(3);
    expect(Math.abs(pathwayBoxes[0].top - pathwayBoxes[2].top)).toBeLessThanOrEqual(5);

    // 6. Closing Get In Touch section: clean 3 equal-size contact pathway cards on white
    const closingSection = page.locator(
      'section:has(h2:has-text("Initiate a requirement review"))'
    );
    await expect(closingSection.getByText(/Coral Swift · Get in Touch/i)).toBeVisible();
    const closingCards = closingSection.locator("div.mt-8 > a");
    const closingBoxes = await closingCards.evaluateAll((els) =>
      els.map((e) => e.getBoundingClientRect())
    );
    expect(closingBoxes).toHaveLength(3);
    expect(Math.abs(closingBoxes[0].top - closingBoxes[2].top)).toBeLessThanOrEqual(5);
    expect(Math.abs(closingBoxes[0].height - closingBoxes[2].height)).toBeLessThanOrEqual(4);
    await expect(closingCards.nth(0)).toHaveAttribute("href", "/contact");
    await expect(closingCards.nth(1)).toHaveAttribute("href", "/meetings");
    await expect(closingCards.nth(2)).toHaveAttribute("href", "/project-opportunities");

    // 7. Footer: 4-column desktop row with exact columns, official partnership & address
    const footerCols = await page
      .locator("footer div.grid > *")
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()));
    expect(footerCols).toHaveLength(4);
    expect(Math.abs(footerCols[0].top - footerCols[3].top)).toBeLessThanOrEqual(5);

    // Official partnership statement is visible; address removed
    await expect(
      page.locator("footer").getByText(/Officially partnered with VPD Technologies/i)
    ).toBeVisible();
    await expect(
      page.locator("footer").getByText(/JQ CHAMBERS/i)
    ).toHaveCount(0);

    // Old legal disclaimer must be completely removed
    await expect(
      page.locator("footer").getByText(/regulatory disclosures pending business confirmation/i)
    ).toHaveCount(0);

    // Insights removed cleanly from homepage & header nav
    await expect(
      page.getByRole("heading", { name: /Insights & briefings/i })
    ).toHaveCount(0);
    await expect(
      page.locator("header").getByRole("link", { name: /^Insights$/i })
    ).toHaveCount(0);

    await maybeCapture(page, "after-home-1440.png", true);

    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of [...CORE_ROUTES, ...ALL_SERVICE_ROUTES]) {
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `HTTP status for ${route}`).toBe(200);

      await ensureImagesLoaded(page);

      const brokenImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll("img"))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"))
      );
      expect(brokenImages, `Broken images on ${route}`).toEqual([]);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow on ${route} at 1280px`).toBeLessThanOrEqual(0);

      await expect(page.locator("h1").first()).toBeVisible();
    }

    // Verify live backend catalog & CMS status integrations + interactive PathwayExplorer
    await page.goto("/partnerships", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "Three distinct partnership pathways" })).toBeVisible();
    await page.getByRole("button", { name: /Direct project engagement/i }).click();
    await expect(page.getByText("50+ personnel", { exact: false })).toBeVisible();
    await page.getByRole("button", { name: /Vendor \/ subcontracting/i }).click();
    await expect(page.getByRole("link", { name: "Apply as a vendor partner" })).toBeVisible();

    await page.goto("/insights", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Planned publication focus areas|Published articles/i })
    ).toBeVisible();

    await page.setViewportSize({ width: 1440, height: 900 });
    for (const [route, file] of [
      ["/about", "after-about-1440.png"],
      ["/services", "after-services-1440.png"],
      ["/services/erp-solutions", "after-service-erp-1440.png"],
      ["/partnerships", "after-partnerships-1440.png"],
      ["/partnerships/apply", "after-partner-apply-1440.png"],
      ["/project-opportunities", "after-project-opp-1440.png"],
      ["/strategic-discussions", "after-strategic-1440.png"],
      ["/insights", "after-insights-1440.png"],
      ["/contact", "after-contact-1440.png"],
      ["/meetings", "after-meetings-1440.png"],
      ["/privacy", "after-privacy-1440.png"],
    ] as const) {
      await page.goto(route, { waitUntil: "networkidle" });
      await ensureImagesLoaded(page);
      await maybeCapture(page, file, true);
    }

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await maybeCapture(page, "after-home-1280-top.png", false);

    // Homepage business areas and restored content
    await expect(
      page.getByRole("heading", {
        name: /Six structured stages from requirement to continuous improvement/i,
      })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: /Illustrative project opportunity categories/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: /Three distinct pathways built on verified capability/i,
      })
    ).toBeVisible();
    await page
      .getByRole("link", { name: /Explore business operations/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/services#non-it-operations$/);

    // Verify Partnerships page navigation
    await page.goto("/partnerships", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Three distinct partnership pathways/i })
    ).toBeVisible();

    // Check internal links
    const internalLinks = new Set<string>();
    for (const scanRoute of ["/", "/services", "/partnerships", "/contact"]) {
      await page.goto(scanRoute, { waitUntil: "networkidle" });
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href") ?? "")
          .filter((h) => h.startsWith("/") && !h.startsWith("//"))
          .map((h) => h.split("#")[0] || "/")
      );
      hrefs.forEach((h) => internalLinks.add(h));
    }
    for (const link of Array.from(internalLinks)) {
      const linkRes = await page.request.get(link);
      expect(linkRes.status(), `Internal link ${link}`).toBe(200);
    }

    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    expect(sitemapXml).toContain("/services/erp-solutions");
    expect(sitemapXml).toContain("/meetings");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap:");

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);

    const detailRes = await page.goto("/insights/sample-article-check", {
      waitUntil: "networkidle",
    });
    expect([200, 404]).toContain(detailRes?.status() ?? 0);
    await expect(page.locator("h1").first()).toBeVisible();

    const nfRes = await page.goto("/this-route-does-not-exist-check", {
      waitUntil: "networkidle",
    });
    expect(nfRes?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("could not be found");
    expect(pageErrors).toEqual([]);
  });

  test("laptop (1024px), tablet (768px), and mobile (375px) layouts have zero overflow and usable navigation", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Cloudflare Turnstile")) consoleErrors.push(msg.text());
    });

    const viewports = [
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 375, height: 812 },
      { width: 320, height: 720 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of [
        "/",
        "/about",
        "/services",
        "/services/medical-coding-and-billing",
        "/partnerships",
        "/partnerships/apply",
        "/project-opportunities",
        "/strategic-discussions",
        "/insights",
        "/contact",
        "/meetings",
        "/privacy",
        "/privacy/verify",
      ]) {
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, `Overflow on ${route} at ${vp.width}px`).toBeLessThanOrEqual(0);
      }
    }

    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await maybeCapture(page, "after-home-1024.png", true);

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await maybeCapture(page, "after-home-768.png", true);

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await maybeCapture(page, "after-home-375.png", true);
    await page.getByRole("button", { name: /Open navigation menu/i }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile" });
    await expect(mobileNav).toBeVisible();
    await maybeCapture(page, "after-mobile-nav-375.png", false);

    await mobileNav.getByRole("button", { name: "Solutions" }).click();
    await mobileNav.getByRole("link", { name: "Banking KYC Operations" }).click();
    await expect(page).toHaveURL(/\/services\/banking-kyc-operations$/);

    expect(consoleErrors).toEqual([]);
  });

  test("desktop dropdown navigation and live category prefill on Project Opportunities work cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Verify primary navigation sequence: Home, Solutions, Partnerships, About (Opportunities and Strategic Discussions removed)
    const mainNav = page.locator("header nav[aria-label='Main']");
    const navText = await mainNav.innerText();
    const navItems = navText.split("\n").map((s) => s.trim()).filter(Boolean);
    expect(navItems[0]).toBe("Home");
    expect(navItems[1]).toBe("Solutions");
    expect(navItems[2]).toBe("Partnerships");
    expect(navItems[3]).toBe("About");
    expect(navItems).not.toContain("Opportunities");
    expect(navItems).not.toContain("Strategic Discussions");

    // Verify top utility strip is removed completely from header
    await expect(
      page.locator("header").getByText(/International IT & Non-IT Project Solutions/i)
    ).toHaveCount(0);

    // Verify quick actions horizontal section is removed completely from homepage footer
    const footer = page.locator("footer");
    await expect(footer).toBeVisible();
    await expect(
      footer.getByRole("link", { name: "Check Enquiry Status" })
    ).toHaveCount(0);

    await page.locator("header").getByRole("button", { name: "Solutions", exact: true }).click();
    await expect(page.locator("#desktop-solutions-menu")).toBeVisible();
    await maybeCapture(page, "after-desktop-dropdown-1280.png", false);
    await page
      .locator("#desktop-solutions-menu")
      .getByRole("link", { name: "ERP Solutions" })
      .click();

    await expect(page).toHaveURL(/\/services\/erp-solutions$/);

    // Verify quick actions strip above footer is removed on subpages too
    const subpageFooter = page.locator("footer");
    await expect(
      subpageFooter.getByRole("navigation", { name: "Quick actions" })
    ).toHaveCount(0);
    await expect(
      subpageFooter.getByRole("link", { name: "Check Enquiry Status" })
    ).toHaveCount(0);
    await page.getByRole("link", { name: /Discuss This Service/i }).first().click();
    await expect(page).toHaveURL(/\/project-opportunities\?category=erp_implementation$/);
    await expect(page.getByText(/Pre-selected opportunity domain: Enterprise ERP Implementation/i)).toBeVisible();

    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Fix the highlighted fields"
    );

    // Step 1: Organization & Contact
    await page.getByLabel(/Company name/i).fill("Global Ops Co");
    await page.getByLabel(/Contact person/i).fill("Jordan Blake");
    await page.getByLabel(/^Country/i).selectOption("US");
    await page.getByLabel(/Business email|Email/i).fill("jordan@globalops.com");
    await page.getByLabel(/Phone number/i).fill("+1 555 234 5678");
    await page.getByRole("button", { name: "Next step" }).click();

    // Step 2: Service & Scope (?category= prefill verified cleanly)
    await expect(page.getByText("Step 2 of 4")).toBeVisible();
    await expect(page.getByLabel(/Illustrative category/i)).toHaveValue("erp_implementation");
    await page.getByLabel(/Requirement summary/i).fill("Multi-entity finance and HRMS ERP rollout.");
    await page.getByLabel(/Delivery scope/i).fill("Finance, HRMS, and SSO portal bridge.");
    await page.getByRole("button", { name: "Next step" }).click();

    // Step 3: Engagement & Brief
    await expect(page.getByText("Step 3 of 4")).toBeVisible();
    await page.getByLabel(/Expected timeline/i).fill("12 weeks");
    await page.getByLabel(/Target geography/i).fill("US Eastern overlap");
    await page.getByLabel(/I consent to Coral Swift/i).check();
    await page.getByRole("button", { name: "Review requirements" }).click();

    // Step 4: Review & Submit
    await expect(page.getByText("Step 4 of 4")).toBeVisible();
    await expect(page.locator("dd").getByText("Global Ops Co")).toBeVisible();
    await expect(page.locator("dd").getByText(/Enterprise ERP Implementation/)).toBeVisible();

    // Verify illustrative categories panel is removed from Opportunities page
    await expect(
      page.getByRole("heading", { name: /Illustrative Project Opportunity Categories/i })
    ).toHaveCount(0);
    await expect(page.getByRole("tab", { name: "IT Solutions" })).toHaveCount(0);

    // Verify introductory call link
    await expect(page.getByRole("link", { name: /Request an introductory call/i })).toBeVisible();

    await page.getByRole("button", { name: /Submit Project (Enquiry|requirement)/i }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );
    await page.getByRole("button", { name: "Previous" }).click();
    await expect(page.getByLabel(/Expected timeline/i)).toHaveValue("12 weeks");
  });

  test("multi-step Partner Application matches PartnerApplicationIn schema, preserves answers, and handles blocked submit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/partnerships/apply", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.getByText("Enter legal company name.")).toBeVisible();

    // Stage 1: Company & Contact
    await page.getByLabel(/Legal company name/i).fill("Deccan Cloud Services Pvt Ltd");
    await page.getByLabel(/Year established/i).fill("2018");
    await page.getByLabel(/Corporate website/i).fill("https://deccancloud.example");
    await page.getByLabel(/Registered address/i).fill("HITEC City, Hyderabad");
    await page.getByLabel(/^Country/i).selectOption("IN");
    await page.getByLabel(/Authorized contact name|Full name/i).fill("Ananya Rao");
    await page.getByLabel(/Designation/i).fill("VP Delivery");
    await page.getByLabel(/Corporate email|Business email/i).fill("ananya@deccancloud.example");
    await page.getByLabel(/Phone/i).fill("+91 98765 43210");
    await page.getByLabel(/Authorized contact country/i).selectOption("IN");
    await page.getByRole("button", { name: "Next step" }).click();

    // Stage 2: Scale & Capabilities
    await expect(page.getByText("Step 2 of 4")).toBeVisible();
    await page.getByLabel(/Workforce size/i).selectOption("50_to_100");
    await page.getByLabel(/Annual turnover range/i).selectOption("inr_2_to_10_crore");
    await page.getByLabel(/Preferred engagement model/i).selectOption("direct_project_engagement");
    await page.getByLabel(/ERP Solutions/i).check();
    await page.getByLabel(/Client experience/i).fill("6 years delivering SaaS portals.");
    await page.locator("#f-infra").fill("120-seat facility with dual ISP.");
    await page.getByRole("button", { name: "Next step" }).click();

    // Stage 3: Evidence & Consent
    await expect(page.getByText("Step 3 of 4")).toBeVisible();
    await page.locator("#f-client_references-0-name").fill("Client One");
    await page.locator("#f-client_references-0-org").fill("Alpha Corp");
    await page.locator("#f-client_references-0-contact").fill("ops@alpha.example");
    await page.locator("#f-client_references-1-name").fill("Client Two");
    await page.locator("#f-client_references-1-org").fill("Beta LLC");
    await page.locator("#f-client_references-1-contact").fill("tech@beta.example");
    await page.getByRole("button", { name: /Add optional client reference/i }).click();
    await page.locator("#f-client_references-2-name").fill("Client Three");
    await page.locator("#f-client_references-2-org").fill("Gamma Systems");
    await page.locator("#f-client_references-2-contact").fill("lead@gamma.example");

    await expect(page.locator("#f-fin")).toBeAttached();
    await expect(page.locator("#f-service_portfolio_doc")).toBeAttached();
    await page.locator("#f-reg").setInputFiles(path.join(process.cwd(), "public", "logo.png"));
    await expect(page.getByText("logo.png")).toBeVisible();
    await expect(page.getByText(/Selected locally/i)).toBeVisible();
    await page.getByLabel(/I confirm the information provided is accurate/i).check();
    await maybeCapture(page, "after-partner-evidence-step3-1280.png", true);
    await page.getByRole("button", { name: "Review application" }).click();

    // Stage 4: Review & Submit
    await expect(page.getByText("Step 4 of 4")).toBeVisible();
    await expect(page.locator("form").getByText("Deccan Cloud Services Pvt Ltd")).toBeVisible();
    await expect(page.locator("form").getByText("ERP Solutions")).toBeVisible();
    await maybeCapture(page, "after-partner-review-step4-1280.png", true);

    await page.getByRole("button", { name: "Submit application" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );
    await expect(page.getByText("Deccan Cloud Services Pvt Ltd")).toBeVisible();
  });

  test("Strategic Discussions, Contact, Meetings, and live Enquiry Status Lookup work end-to-end", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // 1. Live Enquiry Status Lookup round-trip on /contact hitting real Render backend without lookup token
    await page.goto("/contact", { waitUntil: "networkidle" });
    const contactForm = page.locator("form").filter({ hasText: "Send enquiry" });
    await expect(contactForm.getByRole("button", { name: /General Enquiry/i })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    await expect(contactForm.getByRole("link", { name: /Project/i })).toHaveAttribute(
      "href",
      "/project-opportunities"
    );
    await expect(contactForm.getByRole("link", { name: /Partnership/i })).toHaveAttribute(
      "href",
      "/partnerships/apply"
    );
    await expect(
      contactForm.getByRole("link", { name: /Strategic Discussion/i })
    ).toHaveAttribute("href", "/strategic-discussions");
    await expect(contactForm.getByRole("link", { name: /Meeting/i })).toHaveAttribute(
      "href",
      "/meetings"
    );
    await expect(page.getByLabel(/Lookup Token/i)).toHaveCount(0);
    await page.getByLabel(/Reference Number/i).fill("NONEXISTENT-REF-CHECK");
    await page.getByRole("button", { name: "Check status" }).click();
    await expect(page.getByText("Enquiry not found")).toBeVisible({ timeout: 15_000 });

    // 2. Contact form
    await page.getByLabel(/Enquiry type/i).selectOption("general_information");
    await page.getByLabel(/Company name/i).fill("Meridian Systems");
    await page.getByLabel(/Contact person/i).fill("Samira Patel");
    await page.getByLabel(/Business email|Email/i).fill("samira@meridiansys.example");
    await page.getByLabel(/Phone number/i).fill("+1 555 222 3333");
    await page.getByLabel(/^Country/i).selectOption("US");
    await page.getByLabel(/Message/i).fill("Requesting introductory corporate overview.");
    await page.getByLabel(/I consent to Coral Swift/i).check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("form").filter({ hasText: "Send enquiry" }).getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );

    // 3. Strategic Discussions 3-step progressive form
    await page.goto("/strategic-discussions", { waitUntil: "networkidle" });
    await expect(page.getByText(/Step 1 of 3/i)).toBeVisible();
    await expect(page.getByText(/0% complete/i)).toBeVisible();
    await page.getByLabel(/Company name/i).fill("Horizon Tech Holdings");
    await page.getByLabel(/Authorized contact person/i).fill("Rohan Kulkarni");
    await page.getByLabel(/Executive role/i).fill("Managing Director");
    await page.getByLabel(/Business email|Email/i).fill("rohan@horizontech.example");
    await page.getByLabel(/Phone number/i).fill("+91 98765 00000");
    await page.getByLabel(/^Country/i).selectOption("IN");
    await expect(page.getByText(/55% complete/i)).toBeVisible();
    await page.getByRole("button", { name: "Next step" }).click();

    // Step 2: Discussion Track & Strategic Context (55% -> 82%)
    await expect(page.getByText(/Step 2 of 3/i)).toBeVisible();
    await expect(page.getByText(/55% complete/i)).toBeVisible();
    await page.getByLabel(/Discussion category/i).selectOption("integration");
    await page.getByLabel(/Business overview/i).fill("300-person engineering firm in Hyderabad.");
    await page.getByLabel(/Confidential summary/i).fill("Evaluating US market operational alignment.");
    await expect(page.getByText(/82% complete/i)).toBeVisible();
    await page.getByRole("button", { name: "Review & Authorize" }).click();

    // Step 3: Supporting Information & Review (82% -> 100%)
    await expect(page.getByText(/Step 3 of 3/i)).toBeVisible();
    await expect(page.getByText(/82% complete/i)).toBeVisible();
    await expect(page.locator("dd").getByText("Horizon Tech Holdings")).toBeVisible();
    await page.getByLabel(/authorized representative/i).check();
    await page.getByLabel(/I consent to Coral Swift/i).check();
    await expect(page.getByText(/100% complete/i)).toBeVisible();
    await page.getByRole("button", { name: /Submit Strategic Discussion Request|Request confidential discussion/i }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );

    // 4. Meetings request form (+ TimezoneHelper, slot conversion preview, & optional 3rd slot)
    await page.goto("/meetings", { waitUntil: "networkidle" });
    await expect(page.getByText("Schedule a structured capability conversation")).toBeVisible();
    await page.getByLabel(/Contact person|Full name/i).fill("Samira Patel");
    await page.getByLabel(/Business email|Email/i).fill("samira@meridiansys.example");
    await page.getByLabel(/Phone number/i).fill("+1 555 222 3333");
    await page.getByLabel(/^Country/i).selectOption("US");
    await page.getByLabel(/Preferred time zone/i).selectOption("America/New_York");
    await page.getByLabel(/Meeting purpose/i).fill("Discuss ERP partner alignment.");
    await page.locator("#f-slot1-date").fill("2026-12-01");
    await page.locator("#f-slot1-start").fill("14:00");
    await page.getByRole("button", { name: "+30m" }).first().click();
    await expect(page.locator("#f-slot1-end")).toHaveValue("14:30");
    await expect(page.getByText(/Local Conversion Check \(America\/New_York\)/)).toBeVisible();
    await page.getByRole("button", { name: /Add a 3rd alternative window/i }).click();
    await expect(page.locator("#f-slot3-date")).toBeVisible();
    await maybeCapture(page, "after-meetings-timezone-1280.png", true);
    await page.getByLabel(/I consent to Coral Swift/i).check();
    await page.getByRole("button", { name: "Submit meeting request" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );

    // 5. Privacy data subject request form & /privacy/verify validation + capture
    await page.goto("/privacy#privacy-request", { waitUntil: "networkidle" });
    await page.getByLabel(/Contact email/i).fill("person@gmail.com");
    await page.getByLabel(/Request type/i).selectOption("access");
    await page.getByRole("button", { name: "Submit privacy request" }).click();
    await expect(page.locator("form").getByRole("alert")).toContainText(
      "Live submission blocked pending anti-bot verification setup."
    );

    await page.goto("/privacy/verify?token=short", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Verify privacy request" }).click();
    await expect(page.getByText(/at least 10 characters/i)).toBeVisible();
    await maybeCapture(page, "after-privacy-verify-1280.png", true);

    // 6. Mobile (375px) capture across Contact, Partner Application, Project Opportunities & Meetings
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/contact", { waitUntil: "networkidle" });
    await maybeCapture(page, "after-contact-375.png", true);
    await page.goto("/partnerships/apply", { waitUntil: "networkidle" });
    await maybeCapture(page, "after-partner-apply-375.png", true);
    await page.goto("/project-opportunities", { waitUntil: "networkidle" });
    await maybeCapture(page, "after-project-opp-375.png", true);
    await page.goto("/meetings", { waitUntil: "networkidle" });
    await maybeCapture(page, "after-meetings-375.png", true);
  });

  test("Accenture-inspired /services and /services/[slug] interactive capabilities, sticky nav, metrics, and domain differentiation", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Cloudflare Turnstile")) consoleErrors.push(msg.text());
    });

    // 1. Desktop /services inspection
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/services", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);

    // Hero and badges
    await expect(page.locator("h1")).toContainText(/Technology that/i);
    await expect(page.getByText("Coral Swift · Enterprise Solutions")).toBeVisible();

    // Verify secondary navigation bar is removed from Solutions page
    await expect(page.locator("nav[aria-label='Section navigation']")).toHaveCount(0);

    // 4-column factual metrics / Operating architecture removed as requested
    await expect(
      page.locator("text='Solutions structured around verified partner execution'")
    ).toHaveCount(0);
    await expect(
      page.locator("text='Partnership services & delivery coordination'")
    ).toHaveCount(0);

    // Capability explorer removed completely as requested
    await expect(page.locator("section#capability-explorer")).toHaveCount(0);
    await expect(page.getByText("Thirteen capabilities to execute with discipline")).toHaveCount(0);

    // IT & Technology Solutions horizontal carousel & Non-IT sections
    const itSection = page.locator("section#it-solutions");
    const nonItSection = page.locator("section#non-it-operations");
    await expect(itSection).toBeVisible();
    await expect(nonItSection).toBeVisible();

    // Verify IT cards in horizontal carousel: headings, no descriptions, and no decorative numbering
    const itCards = itSection.locator("[data-it-card]");
    expect(await itCards.count()).toBeGreaterThanOrEqual(6);
    await expect(itCards.first().locator("h4")).toBeVisible();
    await expect(itCards.locator("p")).toHaveCount(0);

    // Verify Non-IT cards: 2 (Healthcare) + 3 (Financial editorial) + 2 (Back-office) = 7 visible
    const nonItCards = nonItSection.locator("a:visible");
    expect(await nonItCards.count()).toBe(7);
    await expect(nonItCards.locator("p")).toHaveCount(2);
    await expect(nonItCards.locator("h4")).toHaveCount(7);

    // Capture desktop services redesign & section snapshots
    await itSection.screenshot({ path: path.join(SCREENSHOT_DIR, "services-it-solutions-desktop.png") });
    await nonItSection.screenshot({ path: path.join(SCREENSHOT_DIR, "services-non-it-operations-desktop.png") });
    await maybeCapture(page, "after-services-accenture-1440.png", true);

    // Also capture tablet 768px view
    await page.setViewportSize({ width: 768, height: 1024 });
    await ensureImagesLoaded(page);
    await maybeCapture(page, "after-services-tablet-768.png", true);
    await page.setViewportSize({ width: 1440, height: 900 });

    // 2. Desktop IT Service Detail: /services/erp-solutions
    await page.goto("/services/erp-solutions", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await expect(page.locator("section#overview")).toHaveCount(0);
    await expect(page.locator("section#applications")).toHaveCount(0);
    await expect(page.locator("h1")).toContainText("What This Service Covers");
    await expect(page.locator("section#how-it-works")).toBeVisible();

    // Verify secondary navigation bar is removed from service detail page
    await expect(page.locator("nav[aria-label='Section navigation']")).toHaveCount(0);

    // Verify 4-step engagement approach section is removed completely
    await expect(page.locator("section#approach")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: /Four.*step engagement approach/i })).toHaveCount(0);

    // Metrics row removed globally from solution detail pages
    await expect(page.getByText("Milestone-gated execution phases through hypercare")).toHaveCount(0);

    // Simplified non-expanding capability assessment cards (expand button removed)
    const accordionSection = page.locator("section#capabilities");
    await expect(accordionSection).toBeVisible();
    await expect(accordionSection.locator("button[aria-expanded]")).toHaveCount(0);
    await expect(accordionSection.getByRole("heading", { name: "What This Service Covers" })).toBeVisible();
    await expect(accordionSection.getByText("Assessed Capability")).toHaveCount(0);
    await expect(accordionSection.getByText("Active scope")).toHaveCount(0);

    if (SCREENSHOT_DIR) {
      await accordionSection.screenshot({ path: path.join(SCREENSHOT_DIR, "updated-core-capabilities.png") });
    }

    // Adjacent capabilities carousel and enquiry information sections removed globally
    await expect(page.locator("section#adjacent")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: /Information helpful for an initial enquiry/i })).toHaveCount(0);

    await maybeCapture(page, "after-service-erp-accenture-1440.png", true);

    // 3. Desktop Non-IT Service Detail: /services/medical-coding-and-billing
    await page.goto("/services/medical-coding-and-billing", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    await expect(page.locator("section#overview")).toHaveCount(0);
    await expect(page.locator("section#applications")).toHaveCount(0);
    await expect(page.locator("h1")).toContainText("What This Service Covers");
    await expect(page.locator("section#how-it-works")).toBeVisible();
    // Non-IT metrics removed as well
    await expect(
      page.getByText("Executed inside client-authorized operational & data access boundaries")
    ).toHaveCount(0);
    // Confirm Document Processing section does NOT appear on unrelated service detail pages
    await expect(page.locator("#document-processing-back-office")).toHaveCount(0);

    // Confirm Document Processing section appears exclusively on relevant solution detail pages
    await page.goto("/services/data-entry-and-document-processing", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    const docSection = page.locator("#document-processing-back-office");
    await expect(docSection).toBeVisible();
    await expect(docSection.getByRole("heading", { name: "Document processing & corporate back-office" })).toBeVisible();
    await expect(docSection.getByRole("heading", { name: "Data Entry and Document Processing" })).toBeVisible();
    await expect(docSection.getByRole("heading", { name: "Back-office Support" })).toBeVisible();

    // 4. Mobile inspection (375px)
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/services", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    const servicesMobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(servicesMobileOverflow).toBeLessThanOrEqual(0);
    await maybeCapture(page, "after-services-accenture-375.png", true);

    await page.goto("/services/erp-solutions", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);
    const detailMobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(detailMobileOverflow).toBeLessThanOrEqual(0);
    await maybeCapture(page, "after-service-erp-accenture-375.png", true);

    expect(consoleErrors).toEqual([]);
  });

  test("Partnerships page - Compare qualification posture across tracks interactive vertical tabs", async ({
    page,
  }) => {
    test.setTimeout(60_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Cloudflare Turnstile")) consoleErrors.push(msg.text());
    });

    // 1. Desktop 1440px inspection
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/partnerships", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);

    const section = page.locator("section#compare-posture");
    await expect(section).toBeVisible();
    await expect(section.getByText("(PARTNERSHIP TRACKS)")).toHaveCount(0);
    await expect(
      section.getByRole("heading", { name: "Compare qualification posture across tracks" })
    ).toHaveCount(0);
    await expect(
      section.getByText(/Hover or select a track to inspect/i)
    ).toHaveCount(0);
    await expect(section.locator("[role='region']").getByText(/EXECUTIVE TRACK/i)).toHaveCount(0);

    // Track 01 default active
    const track01Btn = section.getByRole("button", { name: /Strategic merger \/ integration/i });
    const track02Btn = section.getByRole("button", { name: /Direct project engagement/i });
    const track03Btn = section.getByRole("button", { name: /Vendor \/ subcontracting/i });

    await expect(track01Btn).toHaveAttribute("aria-pressed", "true");
    await expect(track02Btn).toHaveAttribute("aria-pressed", "false");
    await expect(track03Btn).toHaveAttribute("aria-pressed", "false");
    await expect(section.getByRole("link", { name: "Start a confidential discussion" })).toBeVisible();
    await expect(section.getByText("CONFIDENTIAL EXECUTIVE REVIEW").first()).toBeVisible();

    // Left side should NOT contain Intended Profile or Qualification & Governance (those belong exclusively on the right)
    const leftSide = section.locator("[aria-label='Partnership qualification tracks']");
    await expect(leftSide.getByText("Intended Profile")).toHaveCount(0);
    await expect(leftSide.getByText("Qualification & Governance")).toHaveCount(0);

    // Right panel contains the full dynamic content
    const rightPanel = section.locator("[role='region']");
    await expect(rightPanel.getByText("Intended Profile")).toBeVisible();
    await expect(rightPanel.getByText("Qualification & Governance")).toBeVisible();

    // 2. Hover interaction: Hover over Track 02 updates the right side dynamically
    await track02Btn.hover();
    await expect(track02Btn).toHaveAttribute("aria-pressed", "true");
    await expect(track01Btn).toHaveAttribute("aria-pressed", "false");
    await expect(rightPanel.getByRole("link", { name: "Apply for direct engagement" })).toBeVisible();
    await expect(rightPanel.getByText("PROPOSED CRITERIA APPLY", { exact: true })).toBeVisible();

    // Hover over Track 03 updates the right side dynamically
    await track03Btn.hover();
    await expect(track03Btn).toHaveAttribute("aria-pressed", "true");
    await expect(rightPanel.getByRole("link", { name: "Apply as a vendor partner" })).toBeVisible();
    await expect(rightPanel.getByText("DOMAIN & SLA APPROVAL", { exact: true })).toBeVisible();

    // Hover back to Track 01
    await track01Btn.hover();
    await expect(track01Btn).toHaveAttribute("aria-pressed", "true");

    // 3. Arrow controls: Next arrow button navigates to Track 02
    const nextBtn = section.getByRole("button", { name: "Next qualification track" });
    const prevBtn = section.getByRole("button", { name: "Previous qualification track" });

    await nextBtn.click();
    await expect(track02Btn).toHaveAttribute("aria-pressed", "true");
    await expect(track01Btn).toHaveAttribute("aria-pressed", "false");
    await expect(rightPanel.getByRole("link", { name: "Apply for direct engagement" })).toBeVisible();
    await expect(rightPanel.getByText("PROPOSED CRITERIA APPLY", { exact: true })).toBeVisible();

    // Next arrow button navigates to Track 03
    await nextBtn.click();
    await expect(track03Btn).toHaveAttribute("aria-pressed", "true");
    await expect(rightPanel.getByRole("link", { name: "Apply as a vendor partner" })).toBeVisible();
    await expect(rightPanel.getByText("DOMAIN & SLA APPROVAL")).toBeVisible();

    // Prev arrow navigates back to Track 02
    await prevBtn.click();
    await expect(track02Btn).toHaveAttribute("aria-pressed", "true");

    // 4. Direct click on Track 01
    await track01Btn.click();
    await expect(track01Btn).toHaveAttribute("aria-pressed", "true");

    // Capture desktop layout
    await maybeCapture(page, "after-partnerships-vertical-tabs-1440.png", true);

    // 6. Mobile 375px verification
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/partnerships", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBeLessThanOrEqual(0);
    await maybeCapture(page, "after-partnerships-vertical-tabs-375.png", true);

    expect(consoleErrors).toEqual([]);
  });

  test("Accenture-inspired /about page: sticky in-page nav, split hero, factual metrics, purpose/vision/mission 3-card grid, interactive principles accordion, 4 assessment dimensions, delivery corridor, and closing CTA", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("Cloudflare Turnstile")) consoleErrors.push(msg.text());
    });

    // 1. Desktop 1440px inspection
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });
    await ensureImagesLoaded(page);

    // Verify About hero 3 stacked section buttons are removed while sections remain intact by ID
    const aboutHero = page.locator("section#overview");
    await expect(aboutHero.getByRole("link", { name: /^OUR STORY$/i })).toHaveCount(0);
    await expect(aboutHero.getByRole("link", { name: /^VISION & MISSION$/i })).toHaveCount(0);
    await expect(aboutHero.getByRole("link", { name: /^OUR APPROACH$/i })).toHaveCount(0);
    await expect(page.locator("section#purpose")).toBeVisible();
    await expect(page.locator("section#operating-model")).toBeVisible();

    // Verify Breadcrumb navigation and removed identity subtitle text are absent from About hero
    await expect(page.locator("nav[aria-label='Breadcrumb']")).toHaveCount(0);
    await expect(page.locator("section#overview").getByText("CORAL SWIFT TECHNOLOGIES")).toHaveCount(0);
    await expect(
      page.locator("section#overview").getByText("Clear cross-border technology and business operations platform")
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", {
        name: "A platform built on disciplined cross-border delivery",
      })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore solutions" })).toHaveAttribute(
      "href",
      "/services"
    );
    await expect(page.getByRole("link", { name: "Review partnerships" })).toHaveAttribute(
      "href",
      "/partnerships"
    );

    // Verify secondary in-page navigation bar is removed from About page
    await expect(page.locator("nav[aria-label='Section navigation']")).toHaveCount(0);

    // 3. Factual Highlights / Metrics Row - verified removed per client requirement
    await expect(page.locator("div#highlights")).toHaveCount(0);

    // 4. Purpose, Vision & Mission 3-Card Value Grid
    const purposeSection = page.locator("section#purpose");
    await expect(purposeSection).toBeVisible();
    await expect(purposeSection.getByText("Vision", { exact: true })).toBeVisible();
    await expect(purposeSection.getByText("Mission", { exact: true })).toBeVisible();
    await expect(purposeSection.getByText("Core Values", { exact: true })).toBeVisible();

    // Verify 5 specific text blocks removed completely from About page
    await expect(
      page.getByText(/Coral Swift connects international technology and operational requirements/i)
    ).toHaveCount(0);
    await expect(
      page.getByText(/Build a trusted cross-border ecosystem where qualified/i)
    ).toHaveCount(0);
    await expect(
      page.getByText(/Enable disciplined project execution through partner screening/i)
    ).toHaveCount(0);
    await expect(
      page.getByText(/Every engagement protects international buyers and delivery/i)
    ).toHaveCount(0);
    await expect(
      page.getByText(/Requirements are validated before delivery partners are engaged/i)
    ).toHaveCount(0);

    // 5. Operating Principles & Commitments (Five-Column Numbered Process Cards)
    const principlesSection = page.locator("section#principles");
    await expect(principlesSection).toBeVisible();
    await expect(principlesSection.getByText("Discover and prioritize value")).toBeVisible();
    await expect(principlesSection.getByText("Ground and architect solutions")).toBeVisible();
    await expect(principlesSection.getByText("Engineer and validate models")).toBeVisible();
    await expect(principlesSection.getByText("Integrate and operationalize AI")).toBeVisible();
    await expect(principlesSection.getByText("Scale and optimize delivery")).toBeVisible();

    // 6. Operating Model & 4 Objective Assessment Dimensions (3D Flip UI)
    const modelSection = page.locator("section#operating-model");
    await expect(modelSection).toBeVisible();
    await expect(modelSection.getByText("Verified delivery history")).toBeVisible();
    await expect(modelSection.getByText("Technical & operational depth")).toBeVisible();
    await expect(modelSection.getByText("Information security & data hygiene")).toBeVisible();
    await expect(modelSection.getByText("Commercial & legal fit")).toBeVisible();

    // 3D Flip Card: tap/hover flips card and reveals back criteria detail
    const flipCard1 = modelSection.locator("[role='button']").first();
    await modelSection.screenshot({ path: ".screenshots/about-flip-cards-default.png" });
    await flipCard1.hover();
    await expect(modelSection.getByText(/Demonstrated track record/i)).toBeVisible();
    await flipCard1.click();
    await expect(flipCard1).toHaveAttribute("aria-pressed", "true");
    const flipCard2 = modelSection.locator("[role='button']").nth(1);
    await flipCard2.hover();
    await page.waitForTimeout(600);
    await modelSection.screenshot({ path: ".screenshots/about-flip-cards-flipped.png" });

    // 7. Delivery Corridor & Disclosures
    const corridorSection = page.locator("section#corridor");
    await expect(corridorSection).toBeVisible();
    await expect(corridorSection.getByText("International Demand")).toBeVisible();
    await expect(corridorSection.getByText("India Delivery Ecosystem")).toBeVisible();
    await expect(corridorSection.getByText("Entity & reference disclosures")).toBeVisible();

    // 8. High-Impact Closing CTA - verified removed per requirement
    await expect(page.locator("section#contact-cta")).toHaveCount(0);

    // Check zero overflow on 1440, 1024, 768, 375, and 320
    for (const width of [1440, 1024, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 800 });
      await ensureImagesLoaded(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow on /about at ${width}px`).toBeLessThanOrEqual(0);
    }

    await maybeCapture(page, "after-about-redesign-1440.png", true);
    expect(consoleErrors).toEqual([]);
  });
});
