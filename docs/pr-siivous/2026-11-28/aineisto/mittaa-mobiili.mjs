// Mittaa PR #37:n kohdat K2–K5 ja K7 nykyisestä betasta. Palvelin: http://127.0.0.1:8901 (betan juuri).
import { chromium, devices } from '@playwright/test';
const U = process.env.OSOITE ?? 'http://127.0.0.1:8901';
const b = await chromium.launch({ args: ['--mute-audio', '--disable-audio-output'] });
const lum = c => { const a = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
const kontrasti = (x, y) => { const p = s => s.match(/[\d.]+/g).slice(0, 3).map(Number); const A = lum(p(x)), B = lum(p(y)); return ((Math.max(A, B) + .05) / (Math.min(A, B) + .05)).toFixed(2); };
for (const [w, h] of [[320, 568], [360, 740], [390, 844], [844, 390]]) {
  const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
  const c = await b.newContext({ ...iphone, viewport: { width: w, height: h }, screen: { width: w, height: h } });
  const p = await c.newPage();
  const lauta = async nimi => {
    await p.waitForSelector('.practice-board');
    console.log(`${w}x${h}`, nimi, await p.evaluate(() => {
      const s = document.querySelector('.fret-scroll'), t = s.querySelector('table'), r = s.getBoundingClientRect();
      const heads = [...t.querySelectorAll('thead th')];
      return { sarakkeita: heads.length, nakyvissa: heads.filter(x => { const q = x.getBoundingClientRect(); return q.left >= r.left - 1 && q.right <= r.right + 1; }).length,
        sisalto: s.scrollWidth, nakyma: s.clientWidth, korkeus: Math.round(t.getBoundingClientRect().height) };
    }));
  };
  await p.goto(U + '/kitaraharjoittelija.html?polku=otelauta&harjoitus=savelten-etsinta'); await lauta('Etsi sävelet');
  await p.goto(U + '/kitaraharjoittelija.html?polku=soinnut'); await lauta('Tunnista sointu');
  await p.goto(U + '/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta'); await p.waitForTimeout(500);
  await p.getByText('Soinnut ja sanat').first().click(); await p.waitForTimeout(400);
  const k = await p.evaluate(() => {
    const y = e => e ? Math.round(e.getBoundingClientRect().top + scrollY) : null;
    const soita = [...document.querySelectorAll('button')].find(x => /Soita kappale/.test(x.textContent));
    const nyt = document.querySelector('.song-now-next'), liuku = document.querySelector('.song-player-controls input[type=range]');
    const tahti = document.querySelector('.song-measure.active');
    return { etaisyys: y(nyt) - y(soita), liuku: liuku ? Math.round(liuku.getBoundingClientRect().height) : null,
      tausta: tahti && getComputedStyle(tahti).backgroundColor, numero: tahti && getComputedStyle(tahti.querySelector('.song-measure-number')).color };
  });
  if (k.tausta) k.kontrasti = kontrasti(k.numero, k.tausta);
  console.log(`${w}x${h}`, 'kappale', JSON.stringify(k));
  await p.goto(U + '/index.html');
  console.log(`${w}x${h}`, 'päävalikko', await p.evaluate(() => [...document.querySelectorAll('.main-nav li a')].map(a => Math.round(a.getBoundingClientRect().height)).join(',')));
  await c.close();
}
await b.close();
