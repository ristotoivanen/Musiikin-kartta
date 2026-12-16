import { useEffect, useRef, useState } from 'react';
import { StorageEvidence } from '../shared/StorageEvidence';
import { MasteryMap } from './Board';
import { modeTitle } from './Controls';
import { summarize } from './engine';
import { describeItem, statRows } from './feedback';
import { PRACTICE, answerCheck, answerInput, type Settings } from './settings';
import type { StoreNotice } from '../shared/storage-writes';
import { accuracy, averageMs, proficiency, type ClearOutcome, type ProgressStore, type Session } from './storage';

const seconds = (ms: number) => (ms / 1000).toFixed(1).replace('.', ',') + ' s';
const INPUT_NAME: Record<string, string> = { mic: 'mikrofoni', board: 'otelauta', note: 'sävelnimet', degree: 'asteet' };

function sessionLine(session: Session): string {
  const solo = session.solo === undefined ? `${session.first}/${session.count} heti oikein`
    : session.solo ? `itsenäisesti ${session.soloFirst ?? 0}/${session.solo} heti oikein${session.count > session.solo ? ` · ${session.count - session.solo} vihjeen kanssa` : ''}`
      : `${session.count} vastausta vihjeen kanssa`;
  return `${new Date(session.at).toLocaleString('fi-FI', { dateStyle: 'short', timeStyle: 'short' })} · ${modeTitle(session.mode)}${session.hints ? ` · ${PRACTICE[session.hints].title}` : ''} · ${solo} · keskimäärin ${seconds(session.ms / Math.max(1, session.count))}${session.complete ? '' : ' · keskeytetty'}`;
}

/**
 * Tuntemattoman tallennusversion kopion poistotapa Kitaraharjoittelijassa (UUSI-01.6 Y2–Y3, UUSI-01.7 S2-02).
 * Nollaus poistaa kopion vain, jos samaa tuntematonta versiota ei ole enää selaimessa. Muuten tallentaja tallettaa sen
 * heti uudelleen. Poistopainike on siksi käytössä myös ilman tuloksia, kun poistettavana on vain tällainen kopio.
 */
export const UNKNOWN_REMOVAL = 'Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset, myös silloin, kun tuloksia ei ole. Jos näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin, sillä muuten nollaus tallettaa saman version heti uudelleen. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.';

type UnknownWhere = NonNullable<StoreNotice['unknown']>['where'];
const REPLACE_BUTTON: Record<UnknownWhere, string> = { peili: 'Korvaa yhteensopivuuskopio', tallenne: 'Korvaa tuntematon tallenne' };
const UNKNOWN_SOURCE: Record<UnknownWhere, string> = { peili: 'selaimen yhteensopivuuskopiossa', tallenne: 'selaimen tallenteessa' };
const UNKNOWN_HERE: Record<UnknownWhere, string> = { peili: 'Selaimen yhteensopivuuskopiossa', tallenne: 'Selaimen tallenteessa' };
const copies = (n: number) => n === 1 ? 'tallessa oleva tuntemattoman tallennusversion kopio' : `${n} tallessa olevaa tuntemattoman tallennusversion kopiota`;

/**
 * Nollauksen lopputulos käyttäjälle (UUSI-01.6, Y1). Tietojen säilymistä luvataan vain, kun mitään ei kirjoitettu.
 * Jos nollaus vahvistui mutta yhteensopivuuskopiota ei voitu päivittää, sitä ei kerrota epäonnistuneeksi.
 */
export const CLEAR_NOTE: Record<ClearOutcome, string> = {
  poistettu: 'Harjoitustulokset poistettu.',
  'peili-odottaa': 'Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.',
  'ei-poistettu': 'Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.',
  muuttunut: 'Tallennustila muuttui vahvistuksen aikana. Nollausta ei tehty. Tarkista tulokset ja kopiot ja vahvista poisto uudelleen.',
  'poistettu-tila-muuttui': 'Nollaus tehtiin. Selaintallennukseen kirjoitettiin sen jälkeen uudelleen. Tarkista nykyiset tulokset ja kopiot.',
  epavarma: 'Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.',
};
/** UUSI-01.7, S2-01: peili korjattiin nollauksen jälkeen (tarkistus tai myöhempi tallennus luki sen ajantasaiseksi). */
export const CLEAR_MIRROR_FIXED = 'Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.';

