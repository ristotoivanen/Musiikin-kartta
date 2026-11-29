import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ReferencePlayer, referenceAudioError, releaseAudio } from '../audio';
import { Board } from '../Board';
import { CHORDS, fretName, positionKey, rootName, stringName } from '../music';
import { LEVELS, ROLE, assessmentKey, boardAreaOf, changedSteps, guidance, marks, nextTry, positionName, shows, toSound, toSteps,
  type Assessment, type LabelView, type Level, type Mode, type Step } from './model';
import { RouteOverlay } from './RouteOverlay';
import { ROUTES, routeById, type Direction, type Route, type RouteId } from './routes';
import { Tab } from './Tab';

const MODE_NAME: Record<Mode, string> = { learn: 'Opettele', play: 'Harjoittele', memory: 'Soita muistista' };
const LEVEL_NAME: Record<Level, string> = { 1: 'Kaikki', 2: 'Asteet', 3: 'Perus­sävelet', 4: 'Pois' };
const LEVEL_HELP: Record<Level, string> = {
  1: 'Kaikki merkinnät näkyvissä.', 2: 'Vain asteet näkyvissä.', 3: 'Vain perussävelten paikat näkyvissä.', 4: 'Soita muistista.',
};
const LABEL_NAME: Record<LabelView, string> = { name: 'Nimet', degree: 'Asteet', finger: 'Sormet' };
const DIRECTION_NAME: Record<Direction, string> = { up: 'Ylös', down: 'Alas' };
const ASSESSMENT_NAME: Record<Assessment, string> = { alone: 'Soitin koko reitin katsomatta', peeked: 'Katsoin välillä', notyet: 'En vielä' };
const FINGER_NAME = ['vapaa kieli', 'etusormi', 'keskisormi', 'nimetön', 'pikkusormi'];
const TEMPO = { min: 40, max: 120, step: 5 };

const chordName = (route: Route) => rootName(route.chord.rootPc) + (CHORDS[route.chord.type].suffix || '-duuri');
const routeName = (route: Route) => route.id === 'R0' ? chordName(route) : `${chordName(route)}, ${route.name}`;
const place = ({ position }: Step) => position.fret === 0
  ? `vapaa ${stringName[position.string]}-kieli` : `${stringName[position.string]}-kieli, ${fretName(position.fret)}`;
const A_ROUTE = routeById('R1'), B_ROUTE = routeById('R2'), B2_ROUTE = routeById('R2a');
const SWAP = changedSteps(B_ROUTE, B2_ROUTE);

type Target = Partial<{ mode: Mode; route: RouteId; direction: Direction; level: Level }>;

/**
 * Arpeggiot P0: erillinen toiminnallinen prototyyppi. Kolme vapaasti valittavaa toimintatapaa samalle reitille:
 * Opettele (sävel kerrallaan), Harjoittele (koko reitin malli) ja Soita muistista (neljä häivytystasoa).
 * Sovellus ei kuuntele eikä arvioi soittoa, eikä mitään tallenneta.
 */
