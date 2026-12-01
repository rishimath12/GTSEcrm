import { expect, test } from "@playwright/test";

test("opens an event, shows its traveling group, and links to the complete inquiry", async ({
  page,
}, testInfo) => {
  await page.goto("/dashboard");
  await page.getByRole("link", { name: "Events", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Events", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Sports events", exact: true }),
  ).toHaveCount(0);
  await page
    .getByRole("link", { name: "Miami race weekend", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Miami race weekend", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Miami circuit", { exact: true })).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "Confirmed passengers", exact: true })
      .getByText("18", { exact: true }),
  ).toBeVisible();
  const table = page.getByRole("table", {
    name: "Linked inquiries & groups",
    exact: true,
  });
  await expect(table.locator("tbody tr")).toHaveCount(1);
  await expect(
    table.getByRole("cell", { name: "Atlas Travel Collective", exact: true }),
  ).toBeVisible();
  await expect(
    table.getByRole("cell", { name: "Confirmed", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "GT-1003", exact: true }),
  ).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("event-details.png"),
    fullPage: true,
  });
  await page.getByRole("link", { name: "GT-1001", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Inquiry GT-1001", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Event: Miami race weekend", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Miami race weekend", exact: true }),
  ).toBeVisible();
});

test("shows pending proposals separately from confirmed travel", async ({
  page,
}) => {
  await page.goto("/events/event-new-york-basketball");
  await expect(
    page
      .getByRole("region", { name: "Confirmed passengers", exact: true })
      .getByText("0", { exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "Pending inquiries", exact: true })
      .getByText("1", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "GT-1002", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Proposal Sent", exact: true }),
  ).toBeVisible();
});

test("supports non-sports events and the empty inquiry list", async ({
  page,
}, testInfo) => {
  await page.goto("/events");
  await page
    .getByRole("searchbox", { name: "Search event directory", exact: true })
    .fill("Concert");
  await expect(page.getByRole("table").locator("tbody tr")).toHaveCount(1);
  await page
    .getByRole("link", { name: "Summer music showcase", exact: true })
    .click();
  await expect(page.getByText("Concert", { exact: true })).toBeVisible();
  await expect(
    page.getByText("No inquiries are linked to this event yet.", {
      exact: true,
    }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: testInfo.outputPath("event-empty.png"),
    fullPage: true,
  });
});

test("unknown events return a not-found page", async ({ page }) => {
  const response = await page.goto("/events/unknown-event");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByText("404 · PAGE NOT FOUND", { exact: true }),
  ).toBeVisible();
});
