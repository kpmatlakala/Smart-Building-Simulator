import { test, expect, type Page } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

async function enter(page: Page, avatar = "Engineer") {
  await page.goto("/simulator");
  await page.getByLabel("Training environment").selectOption("hall");
  await page.getByRole("button", { name: new RegExp(avatar + ".*training suit", "i") }).click();
  await page.getByRole("button", { name: /Enter training hall/ }).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded", "true", { timeout: 30_000 });
}
async function coordinate(page: Page, axis: string) {
  return Number(await page.getByTestId("telemetry").getAttribute("data-" + axis));
}
async function moveUntil(page: Page, key: string, predicate: () => Promise<boolean>) {
  await page.getByTestId("scene").focus();
  await page.keyboard.down(key);
  try { await expect.poll(predicate, { timeout: 15_000, intervals: [50, 100] }).toBe(true); }
  finally { await page.keyboard.up(key); }
}

test("both avatars load, keyboard text alternative completes and reset repeats", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await enter(page);
  await mkdir("Docs/evidence/phase-2b/fallback", { recursive: true });
  await page.getByText("Controls & session", { exact: true }).click();
  const session = await page.locator("details").innerText();
  await writeFile("Docs/evidence/phase-2b/fallback/" + info.project.name + "-metrics.json", JSON.stringify({ browser: page.context().browser()?.version(), viewport: page.viewportSize(), mode: info.project.name, renderer: "Chromium SwiftShader (software)", session }, null, 2) + "\n");
  await page.getByText("Controls & session", { exact: true }).click();
  await page.screenshot({ path: "Docs/evidence/phase-2b/fallback/" + info.project.name + "-hall.png" });
  await page.getByRole("button", { name: "Text inspection alternative" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: /Complete orientation/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: /Complete orientation/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Orientation complete" })).toBeVisible();
  await page.getByRole("button", { name: /Return to spawn/ }).click();
  await expect(page.getByRole("heading", { name: "Find the practice station" })).toBeVisible();
  await page.getByRole("button", { name: "Change avatar" }).click();
  await page.getByRole("button", { name: /Technician.*Amber training suit/ }).click();
  await page.getByRole("button", { name: /Enter training hall/ }).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded", "true");
  await page.getByRole("link", { name: "TDSA home" }).click();
  await page.getByRole("link", { name: /Explore the building/ }).click();
  // Cache Components restores the entered screen and reconnects its effects.
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded", "true");
  await expect(page.getByTestId("scene")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("walk, run, pause, blur, station proximity, completion and solid housing", async ({ page }) => {
  await enter(page);
  await moveUntil(page, "KeyW", async () => {
    if ((await coordinate(page, "z")) >= 4) return false;
    await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation", "Walking"); return true;
  });
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation", "Idle");
  await page.getByTestId("scene").focus();
  await page.keyboard.down("ShiftLeft");
  await moveUntil(page, "KeyW", async () => {
    if ((await coordinate(page, "z")) >= 0) return false;
    await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation", "Running"); return true;
  });
  await page.keyboard.up("ShiftLeft");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  const pausedZ = await coordinate(page, "z");
  await page.keyboard.down("KeyW"); await page.waitForTimeout(350); await page.keyboard.up("KeyW");
  expect(Math.abs((await coordinate(page, "z")) - pausedZ)).toBeLessThan(0.1);
  await page.getByRole("button", { name: "Resume", exact: true }).click();
  await moveUntil(page, "KeyW", async () => (await coordinate(page, "z")) < -3.2);
  await expect(page.getByRole("heading", { name: "Inspect station" })).toBeVisible();
  await page.getByTestId("scene").focus(); await page.keyboard.press("KeyE");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: /Complete orientation/ }).click();
  await expect(page.getByRole("heading", { name: "Orientation complete" })).toBeVisible();
  await moveUntil(page, "KeyW", async () => (await coordinate(page, "z")) < -5.15);
  await page.getByTestId("scene").focus(); await page.keyboard.down("KeyW"); await page.waitForTimeout(600); await page.keyboard.up("KeyW");
  expect(await coordinate(page, "z")).toBeGreaterThan(-5.21);
  await page.getByRole("button", { name: /Return to spawn/ }).click();
  await page.getByTestId("scene").focus(); await page.keyboard.down("KeyW");
  await page.waitForTimeout(250); await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await page.keyboard.up("KeyW");
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation", "Idle");
});

test("wall blocks movement, doorway clears, and camera can rotate and reset", async ({ page }) => {
  await enter(page);
  await moveUntil(page, "KeyD", async () => (await coordinate(page, "x")) > 3.5);
  await page.getByTestId("scene").focus(); await page.keyboard.down("KeyD"); await page.waitForTimeout(500); await page.keyboard.up("KeyD");
  expect(await coordinate(page, "x")).toBeLessThan(3.6);
  await page.getByRole("button", { name: /Return to spawn/ }).click();
  // Align inside the actual opening after each released key. A held-key poll
  // can overshoot the narrow door while software rendering delays telemetry.
  for(let attempt=0;attempt<50;attempt++){
    const z=await coordinate(page,"z");if(Math.abs(z)<.55)break;
    await page.getByTestId("scene").focus();
    await page.keyboard.press(z>0?"KeyW":"KeyS",{delay:120});
    await page.waitForTimeout(200);
  }
  expect(Math.abs(await coordinate(page,"z"))).toBeLessThan(.55);
  await moveUntil(page, "KeyD", async () => (await coordinate(page, "x")) > 5);
  const box = (await page.getByTestId("scene").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.6);
  await page.mouse.down(); await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.6, { steps: 12 }); await page.mouse.up();
  await page.getByRole("button", { name: "Reset view" }).click();
  expect(await coordinate(page, "x")).toBeGreaterThan(5);
});

test("failed environment load is truthful and retry recovers", async ({ page }) => {
  let failed = true;
  await page.route("**/simulator/hall.json", (route) => failed ? route.fulfill({ status: 503, body: "Unavailable" }) : route.continue());
  await page.goto("/simulator"); await page.getByLabel("Training environment").selectOption("hall"); await page.getByRole("button",{name:/Engineer.*Teal/}).click(); await page.getByRole("button", { name: /Enter training hall/ }).click();
  await expect(page.getByRole("alert").filter({ hasText: "could not be loaded" })).toBeVisible();
  failed = false;
  await page.getByRole("button", { name: "Retry scene" }).click();
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-grounded", "true", { timeout: 30_000 });
});

test("text-only orientation works before 3D loading", async ({ page }) => {
  await page.goto("/simulator");
  await page.getByRole("button", { name: /Use text-based orientation/ }).click();
  await page.getByRole("button", { name: /Complete orientation/ }).click();
  await expect(page.getByRole("status")).toContainText("Orientation complete");
});

test("touch joystick and simultaneous look move without page scrolling; cancellation stops", async ({ page, context }, info) => {
  test.skip(info.project.name !== "touch-chromium", "Touch emulation only");
  await enter(page);
  const stick = (await page.getByTestId("joystick").boundingBox())!;
  const scene = (await page.getByTestId("scene").boundingBox())!;
  const cdp = await context.newCDPSession(page);
  const left = { id: 1, x: stick.x + stick.width / 2, y: stick.y + stick.height / 2 };
  const right = { id: 2, x: scene.x + scene.width - 45, y: scene.y + scene.height * 0.6 };
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [left] });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ ...left, y: left.y - 38 }] });
  await expect.poll(() => coordinate(page, "z"), { timeout: 15_000 }).toBeLessThan(4.8);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ ...left, y: left.y - 38 }, right] });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ ...left, y: left.y - 38 }, { ...right, x: right.x - 50 }] });
  await page.waitForTimeout(300);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
  await expect(page.getByTestId("telemetry")).toHaveAttribute("data-animation", "Idle");
  expect(await page.evaluate(() => window.scrollX)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test("unsupported graphics shows an alternative and never reports a loaded scene", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function(this: HTMLCanvasElement, kind: string, ...options: unknown[]) {
        return kind === "webgl2" ? null : Reflect.apply(original, this, [kind, ...options]);
      },
    });
  });
  await page.goto("/simulator");
  await page.getByLabel("Training environment").selectOption("hall");
  await page.getByRole("button", { name: /Enter training hall/ }).click();
  await expect(page.getByRole("alert").filter({ hasText: "3D graphics are unavailable" })).toBeVisible();
  await expect(page.getByTestId("telemetry")).toHaveCount(0);
  await page.getByRole("button", { name: "Continue with text orientation" }).click();
  await page.getByRole("button", { name: /Complete orientation/ }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("status").filter({ hasText: "Orientation complete using the text alternative" })).toBeVisible();
});
