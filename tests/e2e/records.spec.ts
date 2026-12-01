import { expect, test } from "@playwright/test";

test("opens inquiry details and retains all 23 columns in the full table", async ({
  page,
}, testInfo) => {
  await page.goto("/bookings");
  const table = page.getByRole("table", { name: "All inquiries", exact: true });
  await expect(table.locator("tbody tr")).toHaveCount(4);
  await page.getByRole("link", { name: "GT-1001", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Inquiry GT-1001", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Financial figures", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("UTILIDAD", { exact: true })).toBeVisible();
  await expect(
    page.getByText("$20,000.00; $8,500.00; $6,000.00", { exact: true }),
  ).toBeVisible();
  await page.screenshot({
    path: testInfo.outputPath("inquiry-details.png"),
    fullPage: true,
  });
  await page
    .getByRole("link", { name: "Full table view", exact: true })
    .click();
  await expect(table.getByRole("columnheader")).toHaveCount(23);
  await expect(table.locator("tbody tr")).toHaveCount(4);
  await expect(
    table.getByRole("columnheader", {
      name: /GTSE NET % of price over margin/,
    }),
  ).toHaveCount(1);
  await page.getByRole("searchbox").fill("GT-1001");
  await page.screenshot({
    path: testInfo.outputPath("inquiry-full-table.png"),
    fullPage: true,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("button", { name: "Compact list view", exact: true })
    .click();
  await expect(table.getByRole("columnheader")).toHaveCount(7);
  await expect(table.locator("tbody tr")).toHaveCount(1);
  await expect(page.getByRole("searchbox")).toHaveValue("GT-1001");
  await page.getByRole("searchbox").fill("");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("inquiry-list.png"),
    fullPage: true,
  });
});

test("keeps all directory fields and existing company and supplier data accessible", async ({
  page,
}) => {
  for (const record of [
    {
      path: "/accounts",
      company: "Atlas Travel Collective",
      extra: "Trade show",
      contact: "Sofia",
      count: 5,
    },
    {
      path: "/suppliers",
      company: "Harbor Hospitality",
      extra: "Hotel",
      contact: "Isabel",
      count: 3,
    },
  ]) {
    await page.goto(record.path);
    await page
      .getByRole("button", { name: "Full table view", exact: true })
      .click();
    await expect(page.getByRole("columnheader")).toHaveCount(11);
    await expect(page.getByRole("table").locator("tbody tr")).toHaveCount(
      record.count,
    );
    await expect(
      page.getByRole("columnheader", {
        name: "Description of the Company (AI)",
        exact: true,
      }),
    ).toHaveCount(1);
    // Search also covers preserved fields outside the compact/full table.
    await page.getByRole("searchbox").fill(record.extra);
    await page.getByRole("link", { name: record.company, exact: true }).click();
    await expect(
      page.getByRole("heading", { name: record.company, exact: true }),
    ).toBeVisible();
    await expect(page.getByText(record.contact, { exact: true })).toBeVisible();
    await expect(page.getByText(record.extra, { exact: true })).toBeVisible();
    await expect(page.getByText("SALES NOTES", { exact: true })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
});

test("unknown record IDs render the not-found page", async ({ page }) => {
  await page.goto("/bookings/not-an-inquiry");
  await expect(
    page.getByText("404 · PAGE NOT FOUND", { exact: true }),
  ).toBeVisible();
});
