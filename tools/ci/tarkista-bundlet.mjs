// Beta-regressio (#222): versiohallinnan käännetyt tiedostot vastaavat lähteitä.
//
// Ajetaan `npm run build`in jälkeen puhtaasta checkoutista. Yhtään polkua ei suljeta pois: jokainen buildin
// muuttama, poistama tai luoma tiedosto on poikkeama. Tarkistus ei korjaa eikä committaa mitään.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Palauttaa poikkeaman kuvauksen tai null. Sama tiiviste kuin betan koonnin Cache-bust-vaiheessa. */
export function versiopoikkeama(sivu, html, kaannos, polku) {
  const odotettu = createHash('sha256').update(kaannos).digest('hex').slice(0, 12);
  const loydetty = html.split(`${polku}?v=`)[1]?.match(/^[0-9a-f]+/)?.[0] ?? 'puuttuu';
  return loydetty === odotettu ? null : `${sivu}: ${polku}?v=${loydetty}, odotettiin ?v=${odotettu}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const tila = git('status', '--porcelain=v1', '--untracked-files=all').split('\n').filter(Boolean);
  const versiot = [['kitaraharjoittelija.html', 'assets/harjoittelija/app.js'], ['riffikaiku.html', 'assets/riffikaiku/app.js']]
    .map(([sivu, polku]) => versiopoikkeama(sivu, readFileSync(sivu, 'utf8'), readFileSync(polku), polku)).filter(Boolean);
  const ohje = process.argv[2] ?? 'npm run build';
  if (!tila.length && !versiot.length) {
    console.log(`Puhdas: ${ohje} tuottaa versiohallinnan tiedostot ja versiotunnisteet täsmäävät.`);
    process.exit(0);
  }
  mkdirSync('test-results/bundlet', { recursive: true });
  writeFileSync('test-results/bundlet/tila.txt', [...tila, ...versiot].join('\n') + '\n');
  writeFileSync('test-results/bundlet/ero.patch', git('diff', '--binary'));
  const teksti = [`### Versiohallinnan tiedostot eivät vastaa lähteitä (${ohje})`, '', '```', ...tila, ...versiot, '```', '',
    'Aja `npm ci && npm run build`, tarkista ero ja committaa syntyneet tiedostot. Jos muutit generoitua tiedostoa, muuta sen lähdettä.', ''].join('\n');
  console.error(teksti);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, teksti);
  process.exit(1);
}
