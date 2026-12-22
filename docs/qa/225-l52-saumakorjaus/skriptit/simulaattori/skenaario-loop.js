(async () => {
  const w = window, L5 = w.L5, probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = document.querySelector('.song-play');
  const loop = [...document.querySelectorAll('label')].find(l => /Soita looppina/.test(l.textContent)).querySelector('input');
  if (!loop.checked) loop.click();
  await wait(100);
  if (!player.playing) { btn.click(); for (let i = 0; i < 300 && !player.playing; i++) await wait(10); }
  probe.label = 'tayttö';
  for (const at of [50, 80, 110, 140]) { player.seek(at); for (let i = 0; i < 500 && player.position() < at + 0.2; i++) await wait(10); }
  probe.decodeDelayMs = 200;
  const d = player.duration;
  const s = await L5.samplePositions({ until: 0.6, afterWrap: true, intervalMs: 50, timeoutMs: 8000, seek: d - 0.05, label: 'g4' });
  probe.decodeDelayMs = 0;
  btn.click();
  loop.click();
  await wait(300);
  const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
  const urls = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
  const r = await L5.analyzeSeams({ urls, sessions: [{ label: 'g4', start: d - 0.05, seams: [0] }], positions: [{ label: 'g4', ...s }], tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 1024 });
  return JSON.stringify({ rate: context.sampleRate, reached: s.reached, failures: r.failures, events: r.events.slice(-30), esivalmisteluMs: r.esivalmisteluMs, allas: r.allasTavut,
    sessions: r.sessions.map(x => ({ label: x.label, aloitusviiveMs: x.aloitusviiveMs, saumat: x.saumat.map(q => q.aukkoKehyksina),
      ennakot: x.palat.map(p => p.ennakkoKehyksina), worst: x.renderoity.map(q => q.worst) })) });
})()
