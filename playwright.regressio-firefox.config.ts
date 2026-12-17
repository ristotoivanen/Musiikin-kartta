import { defineConfig, devices } from '@playwright/test';

// Beta-regressio (#222): kevyt Firefox-savutesti työpöytäkoossa. Reitit, tallennus, vanhat osoitteet,
// vieritys ja näppäimistö ilman äänentoistoa: Linux-runnerilla ei ole äänilaitetta, eikä Firefoxin
// AudioContextin kello silloin etene. Perustelu ja mitattu kattavuus: docs/qa/beta-regressio-ci-222/README.md
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: [
    'aihelista.spec.ts', 'beta-regressio-audit.spec.ts', 'betapelien-navigointi.spec.ts', 'kitaran-lahtosivu.spec.ts',
    'musapelit-142.spec.ts', 'ydinopinnot-scroll.spec.ts', 'yhteensopivuus-117.spec.ts', 'vakautus-225.spec.ts', 'storage-writes.spec.ts', 'tallennuseheys-ui.spec.ts',
  ],
  fullyParallel: true,
  timeout: 30000,
  retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Firefox'] } }],
  webServer: {
    command: 'python3 tools/playwright-server.py',
    url: 'http://127.0.0.1:8765',
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
