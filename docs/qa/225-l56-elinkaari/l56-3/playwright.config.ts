import { defineConfig, devices } from '@playwright/test';

// #225 / L5.6 L56-3: L5, L5.6 ja L5.5 samoilla skenaarioilla. QA-koe, ei osa julkaisuporttia.
// Käyttö repon juuresta:
//   L56_PUU_L5=<042f78f5-puu> L56_PUU_L56=<55bcb010-puu> L56_PUU_L55=<499f2486-puu> L56_TULOS=<tulos.jsonl> \
//     npx playwright test -c docs/qa/225-l56-elinkaari/l56-3/playwright.config.ts
// Jokainen versio palvellaan omasta puustaan omassa portissaan (8771–8773), jotta bundlet eivät sekoitu.
const trees = { L5: process.env.L56_PUU_L5, 'L5.6': process.env.L56_PUU_L56, 'L5.5': process.env.L56_PUU_L55 };
const ports = { L5: 8771, 'L5.6': 8772, 'L5.5': 8773 } as const;
const versions = (process.env.L56_VERSIOT ?? 'L5,L5.6,L5.5').split(',') as (keyof typeof ports)[];

export default defineConfig({
  testDir: '.',
  testMatch: 'vertailu.spec.ts',
  workers: 1,
  retries: 0,
  timeout: 45000,
  use: { trace: 'off' },
  projects: versions.map(name => ({ name, use: { ...devices['Desktop Safari'], baseURL: `http://127.0.0.1:${ports[name]}` } })),
  webServer: versions.map(name => {
    if (!trees[name]) throw new Error(`Puun polku puuttuu: ${name}`);
    return { command: `python3 -u -m http.server ${ports[name]} --bind 127.0.0.1 --directory "${trees[name]}"`, port: ports[name],
      reuseExistingServer: false, stderr: 'pipe' as const };
  }),
});