/** Nollauksen ilmoituksen lähtötieto: lopputulos ja ennen nollausta tallessa olleet tuntemattoman version kopiot. */
export type ClearCheck = { outcome: ClearOutcome; unknownBefore: number };

/**
 * Nollauksen ilmoitus nykyisestä, luetusta tallennustilasta (UUSI-01.7). S2-01: *peili odottaa* vaihtuu, kun peili on
 * luettu ajantasaiseksi. S2-02: tuntemattoman version kopion poistumisesta kerrotaan vain, kun kopiot on luettu
 * nollauksen jälkeen IndexedDB:stä. Säilynyt kopio seurataan, kunnes se poistuu, jotta syy ja reitti pysyvät oikeina myös
 * korvauksen jälkeen (UUSI-01.7, iOS-uusinta). settled = ilmoitus ei enää muutu tallennustilan mukana.
 */
export function clearNote(check: ClearCheck, store: Pick<ProgressStore, 'evidence' | 'evidenceRead'>): { text: string; error: boolean; settled: boolean } {
  const { outcome, unknownBefore } = check;
  if (outcome === 'ei-poistettu' || outcome === 'epavarma' || outcome === 'muuttunut' || outcome === 'poistettu-tila-muuttui') return { text: CLEAR_NOTE[outcome], error: true, settled: true };
  const { mirror, kept, unknown } = store.evidence;
  const mirrorPending = outcome === 'peili-odottaa' && !(store.evidenceRead && mirror === 'ajantasainen');
  const parts = [mirrorPending ? CLEAR_NOTE['peili-odottaa'] : outcome === 'peili-odottaa' ? CLEAR_MIRROR_FIXED : CLEAR_NOTE.poistettu];
  let copiesSettled = true;
  if (unknownBefore) {
    const after = kept.filter(entry => entry.reason === 'tuntematon').length;
    copiesSettled = store.evidenceRead && !after;
    if (!store.evidenceRead) {
      parts.push('Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot.');
    } else if (!after) parts.push(unknownBefore === 1 ? 'Myös tuntemattoman tallennusversion kopio poistettiin.' : 'Myös tuntemattoman tallennusversion kopiot poistettiin.');
    else if (unknown) parts.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${UNKNOWN_SOURCE[unknown.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${REPLACE_BUTTON[unknown.where]} ja sitten Poista harjoitustulokset.`);
    else parts.push('Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset tai ladata sen painikkeella Lataa eriävät kopiot.');
  }
  return { text: parts.join(' '), error: mirrorPending, settled: !mirrorPending && copiesSettled };
}

/** Nollauksen vahvistusikkuna (UUSI-01.6 Y2, UUSI-01.7 S2-02 ja S2-03). Ohje ei riipu selaimen painikkeiden nimistä. */
export function clearConfirm(total: number, evidence: StoreNotice): string {
  const { kept, ambiguous, unknown } = evidence;
  const unknownCopies = kept.filter(entry => entry.reason === 'tuntematon');
  const foreign = kept.length - unknownCopies.length;
  // Sama tuntematon versio talletetaan nollauksen jälkeen heti uudelleen. Muut tuntemattoman version kopiot poistuvat.
  const staying = unknown ? unknownCopies.filter(entry => entry.digest === unknown.digest).length : 0;
  const removed = unknownCopies.length - staying;
  const head = total ? `Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Vastattuja kysymyksiä: ${total}.`
    : `Harjoitustuloksia ei ole. Poistetaanko ${copies(removed)} tästä selaimesta?`;
  return [head, 'Asetukset säilyvät.',
    foreign || ambiguous ? 'Myös tallessa olevat eriävät kopiot poistetaan.' : '',
    total && removed ? `Myös ${copies(removed)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : '',
    unknown ? `${UNKNOWN_HERE[unknown.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${REPLACE_BUTTON[unknown.where]} ja sitten Poista harjoitustulokset.` : '',
    kept.length || ambiguous || unknown ? 'Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot.' : '',
    'Sulje ensin muut vanhassa sivuversiossa avoinna olevat harjoitteluvälilehdet. Ne voivat tallentaa muistissaan olevat tulokset uudelleen.',
    'Tätä ei voi perua.'].filter(Boolean).join(' ');
}

function download(name: string, value: unknown) {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PendingResults({ store, warning = false }: { store: ProgressStore; warning?: boolean }) {
  const results = store.unconfirmedResults;
  if (!results.length) return null;
  return <div>
    {warning && <p role="status">{store.warning}</p>}
    <p>{results.length} vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon.</p>
    <button type="button" onClick={() => download('musiikin-kartta-vahvistamattomat-vastaukset.json',
      { type: 'vahvistamattomat-harjoitusvastaukset', results })}>Lataa vahvistamattomat vastaukset</button>
  </div>;
}

export function Progress({ store, s, locked, changed }: { store: ProgressStore; s: Settings; locked: boolean; changed: () => void }) {
  const [note, setNote] = useState('');
  const [noteError, setNoteError] = useState(false);
  const [clearing, setClearing] = useState(false);
  // Nollauksen ilmoitus seuraa tallennustilaa, kunnes peili ja kopiot on luettu (UUSI-01.7, S2-01 ja S2-02).
  const [cleared, setCleared] = useState<ClearCheck | null>(null);
  const clearShown = cleared && clearNote(cleared, store);
  useEffect(() => {
    if (!clearShown?.settled) return;
    setNote(clearShown.text); setNoteError(clearShown.error); setCleared(null);
  });
  const file = useRef<HTMLInputElement>(null);
  const { recent, sessions, stats } = store.data;
  const input = answerInput(s), check = answerCheck(s);
  // Yhteenveto harjoituksittain viimeisimmistä tallennetuista vastauksista.
  const byMode = [...new Set(recent.map(r => r.mode))].map(mode => {
    const rows = recent.filter(r => r.mode === mode);
    return { mode, ...summarize(rows), last: Math.max(...rows.map(r => r.at)) };
  }).sort((a, b) => b.last - a.last);
  const weakest = statRows(stats)
    .filter(row => !row.guided && row.mode === s.mode && row.input === input && row.check === check && row.stat.attempts >= 3)
    .map(row => ({ ...row, score: proficiency(row.stat)!, text: describeItem(row.item, s.flats) }))
    .filter(row => row.text && row.score < .8)
    .sort((a, b) => a.score - b.score).slice(0, 5);
  const total = statRows(stats).reduce((n, row) => n + row.stat.attempts, 0);

  async function restore(chosen: File | undefined) {
    if (!chosen) return;
    try {
      const text = await chosen.text();
      if (total && !window.confirm('Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?')) return;
      await store.restore(text);
      setCleared(null);
      setNote(store.warning ? '' : 'Varmuuskopio palautettu.'); setNoteError(false); changed();
    } catch { setCleared(null); setNote('Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.'); setNoteError(true); }
    finally { if (file.current) file.current.value = ''; }
  }
  const unknownCopies = store.evidence.kept.filter(entry => entry.reason === 'tuntematon').length;
  // S2-02: ilman tuloksia nollaus on käytössä, jos se voi poistaa tuntemattoman version kopion (lähde ei ole enää selaimessa).
  const canClear = total > 0 || unknownCopies > 0 && !store.evidence.unknown;
  const { resetSnapshot, evidence } = store;
  async function clear() {
    setClearing(true);
    try {
      if (!resetSnapshot) await store.retryStorage();
      const shown = resetSnapshot ? { resetSnapshot, evidence, total } : {
        resetSnapshot: store.resetSnapshot, evidence: store.evidence,
        total: statRows(store.data.stats).reduce((n, row) => n + row.stat.attempts, 0),
      };
      const hasCopies = !shown.evidence.unknown && shown.evidence.kept.some(entry => entry.reason === 'tuntematon');
      if (!shown.resetSnapshot || !(shown.total || hasCopies) || !window.confirm(clearConfirm(shown.total, shown.evidence))) return;
      const unknownBefore = shown.evidence.kept.filter(entry => entry.reason === 'tuntematon').length;
      const outcome = await store.clearProgress(shown.resetSnapshot);
      setCleared({ outcome, unknownBefore }); changed();
    } finally { setClearing(false); }
  }

  return <section className="progress-panel" aria-labelledby="progress-title"><h2 id="progress-title">Edistymisesi</h2>
    {total === 0 ? <p>Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen.</p> : <>
      <p>{total} vastattua kysymystä · {sessions.length} harjoituskertaa. <strong>Itsenäisesti</strong> tarkoittaa vastausta ilman vihjettä, <strong>heti oikein</strong> oikeaa vastausta ensimmäisellä yrityksellä.</p>
      <div className="fret-scroll"><table className="summary-table"><caption>Viimeisimmät vastaukset harjoituksittain</caption>
        <thead><tr><th scope="col">Harjoitus</th><th scope="col">Vastauksia</th><th scope="col">Itsenäisesti heti oikein</th><th scope="col">Vihjeen kanssa</th><th scope="col">Keskiaika</th></tr></thead>
        <tbody>{byMode.map(row => <tr key={row.mode}><th scope="row">{modeTitle(row.mode)}</th><td>{row.count}</td>
          <td>{row.solo ? `${row.soloFirst}/${row.solo} · ${Math.round(row.soloFirst / row.solo * 100)} %` : '–'}</td><td>{row.guided}</td><td>{seconds(row.ms / row.count)}</td></tr>)}</tbody>
      </table></div>
    </>}
    <h3>Seuraavaksi</h3>
    {weakest.length ? <>
      <p>Nämä kohteet ovat harjoituksessa {modeTitle(s.mode)} vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin.</p>
      <ul>{weakest.map(row => <li key={row.key}>{row.text} · viime aikoina {Math.round(accuracy(row.stat) * 100)} % heti oikein · {seconds(averageMs(row.stat))}</li>)}</ul>
    </> : <p>{total ? `Harjoituksessa ${modeTitle(s.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : 'Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti.'}</p>}
    <details><summary>Otelaudan sävelten osaamiskartta</summary>
      <p>Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla ({INPUT_NAME[s.input]}) ja tarkistuksella ({s.check === 'class' ? 'sävelnimi' : 'tarkka sävelkorkeus'}). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä.</p>
      <p>Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50.</p>
      <MasteryMap area={{ strings: s.strings, min: s.min, max: s.max, fixed: '' }} stats={stats} input={s.input} check={s.check} flats={s.flats} />
    </details>
    <details><summary>Viimeisimmät harjoituskerrat</summary>{sessions.length ? <ul>{sessions.slice(-10).reverse().map(session => <li key={session.id}>{sessionLine(session)}</li>)}</ul> : <p>Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä.</p>}</details>
    <details><summary>Varmuuskopio ja tietojen poisto</summary>
      <p>Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia.</p>
      <div className="action-row">
        <button type="button" disabled={store.loading} onClick={() => download('musiikin-kartta-harjoittelu.json', store.data)}>Lataa varmuuskopio</button>
        <button type="button" disabled={locked} onClick={() => file.current?.click()}>Palauta varmuuskopio</button>
        <input ref={file} type="file" accept="application/json,.json" hidden aria-label="Varmuuskopiotiedosto" onChange={e => void restore(e.target.files?.[0])} />
        <button type="button" disabled={locked || clearing || !canClear} onClick={clear}>Poista harjoitustulokset</button>
      </div>
      {clearShown ? <p role="status" className={clearShown.error ? 'error' : undefined} data-testid="progress-note">{clearShown.text}</p>
        : note && <p role="status" className={noteError ? 'error' : undefined} data-testid="progress-note">{note}</p>}
    </details>
    <StorageEvidence notice={store.evidence} label="Kitaraharjoittelija" file="musiikin-kartta-eriavat-kopiot.json" disabled={locked}
      unknownRemoval={UNKNOWN_REMOVAL}
      changed={changed} actions={{
        exportEvidence: () => store.evidenceExport(),
        forget: shown => store.forgetEvidence(shown),
        replace: store.evidence.unknown?.where === 'peili' ? () => store.replaceUnknownMirror() : async () => { await store.replaceUnknownStored(); },
      }} />
    {store.warning && <p role="status" className="error">{store.warning}</p>}
    {store.warning && <button type="button" disabled={locked} onClick={() => void store.retryStorage()}>Tarkista selaintallennus uudelleen</button>}
    <PendingResults store={store} />
  </section>;
}
