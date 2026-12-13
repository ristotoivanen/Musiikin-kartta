import { describe, expect, it } from 'vitest';
import { onRequest } from '../functions/pdf/[[path]].ts';

const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]);
const vastaus = (body: BodyInit | null, status: number, type: string, extra: Record<string, string> = {}) => () =>
  Promise.resolve(new Response(body, { status, headers: { 'Content-Type': type, ETag: '"e"', ...extra } }));
const call = (next: () => Promise<Response>, method = 'GET', path = '/pdf/musiikin-kartta-771cdc070e.pdf',
  headers: Record<string, string> = {}) =>
  onRequest({ request: new Request('https://example.test' + path, { method, headers }), next });

describe('PDF-polkujen funktio (#225 H5)', () => {
  it('välittää olemassa olevan PDF:n tavuineen ja otsakkeineen', async () => {
    const res = await call(vastaus(pdf.slice(), 200, 'application/pdf', { 'Cache-Control': 'public, max-age=0' }));
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toBe('application/pdf');
    expect(res.headers.get('ETag')).toBe('"e"');
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(pdf);
  });

  it('puuttuva PDF (Pagesin HTML-paluu) on 404 eikä etusivu', async () => {
    for (const path of ['/pdf/musiikin-kartta-0000000000.pdf', '/pdf/', '/pdf/x']) {
      const res = await call(vastaus('<!doctype html><title>Etusivu</title>', 200, 'text/html; charset=utf-8'), 'GET', path);
      expect(res.status, path).toBe(404);
      expect(res.headers.get('Content-Type')).toBe('text/plain; charset=utf-8');
      expect(res.headers.get('Cache-Control')).toBe('no-store');
      expect(await res.text()).not.toContain('<!doctype');
    }
  });

  it('väärät PDF-osoitteet eivät saa etusivua onnistuneena vastauksena', async () => {
    const etusivu = () => vastaus('<!doctype html><title>Etusivu</title>', 200, 'text/html; charset=utf-8');
    for (const path of ['/pdf/musiikin-kartta-771CDC070E.pdf', '/pdf/musiikin-kartta-771cdc070.pdf',
      '/pdf/musiikin-kartta-771cdc070e.PDF', '/pdf/musiikin-kartta.pdf/', '/pdf/musiikin-kartta-771cdc070e.pdf?x=1',
      '/pdf/%2e%2e/index.html']) {
      const res = await call(etusivu(), 'GET', path);
      expect(res.status, path).toBe(404);
      expect(res.headers.get('Content-Type'), path).not.toContain('text/html');
    }
  });

  it('muu kuin HTML-paluu välitetään sellaisenaan (esim. octet-stream tai uudelleenohjaus)', async () => {
    expect((await call(vastaus(pdf.slice(), 200, 'application/octet-stream'))).status).toBe(200);
    const ohjaus = await call(() => Promise.resolve(new Response(null, { status: 308, headers: { Location: '/pdf/x.pdf' } })));
    expect(ohjaus.status).toBe(308);
  });

  it('HEAD puuttuvaan PDF:ään on 404 ilman runkoa', async () => {
    const res = await call(vastaus(null, 200, 'TEXT/HTML'), 'HEAD');
    expect(res.status).toBe(404);
    expect(await res.text()).toBe('');
  });

  it('puuttuvan PDF:n HTML-osavastaus hylätään myös Range-pyynnöllä', async () => {
    for (const method of ['GET', 'HEAD']) {
      const res = await call(vastaus(method === 'HEAD' ? null : '<html>', 206, 'TEXT/HTML; charset=utf-8',
        { 'Content-Range': 'bytes 0-5/400' }), method, '/pdf/puuttuva.pdf', { Range: 'bytes=0-5' });
      expect(res.status).toBe(404);
      expect(res.headers.get('Cache-Control')).toBe('no-store');
      expect(res.headers.has('Content-Range')).toBe(false);
      expect(res.headers.has('ETag')).toBe(false);
      expect(await res.text()).toBe(method === 'HEAD' ? '' : 'PDF-tiedostoa ei löydy.');
    }
    expect((await call(vastaus(null, 416, 'application/pdf'))).status).toBe(416);
  });

  it('ei muuta Range-, ehdollisia, virhe- eikä muita metodeja', async () => {
    const osittainen = await call(vastaus(pdf.slice(0, 2), 206, 'application/pdf', { 'Content-Range': 'bytes 0-1/6' }),
      'GET', '/pdf/musiikin-kartta.pdf', { Range: 'bytes=0-1' });
    expect(osittainen.status).toBe(206);
    expect(osittainen.headers.get('Content-Range')).toBe('bytes 0-1/6');
    expect((await call(vastaus(null, 304, 'application/pdf'))).status).toBe(304);
    expect((await call(vastaus('ei', 404, 'text/plain'))).status).toBe(404);
    const post = await call(vastaus('<html>', 200, 'text/html'), 'POST');
    expect(post.status).toBe(200);
  });
});

it('erottaa etusivun ja PDF:n ehdollisen vastauksen otsakkeettomalla HEAD-pyynnöllä', async () => {
  for (const method of ['GET', 'HEAD']) for (const status of [304, 416]) {
    const request = new Request('https://example.test/pdf/x.pdf?q=1', {
      method, headers: { Range: 'bytes=999-', 'If-None-Match': '"index"', 'If-Range': '"index"' },
    });
    const next = () => Promise.resolve(new Response(null, { status, headers: { ETag: '"index"' } }));
    for (const [code, type, expected] of [
      [200, 'text/html; charset=utf-8', 404], [404, 'text/plain', 404],
      [200, 'application/pdf', status], [302, 'text/html', 502], [503, '', 502],
    ] as const) {
      const fetch = async (probe: Request) => {
        expect(probe.url).toBe(request.url);
        expect(probe.method).toBe('HEAD');
        expect(probe.redirect).toBe('manual');
        expect([...probe.headers.keys()]).toEqual([]);
        return new Response(null, { status: code, headers: { 'Content-Type': type } });
      };
      const res = await onRequest({ request, next, env: { ASSETS: { fetch } } });
      expect(res.status).toBe(expected);
      expect(res.headers.get('ETag')).toBe(expected === status ? '"index"' : null);
      if (expected !== status) expect(res.headers.get('Cache-Control')).toBe('no-store');
      if (method === 'HEAD') expect(res.body).toBeNull();
    }
    expect((await onRequest({ request, next })).status).toBe(502);
    const fetch = async (): Promise<Response> => { throw new Error('testi'); };
    const unavailable = await onRequest({ request, next, env: { ASSETS: { fetch } } });
    expect(unavailable.status).toBe(502);
    expect(unavailable.headers.get('Cache-Control')).toBe('no-store');
  }
});
