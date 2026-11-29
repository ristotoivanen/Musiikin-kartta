import { defineConfig, devices } from '@playwright/test';

const url = `http://127.0.0.1:${process.env.PLAYWRIGHT_STATIC_PORT ?? '8765'}`;

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: ['song-*.spec.ts'],
  // Näiden kolmen kokeen verkkorajoitus käyttää Chromiumin CDP:tä.
  grepInvert: /B6 D2:|Ladattu XX %|vaihto latauksen aikana ja versionvaihto paluun jälkeen/,
  fullyParallel: true,
  timeout: 30000,
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Safari'] } },
    { name: 'phone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'python3 tools/playwright-server.py',
    url,
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
