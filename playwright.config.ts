import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:4173/luogo-del-cuore/",
    locale: "de-DE",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command:
      "npm run build && npm run preview -- --base /luogo-del-cuore/ --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173/luogo-del-cuore/",
    reuseExistingServer: false,
  },
});
