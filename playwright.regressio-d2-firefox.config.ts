import { defineConfig, devices } from '@playwright/test';

// #225 L5.2: D2-saumatestien pysyvä Firefox-portti (.github/workflows/d2-saumat-firefox.yml). Linux-runnerilla
// PulseAudion näennäinen äänilaite, jotta Firefoxin AudioContextin kello etenee (sama menettely kuin A2:ssa ja L5:ssä).
// Ei uusintoja eikä ohituksia: tunnettu sovellusvika hylkää testin. Puhelinkokoa ei ajeta portissa: Firefox ei tue
// isMobile-emulointia, ja kokoemulointi ajetaan QA-matriisissa (docs/qa/225-l52-saumakorjaus/README.md).
export default defineConfig({
  testDir: './tests/e2e',
  // #225 L5.3: R1:n regressiosuoja (song-d2-r1.spec.ts) samaan porttiin.
  testMatch: ['song-d2-saumat.spec.ts', 'song-d2-saumakorjaus.spec.ts', 'song-d2-r1.spec.ts'],
  workers: 1,
  retries: 0,
  timeout: 30000,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [{
    name: 'desktop',
    use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0 } } },
  }],
  webServer: {
    command: 'python3 tools/playwright-server.py',
    url: 'http://127.0.0.1:8765',
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
