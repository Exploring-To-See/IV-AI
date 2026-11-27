import { defineConfig } from '@playwright/test';

/**
 * End-to-end tests run against the built static export in dist/, served by
 * scripts/serve-dist.mjs (the same URL rules as production nginx).
 * Build first: `npm run build:web`, then `npm run e2e`.
 */
const port = Number(process.env.PORT ?? 4321);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './e2e',
  // e2e/tmp holds agents' scratch specs: never part of the suite.
  testIgnore: ['tmp/**'],
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: [['list']],
  outputDir: 'test-results',
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'off',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'phone-390', use: { viewport: { width: 390, height: 844 } } },
    { name: 'tablet-768', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'desktop-1440', use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: baseURL,
    env: { PORT: String(port), DIST_DIR: process.env.DIST_DIR ?? 'dist' },
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
