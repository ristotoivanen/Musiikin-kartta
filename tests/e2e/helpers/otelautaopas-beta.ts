import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';

const fixture = fileURLToPath(new URL('../fixtures/otelautaopas-beta.fixture', import.meta.url));

/** RC:ssä beta-oppaan selainregressiot ajetaan paikallisella HTML-fixturella ja nykyisillä JS-tiedostoilla. */
export async function mountBetaGuide(page: Page) {
  await page.route(/\/otelautaopas-beta\.html(?:\?|$)/, route => route.fulfill({
    path: fixture,
    contentType: 'text/html; charset=utf-8',
  }));
}
