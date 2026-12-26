import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  timeout: 90_000,
  workers: 1,
  use: { baseURL: "http://127.0.0.1:3105", launchOptions: { args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "touch-chromium", use: { ...devices["Pixel 7"], defaultBrowserType: "chromium" } },
  ],
  webServer: { command: "npm run start -- --hostname 127.0.0.1 --port 3105", url: "http://127.0.0.1:3105", reuseExistingServer: !process.env.CI, timeout: 120_000 },
});
