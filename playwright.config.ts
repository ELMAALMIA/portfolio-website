/*
 * End-to-end tests run against an already running production build:
 * CI starts the Docker image, then runs them (see .github/workflows/ci.yml).
 * Locally:  BASE_URL=http://127.0.0.1:3000 npm run test:e2e
 */
import { defineConfig, devices } from "@playwright/test";

const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: process.env.BASE_URL ?? "http://127.0.0.1:3000",
    trace: "retain-on-failure"
  },
  projects: [
    {
      name: "desktop",
      // CI downloads Chromium; on a Windows PC the installed Edge is enough
      use: { ...devices["Desktop Chrome"], ...(ci ? {} : { channel: "msedge" }) }
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"], ...(ci ? {} : { channel: "msedge" }) }
    }
  ]
});
