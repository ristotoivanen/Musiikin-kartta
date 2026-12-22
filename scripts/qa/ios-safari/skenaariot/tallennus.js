// SIM-225 (SIM-7): tallennusten versionvaihtokoe. __PARAMS__ = { toimi: 'kuva' | 'luku' | 'riffi' | 'aani' }.
// kuva: kaikki localStorage-avaimet (arvo lyhennettynä, pituus ja tiiviste) sekä IndexedDB-tietokannat ja säilöjen
// tietuemäärät. luku: sivun ensimmäinen "Merkitse luku tehdyksi". riffi: Riffikaiku → Oikea kitara → ensimmäinen
// riffi → kuittaus. aani: kappaleen äänenvoimakkuus 37 %. Toimet tehdään sovelluksen omilla säätimillä (JS-click).
(async () => {
  const P = __PARAMS__;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const button = re => [...document.querySelectorAll('button,[role=button],a')].find(b => re.test((b.getAttribute('aria-label') || b.textContent || '').trim()));
  const result = { toimi: P.toimi, polku: location.pathname + location.search };
  if (P.toimi === 'luku') {
    const b = button(/^Merkitse luku tehdyksi$/);
    result.ennen = b ? b.textContent.trim() : null;
    if (b) { b.click(); await wait(500); }
    result.jalkeen = [...document.querySelectorAll('button')].map(x => x.textContent.trim()).filter(t => /luku|tehty/i.test(t)).slice(0, 2);
  } else if (P.toimi === 'riffi') {
    const steps = [];
    for (const re of [/^Oikea kitara/, /^1\s*Ensimmäinen kaiku|^1/, /Kuittaa|harjoitelluksi/i]) {
      const b = button(re);
      steps.push(b ? b.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) : null);
      if (b) { b.click(); await wait(700); }
    }
    result.askeleet = steps;
    result.tila = [...document.querySelectorAll('button,[role=status]')].map(x => x.textContent.trim().replace(/\s+/g, ' ')).filter(t => /kuitta|harjoiteltu/i.test(t)).slice(0, 3);
  } else if (P.toimi === 'aani') {
    const vol = document.querySelector('[aria-label="Äänenvoimakkuus"]');
    if (vol) {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(vol, '37');
      vol.dispatchEvent(new Event('input', { bubbles: true })); vol.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(300);
    }
    result.aanenvoimakkuus = vol && vol.value;
  }
  const ls = {};
  for (const k of Object.keys(localStorage).sort()) { const v = localStorage.getItem(k) || ''; ls[k] = { pituus: v.length, tiiviste: hash(v), arvo: v.slice(0, 160) }; }
  result.localStorage = ls;
  const dbs = indexedDB.databases ? await indexedDB.databases() : [];
  result.indexedDB = [];
  for (const d of dbs) {
    const db = await new Promise(res => { const r = indexedDB.open(d.name); r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onupgradeneeded = () => {}; });
    if (!db) { result.indexedDB.push({ nimi: d.name, virhe: true }); continue; }
    const stores = {};
    for (const s of db.objectStoreNames) {
      stores[s] = await new Promise(res => { try { const q = db.transaction(s).objectStore(s).count(); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(String(e)); } });
    }
    db.close();
    result.indexedDB.push({ nimi: d.name, versio: d.version, saliot: stores });
  }
  return JSON.stringify(result);
})()
