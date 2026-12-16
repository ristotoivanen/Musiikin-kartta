import { readFile } from 'node:fs/promises';
import { test, expect, type Page } from '@playwright/test';

// #225 UUSI-01.6: tallennuseheyden käyttöliittymä. Nollauksen epäonnistuminen (Y1), tuntemattoman tallennusversion
// kopio nollauksessa (Y2, Firefoxissa havaittu tapaus K1) ja Riffikaiun selitysteksti (Y3). Tallentaja
// (shared/storage-writes.ts) on sama kuin UUSI-01.5:ssä. Viat ovat synteettisiä: korvattu Storage-metodi.
// UUSI-01.7 lisää SIM-225.2:n havaintojen S2-01–S2-04 regressiot (iOS-simulaattori, docs/qa/225-sim2 #251).
const trainerKey = 'musiikin-kartta:harjoittelu';
const riffKey = 'musiikin-kartta:riffikaiku:v1';
const dbName = 'musiikin-kartta:tallennusjarjestys';
const trainer = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const future = JSON.stringify({ version: 99, recent: [], stats: {}, sessions: [], settings: {} });

type Journal = { confirmed?: { raw: string }; kept?: { reason: string; raw: string }[] };

const start = (page: Page) => page.getByRole('button', { name: /^Aloita (harjoitus|uusi kierros)$/ });
const resetButton = (page: Page) => page.getByRole('button', { name: 'Poista harjoitustulokset' });
const note = (page: Page) => page.getByTestId('progress-note');
const results = (raw?: string | null) => raw ? (JSON.parse(raw).recent ?? []).length as number : undefined;

/** Vastaa yhteen kysymykseen nauhalla 0 ja lopettaa kierroksen. */
async function answer(page: Page) {
  await start(page).click();
  const feedback = page.getByTestId('feedback');
  for (const string of [5, 4, 3, 2, 1, 0]) {
    await page.locator(`.practice-board button[data-string="${string}"][data-fret="0"]`).click();
    if (await expect(feedback).toContainText('Oikein', { timeout: 1_500 }).then(() => true, () => false)) break;
  }
  await expect(feedback).toContainText('Oikein');
  await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await expect(start(page)).toBeVisible();
}

/** Odottaa, että tallennusjono on tyhjä (sama Web Locks -avain kuin tallentajalla). */
const idle = (page: Page, key = trainerKey) => page.evaluate(key => navigator.locks.request(key, () => undefined), key);

async function journal(page: Page, key = trainerKey) {
  return page.evaluate(({ key, dbName }) => new Promise<Journal | undefined>((resolve, reject) => {
    const opening = indexedDB.open(dbName);
    opening.onupgradeneeded = () => opening.transaction!.abort();
    opening.onerror = () => opening.error?.name === 'AbortError' ? resolve(undefined) : reject(opening.error);
    opening.onsuccess = () => {
      const db = opening.result;
      if (!db.objectStoreNames.contains('writes')) { db.close(); resolve(undefined); return; }
      const request = db.transaction('writes', 'readonly').objectStore('writes').get(key);
      request.onsuccess = () => { db.close(); resolve(request.result); };
      request.onerror = () => { db.close(); reject(request.error); };
    };
  }), { key, dbName });
}

const local = (page: Page, key = trainerKey) => page.evaluate(key => localStorage.getItem(key), key);

/** Korvaa LocalStoragen luvun tai kirjoituksen avaimelle. window.fault = false poistaa vian. */
async function fault(page: Page, kind: 'luku' | 'kiintio', key = trainerKey) {
  await page.evaluate(({ kind, key }) => {
    const target = window as typeof window & { fault?: boolean };
    target.fault = true;
    if (kind === 'luku') {
      const get = Storage.prototype.getItem;
      Storage.prototype.getItem = function (name) {
        if (name === key && target.fault) throw new DOMException('Koe: LocalStorage ei vastaa', 'UnknownError');
        return get.call(this, name);
      };
    } else {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key && target.fault) throw new DOMException('Koe: tallennustila täynnä', 'QuotaExceededError');
        return set.call(this, name, value);
      };
    }
  }, { kind, key });
}
const heal = (page: Page) => page.evaluate(() => { (window as typeof window & { fault?: boolean }).fault = false; });

