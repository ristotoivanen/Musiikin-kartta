import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 A2: Firefox ja PulseAudion näennäinen äänilaite (sama kuin työpaketin B ajossa 46498481975).
export default defineConfig({ testDir: '../tests/e2e', testMatch: ['song-*.spec.ts'], fullyParallel: true, timeout: 30000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } } }],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: '..', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
