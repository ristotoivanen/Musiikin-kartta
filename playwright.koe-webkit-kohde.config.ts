import { defineConfig } from '@playwright/test';
import koko from './playwright.koe-webkit.config';
export default defineConfig({ ...koko, testMatch: [
  'rytmi-ydinopinnot', 'savelnimet-ydinopinnot', 'otelauta-ydinopinnot', 'soinnut-kokonaisuudet', 'ydinopinnot-yhteinen-ui', 'ydinopinnot-scroll',
  'kitaran-lahtosivu', 'kitaran-minitunnit', 'kitaran-otelaudan-geometria-144', 'intervallimuisti', 'osiot', 'musapelit-142', 'betapelien-navigointi',
  'sointipaja-prototype', 'sointipaja-challenge', 'sointipaja-mobiiliasettelu', 'savelverkko', 'riffikaiku', 'practice', 'song-chords', 'song-start-readiness',
].map(nimi => `${nimi}.spec.ts`) });
