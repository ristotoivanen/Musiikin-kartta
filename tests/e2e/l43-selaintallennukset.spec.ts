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
  expect((await stored(page, riffKey)).results).toBeUndefined();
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
