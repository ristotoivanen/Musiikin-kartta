(async () => {
  const w = window, L5 = w.L5, probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = document.querySelector('.song-play');
  if (!player.playing) { btn.click(); for (let i = 0; i < 300 && !player.playing; i++) await wait(10); }
  const sessions = [], positions = [];
  const cases = [{ base: 10, at: 19.95, seam: 20, hold: { seamOffsetMs: -18, withinMs: 1000 }, delay: 0, label: 's20-V1' },
                 { base: 20, at: 29.95, seam: 30, hold: null, delay: 300, label: 's30-V2' }];
  for (const c of cases) {
    probe.label = 'pohja-' + c.label;
    player.seek(c.base);
    for (let i = 0; i < 500 && player.position() < c.base + 0.3; i++) await wait(10);
    probe.decodeHold = c.hold; probe.decodeDelayMs = c.delay;
    const s = await L5.samplePositions({ until: c.seam + 1, intervalMs: 50, timeoutMs: 8000, seek: c.at, label: c.label });
    probe.decodeHold = null; probe.decodeDelayMs = 0;
    sessions.push({ label: c.label, start: c.at, seams: [c.seam] }); positions.push({ label: c.label, ...s });
  }
  btn.click();
  await wait(300);
  const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
  const urls = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
  const r = await L5.analyzeSeams({ urls, sessions, positions, tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 1024 });
  const ev = player.events.filter(e => ['esivalmistelu', 'soitto', 'alivuoto'].includes(e.kind)).slice(-8);
  return JSON.stringify({ rate: context.sampleRate, failures: r.failures, purkuMs: r.purkuMs, esivalmisteluMs: r.esivalmisteluMs, pidatetyt: r.pidatetytPurut, allas: r.allasTavut, nauhuri: r.nauhuri,
    tapahtumat: ev, sessions: r.sessions.map(x => ({ label: x.label, aloitusviiveMs: x.aloitusviiveMs, saumat: x.saumat.map(q => q.aukkoKehyksina),
      ennakot: x.palat.map(p => p.ennakkoKehyksina), worst: x.renderoity.map(q => q.worst) })) });
})()
