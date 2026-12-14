import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  retries: process.env.CI ? 2 : 0,
  use: {
    // ParaBank lives under /parabank/, so paths in tests are relative (no leading slash)
    baseURL: 'https://parabank.parasoft.com/parabank/',
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },
  reporter: [['html', { open: 'never' }], ['list']]
});
