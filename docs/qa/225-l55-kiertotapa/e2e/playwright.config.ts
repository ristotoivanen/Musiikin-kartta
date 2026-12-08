import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';

// #225 / L5.5 P2b: D2-soittimen lähteiden elinkaarikoe (elinkaari.spec.ts). QA-koe, ei osa julkaisuporttia.
// Käyttö repon juuresta: npx playwright test -c docs/qa/225-l55-kiertotapa/e2e/playwright.config.ts --project=webkit
// Variantti: P2B_VARIANTTI=prototyyppi (oletus) tai ehdokas (042f78f5:n bundle palautettuna työpuuhun).
const root = fileURLToPath(new URL('../../../../', import.meta.url));
const chrome = process.env.PLAYWRIGHT_CHROME_EXECUTABLE;

export default defineConfig({
  testDir: '.',
  testMatch: 'elinkaari.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 60000,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'chromium', use: { ...devices['Desktop Chrome'],
      launchOptions: { args: ['--mute-audio', '--disable-audio-output'], ...(chrome ? { executablePath: chrome } : {}) } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'],
      launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } } },
  ],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: root, url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' },
});
