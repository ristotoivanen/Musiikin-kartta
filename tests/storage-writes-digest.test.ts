import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { sha256 } from '../shared/storage-writes';

// UUSI-01.4 laskee tiivisteen synkronisesti IDB-transaktion sisällä. Tuloksen on vastattava standardia SHA-256:ta,
// koska UUSI-01.3 kirjasi edeltäjän crypto.subtle.digestillä ja vientiin tallennetaan sama tiiviste.
describe('#225 UUSI-01.4: synkroninen SHA-256', () => {
  const lengths = [0, 1, 54, 55, 56, 57, 63, 64, 65, 119, 120, 1000];
  it.each(lengths)('%i merkin syöte vastaa Noden SHA-256:ta', length => {
    const text = Array.from({ length }, (_, index) => String.fromCharCode(97 + index % 26)).join('');
    expect(sha256(text)).toBe(createHash('sha256').update(text, 'utf8').digest('hex'));
  });

  it('UTF-8-merkit ja tallenteen kokoinen JSON tiivistetään tavuina', () => {
    const samples = ['ääkköset ÅÄÖ', 'emoji 🎸🎶', JSON.stringify({ entries: Array.from({ length: 2000 }, (_, index) => `kierros ${index} – ä`) })];
    for (const text of samples) expect(sha256(text)).toBe(createHash('sha256').update(text, 'utf8').digest('hex'));
  });
});
