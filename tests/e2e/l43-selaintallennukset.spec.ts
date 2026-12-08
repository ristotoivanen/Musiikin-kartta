import { readFile } from 'node:fs/promises';
import { test, expect, type Page } from '@playwright/test';

const trainerKey = 'musiikin-kartta:harjoittelu';
const riffKey = 'musiikin-kartta:riffikaiku:v1';
const recordPrefix = 'musiikin-kartta:sointuhaaste:v1:';
const stored = (page: Page, key: string) => page.evaluate(k => JSON.parse(localStorage.getItem(k) ?? 'null'), key);

for (const timing of ['peräkkäin', 'samanaikaisesti']) {
  test('L4.3: harjoittelijan vastaukset ja harjoituskerrat säilyvät ' + timing, async ({ context, page }) => {
    const other = await context.newPage();
    const url = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
    await Promise.all([page.goto(url), other.goto(url)]);
    for (const tab of [page, other]) await tab.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
    const answer = (tab: Page) => tab.locator('.practice-board button[data-string="5"][data-fret="0"]');
    if (timing === 'samanaikaisesti') {
      await Promise.all([answer(page).dispatchEvent('click'), answer(other).dispatchEvent('click')]);
    } else {
      await answer(page).click();
      await expect.poll(async () => (await stored(page, trainerKey))?.recent?.length).toBe(1);
      await answer(other).click();
    }
    await expect(page.getByTestId('feedback')).toContainText('Oikein');
    await expect(other.getByTestId('feedback')).toContainText('Oikein');
    await expect.poll(async () => {
      const data = await stored(other, trainerKey);
      return [data?.recent?.length, data?.sessions?.length];
    }).toEqual([2, 2]);
    const data = await stored(other, trainerKey);
    expect(new Set(data.recent.map((result: { id: string }) => result.id)).size).toBe(2);
    expect(data.sessions).toHaveLength(2);
    expect(Object.values(data.stats)).toMatchObject([{ attempts: 2, correct: 2 }]);
  });

  test('L4.3: Riffikaiku-pelin läpäisyt ja ennätys säilyvät ' + timing, async ({ context, page }) => {
    const other = await context.newPage();
    const url = '/riffikaiku.html?tila=peli';
    await context.addInitScript(key => {
      if (localStorage.getItem(key) === null) localStorage.setItem(key, JSON.stringify({
        version: 1, structure: 'kotitreenit', tutorialDone: true, input: 'board', stats: { mic: {}, board: {} },
      }));
    }, riffKey);
    await Promise.all([page.goto(url), other.goto(url)]);
    for (const tab of [page, other]) {
      await tab.locator('.riff-play-button').click();
      await tab.getByRole('button', { name: 'Nyt riffataan!' }).click();
      await expect(tab.getByTestId('riff-status')).toContainText('Sinun vuorosi');
    }
    const cell = (tab: Page, fret: number) => tab.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`);
    async function play(tab: Page, frets: number[]) {
      for (const fret of frets) await cell(tab, fret).click();
    }
    // Toinen soittaja saa yhden virheen ennen kuin soittaa ottonsa loppuun.
    await play(page, [0, 1, 3]);
    await play(other, [5, 0, 1, 3]);
    if (timing === 'samanaikaisesti') {
      await Promise.all([cell(page, 1).dispatchEvent('click'), cell(other, 1).dispatchEvent('click')]);
    } else {
      await cell(page, 1).click();
      await expect.poll(async () => (await stored(page, riffKey))?.results?.length).toBe(1);
      await cell(other, 1).click();
    }
    await expect.poll(async () => (await stored(other, riffKey))?.results?.length).toBe(2);
    const data = await stored(other, riffKey);
    expect(data.stats.board['b-kaari']).toMatchObject({ done: 2, passed: 1, best: 0 });
    expect(data.run.board.passed).toContain('b-kaari');
  });

}

test('L4.3: eri asetukset säilyvät ja saman asetuksen viimeisin valinta voittaa', async ({ context, page }) => {
  const other = await context.newPage();
  const url = '/kitaraharjoittelija.html?vanha=1';
  await Promise.all([page.goto(url), other.goto(url)]);
  for (const tab of [page, other]) {
    await tab.getByText('Lisäasetukset: alue, kierroksen pituus ja tarkistus').click();
  }
  const rounds = (tab: Page) => tab.getByLabel('Kierroksen pituus');
  await rounds(page).selectOption('20');
  await expect.poll(async () => (await stored(page, trainerKey))?.settings?.rounds).toBe(20);
  await other.getByLabel('Sävelnimien kirjoitusasu').selectOption('true');
  await expect.poll(async () => (await stored(other, trainerKey))?.settings).toMatchObject({ rounds: 20, flats: true });
  await rounds(other).selectOption('0');
  await expect.poll(async () => (await stored(page, trainerKey))?.settings).toMatchObject({ rounds: 0, flats: true });
});

test('L4.3: vanha harjoituskierros ei palauta toisessa välilehdessä poistettuja vastauksia', async ({ context, page }) => {
  const other = await context.newPage();
  const url = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
  await page.goto(url);
  await page.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
  const answer = page.locator('.practice-board button[data-string="5"][data-fret="0"]');
  await answer.click();
  await expect.poll(async () => (await stored(page, trainerKey))?.sessions?.length).toBe(1);

  await other.goto(url);
  await other.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
  other.once('dialog', dialog => dialog.accept());
  await other.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
  await expect.poll(async () => (await stored(other, trainerKey))?.recent?.length).toBe(0);

  await page.getByRole('button', { name: 'Seuraava kysymys' }).click();
  await answer.click();
  await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await expect.poll(async () => (await stored(other, trainerKey))?.sessions?.[0]?.count).toBe(1);
  expect((await stored(other, trainerKey)).recent).toHaveLength(1);
});

test('L4.3: myöhään valmistuva Sointuhaasteen pienempi kirjoitus säilyttää ennätyksen', async ({ context, page }) => {
  const high = await context.newPage();
  await context.addInitScript(() => {
    Math.random = () => 0;
    let gameTime = 0;
    Object.defineProperty(performance, 'now', { value: () => gameTime });
    Object.assign(window, { expireSointuRound: () => { gameTime += 30_000; } });
  });
  await page.addInitScript(prefix => {
    // Siirrä ensimmäinen vanhan numerotallenteen kirjoitus. Peli lukee ensin lähtöarvon.
    const original = Storage.prototype.setItem;
    let deferred = () => {};
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith(prefix) && key.endsWith(']')) {
        deferred = () => original.call(this, key, value);
        return;
      }
      original.call(this, key, value);
    };
    Object.assign(window, { flushSointuRecord: () => deferred() });
  }, recordPrefix);
  for (const tab of [page, high]) {
    await tab.goto('/sointipaja-prototyyppi.html');
    await tab.locator('#mode-challenge').click();
    await tab.locator('#challenge-levels input').nth(1).uncheck();
    await tab.locator('#challenge-duration').selectOption('30');
    await tab.locator('#challenge-start').click();
  }
  async function score(tab: Page, root: string) {
    await tab.locator('#roots').getByRole('button', { name: root, exact: true }).click();
    await tab.locator('#answers').getByRole('button', { name: root, exact: true }).click();
  }
  const expire = (tab: Page) => tab.evaluate(() => (window as unknown as { expireSointuRound: () => void }).expireSointuRound());
  await score(page, 'C');
  await expire(page);
  await expect(page.locator('#challenge-result-score')).toHaveText('1 pistettä');
  await score(high, 'C');
  await score(high, 'G');
  await expire(high);
  await expect(high.locator('#challenge-result-best')).toHaveText('2');
  await page.evaluate(() => (window as unknown as { flushSointuRecord: () => void }).flushSointuRecord());
  await high.reload();
  await high.locator('#mode-challenge').click();
  await high.locator('#challenge-levels input').nth(1).uncheck();
  await high.locator('#challenge-duration').selectOption('30');
  await expect(high.locator('#challenge-best')).toContainText('2 pistettä');
});

test('UUSI-01: harjoittelijan yhteenveto avautuu ja epäonnistunut tallennus näkyy', async ({ page }) => {
  await stallAndBlockStorage(page, trainerKey);
  await page.goto('/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0');
  await page.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
  await page.locator('.practice-board button[data-string="5"][data-fret="0"]').click();
  await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await expect(page.getByTestId('round-summary')).toContainText('Harjoitus lopetettu', { timeout: 10_000 });
  await expect(page.getByText('Selaintallennusta ei voitu vahvistaa.', { exact: false })).toBeVisible();
  expect(await stored(page, trainerKey)).toBeNull();
});

test('UUSI-01: Riffikaiun pelitulos avautuu ja epäonnistunut tallennus näkyy', async ({ page }) => {
  await stallAndBlockStorage(page, riffKey, {
    version: 1, structure: 'kotitreenit', tutorialDone: true, input: 'board', stats: { mic: {}, board: {} },
  });
  await page.goto('/riffikaiku.html?tila=peli');
  await page.locator('.riff-play-button').click();
  await page.getByRole('button', { name: 'Nyt riffataan!' }).click();
  await expect(page.getByTestId('riff-status')).toContainText('Sinun vuorosi');
  for (const fret of [0, 1, 3, 1]) {
    await page.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`).click();
  }
  await expect(page.getByTestId('riff-status')).toHaveText('Riffi läpäisty!', { timeout: 10_000 });
  await expect(page.getByRole('status').filter({ hasText: 'Selain ei voinut tallentaa pelin edistymistä' })).toBeVisible();
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Lataa vahvistamattomat riffitulokset' }).click();
  const data = JSON.parse(await readFile(await (await pending).path(), 'utf8'));
  expect(data.game).toMatchObject([{ riff: 'b-kaari', passed: true }]);
  expect(data.practice).toEqual([]);
  expect((await stored(page, riffKey)).results).toBeUndefined();
});

