// Mittauskoukun yhteenveto (bootstrap.js) ja D2-soittimen tila, jos sivulla on kappalesoitin.
(() => {
  const q = s => document.querySelector(s);
  const h = window.__kappaleD1;
  return {
    koukku: window.__sim ? window.__sim.tila() : null,
    soitin: h ? { kohta: +h.player.position().toFixed(3), soi: h.player.playing, odottaa: h.player.waiting, tila: h.player.state, konteksti: h.context.state,
      allasMt: +(h.player.bufferBytes / 1048576).toFixed(1), tapahtumat: h.player.events.slice(-6).map(e => e.kind) } : null,
    painike: q('.song-play') && q('.song-play').textContent.trim(), aika: q('.song-time') && q('.song-time').textContent,
    ilmoitukset: [...document.querySelectorAll('[role=status],[role=alert]')].map(e => e.textContent.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 4),
  };
})()
