import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: 'song-*.spec.ts',
  // Nämä kolme verkkokoetta käyttävät Chromiumin CDP:tä. WebKit ajaa ohjatut
  // virtalataus- ja verkkohäiriökokeet tiedostosta song-d2-tuotantovalmius.spec.ts.
  grepInvert: /B6 D2:|D2-latausnäyttö: "Ladattu XX %"|vaihto latauksen aikana ja versionvaihto paluun jälkeen/,
  workers: 1,
  retries: 0,
  timeout: 30000,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Safari'] } },
    { name: 'phone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'python3 tools/playwright-server.py',
    url: 'http://127.0.0.1:8765',
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
