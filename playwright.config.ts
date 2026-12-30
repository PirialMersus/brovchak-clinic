import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4390";
export default defineConfig({
  testDir: "tests/browser",
  workers: 2,
  reporter: "list",
  outputDir: "test-results",
  use: { baseURL, channel: "chrome", locale: "uk-UA", reducedMotion: "reduce" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 960 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 1,
      },
    },
  ],
  webServer: {
    command: "node scripts/preview.mjs",
    env: { PORT: "4390" },
    url: baseURL + "/brovchak-clinic/",
    reuseExistingServer: false,
  },
});
