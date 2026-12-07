(() => {
  const els = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,summary,[role=button],[role=tab],[role=radio],[role=checkbox]')]
    .filter(e => e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden');
  const inline = e => e.tagName === 'A' && getComputedStyle(e).display === 'inline' && /\S/.test((e.parentElement && e.parentElement.textContent || '').replace(e.textContent, ''));
  const small24 = [], small44 = [];
  for (const e of els) {
    const r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const lab = (e.getAttribute('aria-label') || e.textContent || e.value || e.type || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    const it = `${e.tagName.toLowerCase()}${e.type ? ':' + e.type : ''} ${Math.round(r.width)}x${Math.round(r.height)} "${lab}"`;
    if (inline(e)) continue;
    if (r.width < 24 || r.height < 24) small24.push(it);
    else if (r.width < 44 || r.height < 44) small44.push(it);
  }
  const unnamed = els.filter(e => !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || (e.labels && e.labels.length) || e.textContent.trim() || e.title || e.alt || e.value)).map(e => e.tagName + ':' + (e.type || '') + ':' + (e.id || e.className).toString().slice(0, 30)).slice(0, 5);
  return { p: location.pathname, n: els.length, lt24: small24.length, lt24ex: small24.slice(0, 6), lt44: small44.length, lt44ex: small44.slice(0, 4), unnamed };
})()
