import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const html = readFileSync('kitaraharjoittelija.html', 'utf8');
for (const [file, length] of [['app.js', 12], ['app.css', 10]]) {
  const asset = 'assets/harjoittelija/' + file;
  const hash = createHash('sha256').update(readFileSync(asset)).digest('hex').slice(0, length);
  if (!html.includes(asset + '?v=' + hash)) throw new Error('Vanhentunut bundleviite: ' + asset);
  console.log(asset + '?v=' + hash);
}
