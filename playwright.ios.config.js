// Capacitor eklentileri web testlerinde Vite üzerinden derlenir.
const { defineConfig } = require('@playwright/test');

const port = Number(process.env.KIRIS_PORT) || 8943;
const baseURL = `http://127.0.0.1:${port}`;

module.exports = defineConfig({
  testDir: './tests',
  timeout: 240000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 800 },
    locale: 'tr-TR'
  },
  webServer: {
    command: `npx vite --host 127.0.0.1 --port ${port} --strictPort --bypass-lock`,
    url: `${baseURL}/`,
    reuseExistingServer: false,
    timeout: 20000
  }
});
