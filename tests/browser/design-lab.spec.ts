import { test, expect } from "@playwright/test";

test("concept connects pathways, device inspection and an independent explanatory trace", async ({ page }) => {
  await page.goto("/design-lab");
  await expect(page.getByRole("heading", { name: "Your learning workspace." })).toBeVisible();
  await page.getByRole("textbox", { name: "Find a learning pathway" }).fill("installer");
  await expect(page.getByRole("heading", { name: "Fire Alarm Installer", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Introduction to BMS", exact: true })).toHaveCount(0);
  await page.getByRole("textbox", { name: "Find a learning pathway" }).fill("no such pathway");
  await expect(page.getByRole("status")).toContainText("No matching pathways");
  await page.getByRole("textbox", { name: "Find a learning pathway" }).fill("");
  await page.getByRole("button", { name: "Explore the studio" }).click();
  const trace = page.getByRole("region", { name: "Illustrative signal trace" });
  await expect(trace).toContainText("MCP-01 originates an alarm indication in Reception.");
  await page.getByRole("button", { name: "Next signal step" }).click();
  await page.getByRole("button", { name: "Next signal step" }).click();
  await expect(trace).toContainText("does not grant fire-panel control");
  await page.getByRole("button", { name: "SD-02 Server room FAULT" }).click();
  await expect(trace).toContainText("STEP 01 / 03");
  await expect(trace).toContainText("SD-02 originates a fault indication in Server room.");
  await expect(page.getByRole("link", { name: "Try the current lesson" })).toHaveAttribute("href", "/courses/bms/lessons/00-01");
});

test("temporary lesson draft previews edits without claiming saved authoring", async ({ page }) => {
  await page.goto("/design-lab");
  await page.getByRole("button", { name: "Lesson Builder", exact: true }).click();
  await page.getByRole("textbox", { name: "Lesson title", exact: true }).fill("Follow the signal");
  await page.getByRole("textbox", { name: "Learning objective", exact: true }).fill("Identify the originating fire system.");
  await page.getByRole("button", { name: "Preview draft" }).click();
  await expect(page.getByRole("heading", { name: "Follow the signal", exact: true })).toBeVisible();
  await expect(page.getByRole("region", { name: "Draft preview" })).toContainText("Identify the originating fire system.");
  await page.getByRole("button", { name: "Back to editing" }).click();
  await page.getByRole("button", { name: /Knowledge check Check understanding/ }).click();
  await expect(page.getByRole("heading", { name: "What does the BMS overview tell the operator?" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Lesson Builder", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Lesson title", exact: true })).toHaveValue("What is a BMS?");
});

test("all concept workspaces fit the viewport and 3D remains optional", async ({ page }, testInfo) => {
  await page.goto("/design-lab");
  for (const name of ["Learning Hub", "Building Studio", "Lesson Builder"]) {
    await page.getByRole("button", { name, exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`${name.replaceAll(" ", "-").toLowerCase()}.png`), fullPage: true, animations: "disabled" });
  }
  await page.getByRole("button", { name: "Building Studio", exact: true }).click();
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "Load interactive 3D" }).click();
  await expect(page.getByRole("button", { name: "Reset camera", exact: true })).toBeVisible({ timeout: 60_000 });
  await expect(page.getByRole("button", { name: "MCP-01", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "SD-02", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Smoke detector", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Use static render" }).click();
  await expect(page.locator("canvas")).toHaveCount(0);
});