export function ArpeggioPractice() {
  const [mode, setMode] = useState<Mode>('learn');
  const [routeId, setRouteId] = useState<RouteId>('R1');
  const [direction, setDirection] = useState<Direction>('up');
  const [level, setLevel] = useState<Level>(2);
  /** Taso, jolle Näytä ja tarkista -katselusta palataan. */
  const [returnTo, setReturnTo] = useState<Level | null>(null);
  /** Opettele-tavan valittu sävel soittojärjestyksessä. */
  const [cursor, setCursor] = useState(0);
  const [labels, setLabels] = useState<LabelView>('name');
  const [showOrder, setShowOrder] = useState(true);
  const [tempo, setTempo] = useState(60);
  const [playing, setPlaying] = useState(false);
  const [sounding, setSounding] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [assessments, setAssessments] = useState<Record<string, Assessment>>({});
  const [assessed, setAssessed] = useState<Assessment | null>(null);
  const player = useRef(new ReferencePlayer());
  const generation = useRef(0);
  /** Sama tieto kuin `playing`, mutta heti voimassa: nopea kaksoispainallus ei käynnistä mallia kahdesti. */
  const running = useRef(false);
  const panel = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const route = routeById(routeId);
  const steps = useMemo(() => toSteps(route, direction), [route, direction]);
  const guide = useMemo(() => guidance(route, direction), [route, direction]);
  const view = { mode, level, labels };
  const show = shows(view);
  /** Aktiivinen sävel: Opettelussa valittu, muuten soiva. Piilotetuilla tasoilla sitä ei ole lainkaan. */
  const active = mode === 'learn' ? cursor : show.active ? sounding : null;

  function stop() {
    generation.current++;
    running.current = false;
    player.current.stop();
    setPlaying(false);
    setSounding(null);
  }
  useEffect(() => {
    const hidden = () => { if (document.hidden) stop(); };
    const leave = () => { stop(); releaseAudio(); };
    document.addEventListener('visibilitychange', hidden);
    window.addEventListener('pagehide', leave);
    return () => {
      document.removeEventListener('visibilitychange', hidden);
      window.removeEventListener('pagehide', leave);
      stop();
    };
  }, []);

  async function sound(notes: { midi: number; beat: number; duration: number }[], bpm: number, whole: boolean) {
    stop();
    const token = generation.current;
    setError('');
    running.current = whole;
    setPlaying(whole);
    try {
      // Piilotetuilla tasoilla soivaa säveltä ei viedä tilaan lainkaan.
      await player.current.playTimed(notes, bpm, order => {
        if (token === generation.current && whole && show.active) setSounding(order);
      });
    } catch (cause) {
      if (token === generation.current) setError(referenceAudioError(cause));
    } finally {
      if (token === generation.current) { running.current = false; setPlaying(false); setSounding(null); }
    }
  }
  const playRoute = () => sound(toSound(steps), tempo, true);
  const toggleRoute = () => { if (running.current) stop(); else void playRoute(); };
  /** Yksittäinen sävel soi aina saman ajan temposta riippumatta, ja uusi painallus toistaa sen alusta. */
  const playNote = (step: Step) => void sound([{ midi: step.position.midi, beat: 0, duration: 1.5 }], 60, false);

  /** Jokainen näkymän vaihto pysäyttää äänen. Toimintatavasta toiseen voi siirtyä aina. */
  function go(next: Target, focus = false) {
    stop();
    setError('');
    setAssessed(null);
    setReturnTo(null);
    if (next.mode) setMode(next.mode);
    if (next.route) setRouteId(next.route);
    if (next.direction) setDirection(next.direction);
    if (next.level) setLevel(next.level);
    if ((next.route && next.route !== routeId) || (next.direction && next.direction !== direction)) setCursor(0);
    if (focus) requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      const top = panel.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) panel.current?.scrollIntoView({ block: 'start' });
    });
  }
  /** Reitin tai suunnan vaihto tarkistuksen aikana palaa piilotetulle tasolle, ei paljasta uutta reittiä. */
  const choose = (next: Target) => go({ ...next, ...(returnTo && { level: returnTo }) });
  function check() {
    stop();
    if (returnTo) { setLevel(returnTo); setReturnTo(null); return; }
    setReturnTo(level);
    setLevel(1);
  }
  function assess(value: Assessment) {
    stop();
    setAssessed(value);
    setAssessments(all => ({ ...all, [assessmentKey(routeId, direction)]: value }));
  }
  function move(to: number) {
    const next = Math.max(0, Math.min(steps.length - 1, to));
    if (next === cursor) return;
    stop();
    setError('');
    setCursor(next);
  }
  function onKeyDown(event: KeyboardEvent) {
    // Vierivillä alueilla nuolet kuuluvat vieritykselle.
    if (mode !== 'learn' || event.altKey || event.ctrlKey || event.metaKey || (event.target as HTMLElement).closest('[role="region"]')) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); move(cursor + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(cursor - 1); }
  }
  function changeTempo(by: number) {
    stop();
    setTempo(value => Math.max(TEMPO.min, Math.min(TEMPO.max, value + by)));
  }

  const changed = route.variantOf && show.all ? changedSteps(routeById(route.variantOf.id), route)[0] : undefined;
  const step = active === null ? null : steps[active];
  const tried = route.fingeringTried.includes(direction);
  const suggestion = assessed && nextTry(routeId, direction, assessed, assessments);
  const fromMemory = mode === 'memory' && (level === 4 || returnTo === 4);
  const way = DIRECTION_NAME[direction].toLowerCase();
  const caption = `${mode !== 'memory' ? LABEL_NAME[labels] + (labels === 'finger' ? ' (ehdotus)' : '') : routeName(route)}`;
  const last = cursor === steps.length - 1;

  return <div className="arp">
    <section ref={panel} className="arp-panel" aria-labelledby="arp-title" onKeyDown={onKeyDown}>
      <div className="arp-top">
        <div className="arp-group arp-modes" role="group" aria-label="Toimintatapa">
          {(Object.keys(MODE_NAME) as Mode[]).map(item =>
            <button type="button" key={item} aria-pressed={item === mode} onClick={() => { if (item !== mode) go({ mode: item }); }}>{MODE_NAME[item]}</button>)}
        </div>
        <div className="arp-choose">
          <div className="arp-group arp-routes" role="group" aria-label="Reitti">
            {ROUTES.map(item => <button type="button" key={item.id} aria-pressed={item.id === routeId} aria-label={item.name} onClick={() => choose({ route: item.id })}>
              {item.id === 'R0' ? item.name : item.name.replace('Reitti ', '')}
            </button>)}
          </div>
          <div className="arp-group arp-directions" role="group" aria-label="Suunta">
            {(['up', 'down'] as const).map(item => <button type="button" key={item} aria-pressed={item === direction} aria-label={DIRECTION_NAME[item]} onClick={() => choose({ direction: item })}>
              <span aria-hidden="true">{item === 'up' ? '↑' : '↓'}</span><span className="arp-way" aria-hidden="true">{DIRECTION_NAME[item]}</span>
            </button>)}
          </div>
        </div>
        {mode === 'memory'
          ? <div key="levels" className="arp-group arp-levels" role="group" aria-label="Merkinnät">
            {LEVELS.map(item => <button type="button" key={item} aria-pressed={item === level} onClick={() => go({ level: item })}>
              <span className="sr-only">Taso {item}: </span><span aria-hidden="true">{item}</span> <span className="arp-level-name">{LEVEL_NAME[item]}</span>
            </button>)}
          </div>
          : <div key="labels" className="arp-group arp-labels" role="group" aria-label="Otelaudan merkit">
            {(Object.keys(LABEL_NAME) as LabelView[]).map(item =>
              <button type="button" key={item} aria-pressed={item === labels} onClick={() => setLabels(item)}>{LABEL_NAME[item]}</button>)}
            <button type="button" aria-pressed={showOrder} onClick={() => setShowOrder(value => !value)}>Järjestys</button>
          </div>}
      </div>
      <h2 id="arp-title" className="sr-only" ref={heading} tabIndex={-1}>{routeName(route)}, {way}. {MODE_NAME[mode]}</h2>

      <div className="arp-stage">
        <div className={`arp-board arp-view-${mode === 'memory' ? 'memory' : labels}`}
          data-changed={changed ? positionKey(changed.to.position) : undefined}>
          {show.board ? <>
            <Board area={boardAreaOf(route)} marks={marks(steps, view, active)} disabled follow="playing" playback={playing} caption={caption} />
            {show.all && showOrder && <RouteOverlay steps={steps} guide={guide} active={active} lines />}
          </> : <p className="arp-task">Soita {routeId === 'R0' ? 'A-duuri' : route.name.replace('Reitti', 'reitti')} {way}.</p>}
        </div>

        <div className="arp-side">
          <div className="arp-info" aria-live={mode === 'learn' ? 'polite' : 'off'}>
            {error ? <p role="alert" className="arp-error">{error}</p>
              : step && show.all ? <>
                <p className="arp-now"><span className="arp-count">{active! + 1}/{steps.length}</span> <strong>{step.name}</strong> <span className="arp-degree">{step.degree}</span> {ROLE[step.degree]}</p>
                <p className="arp-place">{place(step)}{step.finger > 0 && <> · {FINGER_NAME[step.finger]}<span className="arp-unsure">{tried ? ' (kokeiltu ehdotus)' : ' (ehdotus)'}</span></>}</p>
                <p className={'arp-cue' + (guide[active!].shift ? ' arp-cue-shift' : '')}>
                  {guide[active!].shift && <span aria-hidden="true">⇢ </span>}
                  {guide[active!].text || (mode === 'learn' && last ? 'Viimeinen sävel. Aloita alusta tai siirry Harjoittele-tapaan.' : `${positionName(guide[active!].hand)}.`)}
                </p>
              </>
              : step ? <p className="arp-now"><span className="arp-count">{active! + 1}/{steps.length}</span> <span className="arp-degree">{step.degree}</span> {ROLE[step.degree]}</p>
              : mode === 'play' ? <>
                <p className="arp-now">{routeName(route)} {way}, {steps.length} säveltä</p>
                <p className="arp-place">Kuuntele ja soita mukana. Sormitus on ehdotus.</p>
                <p className="arp-cue">{guide[0].text}</p>
              </>
              : <>
                <p className="arp-now" role="status">{returnTo ? 'Tarkistat reittiä.' : LEVEL_HELP[level]}</p>
                <p className="arp-place">{playing && !show.all ? 'Malli soi. Seuraa korvalla.' : `${steps.length} säveltä ${way}. Soita tasaisesti omassa tempossasi.`}</p>
              </>}
          </div>

          <div className="arp-slot">
            {show.all && <Tab steps={steps} guide={guide} active={active} changed={changed?.index ?? null} label={`${routeName(route)}, ${way}`} />}
            {mode === 'memory' && !returnTo && level > 1 && level < 4 &&
              <button type="button" className="arp-fade" onClick={() => go({ level: (level + 1) as Level })}>Vähennä merkintöjä: {LEVEL_NAME[(level + 1) as Level].replace('­', '').toLowerCase()} →</button>}
            {fromMemory && <div className="arp-assess">
              <h3 id="arp-assess-title" className="sr-only">Miten meni?</h3>
              <div className="arp-group" role="group" aria-labelledby="arp-assess-title">
                {(Object.keys(ASSESSMENT_NAME) as Assessment[]).map(value =>
                  <button type="button" key={value} aria-pressed={assessed === value} onClick={() => assess(value)}>{ASSESSMENT_NAME[value]}</button>)}
              </div>
              <div className="arp-next-row">
              <div role="status" className="arp-next-text">{suggestion ? suggestion.text : 'Oma arviosi. Sitä ei tallenneta, eikä sovellus kuuntele soittoasi.'}</div>
              {suggestion && <button type="button" className="arp-next" onClick={() => go(suggestion, true)}>{suggestion.button}</button>}
              </div>
            </div>}
          </div>
        </div>
      </div>

      <div className="arp-bar">
        {mode === 'learn' && <>
          <button type="button" className="arp-restart" onClick={() => move(0)} aria-disabled={cursor === 0}>⟲{'︎'} Alkuun</button>
          <button type="button" className="arp-prev" onClick={() => move(cursor - 1)} aria-disabled={cursor === 0}>‹ Edellinen</button>
          <button type="button" className="arp-listen" onClick={() => playNote(steps[cursor])}>♪ Kuule</button>
          <button type="button" className="arp-forward primary" onClick={() => move(cursor + 1)} aria-disabled={last}>Seuraava ›</button>
        </>}
        {mode === 'play' && <>
          <button type="button" className="arp-restart" onClick={() => void playRoute()}>⟲{'︎'} Alusta</button>
          <button type="button" className="arp-play primary" onClick={toggleRoute}>{playing ? '■ Pysäytä' : '▶︎ Soita malli'}</button>
          <div className="arp-tempo" role="group" aria-label="Tempo">
            <button type="button" aria-label="Hitaammin" aria-disabled={tempo <= TEMPO.min} onClick={() => changeTempo(-TEMPO.step)}>−</button>
            <output aria-live="polite">{tempo}<small> BPM</small></output>
            <button type="button" aria-label="Nopeammin" aria-disabled={tempo >= TEMPO.max} onClick={() => changeTempo(TEMPO.step)}>+</button>
          </div>
        </>}
        {mode === 'memory' && <>
          <button type="button" className="arp-first" onClick={() => playNote(steps[0])}>♪ Alkusävel</button>
          {level < 4 && <button type="button" className="arp-play" onClick={toggleRoute}>{playing ? '■ Pysäytä' : '▶︎ Malli'}</button>}
          {(level > 1 || returnTo) && <button type="button" className="arp-check primary" onClick={check}>
            {returnTo ? `↩︎ Tasolle ${returnTo}` : 'Näytä ja tarkista'}
          </button>}
        </>}
      </div>
    </section>

    <div className="arp-below">
      {changed && <p className="arp-changed-note"><span aria-hidden="true">⇄ </span>Vaihtunut paikka: {place(changed.from)} → {place(changed.to)}. Sama korkeus.</p>}
      <p className="arp-safety">Lopeta heti, jos käteen, ranteeseen tai sormiin sattuu. Älä pakota venytystä.</p>
      {mode !== 'memory' && <details className="arp-text"><summary>Reitti tekstinä</summary>
        <ol>{steps.map((item, order) => <li key={order}>{item.name}{item.octave} · {item.degree} {ROLE[item.degree]} · {place(item)}{item.finger > 0 && ` · ${FINGER_NAME[item.finger]}`}{guide[order].text && ` · ${guide[order].text}`}</li>)}</ol>
        <p>Sormitus on ehdotus{tried ? ', jota omistaja on kokeillut kitaralla' : ', jota ei ole vielä tarkistettu kitaralla'}. Käytä omaasi, jos se tuntuu luontevammalta.</p>
      </details>}
      <details className="arp-how"><summary>Näin harjoittelet</summary>
        <ol>
          <li><strong>Opettele:</strong> katso paikka ja sormi, soita sävel kitaralla, paina Kuule ja vertaa. Siirry sitten Seuraava-painikkeella.</li>
          <li><strong>Harjoittele:</strong> kuuntele koko reitti, soita mukana ja nosta tempoa vähitellen. Nousu ja lasku harjoitellaan erikseen.</li>
          <li><strong>Soita muistista:</strong> vähennä merkintöjä taso kerrallaan. Näytä ja tarkista tuo ne hetkeksi takaisin.</li>
          <li>Soita toista reittiä ja vertaa: mikä on samaa, mikä eri? Palaa 3–7 päivän päästä ja kokeile heti ilman merkintöjä.</li>
        </ol>
        <p>Aste kertoo sävelen tehtävän soinnussa. Asema kertoo, minkä nauhan kohdalla etusormi on: IV asemassa 4. nauhan. Sormet: 1 etusormi, 2 keskisormi, 3 nimetön, 4 pikkusormi, 0 vapaa kieli.</p>
        <p>Toimintatapaa, reittiä ja tasoa voi vaihtaa milloin vain. Sovellus ei kuuntele soittoasi eikä tallenna mitään.</p>
      </details>
      {mode !== 'memory' && <>
        <Compare onOpen={id => go({ route: id, direction: 'up' }, true)} />
        <Swap onPlay={playNote} onOpen={id => go({ route: id, direction: 'up' }, true)} current={routeId} />
      </>}
      <details className="arp-sound-help"><summary>Eikö ääni kuulu?</summary>
        <p>Tarkista äänenvoimakkuus ja puhelimen äänetön tila. Malliääni on tietokoneella tehty ja soi kaikilla reiteillä samalla tavalla: se kertoo sävelkorkeudet ja järjestyksen, ei kieltä tai sormitusta. Bluetooth-kuulokkeilla korostus voi näkyä hieman ennen ääntä.</p>
      </details>
    </div>
  </div>;
}

