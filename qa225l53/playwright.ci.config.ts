import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5.3 (ei yhdistetä): kellon mittaus, R1-pyyhkäisy (ennen/jälkeen) ja L5.2:n ennen/jälkeen-mittaus
// kolmella selainmoottorilla. L53_SPECS valitsee qa225l53:n specit (pilkuin).
const prefs = { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } };
export default defineConfig({ testDir: '.', testMatch: (process.env.L53_SPECS ?? 'kello.spec.ts').split(','),
  workers: 1, timeout: 180000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--mute-audio', '--disable-audio-output', '--enable-precise-memory-info'] } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: prefs } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: { command: 'python3 -u tools/playwright-server.py', cwd: '..', port: 8765, reuseExistingServer: false, stderr: 'pipe' } });
