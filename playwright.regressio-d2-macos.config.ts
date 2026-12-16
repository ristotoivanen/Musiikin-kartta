import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8765';

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: 'song-*.spec.ts',
  // Nämä kolme verkkokoetta käyttävät Chromiumin CDP:tä. WebKit ajaa ohjatut
  // virtalataus- ja verkkohäiriökokeet tiedostosta song-d2-tuotantovalmius.spec.ts.
  grepInvert: /B6 D2:|D2-latausnäyttö: "Ladattu XX %"|vaihto latauksen aikana ja versionvaihto paluun jälkeen/,
  workers: 1,
  retries: 0,
  timeout: 30000,
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Safari'] } },
    { name: 'phone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'exec python3 -u tools/playwright-server.py',
    // Tarkista IPv4:llä sama HTTP-palvelu ja sivu, jolta selain aloittaa D2-kokeen.
    url: `${baseURL}/kitaraharjoittelija.html`,
    reuseExistingServer: false,
    stderr: 'pipe',
  },
});
