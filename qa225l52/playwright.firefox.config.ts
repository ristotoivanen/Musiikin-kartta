import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5.2 (ei yhdistetä): L5- ja L5.2-saumatestit Firefoxissa PulseAudiolla, työpöytä ja puhelinkoko.
// Firefox ei tue isMobile-emulointia: "phone" = iPhone 13:n näkymäkoko, kosketus ja tiheys Firefoxin moottorilla.
const prefs = { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } };
export default defineConfig({ testDir: '../tests/e2e', testMatch: ['song-d2-saumat.spec.ts', 'song-d2-saumakorjaus.spec.ts'],
  fullyParallel: true, timeout: 30000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Firefox'], launchOptions: prefs } },
    { name: 'phone', use: { ...devices['Desktop Firefox'], viewport: { width: 390, height: 664 }, deviceScaleFactor: 3, hasTouch: true, launchOptions: prefs } },
  ],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: '..', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
