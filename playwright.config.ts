import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
const macChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const chrome = process.env.PLAYWRIGHT_CHROME_EXECUTABLE || (existsSync(macChrome) ? macChrome : undefined);
const dev = process.env.PRACTICE_TEST_DEV === '1';
const staticPort = process.env.PLAYWRIGHT_STATIC_PORT ?? '8765';
const url = dev ? 'http://127.0.0.1:5173' : `http://127.0.0.1:${staticPort}`;
export default defineConfig({
  testDir: './tests/e2e', fullyParallel: true, timeout: 30000,
  // Mutaatiovaljas lukee stdoutin JSONina. CI:n Git-diffin haku voi kirjoittaa sinne myös lokirivin.
  captureGitInfo: process.env.D2_QA_MUTATION ? { commit: false, diff: false } : undefined,
  use: { baseURL: url, trace: 'retain-on-failure',
    // Testit eivät soita ääntä koneen kaiuttimista tai äänikortista. Oikean äänilaitteen virran
    // sulkeminen ja uudelleenavaus voi lisäksi jumittaa Chromen AudioContext-luonnin 20 sekunniksi.
    launchOptions: { args: ['--mute-audio', '--disable-audio-output'], ...(chrome ? { executablePath: chrome } : {}) } },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
  // Staattisen palvelimen pyyntöloki (stderr) jätetään pois, jotta testiraportti pysyy luettavana.
  webServer: { command: dev ? 'npm run dev -- --strictPort' : 'python3 tools/playwright-server.py', url, reuseExistingServer: false, stderr: dev ? 'pipe' : 'ignore' },
});
