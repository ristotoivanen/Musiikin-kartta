// Tekstin kontrasti (WCAG 2.x) näkyvistä tekstisolmuista: alle 4,5:1 (normaali) tai 3:1 (iso/lihavoitu ≥ 18,66 px).
// Taustakuvat ja läpinäkyvät kerrokset raportoidaan erikseen (automaattinen tarkistin ei arvioi niitä).
(() => {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = ({ r, g, b }) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (t, b) => ({ r: t.r * t.a + b.r * (1 - t.a), g: t.g * t.a + b.g * (1 - t.a), b: t.b * t.a + b.b * (1 - t.a), a: 1 });
  const bg = el => { const stack = []; let img = false; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage && s.backgroundImage !== 'none') img = true; const c = parse(s.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a >= 1) break; } } let col = { r: 255, g: 255, b: 255, a: 1 }; for (let i = stack.length - 1; i >= 0; i--) col = blend(stack[i], col); return { col, img }; };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const seen = new Set(), low = [], images = [];
  let checked = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || seen.has(el) || !n.textContent.trim() || !el.offsetParent) continue;
    seen.add(el);
    const s = getComputedStyle(el); const fg = parse(s.color); if (!fg) continue;
    const b = bg(el); const f = fg.a < 1 ? blend(fg, b.col) : fg; const r = ratio(f, b.col);
    const large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
    checked++;
    if (b.img) { if (images.length < 5) images.push(el.textContent.trim().slice(0, 30)); continue; }
    if (r < (large ? 3 : 4.5)) low.push({ teksti: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 30), suhde: +r.toFixed(2), koko: s.fontSize, vari: s.color, tausta: `rgb(${Math.round(b.col.r)},${Math.round(b.col.g)},${Math.round(b.col.b)})` });
  }
  return { polku: location.pathname, tarkistettu: checked, alle: low.length, esimerkit: low.slice(0, 8), taustakuvalla: images };
})()
