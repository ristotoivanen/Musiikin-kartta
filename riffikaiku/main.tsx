import { StrictMode, useEffect, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { releaseAudio } from '../harjoittelija/audio';
import { BrowserAudio } from './audioAdapter';
import { RiffGame } from './game';
import { GameView } from './GameView';
import { MicController } from './mic';
import { modeFrom, pageTitle, type Mode } from './modes';
import { RiffPractice } from './practice';
import { PracticeView } from './PracticeView';
import { StartPage } from './StartPage';
import { PRACTICE_STORAGE_KEY, RIFF_STORAGE_KEY, RiffStore } from './store';
import { StorageEvidence } from '../shared/StorageEvidence';
import '../harjoittelija/style.css';
import './style.css';

function storage(): Storage | undefined { try { return localStorage; } catch { return undefined; } }

/** Riffikaiussa ei ole nollausta, joten tuntemattoman version kopiolle ei ole omaa poistoa (UUSI-01.6, Y3). */
const UNKNOWN_REMOVAL = 'Riffikaiussa kopiota ei voi poistaa erikseen. Se poistuu vasta, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta. Sivuston tietojen poisto poistaa myös kaikki muut tämän sivuston tallennetut tiedot.';

function Game({ store }: { store: RiffStore }) {
  const [game] = useState(() => new RiffGame(new BrowserAudio(), store));
  useEffect(() => () => { game.dispose(); }, [game]);
  return <GameView game={game} />;
}
function Practice({ store }: { store: RiffStore }) {
  const [practice] = useState(() => { const audio = new BrowserAudio(); return new RiffPractice(audio, new MicController(audio, store), store); });
  useEffect(() => {
    practice.refreshProgress();
    return store.subscribePractice(practice.refreshProgress);
  }, [practice, store]);
  useEffect(() => () => { practice.dispose(); }, [practice]);
  return <PracticeView practice={practice} />;
}

/** Käyttötapa valitaan osoitteesta (?tila=harjoitus | peli); ilman sitä aloitussivu. */
function App({ mode }: { mode: Mode | null }) {
  const [store] = useState(() => new RiffStore(storage(), navigator.locks));
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    void store.initialize().then(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [store]);
  useEffect(() => { document.title = pageTitle(mode); }, [mode]);
  useEffect(() => {
    const local = storage();
    if (!local) return;
    const sync = (event: StorageEvent) => {
      if (event.storageArea !== local || ![PRACTICE_STORAGE_KEY, RIFF_STORAGE_KEY, null].includes(event.key)) return;
      store.refreshPractice(event.key === null || event.key === PRACTICE_STORAGE_KEY && event.newValue === null);
    };
    const restore = (event: PageTransitionEvent) => { if (event.persisted) store.refreshPractice(); };
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', restore);
    };
  }, [store]);
  const warning = useSyncExternalStore(store.subscribePractice, store.getWarning);
  const unconfirmed = useSyncExternalStore(store.subscribePractice, store.getUnconfirmedCount);
  const gameEvidence = useSyncExternalStore(store.subscribePractice, store.getGameEvidence);
  const practiceEvidence = useSyncExternalStore(store.subscribePractice, store.getPracticeEvidence);
  function downloadUnconfirmed() {
    const blob = new Blob([JSON.stringify({ type: 'riffikaiku-vahvistamattomat', ...store.unconfirmed }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'riffikaiku-vahvistamattomat.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1_000);
  }
  if (loading) return <p role="status">Tarkistetaan selaintallennus…</p>;
  return <>
    {warning && <p role="status" className="riff-help">{warning}</p>}
    {unconfirmed > 0 &&
      <button type="button" onClick={downloadUnconfirmed}>Lataa vahvistamattomat riffitulokset</button>}
    <StorageEvidence notice={gameEvidence} label="Riffikaiku-peli" file="riffikaiku-eriavat-kopiot.json" unknownRemoval={UNKNOWN_REMOVAL}
      actions={{ exportEvidence: () => store.evidenceExport('game'), forget: shown => store.forgetEvidence('game', shown), replace: () => store.replaceUnknown('game') }} />
    <StorageEvidence notice={practiceEvidence} label="Riffiharjoitus" file="riffiharjoitus-eriavat-kopiot.json" unknownRemoval={UNKNOWN_REMOVAL}
      actions={{ exportEvidence: () => store.evidenceExport('practice'), forget: shown => store.forgetEvidence('practice', shown), replace: () => store.replaceUnknown('practice') }} />
    {mode === 'harjoitus' ? <Practice store={store} /> : mode === 'peli' ? <Game store={store} /> : <StartPage store={store} />}
  </>;
}

window.addEventListener('pagehide', () => releaseAudio());
const root = document.getElementById('riffikaiku');
if (root) createRoot(root).render(<StrictMode><App mode={modeFrom(location.search)} /></StrictMode>);
