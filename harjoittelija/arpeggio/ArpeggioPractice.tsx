import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ReferencePlayer, referenceAudioError, releaseAudio } from '../audio';
import { Board } from '../Board';
import { CHORDS, fretName, positionKey, rootName, stringName } from '../music';
import { LEVELS, ROLE, boardAreaOf, changedSteps, marks, showsPlaying, toSound, toSteps, type Level, type Step } from './model';
import { ROUTES, routeById, type Direction, type Route, type RouteId } from './routes';
import { Tab } from './Tab';

type Playing = null | 'route' | 'single';
type Assessment = 'alone' | 'peeked' | 'notyet';

const LEVEL_NAME: Record<Level, string> = { 1: 'Kaikki', 2: 'Asteet', 3: 'Perus\u00ADsävelet', 4: 'Pois' };
const LEVEL_HELP: Record<Level, string> = {
  1: 'Kaikki merkinnät näkyvissä.',
  2: 'Vain asteet näkyvissä.',
  3: 'Vain perussävelten paikat näkyvissä.',
  4: 'Soita muistista.',
};
const DIRECTION_NAME: Record<Direction, string> = { up: 'Ylös', down: 'Alas' };
const ASSESSMENT_NAME: Record<Assessment, string> = {
  alone: 'Soitin koko reitin katsomatta', peeked: 'Katsoin välillä', notyet: 'En vielä',
};
const FINGER_NAME = ['vapaa', 'etusormi', 'keskisormi', 'nimetön', 'pikkusormi'];
const TEMPOS = [40, 50, 60, 75, 90];

const chordName = (route: Route) => rootName(route.chord.rootPc) + (CHORDS[route.chord.type].suffix || '-duuri');
const place = ({ position }: Step) => position.fret === 0
  ? `vapaa ${stringName[position.string]}-kieli` : `${stringName[position.string]}-kieli, ${fretName(position.fret)}`;
const A_ROUTE = routeById('R1'), B_ROUTE = routeById('R2'), B2_ROUTE = routeById('R2a');
const SWAP = changedSteps(B_ROUTE, B2_ROUTE);

/**
 * Arpeggiot P0: erillinen toiminnallinen prototyyppi. Reitti soitetaan oikealla kitaralla ja merkintöjä
 * vähennetään neljässä tasossa. Sovellus ei kuuntele eikä arvioi soittoa, eikä mitään tallenneta.
 */
