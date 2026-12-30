import { test, expect } from "@playwright/test";

test("Study 01 pins and device list share the same training state", async ({ page }) => {
  await page.goto("/simulator");
  await page.getByRole("link", { name: /Fire alarm exercise/ }).click();
  const click = (name: string) => page.getByRole("button", { name, exact:true }).click();
  await expect(page.getByRole("button", { name:"Locate Server room" })).toBeVisible({ timeout:30000 });
  await click("Locate Server room");
  await click("Inject fault");
  await click("Reset panel");
  await expect(page.getByRole("status")).toContainText("No change");
  await click("Locate Reception");
  await click("Trigger alarm");
  for (const action of ["Acknowledge","Clear input","Reset panel"]) await click(action);
  await click("Use text only");
  await page.getByRole("button", {name:/Server room/}).click();
  for (const action of ["Acknowledge","Clear input","Reset panel"]) await click(action);
  await expect(page.getByText("Exercise complete")).toBeVisible();
  await expect(page.getByRole("listitem")).toHaveCount(9);
  await click("Restart exercise");
  await expect(page.getByRole("listitem")).toHaveCount(0);
  await expect(page.getByText("0 / 2 restored")).toBeVisible();
});

test("failed model can be retried without losing panel progress", async ({ page }) => {
  await page.route("**/TDSA_Study_01.glb", route => route.abort(), { times:1 });
  await page.goto("/simulator/fire");
  await page.getByRole("button", {name:"Trigger alarm"}).press("Enter");
  await page.getByRole("button", {name:"Retry model"}).click();
  await expect(page.getByRole("button", {name:"Locate Reception"})).toBeVisible({timeout:30000});
  await expect(page.getByRole("button", {name:/Reception.*Active/})).toBeVisible();
});
