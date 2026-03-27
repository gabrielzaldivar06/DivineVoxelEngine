import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 180_000,
  expect: { timeout: 60_000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [["html", { open: "never" }], ["list"]],
  use: {
    baseURL: "http://localhost:9002",
    headless: true,
    viewport: { width: 1280, height: 720 },
    launchOptions: {
      args: [
        "--enable-webgl",
        "--use-gl=swiftshader",
        "--enable-features=SharedArrayBuffer",
        "--ignore-gpu-blocklist",
      ],
    },
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
  webServer: {
    command: "npm start",
    cwd: "./demos/Vlox",
    port: 9002,
    reuseExistingServer: true,
    timeout: 120_000,
    env: { PORT: "9002" },
  },
});
