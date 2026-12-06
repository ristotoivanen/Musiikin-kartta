import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5: AudioBufferSourcen ajastusennakon kontrollikoe Firefoxissa ja Chromiumissa (ei soitinta).
export default defineConfig({ testDir: '.', testMatch: ['ennakko.spec.ts'], workers: 1, timeout: 240000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765' },
  projects: [
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } } },
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--mute-audio', '--disable-audio-output'] } } },
  ],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: '..', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
