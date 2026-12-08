import { defineConfig, devices } from '@playwright/test';
import base from './playwright.config';

const url = 'http://127.0.0.1:8765';
export default defineConfig({
  ...base,
  testMatch: ['ensikeikka.spec.ts', 'navigation.spec.ts', 'practice.spec.ts', 'riffikaiku.spec.ts', 'storage-writes.spec.ts', 'a-lukumerkinnat.spec.ts', 'tallennuseheys-ui.spec.ts'],
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--mute-audio', '--disable-audio-output'] } } },
    { name: 'phone', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium', launchOptions: { args: ['--mute-audio', '--disable-audio-output'] } } },
    { name: 'vanhat-osoitteet', testMatch: 'visualizer.spec.ts', grep: /vanha harjoitustaustaosoite|vanha oktaavilinkki/, use: { ...devices['Desktop Chrome'] } },
    { name: 'phone-webkit', testMatch: ['ensikeikka.spec.ts', 'storage-writes.spec.ts', 'a-lukumerkinnat.spec.ts', 'tallennuseheys-ui.spec.ts'], use: { ...devices['iPhone 13'] } },
  ],
  webServer: { command: 'python3 tools/playwright-server.py', url, reuseExistingServer: false },
});
