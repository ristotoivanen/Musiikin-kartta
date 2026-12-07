(async () => {
  const start = ['index.html','musapelit.html','kitaratreeni.html','soittopakki.html'];
  const seen = new Set(), out = [], q = start.map(p => [p, 0]);
  while (q.length) {
    const [p, d] = q.shift();
    const u = new URL(p, location.origin + '/').pathname;
    if (seen.has(u)) continue; seen.add(u);
    let r; try { r = await fetch(u, {cache:'no-store'}); } catch (e) { out.push([u, 'ERR']); continue; }
    out.push([u, r.status]);
    if (!r.ok || d >= 2 || !/html|\/$/.test(u) && !/\.html$/.test(u)) continue;
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    for (const a of doc.querySelectorAll('a[href]')) {
      const h = a.getAttribute('href');
      if (/^(https?:|mailto:|#|javascript:)/.test(h) || /\.(pdf|mp3|zip|png|jpg)$/.test(h)) continue;
      const abs = new URL(h, location.origin + u).pathname;
      if (!seen.has(abs)) q.push([abs, d + 1]);
    }
  }
  return out;
})()
