// Beta-regressio (#222): yksi lopputulos kaikista vaadituista töistä.
//
// GitHub tulkitsee ohitetun ja joskus myös peruuntuneen työn vaaditussa tarkistuksessa hyväksytyksi.
// Siksi portti ajetaan aina (if: always()) ja hyväksyy vain nimetyt lopputulokset: kaikki muu hylätään.
//
// Käyttö CI:ssä: TARPEET='${{ toJSON(needs) }}' node tools/ci/portti.mjs
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/** Ajetaan jokaiselle PR:lle, myös kevyellä dokumentaatiopolulla. */
export const AINA = ['luokittelu', 'staattinen', 'generointi'];
/** Saa jäädä ohitetuksi vain, kun luokittelu on päättänyt kevyen polun. */
export const RASKAAT = ['bundlet', 'pdf', 'chromium', 'webkit', 'firefox', 'raportti'];

export function arvioi(tarpeet) {
  const rivit = [];
  const hylkaa = (tyo, tulos, syy) => rivit.push({ tyo, tulos, ok: false, syy });
  const kevyt = tarpeet.luokittelu?.outputs?.kevyt;
  const luokitteluKelpaa = tarpeet.luokittelu?.result === 'success' && (kevyt === 'true' || kevyt === 'false');

  for (const tyo of AINA) {
    const tulos = tarpeet[tyo]?.result ?? 'puuttuu';
    if (tulos !== 'success') hylkaa(tyo, tulos, 'vaadittu jokaiselle PR:lle');
    else if (tyo === 'luokittelu' && !luokitteluKelpaa) hylkaa(tyo, tulos, `epäkelpo luokittelu: ${kevyt ?? 'puuttuu'}`);
    else rivit.push({ tyo, tulos, ok: true, syy: '' });
  }
  for (const tyo of RASKAAT) {
    const tulos = tarpeet[tyo]?.result ?? 'puuttuu';
    const ohitusSallittu = luokitteluKelpaa && kevyt === 'true';
    if (tulos === 'success') rivit.push({ tyo, tulos, ok: true, syy: '' });
    else if (tulos === 'skipped' && ohitusSallittu) rivit.push({ tyo, tulos, ok: true, syy: 'vain dokumentaatiota' });
    else hylkaa(tyo, tulos, ohitusSallittu ? 'työ ei saa kaatua tai peruuntua' : 'vaadittu täydessä ajossa');
  }
  for (const tyo of Object.keys(tarpeet)) {
    if (!AINA.includes(tyo) && !RASKAAT.includes(tyo)) hylkaa(tyo, tarpeet[tyo].result, 'portti ei tunne työtä');
  }
  return { ok: rivit.every(rivi => rivi.ok), kevyt: kevyt === 'true', rivit };
}

export function kooste({ ok, kevyt, rivit }, yritys = '1') {
  return [
    `## Beta-regressioportti: ${ok ? 'LÄPI' : 'HYLÄTTY'}${kevyt ? ' (kevyt dokumentaatiopolku)' : ''}`, '',
    // Uusinta-ajo on käytännössä käsin tehty retry, joten se ei saa näyttää ensimmäisen yrityksen vihreältä.
    ...(yritys === '1' ? [] : [`**Uusinta-ajo (yritys ${yritys}).** Tarkista yrityksen 1 tulos ennen hyväksyntää.`, '']),
    '| Työ | Tulos | Portti | Huomio |', '| --- | --- | --- | --- |',
    ...rivit.map(rivi => `| ${rivi.tyo} | ${rivi.tulos} | ${rivi.ok ? 'ok' : '**hylätty**'} | ${rivi.syy} |`), '',
    'Emulaatio ei ole fyysinen iPhone-, Android- tai kuuntelutesti. Ne ovat erillisiä hyväksyntäportteja.', '',
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tulos = arvioi(JSON.parse(process.env.TARPEET ?? '{}'));
  const teksti = kooste(tulos, process.env.GITHUB_RUN_ATTEMPT);
  console.log(teksti);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, teksti);
  process.exit(tulos.ok ? 0 : 1);
}
