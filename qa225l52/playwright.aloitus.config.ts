import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5.2: aloituksen myöhästyminen purun jälkeen (Firefox PulseAudiolla ja Chromium).
const prefs = { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } };
export default defineConfig({ testDir: '.', testMatch: ['aloitus.spec.ts'], workers: 1, timeout: 400000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'off' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: prefs } },
  ],
  webServer: { command: 'python3 -u tools/playwright-server.py', cwd: '..', port: 8765, reuseExistingServer: false, stderr: 'pipe' } });
