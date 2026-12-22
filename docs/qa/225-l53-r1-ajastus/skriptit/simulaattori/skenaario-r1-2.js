(async () => {
  const LEAD = __LEAD__, MODE = '__MODE__';
  const w = window, L5 = w.L5, probe = w.__saumat;
  const hook = () => w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = () => document.querySelector('.song-play');
  const pos = () => hook().player.position();
  const reach = async at => { for (let i = 0; i < 1500 && pos() < at; i++) await wait(10); };
  const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
  const urls = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
  const measure = async () => {
    const { context } = hook();
    const base = context.currentTime; for (let i = 0; i < 200 && context.currentTime === base; i++) await wait(1);
    const c1 = context.currentTime, s0 = performance.now();
    while (performance.now() - s0 < 60) if (context.currentTime !== c1) return 'suora';
    return 'tilannekuva';
  };
  const result = async (spec, samples, extra = {}) => {
    const { player, context } = hook();
    const r = await L5.analyzeSeams({ urls, sessions: [spec], positions: [{ label: spec.label, ...samples }], tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 128 });
    const ses = r.sessions[0];
    const alivuodot = player.events.filter(e => e.kind === 'alivuoto').map(({ ms, ...e }) => e);
    const limit = Math.max(256, (player.clockBurst ?? 128) + 256);
    const invariantit = alivuodot.every(e => e.ennakko < e.raja && (e.kello !== 'suora' || e.raja === limit) && (!e.kilpailu || e.ohitettu === 0));
    const luokka = r.failures.length ? (alivuodot.length ? 'muu' : 'HILJAINEN VIRHE tai muu virhe') : alivuodot.length ? 'ilmoitettu alivuoto' : 'saumaton';
    return JSON.stringify({ rate: context.sampleRate, tila: MODE, kohdeMs: LEAD, mitattuKello: await measure(), soittimenKello: player.clockKind, purske: player.clockBurst,
      pidatetyt: probe.heldDecodes, myohassa: probe.lateHeldDecodes, alivuodot, aukot: ses.saumat.map(x => x.aukkoKehyksina),
      renderPahin: Math.max(0, ...ses.renderoity.filter(x => x.label !== 'alku').map(x => x.worst)), luokka, invariantit,
      ilmoitusPoistui: !document.querySelector('.song-load-wait'), virheita: document.querySelectorAll('[role=alert]').length,
      tapahtumat: player.events.slice(-30).map(e => e.kind), failures: r.failures, ...extra });
  };
  if (MODE === 'vaihto2') {
    // Sovellusvaihdon jälkeen: uusi konteksti ja soitin soittaa (napautus tehty). Nauhuri uuteen kontekstiin.
    for (let i = 0; i < 500 && !(hook() && hook().player.playing); i++) await wait(10);
    const saved = pos();
    await wait(300);
    await L5.attachSeamRecorder(30);
    await wait(250);
    const recordedFrom = (await probe.recorder.dump([])).end;
    await reach(9.6);
    const waiting = hook().player.waiting;
    probe.decodeHold = { seamOffsetMs: -LEAD, withinMs: 1000 };
    probe.gate.release();
    const s = await L5.samplePositions({ until: 10.8, intervalMs: 50, timeoutMs: 8000 });
    btn().click(); await wait(400);
    const grid = hook().context.sampleRate === 48000 ? 1 : 160;
    return result({ label: 'r1s', start: w.__tallennettu, startTolerance: grid, seams: [10], allowWaitGap: true, renderFromFrame: recordedFrom }, s, { odotti: waiting, uusiKonteksti: hook().context !== w.__vanhaKonteksti, jatkoKohdasta: w.__tallennettu, alkuKohta: saved });
  }
  const { player } = hook();
  for (let i = 0; i < 2000 && pos() < 0.2; i++) await wait(10);
  btn().click(); await wait(300);
  await L5.attachSeamRecorder(30);
  if (MODE === 'vaihto1') {
    probe.label = 'r1s-alku'; player.seek(1); btn().click();
    await reach(1.3);
    w.__vanhaKonteksti = hook().context;
    // Uuden kontekstin istunnon palat merkitään valmiiksi (napautus tapahtuu tämän kutsun ulkopuolella).
    probe.label = 'r1s';
    return JSON.stringify({ valmis: true, kohta: pos() });
  }
  if (MODE === 'kilpailu') {
    probe.label = 'r1r'; player.seek(8); btn().click();
    await reach(9.6);
    const burst = player.clockBurst, waiting = player.waiting;
    probe.decodeHold = { seamOffsetMs: -40, withinMs: 1000 };
    probe.stallAfterFirstStart = { lead: Math.max(256, (burst ?? 128) + 256), maxMs: 200 };
    probe.gate.release();
    const s = await L5.samplePositions({ until: 10.8, intervalMs: 50, timeoutMs: 8000 });
    btn().click(); await wait(400);
    return result({ label: 'r1r', start: 8, seams: [10], allowWaitGap: true }, s, { odotti: waiting, pysaytykset: probe.stalls });
  }
  // loppu tai loop: allas täyteen kaukaisilla kohdilla, purku pidätetään saumaan nähden.
  const loop = MODE === 'loop';
  if (loop) document.querySelectorAll('input[type=checkbox]').forEach(el => { if (el.parentElement.textContent.includes('Soita looppina') && !el.checked) el.click(); });
  btn().click();
  for (const at of [50, 80, 110, 140]) { player.seek(at); await reach(at + 0.2); }
  if (!loop) { player.seek(201); await reach(201.2); }
  const d = player.duration, from = loop ? d - 1.5 : 209.5;
  probe.decodeHold = { seamOffsetMs: -LEAD, withinMs: 3000 };
  const s = await L5.samplePositions(loop ? { until: 0.6, afterWrap: true, intervalMs: 50, timeoutMs: 8000, seek: from, label: MODE }
    : { until: d, intervalMs: 50, timeoutMs: 8000, seek: from, label: MODE });
  if (loop) { btn().click(); }
  await wait(400);
  return result({ label: MODE, start: from, seams: loop ? [0] : [211], allowWaitGap: true, end: !loop }, s, { soiLoppuun: s.reached, loppu: player.events.some(e => e.kind === 'loppu') });
})()
