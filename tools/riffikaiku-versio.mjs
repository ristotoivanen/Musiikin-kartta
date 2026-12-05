// Päivitä vakionimisten selainbundlejen välimuistitunnisteet käännetyistä tavuista.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

for (const [page, app] of [['riffikaiku', 'riffikaiku'], ['kitaraharjoittelija', 'harjoittelija']]) {
  const html = new URL(`../${page}.html`, import.meta.url);
  const bundle = `assets/${app}/app.js`;
  const compiled = readFileSync(new URL('../' + bundle, import.meta.url));
  const version = createHash('sha256').update(compiled).digest('hex').slice(0, 12);
  const path = new RegExp(bundle.replace('.', '\\.') + '(?:\\?v=[a-f0-9]{12})?');
  const text = readFileSync(html, 'utf8');
  if (!path.test(text)) throw new Error(`${page}.html: app.js-lataus puuttuu`);
  writeFileSync(html, text.replace(path, bundle + '?v=' + version));
}
