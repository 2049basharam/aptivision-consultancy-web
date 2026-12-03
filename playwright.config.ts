import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: /.*\.spec\.ts/,
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3199",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "msedge",
      use: { ...devices["Desktop Chrome"], channel: "msedge" },
    },
  ],
  webServer: {
    command: "npm.cmd run start -- -p 3199 -H 127.0.0.1",
    url: "http://127.0.0.1:3199/api/health",
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      LOCAL_SQLITE_PATH: "E:/aptivision-consultancy-web/.data/e2e.db",
      NEXT_PUBLIC_SITE_URL: "https://www.aptivisionconsultancy.com",
    },
  },
});
