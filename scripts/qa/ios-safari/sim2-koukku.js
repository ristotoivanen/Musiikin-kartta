// SIM-225.2: tallennuskokeiden mittauskoukku (asennetaan Page.setBootstrapScript-skriptinä ennen sivun omia skriptejä).
//
// Koukku on passiivinen, kunnes välilehden sessionStorage-liput ottavat sen käyttöön:
//   __sim2_vika      {"get": AVAIN, "set": AVAIN, "kerrat": N}  keinotekoinen LocalStorage-luku- tai kiintiövirhe
//                    (vain localStorage, vain nimetylle avaimelle; "kerrat" rajaa virheiden määrän, puuttuva = rajaton)
//   __sim2_confirm   "true" / "false" -> window.confirm palauttaa arvon ilman natiivia ikkunaa ja viesti kirjataan;
//                    puuttuva lippu = Safarin oma vahvistusikkuna (todellinen käyttöliittymä)
//   __sim2_lataus    "esta" -> <a download>.click() kirjataan eikä Safarin latausikkunaa avata
// Ladattavien tiedostojen sisältö kirjataan aina (URL.createObjectURL), jotta varmuuskopion ja eriävien kopioiden sisältö
// voidaan tarkistaa. Keinotekoiset virheet ovat DOMException-olioita, joiden viestissä on "SIM2", ja ne lasketaan.
(() => {
  if (window.__sim2) return;
  const ss = window.sessionStorage;
  const get = Storage.prototype.getItem;
  const set = Storage.prototype.setItem;
  const W = window.__sim2 = { confirm: [], lataukset: [], vikoja: { get: 0, set: 0 }, asennettu: Date.now() };
  const flag = name => { try { return JSON.parse(get.call(ss, name) || 'null'); } catch { return null; } };
  const fault = kind => {
    const f = flag('__sim2_vika');
    if (!f || !f[kind]) return null;
    if (typeof f.kerrat === 'number') {
      if (f.kerrat <= 0) return null;
      f.kerrat -= 1;
      set.call(ss, '__sim2_vika', JSON.stringify(f));
    }
    return f[kind];
  };
  Storage.prototype.getItem = function (key) {
    if (this === window.localStorage && fault('get') === key) {
      W.vikoja.get += 1;
      throw new DOMException('SIM2 keinotekoinen LocalStorage-lukuvirhe', 'SecurityError');
    }
    return get.call(this, key);
  };
  Storage.prototype.setItem = function (key, value) {
    if (this === window.localStorage && fault('set') === key) {
      W.vikoja.set += 1;
      throw new DOMException('SIM2 keinotekoinen kiintiövirhe', 'QuotaExceededError');
    }
    return set.call(this, key, value);
  };
  const nativeConfirm = window.confirm;
  window.confirm = function (message) {
    const answer = flag('__sim2_confirm');
    W.confirm.push({ viesti: String(message), vastaus: answer, aika: Date.now() });
    return answer === null ? nativeConfirm.call(window, message) : !!answer;
  };
  const objectUrl = URL.createObjectURL;
  URL.createObjectURL = function (blob) {
    const url = objectUrl.call(URL, blob);
    if (blob instanceof Blob) blob.text().then(text => W.lataukset.push({ url, teksti: text, aika: Date.now() }));
    return url;
  };
  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (this.hasAttribute('download')) {
      const row = W.lataukset.find(x => x.url === this.href);
      if (row) row.nimi = this.download;
      if (flag('__sim2_lataus') === 'esta') return undefined;
    }
    return click.call(this);
  };
})();