/** Kerää vahvistusikkunoiden tekstit. Vastaus: hyväksy tai peru seuraavat ikkunat järjestyksessä. */
function dialogs(page: Page) {
  const seen: string[] = [];
  const answers: boolean[] = [];
  page.on('dialog', dialog => {
    seen.push(dialog.message());
    void (answers.shift() ?? true ? dialog.accept() : dialog.dismiss());
  });
  return { seen, next: (...values: boolean[]) => { answers.push(...values); } };
}

async function openTrainer(page: Page) {
  await page.goto(trainer);
  await expect(start(page)).toBeEnabled();
}

async function openSettings(page: Page) {
  const details = page.locator('details:has(> summary:text-is("Varmuuskopio ja tietojen poisto"))');
  if (!await details.evaluate(node => (node as HTMLDetailsElement).open)) await page.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
}

test.describe('UUSI-01.6 / Y1: nollauksen epäonnistuminen', () => {
  test('lukuvirhe hylkää nollauksen ennen kirjoitusta: tuloksia ei poistettu, tiedot ennallaan, uusi yritys onnistuu', async ({ page }) => {
    dialogs(page);
    await openTrainer(page);
    await answer(page);
    await idle(page);
    await openSettings(page);
    await fault(page, 'luku');
    await resetButton(page).click();
    await expect(note(page)).toContainText('Tuloksia ei poistettu');
    const text = await note(page).innerText();
    for (const part of ['Aiemmat tiedot ovat ennallaan.', 'Voit yrittää nollausta uudelleen.', 'Jos virhe toistuu', 'varmuuskopio',
      'ennen kuin poistat sivuston tiedot']) expect(text).toContain(part);
    await expect(note(page)).toHaveClass(/error/);
    await expect(page.getByText('1 vastattua kysymystä', { exact: false })).toBeVisible();
    await idle(page);
    expect(results((await journal(page))?.confirmed?.raw)).toBe(1);
    await heal(page);
    expect(results(await local(page))).toBe(1);
    await resetButton(page).click();
    await expect(note(page)).toHaveText('Harjoitustulokset poistettu.');
    await expect(note(page)).not.toHaveClass(/error/);
    await idle(page);
    expect(results((await journal(page))?.confirmed?.raw)).toBe(0);
    expect(results(await local(page))).toBe(0);
  });

  test('nollaus vahvistui, mutta yhteensopivuuskopiota ei voitu päivittää: ei väitetä tietojen säilyneen', async ({ page }) => {
    dialogs(page);
    await openTrainer(page);
    await answer(page);
    await idle(page);
    await openSettings(page);
    await fault(page, 'kiintio');
    await resetButton(page).click();
    await expect(note(page)).toContainText('Harjoitustulokset poistettiin selaintietokannasta');
    const text = await note(page).innerText();
    expect(text).not.toContain('ennallaan');
    expect(text).not.toContain('ei poistettu');
    await idle(page);
    // Nollaus on vahvistettu. Peilissä on yhä nollausta edeltävä tulos.
    expect(results((await journal(page))?.confirmed?.raw)).toBe(0);
    expect(results(await local(page))).toBe(1);
    await expect(page.getByText('1 vastattua kysymystä', { exact: false })).toHaveCount(0);
    await heal(page);
    await page.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' }).click();
    await expect(page.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' })).toHaveCount(0);
    expect(results(await local(page))).toBe(0);
    // UUSI-01.7 / S2-01: korjattu peili päivittää ilmoituksen. Vanha kehotus ei jää näkyviin.
    await expect(note(page)).toHaveText('Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.');
    await expect(note(page)).not.toHaveClass(/error/);
    await expect(note(page)).not.toContainText('ei voitu vielä päivittää');
  });

  test('S2-01 negatiivinen kontrolli: ilman korjausta peili odottaa -ilmoitus säilyy', async ({ page }) => {
    dialogs(page);
    await openTrainer(page);
    await answer(page);
    await idle(page);
    await openSettings(page);
    await fault(page, 'kiintio');
    await resetButton(page).click();
    await expect(note(page)).toContainText('ei voitu vielä päivittää');
    // Vika jatkuu: tarkistus ei korjaa peiliä, joten ilmoitus ei saa väittää sitä päivitetyksi.
    await page.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' }).click();
    await idle(page);
    await expect(page.getByRole('button', { name: 'Tarkista selaintallennus uudelleen' })).toBeVisible();
    await expect(note(page)).toContainText('ei voitu vielä päivittää');
    await expect(note(page)).toHaveClass(/error/);
    expect(results(await local(page))).toBe(1);
  });

  test('epäonnistumisen jälkeen tilaa ei voitu lukea: ei väitetä tietojen säilyneen eikä poistuneen', async ({ page }) => {
    dialogs(page);
    // Vanha LocalStorage-tallenne ilman vahvistettua sisältöä: tilan tarkistus edellyttää peilin lukua.
    await page.addInitScript(([key, data]) => { if (!localStorage.getItem(key)) localStorage.setItem(key, data); }, [trainerKey, JSON.stringify({
      version: 3, settings: { advance: false }, sessions: [],
      stats: { 'board:exact:solo:0:0': { attempts: 1, correct: 1, errors: 0, totalMs: 1000, lastSeen: 1 } },
      recent: [{ id: 'vanha', item: '0:0', mode: 'note', input: 'board', check: 'exact', expected: 64, played: 64, first: true, errors: 0, ms: 1000, hint: false, at: 1 }],
    })]);
    await openTrainer(page);
    await idle(page);
    expect((await journal(page))?.confirmed).toBeUndefined();
    await openSettings(page);
    await fault(page, 'luku');
    await resetButton(page).click();
    await expect(note(page)).toContainText('Nollausta ei voitu vahvistaa');
    const text = await note(page).innerText();
    expect(text).not.toContain('ennallaan');
    expect(text).toContain('Jos virhe toistuu');
    await expect(note(page)).toHaveClass(/error/);
    await heal(page);
    await resetButton(page).click();
    await expect(note(page)).toHaveText('Harjoitustulokset poistettu.');
  });
});

test('UUSI-01.6 / Y2: nollausikkuna kertoo tuntemattoman tallennusversion kopiosta, ja sen voi ladata ennen nollausta', async ({ page }) => {
  // Firefoxissa havaittu tapaus (UUSI-01.5:n uusintakatselmointi, koe K1): korvattu tuntematon peili jäi kopioksi,
  // jota Poista eriävät kopiot ei koske, ja nollaus poisti sen ilman mainintaa.
  const { seen, next } = dialogs(page);
  await openTrainer(page);
  await answer(page);
  await idle(page);
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [trainerKey, future]);
  await page.reload();
  await expect(start(page)).toBeEnabled();
  const evidence = page.getByTestId('storage-evidence');
  await expect(evidence).toContainText('tuntematon tallennusversio');
  await page.getByRole('button', { name: 'Korvaa yhteensopivuuskopio' }).click();
  await expect(page.getByRole('button', { name: 'Korvaa yhteensopivuuskopio' })).toHaveCount(0);
  expect(seen.at(-1)).toContain('Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi');
  expect(seen.at(-1)).toContain('kopio poistuu, kun poistat harjoitustulokset');
  // UUSI-01.7 / S2-04: passiivin objekti nominatiivissa.
  expect(seen.at(-1)).toContain('Korvataanko tuntemattoman version sisältävä yhteensopivuuskopio (Kitaraharjoittelija)?');
  await idle(page);
  expect((await journal(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);

  // Ilmoitus selittää kopion, eikä Poista eriävät kopiot -painiketta ole (Y3).
  await expect(page.getByTestId('unknown-copies')).toContainText('tuntemattoman tallennusversion kopio');
  await expect(page.getByTestId('unknown-copies')).toContainText('kopio poistuu, kun poistat harjoitustulokset');
  await expect(evidence.getByRole('button', { name: 'Poista eriävät kopiot' })).toHaveCount(0);

  // Kopion voi ladata ennen nollausta.
  const download = page.waitForEvent('download');
  await evidence.getByRole('button', { name: 'Lataa eriävät kopiot' }).click();
  const file = JSON.parse(await readFile((await (await download).path())!, 'utf8'));
  expect(file.copies.map((copy: { reason: string; raw: string }) => [copy.reason, copy.raw])).toEqual([['tuntematon', future]]);

  // Peruttu nollaus ei poista mitään. Ikkuna kertoo kopiosta ja lataamisesta.
  await openSettings(page);
  next(false);
  await resetButton(page).click();
  await expect.poll(() => seen.length).toBe(2);
  expect(seen[1]).toContain('Myös tallessa oleva tuntemattoman tallennusversion kopio poistetaan.');
  expect(seen[1]).toContain('lataa ne ensin painikkeella Lataa eriävät kopiot');
  expect(seen[1]).not.toContain('eriävät kopiot poistetaan');
  // UUSI-01.7 / S2-03: ohje ei nimeä selaimen painiketta (iOS: Kumoa, muut: Peruuta / Cancel).
  expect(seen[1]).not.toMatch(/Peruuta|Kumoa/);
  await idle(page);
  expect((await journal(page))?.kept).toHaveLength(1);
  await expect(page.getByText('1 vastattua kysymystä', { exact: false })).toBeVisible();

  // Hyväksytty nollaus poistaa myös tuntemattoman version kopion, kuten ikkuna kertoi. Poisto ilmoitetaan luetusta tilasta.
  await resetButton(page).click();
  await expect(note(page)).toHaveText('Harjoitustulokset poistettu. Myös tuntemattoman tallennusversion kopio poistettiin.');
  await idle(page);
  expect((await journal(page))?.kept).toBeUndefined();
  await expect(evidence).toHaveCount(0);
});

test('UUSI-01.7 / S2-02: kopio säilyy, kun sama tuntematon versio on yhä peilissä; korvaus ja poisto toimivat ilman tuloksia', async ({ page }) => {
  const { seen, next } = dialogs(page);
  await openTrainer(page);
  await answer(page);
  await idle(page);
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [trainerKey, future]);
  await page.reload();
  await expect(start(page)).toBeEnabled();
  const evidence = page.getByTestId('storage-evidence');
  await expect(evidence.getByRole('button', { name: 'Korvaa yhteensopivuuskopio' })).toBeVisible();
  await idle(page);
  expect((await journal(page))?.kept?.map(entry => entry.reason)).toEqual(['tuntematon']);
  await expect(page.getByTestId('unknown-copies')).toContainText('kun poistat harjoitustulokset, myös silloin, kun tuloksia ei ole');

  // Peili on yhä tuntematon: ikkuna ei lupaa kopion poistoa vaan kertoo syyn ja toimivan reitin.
  await openSettings(page);
  next(false);
  await resetButton(page).click();
  await expect.poll(() => seen.length).toBe(1);
  expect(seen[0]).not.toContain('kopio poistetaan');
  expect(seen[0]).toContain('Selaimen yhteensopivuuskopiossa on yhä tuntematon tallennusversio. Nollaus ei poista sitä');
  expect(seen[0]).toContain('valitse ensin Korvaa yhteensopivuuskopio ja sitten Poista harjoitustulokset');
  expect(seen[0]).toContain('lataa ne ensin painikkeella Lataa eriävät kopiot');

  // Kopion voi ladata ennen poistoa.
  const download = page.waitForEvent('download');
  await evidence.getByRole('button', { name: 'Lataa eriävät kopiot' }).click();
  const file = JSON.parse(await readFile((await (await download).path())!, 'utf8'));
  expect(file.copies.map((copy: { reason: string; raw: string }) => [copy.reason, copy.raw])).toEqual([['tuntematon', future]]);

  // Nollaus poistaa tulokset. Kopio talletetaan heti uudelleen, eikä ilmoitus väitä sitä poistetuksi.
  await resetButton(page).click();
  await expect(note(page)).toContainText('Harjoitustulokset poistettu. Tuntemattoman tallennusversion kopio on yhä tallessa');
  await expect(note(page)).toContainText('valitse ensin Korvaa yhteensopivuuskopio ja sitten Poista harjoitustulokset');
  await expect(note(page)).not.toContainText('kopio poistettiin');
  await idle(page);
  expect((await journal(page))?.kept?.map(entry => [entry.reason, entry.raw])).toEqual([['tuntematon', future]]);
  expect(await local(page)).toBe(future);
  // Tuloksia ei ole, mutta lähde on yhä peilissä: nollaus ei voisi poistaa kopiota.
  await expect(resetButton(page)).toBeDisabled();

  // Annettu reitti: korvaa ensin, sitten poista. Tulosten puuttuminen ei estä poistoa.
  await evidence.getByRole('button', { name: 'Korvaa yhteensopivuuskopio' }).click();
  await expect(evidence.getByRole('button', { name: 'Korvaa yhteensopivuuskopio' })).toHaveCount(0);
  await expect(resetButton(page)).toBeEnabled();
  // Nollauksen ilmoitus seuraa kopiota: korvauksen jälkeen se ei enää väitä tuntemattoman version olevan peilissä.
  await expect(note(page)).toContainText('Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset');
  await expect(note(page)).not.toContainText('edelleen sama tuntematon versio');
  await resetButton(page).click();
  await expect.poll(() => seen.length).toBe(4);
  expect(seen[3]).toMatch(/^Harjoitustuloksia ei ole\. Poistetaanko tallessa oleva tuntemattoman tallennusversion kopio tästä selaimesta\?/);
  await expect(note(page)).toHaveText('Harjoitustulokset poistettu. Myös tuntemattoman tallennusversion kopio poistettiin.');
  await idle(page);
  expect((await journal(page))?.kept).toBeUndefined();
  expect(results(await local(page))).toBe(0);
  await expect(evidence).toHaveCount(0);
  await expect(resetButton(page)).toBeDisabled();
});

test('UUSI-01.6 / Y3: Riffikaiku selittää tuntemattoman tallennusversion kopion ja sen poistotavat', async ({ page }) => {
  const { seen } = dialogs(page);
  await page.addInitScript(([key, value]) => { if (!localStorage.getItem(key)) localStorage.setItem(key, value); }, [riffKey, JSON.stringify({ version: 99 })]);
  await page.goto('/riffikaiku.html');
  // A: yksi ilmoitus (Riffikaiku). B: pelillä ja Riffiharjoituksella omat ilmoituksensa (Riffikaiku-peli).
  const evidence = page.getByTestId('storage-evidence').filter({ hasText: /Riffikaiku(-peli)?:/ });
  await expect(evidence).toContainText(/Riffikaiku(-peli)?: selaimessa on tuntematon tallennusversio/);
  await evidence.getByRole('button', { name: 'Korvaa tuntematon tallenne' }).click();
  const copies = evidence.getByTestId('unknown-copies');
  await expect(copies).toBeVisible();
  expect(seen.at(-1)).toContain('Riffikaiussa kopiota ei voi poistaa erikseen.');
  // UUSI-01.7 / S2-04
  expect(seen.at(-1)).toMatch(/^Korvataanko tuntemattoman version sisältävä tallenne \(Riffikaiku(-peli)?\)\?/);
  await expect(copies).toContainText(/Riffikaiku(-peli)?: tallessa on tuntemattoman tallennusversion kopio\./);
  const text = await copies.innerText();
  for (const part of ['Poista eriävät kopiot poista sitä', 'Riffikaiussa kopiota ei voi poistaa erikseen.', 'kolme uudempaa kopiota',
    'sivuston tiedot poistetaan']) expect(text).toContain(part);
  await expect(evidence.getByRole('button', { name: 'Lataa eriävät kopiot' })).toBeVisible();
  await expect(evidence.getByRole('button', { name: 'Poista eriävät kopiot' })).toHaveCount(0);
  await idle(page, riffKey);
  expect((await journal(page, riffKey))?.kept?.map(entry => entry.reason)).toEqual(['tuntematon']);
});

test.describe('#225 R2: nollaus käyttää vahvistettua tallennustilaa', () => {
  for (const locks of ['käytössä', 'puuttuu', 'hylätään'] as const) {
    test(`sovelluksen nollaus ja seuraava uusi nollaus, Web Locks ${locks}`, async ({ page }) => {
      dialogs(page);
      if (locks !== 'käytössä') await page.addInitScript(mode => {
        Object.defineProperty(navigator, 'locks', { configurable: true, value: mode === 'puuttuu' ? undefined : {
          request: () => Promise.reject(new Error('Kokeen lukitus hylättiin')),
        } });
      }, locks);
      await page.addInitScript(key => {
        if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({
          version: 3, recent: [], stats: {}, sessions: [], settings: { strings: [5], min: 0, max: 0 },
        }));
      }, trainerKey);
      await openTrainer(page);
      for (let round = 0; round < 2; round++) {
        await answer(page);
        await expect.poll(async () => results((await journal(page))?.confirmed?.raw)).toBe(1);
        await expect(page.getByText('1 vastattua kysymystä', { exact: false })).toBeVisible();
        await expect.poll(async () => JSON.parse((await local(page)) ?? '{}').sessions?.length).toBe(1);
        const previous = await local(page);
        await openSettings(page);
        await resetButton(page).click();
        await expect(note(page)).toHaveText('Harjoitustulokset poistettu.');
        expect(results(await local(page))).toBe(0);
        expect(await local(page)).not.toBe(previous);
      }
    });
  }

  for (const change of ['uusi tulos', 'palautus', 'säilytyskopio', 'epäselvä aie', 'saman revision eri sisältö'] as const) {
    test(`vahvistuksen jälkeinen ${change} edellyttää uutta vahvistusta`, async ({ page, context }) => {
      const shown = dialogs(page);
      await openTrainer(page);
      await answer(page);
      await idle(page);
      await openSettings(page);
      const other = await context.newPage();
      dialogs(other);
      await openTrainer(other);

      // Vain nollaavan sivun seuraava lukkopyyntö odottaa. Toisen välilehden kirjoitus pääsee ensin IDB:hen.
      await page.evaluate(() => {
        const original = navigator.locks.request;
        let release!: () => void;
        const gate = new Promise<void>(resolve => { release = resolve; });
        Object.assign(window, { releaseReset: release });
        navigator.locks.request = function (this: LockManager, ...args: Parameters<typeof original>) {
          navigator.locks.request = original;
          return gate.then(() => original.apply(this, args));
        } as typeof original;
      });
      const click = resetButton(page).click();
      await expect.poll(() => shown.seen.length).toBe(1);

      if (change === 'uusi tulos') {
        await answer(other);
        await idle(other);
      } else if (change === 'palautus') {
        const raw = await local(other);
        const data = JSON.parse(raw!);
        data.recent[0].id = 'palautettu-tulos';
        await other.getByLabel('Varmuuskopiotiedosto').setInputFiles({
          name: 'varmuuskopio.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)),
        });
        await expect(other.getByTestId('progress-note')).toHaveText('Varmuuskopio palautettu.');
      } else {
        await other.evaluate(({ key, dbName, change }) => new Promise<void>((resolve, reject) => {
          const opening = indexedDB.open(dbName);
          opening.onerror = () => reject(opening.error);
          opening.onsuccess = () => {
            const db = opening.result;
            const tx = db.transaction('writes', 'readwrite');
            const store = tx.objectStore('writes');
            const req = store.get(key);
            req.onsuccess = () => {
              const state = req.result;
              if (change === 'säilytyskopio') state.kept = [{ digest: 'koetiiviste', raw: '{}', reason: 'eriava', at: 1, revision: 1 }];
              else if (change === 'epäselvä aie') state.ambiguous = { kind: 'aie', revision: 10, id: 'toinen-aie', mirror: null, at: 1 };
              else {
                const data = JSON.parse(state.confirmed.raw);
                data.recent[0].id = 'eri-sisalto-samalla-revisiolla';
                state.confirmed.raw = JSON.stringify(data);
              }
              store.put(state, key);
            };
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onabort = () => { db.close(); reject(tx.error); };
          };
        }), { key: trainerKey, dbName, change });
      }
      const updated = await journal(other);
      const updatedMirror = await local(other);
      await page.evaluate(() => (window as unknown as { releaseReset: () => void }).releaseReset());
      await click;
      await expect(note(page)).toContainText('Tallennustila muuttui vahvistuksen aikana. Nollausta ei tehty.');
      if (change === 'saman revision eri sisältö') {
        // Uusi lukukerta saa korjata peilin, mutta vahvistettu muuttunut sisältö säilyy.
        expect((await journal(page))?.confirmed?.raw).toBe(updated?.confirmed?.raw);
        expect(await local(page)).toBe(updated?.confirmed?.raw);
      } else {
        expect(await journal(page)).toEqual(updated);
        expect(await local(page)).toBe(updatedMirror);
      }
      if (change === 'uusi tulos') await expect(page.getByText('2 vastattua kysymystä', { exact: false })).toBeVisible();
      await resetButton(page).click();
      await expect(note(page)).toHaveText('Harjoitustulokset poistettu.');
      expect(shown.seen).toHaveLength(2);
      const after = await journal(page);
      expect(results(after?.confirmed?.raw)).toBe(0);
      expect(after?.kept ?? []).toHaveLength(0);
    });
  }

  test('IndexedDB:n nollaustransaktion abortti säilyttää tiedot', async ({ page }) => {
    dialogs(page);
    await openTrainer(page);
    await answer(page);
    await idle(page);
    await openSettings(page);
    const previous = await journal(page);
    await page.evaluate(() => {
      const original = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (...args) {
        this.transaction.abort();
        IDBObjectStore.prototype.put = original;
        return original.apply(this, args);
      };
    });
    await resetButton(page).click();
    await expect(note(page)).toContainText('Tuloksia ei poistettu');
    expect(await journal(page)).toEqual(previous);
    expect(results(await local(page))).toBe(1);
  });
});
