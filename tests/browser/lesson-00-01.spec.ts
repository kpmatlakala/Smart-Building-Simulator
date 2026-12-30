import { test, expect } from "@playwright/test";

test("Lesson 00.01 text route completes after all three correct observations", async ({ page }) => {
  await page.goto("/courses/bms/lessons/00-01");
  await expect(page.getByRole("heading", { name: "What is a BMS?" })).toBeVisible();

  await page.getByRole("button", { name: "Check source" }).click();
  await page.getByRole("button", { name: "Reception · MCP-01 · Fire alarm system" }).click();
  await expect(page.getByRole("status")).toContainText("Correct");

  await page.getByRole("button", { name: "Compare indications" }).click();
  await page.getByRole("button", { name: "Alarm = activation; fault = attention needed" }).click();
  await expect(page.getByRole("status")).toContainText("Correct");

  await page.getByRole("button", { name: "Check the boundary" }).click();
  await page.getByRole("button", { name: "The BMS reports; the local fire panel controls" }).click();
  await expect(page.getByText("Lesson 00.01 complete")).toBeVisible();
});

test("Lesson 00.01 opens the 3D activity and returns to the course", async ({ page }) => {
  await page.goto("/courses/bms/lessons/00-01");
  await page.getByRole("link", { name: "Open 3D activity" }).click();
  await expect(page.getByRole("heading", { name: "Fire alarm exercise" })).toBeVisible();
  await page.getByRole("link", { name: "Return to Lesson 00.01" }).click();
  await expect(page.getByRole("heading", { name: "What is a BMS?" })).toBeVisible();
});