export function ArpeggioPractice() {
  const [routeId, setRouteId] = useState<RouteId>('R1');
  const [direction, setDirection] = useState<Direction>('up');
  const [level, setLevel] = useState<Level>(1);
  /** Taso, jolle Näytä ja tarkista -katselusta palataan. */
  const [returnTo, setReturnTo] = useState<Level | null>(null);
  const [tempo, setTempo] = useState(60);
  const [showTab, setShowTab] = useState(true);
  const [playing, setPlaying] = useState<Playing>(null);
  const [active, setActive] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [assessments, setAssessments] = useState<Record<string, Assessment>>({});
  const [assessed, setAssessed] = useState<Assessment | null>(null);
  const player = useRef(new ReferencePlayer());
  const generation = useRef(0);
  /** Sama tieto kuin `playing`, mutta heti voimassa: nopea kaksoispainallus ei käynnistä mallia kahdesti. */
  const sounding = useRef<Playing>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const levels = useRef<HTMLDivElement>(null);
  /** Tasonapin paikka näytöllä ennen vaihtoa: Safari ei säilytä sitä, kun yläpuolelta poistuu sisältöä. */
  const keepTop = useRef<number | null>(null);

  const route = routeById(routeId);
  const steps = useMemo(() => toSteps(route, direction), [route, direction]);
  const fromMemory = level === 4 || returnTo === 4;
  const key = `${routeId}:${direction}`;

  function stop() {
    generation.current++;
    player.current.stop();
    sounding.current = null;
    setPlaying(null);
    setActive(null);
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

  useLayoutEffect(() => {
    if (keepTop.current !== null && levels.current) window.scrollBy(0, levels.current.getBoundingClientRect().top - keepTop.current);
    keepTop.current = null;
  }, [level]);

  async function play(kind: Exclude<Playing, null>, sound: { midi: number; beat: number; duration: number }[]) {
    if (sounding.current === kind) { stop(); return; }
    stop();
    const token = generation.current;
    sounding.current = kind;
    setPlaying(kind);
    setError('');
    try {
      // Tasoilla 3–4 soivaa säveltä ei viedä tilaan lainkaan.
      await player.current.playTimed(sound, tempo, order => {
        if (token === generation.current && kind === 'route' && showsPlaying(level)) setActive(order);
      });
    } catch (cause) {
      if (token === generation.current) setError(referenceAudioError(cause));
    } finally {
      if (token === generation.current) { sounding.current = null; setPlaying(null); setActive(null); }
    }
  }
  const playSingle = (step: Step) => play('single', [{ midi: step.position.midi, beat: 0, duration: 2 }]);

  /** Jokainen näkymän vaihto pysäyttää äänen. */
  function go(next: { route?: RouteId; direction?: Direction; level?: Level }, focus = false) {
    stop();
    setError('');
    setAssessed(null);
    setReturnTo(null);
    if (next.route) setRouteId(next.route);
    if (next.direction) setDirection(next.direction);
    if (next.level) setLevel(next.level);
    keepTop.current = !focus && next.level && next.level !== level ? levels.current?.getBoundingClientRect().top ?? null : null;
    if (focus) requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }
  function check() {
    stop();
    if (returnTo) { setLevel(returnTo); setReturnTo(null); return; }
    setReturnTo(level);
    setLevel(1);
  }
  function assess(value: Assessment) {
    stop();
    setAssessed(value);
    setAssessments(all => ({ ...all, [key]: value }));
  }

  /** Yksi hyödyllinen seuraava kokeilu. Suositus ei lukitse mitään. */
  function nextTry(value: Assessment): { text: string; button: string; go: Parameters<typeof go>[0] } {
    const other: Direction = direction === 'up' ? 'down' : 'up';
    if (value === 'notyet') return { text: 'Soita hetki asteiden kanssa ja kokeile sitten uudelleen ilman.', button: 'Jatka tasolla 2', go: { level: 2 } };
    if (value === 'peeked') return { text: 'Kokeile kerran niin, että näet vain perussävelten paikat.', button: 'Kokeile tasolla 3', go: { level: 3 } };
    if (assessments[`${routeId}:${other}`] !== 'alone') {
      return { text: 'Soita seuraavaksi sama reitti toiseen suuntaan. Nousu ja lasku ovat kaksi eri asiaa.', button: `Soita ${DIRECTION_NAME[other].toLowerCase()}`, go: { direction: other, level: 4 } };
    }
    const next: RouteId = routeId === 'R1' ? 'R2' : routeId === 'R2' ? 'R2a' : 'R1';
    return { text: 'Kokeile samaa sointua toista reittiä. Palaa tähän 3–7 päivän päästä ja aloita suoraan tasolta 4.',
      button: `Avaa ${routeById(next).name}`, go: { route: next, direction: 'up', level: 1 } };
  }

  const first = steps[0];
  const changedIndex = route.variantOf && showsPlaying(level) ? changedSteps(routeById(route.variantOf.id), route)[0] : undefined;
  const activeStep = active === null ? null : steps[active];
  const tones = CHORDS[route.chord.type].tones.map(([interval, degree]) =>
    ({ degree, name: toSteps(route, 'up').find(step => step.degree === degree && (step.position.midi - route.chord.rootPc) % 12 === interval)!.name }));
  const suggestion = assessed && nextTry(assessed);

  return <div className={'arp arp-level-' + level}>
    {level < 4 && <div className="arp-intro">
      <p>Soita A7-soinnun sävelet kahta reittiä, lopulta ilman merkintöjä, ja opi, mikä tehtävä kullakin sävelellä on.</p>
      <details className="arp-how"><summary>Näin harjoittelet</summary>
        <ol>
          <li>Soita ensin avoin A7 (x02020) ja sitten sen kielet yksi kerrallaan. Arpeggio on sama sointu sävel kerrallaan.</li>
          <li>Kuuntele malli ja soita reitti kitaralla, nousu ja lasku erikseen.</li>
          <li>Vähennä merkintöjä, kun haluat. Voit aina palata takaisin, eikä mitään tasoa tarvitse suorittaa.</li>
          <li>Soita toista reittiä ja vertaa: mikä on samaa, mikä eri?</li>
          <li>Palaa 3–7 päivän päästä ja kokeile heti tasolla 4.</li>
        </ol>
        <p>Vakiovire. Nauhanumero kertoo paikan, <strong>aste</strong> sävelen tehtävän soinnussa. Sovellus ei kuuntele soittoasi eikä tallenna mitään.</p>
      </details>
    </div>}

    <section className="session-panel arp-panel" aria-labelledby="arp-title">
      {level < 4 && <div className="arp-group" role="group" aria-label="Reitti">
        {ROUTES.map(item => <button type="button" key={item.id} className="arp-route" aria-pressed={item.id === routeId} onClick={() => go({ route: item.id, ...(returnTo && { level: returnTo }) })}>
          {item.id === 'R0' ? item.name : <><span className="arp-route-word">Reitti </span>{item.name.replace('Reitti ', '')}</>}
        </button>)}
      </div>}
      {level < 4 && <p className="arp-blurb">{route.blurb}</p>}
      <div ref={levels} className="arp-group arp-levels" role="group" aria-label="Merkinnät">
        {LEVELS.map(item => <button type="button" key={item} aria-pressed={item === level} onClick={() => go({ level: item })}>
          <span className="sr-only">Taso {item}: </span><strong aria-hidden="true">{item}</strong><span className="arp-level-name">{LEVEL_NAME[item]}</span>
        </button>)}
      </div>
      <p className="arp-level-help" role="status">{returnTo ? `Tarkistat reittiä. Kaikki merkinnät näkyvissä.` : LEVEL_HELP[level]}</p>

      <div className="arp-head">
        <h2 id="arp-title" ref={heading} tabIndex={-1}>{chordName(route)}{routeId !== 'R0' && ` · ${route.name}`}</h2>
        <div className="arp-group arp-directions" role="group" aria-label="Suunta">
          {(['up', 'down'] as const).map(item => <button type="button" key={item} aria-pressed={item === direction} onClick={() => go({ direction: item, ...(returnTo && { level: returnTo }) })}>
            {DIRECTION_NAME[item]} <span aria-hidden="true">{item === 'up' ? '↑' : '↓'}</span>
          </button>)}
        </div>
      </div>

      {level === 4 && <p className="arp-task">Soita {routeId === 'R0' ? 'A-duuri' : route.name.replace('Reitti', 'reitti')} {DIRECTION_NAME[direction].toLowerCase()}.</p>}

      <div className="arp-controls">
        {level < 4 && <button type="button" className={'arp-play' + (playing === 'route' ? '' : ' primary')} onClick={() => void play('route', toSound(steps))}>
          {playing === 'route' ? '■ Pysäytä' : '▶\uFE0E Kuuntele malli'}
        </button>}
        <button type="button" className="arp-first" onClick={() => void playSingle(first)}>
          {playing === 'single' ? '■ Pysäytä' : '♪ Kuule alkusävel'}
        </button>
      </div>
      {error && <p role="alert" className="error">{error}</p>}

      {showsPlaying(level) && <p className="arp-now">{activeStep
        ? <>Nyt soi {active! + 1}/{steps.length}: <strong>{level === 1 && `${activeStep.name} · `}{activeStep.degree}</strong> {ROLE[activeStep.degree]}</>
        : `${steps.length} säveltä. Soita tasaisesti omassa tempossasi.`}</p>}
      {level === 3 && <p className="arp-now">{playing === 'route' ? 'Malli soi. Seuraa korvalla.' : `${steps.length} säveltä. Soita tasaisesti omassa tempossasi.`}</p>}

      {level < 4 && <div className="arp-board" data-changed={changedIndex ? positionKey(changedIndex.to.position) : undefined}>
        <Board area={boardAreaOf(route)} marks={marks(steps, level, active)} disabled follow="playing" playback={playing === 'route'}
          caption={chordName(route) + (routeId === 'R0' ? '' : ', ' + route.name)} />
      </div>}
      <div className="arp-check-row">
        {(level > 1 || returnTo) && <button type="button" className="arp-check" onClick={check}>
          {returnTo ? `↩\uFE0E Takaisin tasolle ${returnTo}` : 'Näytä ja tarkista'}
        </button>}
      </div>
      {changedIndex && <p className="arp-changed-note"><span aria-hidden="true">⇄ </span>Vaihtunut paikka reittiin B verrattuna: {place(changedIndex.from)} → {place(changedIndex.to)}. Sävelkorkeus on sama.</p>}
      {level === 1 && <ul className="arp-tones" aria-label="Soinnun sävelet">
        {tones.map(({ degree, name }) => <li key={degree}><strong>{degree}</strong> {name} <span>{ROLE[degree]}</span></li>)}
      </ul>}
      {level === 2 && <ul className="arp-tones" aria-label="Asteet">
        {tones.map(({ degree }) => <li key={degree}><strong>{degree}</strong> <span>{ROLE[degree]}</span></li>)}
      </ul>}
      {level < 4 && <label className="arp-tempo">Tempo <select value={tempo} onChange={event => { stop(); setTempo(Number(event.target.value)); }}>
        {TEMPOS.map(value => <option key={value} value={value}>{value} BPM</option>)}
      </select></label>}
      {level < 4 && <p className="arp-safety">Lopeta heti, jos käteen, ranteeseen tai sormiin sattuu. Älä pakota venytystä.</p>}

      {level === 1 && <>
        <button type="button" className="arp-tab-toggle" aria-expanded={showTab} onClick={() => setShowTab(value => !value)}>{showTab ? 'Piilota tabulatuuri' : 'Näytä tabulatuuri'}</button>
        {showTab && <>
          <Tab steps={steps} active={active} playing={playing === 'route'} changed={changedIndex?.index ?? null}
            label={`${chordName(route)}, ${route.name}, ${DIRECTION_NAME[direction].toLowerCase()}`} />
          <p className="tools-note">Sormitus on ehdotus{route.fingeringTried.includes(direction) ? ', jota on kokeiltu kitaralla' : ', jota ei ole vielä tarkistettu kitaralla'}. 1 etusormi, 2 keskisormi, 3 nimetön, 4 pikkusormi, 0 vapaa kieli.</p>
        </>}
        <p className="arp-tip">{route.tips[direction]}</p>
        <details className="arp-text"><summary>Reitti tekstinä</summary>
          <ol>{steps.map(step => <li key={step.index}>{step.name}{step.octave} · {step.degree} {ROLE[step.degree]} · {place(step)}{step.finger > 0 && ` · ${FINGER_NAME[step.finger]}`}</li>)}</ol>
        </details>
      </>}

      {fromMemory && <div className="arp-assess">
        <h3 id="arp-assess-title">Miten meni?</h3>
        <div className="arp-group" role="group" aria-labelledby="arp-assess-title">
          {(Object.keys(ASSESSMENT_NAME) as Assessment[]).map(value =>
            <button type="button" key={value} aria-pressed={assessed === value} onClick={() => assess(value)}>{ASSESSMENT_NAME[value]}</button>)}
        </div>
        <div role="status">{suggestion && <p className="arp-next-text">{suggestion.text}</p>}</div>
        {suggestion && <button type="button" className="primary" onClick={() => go(suggestion.go, true)}>{suggestion.button}</button>}
        <p className="tools-note">Oma arviosi. Sitä ei tallenneta, eikä sovellus kuuntele soittoasi.</p>
      </div>}
      {!fromMemory && !returnTo && level < 4 && <div className="arp-fade">
        <button type="button" onClick={() => go({ level: (level + 1) as Level }, true)}>Kokeile vähemmillä merkinnöillä: {LEVEL_NAME[(level + 1) as Level].replace('\u00AD', '').toLowerCase()} →</button>
      </div>}
    </section>

    {level === 1 && !returnTo && <Compare onOpen={id => go({ route: id, direction: 'up', level: 1 }, true)} />}
    {level <= 2 && !returnTo && <Swap playing={playing === 'single'} onPlay={step => void playSingle(step)}
      onOpen={id => go({ route: id, direction: 'up' }, true)} current={routeId} />}

    {level < 4 && <details className="arp-sound-help"><summary>Eikö ääni kuulu?</summary>
      <p>Tarkista äänenvoimakkuus ja puhelimen äänetön tila. Malliääni on tietokoneella tehty ja soi kaikilla reiteillä samalla tavalla: se kertoo sävelkorkeudet ja järjestyksen, ei kieltä tai sormitusta. Bluetooth-kuulokkeilla korostus voi näkyä hieman ennen ääntä.</p>
    </details>}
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
function Swap({ playing, onPlay, onOpen, current }:
  { playing: boolean; onPlay: (step: Step) => void; onOpen: (id: RouteId) => void; current: RouteId }) {
  const [open, setOpen] = useState(false);
  const [{ from, to }] = SWAP;
  return <section className="arp-extra" aria-labelledby="arp-swap-title">
    <h2 id="arp-swap-title">Vaihda yksi sävel</h2>
    <p>Soita reitti B ylös. Soita sitten muuten sama, mutta ota <strong>ensimmäinen sävel toisesta paikasta</strong> niin, että se kuulostaa samalta korkeudelta. Kokeile itse ennen kuin katsot.</p>
    <div className="arp-controls">
      <button type="button" onClick={() => onPlay(from)}>{playing ? '■ Pysäytä' : '♪ Kuule etsittävä korkeus'}</button>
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
