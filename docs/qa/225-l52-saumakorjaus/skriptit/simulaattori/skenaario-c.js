(async () => {
  const w = window, L5 = w.L5, probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = document.querySelector('.song-play');
  for (let i = 0; i < 2000 && player.position() < 0.2; i++) await wait(10);
  btn.click(); await wait(300);
  await L5.attachSeamRecorder(30);
  btn.click();
  for (let i = 0; i < 300 && !player.playing; i++) await wait(10);
  const sessions = [], positions = [];
  for (const at of [9.95, 10, 10.05]) {
    const label = 'c-' + at.toFixed(2);
    const s = await L5.samplePositions({ until: at + 1, intervalMs: 50, timeoutMs: 8000, seek: at, label });
    sessions.push({ label, start: at, seams: at < 10 ? [10] : [] }); positions.push({ label, ...s });
  }
  probe.decodeHold = { seamOffsetMs: -18, withinMs: 1000 };
  let s = await L5.samplePositions({ until: 11, intervalMs: 50, timeoutMs: 8000, seek: 9.95, label: 'g1' });
  sessions.push({ label: 'g1', start: 9.95, seams: [10] }); positions.push({ label: 'g1', ...s });
  probe.decodeHold = null; probe.decodeDelayMs = 300;
  s = await L5.samplePositions({ until: 11, intervalMs: 50, timeoutMs: 8000, seek: 9.95, label: 'g2' });
  sessions.push({ label: 'g2', start: 9.95, seams: [10] }); positions.push({ label: 'g2', ...s });
  probe.decodeDelayMs = 0;
  btn.click();
  await wait(300);
  const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
  const urls = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
  const r = await L5.analyzeSeams({ urls, sessions, positions, tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 1024 });
  return JSON.stringify({ ua: navigator.userAgent, rate: context.sampleRate, failures: r.failures, events: r.events, purkuMs: r.purkuMs,
    esivalmisteluMs: r.esivalmisteluMs, allas: r.allasTavut, resamplaus: r.resamplaus, nauhuri: r.nauhuri,
    sessions: r.sessions.map(x => ({ label: x.label, aloitusviiveMs: x.aloitusviiveMs, saumat: x.saumat.map(q => q.aukkoKehyksina),
      ennakot: x.palat.map(p => p.ennakkoKehyksina), worst: x.renderoity.map(q => q.worst) })) });
})()
