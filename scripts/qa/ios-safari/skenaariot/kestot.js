// SIM-225 (SIM-6): pitkäkestoinen käyttö D2-kappalesoittimella mittausvaljaan kanssa. Edellytys: Soita napautettu
// oikealla kosketuksella. __PARAMS__ = { minuutit, versionvaihdot }. Jokainen kierros: satunnainen kelaus (myös
// palarajojen lähelle), 2–4 s soittoa, joka kolmas kierros tauko ja jatko, joka viides looppi kappaleen lopussa ja
// valinnaisesti versionvaihto. Kirjataan kelausviive (kelauksesta ensimmäisen palan ajastettuun alkuun), alivuodot,
// virheet, AudioContextit, elossa olevat lähteet, allas ja purut. Muisti mitataan isäntäkoneelta (sim.py muisti).
(async () => {
  const P = __PARAMS__;
  const w = window, probe = w.__saumat;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = () => document.querySelector('.song-play');
  const hook = () => w.__kappaleD1;
  const until = async (fn, ms = 8000) => { const s = performance.now(); while (!fn() && performance.now() - s < ms) await wait(10); return fn(); };
  if (!(await until(() => hook() && hook().player.position() >= 0.2, 20000))) return JSON.stringify({ virhe: 'soitto ei alkanut napautuksesta' });
  const end = performance.now() + P.minuutit * 60000;
  const rounds = [];
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let k = 0; performance.now() < end; k++) {
    const { player, context } = hook();
    const d = player.duration;
    const targets = [9.95, 19.9, 29.97, d - 0.4, 5 + rnd() * (d - 10)];
    const at = k % 5 === 4 ? d - 0.4 : targets[Math.floor(rnd() * targets.length)];
    const loop = [...document.querySelectorAll('label')].find(l => l.textContent.includes('Soita looppina'))?.querySelector('input');
    if (loop && (k % 5 === 4) !== loop.checked) loop.click();
    const before = probe.sources.length, s0 = performance.now();
    if (!player.playing) btn().click();
    player.seek(at);
    await until(() => probe.sources.length > before, 5000);
    const first = probe.sources.slice(before).find(r => r.perf >= s0);
    const latency = first ? Math.round(first.perf + (first.when - first.call) * 1000 - s0) : null;
    await wait(2000 + rnd() * 2000);
    if (k % 3 === 2) { btn().click(); await wait(500); btn().click(); }
    const live = w.__sim ? w.__sim.tila() : null;
    rounds.push({ k, kohde: +at.toFixed(2), kelausviiveMs: latency, kohta: +player.position().toFixed(2), soi: player.playing, odottaa: player.waiting,
      alivuodot: player.events.filter(e => e.kind === 'alivuoto').length, virheet: player.events.filter(e => e.kind === 'virhe').length,
      allasMt: +(player.bufferBytes / 1048576).toFixed(1), kontekstit: live && live.avoimetKontekstit, lahteetElossa: live && live.lahteet.elossa,
      purut: live && live.purut, konteksti: context.state, aika: Math.round(performance.now() / 1000) });
    if (P.versionvaihdot && k % 7 === 6) {
      const sel = document.querySelector('#song-version-select');
      const next = sel.value === 'normal' ? 'acoustic' : 'normal';
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set;
      setter.call(sel, next); sel.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(800);
      btn().click();
      const ok = await until(() => hook() && hook().player.playing, 8000);
      rounds.push({ k, versionvaihto: next, soiOhjelmallisestiPainettuna: ok, kontekstit: w.__sim && w.__sim.tila().avoimetKontekstit });
      if (!ok) break;
    }
  }
  if (hook().player.playing) btn().click();
  const lat = rounds.map(r => r.kelausviiveMs).filter(x => x !== null && x !== undefined).sort((a, b) => a - b);
  return JSON.stringify({ kierrokset: rounds.length, kelausviiveMs: lat.length ? { mediaani: lat[Math.floor(lat.length / 2)], p90: lat[Math.floor(lat.length * 0.9)], max: lat[lat.length - 1] } : null,
    alivuodot: hook().player.events.filter(e => e.kind === 'alivuoto').map(({ ms, ...e }) => e), tila: w.__sim && w.__sim.tila(), kierrosrivit: rounds });
})()
