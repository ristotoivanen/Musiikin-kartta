import { defineConfig, devices } from '@playwright/test';

// Beta-regressio (#222): kohdennettu WebKit. Korvaa aihekohtaiset webkit-konfiguraatiot (#142, #143, #163,
// Otelauta, yhteinen vieritys/fokus) yhtenä joukkona, kokonaisina testitiedostoina ilman otsikkosuodattimia.
// Emulaatio ei korvaa fyysistä iPhone/Safari-koetta eikä kuuntelua.
//
// Projektien nimet ovat samat kuin Chromiumissa, koska osa testeistä valitsee puhelinhaaran nimellä 'phone'.
// Chromiumin äänilähtöargumentteja ei anneta WebKitille. Joukon ulkopuolelle jätetyt tiedostot, mitattu syy ja
// niiden ajopolku Chromiumissa: docs/qa/beta-regressio-ci-222/README.md
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: [
    // Aihesivut ja Ydinopinnot
    'rytmi-ydinopinnot.spec.ts', 'savelnimet-ydinopinnot.spec.ts', 'otelauta-ydinopinnot.spec.ts', 'soinnut-kokonaisuudet.spec.ts',
    'kitaran-lahtosivu.spec.ts', 'kitaran-minitunnit.spec.ts', 'intervallimuisti.spec.ts', 'aihelista.spec.ts', 'osiot.spec.ts',
    // Ääni, mikrofoni ja pelit
    'practice.spec.ts', 'riffikaiku.spec.ts', 'riffikaiku-mikrofoni-elinkaari.spec.ts', 'ensikeikka.spec.ts', 'sointipaja-prototype.spec.ts', 'sointipaja-challenge.spec.ts',
    'savelverkko.spec.ts', 'song-chords.spec.ts', 'song-start-readiness.spec.ts', 'learning-paths.spec.ts', 'mode-paths.spec.ts',
    'melodic-pilots.spec.ts',
    // Mobiili, vieritys, fokus, saavutettavuus ja tallennus
    'ydinopinnot-scroll.spec.ts', 'ydinopinnot-yhteinen-ui.spec.ts', 'sointipaja-mobiiliasettelu.spec.ts', 'musapelit-142.spec.ts',
    'kitaran-otelaudan-geometria-144.spec.ts', 'betapelien-navigointi.spec.ts', 'ensikeikka-paluu-teema.spec.ts', 'beta-regressio-audit.spec.ts', 'vakautus-225.spec.ts', 'storage-writes.spec.ts', 'tallennuseheys-ui.spec.ts', 'l43-selaintallennukset.spec.ts', 'skriptivalimuisti.spec.ts',
  ],
  fullyParallel: true,
  timeout: 30000,
  retries: 0,
  use: { baseURL: 'http://127.0.0.1:8765', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Safari'] } },
    { name: 'phone', use: { ...devices['iPhone 13'] } },
  ],
  webServer: {
    command: 'python3 tools/playwright-server.py',
    url: 'http://127.0.0.1:8765',
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
