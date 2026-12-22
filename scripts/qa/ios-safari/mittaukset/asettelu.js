// Vaakavieritys ja ylittävät elementit (näkymän leveys vs. dokumentti); avaa details-elementit ensin.
(() => {
  document.querySelectorAll('details').forEach(d => { d.open = true; });
  const w = document.documentElement.clientWidth;
  const over = [...document.querySelectorAll('body *')].filter(e => {
    const r = e.getBoundingClientRect();
    if (!r.width || getComputedStyle(e).position === 'fixed') return false;
    for (let p = e.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return false; }
    return r.right > w + 1 || r.left < -1;
  }).slice(0, 8).map(e => `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]} ${Math.round(e.getBoundingClientRect().left)}…${Math.round(e.getBoundingClientRect().right)}`);
  return { polku: location.pathname, leveys: innerWidth, korkeus: innerHeight, dokumentti: document.documentElement.scrollWidth,
    vaakavieritys: document.documentElement.scrollWidth > w + 1, ylittavat: over, suunta: screen.orientation && screen.orientation.type, zoom: visualViewport.scale };
})()
