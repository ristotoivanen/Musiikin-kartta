/* Otelautakartta: vain visualisointi, ei harjoitustehtäviä tai ääniraitoja. */
import { getSeventhVoicings, hasSeventhVoicing } from './seventh-voicings.js?v=d0b8b7d9df';
import { createChordsBeta } from './soinnut-beta.js?v=47b6e3d0e6';

(() => {
  'use strict';

  const { CHROM, SCALES, OPEN_PITCHES, noteName, scaleNotes,
    triadGrips, selectionFromURL, renderBoard, fingeringBoxes, boxOptions,
    revealPositions } = globalThis.MusicMapFretboard;

  const SEVENTH_CHORDS = new Map([
    ['maj7',  [[0, '1'], [4, '3'],  [7, '5'],  [11, '7']]],
    ['7',     [[0, '1'], [4, '3'],  [7, '5'],  [10, '♭7']]],
    ['m7',    [[0, '1'], [3, '♭3'], [7, '5'],  [10, '♭7']]],
    ['m7b5',  [[0, '1'], [3, '♭3'], [6, '♭5'], [10, '♭7']]],
    ['dim7',  [[0, '1'], [3, '♭3'], [6, '♭5'], [9, '♭♭7']]],
    ['7#5',   [[0, '1'], [4, '3'],  [8, '♯5'], [10, '♭7']]],
    ['7b5',   [[0, '1'], [4, '3'],  [6, '♭5'], [10, '♭7']]],
    ['mMaj7', [[0, '1'], [3, '♭3'], [7, '5'],  [11, '7']]],
  ]);

  const $ = id => document.getElementById(id);
  const rootSelect = $('root-select');
  const scaleSelect = $('scale-select');
  const scaleField = $('scale-field');
  const fretCountSelect = $('fret-count');
  const board = $('board');
  const scrollHint = $('scroll-hint');
  const title = $('selection-title');
  const notesLabel = $('selection-notes');
  const scaleSettings = $('scale-settings');
  const chordSettings = $('chord-settings');
  const octaveSettings = $('octave-settings');
  const rootLabel = $('root-label');
  const chordGroupSelect = $('chord-group');
  const qualitySelect = $('chord-quality');
  const chordModeGroup = $('chord-modes');
  const chordModes = [...document.querySelectorAll('[data-chord-mode]')];
  const seventhForms = $('seventh-forms');
  const seventhFormButtons = [...document.querySelectorAll('[data-seventh-root]')];
  const chordNavigation = $('chord-navigation');
  const chordPosition = $('chord-position');
  const chordHelp = $('chord-help');
  const prevGrip = $('chord-prev');
  const nextGrip = $('chord-next');
  const pentatonicBoxes = $('pentatonic-boxes');
  const threeNoteBoxes = $('three-note-boxes');
  const onlyBoxNotes = $('box-notes-only');
  const boxHelp = $('box-help');
  const systemName = $('system-name');
  const viewButtons = [...document.querySelectorAll('[data-view]')];
  const legends = {
    scale: $('scale-legend'),
    chords: $('chord-legend'),
    octaves: $('octave-legend')
  };

  // Otelautaopas BETA (otelautaopas-beta.html) korvaa vanhan Soinnut-paneelin uudella (assets/soinnut-beta.js).
  // Vanha sivu ei sisällä #chord-beta-elementtiä ja toimii ennallaan.
  const betaPanel = $('chord-beta');
  const betaPad = $('chord-pad');
  const betaDetails = $('chord-details');
  const betaNav = $('beta-nav');
  let chordsBeta = null;
  let ready = false;

  let { rootPC, scaleId } = selectionFromURL(9, 'mp');
  // BETA-sivulla Soinnut avautuu oletuksena; Asteikot-näkymän osoite on #asteikot.
  const viewFromHash = () => location.hash === '#oktaavit' ? 'octaves'
    : location.hash === '#soinnut' ? 'chords'
      : betaNav ? (location.hash === '#asteikot' ? 'scale' : 'chords') : 'scale';
  let view = viewFromHash();
  // Soinnut eivät riipu muualla valitusta asteikosta.
  const params = new URLSearchParams(location.search);
  const initialQuality = params.get('sointu');
  let chordGroup = SEVENTH_CHORDS.has(initialQuality) ? 'sevenths' : 'triads';
  let seventhQuality = chordGroup === 'sevenths' ? initialQuality : 'maj7';
  let triadQuality = initialQuality === 'min' ? 'min' : 'maj';
  let chordMode = ['all', 'full', 'triad'].includes(params.get('ote')) ? params.get('ote') : 'full';
  // Seiskasoinnun ote valitaan juurisävelen kielen mukaan: 6 = E-kieli, 5 = A-kieli.
  const SEVENTH_FORMS = new Map([[6, 'E-juurinen'], [5, 'A-juurinen']]);
  const formParam = rootString => SEVENTH_FORMS.get(rootString).toLowerCase();
  let seventhRoot = params.get('ote') === formParam(5) ? 5 : 6;
  const gripIndex = { full: 0, triad: 0 };

  function isPentatonic() { return scaleId === 'mp' || scaleId === 'majp'; }
  function fretCount() { return Number(fretCountSelect.value); }
  function system() { return isPentatonic() ? 'pentatonic' : '3nps'; }
  function automatic() { return fretCount() === 17; }
  function activeBoxes() { return isPentatonic() ? pentatonicBoxes : threeNoteBoxes; }

  function updateScrollHint() {
    scrollHint.hidden = board.hidden || board.scrollWidth <= board.clientWidth + 1;
  }

  // Safari hylkää yli 100 osoitteen päivitystä 10 sekunnissa (SecurityError). Päivitys ei saa keskeyttää
  // otteen piirtämistä: näkymä vaihtuu aina, ja estynyt osoite kirjoitetaan hetken kuluttua.
  let urlRetry = 0;
  function syncUrl() {
    clearTimeout(urlRetry);
    const url = new URL(location.href);
    url.searchParams.set('toonikka', CHROM[rootPC]);
    url.searchParams.set('asteikko', scaleId);
    if (betaNav) {
      if (level === 'advanced') url.searchParams.set('taso', 'laaja'); else url.searchParams.delete('taso');
    }
    if (view === 'chords' && chordsBeta) {
      chordsBeta.writeParams(url.searchParams);
    } else if (view === 'chords') {
      url.searchParams.set('sointu', chordGroup === 'sevenths' ? seventhQuality : triadQuality);
      url.searchParams.set('ote', chordGroup !== 'sevenths' ? chordMode
        : hasSeventhVoicing(seventhQuality) ? formParam(seventhRoot) : 'all');
    } else {
      url.searchParams.delete('sointu');
      url.searchParams.delete('ote');
      ['kielet', 'nro'].forEach(name => url.searchParams.delete(name));
    }
    url.hash = view === 'octaves' ? 'oktaavit' : view === 'chords' ? 'soinnut' : betaNav ? 'asteikot' : '';
    if (url.href === location.href) return;
    try {
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch {
      urlRetry = setTimeout(syncUrl, 1000);
    }
  }

  function setView(next, updateUrl = true) {
    view = next;
    viewButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.view === next ? 'true' : 'false'));
    scaleField.hidden = next !== 'scale';
    rootLabel.textContent = next === 'chords' ? 'Soinnun perussävel'
      : next === 'octaves' ? 'Näytettävä sävel' : 'Kotisävel';
    // BETA: sävel ja asteikko valitaan suorilla painikkeilla (betaNav), ei valikoista.
    if (chordsBeta) chordsBeta.setActive(next === 'chords');
    scaleSettings.hidden = next !== 'scale' || (betaNav && level === 'basic');
    chordSettings.hidden = next !== 'chords';
    octaveSettings.hidden = next !== 'octaves';
    render({ updateUrl });
  }

  function renderScale() {
    const scale = SCALES[scaleId];
    const chosenSystem = system();
    const pentatonic = chosenSystem === 'pentatonic';
    pentatonicBoxes.hidden = !pentatonic;
    threeNoteBoxes.hidden = pentatonic;
    systemName.textContent = pentatonic ? 'Pentatoniset boksit (5)' : '3NPS: kolme säveltä per kieli (7)';
    const numbers = [...activeBoxes().querySelectorAll('input:checked')].map(input => Number(input.value));
    const boxes = fingeringBoxes(rootPC, scale, chosenSystem, numbers, fretCount());
    const usable = boxes.some(box => box.positions.length > 0);
    onlyBoxNotes.disabled = !usable;
    boxHelp.textContent = usable
      ? 'Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet.'
      : 'Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita.';
    board.innerHTML = renderBoard(rootPC, scale, fretCount(), {
      automatic: automatic(),
      boxes,
      onlyBoxNotes: usable && onlyBoxNotes.checked,
      label: CHROM[rootPC] + ' ' + scale.name
    });
    title.textContent = CHROM[rootPC] + '-' + scale.name;
    notesLabel.textContent = 'Sävelet: ' + scaleNotes(scale)
      .map(([interval, degree]) => noteName(rootPC, interval, degree)).join(' · ');
    updateScrollHint();
    if (boxes.length === 1) revealPositions(board, '.box-highlight[data-box="' + boxes[0].number + '"]');
  }

  // Vain perinteiset helposti tunnistettavat avosoinnut.
  // Otteiden nauhat on lueteltu ohuimmalta e-kieleltä paksuimpaan E-kieleen.
  const OPEN_GRIPS = {
    '0:maj': [0, 1, 0, 2, 3, null], '2:maj': [2, 3, 2, 0, null, null],
    '4:maj': [0, 0, 1, 2, 2, 0], '7:maj': [3, 0, 0, 0, 2, 3],
    '9:maj': [0, 2, 2, 2, 0, null],
    '2:min': [1, 3, 2, 0, null, null], '4:min': [0, 0, 0, 2, 2, 0],
    '9:min': [0, 1, 2, 2, 0, null]
  };
  function chordData() {
    if (chordGroup === 'sevenths') {
      const base = SEVENTH_CHORDS.get(seventhQuality);
      return {
        root: rootPC,
        name: CHROM[rootPC] + seventhQuality,
        notes: base.map(([interval, degree]) => noteName(rootPC, interval, degree)),
        base,
        add: []
      };
    }
    const third = triadQuality === 'min' ? 3 : 4;
    return {
      root: rootPC,
      name: CHROM[rootPC] + (triadQuality === 'min' ? 'm' : ''),
      notes: [0, third, 7].map(iv => CHROM[(rootPC + iv) % 12]),
      base: [[0, '1'], [third, triadQuality === 'min' ? '♭3' : '3'], [7, '5']],
      add: []
    };
  }
  function fullGrips() {
    const grips = [], seen = new Set();
    const add = (frets, label, base, barre = null) => {
      if (frets.some(fret => fret !== null && (fret < 0 || fret > fretCount()))) return;
      const key = frets.join(',');
      if (seen.has(key)) return;
      seen.add(key);
      grips.push({ strings: frets, label, base, barre });
    };
    const open = OPEN_GRIPS[rootPC + ':' + triadQuality];
    if (open) add(open, 'Avoin ote', 0);
    // E-barré soittaa kuutta, A-barré viittä kieltä; matala E mykistetään A-muodossa.
    const shapes = [
      { name: 'E-muoto · 6 kieltä', root: 4, from: 0, to: 5,
        offsets: triadQuality === 'min' ? [0,0,0,2,2,0] : [0,0,1,2,2,0] },
      { name: 'A-muoto · 5 kieltä', root: 9, from: 0, to: 4,
        offsets: triadQuality === 'min' ? [0,1,2,2,0,null] : [0,2,2,2,0,null] }
    ];
    for (const shape of shapes) {
      for (let fret = (rootPC - shape.root + 12) % 12; fret <= fretCount(); fret += 12) {
        const frets = shape.offsets.map(offset => offset === null ? null : offset + fret);
        add(frets, fret ? 'Barré · ' + shape.name : 'Avoin ' + shape.name,
          fret, fret ? { fret, from: shape.from, to: shape.to } : null);
      }
    }
    return [...grips.filter(x => x.label === 'Avoin ote'),
      ...grips.filter(x => x.label !== 'Avoin ote')
        .sort((a,b) => a.base - b.base || a.label.localeCompare(b.label, 'fi'))];
  }
  function threeStringGrips(chord) {
    return triadGrips(chord, fretCount())
      .filter(({ strings }) => strings.slice(0,3).every(fret => fret !== null) &&
        strings.slice(3).every(fret => fret === null))
      .sort((a,b) => a.low - b.low || a.high - b.high);
  }
  function triadInversion(chord, strings) {
    const bass = (OPEN_PITCHES[2] + strings[2]) % 12; // G-kieli.
    const third = (chord.root + (triadQuality === 'min' ? 3 : 4)) % 12;
    return bass === chord.root ? 'Perusmuoto' : bass === third ? '1. käännös' : '2. käännös';
  }
  function formatFrets(strings) {
    return [...strings].reverse().map(fret => fret === null ? 'x' : fret).join(' ');
  }
  function updateChordOptions() {
    const sevenths = chordGroup === 'sevenths';
    chordGroupSelect.value = chordGroup;
    qualitySelect.replaceChildren(...(sevenths
      ? [...SEVENTH_CHORDS.keys()].map(quality => new Option(quality, quality))
      : [new Option('Duuri', 'maj'), new Option('Molli', 'min')]));
    qualitySelect.value = sevenths ? seventhQuality : triadQuality;
    chordModeGroup.hidden = sevenths;
  }

  function renderChords() {
    const chord = chordData();
    const sevenths = chordGroup === 'sevenths';
    const voiced = sevenths && hasSeventhVoicing(seventhQuality);
    const mode = voiced ? 'voicing' : sevenths ? 'all' : chordMode;
    const formName = SEVENTH_FORMS.get(seventhRoot);
    seventhForms.hidden = !voiced;
    seventhFormButtons.forEach(button => button.setAttribute(
      'aria-pressed', Number(button.dataset.seventhRoot) === seventhRoot ? 'true' : 'false'));
    chordModes.forEach(button => button.setAttribute(
      'aria-pressed', button.dataset.chordMode === mode ? 'true' : 'false'));

    let grip = null, barre = null, muteFret = null, description = '', tooHigh = false;
    if (mode === 'voicing') {
      // Vain valitun juurikielen ote; jos se ei mahdu nauhoille, otelauta jätetään tyhjäksi.
      const voicing = getSeventhVoicings(chord.root, seventhQuality, fretCount(), OPEN_PITCHES)
        .find(({ rootString }) => rootString === seventhRoot);
      chordNavigation.hidden = true;
      tooHigh = !voicing;
      if (voicing) {
        grip = voicing.strings;
        muteFret = voicing.rootFret;
        description = formName + ' ote · ' + formatFrets(grip);
        chordHelp.textContent = 'Kielet 6–1: ' + formatFrets(grip) + ' · × = mykistetty kieli';
      } else {
        chordHelp.textContent = 'Tämä ote ei mahdu valitulle nauhamäärälle.';
      }
    } else if (mode === 'all') {
      board.scrollLeft = 0;
      chordNavigation.hidden = true;
      chordHelp.textContent = sevenths
        ? 'Tälle soinnulle ei ole vielä määritelty otteita. Otelauta näyttää sointusävelet.'
        : 'Näytössä ovat kaikki soinnun perussävelet, terssit ja kvintit koko otelaudalla.';
    } else {
      const options = mode === 'full' ? fullGrips() : threeStringGrips(chord);
      const index = Math.min(gripIndex[mode], Math.max(0, options.length - 1));
      gripIndex[mode] = index;
      const chosen = options[index];
      chordNavigation.hidden = false;
      prevGrip.disabled = index === 0;
      nextGrip.disabled = index >= options.length - 1;
      if (!chosen) {
        chordPosition.textContent = 'Ei otetta valitulla nauhamäärällä';
        chordHelp.textContent = 'Lisää näytettävien nauhojen määrää.';
      } else {
        grip = chosen.strings;
        if (mode === 'full') {
          barre = chosen.barre;
          description = chosen.label + ' · ' + formatFrets(grip);
          chordHelp.textContent = 'Koko ote: × merkitsee mykistettyä kieltä. Nuolilla vaihdat saman soinnun avointen ja barré-muotojen välillä.';
        } else {
          description = triadInversion(chord, grip) + ' · G–B–e · ' +
            grip.slice(0,3).reverse().join(' ');
          chordHelp.textContent = 'Triadi: vain G-, B- ja e-kielet. Nuolilla selaat kolmisoinnun eri käännöksiä.';
        }
        chordPosition.textContent = description + ' · ' + (index + 1) + '/' + options.length;
      }
    }
    chordHelp.classList.toggle('chord-warning', tooHigh);
    board.innerHTML = renderBoard(chord.root, tooHigh ? { ...chord, base: [], add: [] } : chord, fretCount(), {
      automatic: automatic(), grip, barre, muteFret,
      label: chord.name + (grip ? ' · ' + description
        : tooHigh ? ' · ' + formName + ' ote ei mahdu valitulle nauhamäärälle' : ' · kaikki sointusävelet')
    });
    const chordName = sevenths ? chord.name : CHROM[rootPC] + (triadQuality === 'maj' ? '-duuri' : '-molli');
    title.textContent = chordName + ' · ' + (mode === 'voicing' ? formName + ' ote' :
      mode === 'all' ? 'Kaikki sointusävelet' : mode === 'full' ? 'Koko ote' : 'Triadi');
    notesLabel.textContent = 'Sointusävelet: ' + chord.notes.join(' · ');
    updateScrollHint();
    if (grip) revealPositions(board, '.grip-notes');
  }

  function renderOctaves() {
    const matches = [];
    OPEN_PITCHES.forEach((openMidi, string) => {
      for (let fret = 0; fret <= fretCount(); fret++) {
        const midi = openMidi + fret;
        if (midi % 12 === rootPC) matches.push({ string, fret, midi });
      }
    });
    const lowest = Math.min(...matches.map(position => position.midi));
    const kinds = ['same', 'up', 'up2', 'up3'];
    const points = matches.map(({ string, fret, midi }) => {
      const octave = Math.floor((midi - lowest) / 12);
      return {
        string, fret, kind: kinds[Math.min(octave, kinds.length - 1)],
        label: CHROM[rootPC] + (Math.floor(midi / 12) - 1)
      };
    });
    board.innerHTML = renderBoard(rootPC, SCALES[scaleId], fretCount(), {
      notes: points, automatic: automatic(), label: CHROM[rootPC] + ' eri oktaaveissa'
    });
    title.textContent = CHROM[rootPC] + ' · sijainnit otelaudalla';
    notesLabel.textContent = matches.length + ' sijaintia näkyvissä. Samanniminen sävel esiintyy eri korkeuksilla.';
    updateScrollHint();
  }

  // --- Otelautaopas BETA: yhteinen sävel- ja asteikkonavigointi sekä Perus/Laaja-näkymä ---------
  const NATURAL_ROOTS = new Set([0, 2, 4, 5, 7, 9, 11]);
  const BASIC_SCALES = new Set(['mp', 'majp']);
  const capital = text => text[0].toUpperCase() + text.slice(1);
  let level = 'basic';

  function buildBetaNav() {
    $('beta-roots').innerHTML = CHROM.map((name, pc) =>
      '<button type="button" data-root="' + pc + '"' + (NATURAL_ROOTS.has(pc) ? '' : ' data-adv') +
      ' aria-pressed="false">' + name + '</button>').join('');
    const scaleButton = id => '<button type="button" data-scale="' + id + '"' + (BASIC_SCALES.has(id) ? '' : ' data-adv') +
      ' aria-pressed="false">' + capital(SCALES[id].name) + '</button>';
    $('beta-pent').innerHTML = ['mp', 'majp'].map(scaleButton).join('');
    $('beta-modes').innerHTML = ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'].map(scaleButton).join('');
    betaNav.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.level) level = button.dataset.level;
      else if (button.dataset.root !== undefined) { rootPC = Number(button.dataset.root); chordsBeta?.rootChanged(); }
      else if (button.dataset.scale) scaleId = button.dataset.scale;
      else return;
      render({ updateUrl: true });
    });
  }

  function applyBetaLevel() {
    const advanced = level === 'advanced';
    if (!advanced) {
      if (!NATURAL_ROOTS.has(rootPC)) rootPC -= 1;
      if (!BASIC_SCALES.has(scaleId)) scaleId = ['ionian', 'lydian', 'mixolydian'].includes(scaleId) ? 'majp' : 'mp';
    }
    betaNav.querySelectorAll('[data-adv]').forEach(element => { element.hidden = !advanced; });
    $('beta-scale-block').hidden = view !== 'scale';
    scaleSettings.hidden = view !== 'scale' || !advanced;
    $('beta-root-label').textContent = rootLabel.textContent;
    betaNav.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
    betaNav.querySelectorAll('[data-root]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.root) === rootPC)));
    betaNav.querySelectorAll('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === scaleId)));
  }

  function render({ updateUrl = false } = {}) {
    if (betaNav) applyBetaLevel();
    rootSelect.value = String(rootPC);
    scaleSelect.value = scaleId;
    Object.entries(legends).forEach(([name, element]) => { element.hidden = name !== view; });
    if (view === 'chords' && chordsBeta) chordsBeta.render();
    else if (view === 'chords') renderChords();
    else if (view === 'octaves') renderOctaves();
    else renderScale();
    // Perus-taso ja sointuotteen valinta tarkentuvat piirtäessä. Kirjoita osoitteeseen vain näkyvä tila.
    if (updateUrl || (ready && view === 'chords' && chordsBeta)) syncUrl();
  }

  CHROM.forEach((name, index) => rootSelect.add(new Option(name, String(index))));
  if (betaPanel && betaPad && betaDetails) {
    chordsBeta = createChordsBeta({
      panel: betaPanel, board, pad: betaPad, details: betaDetails,
      getRoot: () => rootPC,
      setRoot: pitchClass => { rootPC = pitchClass; },
      fretCount, automatic, level: () => level,
      change: render,
      summary: ({ title: heading, notes }) => { title.textContent = heading; notesLabel.textContent = notes; },
      afterRender: grip => { updateScrollHint(); if (grip) revealPositions(board, '.grip-notes'); },
    });
    chordsBeta.readParams(params);
    buildBetaNav();
    level = params.get('taso') === 'laaja' || chordsBeta.needsAdvanced || !BASIC_SCALES.has(scaleId) ||
      !NATURAL_ROOTS.has(rootPC) ? 'advanced' : 'basic';
  } else {
    updateChordOptions();
  }
  pentatonicBoxes.innerHTML = boxOptions('pentatonic');
  threeNoteBoxes.innerHTML = boxOptions('3nps');

  rootSelect.addEventListener('change', () => {
    rootPC = Number(rootSelect.value);
    chordsBeta?.rootChanged();
    gripIndex.full = 0; gripIndex.triad = 0;
    render({ updateUrl: true });
  });
  scaleSelect.addEventListener('change', () => {
    scaleId = scaleSelect.value;
    render({ updateUrl: true });
  });
  fretCountSelect.addEventListener('change', render);
  viewButtons.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
  [pentatonicBoxes, threeNoteBoxes].forEach(group =>
    group.addEventListener('change', render));
  onlyBoxNotes.addEventListener('change', render);
  if (!chordsBeta) {
    chordGroupSelect.addEventListener('change', () => {
      chordGroup = chordGroupSelect.value;
      updateChordOptions();
      syncUrl();
      render();
    });
    qualitySelect.addEventListener('change', () => {
      if (chordGroup === 'sevenths') {
        seventhQuality = qualitySelect.value;
      } else {
        triadQuality = qualitySelect.value;
        gripIndex.full = 0; gripIndex.triad = 0;
      }
      syncUrl();
      render();
    });
    chordModes.forEach(button => button.addEventListener('click', () => {
      chordMode = button.dataset.chordMode;
      syncUrl();
      render();
    }));
    seventhFormButtons.forEach(button => button.addEventListener('click', () => {
      seventhRoot = Number(button.dataset.seventhRoot);
      syncUrl();
      render();
    }));
    prevGrip.addEventListener('click', () => {
      gripIndex[chordMode] = Math.max(0, gripIndex[chordMode] - 1);
      render();
    });
    nextGrip.addEventListener('click', () => {
      gripIndex[chordMode] += 1;
      render();
    });
  }

  window.addEventListener('hashchange', () => {
    setView(viewFromHash(), false);
  });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateScrollHint).observe(board);
  setView(view, false);
  ready = true;
})();
