import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/services",
  "/industries",
  "/industries/ecommerce-digital-retail",
  "/industries/telecom-connectivity",
  "/industries/healthcare-life-sciences",
  "/approach",
  "/about",
  "/insights",
  "/careers",
  "/contact",
  "/legal/privacy-policy",
];

test.describe("Aptivision Consultancy E2E", () => {
  test("Public routes render with 0px overflow on desktop and mobile, single H1, and canonical URL", async ({
    page,
  }) => {
    for (const route of PUBLIC_ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), `Route ${route} HTTP status`).toBe(200);

      const desktopMetrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        h1Count: document.querySelectorAll("h1").length,
        canonical: document
          .querySelector('link[rel="canonical"]')
          ?.getAttribute("href"),
      }));

      expect(
        desktopMetrics.scrollWidth,
        `Desktop overflow on ${route}`
      ).toBeLessThanOrEqual(desktopMetrics.innerWidth);
      expect(desktopMetrics.h1Count, `Single H1 on ${route}`).toBe(1);
      expect(desktopMetrics.canonical).toContain("aptivisionconsultancy.com");

      await page.setViewportSize({ width: 390, height: 844 });
      const mobileMetrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        mobileMetrics.scrollWidth,
        `Mobile overflow on ${route}`
      ).toBeLessThanOrEqual(mobileMetrics.innerWidth);
    }
  });

  test("Homepage renders complete showcase sections and loads editorial images", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    for (const phrase of [
      "Focused, Agile, and Accountable Recruitment Partner",
      "Skill-Based Intelligence, Capability Mapping & Continuous Learning",
      "Specialized & Niche IT Technologies",
      "Contact Centre & IVR",
      "Eight Core Growth Sectors & Global Capability Hubs",
      "05 / Our Values",
      "06 / Why Aptivision Consultancy",
      "07 / Life at Aptivision Consultancy",
    ]) {
      await expect(page.getByText(phrase).first()).toBeVisible();
    }

    const images = page.locator("img");
    const imgCount = await images.count();
    expect(imgCount).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < imgCount; i++) {
      const img = images.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(
          async () =>
            img.evaluate(
              (el) =>
                (el as HTMLImageElement).complete &&
                (el as HTMLImageElement).naturalWidth > 0
            ),
          { timeout: 5_000 }
        )
        .toBe(true);
    }

    await expect(
      page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Careers" })
    ).toBeVisible();

    await page.getByRole("tab", { name: "Enterprise ERP & CRM" }).click();
    await expect(page.getByRole("link", { name: /Source SAP Talent/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Contact Centre & IVR" })).toHaveCount(0);
    await page.getByRole("tab", { name: "All 8 Practices" }).click();
    await expect(page.getByRole("heading", { name: "Contact Centre & IVR" })).toBeVisible();

    await page.getByRole("link", { name: /Source SAP Talent/i }).click();
    await expect(page).toHaveURL(/\/contact\?intent=TALENT_ACQUISITION&tech=SAP/);
    await expect(page.locator("#projectScope")).toHaveValue(/Target technology stack: SAP\./);
  });

  test("Admin routes enforce authentication", async ({ page, request }) => {
    const apiRes = await request.get("/api/admin/jobs");
    expect(apiRes.status()).toBe(401);

    await page.goto("/admin/careers");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("2-Step B2B Consultation Wizard submits and persists enquiry", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/contact", { waitUntil: "networkidle" });

    // Step 1: Fill project scope and continue
    await page
      .locator("#projectScope")
      .fill("Hiring 15 platform and security engineers for our Hyderabad GCC.");
    await page.getByRole("button", { name: /Continue to Contact Details/i }).click();

    // Step 2: Fill corporate details
    await page.locator("#fullName").fill("Ananya Rao");
    await page.locator("#workEmail").fill("ananya@enterprise-corp.com");
    await page.locator("#companyName").fill("Enterprise Corp India");
    await page
      .getByLabel(/I consent to Aptivision Consultancy processing my enquiry/i)
      .check();

    await page.locator('button[type="submit"]').click();
    await expect(page.getByText(/Consultation Request Logged/i)).toBeVisible({
      timeout: 15_000,
    });
  });

  test("Admin login -> Publish vacancy -> Public apply -> Download & DPDP anonymize -> Archive", async ({
    page,
  }) => {
    const adminEmail =
      process.env.E2E_ADMIN_EMAIL || "Rakshith@aptivisiontechnologies.com";
    const adminPassword = process.env.E2E_ADMIN_PASSWORD;
    if (!adminPassword) {
      throw new Error("E2E_ADMIN_PASSWORD must be set for E2E admin workflow.");
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/admin/login", { waitUntil: "networkidle" });
    await page.locator("#admin-email").fill(adminEmail);
    await page.locator("#admin-password").fill(adminPassword);
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page).toHaveURL(/\/admin$/, { timeout: 15_000 });

    // Create & publish internal vacancy
    const uniqueSlug = `e2e-talent-partner-${Date.now()}`;
    await page.goto("/admin/careers/new");
    await page.locator("#job-title").fill("E2E Senior Talent Partner");
    await page.locator("#job-slug").fill(uniqueSlug);
    await page
      .locator("#job-summary")
      .fill("Lead senior technology search mandates across India.");
    await page
      .locator("#job-description")
      .fill("Partner with engineering leaders to deliver structured shortlists.");
    await page
      .locator("#job-requirements")
      .fill("5+ years technical search and stakeholder management.");
    await page.getByRole("button", { name: "Publish Vacancy" }).click();
    await expect(page).toHaveURL(/\/admin\/careers$/, { timeout: 15_000 });

    // Public candidate applies to published vacancy
    await page.goto(`/careers/${uniqueSlug}`, { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toContainText("E2E Senior Talent Partner");

    await page.locator("#apply-name").fill("Karthik Menon");
    await page.locator("#apply-email").fill("karthik.menon@example.com");
    await page.locator("#apply-phone").fill("+91 9845012345");
    await page.locator("#apply-city").fill("Hyderabad");
    await page.locator("#apply-resume").setInputFiles({
      name: "karthik_cv.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.7\n1 0 obj\n<<>>\nendobj\n"),
    });
    await page
      .getByLabel(/I consent to Aptivision Consultancy processing my application/i)
      .check();
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText(/Your internal application/i)).toBeVisible({
      timeout: 15_000,
    });

    // Admin views applications, downloads CV, and anonymizes PII under DPDP
    await page.goto("/admin/careers");
    const row = page.locator("tr", { hasText: uniqueSlug });
    await row.getByRole("link", { name: /1 received/i }).click();

    await expect(page.getByText("Karthik Menon")).toBeVisible();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: /Download CV/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain("karthik_cv");

    await page.getByRole("button", { name: /Anonymize \(DPDP\)/i }).click();
    await page.getByRole("button", { name: /Confirm Erase PII/i }).click();
    await expect(page.getByText("[Anonymized under DPDP]")).toBeVisible({
      timeout: 10_000,
    });

    await page.goto("/admin/applications", { waitUntil: "networkidle" });
    await expect(page.getByText(/Retention Compliance/i)).toBeVisible();
    await expect(page.getByText("[Anonymized under DPDP]").first()).toBeVisible();

    await page.goto("/admin/enquiries", { waitUntil: "networkidle" });
    await expect(page.getByRole("button", { name: /Export CSV/i })).toBeVisible();

    await page.goto("/admin/settings", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Admin Console Settings/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Rotate Account Password/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Team Admin Accounts/i })
    ).toBeVisible();

    // Archive vacancy & confirm it disappears from public /careers
    await page.goto("/admin/careers");
    const rowAgain = page.locator("tr", { hasText: uniqueSlug });
    await rowAgain.getByRole("button", { name: "Archive" }).click();
    await expect(rowAgain.getByText("ARCHIVED")).toBeVisible({ timeout: 10_000 });

    await page.goto("/careers", { waitUntil: "networkidle" });
    await expect(page.locator(`a[href="/careers/${uniqueSlug}"]`)).toHaveCount(0);
  });
});
