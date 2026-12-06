import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5.2: ennen/jälkeen-mittaus (aloitusviive, purku, ennakko, allas, keko) kolmella selainmoottorilla.
const prefs = { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } };
export default defineConfig({ testDir: '.', testMatch: ['mittaus.spec.ts'], workers: 1, timeout: 180000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'off' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--mute-audio', '--disable-audio-output', '--enable-precise-memory-info'] } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: prefs } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  // Porttitarkistus kuten playwright.regressio-d2-macos.config.ts: macOS-runnerilla url-tarkistus aikakatkaistiin (vrt. #235).
  webServer: { command: 'python3 -u tools/playwright-server.py', cwd: '..', port: 8765, reuseExistingServer: false, stderr: 'pipe' } });
