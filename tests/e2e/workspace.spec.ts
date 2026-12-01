import { expect, test } from "@playwright/test";

test("opens the overview and filters the shared directory", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Workspace overview" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Sales client list", exact: true })
    .click();
  await page
    .getByRole("searchbox", { name: "Search organization directory" })
    .fill("Atlas");
  await expect(
    page.getByRole("cell", { name: "Atlas Travel Collective", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Northstar Experiences", exact: true }),
  ).toHaveCount(0);
  await page.getByRole("searchbox").fill("no matching account");
  await expect(
    page.getByText("No records match", { exact: false }),
  ).toBeVisible();
});

test("connects the sales and reservations starter pages", async ({ page }) => {
  await page.goto("/sales");
  await expect(
    page.getByRole("progressbar", { name: "Prospected accounts", exact: true }),
  ).toHaveAttribute("value", "3");
  await page.getByRole("link", { name: "View pipeline", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Opportunity pipeline", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Reservations log", exact: true })
    .click();
  await expect(
    page.getByRole("cell", { name: "GT-1001", exact: true }),
  ).toBeVisible();
});

test("keeps the overview within the viewport", async ({ page }, testInfo) => {
  await page.goto("/dashboard");
  await expect(
    page.getByRole("heading", { name: "Workspace overview" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("overview.png"),
    fullPage: true,
  });
});
