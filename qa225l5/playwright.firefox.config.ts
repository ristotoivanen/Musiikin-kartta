import { defineConfig, devices } from '@playwright/test';
// Tutkimus #225 L5: D2-saumatesti Firefoxissa PulseAudion näennäisellä äänilaitteella (sama menettely kuin A2:ssa, qa/225-a2-firefox).
// Firefox ei käynnisty kehityskoneen macOS 27:ssä (sandbox_extension_issue), joten koe ajetaan Linux-runnerilla.
export default defineConfig({ testDir: '../tests/e2e', testMatch: ['song-d2-saumat.spec.ts'], fullyParallel: true, timeout: 30000, retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } } }],
  webServer: { command: 'python3 tools/playwright-server.py', cwd: '..', url: 'http://127.0.0.1:8765', reuseExistingServer: false, stderr: 'ignore' } });
