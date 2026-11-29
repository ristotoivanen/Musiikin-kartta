// Beta-regressio (#222): yhdistää yhden selainsarjan tulokset ja varmistaa, ettei mitään jäänyt ajamatta.
//
// Shardien vihreys ei yksin riitä: kadonnut shard, tyhjä shard tai kesken jäänyt ajo ei välttämättä näy
// virheenä. Siksi toteutuneet testit verrataan `playwright test --list` -luetteloon testi kerrallaan.
//
// Käyttö: node tools/ci/kooste.mjs --sarja chromium --luettelo lista.json --tulos tulos.json --ulos kansio
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';

/**
 * Playwrightin JSON-raportin testit tasaiseksi listaksi. Avain on projekti, tiedosto ja otsikkopolku, joka on
 * Playwrightissa yksikäsitteinen. Rivinumero ei kuulu avaimeen: ajossa 46249931197 Playwright raportoi yhdestä
 * tiedostosta käännetyn koodin rivit (39, oikea 47), vaikka commit ja testit olivat samat.
 */
export function testit(raportti) {
  const loydetyt = [];
  const kay = (ryhma, polku) => {
    for (const spec of ryhma.specs ?? []) {
      for (const testi of spec.tests) {
        loydetyt.push({
          avain: [testi.projectName, spec.file, ...polku, spec.title].join(' › '),
          tila: testi.status, tulokset: testi.results ?? [],
        });
      }
    }
    for (const ali of ryhma.suites ?? []) kay(ali, ali.title && ali.title !== ryhma.file ? [...polku, ali.title] : polku);
  };
  for (const ryhma of raportti.suites ?? []) kay(ryhma, []);
  return loydetyt;
}

export function vertaa(luettelo, tulos) {
  const odotetut = testit(luettelo), ajetut = testit(tulos);
  const odotetutAvaimet = new Set(odotetut.map(testi => testi.avain));
  const ajetutAvaimet = new Set(ajetut.map(testi => testi.avain));
  const ryhmat = {
    lapi: ajetut.filter(testi => testi.tila === 'expected'),
    ohitetut: ajetut.filter(testi => testi.tila === 'skipped' && testi.tulokset.length),
    kaatuneet: ajetut.filter(testi => testi.tila === 'unexpected'),
    epavakaat: ajetut.filter(testi => testi.tila === 'flaky'),
    // Testi, jolle ei kirjautunut yhtään tulosta, jäi ajamatta (esim. keskeytynyt shard).
    ajamatta: ajetut.filter(testi => testi.tila === 'skipped' && !testi.tulokset.length),
    puuttuvat: odotetut.filter(testi => !ajetutAvaimet.has(testi.avain)),
    ylimaaraiset: ajetut.filter(testi => !odotetutAvaimet.has(testi.avain)),
    uusitut: ajetut.filter(testi => testi.tulokset.length > 1),
  };
  const virheet = [];
  if (!odotetut.length) virheet.push('Testiluettelo on tyhjä.');
  if (odotetutAvaimet.size !== odotetut.length) virheet.push('Testiluettelossa on sama testi kahdesti.');
  if (ajetutAvaimet.size !== ajetut.length) virheet.push('Tuloksissa on sama testi kahdesti.');
  for (const [nimi, kuvaus] of [['kaatuneet', 'kaatui'], ['epavakaat', 'epävakaa'], ['ajamatta', 'jäi ajamatta'],
    ['puuttuvat', 'puuttuu tuloksista'], ['ylimaaraiset', 'ei ole luettelossa'], ['uusitut', 'ajettiin uudelleen (retry)']]) {
    if (ryhmat[nimi].length) virheet.push(`${ryhmat[nimi].length} testiä ${kuvaus}.`);
  }
  for (const virhe of tulos.errors ?? []) virheet.push(`Ajovirhe: ${(virhe.message ?? '').split('\n')[0]}`);
  return { odotettu: odotetut.length, ryhmat, virheet, ok: !virheet.length };
}

export function markdown(sarja, { odotettu, ryhmat, virheet, ok }) {
  const kesto = testi => testi.tulokset.reduce((summa, tulos) => summa + (tulos.duration ?? 0), 0);
  const kaikki = [...ryhmat.lapi, ...ryhmat.ohitetut, ...ryhmat.kaatuneet, ...ryhmat.epavakaat];
  const rivit = [`### ${sarja}: ${ok ? 'läpi' : 'HYLÄTTY'}`, '',
    '| Luettelossa | Läpi | Ohitettu | Kaatui | Epävakaa | Ajamatta | Testien kesto yhteensä |',
    '| ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    `| ${odotettu} | ${ryhmat.lapi.length} | ${ryhmat.ohitetut.length} | ${ryhmat.kaatuneet.length} | ${ryhmat.epavakaat.length} | ${ryhmat.ajamatta.length + ryhmat.puuttuvat.length} | ${(kaikki.reduce((summa, testi) => summa + kesto(testi), 0) / 60000).toFixed(1)} min |`, ''];
  for (const virhe of virheet) rivit.push(`- **${virhe}**`);
  for (const nimi of ['kaatuneet', 'epavakaat', 'ajamatta', 'puuttuvat', 'ylimaaraiset']) {
    for (const testi of ryhmat[nimi].slice(0, 40)) rivit.push(`- ${nimi}: ${testi.avain}`);
  }
  const hitaat = [...kaikki].sort((a, b) => kesto(b) - kesto(a)).slice(0, 5);
  rivit.push('', '<details><summary>Hitaimmat testit ja ohitukset</summary>', '');
  for (const testi of hitaat) rivit.push(`- ${(kesto(testi) / 1000).toFixed(1)} s: ${testi.avain}`);
  rivit.push('');
  for (const testi of ryhmat.ohitetut) rivit.push(`- ohitettu: ${testi.avain}`);
  rivit.push('', '</details>', '');
  return rivit.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: { sarja: { type: 'string' }, luettelo: { type: 'string' }, tulos: { type: 'string' }, ulos: { type: 'string' } } });
  const lue = tiedosto => JSON.parse(readFileSync(tiedosto, 'utf8'));
  let tulos;
  try {
    tulos = vertaa(lue(values.luettelo), lue(values.tulos));
  } catch (virhe) {
    // Puuttuva tai rikkinäinen raportti ei saa näyttää onnistumiselta.
    console.error(`${values.sarja}: raporttia ei voitu lukea: ${virhe.message}`);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${values.sarja}: HYLÄTTY\n\nRaporttia ei voitu lukea.\n`);
    process.exit(1);
  }
  const teksti = markdown(values.sarja, tulos);
  console.log(teksti);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, teksti);
  if (values.ulos) {
    mkdirSync(values.ulos, { recursive: true });
    const luvut = Object.fromEntries(Object.entries(tulos.ryhmat).map(([nimi, lista]) => [nimi, lista.length]));
    writeFileSync(join(values.ulos, `${values.sarja}-kooste.json`), JSON.stringify({
      sarja: values.sarja, ok: tulos.ok, luettelossa: tulos.odotettu, ...luvut, virheet: tulos.virheet,
      ohitettujenNimet: tulos.ryhmat.ohitetut.map(testi => testi.avain),
    }, null, 2) + '\n');
    writeFileSync(join(values.ulos, `${values.sarja}-kooste.md`), teksti);
  }
  process.exit(tulos.ok ? 0 : 1);
}