/** Sama sävelkulku kahdesta paikasta. Ensin oma havainto, sitten taulukko. */
function Compare({ onOpen }: { onOpen: (id: RouteId) => void }) {
  const [open, setOpen] = useState(false);
  const a = toSteps(A_ROUTE, 'up'), b = toSteps(B_ROUTE, 'up');
  return <section className="arp-extra" aria-labelledby="arp-compare-title">
    <h2 id="arp-compare-title">Vertaa reittejä A ja B</h2>
    <p>Soita kumpikin reitti ylös. Mikä näissä kahdessa on samaa, mikä eri? Mieti vastaus ennen taulukkoa.</p>
    <div className="arp-controls">
      <button type="button" onClick={() => onOpen('R1')}>Avaa Reitti A</button>
      <button type="button" onClick={() => onOpen('R2')}>Avaa Reitti B</button>
      <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Piilota vertailu' : 'Näytä vertailu'}</button>
    </div>
    {open && <>
      <table className="arp-compare">
        <caption>Samat yhdeksän sävelkorkeutta, eri paikat</caption>
        <thead><tr><th scope="col">Sävel</th><th scope="col">Aste</th><th scope="col">Reitti A</th><th scope="col">Reitti B</th></tr></thead>
        <tbody>{a.map((step, i) => {
          const same = positionKey(step.position) === positionKey(b[i].position);
          return <tr key={i} className={same ? 'arp-same' : undefined}><th scope="row">{step.name}{step.octave}</th><td>{step.degree}</td>
            <td>{place(step)}</td><td>{place(b[i])}{same && ' (sama)'}</td></tr>;
        })}</tbody>
      </table>
      <p>Sävelet, järjestys ja asteet ovat samat. Paikat, sormitus ja tuntuma vaihtuvat. Reitti ei siis ole sointu, vaan yksi tapa soittaa sen sävelet.</p>
    </>}
  </section>;
}