test('UUSI-01.3: erillinen riffiharjoituksen vienti sisältää vain vahvistamattomat muutokset', async ({ page }) => {
  const key = 'musiikin-kartta:riffikaiku:harjoitus:v1';
  await stallAndBlockStorage(page, key, {
    version: 1, marked: { 'g-toisto': 10 }, heard: {}, last: null,
  });
  await page.goto('/riffikaiku.html?tila=harjoitus');
  await page.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' }).click();
  await page.getByTestId('mark-practiced').click();
  await expect(page.getByTestId('mark-practiced')).toHaveAttribute('aria-pressed', 'true');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Lataa vahvistamattomat riffitulokset' }).click();
  const data = JSON.parse(await readFile(await (await pending).path(), 'utf8'));
  expect(data.game).toEqual([]);
  expect(data.practice).toContainEqual({ kind: 'mark', riff: 'b-kaari', markedAt: expect.any(Number) });
  expect(data.practice.map(({ riff }: { riff: string }) => riff)).not.toContain('g-toisto');
  expect((await stored(page, key)).marked).toEqual({ 'g-toisto': 10 });
});

async function stallAndBlockStorage(page: Page, key: string, initial?: Record<string, unknown>) {
  await page.addInitScript(({ key, initial }) => {
    if (initial) localStorage.setItem(key, JSON.stringify(initial));
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('Täynnä', 'QuotaExceededError');
      setItem.call(this, name, value);
    };
    IDBFactory.prototype.open = () => ({} as IDBOpenDBRequest);
  }, { key, initial });
}

