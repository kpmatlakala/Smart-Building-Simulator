import { test, expect } from "@playwright/test";

test("home opens the current lesson, tracks answers and resumes across reloads", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "My learning" }),
  ).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: info.outputPath("home.png"), fullPage: true });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("link", { name: "Course outline" }).first().click();
  await expect(page.getByText("Planned")).toHaveCount(7);
  await page.getByRole("searchbox").fill("detector");
  await expect(
    page.getByRole("heading", { name: "Fire alarm exercise" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByRole("link", { name: "Start lesson" }).click();
  await page.getByRole("button", { name: "Check source" }).click();
  await page.getByRole("button", { name: /Reception · MCP/ }).click();
  await page.getByRole("link", { name: /My learning/ }).click();
  await expect(page.getByText("1 of 3 checks")).toBeVisible();
  await page.reload();
  await page.getByRole("link", { name: "Resume lesson" }).click();
  await expect(page.getByText("1 / 3 observations")).toBeVisible();
  await page.getByRole("button", { name: "Start text activity" }).click();
  await expect(
    page.getByText("Do alarm and fault mean the same thing?"),
  ).toBeVisible();
});

test("camera switches at spawn without restarting the walk", async ({
  page,
}, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Explore the building/ }).click();
  await page.getByRole("button", { name: /Engineer/ }).click();
  await page.getByLabel("Start in first person").check();
  await page.getByRole("button", { name: /Enter TDSA building/ }).click();
  const data = page.getByTestId("telemetry");
  const scene = page.getByTestId("scene");
  await expect(data).toHaveAttribute("data-grounded", "true", {
    timeout: 45000,
  });
  await expect(scene).toHaveAttribute("data-view", "first");
  await page.screenshot({ path: info.outputPath("first.png") });
  const z = await data.getAttribute("data-z");
  await page.getByRole("button", { name: "Third person" }).click();
  await expect(scene).toHaveAttribute("data-view", "third");
  await page.getByRole("button", { name: "First person" }).click();
  await expect(scene).toHaveAttribute("data-view", "first");
  expect(await data.getAttribute("data-z")).toBe(z);
  await page.keyboard.down("w");
  await expect
    .poll(async () => Number(await data.getAttribute("data-z")), {
      timeout: 15000,
    })
    .toBeLessThan(Number(z) - 0.2);
  await page.keyboard.up("w");
});
