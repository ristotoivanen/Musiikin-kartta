import { shownEvidence, type ShownEvidence, type StoreNotice } from './storage-writes';

export type EvidenceActions = {
  /** Kopiot vientitiedostoksi. */
  exportEvidence: () => Promise<unknown>;
  /** Poistaa vain käyttäjälle näytetyt kopiot ja näytetyn epäselvän aikeen (UUSI-01.5). */
  forget: (shown: ShownEvidence) => Promise<void>;
  /** Tuntemattoman arvon erikseen vahvistettu korvaus. Puuttuu, jos sovellus ei tarjoa sitä. */
  replace?: () => Promise<void>;
};

export function downloadJson(name: string, value: unknown) {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

/**
 * UUSI-01.4: kertoo talletetuista eriävistä kopioista, epäselvästä vanhasta aikeesta ja tuntemattomasta
 * tallennusversiosta. Mitään ei yhdistetä automaattisesti. Korvaus ja poisto vaativat erillisen vahvistuksen.
 *
 * `unknownRemoval` kertoo, miten tuntemattoman tallennusversion kopio poistuu tässä sovelluksessa. *Poista eriävät
 * kopiot* ei koske sitä (UUSI-01.5), joten sovellus kertoo oman poistotapansa (UUSI-01.6, Y2 ja Y3).
 */
export function StorageEvidence({ notice, label, file, actions, unknownRemoval, disabled = false, changed }: {
  notice: StoreNotice; label: string; file: string; actions: EvidenceActions; unknownRemoval: string; disabled?: boolean;
  changed?: () => void;
}) {
  const { kept, ambiguous, unknown } = notice;
  const foreign = kept.filter(entry => entry.reason !== 'tuntematon').length;
  const unknownCopies = kept.length - foreign;
  if (!kept.length && !ambiguous && !unknown) return null;
  const download = async () => downloadJson(file, await actions.exportEvidence());
  // Poisto kohdistuu tähän ilmoitukseen. Sen jälkeen talletetut kopiot säilyvät ja näkyvät seuraavassa ilmoituksessa.
  const shown = shownEvidence(notice);
  const forget = async () => {
    const copies = foreign === 1 ? 'tallessa oleva eriävä kopio' : foreign > 1 ? `${foreign} tallessa olevaa eriävää kopiota` : '';
    const what = [copies, ambiguous ? `epäselvän tallennuksen merkintä (revisio ${ambiguous.revision})` : ''].filter(Boolean).join(' ja ');
    if (!window.confirm(`${label}: poistetaanko ${what}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`)) return;
    await actions.forget(shown);
    changed?.();
  };
  const replace = async () => {
    // UUSI-01.7, S2-04: passiivin objekti on nominatiivissa (”korvataanko … yhteensopivuuskopio”).
    const what = unknown?.where === 'peili' ? 'yhteensopivuuskopio' : 'tallenne';
    if (!window.confirm(`Korvataanko tuntemattoman version sisältävä ${what} (${label})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${unknownRemoval} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`)) return;
    await actions.replace?.();
    changed?.();
  };
  return <div className="storage-evidence" role="status" data-testid="storage-evidence">
    {unknown && <p>{unknown.where === 'peili'
      ? `${label}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.`
      : `${label}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`} Lataa se talteen ennen mahdollista korvaamista.</p>}
    {foreign > 0 && <p>{label}: selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa ({foreign} kpl, enintään 3 uusinta säilyy).</p>}
    {unknownCopies > 0 && <p data-testid="unknown-copies">{label}: tallessa on {unknownCopies === 1 ? 'tuntemattoman tallennusversion kopio' : `${unknownCopies} tuntemattoman tallennusversion kopiota`}. Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. {unknownRemoval} Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen.</p>}
    {ambiguous && <p>{label}: aiemman sivuversion keskeneräinen tallennus (revisio {ambiguous.revision}) jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu.</p>}
    <div className="action-row">
      <button type="button" onClick={() => void download()}>Lataa eriävät kopiot</button>
      {unknown && actions.replace && <button type="button" disabled={disabled} onClick={() => void replace()}>
        {unknown.where === 'peili' ? 'Korvaa yhteensopivuuskopio' : 'Korvaa tuntematon tallenne'}</button>}
      {(foreign > 0 || ambiguous) && <button type="button" disabled={disabled} onClick={() => void forget()}>Poista eriävät kopiot</button>}
    </div>
  </div>;
}