async function abortReceipt(page: Page, key: string) {
  await page.evaluate(key => {
    const set = Storage.prototype.setItem;
    const put = IDBObjectStore.prototype.put;
    let wrote = false;
    let aborted = false;
    Storage.prototype.setItem = function (name, value) {
      set.call(this, name, value);
      if (name === key) wrote = true;
    };
    IDBObjectStore.prototype.put = function (value, name) {
      const request = put.call(this, value, name);
      if (name === key && wrote && !aborted) {
        aborted = true;
        this.transaction.abort();
      }
      return request;
    };
  }, key);
}

async function staleReadOnce(page: Page, key: string, value: string) {
  await page.evaluate(({ key, value }) => {
    const getIdb = IDBObjectStore.prototype.get;
    const getLocal = Storage.prototype.getItem;
    let active = false;
    let injected = false;
    Storage.prototype.getItem = function (name) {
      if (active && name === key && !injected) {
        injected = true;
        document.documentElement.dataset.storageStaleRead = name;
        return value;
      }
      return getLocal.call(this, name);
    };
    IDBObjectStore.prototype.get = function (name) {
      const request = getIdb.call(this, name);
      if (name === key) {
        const onsuccess = Object.getOwnPropertyDescriptor(IDBRequest.prototype, 'onsuccess')!;
        Object.defineProperty(request, 'onsuccess', {
          set(callback: (event: Event) => void) {
            onsuccess.set!.call(this, (event: Event) => {
              active = true;
              try { callback.call(this, event); } finally { active = false; }
            });
          },
        });
      }
      return request;
    };
  }, { key, value });
}

