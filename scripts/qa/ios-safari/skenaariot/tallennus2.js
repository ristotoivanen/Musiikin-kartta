// SIM-225.2: tallennusten elinkaari oikeassa iOS Safarissa. __PARAMS__ = { toimi, ... }.
//
// Toimet tehdään sovelluksen omilla säätimillä (DOM-click, ei kosketusta). Jokainen toimi palauttaa lopuksi tallennuskuvan.
//   kuva                      vain tallennuskuva
//   vastaa                    Kitaraharjoittelija: yksi oikea vastaus omana kierroksenaan (avoin kieli, tyhjä nauha)
//   luku                      kirjan sivun "Merkitse luku tehdyksi"
//   aani {arvo}               kappaleen äänenvoimakkuus
//   vihjeet                   sointuvihjeiden ensimmäinen valintaruutu tai -painike vaihdetaan
//   vie                       Lataa varmuuskopio -> ladatun tiedoston sisältö (tiiviste ja yhteenveto)
//   palauta {raw}             Palauta varmuuskopio tiedostovalitsimen kautta (DataTransfer), vahvistus koukun lipusta
//   nollaa                    Poista harjoitustulokset, vahvistusikkunan teksti ja ilmoitus
//   lataa-kopiot / poista-kopiot / korvaa   StorageEvidence-painikkeet (sovellus ja otsikko {indeksi})
//   tarkista                  "Tarkista selaintallennus uudelleen"
//   liput {vika, confirm, lataus}   sessionStorage-liput koukulle (null poistaa)
//   kirjoita {avain, raw}     suora LocalStorage-kirjoitus (kontrolloitu vanhan/uudemman sivuversion jäljitelmä)
(async () => {
  const P = __PARAMS__;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const until = async (fn, ms = 8000) => { const end = Date.now() + ms; while (Date.now() < end) { const v = await fn(); if (v) return v; await wait(100); } return null; };
  const sha = async s => s == null ? null : [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
  const text = el => el ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : null;
  const controls = () => [...document.querySelectorAll('button,[role=button],a,summary,input,label')];
  const byName = re => controls().find(b => re.test((b.getAttribute('aria-label') || b.textContent || b.value || '').replace(/\s+/g, ' ').trim()));
  const R = { toimi: P.toimi, polku: location.pathname + location.search, koukku: !!window.__sim2, aika: new Date().toISOString() };
  const flags = obj => { for (const [k, v] of Object.entries(obj)) { const name = '__sim2_' + k; if (v === null) sessionStorage.removeItem(name); else sessionStorage.setItem(name, JSON.stringify(v)); } };
  const DB = 'musiikin-kartta:tallennusjarjestys';
  const KEYS = ['musiikin-kartta:harjoittelu', 'musiikin-kartta:riffikaiku:v1', 'musiikin-kartta:riffikaiku:harjoitus:v1'];

  async function journal() {
    return new Promise(resolve => {
      let opening;
      try { opening = indexedDB.open(DB); } catch (e) { resolve({ virhe: String(e) }); return; }
      opening.onupgradeneeded = () => opening.transaction.abort();
      opening.onerror = () => resolve(opening.error && opening.error.name === 'AbortError' ? null : { virhe: String(opening.error) });
      opening.onblocked = () => resolve({ virhe: 'blocked' });
      opening.onsuccess = () => {
        const db = opening.result;
        const out = { versio: db.version, tietueet: {} };
        if (!db.objectStoreNames.contains('writes')) { db.close(); resolve(out); return; }
        const tx = db.transaction('writes', 'readonly');
        const store = tx.objectStore('writes');
        for (const key of KEYS) { const q = store.get(key); q.onsuccess = () => { out.tietueet[key] = q.result; }; }
        tx.oncomplete = () => { db.close(); resolve(out); };
        tx.onabort = () => { db.close(); resolve({ virhe: String(tx.error) }); };
      };
    });
  }

  function summary(key, raw) {
    if (raw == null) return null;
    let d;
    try { d = JSON.parse(raw); } catch { return { rikkinainen: true }; }
    if (!d || typeof d !== 'object') return { muoto: typeof d };
    if (key.endsWith(':harjoittelu')) return { versio: d.version, vastauksia: (d.recent || []).length, viimeiset: (d.recent || []).slice(-3).map(r => r.id && r.id.slice(0, 8)), kerrat: (d.sessions || []).length, tilastoja: Object.keys(d.stats || {}).length, replacedAt: d.replacedAt ?? null, revisio: d.__revision ?? d.revision ?? null };
    if (key.endsWith(':riffikaiku:v1')) {
      const board = (d.stats && d.stats.board) || {}; const mic = (d.stats && d.stats.mic) || {};
      return { versio: d.version, tutorial: d.tutorialDone, input: d.input, tuloksia: (d.results || []).length, ennatykset: Object.fromEntries(Object.entries(board).map(([k, v]) => [k, v && v.best])), boardTilastot: Object.keys(board).length, micTilastot: Object.keys(mic).length, kuitattu: d.marked ? Object.keys(d.marked).length : undefined, tasot: d.levels ? JSON.stringify(d.levels).slice(0, 80) : undefined };
    }
    if (key.endsWith(':riffikaiku:harjoitus:v1')) return { versio: d.version, kuitatut: Object.keys(d.marked || {}).filter(k => d.marked[k]), kuultu: d.heard ? Object.keys(d.heard).length : 0, viimeisin: d.last ?? null };
    return { avaimet: Object.keys(d).slice(0, 12) };
  }

  async function snapshot() {
    const ls = {};
    for (const k of Object.keys(localStorage).sort()) {
      if (k.startsWith('__sim2')) continue;
      let v; try { v = localStorage.getItem(k); } catch (e) { ls[k] = { lukuvirhe: String(e) }; continue; }
      ls[k] = { pituus: v.length, sha: await sha(v), arvo: KEYS.includes(k) ? undefined : v.slice(0, 120), yhteenveto: KEYS.includes(k) ? summary(k, v) : undefined };
    }
    const j = await journal();
    const tietueet = {};
    if (j && j.tietueet) for (const [k, rec] of Object.entries(j.tietueet)) {
      if (!rec) { tietueet[k] = null; continue; }
      const c = rec.confirmed;
      let mirror; try { mirror = localStorage.getItem(k); } catch { mirror = undefined; }
      tietueet[k] = {
        vahvistettu: c ? { revisio: c.revision, id: c.id && c.id.slice(0, 8), digest: c.digest && c.digest.slice(0, 16), mirrored: c.mirrored, sha: await sha(c.raw), yhteenveto: summary(k, c.raw) } : null,
        peiliSamaKuinVahvistettu: c ? mirror === c.raw : null,
        known: (rec.known || []).length,
        kept: (rec.kept || []).map(x => ({ syy: x.reason, revisio: x.revision, digest: x.digest && x.digest.slice(0, 16), yhteenveto: summary(k, x.raw) })),
        ambiguous: rec.ambiguous ? { kind: rec.ambiguous.kind, revisio: rec.ambiguous.revision } : null,
        perinto: { last: !!rec.last, intent: !!rec.intent },
      };
    }
    const dbs = indexedDB.databases ? (await indexedDB.databases()).map(d => d.name + '@' + d.version) : null;
    const ui = {
      ilmoitukset: [...document.querySelectorAll('[data-testid=storage-evidence]')].map(text),
      tuntemattomat: [...document.querySelectorAll('[data-testid=unknown-copies]')].map(text),
      edistymisilmoitus: text(document.querySelector('[data-testid=progress-note]')),
      edistymisilmoitusVirhe: document.querySelector('[data-testid=progress-note]')?.classList.contains('error') ?? null,
      varoitukset: [...document.querySelectorAll('[role=alert],.storage-warning,.warning')].map(text).filter(Boolean).slice(0, 4),
      vastattuja: (text(document.querySelector('.progress-panel')) || '').match(/(\d+) vastattua kysymystä/)?.[1] ?? null,
    };
    return { localStorage: ls, idb: j && j.virhe ? j : { versio: j ? j.versio : null, tietueet }, tietokannat: dbs, ui,
      koukku: window.__sim2 ? { vikoja: window.__sim2.vikoja, confirm: window.__sim2.confirm.slice(-3), latauksia: window.__sim2.lataukset.length } : null,
      liput: Object.fromEntries(Object.keys(sessionStorage).filter(k => k.startsWith('__sim2')).map(k => [k, sessionStorage.getItem(k)])) };
  }

  async function openSettings() {
    const s = [...document.querySelectorAll('summary')].find(x => /Varmuuskopio ja tietojen poisto/.test(text(x)));
    if (s && !s.parentElement.open) { s.click(); await wait(300); }
    return !!s;
  }

  try {
    if (P.toimi === 'liput') { flags(P.liput || {}); }
    else if (P.toimi === 'kirjoita') { localStorage.setItem(P.avain, P.raw); R.kirjoitettu = await sha(P.raw); }
    else if (P.toimi === 'vastaa') {
      const start = await until(() => { const b = byName(/^Aloita (harjoitus|uusi kierros)$/); return b && !b.disabled && b; }, 15000);
      if (!start) throw new Error('Aloita-painiketta ei löytynyt tai se ei aktivoitunut');
      start.click();
      const ok = await until(() => document.querySelector('.practice-board button[data-string="5"][data-fret="0"]:not([disabled])'), 8000);
      if (!ok) throw new Error('otelauta ei aktivoitunut');
      const fb = () => text(document.querySelector('[data-testid=feedback]')) || '';
      for (const s of [5, 4, 3, 2, 1, 0]) {
        document.querySelector(`.practice-board button[data-string="${s}"][data-fret="0"]`).click();
        if (await until(() => /Oikein/.test(fb()), 1500)) break;
      }
      R.palaute = fb();
      const stop = byName(/^Lopeta harjoitus$/);
      if (stop) stop.click();
      R.lopetettu = !!(await until(() => byName(/^Aloita (harjoitus|uusi kierros)$/), 8000));
      await wait(800);
    } else if (P.toimi === 'luku') {
      const b = byName(/^Merkitse luku tehdyksi$/);
      R.ennen = b ? text(b) : null;
      if (b) { b.click(); await wait(600); }
      R.jalkeen = controls().map(text).filter(t => t && /luku.*tehty|tehty|Merkitse/i.test(t)).slice(0, 3);
    } else if (P.toimi === 'aani') {
      const vol = await until(() => document.querySelector('[aria-label="Äänenvoimakkuus"]'), 8000);
      if (vol) {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(vol, String(P.arvo ?? 37));
        vol.dispatchEvent(new Event('input', { bubbles: true })); vol.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(400);
      }
      R.aanenvoimakkuus = vol && vol.value;
    } else if (P.toimi === 'vihjeet') {
      const box = await until(() => [...document.querySelectorAll('input[type=checkbox]')].find(x => /sointu|vihje/i.test(text(x.closest('label')) || x.getAttribute('aria-label') || '')), 8000);
      R.vihjeEnnen = box ? box.checked : null;
      if (box) { box.click(); await wait(400); }
      R.vihjeJalkeen = box ? box.checked : null;
      R.vihjeNimi = box ? text(box.closest('label')) : null;
    } else if (P.toimi === 'vie') {
      await openSettings();
      flags({ lataus: 'esta' });
      const before = window.__sim2 ? window.__sim2.lataukset.length : 0;
      const b = byName(/^Lataa varmuuskopio$/);
      if (!b) throw new Error('Lataa varmuuskopio puuttuu');
      b.click();
      const row = await until(() => window.__sim2 && window.__sim2.lataukset.length > before && window.__sim2.lataukset[window.__sim2.lataukset.length - 1].teksti && window.__sim2.lataukset[window.__sim2.lataukset.length - 1], 5000);
      R.vienti = row ? { nimi: row.nimi, sha: await sha(row.teksti), pituus: row.teksti.length, yhteenveto: summary('musiikin-kartta:harjoittelu', row.teksti) } : null;
      R.vientiRaw = row ? row.teksti : null;
    } else if (P.toimi === 'palauta') {
      await openSettings();
      flags({ confirm: P.vahvista ?? true });
      const input = document.querySelector('input[type=file][aria-label="Varmuuskopiotiedosto"]') || document.querySelector('input[type=file]');
      if (!input) throw new Error('tiedostovalitsin puuttuu');
      const dt = new DataTransfer();
      dt.items.add(new File([P.raw], 'musiikin-kartta-harjoittelu.json', { type: 'application/json' }));
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(2500);
      R.ilmoitus = text(document.querySelector('[data-testid=progress-note]'));
    } else if (P.toimi === 'nollaa') {
      await openSettings();
      flags({ confirm: P.vahvista ?? true });
      const b = byName(/^Poista harjoitustulokset$/);
      if (!b) throw new Error('Poista harjoitustulokset puuttuu');
      b.click();
      R.ilmoitus = await until(() => text(document.querySelector('[data-testid=progress-note]')), 8000);
      await wait(800);
      R.ilmoitus = text(document.querySelector('[data-testid=progress-note]'));
      R.ilmoitusVirhe = document.querySelector('[data-testid=progress-note]')?.classList.contains('error') ?? null;
    } else if (['lataa-kopiot', 'poista-kopiot', 'korvaa', 'tarkista'].includes(P.toimi)) {
      await openSettings();
      flags({ confirm: P.vahvista ?? true, lataus: 'esta' });
      const re = { 'lataa-kopiot': /^Lataa eriävät kopiot$/, 'poista-kopiot': /^Poista eriävät kopiot$/, korvaa: /^Korvaa (yhteensopivuuskopio|tuntematon tallenne)/, tarkista: /^Tarkista selaintallennus uudelleen$/ }[P.toimi];
      const all = controls().filter(b => re.test(text(b) || ''));
      R.painikkeita = all.length;
      const b = all[P.indeksi || 0];
      if (!b) throw new Error('painiketta ei löytynyt: ' + P.toimi);
      const before = window.__sim2 ? window.__sim2.lataukset.length : 0;
      b.click();
      await wait(1800);
      if (P.toimi === 'lataa-kopiot' && window.__sim2) {
        const row = await until(() => window.__sim2.lataukset.length > before && window.__sim2.lataukset[window.__sim2.lataukset.length - 1].teksti && window.__sim2.lataukset[window.__sim2.lataukset.length - 1], 5000);
        if (row) { const d = JSON.parse(row.teksti); R.kopiot = { nimi: row.nimi, tyyppi: d.type, sha: await sha(row.teksti), kopiot: JSON.stringify(d).length, sisalto: (d.copies || d.kopiot || d.entries || []).length, avaimet: Object.keys(d) }; R.kopiotRaw = row.teksti; }
      }
    }
  } catch (e) { R.virhe = String(e && e.message || e); }
  if (window.__sim2) R.vahvistusikkunat = window.__sim2.confirm.slice(-2);
  Object.assign(R, await snapshot());
  return JSON.stringify(R);
})()
