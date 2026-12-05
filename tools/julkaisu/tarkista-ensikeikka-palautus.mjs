import { strict as assert } from 'node:assert';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { expect } from '@playwright/test';

const [main, originalRc, rollback, engine = 'chromium'] = process.argv.slice(2);
const browserType = { chromium, firefox, webkit }[engine];
if (!main || !originalRc || !rollback || !browserType) {
  throw new Error('Anna main-, alkuperäinen RC- ja palautuskoontihakemisto sekä selain (chromium, firefox tai webkit).');
}
const fixed = fileURLToPath(new URL('../../', import.meta.url));
const key = 'musiikin-kartta:ensikeikka';
const origin = 'http://127.0.0.1:31846';
const game = origin + '/pelit/ensikeikka/';
const browser = await browserType.launch({ timeout: 30000 });

async function exercise(legacy) {
  const context = await browser.newContext();
  let version = main;
  let navigation = 0;
  try {
    await context.route(origin + '/**', async route => {
      const { pathname } = new URL(route.request().url());
      const file = resolve(version, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
      // Reititys vaihtaa levyllä olevaa koontia, jolloin välilehtien origin ja selaimen tallenne säilyvät.
      try {
        await access(file);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        await route.fulfill({ status: 404 });
        return;
      }
      await route.fulfill({ path: file });
    });
    const page = await context.newPage();
    const button = (tab, name) => tab.getByRole('button', { name, exact: true });
    const open = async (tab, root) => {
      version = root;
      await tab.goto(game + '?vaihto=' + ++navigation + '#keikkalista');
    };
    const raw = tab => tab.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
    const saved = async expected => assert.deepEqual(await raw(page), expected && { version: 1, completed: expected });
    async function play(tab, start, id, ending, old = false) {
      await button(tab, start).click();
      await expect(tab.getByRole('heading', { name: new RegExp(`^Kappale ${id} –`) })).toBeVisible();
      if (old) await button(tab, 'Kuuntele keskeneräinen kappale').click();
      await button(tab, 'Lopetus ' + ending).click({ timeout: 20000 });
      await expect(button(tab, 'Tarkista valintani')).toBeEnabled({ timeout: 20000 });
      await button(tab, 'Tarkista valintani').click();
      await button(tab, 'Soita valmis kappale').click();
    }
    const finished = tab => expect(tab.getByRole('heading', { name: 'Kappale valmis!' })).toBeVisible({ timeout: 30000 });
    async function perform(...args) {
      await play(...args);
      await finished(args[0]);
    }
    async function reset(tab) {
      tab.once('dialog', dialog => dialog.accept());
      await button(tab, 'Aloita alusta').click();
      await expect.poll(() => raw(tab)).toBeNull();
    }

    await open(page, main);
    await page.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 1, completed: [1, 2] })), key);
    await page.reload();
    await expect(page.getByText('2 / 5 kappaletta suoritettu')).toBeVisible();

    const candidate = legacy ? originalRc : fixed;
    const fallback = legacy ? main : rollback;
    await open(page, candidate);
    await perform(page, 'Aloita suoraan keikasta 2', 6, 'B');
    await saved([1, 2, 6]);
    await open(page, fallback);
    await saved([1, 2, 6]);
    await perform(page, 'Jatka keikkaa 1', 3, 'A', true);
    await saved(legacy ? [1, 2, 3] : [1, 2, 3, 6]);
    await open(page, candidate);
    await expect(page.getByText(`${legacy ? 0 : 1} / 4 kappaletta suoritettu`)).toBeVisible();
    console.log(engine, legacy ? 'Alkuperäinen vika toistui' : 'Valmisteltu palautus säilytti molempien versioiden suoritukset', await raw(page));

    const oldTab = await context.newPage();
    await open(oldTab, fallback);
    await reset(oldTab);
    if (!legacy) await expect(page.getByText('0 / 4 kappaletta suoritettu')).toBeVisible();
    await open(page, candidate);
    await expect(page.getByText('0 / 4 kappaletta suoritettu')).toBeVisible();
    await saved(null);
    if (legacy) return;

    await perform(page, 'Aloita suoraan keikasta 2', 6, 'B');
    await saved([6]);
    await open(page, rollback);
    await saved([6]);
    await open(page, fixed);
    await expect(page.getByText('1 / 4 kappaletta suoritettu')).toBeVisible();
    await reset(page);
    await open(oldTab, rollback);
    await expect(oldTab.getByText('0 / 5 kappaletta suoritettu')).toBeVisible();
    await open(page, fixed);
    await saved(null);
    console.log(engine, 'Molempien versioiden nollaus ja toistuvat versionvaihdot läpäisivät');

    await page.evaluate(k => localStorage.setItem(k, JSON.stringify({ version: 1, completed: [1, 2] })), key);
    await open(oldTab, rollback);
    await open(page, fixed);
    await page.evaluate(k => new Promise(ready => {
      void navigator.locks.request(k, () => new Promise(release => {
        window.releaseTestLock = release;
        ready();
      }));
    }), key);
    try {
      await Promise.all([
        play(page, 'Aloita suoraan keikasta 2', 6, 'B'),
        play(oldTab, 'Jatka keikkaa 1', 3, 'A', true),
      ]);
      await expect.poll(() => page.evaluate(async k =>
        (await navigator.locks.query()).pending.filter(lock => lock.name === k).length, key),
      { timeout: 30000 }).toBe(2);
      await saved([1, 2]);
    } finally {
      await page.evaluate(() => window.releaseTestLock());
    }
    await Promise.all([finished(page), finished(oldTab)]);
    await saved([1, 2, 3, 6]);
    console.log(engine, 'Saman originin yhtäaikaiset kirjoitukset jonoutuivat ja säilyivät');
  } finally {
    await context.close();
  }
}

try {
  await exercise(true);
  await exercise(false);
} finally {
  await browser.close();
}
