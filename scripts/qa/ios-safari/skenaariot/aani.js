// SIM-225 (SIM-3): D2-kappalesoittimen äänikokeet oikeassa iOS Safarissa mittausvaljaalla (rakenna-valjas.sh).
// Edellytys: sivu ladattu valjaan kanssa ja Soita napautettu OIKEALLA kosketuksella (AudioContext avautuu vain
// eleestä). Parametrit korvataan ennen ajoa: __PARAMS__ = { tila, versio }. Palauttaa JSON-merkkijonon: valjaan
// hylkäysperusteet, nauhurin (A) ja riippumattoman kaappauksen (B1/B2) tulokset ikkunoittain sekä soittimen tapahtumat.
(async () => {
  const P = __PARAMS__;
  const w = window, L5 = w.L5, probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = () => document.querySelector('.song-play');
  const checkbox = text => [...document.querySelectorAll('.song-player-controls label, .song-toggles label, label')].find(l => l.textContent.includes(text))?.querySelector('input');
  const until = async (fn, ms = 10000) => { const s = performance.now(); while (!fn() && performance.now() - s < ms) await wait(10); return fn(); };
  if (!(await until(() => player.position() >= 0.2, 20000))) return JSON.stringify({ virhe: 'soitto ei alkanut napautuksesta', tila: player.state });
  if (player.playing) btn().click();
  await until(() => !player.playing, 3000);
  await wait(200);
  await L5.attachSeamRecorder(30);
  // Riippumattoman kaappauksen pilotti alkaa 250 ms kytkennän jälkeen: odotetaan, jotta alkuikkunakin katetaan.
  await wait(350);
  const dir = `/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-${P.versio}/yksi-sointu-kaksi-askelta-${P.versio}-`;
  const urls = { backing: dir + 'saestys.mp3', guitar: dir + 'kitara.mp3', vocals: dir + 'laulu.mp3' };
  const grid = context.sampleRate === 48000 ? 1 : 160;
  const sessions = [], positions = [];
  // Ajokohtaiset istuntonimet: saman sivun aiempien ajojen lähteet eivät sekoitu analyysiin.
  const run = (w.__simAjo = (w.__simAjo || 0) + 1), L = name => `${name}-${run}`;
  const t0 = performance.now();
  const extra = {};
  if (P.tila === 'saumat') {
    const s = await L5.samplePositions({ until: 20.6, intervalMs: 50, timeoutMs: 15000, seek: 9, label: L('s'), click: '.song-play' });
    btn().click();
    sessions.push({ label: L('s'), start: 9, seams: [10, 20] }); positions.push({ label: L('s'), ...s });
  } else if (P.tila === 'kelaukset') {
    probe.label = L('kx');
    player.seek(30); btn().click();
    await until(() => player.playing, 3000);
    for (const at of [55, 12, 140, 9.2, 70, 9.4]) { player.seek(at); await wait(60); }
    // Kelauksen jälkeen pala voi alkaa kelauskohdasta: soitetaan 10,5 s, jotta ainakin yksi sauma ylitetään.
    const s = await L5.samplePositions({ until: 20.2, intervalMs: 50, timeoutMs: 16000, seek: 9.5, label: L('k') });
    btn().click();
    sessions.push({ label: L('k'), start: 9.5, seams: [] }); positions.push({ label: L('k'), ...s });
  } else if (P.tila === 'tauko') {
    const s1 = await L5.samplePositions({ until: 9.86, intervalMs: 20, timeoutMs: 10000, seek: 9, label: L('t1'), click: '.song-play' });
    btn().click();
    await until(() => !player.playing, 2000);
    const paused = player.position();
    await wait(2000);
    extra.taukoKohta = paused;
    const s2 = await L5.samplePositions({ until: paused + 10.5, intervalMs: 50, timeoutMs: 16000, label: L('t2'), click: '.song-play' });
    btn().click();
    sessions.push({ label: L('t1'), start: 9, seams: [] }, { label: L('t2'), start: paused, startTolerance: grid, seams: [] });
    positions.push({ label: L('t1'), ...s1 }, { label: L('t2'), ...s2 });
  } else if (P.tila === 'looppi') {
    const loop = checkbox('Soita looppina');
    if (!loop.checked) loop.click();
    await wait(100);
    const d = player.duration;
    const s = await L5.samplePositions({ until: 0.8, afterWrap: true, intervalMs: 50, timeoutMs: 10000, seek: d - 0.3, label: L('l'), click: '.song-play' });
    btn().click();
    loop.click();
    sessions.push({ label: L('l'), start: d - 0.3, seams: [0] }); positions.push({ label: L('l'), ...s });
  } else if (P.tila === 'loppu') {
    const d = player.duration;
    const s = await L5.samplePositions({ until: d, intervalMs: 50, timeoutMs: 10000, seek: d - 0.5, label: L('e'), click: '.song-play' });
    await until(() => !player.playing, 3000);
    await wait(300);
    extra.loppuKohta = player.position(); extra.painike = btn().textContent;
    sessions.push({ label: L('e'), start: d - 0.5, seams: [], end: true }); positions.push({ label: L('e'), ...s });
  } else if (P.tila === 'raidat') {
    const levels = [];
    const sample = L5.samplePositions({ until: 11.2, intervalMs: 50, timeoutMs: 12000, seek: 9, label: L('r'), click: '.song-play' });
    for (const [at, text] of [[9.5, 'kitara'], [9.8, 'laulu'], [10.1, 'kitara'], [10.4, 'laulu']]) {
      await until(() => player.position() >= at, 5000);
      const box = [...document.querySelectorAll('label')].find(l => l.textContent.toLowerCase().includes(text) && l.querySelector('input[type=checkbox]'))?.querySelector('input');
      if (box) box.click();
      await wait(30);
      levels.push({ at: +player.position().toFixed(2), raita: text, tasot: ['backing', 'guitar', 'vocals'].map(t => +player.level(t).toFixed(3)) });
    }
    const s = await sample;
    btn().click();
    extra.tasot = levels;
    sessions.push({ label: L('r'), start: 9, seams: [10] }); positions.push({ label: L('r'), ...s });
  } else if (P.tila === 'miksaus') {
    const vol = document.querySelector('[aria-label="Äänenvoimakkuus"]');
    const before = probe.sources.length;
    const s = L5.samplePositions({ until: 10.8, intervalMs: 50, timeoutMs: 10000, seek: 9.2, label: L('m'), click: '.song-play' });
    const levels = [];
    for (const v of [30, 100, 0, 70]) {
      await wait(250);
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      setter.call(vol, String(v)); vol.dispatchEvent(new Event('input', { bubbles: true })); vol.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(50);
      levels.push({ arvo: v, tasot: ['backing', 'guitar', 'vocals'].map(t => +player.level(t).toFixed(3)) });
    }
    const r = await s;
    btn().click();
    extra.tasot = levels; extra.lahteitaAjastettu = probe.sources.length - before;
    sessions.push({ label: L('m'), start: 9.2, seams: [10] }); positions.push({ label: L('m'), ...r });
  } else if (P.tila === 'verkko') {
    // Verkkovaljas (gateSeconds): palan 10–20 s tavut pidätetään, kunnes portti avataan.
    probe.label = L('v');
    player.seek(8); btn().click();
    await until(() => player.position() >= 9.6 || player.waiting, 8000);
    await until(() => player.waiting, 3000);
    extra.odotti = player.waiting;
    extra.ilmoitus = !!document.querySelector('[role=status]') && [...document.querySelectorAll('[role=status]')].map(e => e.textContent.trim()).filter(Boolean);
    await wait(1500);
    probe.decodeHold = { seamOffsetMs: -(P.lead ?? 40), withinMs: 1000 };
    const s = await L5.samplePositions({ until: 10.8, intervalMs: 50, timeoutMs: 10000, releaseGate: true });
    btn().click();
    sessions.push({ label: L('v'), start: 8, seams: [10], allowWaitGap: true }); positions.push({ label: L('v'), ...s });
  }
  await wait(400);
  const r = await L5.analyzeSeams({ urls, sessions, positions, tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 128 });
  // Saumat palojen todellisista rajoista (kelauksen jälkeen pala voi alkaa kelauskohdasta, jolloin raja ei ole 10 s:ssa).
  const saumojaTarkistettu = r.sessions.map(s => s.renderoity.filter(x => x.label === 'sauma' || x.label === 'aukon jälkeen').length);
  const windows = r.sessions.flatMap(s => s.renderoity.map(x => ({ istunto: s.label, ikkuna: x.label, A: +x.worst.toExponential(2), vertailtu: x.compared,
    B1: x.riippumaton ? { pahin: x.riippumaton.worst, puuttuvat: x.riippumaton.puuttuvat } : null,
    B2: x.riippumaton ? { pahin: x.riippumaton.B2.worst, puuttuvat: x.riippumaton.B2.puuttuvat } : null,
    nauhurinSiirrot: x.riippumaton ? x.riippumaton.numerointi.siirrot : null })));
  return JSON.stringify({
    tila: P.tila, versio: P.versio, ajo: run, saumojaTarkistettu, rate: context.sampleRate, kestoMs: Math.round(performance.now() - t0), hylkaysperusteet: r.failures,
    ikkunat: windows, riippumaton: r.riippumaton, alivuodot: player.events.filter(e => e.kind === 'alivuoto').map(({ ms, ...e }) => e),
    tapahtumat: [...new Set(r.events)], aloitusviiveMs: r.sessions.map(s => s.aloitusviiveMs), kohta: r.sessions.map(s => s.kohta), palat: r.sessions.map(s => s.palat.map(p => ({ T: p.T / 48000, L: p.L / 48000, F: p.F, peruttu: p.peruttu, ennakko: p.ennakkoKehyksina && Math.round(p.ennakkoKehyksina) }))),
    kellonLaji: player.clockKind, purske: player.clockBurst, allasMt: +(player.bufferBytes / 1048576).toFixed(1), ...extra,
  });
})()
