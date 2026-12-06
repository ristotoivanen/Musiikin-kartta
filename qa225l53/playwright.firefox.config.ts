import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5.3 (ei yhdistetä): L5-, L5.2- ja R1-saumatestit Firefoxissa PulseAudiolla, työpöytä ja puhelinkoko.
// Firefox ei tue isMobile-emulointia: "phone" = iPhone 13:n näkymäkoko, kosketus ja tiheys Firefoxin moottorilla.
const prefs = { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } };
export default defineConfig({ testDir: '../tests/e2e', testMatch: ['song-d2-saumat.spec.ts', 'song-d2-saumakorjaus.spec.ts', 'song-d2-r1.spec.ts'],
  workers: 1, timeout: 30000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Firefox'], launchOptions: prefs } },
    { name: 'phone', use: { ...devices['Desktop Firefox'], viewport: { width: 390, height: 664 }, deviceScaleFactor: 3, hasTouch: true, launchOptions: prefs } },
  ],
  webServer: { command: 'python3 -u tools/playwright-server.py', cwd: '..', port: 8765, reuseExistingServer: false, stderr: 'ignore' } });
