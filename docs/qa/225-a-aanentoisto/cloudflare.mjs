// #225 A: vertaa Cloudflare-julkaisun harjoittelijan bundlea ja ääniaineistoja työpuun tavuihin (myös Range, If-Range, 304, 404, 416).
// Ajo työpuun juuresta: node docs/qa/225-a-aanentoisto/cloudflare.mjs https://<tunniste>.musiikin-kartta.pages.dev
import { createHash } from 'node:crypto'; import { readFileSync, readdirSync } from 'node:fs';
const [o] = process.argv.slice(2); const sha = b => createHash('sha256').update(b).digest('hex').slice(0, 12);
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(c ? 'OK ' : 'VIRHE', n, x); };
const html = await (await fetch(o + '/kitaraharjoittelija')).text();
for (const f of ['app.js', 'app.css', 'app.js.map']) { const r = await fetch(`${o}/assets/harjoittelija/${f}`); const b = Buffer.from(await r.arrayBuffer()); ok(f + ' tavut', b.equals(readFileSync('assets/harjoittelija/' + f)), sha(b)); }
ok('html app.js?v', html.includes('app.js?v=' + sha(readFileSync('assets/harjoittelija/app.js')))); ok('html app.css?v', html.includes('app.css?v=' + createHash('sha256').update(readFileSync('assets/harjoittelija/app.css')).digest('hex').slice(0, 10)));
const files = ['normaali', 'akustinen'].flatMap(v => ['saestys', 'kitara', 'laulu', 'kokonainen'].map(t => `assets/audio/kappaleet/yksi-sointu-kaksi-askelta-${v}/yksi-sointu-kaksi-askelta-${v}-${t}.mp3`)).concat(['am-vamp-without-guitar', 'am-vamp-electric-guitar'].map(n => `assets/audio/harjoittelija/${n}.mp3`));
for (const f of files) {
  const local = readFileSync(f), u = o + '/' + f, full = await fetch(u); const body = Buffer.from(await full.arrayBuffer());
  const r = await fetch(u, { headers: { Range: 'bytes=100-199' } }); const part = Buffer.from(await r.arrayBuffer());
  const etag = full.headers.get('etag'); const c = await fetch(u, { headers: { 'If-None-Match': etag }, cache: 'no-store' });
  ok(f.split('/').pop(), body.equals(local) && full.headers.get('content-length') === String(local.length) && r.status === 206 && part.equals(local.subarray(100, 200)) && c.status === 304, `${full.status} ${full.headers.get('content-length')} t, Range ${r.status}, If-None-Match ${c.status}, ${full.headers.get('cache-control')}`);
}
const u = o + '/' + files[0];
const i = await fetch(u, { headers: { Range: 'bytes=999999999-' } }); ok('mahdoton alue', i.status === 416, i.status);
const j = await fetch(u, { headers: { Range: 'bytes=0-9', 'If-Range': '"vanha"' } }); ok('vanhentunut If-Range', j.status === 200, j.status); await j.arrayBuffer();
const m = await fetch(o + '/assets/audio/kappaleet/puuttuu.mp3'); ok('puuttuva tiedosto', m.status === 404, m.status);
console.log(bad ? `${bad} VIRHETTÄ` : 'KAIKKI OK'); process.exitCode = bad ? 1 : 0;
