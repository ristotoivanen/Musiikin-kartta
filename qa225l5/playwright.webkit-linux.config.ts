import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5 (tiedoksi): Linux-WebKitin GStreamer ei poista MP3:n kooderiviivettä, joten D2 ei kalibroidu (A:n raportti).
// Ajo kirjaa, miten saumatesti käyttäytyy tunnetussa rajoitteessa; tulos ei ole hyväksyntäehto.
export default defineConfig({ testDir: '../tests/e2e', testMatch: ['song-d2-saumat.spec.ts'], fullyParallel: false, workers: 1, timeout: 30000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Safari'] } }],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: '..', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
