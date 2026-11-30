import { defineConfig, devices } from '@playwright/test';
export default defineConfig({ testDir: './tests/e2e', testMatch: ['visualizer.spec.ts','otelautaopas-beta.spec.ts','navigation.spec.ts','responsive.spec.ts','aihesivut.spec.ts','yhteensopivuus-117.spec.ts','lukumerkinnat.spec.ts','ensikeikka-toinen-ilta.spec.ts'], fullyParallel: true, timeout: 90000, retries: 0, use: { baseURL: 'http://127.0.0.1:8765' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Safari'] } }, { name: 'phone', use: { ...devices['iPhone 13'] } }],
  webServer: { command: 'python3 tools/playwright-server.py', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
