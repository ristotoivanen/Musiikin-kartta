// Cloudflare Pages Function: puuttuva PDF on 404, ei sivuston etusivu (#225 H5).
//
// Pagesin oletus vastaa tuntemattomaan polkuun etusivulla (HTML 200 tai 206, SPA-paluu). PDF-osoitteissa se olisi
// harhaanjohtava onnistuminen: esimerkiksi palautuksen jälkeen uudemman version sisältötiivisteellinen PDF
// (pdf/musiikin-kartta-<sha256:10>.pdf) puuttuu, ja selain saisi PDF:n sijaan HTML-sivun. Tämä funktio ajetaan
// vain polulle /pdf/* ja muuttaa HTML-paluun 404:ksi. Olemassa oleva PDF välitetään sellaisenaan (myös Range ja
// ehdolliset pyynnöt), eikä sen tavuja muuteta.

interface Context {
  request: Request;
  next: () => Promise<Response>;
}

export async function onRequest({ request, next }: Context): Promise<Response> {
  const response = await next();
  if (request.method !== 'GET' && request.method !== 'HEAD') return response;
  const type = (response.headers.get('Content-Type') ?? '').toLowerCase();
  if ((response.status === 200 || response.status === 206) && type.startsWith('text/html')) {
    return new Response(request.method === 'HEAD' ? null : 'PDF-tiedostoa ei löydy.', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
  return response;
}
