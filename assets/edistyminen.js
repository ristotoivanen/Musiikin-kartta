// Edistymisen merkintä ja vanhojen lukulinkkien ohjaus.
//
// Lukija voi merkitä luvun, harjoituksen tai oppitunnin tehdyksi. Musiikin teoria -sivu
// (book/index.html) laskee vain teoriaoppaan luvut ja näyttää seuraavan luvun.
// Tieto tallentuu vain tämän selaimen localStorageen; jos tallennus ei ole käytössä (esimerkiksi
// yksityinen ikkuna), painikkeet toimivat sivun ajan mutta merkinnät eivät säily.
//
// PARTS-taulukossa ovat jokaisen osan luvut ja muut ankkurit, joihin linkit voivat osoittaa.
// Kun linkin ankkuria ei ole avatulla sivulla, lukija ohjataan osaan, jossa se nykyään on. Näin
// viiden osan jaon aikaiset linkit (esimerkiksi osa-3.html#caged) vievät oikeaan sisältöön.
// tools/linkit/tarkista-linkit.py tarkistaa, että taulukko vastaa sivuja.
(() => {
  const KEY = 'musiikin-kartta:luvut';
  const OLD_KEY = 'musiikin-kartta:tehdyt';
  const MARK_PREFIX = KEY + ':v1:';
  const TOPIC_VIEW_KEY = 'musiikin-kartta:aihenakyma';
  const PARTS = [
    { slug: 'osa-1', name: 'Osa 1', chapters: [['pulssi-ja-komppi', 1, 'Pulssi ja komppi'], ['sointukierrot', 2, 'Neljä otetta ja ensimmäinen kappale']],
      anchors: ['pulssi-aanite', 'kahdeksasosat', 'kitaran-merkinnat', 'alas-ylos-komppi', 'vaihto-kolmosella', 'kolme-cowboyta'] },
    { slug: 'osa-2', name: 'Osa 2', chapters: [['musiikki-on-kieli', 3, 'Musiikki on kieli'], ['savelet-ja-intervallit', 4, 'Sävelet ja intervallit'], ['asteikot', 5, 'Asteikot']],
      anchors: ['ensikeikan-teoria', 'ensikeikan-teoria-otsikko', 'h-savelnimi'] },
    { slug: 'osa-3', name: 'Osa 3', chapters: [['harmoninen-kentta', 6, 'Harmoninen kenttä'], ['roomalaiset-numerot', 7, 'Roomalaiset numerot'], ['sointujen-tehtavat', 8, 'Sointujen tehtävät'], ['kappale-asteina', 9, 'Kolme cowboyta roomalaisin numeroin']],
      anchors: ['kaikuluotain', 'neljas-savel', 'asteiden-varit'] },
    { slug: 'osa-4', name: 'Osa 4', chapters: [['savellajin-tunnistaminen', 10, 'Sävellajin tunnistaminen'], ['kvinttiympyra', 11, 'Kvinttiympyrä'], ['transponointi', 12, 'Transponointi']],
      anchors: ['ympyra-otsikko'] },
    { slug: 'osa-5', name: 'Osa 5', chapters: [['otelauta', 13, 'Otelauta ja oktaavimuodot'], ['perussavel', 14, 'Sävelet E- ja A-kielellä']],
      anchors: ['oktaaviharjoitus', 'oktaavimuodot', 'e-ja-a-kielen-nauhat'] },
    { slug: 'osa-6', name: 'Osa 6', chapters: [['barre', 15, 'Barré-soinnut ja numerokartta'], ['caged', 16, 'CAGED']],
      anchors: ['numerokartta'] },
    { slug: 'osa-7', name: 'Osa 7', chapters: [['intervallit', 17, 'Asteet ja intervallit korvalla'], ['basso', 18, 'Bassolinjan kuuleminen'], ['soinnut', 19, 'Sointujen tunnistaminen'], ['kappale', 20, 'Kappaleen purkaminen ilman nuotteja']],
      anchors: ['aste-korvalla', 'aste-harjoitus', 'sointu-harjoitus', 'tehtava-harjoitus'] },
    { slug: 'osa-8', name: 'Osa 8', chapters: [['improvisointi', 21, 'Improvisointi'], ['pentatoniikka', 22, 'Pentatoniikka']],
      anchors: ['em-c-tausta', 'am-tausta', 'boksi-e-mollissa'] },
    { slug: 'osa-9', name: 'Osa 9', chapters: [['sovittaminen', 23, 'Sovittaminen'], ['oma-kappale', 24, 'Oman kappaleen tekeminen ja oma ilmaisu']],
      anchors: ['kokoa-yhteen', 'esimerkkikappale', 'kappale-1-luonnos', 'kappale-2-b-osa', 'kappale-3-septimit', 'kappale-4-sovitus'] },
    { slug: 'osa-10', name: 'Osa 10', advanced: true, chapters: [['septimisoinnut', 25, 'Septimisoinnut'], ['septimi-korvalla', 26, 'Kuule septimi'], ['ii-v-i', 27, 'ii–V–I ja äänenkuljetus']],
      anchors: ['c-duurin-septimisoinnut'] },
    { slug: 'osa-11', name: 'Osa 11', advanced: true, chapters: [['moodit', 28, 'Moodit käytännössä']],
      anchors: [] }
  ];
  // Viiden osan jaon aikaiset merkinnät (osa#luku) ja luvut, joissa sama sisältö nyt on.
  // Vanha tallenne jätetään paikalleen, ja merkinnät kopioidaan kerran uuteen avaimeen.
  const MOVED = {
    'osa-1#musiikki-on-kieli': ['musiikki-on-kieli'], 'osa-1#savelet-ja-intervallit': ['savelet-ja-intervallit'], 'osa-1#asteikot': ['asteikot'],
    'osa-1#harmoninen-kentta': ['harmoninen-kentta'], 'osa-1#roomalaiset-numerot': ['roomalaiset-numerot'], 'osa-1#sointujen-tehtavat': ['sointujen-tehtavat'],
    'osa-2#sointukierrot': ['sointukierrot', 'kappale-asteina'], 'osa-2#kvinttiympyra': ['kvinttiympyra'], 'osa-2#savellajin-tunnistaminen': ['savellajin-tunnistaminen'],
    'osa-2#transponointi': ['transponointi'], 'osa-3#otelauta': ['otelauta'], 'osa-3#barre': ['perussavel', 'barre'],
    'osa-3#caged': ['caged'], 'osa-3#septimisoinnut': ['septimisoinnut', 'ii-v-i'], 'osa-3#pentatoniikka': ['pentatoniikka'],
    'osa-3#moodit': ['moodit'], 'osa-4#intervallit': ['intervallit'], 'osa-4#basso': ['basso'],
    'osa-4#soinnut': ['soinnut', 'septimi-korvalla'], 'osa-4#kappale': ['kappale'], 'osa-5#improvisointi': ['improvisointi'],
    'osa-5#sovittaminen': ['sovittaminen'], 'osa-5#oma-kappale': ['oma-kappale']
  };

  let memory = new Set();
  let memoryOnly = false;
  function storedList(raw) {
    try {
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list.filter(value => typeof value === 'string') : null;
    } catch {
      return null;
    }
  }

  function load() {
    if (memoryOnly) return memory;
    try {
      const raw = localStorage.getItem(KEY);
      const old = storedList(localStorage.getItem(OLD_KEY)) ?? [];
      const recent = storedList(raw);
      const done = new Set(recent ?? old.flatMap(key => Object.hasOwn(MOVED, key) ? MOVED[key] : []));
      if (raw === null && done.size) saveLegacyList(done);
      // Ainekohtainen arvo on ensisijainen, myös silloin kun merkintä on poistettu.
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key?.startsWith(MARK_PREFIX)) continue;
        const id = key.slice(MARK_PREFIX.length);
        const value = localStorage.getItem(key);
        if (value === '1') done.add(id);
        if (value === '0') done.delete(id);
      }
      memory = done;
    } catch { /* tallennus ei käytössä */ }
    return memory;
  }

  function saveLegacyList(done) {
    try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { /* Yhteensopivuuskopio on valinnainen. */ }
  }

  function saveMark(id, on) {
    const done = load();
    if (on) done.add(id); else done.delete(id);
    memory = done;
    if (memoryOnly) return;
    try {
      // Eri sisältöjen merkinnät eivät kirjoita samaa avainta.
      localStorage.setItem(MARK_PREFIX + id, on ? '1' : '0');
      saveLegacyList(done);
    } catch {
      memoryOnly = true;
    }
  }

  function onReadingChange(refresh) {
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
    window.addEventListener('storage', event => {
      if (event.key === KEY || event.key === OLD_KEY || event.key === null || event.key.startsWith(MARK_PREFIX)) refresh();
    });
  }

  window.musiikinKartanLukumerkinnat = { load, onReadingChange };

  const ALL = PARTS.flatMap(part => part.chapters.map(([id, num, title]) => ({ part, id, num, title })));
  const nextChapter = done => ALL.find(({ id }) => !done.has(id));
  const partCount = (part, done) => part.chapters.filter(([id]) => done.has(id)).length;

  const page = location.pathname.match(/(osa-\d+)(?:\.html)?\/?$/);
  const current = page && PARTS.find(part => part.slug === page[1]);
  const study = document.querySelector('main[data-study-item]');
  const studyTopic = document.querySelector('main[data-study-topic]');
  const resume = document.querySelector('#teoria-aloitus #jatka');
  const originalResume = resume && {
    label: resume.querySelector('.resume-label').textContent,
    title: resume.querySelector('.resume-title').textContent,
    note: resume.querySelector('.resume-note').textContent,
    action: resume.querySelector('.resume-action').textContent,
    href: resume.querySelector('.resume-action').getAttribute('href')
  };
  if (current) {
    followMovedAnchor();
    window.addEventListener('hashchange', followMovedAnchor);
    setupPart(current);
  } else if (study) {
    const { studyItem: id, studyKind: kind } = study.dataset;
    setupCompletion([{ id, kind, button: study.querySelector('.done-toggle') }], studyBoundary(study));
  } else if (document.getElementById('teoria-aloitus')) {
    setupTheoryHome();
    setupTheoryAnchors();
    onReadingChange(setupTheoryHome);
  } else if (studyTopic) {
    setupStudyTopic(studyTopic);
  } else if (document.getElementById('home-continue')) {
    const home = document.getElementById('home-continue');
    const refresh = () => {
      const content = document.createDocumentFragment();
      setupFrontPage(content);
      setupPracticeSummary(content);
      home.replaceChildren(content);
    };
    setupTopicList();
    refresh();
    onReadingChange(refresh);
  }

  function followMovedAnchor() {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch { /* käytetään sellaisenaan */ }
    if (!id || document.getElementById(id)) return;
    const home = PARTS.find(part => part.chapters.some(([chapter]) => chapter === id) || part.anchors.includes(id));
    if (home && home !== current) location.replace(home.slug + '.html#' + id);
  }

  // Harjoittelija on itsenäinen: etusivu lukee vain pienen yhteenvedon.
  // Lukumerkinnät ja harjoitustulokset tallennetaan eri avaimiin.
  function setupPracticeSummary(container) {
    try {
      const data = JSON.parse(localStorage.getItem('musiikin-kartta:harjoittelu') || 'null');
      // Vanhoissa harjoitustallenteissa sessions-taulukko voi puuttua.
      if (![1, 2, 3].includes(data?.version) || !Array.isArray(data.sessions) || !data.sessions.length) return;
      const last = data.sessions.at(-1);
      if (!Number.isFinite(last?.count) || last.count < 0) return;
      const p = document.createElement('p');
      p.className = 'continue';
      const link = document.createElement('a');
      link.href = 'kitaraharjoittelija.html';
      link.textContent = 'Jatka kitaraharjoittelua · viimeksi ' + last.count + (last.count === 1 ? ' vastattu kysymys' : ' vastattua kysymystä');
      p.append(link);
      container.append(p);
    } catch { /* Harjoitustallennuksen puute ei estä lukemista. */ }
  }

  function setupPart(part) {
    const entries = [];
    const nav = document.querySelector('.contents');
    const summary = document.createElement('p');
    summary.className = 'progress-note';
    nav?.append(summary);

    function refresh(done) {
      const count = partCount(part, done);
      summary.textContent = count ? count + '/' + part.chapters.length + ' lukua tehty' : '';
      nav?.querySelectorAll('ol a').forEach(link => {
        link.parentElement.classList.toggle('is-done', done.has(link.getAttribute('href').slice(1)));
      });
    }

    part.chapters.forEach(([id]) => {
      const section = document.getElementById(id);
      if (!section) return;
      const row = document.createElement('p');
      row.className = 'done-row';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'done-toggle';
      row.append(button);
      section.append(row);
      entries.push({ id, kind: 'luku', button });
    });
    setupCompletion(entries, refresh);
  }

  // Ydinopintojen oma kuittaus on sanamuodoltaan "kokeiltu" (data-study-mark).
  // Merkintä tallentuu samaan joukkoon omalla tunnisteellaan; se ei muuta vanhojen merkintöjen
  // merkitystä eikä ole osaamistesti.
  function setupCompletion(entries, afterRefresh) {
    function refresh() {
      const done = load();
      for (const { id, kind, button } of entries) {
        const on = done.has(id);
        button.setAttribute('aria-pressed', String(on));
        if (button.closest('[data-study-mark]')?.dataset.studyMark === 'kokeiltu') button.textContent = on ? '✓ Kokeiltu' : 'Merkitse kokeilluksi';
        else button.textContent = on ? '✓ ' + kind[0].toUpperCase() + kind.slice(1) + ' tehty' : 'Merkitse ' + kind + ' tehdyksi';
      }
      afterRefresh?.(done);
    }
    for (const { id, button } of entries) {
      button.addEventListener('click', () => {
        saveMark(id, button.getAttribute('aria-pressed') !== 'true');
        refresh();
      });
      button.disabled = false;
    }
    refresh();
    onReadingChange(refresh);
  }

  function showTopicProgress(status, count, total) {
    const complete = count === total;
    // Aihe voi antaa laskurille oman tekstin (data-progress-*, rakenna.py), muuten oletus.
    const text = status.dataset;
    status.textContent = complete ? text.progressDone ?? '✓ Aihe käyty läpi' : count + '/' + total + ' ' + (text.progressCount ?? 'sisältöä tehty');
    status.classList.toggle('is-done', complete);
    status.hidden = false;
    return complete;
  }

  function studyBoundary(main) {
    if (!main.dataset.topicItems) return;
    const topicItems = main.dataset.topicItems.split(' ');
    const pathItems = main.dataset.pathItems?.split(' ');
    const topicStatuses = main.querySelectorAll('[data-boundary-progress]');
    const pathStatuses = main.querySelectorAll('[data-path-progress]');
    return done => {
      const count = topicItems.filter(id => done.has(id)).length;
      for (const status of topicStatuses) showTopicProgress(status, count, topicItems.length);
      if (pathItems) {
        const complete = pathItems.every(id => done.has(id));
        for (const status of pathStatuses) status.hidden = !complete;
      }
    };
  }

  function setupStudyTopic(main) {
    const topic = main.dataset.studyTopic;
    if (new URLSearchParams(location.search).get('polku') === topic) {
      const state = readTopicView();
      if (!state.shown.includes(topic)) {
        state.shown.push(topic);
        saveTopicView(state);
      }
    }

    const total = main.querySelector('[data-study-total]');
    const rows = [...main.querySelectorAll('[data-study-status]')];
    const attempts = [...main.querySelectorAll('[data-unit-attempts]')].map(counter => ({
      counter,
      rows: [...counter.closest('details').querySelectorAll('[data-study-attempt-status]')],
    }));
    const exercises = [...main.querySelectorAll('details[data-study-item]')].map(exercise => ({
      id: exercise.dataset.studyItem,
      kind: exercise.dataset.studyKind,
      button: exercise.querySelector('.done-toggle'),
    }));
    if (!rows.length && !attempts.length) return;

    function refresh(done = load()) {
      let count = 0;
      for (const row of rows) {
        const marked = done.has(row.dataset.studyStatus);
        if (marked) count++;
        row.textContent = marked ? '✓ Tehty' : 'Tekemättä';
        row.classList.toggle('is-done', marked);
        row.hidden = false;
      }
      if (rows.length) showTopicProgress(total, count, rows.length);

      for (const unit of attempts) {
        let tried = 0;
        for (const row of unit.rows) {
          const marked = done.has(row.dataset.studyAttemptStatus);
          if (marked) tried++;
          row.textContent = marked ? '✓ Kokeiltu' : 'Kokeilematta';
          row.classList.toggle('is-done', marked);
          row.hidden = false;
        }
        unit.counter.textContent = `${tried}/${unit.rows.length} kokeiltu`;
        unit.counter.classList.toggle('is-done', tried === unit.rows.length);
        unit.counter.hidden = false;
      }
    }

    if (exercises.length) setupCompletion(exercises, refresh);
    else {
      refresh();
      onReadingChange(refresh);
    }
  }

  function readTopicView(fallback = { expanded: false, shown: [], openedBy: [] }) {
    try {
      const saved = JSON.parse(localStorage.getItem(TOPIC_VIEW_KEY) ?? 'null');
      return {
        expanded: saved?.expanded === true,
        shown: Array.isArray(saved?.shown) ? saved.shown : [],
        openedBy: Array.isArray(saved?.openedBy) ? saved.openedBy : []
      };
    } catch {
      return fallback;
    }
  }

  function saveTopicView(state) {
    const raw = JSON.stringify(state);
    try {
      if (localStorage.getItem(TOPIC_VIEW_KEY) !== raw) localStorage.setItem(TOPIC_VIEW_KEY, raw);
    } catch { /* Näkymä toimii myös ilman tallennusta. */ }
  }

  function setupTopicList() {
    const button = document.getElementById('topic-toggle');
    const topics = [...document.querySelectorAll('.topic-card')].map(card => ({
      card, items: card.dataset.studyItems?.split(' ') ?? [], status: card.querySelector('.topic-status')
    }));
    if (!button || !topics.length) return;

    const initial = 3;
    const navigation = performance.getEntriesByType('navigation')[0];
    let state = readTopicView();
    let returningTo = navigation?.type === 'back_forward' ? history.state?.returnTopic : null;

    function refresh() {
      const done = load();
      const shown = new Set(state.shown);
      const completed = [];
      for (const [index, { card, items, status }] of topics.entries()) {
        const count = items.filter(id => done.has(id)).length;
        if (index < initial || count) shown.add(card.id);
        if (status && items.length && showTopicProgress(status, count, items.length)) completed.push(card.id);
      }
      // Muista vain, mitkä aiheet ovat jo avanneet uuden kortin. Lukumerkinnät tulevat load()-funktiosta.
      const openedBy = new Set(state.openedBy);
      for (const id of completed) {
        if (openedBy.has(id)) continue;
        const next = topics.find(({card}) => !shown.has(card.id));
        if (!next) break;
        shown.add(next.card.id);
        openedBy.add(id);
      }
      const ids = topics.map(({card}) => card.id);
      state = { expanded: state.expanded, shown: ids.filter(id => shown.has(id)), openedBy: ids.filter(id => openedBy.has(id)) };
      saveTopicView(state);

      const anchor = location.hash.slice(1);
      let extra = 0;
      for (const {card} of topics) {
        const collapsible = !shown.has(card.id) && card.id !== anchor && card.id !== returningTo;
        card.hidden = collapsible && !state.expanded;
        if (collapsible) extra++;
      }
      button.hidden = extra === 0;
      button.setAttribute('aria-expanded', String(state.expanded || extra === 0));
      button.textContent = state.expanded ? 'Näytä vähemmän' : 'Näytä kaikki aiheet (' + extra + ' lisää)';
    }

    button.addEventListener('click', () => {
      state.expanded = !state.expanded;
      refresh();
    });
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      returningTo = history.state?.returnTopic;
      state = readTopicView(state);
      refresh();
    });
    window.addEventListener('hashchange', () => {
      returningTo = null;
      refresh();
    });
    window.addEventListener('storage', event => {
      if (![KEY, OLD_KEY, TOPIC_VIEW_KEY, null].includes(event.key)) return;
      state = readTopicView(state);
      refresh();
    });
    refresh();
  }

  // Musiikin kartan etusivu: vain lyhyt jatkamislinkki, osien lista on Musiikin teoria -sivulla.
  function setupFrontPage(container) {
    const done = load();
    if (!ALL.some(({ id }) => done.has(id))) return;
    const next = nextChapter(done);
    const p = document.createElement('p');
    p.className = 'continue';
    if (next) {
      const link = document.createElement('a');
      const routes = JSON.parse(document.getElementById('oppimisreitit')?.textContent ?? '{}');
      link.href = routes[next.id] ?? 'book/' + next.part.slug + '.html#' + next.id;
      link.textContent = (next.part.advanced ? 'Jatka syventäviin aiheisiin' : 'Jatka oppimista') + ' · ' + next.title;
      p.append(link);
    } else {
      p.textContent = 'Olet merkinnyt kaikki ' + ALL.length + ' lukua tehdyiksi.';
    }
    container.append(p);
  }

  // Musiikin teoria -aloitusnäkymä (book/index.html): jatkamiskortti sekä osien ja
  // kokonaisuuksien merkinnät. Kaikki luvut perustuvat tallennettuihin lukumerkintöihin.
  function setupTheoryHome() {
    const done = load();
    const titleOf = slug => document.querySelector('[data-part="' + slug + '"] strong')?.textContent.trim() ?? '';

    PARTS.forEach(part => {
      const status = document.querySelector('[data-part="' + part.slug + '"] .part-status');
      const count = partCount(part, done);
      if (!status) return;
      const all = count === part.chapters.length;
      status.textContent = all ? '✓ Valmis' : count ? count + '/' + part.chapters.length + ' lukua tehty' : '';
      status.classList.toggle('is-done', all);
    });
    document.querySelectorAll('details.group').forEach(group => {
      const parts = [...group.querySelectorAll('[data-part]')].map(li => PARTS.find(part => part.slug === li.dataset.part)).filter(Boolean);
      const total = parts.reduce((sum, part) => sum + part.chapters.length, 0);
      const count = parts.reduce((sum, part) => sum + partCount(part, done), 0);
      const note = group.querySelector('.group-progress');
      if (note) note.textContent = count === total ? '✓ Kaikki ' + total + ' lukua tehty' : count ? count + '/' + total + ' lukua tehty' : '';
    });

    const card = document.getElementById('jatka');
    const original = originalResume;
    if (card && original) {
      const next = nextChapter(done);
      const count = ALL.filter(({ id }) => done.has(id)).length;
      const label = card.querySelector('.resume-label');
      const title = card.querySelector('.resume-title');
      const note = card.querySelector('.resume-note');
      const action = card.querySelector('.resume-action');
      card.querySelector('.resume-chapter')?.remove();
      card.querySelector('.resume-bar')?.remove();
      if (!count) {
        label.textContent = original.label;
        title.textContent = original.title;
        note.textContent = original.note;
        action.textContent = original.action;
        action.href = original.href;
        return;
      }
      if (next) {
        label.textContent = next.part.advanced ? 'Peruspolku on tehty · jatka syventäviin osiin' : 'Jatka siitä, mihin jäit';
        title.textContent = next.part.name + ' · ' + titleOf(next.part.slug);
        const chapter = document.createElement('p');
        chapter.className = 'resume-chapter';
        chapter.textContent = 'Seuraavana luku ' + next.num + ' · ' + next.title;
        title.after(chapter);
        action.href = next.part.slug + '.html#' + next.id;
        action.textContent = 'Jatka opiskelua';
      } else {
        label.textContent = 'Kaikki luvut tehty';
        title.textContent = 'Olet merkinnyt kaikki ' + ALL.length + ' lukua tehdyiksi.';
        action.href = '#kokonaisuudet';
        action.textContent = 'Kertaa osia';
      }
      note.textContent = count + '/' + ALL.length + ' lukua merkitty tehdyiksi tässä selaimessa.';
      const bar = document.createElement('span');
      bar.className = 'resume-bar';
      bar.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.style.width = (100 * count / ALL.length).toFixed(1) + '%';
      bar.append(fill);
      note.after(bar);
    }
  }

  function setupTheoryAnchors() {
    // Suora linkki kokonaisuuteen (#kokonaisuus-2) tai lähtötason valintaan avaa sen.
    function openTarget() {
      let id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch { /* käytetään sellaisenaan */ }
      // Ilman ankkuria id on tyhjä merkkijono: ilman tätä tarkistusta ''.closest kaatoi skriptin
      // ennen hashchange-kuuntelijan rekisteröintiä.
      const target = id ? document.getElementById(id) : null;
      const details = target?.closest('details');
      if (details) details.open = true;
    }
    openTarget();
    window.addEventListener('hashchange', openTarget);
  }
})();
