import { expect, test } from "@playwright/test";

test("home page loads, navigation reaches featured work, and contact is available", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Frontend Product Engineer",
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/#featured-projects$/);
  await expect(
    page.getByRole("heading", { name: "Interfaces with a reason behind them." }),
  ).toBeVisible();
  for (const [title, imagePath] of [
    ["Scentara", "/images/scentara-preview.jpg"],
    ["AI video conferencing app", "/images/video-preview.jpg"],
    ["CRM application", "/images/crm-preview.jpg"],
    ["HRM application", "/images/hrm-preview.jpg"],
  ]) {
    const project = page
      .locator(".project-card")
      .filter({ has: page.getByRole("heading", { name: title }) });
    const image = project.getByRole("img");
    await expect(image).toHaveAttribute("src", imagePath);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => {
          const { width, height } = element.getBoundingClientRect();
          return width / height;
        }),
      )
      .toBeGreaterThan(2);
  }
  await expect(page.getByRole("heading", { name: "CRM application" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "HRM application" })).toBeVisible();
  const scentaraProject = page
    .locator(".project-card")
    .filter({ has: page.getByRole("heading", { name: "Scentara" }) });
  const caseStudyDetails = scentaraProject.getByText("Case study details");
  await expect(caseStudyDetails).toBeVisible();
  await caseStudyDetails.click();
  await expect(
    scentaraProject.getByText("My contribution", { exact: true }),
  ).toBeVisible();
  const caseStudyLinks = page.getByRole("link", { name: "Read case study" });
  await expect(caseStudyLinks).toHaveCount(2);
  await expect(caseStudyLinks.nth(0)).toHaveAttribute(
    "href",
    "/case-studies/crm",
  );
  await expect(caseStudyLinks.nth(1)).toHaveAttribute(
    "href",
    "/case-studies/hrm",
  );
  await expect(page.getByRole("link", { name: /Email Ella/ })).toHaveAttribute(
    "href",
    "mailto:daniellamarachi16@gmail.com",
  );
});

test("project technology tags use local icons and retain text fallbacks", async ({
  page,
}) => {
  await page.goto("/");

  const iconCases = [
    ["Scentara", "React", "/icons/react.svg"],
    ["Scentara", "Tailwind CSS", "/icons/tailwindcss.svg"],
    ["CRM application", "Postman", "/icons/postman.svg"],
    ["CRM application", "Jest", "/icons/jest.svg"],
    ["CRM application", "Vitest", "/icons/vitest.svg"],
    ["CRM application", "Selenium", "/icons/selenium.svg"],
  ] as const;

  for (const [projectTitle, technology, iconPath] of iconCases) {
    const project = page
      .locator(".project-card")
      .filter({ has: page.getByRole("heading", { name: projectTitle }) });
    const tag = project.locator(".tag").filter({ hasText: technology });
    const icon = tag.locator("img");

    await expect(tag).toContainText(technology);
    await expect(icon).toHaveAttribute("src", iconPath);
    await expect(icon).toHaveAttribute("alt", "");
    await expect
      .poll(() => icon.evaluate((element: HTMLImageElement) => element.naturalWidth))
      .toBeGreaterThan(0);
  }

  const scentara = page
    .locator(".project-card")
    .filter({ has: page.getByRole("heading", { name: "Scentara" }) });
  const contextApiTag = scentara
    .locator(".tag")
    .filter({ hasText: "Context API" });
  await expect(contextApiTag).toBeVisible();
  await expect(contextApiTag.locator("img")).toHaveCount(0);
});

test("experience section shows roles, dates, and the remaining verified-outcome TODO", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Experience", exact: true }).click();

  await expect(page).toHaveURL(/#experience$/);
  await expect(
    page.getByRole("heading", {
      name: "Experience shaped by shipping and quality.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Software QA Engineer" }),
  ).toBeVisible();
  await expect(page.getByText("Aug 2026 – Present")).toBeVisible();
  await expect(page.getByText("M360 Solutions · Marketing agency")).toBeVisible();
  await expect(
    page.getByText(/TODO: Add a verified bug, release, or process improvement/),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Software Engineer" }),
  ).toBeVisible();
  await expect(page.getByText("Sept 2025 – July 2026")).toBeVisible();
});

test("TypeScript and Java skills display accessible language icons", async ({
  page,
}) => {
  await page.goto("/");

  const frontendSkills = page
    .locator(".skill-group")
    .filter({ has: page.getByRole("heading", { name: "Frontend" }) });
  const backendSkills = page
    .locator(".skill-group")
    .filter({ has: page.getByRole("heading", { name: "API & Backend" }) });

  await expect(
    frontendSkills.getByRole("img", { name: "TypeScript" }),
  ).toHaveAttribute("src", "/icons/typescript.svg");
  await expect(
    backendSkills.getByRole("img", { name: "Java" }),
  ).toHaveAttribute("src", "/icons/java.svg");
});

test("CRM report filters respond to category and severity", async ({ page }) => {
  await page.goto("/case-studies/crm");

  await expect(
    page.getByRole("heading", { level: 1, name: "CRM application" }),
  ).toBeVisible();
  await expect(page.locator(".bug-card")).toHaveCount(3);

  await page.getByLabel("Category").selectOption("API");
  await expect(page.locator(".bug-card")).toHaveCount(0);
  await expect(page.getByText("No reports match these filters.")).toBeVisible();

  await page.getByLabel("Category").selectOption("All categories");
  await page.getByLabel("Severity").selectOption("High");
  await expect(page.locator(".bug-card")).toHaveCount(0);
});

test("HRM detail route and downloadable template are available", async ({
  page,
}) => {
  await page.goto("/case-studies/hrm");

  await expect(
    page.getByRole("heading", { level: 1, name: "HRM application" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Download report template" }),
  ).toHaveAttribute("href", "/sample-bug-report.md");
  await expect(
    page.getByRole("link", { name: "All case studies" }),
  ).toHaveAttribute("href", "/#quality-case-studies");
});

test("portfolio routes have no browser console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await page.goto("/case-studies/crm");
  await page.goto("/case-studies/hrm");

  expect(errors).toEqual([]);
});
