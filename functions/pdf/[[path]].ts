// Cloudflare Pages Function: puuttuva PDF on 404, ei sivuston etusivu (#225 H5).
//
// Pagesin oletus vastaa tuntemattomaan polkuun etusivulla (HTML 200 tai 206, SPA-paluu). PDF-osoitteissa se olisi
// harhaanjohtava onnistuminen: esimerkiksi palautuksen jälkeen uudemman version sisältötiivisteellinen PDF
// (pdf/musiikin-kartta-<sha256:10>.pdf) puuttuu, ja selain saisi PDF:n sijaan HTML-sivun. Tämä funktio ajetaan
// vain polulle /pdf/* ja muuttaa HTML-paluun 404:ksi. Olemassa oleva PDF välitetään sellaisenaan (myös Range ja
// ehdolliset pyynnöt), eikä sen tavuja muuteta.

interface Context {
  request: Request;
  env?: { ASSETS: { fetch: (request: Request) => Promise<Response> } };
  next: () => Promise<Response>;
}

export async function onRequest({ request, next, env }: Context): Promise<Response> {
  const response = await next();
  if (request.method !== 'GET' && request.method !== 'HEAD') return response;
  const type = (response.headers.get('Content-Type') ?? '').toLowerCase();
  let missing = (response.status === 200 || response.status === 206) && type.startsWith('text/html');
  // Myös etusivu voi tuottaa 304:n tai 416:n ilman sisältötyyppiä. Tarkista
  // epäselvä vastaus staattiselta palvelulta ilman ehtoja ja Range-otsakkeita.
  if ((response.status === 304 || response.status === 416) && type.split(';')[0].trim() !== 'application/pdf') {
    let probe: Response | undefined;
    try {
      probe = await env?.ASSETS.fetch(new Request(request.url, { method: 'HEAD', redirect: 'manual' }));
    } catch {
      return new Response(null, { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }
    const mime = probe?.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
    if (probe?.status === 200 && mime === 'application/pdf') return response;
    missing = probe?.status === 404 || (probe?.status === 200 && mime === 'text/html');
    if (!missing) return new Response(null, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
  if (missing) {
    return new Response(request.method === 'HEAD' ? null : 'PDF-tiedostoa ei löydy.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  return response;
}