test('UUSI-01.2: Riffikaiku säilyttää kuittaamattoman läpäisyn ja parhaan tuloksen', async ({ context, page }) => {
  const other = await context.newPage();
  const raw = JSON.stringify({ version: 1, structure: 'kotitreenit', tutorialDone: true, input: 'board' });
  await context.addInitScript(({ key, raw }) => {
    if (localStorage.getItem(key) === null) localStorage.setItem(key, raw);
  }, { key: riffKey, raw });
  await Promise.all([page.goto('/riffikaiku.html?tila=peli'), other.goto('/riffikaiku.html?tila=peli')]);
  for (const tab of [page, other]) {
    await tab.locator('.riff-play-button').click();
    await tab.getByRole('button', { name: 'Nyt riffataan!' }).click();
    await expect(tab.getByTestId('riff-status')).toContainText('Sinun vuorosi');
  }
  await abortReceipt(page, riffKey);
  const play = async (tab: Page, frets: number[]) => {
    for (const fret of frets) {
      await tab.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`).click();
    }
  };
  await play(page, [0, 1, 3, 1]);
  await expect(page.getByTestId('riff-status')).toHaveText('Riffi läpäisty!');
  await expect(page.getByRole('status').filter({ hasText: 'Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.' })).toBeVisible();
  expect((await stored(page, riffKey)).results).toHaveLength(1);
  await staleReadOnce(other, riffKey, raw);
  await play(other, [5, 0, 1, 3, 1]);
  await expect(other.locator('html')).toHaveAttribute('data-storage-stale-read', riffKey);
  await expect.poll(async () => (await stored(other, riffKey)).results.length).toBe(2);
  expect((await stored(other, riffKey)).stats.board['b-kaari']).toMatchObject({ done: 2, passed: 1, best: 0 });
});

test('UUSI-01.2: harjoituskuittauksen poisto säilyy epävarman kuittauksen jälkeen', async ({ context, page }) => {
  const key = 'musiikin-kartta:riffikaiku:harjoitus:v1';
  const raw = JSON.stringify({ version: 1, marked: { 'b-kaari': 10 }, heard: { 'b-kaari': 2 }, last: null });
  const other = await context.newPage();
  await context.addInitScript(({ key, raw }) => {
    if (localStorage.getItem(key) === null) localStorage.setItem(key, raw);
  }, { key, raw });
  await Promise.all([page.goto('/riffikaiku.html?tila=harjoitus'), other.goto('/riffikaiku.html?tila=harjoitus')]);
  await page.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' }).click();
  await other.locator('.riff-set-item').filter({ hasText: 'Kaksi samaa' }).click();
  await page.evaluate(key => navigator.locks.request(key, () => undefined), key);
  const predecessor = await page.evaluate(key => localStorage.getItem(key)!, key);
  await abortReceipt(page, key);
  await page.getByTestId('mark-practiced').click();
  await expect(page.getByRole('status').filter({ hasText: 'Riffiharjoitus on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.' })).toBeVisible();
  expect((await stored(page, key)).marked).toEqual({});

  await staleReadOnce(other, key, predecessor);
  await other.getByTestId('mark-practiced').click();
  await expect(other.locator('html')).toHaveAttribute('data-storage-stale-read', key);
  await expect.poll(async () => Object.keys((await stored(other, key)).marked)).toEqual(['g-toisto']);
  expect((await stored(other, key)).heard).toEqual({ 'b-kaari': 2 });
});

test('UUSI-01.2: vanhan harjoituskentän siivouksen epävarma kuittaus säilyttää migroidut tiedot', async ({ page, context }) => {
  const key = 'musiikin-kartta:riffikaiku:harjoitus:v1';
  const practice = { marked: { 'b-kaari': 10 }, heard: { 'b-kaari': 2 }, last: null };
  const raw = JSON.stringify({ version: 1, structure: 'kotitreenit', tutorialDone: true, input: 'board', practice });
  await page.goto('/book/index.html');
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key: riffKey, raw });
  // Asenna kuittausvika sivun alussa, sillä migraatio käynnistyy jo ladattaessa.
  await page.addInitScript(key => {
    const set = Storage.prototype.setItem;
    const put = IDBObjectStore.prototype.put;
    let removed = false;
    Storage.prototype.setItem = function (name, value) {
      set.call(this, name, value);
      if (name === key && !Object.hasOwn(JSON.parse(value), 'practice')) removed = true;
    };
    IDBObjectStore.prototype.put = function (value, name) {
      const request = put.call(this, value, name);
      if (name === key && removed) {
        removed = false;
        this.transaction.abort();
      }
      return request;
    };
  }, riffKey);
  await page.goto('/riffikaiku.html?tila=harjoitus');
  await expect(page.getByRole('status').filter({ hasText: 'Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.' })).toBeVisible();
  expect((await stored(page, riffKey)).practice).toBeUndefined();
  expect(await stored(page, key)).toMatchObject(practice);

  const other = await context.newPage();
  await other.goto('/riffikaiku.html?tila=peli');
  await other.locator('.riff-play-button').click();
  await other.getByRole('button', { name: 'Nyt riffataan!' }).click();
  await expect(other.getByTestId('riff-status')).toContainText('Sinun vuorosi');
  await staleReadOnce(other, riffKey, raw);
  for (const fret of [0, 1, 3, 1]) {
    await other.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`).click();
  }
  await expect(other.locator('html')).toHaveAttribute('data-storage-stale-read', riffKey);
  await expect(other.getByTestId('riff-status')).toHaveText('Riffi läpäisty!');
  await expect.poll(async () => (await stored(other, riffKey)).results.length).toBe(1);
  expect((await stored(other, riffKey)).practice).toBeUndefined();
  expect(await stored(other, key)).toMatchObject(practice);
});
