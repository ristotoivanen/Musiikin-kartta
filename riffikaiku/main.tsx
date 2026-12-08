import { StrictMode, useEffect, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { releaseAudio } from '../harjoittelija/audio';
import { BrowserAudio } from './audioAdapter';
import { RiffGame } from './game';
import { Riffikaiku } from './Riffikaiku';
import { RiffStore } from './store';
import { StorageEvidence } from '../shared/StorageEvidence';
import '../harjoittelija/style.css';
import './style.css';

function storage(): Storage | undefined { try { return localStorage; } catch { return undefined; } }

/** Riffikaiussa ei ole nollausta, joten tuntemattoman version kopiolle ei ole omaa poistoa (UUSI-01.6, Y3). */
const UNKNOWN_REMOVAL = 'Riffikaiussa kopiota ei voi poistaa erikseen. Se poistuu vasta, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta. Sivuston tietojen poisto poistaa myös kaikki muut tämän sivuston tallennetut tiedot.';

function Game({ store }: { store: RiffStore }) {
  const [game] = useState(() => new RiffGame(new BrowserAudio(), store));
  useEffect(() => () => { game.stop(); }, [game]);
  return <Riffikaiku game={game} />;
}

function App() {
  const [store] = useState(() => new RiffStore(storage(), navigator.locks));
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    void store.initialize().then(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [store]);
  const warning = useSyncExternalStore(store.subscribe, store.getWarning);
  const unconfirmed = useSyncExternalStore(store.subscribe, store.getUnconfirmedCount);
  const evidence = useSyncExternalStore(store.subscribe, store.getEvidence);
  function downloadUnconfirmed() {
    const blob = new Blob([JSON.stringify({ type: 'riffikaiku-vahvistamattomat', game: store.unconfirmed }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'riffikaiku-vahvistamattomat.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1_000);
  }
  if (loading) return <p role="status">Tarkistetaan selaintallennus…</p>;
  return <>
    {warning && <p role="status" className="riff-help">{warning}</p>}
    {unconfirmed > 0 && <button type="button" onClick={downloadUnconfirmed}>Lataa vahvistamattomat riffitulokset</button>}
    <StorageEvidence notice={evidence} label="Riffikaiku" file="riffikaiku-eriavat-kopiot.json" unknownRemoval={UNKNOWN_REMOVAL}
      actions={{ exportEvidence: () => store.evidenceExport(), forget: shown => store.forgetEvidence(shown), replace: () => store.replaceUnknown() }} />
    <Game store={store} />
  </>;
}

window.addEventListener('pagehide', () => releaseAudio());
const root = document.getElementById('riffikaiku');
if (root) createRoot(root).render(<StrictMode><App /></StrictMode>);
