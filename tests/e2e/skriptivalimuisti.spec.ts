import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { expect, test } from '@playwright/test';

const root = new URL('../../', import.meta.url);
const paths = ['/savelverkko.html', '/sointipaja-prototyyppi.html', '/otelautaharjoittelija.html'];
const oldFretboard = 'globalThis.MusicMapFretboard = { legacy: true };';
const oldModule = 'document.documentElement.dataset.legacyModule = "true"; export {};';
const legacyHtml = `<!doctype html><html lang="fi"><title>Aiempi versio</title>
<script src="/assets/otelauta.js"></script>
<script type="module" src="/assets/seventh-voicings.js"></script>`;
const scriptCache = 'public, max-age=14400, must-revalidate';

test('lämmin selainvälimuisti säilyttää toimivan otelaudan päivityksessä ja palautuksessa', async ({ page }) => {
  let release = 'old';
  const requests: string[] = [];
  const server = createServer((request, response) => {
    const { pathname, search } = new URL(request.url ?? '/', 'http://localhost');
    const isLegacy = release === 'old';
    const isAsset = /^\/assets\/[a-z\d_.-]+\.(?:css|js|svg)$/.test(pathname);
    const isPage = paths.includes(pathname) || pathname === '/vanha.html';
    if (!isAsset && !isPage) {
      response.writeHead(404).end();
      return;
    }

    requests.push(release + ' ' + pathname + search);
    const extension = extname(pathname);
    const contentTypes: Record<string, string> = {
      '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
    };
    response.setHeader('Content-Type', contentTypes[extension]);
    response.setHeader('Cache-Control', extension === '.js' ? scriptCache : 'public, max-age=0, must-revalidate');
    if (pathname === '/vanha.html') response.end(legacyHtml);
    else if (isLegacy && pathname === '/assets/otelauta.js') response.end(oldFretboard);
    else if (isLegacy && pathname === '/assets/seventh-voicings.js') response.end(oldModule);
    else response.end(readFileSync(new URL('.' + pathname, root)));
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('Testipalvelimen portti puuttuu');
  const origin = 'http://127.0.0.1:' + address.port;
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  try {
    await page.goto(origin + '/vanha.html');
    await expect(page.locator('html')).toHaveAttribute('data-legacy-module', 'true');
    await page.goto(origin + '/vanha.html?toinen-kaynti=1');
    await expect(page.locator('html')).toHaveAttribute('data-legacy-module', 'true');
    for (const asset of ['otelauta', 'seventh-voicings']) {
      expect(requests.filter(request => request === 'old /assets/' + asset + '.js')).toHaveLength(1);
    }

    release = 'new';
    await page.goto(origin + paths[0]);
    await expect(page.locator('.fret-note').first()).toBeVisible();
    await page.goto(origin + paths[1]);
    await expect(page.locator('#board svg')).toBeVisible();
    await page.goto(origin + paths[2] + '?toonikka=A&asteikko=dorian#oktaavit');
    await expect(page.locator('#board svg')).toBeVisible();
    for (const asset of ['otelauta', 'visualizer', 'soinnut-beta', 'sointuotteet', 'seventh-voicings']) {
      expect(requests, asset).toContainEqual(expect.stringMatching(
        new RegExp('^new /assets/' + asset + '\\.js\\?v=[0-9a-f]{10}$')
      ));
    }
    expect(errors).toEqual([]);

    release = 'old';
    await page.goto(origin + '/vanha.html?palautus=1');
    await expect(page.locator('html')).toHaveAttribute('data-legacy-module', 'true');
    await expect.poll(() => page.evaluate(() => (globalThis as typeof globalThis & {
      MusicMapFretboard?: { legacy?: boolean }
    }).MusicMapFretboard?.legacy)).toBe(true);
    expect(errors).toEqual([]);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
