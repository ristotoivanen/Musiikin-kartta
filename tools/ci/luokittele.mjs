// Beta-regressio (#222): päättää, riittääkö PR:lle dokumentaation kevyt polku.
//
// Sallittujen lista on tarkoituksella suppea: tuntematon polku tai pääte, tyhjä muutosjoukko ja
// epäselvä Git-tila johtavat aina täyteen ajoon. Kevyt polku ohittaa vain raskaat työt (bundlet, PDF
// ja selaimet). Lint, tyyppitarkistus, Vitest, generaattorit, linkit ja #117-lähdetarkistus ajetaan aina,
// koska yksikkötestit lukevat myös dokumentteja (tests/yhteensopivuus-117.test.ts).
//
// Käyttö CI:ssä: node tools/ci/luokittele.mjs (lukee TAPAHTUMA- ja PR_HEAD-ympäristömuuttujat)
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const DOKUMENTTIKANSIOT = ['docs/', 'reviews/', 'auditoinnit/'];
// Dokumenttikansioissa myös kuvat ja lokit. Skriptit, sivut ja äänet (.mjs, .py, .html, .m4a …) vaativat täyden ajon.
const DOKUMENTTIPAATTEET = ['.md', '.txt', '.log', '.csv', '.json', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.pdf'];

export function onDokumentti(polku) {
  if (polku.startsWith('.github/')) return false;
  if (polku.endsWith('.md')) return true;
  return DOKUMENTTIKANSIOT.some(kansio => polku.startsWith(kansio))
    && DOKUMENTTIPAATTEET.some(paate => polku.endsWith(paate));
}

/** Palauttaa päätöksen muuttuneista poluista. Tyhjä joukko ei ole dokumentaatiomuutos. */
export function luokittele(polut) {
  if (!polut.length) return { kevyt: false, syy: 'Muuttuneita tiedostoja ei löytynyt: täysi ajo.', vaativat: [] };
  const vaativat = polut.filter(polku => !onDokumentti(polku));
  return vaativat.length
    ? { kevyt: false, syy: `${vaativat.length}/${polut.length} muuttunutta tiedostoa vaatii täyden ajon.`, vaativat }
    : { kevyt: true, syy: `Kaikki ${polut.length} muuttunutta tiedostoa ovat dokumentaatiota.`, vaativat };
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

/**
 * PR-ajossa checkout on GitHubin yhdistelmäcommit, jonka 1. vanhempi on beta ja 2. vanhempi PR:n kärki.
 * Ilman uudelleennimeämisten tunnistusta siirretty lähdetiedosto näkyy myös vanhalla polullaan.
 */
export function paata({ tapahtuma, prHead, git: komento = git }) {
  if (tapahtuma !== 'pull_request') return { kevyt: false, syy: `Tapahtuma ${tapahtuma}: aina täysi ajo.`, vaativat: [] };
  const [, ...vanhemmat] = komento('rev-list', '--parents', '-n', '1', 'HEAD').trim().split(/\s+/);
  if (vanhemmat.length !== 2 || vanhemmat[1] !== prHead) {
    return { kevyt: false, syy: 'Checkout ei ole odotettu PR:n yhdistelmäcommit: täysi ajo.', vaativat: [] };
  }
  const polut = komento('diff', '--name-only', '-z', '--no-renames', 'HEAD^1', 'HEAD').split('\0').filter(Boolean);
  return luokittele(polut);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tulos = paata({ tapahtuma: process.env.TAPAHTUMA ?? '', prHead: process.env.PR_HEAD ?? '' });
  console.log(`${tulos.kevyt ? 'KEVYT' : 'TÄYSI'}: ${tulos.syy}`);
  for (const polku of tulos.vaativat.slice(0, 50)) console.log(`  ${polku}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `kevyt=${tulos.kevyt}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `**${tulos.kevyt ? 'Kevyt dokumentaatiopolku' : 'Täysi ajo'}:** ${tulos.syy}\n`);
  }
}