/** Yhden sävelen vaihto B ↔ B2: ensin oma yritys kitaralla, sitten paljastus. */
function Swap({ onPlay, onOpen, current }: { onPlay: (step: Step) => void; onOpen: (id: RouteId) => void; current: RouteId }) {
  const [open, setOpen] = useState(false);
  const [{ from, to }] = SWAP;
  return <section className="arp-extra" aria-labelledby="arp-swap-title">
    <h2 id="arp-swap-title">Vaihda yksi sävel</h2>
    <p>Soita reitti B ylös. Soita sitten muuten sama, mutta ota <strong>ensimmäinen sävel toisesta paikasta</strong> niin, että se kuulostaa samalta korkeudelta. Kokeile itse ennen kuin katsot.</p>
    <div className="arp-controls">
      <button type="button" onClick={() => onPlay(from)}>♪ Kuule etsittävä korkeus</button>
      <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? 'Piilota vaihto' : 'Näytä vaihto'}</button>
    </div>
    {open && <div className="arp-swap">
      <p><strong>{place(from)} → {place(to)}.</strong> Sävelkorkeus ja aste ({from.degree}) pysyvät samoina, ja muut kahdeksan paikkaa ovat ennallaan. Vain käden työ muuttuu.</p>
      <div className="arp-controls">
        <button type="button" onClick={() => onOpen('R2')} disabled={current === 'R2'}>Avaa Reitti B</button>
        <button type="button" onClick={() => onOpen('R2a')} disabled={current === 'R2a'}>Avaa Reitti B2</button>
      </div>
      <p>Jatka itse: vaihda reitissä A jokin sävel toiseen paikkaan, jossa sen korkeus pysyy samana. <a href="otelautaopas-beta.html?toonikka=A&sointu=7&ote=all#soinnut">Otelautaopas</a> näyttää A7-soinnun sävelet koko kaulalla.</p>
    </div>}
  </section>;
}
