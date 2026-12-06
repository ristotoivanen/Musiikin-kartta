import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve } from 'node:path';
import { expect } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';

const [a, b, engine = 'chromium', historical] = process.argv.slice(2);
const type = { chromium, firefox, webkit }[engine];
if (!a || !b || !type) throw new Error('Anna A- ja B-julkaisuhakemistot sekä selain (chromium, firefox tai webkit).');
const originHost = '127.0.0.1';
const mime = {
  '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.html': 'text/html; charset=utf-8', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
};
const riff = 'musiikin-kartta:riffikaiku:v1';
const practice = 'musiikin-kartta:riffikaiku:harjoitus:v1';
const reading = 'musiikin-kartta:luvut';
const songs = 'musiikin-kartta:ensikeikka';
const trainer = 'musiikin-kartta:harjoittelu';
const trainerPath = '/kitaraharjoittelija.html?vanha=1&kielet=6&alku=0&loppu=0';
const challenge = '/sointipaja-prototyyppi.html';
const score = 'musiikin-kartta:sointuhaaste:v1:[["audit"],30,0]';
const fixture = { marked: { 'b-kaari': 10 }, heard: { 'b-kaari': 2 }, last: { riff: 'b-kaari', step: 'recall' } };
let release = a;
let visit = 0;
const requests = new Map();
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://' + originHost);
  const pathname = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
  const extension = extname(pathname);
  const resource = pathname + url.search;
  requests.set(resource, (requests.get(resource) ?? 0) + 1);
  if (!mime[extension]) { response.writeHead(404).end(); return; }
  try {
    const body = await readFile(resolve(release, '.' + pathname));
    response.writeHead(200, {
      'Content-Type': mime[extension],
      'Cache-Control': extension === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=14400',
    }).end(body);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
const browser = await type.launch({ timeout: 30000 });
try {
  await new Promise((ready, fail) => {
    server.once('error', fail);
    server.listen(0, originHost, ready);
  });
  const origin = 'http://' + originHost + ':' + server.address().port;
  const context = await browser.newContext();
  const page = await context.newPage();
  const other = await context.newPage();
  const open = async (target, version, path) => {
    release = version;
    await target.goto(origin + path + (path.includes('?') ? '&' : '?') + 'koe=' + ++visit
      + (path.startsWith('/pelit/') ? '#keikkalista' : ''));
  };
  const read = key => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
  const write = (key, value) => page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, value]);
  const openRiff = '/riffikaiku.html?tila=harjoitus';
  const chapter = '#pulssi-ja-komppi .done-toggle';
  const another = '#sointukierrot .done-toggle';
  const book = '/book/osa-1.html';
  const start = target => target.getByRole('button', { name: 'Aloita harjoitus', exact: true });
  const answer = tab => tab.locator('.practice-board button[data-string="5"][data-fret="0"]');

  // Sama selainprofiili ja origin säilyvät myös H-vaiheesta eteenpäin.
  const hTrainer = historical && await context.newPage();
  const hRiff = historical && await context.newPage();
  if (historical) {
    await open(hTrainer, historical, trainerPath);
    await open(hRiff, historical, '/riffikaiku.html');
    await open(page, historical, book);
    await page.locator(chapter).click();
    assert.deepEqual(await read(reading), ['pulssi-ja-komppi']);
    await open(page, a, book);
    await expect(page.locator(chapter)).toHaveAttribute('aria-pressed', 'true');
    await open(page, b, book);
    await expect(page.locator(chapter)).toHaveAttribute('aria-pressed', 'true');
    // Varsinainen A/B-rinnakkaiskoe alkaa ilman aiempaa merkintää.
    await page.evaluate(key => localStorage.removeItem(key), reading);
  }
  await open(page, a, '/riffikaiku.html');
  await write(riff, { version: 1, structure: 'kotitreenit', input: 'mic', practice: fixture,
    stats: { board: { 'b-kaari': { done: 1, passed: 1, solo: 1, lastAt: 1, best: 0 } } },
    future: { marker: true } });
  await open(page, b, openRiff);
  await expect(page.getByTestId('practice-summary')).toContainText('Harjoiteltu 1/6');
  await expect.poll(() => read(practice)).toMatchObject(fixture);
  await page.locator('.riff-set-item').filter({ hasText: 'Kaksi samaa' }).click();
  await page.getByTestId('mark-practiced').click();
  await expect(page.getByTestId('mark-practiced')).toHaveAttribute('aria-pressed', 'true');
  await open(page, b, openRiff);
  await page.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' }).click();
  await page.getByRole('navigation', { name: 'Harjoittelun vaiheet' }).getByRole('button', { name: /Kokeile muistista/ }).click();
  await expect.poll(async () => (await read(practice)).last).toEqual(fixture.last);
  const beforeRollback = await read(practice);
  await open(page, a, '/riffikaiku.html');
  await page.getByRole('button', { name: /Virtuaalikitara/ }).click();
  await expect.poll(async () => (await read(riff)).input).toBe('board');
  const gameAfterA = await read(riff);
  assert.equal(gameAfterA.practice, undefined);
  assert.equal(gameAfterA.stats.board['b-kaari'].best, 0);
  assert.deepEqual(gameAfterA.future, { marker: true });
  assert.deepEqual(await read(practice), beforeRollback);
  await open(page, b, openRiff);
  await expect(page.getByTestId('continue-practice')).toContainText('Ensimmäinen kaiku (Kokeile muistista)');
  await page.getByTestId('continue-practice').click();
  await page.getByTestId('mark-practiced').click();
  await expect(page.getByTestId('mark-practiced')).toHaveAttribute('aria-pressed', 'false');
  await open(page, a, '/riffikaiku.html');
  await open(page, b, openRiff);
  await expect(page.getByTestId('practice-summary')).toContainText('Harjoiteltu 1/6');
  await expect(page.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' })).not.toContainText('harjoiteltu (itse kuitattu)');
  await expect(page.locator('.riff-set-item').filter({ hasText: 'Kaksi samaa' })).toContainText('harjoiteltu (itse kuitattu)');
  assert.equal((await read(practice)).heard['b-kaari'], 2);

  await open(page, a, '/book/osa-1.html');
  await open(other, b, '/book/osa-1.html');
  await Promise.all([page.locator(chapter).dispatchEvent('click'), other.locator(another).dispatchEvent('click')]);
  await expect(page.locator(another)).toHaveAttribute('aria-pressed', 'true');
  await expect(other.locator(chapter)).toHaveAttribute('aria-pressed', 'true');
  await page.locator(chapter).click();
  await expect(other.locator(chapter)).toHaveAttribute('aria-pressed', 'false');
  await write(reading, ['pulssi-ja-komppi']); // Vanhan listan ylikirjoitus ei palauta poistettua merkintää.
  await open(page, b, '/book/osa-1.html');
  await expect(page.locator(chapter)).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator(another)).toHaveAttribute('aria-pressed', 'true');

  const game = '/pelit/ensikeikka/';
  await open(page, b, game);
  const bEnsikeikkaScript = [...requests.keys()].find(resource => /^\/pelit\/ensikeikka\/assets\/index-.*\.js$/.test(resource));
  assert.ok(bEnsikeikkaScript, 'B:n Ensikeikan bundle haettiin ensimmäisellä latauksella');
  const bEnsikeikkaRequests = requests.get(bEnsikeikkaScript);
  await write(songs, { version: 1, completed: [1, 2, 6] });
  await open(page, a, game);
  const button = name => page.getByRole('button', { name, exact: true });
  // Linux-Firefoxin AudioContext ei etene ilman äänilaitetta (#222). Kappaleen toisto ja HTTP-välimuistin
  // uudelleenkäyttö koestetaan siksi Chromiumissa ja WebKitissä. Tallennusosuudet ajetaan kaikissa selaimissa.
  if (engine !== 'firefox') {
    await button('Jatka keikkaa 1').click();
    await button('Kuuntele keskeneräinen kappale').click();
    await button('Lopetus A').click({ timeout: 20000 });
    await expect(button('Tarkista valintani')).toBeEnabled({ timeout: 20000 });
    await button('Tarkista valintani').click();
    await button('Soita valmis kappale').click();
    await expect(page.getByRole('heading', { name: 'Kappale valmis!' })).toBeVisible({ timeout: 30000 });
    await open(page, b, game);
    assert.deepEqual((await read(songs)).completed, [1, 2, 3, 6]);
    assert.equal(requests.get(bEnsikeikkaScript), bEnsikeikkaRequests, 'B:n Ensikeikan bundle käytettiin lämpimästä HTTP-välimuistista');
  }
  await open(page, a, game);
  page.once('dialog', dialog => dialog.accept());
  await button('Aloita alusta').click();
  await expect.poll(() => read(songs)).toBeNull();
  await open(page, b, game);
  await expect(page.getByText('0 / 4 kappaletta suoritettu')).toBeVisible();
  // A-välilehti jää auki. Molempien julkaisujen kirjoittajat kirjaavat eri tuloksen samaan V3-tallenteeseen.
  await open(other, a, trainerPath);
  await other.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
  await open(page, b, trainerPath);
  await page.getByRole('button', { name: 'Aloita harjoitus', exact: true }).click();
  await Promise.all([answer(page).dispatchEvent('click'), answer(other).dispatchEvent('click')]);
  await expect.poll(async () => (await read(trainer))?.recent.length).toBe(2);
  const before = await read(trainer);
  assert.equal(before.sessions.length, 2);
  assert.ok(before.writeRevision > 0);
  const remove = async () => {
    await open(page, b, trainerPath);
    await page.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Poista harjoitustulokset' }).click();
    await expect.poll(async () => (await read(trainer))?.recent.length).toBe(0);
  };
  await remove();
  await other.getByRole('button', { name: 'Lopeta harjoitus' }).click();
  await expect(other.getByRole('button', { name: 'Aloita uusi kierros', exact: true })).toBeVisible();
  assert.equal((await read(trainer)).sessions.length, 0);
  assert.ok((await read(trainer)).replacedAt > 0);
  await open(page, a, trainerPath);
  await page.getByText('Varmuuskopio ja tietojen poisto', { exact: true }).click();
  await page.locator('input[type="file"]').setInputFiles({ name: 'varmuuskopio.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(before)) });
  await expect.poll(async () => (await read(trainer))?.recent.length).toBe(2);
  assert.ok((await read(trainer)).replacedAt > 0);
  await open(page, b, trainerPath);
  assert.equal((await read(trainer)).recent.length, 2);

  await open(page, b, challenge);
  await page.evaluate(key => window.SointipajaChallenge.saveRecord(localStorage, key, 7), score);
  await open(page, a, '/index.html');
  assert.equal((await page.request.get(origin + challenge)).status(), 404);
  assert.equal(await read(score + ':pisteet:7'), 1);
  await open(page, b, challenge);
  assert.equal(await page.evaluate(key => window.SointipajaChallenge.readRecord(localStorage, key), score), 7);
  if (historical) {
    // H:n kirjoittajat ovat olleet auki koko kokeen samassa originissa.
    await hTrainer.getByText('Lisäasetukset: alue, kierroksen pituus ja tarkistus').click();
    await hTrainer.getByLabel('Sävelnimien kirjoitusasu').selectOption('true');
    await expect.poll(async () => (await read(trainer))?.recent?.length).toBe(0);
    const keptPractice = await read(practice);
    await write(riff, { version: 1, structure: 'kotitreenit', input: 'mic', auditMarker: true });
    await hRiff.getByRole('button', { name: /Virtuaalikitara/ }).click();
    await expect.poll(async () => (await read(riff))?.input).toBe('board');
    assert.equal((await read(riff)).auditMarker, undefined);
    assert.deepEqual(await read(practice), keptPractice);
    // H voi kirjoittaa vain LocalStorageen. UUSI-01.4: A lukee vahvistetun sisällön tietokannasta, tallettaa H:n
    // eriävän kopion ladattavaksi ja korjaa yhteensopivuuskopion. H:n sisältöä ei omaksuta eikä yhdistetä.
    const hCopy = await page.evaluate(key => localStorage.getItem(key), trainer);
    await open(page, a, trainerPath);
    await expect(start(page)).toBeEnabled();
    await expect(page.getByText('2 vastattua kysymystä', { exact: false })).toBeVisible();
    await expect(page.getByTestId('storage-evidence')).toContainText('eriävä kopio');
    await expect(page.getByText('Yhteensopivuuskopio odottaa päivitystä.', { exact: false })).toHaveCount(0);
    await expect.poll(async () => (await read(trainer))?.recent.length).toBe(2);
    const exporting = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Lataa eriävät kopiot' }).click();
    const evidence = JSON.parse(await readFile(await (await exporting).path(), 'utf8'));
    assert.equal(evidence.type, 'eriavat-selaintallenteet');
    assert.deepEqual(evidence.copies.map(copy => copy.raw), [hCopy]);
    console.log(engine, 'H → A → B: H:n lukulista siirtyi. Avoin H muutti peiliä. A luki kaksi vahvistettua vastausta tietokannasta,',
      'talletti H:n kopion ladattavaksi ja korjasi yhteensopivuuskopion.');
  }

  const future = '{"version":99,"writeRevision":1,"auditMarker":true}';
  const assertFuture = key => expect.poll(() => page.evaluate(key => localStorage.getItem(key), key)).toBe(future);
  for (const version of [a, b]) {
    await open(page, version, trainerPath);
    await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [trainer, future]);
    await open(page, version, trainerPath);
    await start(page).click();
    await answer(page).click();
    await page.getByRole('button', { name: 'Lopeta harjoitus' }).click();
    await expect(page.getByTestId('round-summary')).toBeVisible();
    await assertFuture(trainer);
    // UUSI-01.4: vastaus vahvistuu tietokantaan, ja tuntemattomasta peilistä kerrotaan.
    await expect(page.getByTestId('storage-evidence').filter({ hasText: 'Kitaraharjoittelija' })).toContainText('tuntematon tallennusversio');

    await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [riff, future]);
    if (version === a) {
      await open(page, a, '/riffikaiku.html');
      await page.getByRole('button', { name: /Virtuaalikitara/ }).click();
    } else {
      await open(page, b, '/riffikaiku.html?tila=peli');
      await page.getByRole('button', { name: 'Aloita peli: lyhyt opastus' }).click();
      await page.getByRole('button', { name: 'Nyt riffataan!' }).click();
      for (const fret of [0, 1]) {
        await page.locator(`.riff-board .practice-board button[data-string="1"][data-fret="${fret}"]`).click();
      }
      await expect(page.getByTestId('riff-status')).toHaveText('Riffi läpäisty!');
    }
    // Pelin vahvistettu tallenne on tietokannassa. Tallennus jatkuu, ja tuntematon peili jää ennalleen.
    await expect(page.getByTestId('storage-evidence').filter({ hasText: /Riffikaiku/ }).first())
      .toContainText('yhteensopivuuskopiossa on tuntematon tallennusversio');
    await assertFuture(riff);
    await open(page, version, game);
    await write(songs, { version: 1, completed: [1] });
    await open(page, version, game);
    // Sivulla näkyy aiemmin luettu V1. Nollaus lukee nyt uudemman version.
    await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [songs, future]);
    page.once('dialog', dialog => dialog.accept());
    await button('Aloita alusta').click();
    await expect(page.getByText('Selain ei voinut tallentaa muutosta.', { exact: false })).toBeVisible();
    await assertFuture(songs);
  }
  await page.evaluate(([key, raw]) => localStorage.setItem(key, raw), [practice, future]);
  await open(page, b, openRiff);
  await page.locator('.riff-set-item').filter({ hasText: 'Ensimmäinen kaiku' }).click();
  await page.getByTestId('mark-practiced').click();
  await expect(page.getByTestId('mark-practiced')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByTestId('storage-evidence').filter({ hasText: 'Riffiharjoitus' }))
    .toContainText('yhteensopivuuskopiossa on tuntematon tallennusversio');
  await assertFuture(practice);
  console.log(engine, 'Tuntemattomat tallennusversiot säilyivät.' + (engine === 'firefox'
    ? ' Ensikeikan kappaleen toisto ja HTTP-välimuistin uudelleenkäyttö ohitettiin Linux-Firefoxissa (#222).'
    : ' B:n Ensikeikan bundle käytettiin uudelleen HTTP-välimuistista.'));
  console.log(engine, 'A → B → A → B: Ensikeikan tallenne' + (engine === 'firefox' ? '' : ' ja toisto') +
    ', Riffikaiku-peli, Riffiharjoitus, Kitaraharjoittelija, lukumerkinnät ja Sointuhaaste läpäisivät.');
} finally {
  await browser.close();
  if (server.listening) await new Promise(ready => {
    server.close(ready);
    server.closeAllConnections();
  });
}
