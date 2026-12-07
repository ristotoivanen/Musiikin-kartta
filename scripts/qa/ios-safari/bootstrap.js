// SIM-225 (SIM-1): mittauskoukku Web Inspectorin bootstrap-skriptinä (Page.setBootstrapScript). Ajetaan ennen sivun
// omia skriptejä jokaisessa latauksessa. Ei muuta sovelluksen toimintaa: kirjaa AudioContextit ja niiden tilat,
// äänilähteet, purut ja puskurit, mikrofonivirrat ja raidat, audioSession-tyypin, äänipyynnöt, virheet ja sivun
// elinkaaren (pagehide/pageshow persisted = BFCache). window.__sim.tila() palauttaa yhteenvedon.
(() => {
  if (window.__sim) return;
  const log = [];
  const ev = (type, data) => { log.push({ type, t: Math.round(performance.now()), ...data }); if (log.length > 3000) log.shift(); };
  const sim = window.__sim = { log, ev, contexts: [], streams: [], live: new Set(), decodes: 0, decodeMs: 0, buffers: 0, bufferBytes: 0 };
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    const Wrapped = function (...a) {
      const c = new AC(...a);
      sim.contexts.push(c);
      ev('ctx-new', { state: c.state, sr: c.sampleRate, n: sim.contexts.length });
      c.addEventListener('statechange', () => ev('ctx-state', { state: c.state, ct: +c.currentTime.toFixed(3), idx: sim.contexts.indexOf(c) }));
      return c;
    };
    Wrapped.prototype = AC.prototype;
    Object.setPrototypeOf(Wrapped, AC);
    window.AudioContext = Wrapped;
    if (window.webkitAudioContext) window.webkitAudioContext = Wrapped;
    const close = AC.prototype.close;
    AC.prototype.close = function () { ev('ctx-close', { idx: sim.contexts.indexOf(this) }); return close.call(this); };
    const resume = AC.prototype.resume;
    AC.prototype.resume = function () {
      const s = performance.now(); ev('resume', { state: this.state });
      return resume.call(this).then(v => { ev('resumed', { state: this.state, ms: Math.round(performance.now() - s) }); return v; }, e => { ev('resume-fail', { msg: String(e) }); throw e; });
    };
    const decode = BaseAudioContext.prototype.decodeAudioData;
    BaseAudioContext.prototype.decodeAudioData = function (...a) {
      const s = performance.now();
      const p = decode.apply(this, a);
      if (p && p.then) p.then(b => { sim.decodes++; sim.decodeMs += performance.now() - s; return b; }, () => {});
      return p;
    };
    const createBuffer = BaseAudioContext.prototype.createBuffer;
    BaseAudioContext.prototype.createBuffer = function (ch, len, sr) { sim.buffers++; sim.bufferBytes += ch * len * 4; return createBuffer.apply(this, arguments); };
    const start = AudioBufferSourceNode.prototype.start, stop = AudioBufferSourceNode.prototype.stop;
    AudioBufferSourceNode.prototype.start = function (when, off) {
      sim.live.add(this); this.addEventListener('ended', () => sim.live.delete(this));
      this.__start = +when || 0; this.__end = (+when || 0) + (this.buffer ? this.buffer.duration - (+off || 0) : 0);
      return start.apply(this, arguments);
    };
    AudioBufferSourceNode.prototype.stop = function (t) {
      if (t === undefined || +t <= this.context.currentTime + 0.01) sim.live.delete(this); else this.__stopAt = +t;
      return stop.apply(this, arguments);
    };
  }
  const md = navigator.mediaDevices;
  if (md && md.getUserMedia) {
    const gum = md.getUserMedia.bind(md);
    md.getUserMedia = c => {
      const s = performance.now(); ev('gum', { audio: !!(c && c.audio), session: navigator.audioSession && navigator.audioSession.type });
      return gum(c).then(stream => {
        sim.streams.push(stream);
        ev('gum-ok', { ms: Math.round(performance.now() - s), tracks: stream.getTracks().length });
        for (const tr of stream.getTracks()) {
          const st = tr.stop.bind(tr);
          tr.stop = () => { ev('track-stop', { kind: tr.kind }); st(); };
          tr.addEventListener('ended', () => ev('track-ended', { kind: tr.kind }));
          tr.addEventListener('mute', () => ev('track-mute', { kind: tr.kind }));
          tr.addEventListener('unmute', () => ev('track-unmute', { kind: tr.kind }));
        }
        return stream;
      }, e => { ev('gum-fail', { name: e && e.name, msg: String(e && e.message).slice(0, 160) }); throw e; });
    };
  }
  if (navigator.audioSession) {
    try {
      const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(navigator.audioSession), 'type');
      if (desc && desc.set) Object.defineProperty(navigator.audioSession, 'type', { get() { return desc.get.call(this); }, set(v) { ev('session-type', { type: v }); desc.set.call(this, v); }, configurable: true });
      navigator.audioSession.addEventListener && navigator.audioSession.addEventListener('statechange', () => ev('session-state', { state: navigator.audioSession.state }));
    } catch (e) { ev('session-hook-fail', { msg: String(e) }); }
  }
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    ev('media-play', { src: String(this.currentSrc || this.src).split('/').pop().slice(0, 60) });
    const p = play.call(this);
    if (p && p.catch) p.catch(e => ev('media-play-fail', { msg: String(e && e.name) }));
    return p;
  };
  addEventListener('error', e => ev('js-error', { msg: String(e.message).slice(0, 200), src: String(e.filename).split('/').pop(), line: e.lineno }));
  addEventListener('unhandledrejection', e => ev('rejection', { msg: String(e.reason && (e.reason.message || e.reason)).slice(0, 200) }));
  for (const t of ['pagehide', 'pageshow', 'freeze', 'resume', 'visibilitychange'])
    addEventListener(t, e => ev('page-' + t, { vis: document.visibilityState, persisted: e.persisted }), true);
  sim.tila = () => {
    const now = sim.contexts.length ? sim.contexts[sim.contexts.length - 1].currentTime : 0;
    const live = [...sim.live];
    const tracks = sim.streams.flatMap(s => s.getTracks());
    return {
      polku: location.pathname + location.search + location.hash, nakyvyys: document.visibilityState,
      kontekstit: sim.contexts.map(c => ({ tila: c.state, kello: +c.currentTime.toFixed(2), sr: c.sampleRate })),
      avoimetKontekstit: sim.contexts.filter(c => c.state !== 'closed').length,
      lahteet: { elossa: live.length, soi: live.filter(n => Math.min(n.__end, n.__stopAt || Infinity) > now && n.__start <= now).length },
      purut: sim.decodes, purkuMsKeskim: sim.decodes ? Math.round(sim.decodeMs / sim.decodes) : null, puskurit: sim.buffers, puskuriMt: +(sim.bufferBytes / 1048576).toFixed(1),
      mikrofoni: { virrat: sim.streams.length, raidatElossa: tracks.filter(t => t.readyState === 'live').length, raidat: tracks.length },
      aanisessio: navigator.audioSession ? { tyyppi: navigator.audioSession.type, tila: navigator.audioSession.state } : null,
      virheet: log.filter(e => e.type === 'js-error' || e.type === 'rejection').length, tapahtumat: log.length,
    };
  };
})();
