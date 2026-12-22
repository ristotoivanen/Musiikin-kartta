(async () => {
  const LEAD = __LEAD__, MODE = '__MODE__';
  const w = window, L5 = w.L5, probe = w.__saumat;
  const { context, player } = w.__kappaleD1;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const btn = document.querySelector('.song-play');
  for (let i = 0; i < 2000 && player.position() < 0.2; i++) await wait(10);
  btn.click(); await wait(300);
  await L5.attachSeamRecorder(30);
  // Kellon laji testin omalla mittauksella (60 ms synkroninen luku kellon käydessä).
  const base = context.currentTime; for (let i = 0; i < 200 && context.currentTime === base; i++) await wait(1);
  const c1 = context.currentTime, s0 = performance.now(); let mitattu = 'tilannekuva';
  while (performance.now() - s0 < 60) if (context.currentTime !== c1) { mitattu = 'suora'; break; }
  const label = MODE === 'verkko' ? 'r1' : 'r1p', start = MODE === 'verkko' ? 8 : 8.5;
  probe.label = label;
  if (MODE === 'purku') probe.decodeHold = { seamOffsetMs: -LEAD, withinMs: 3000 };
  player.seek(start);
  btn.click();
  for (let i = 0; i < 300 && !player.playing; i++) await wait(10);
  let waiting = null;
  if (MODE === 'verkko') {
    for (let i = 0; i < 1000 && player.position() < 9.6; i++) await wait(10);
    waiting = player.waiting;
    probe.decodeHold = { seamOffsetMs: -LEAD, withinMs: 1000 };
    probe.gate.release();
  }
  const s = await L5.samplePositions({ until: 10.8, intervalMs: 50, timeoutMs: 8000 });
  const ilmoitus = !!document.querySelector('.song-load-wait'), virhe = document.querySelectorAll('[role=alert]').length;
  btn.click(); await wait(400);
  const held = probe.heldDecodes;
  const DIR = '/assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-';
  const urls = { backing: DIR + 'saestys.mp3', guitar: DIR + 'kitara.mp3', vocals: DIR + 'laulu.mp3' };
  const r = await L5.analyzeSeams({ urls, sessions: [{ label, start, seams: [10], allowWaitGap: true }], positions: [{ label, ...s }], tolerance: 1e-4, renderTolerance: 1e-6, safeLead: 128 });
  const ses = r.sessions[0];
  const pieces = ses.palat.filter(p => !p.peruttu);
  const next = pieces[1];
  const worst = Math.max(0, ...ses.renderoity.filter(x => x.label !== 'alku').map(x => x.worst));
  const alivuodot = player.events.filter(e => e.kind === 'alivuoto').map(({ ms, ...e }) => e);
  const gap = ses.saumat[0] ? ses.saumat[0].aukkoKehyksina : null;
  const luokka = r.failures.length ? (alivuodot.length ? 'muu' : 'HILJAINEN VIRHE tai muu virhe') : alivuodot.length ? 'ilmoitettu alivuoto' : 'saumaton';
  const invariantit = alivuodot.every(e => e.ennakko < e.raja && (e.kello !== 'suora' || e.raja === (e.kilpailu ? 128 : 256)));
  return JSON.stringify({ rate: context.sampleRate, tila: MODE, kohdeMs: LEAD, mitattuKello: mitattu, soittimenKello: player.clockKind,
    kelloTapahtuma: player.events.filter(e => e.kind === 'kello').map(({ ms, ...e }) => e), odotti: waiting, ilmoitusPoistui: !ilmoitus, virheita: virhe,
    pidatetyt: held, ennakko: next ? Math.round(next.ennakkoKehyksina) : null, alivuodot, aukko: gap, renderPahin: worst, luokka, invariantit,
    aloitusviiveMs: ses.aloitusviiveMs, failures: r.failures });
})()
