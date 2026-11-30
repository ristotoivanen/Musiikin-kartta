import { defineConfig, devices } from '@playwright/test';
export default defineConfig({ testDir: './tests/e2e', fullyParallel: true, timeout: 30000, retries: 0, use: { baseURL: 'http://127.0.0.1:8765' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } } }],
  webServer: { command: 'python3 tools/playwright-server.py', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
