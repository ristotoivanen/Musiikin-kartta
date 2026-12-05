# Rajattu julkaisualue Cloudflare Pagesissa (#225 L1)

Tila: **prototyyppi, ei käytössä.** Cloudflare-asetuksia ei ole muutettu. Arkkitehtuuri (Git-integraatio ja
rajattu `dist/`) on omistajan hyväksymä tavoitetila. Käyttöönotto vaatii kokeen erillisessä Pages-testiprojektissa
`musiikin-kartta-julkaisukoe` (kohta 4) ja katselmoinnin.

## 1. Periaate

Pages-projekti säilyy Git-integraatiossa. Buildin ainoa tehtävä on koota committoiduista tiedostoista
rajattu julkaisualue hakemistoon `dist/`. Sivuston JS-, CSS- ja HTML-tiedostot käännetään ja versioidaan
kuten ennenkin kehityksessä (`npm run build`) ja committoidaan. Pages ei käännä mitään.

- `tools/julkaisu/kokoa-julkaisu.py` kokoaa julkaisualueen ja kirjoittaa `julkaisu-manifesti.json`:n.
- `tools/julkaisu/julkaisualue.json` luettelee juuren tiedostot, lisenssiliitteet ja vain esikatseluun
  kuuluvat sivut. Hakemistojen säännöt ovat kokoajassa.
- `tools/julkaisu/tarkista-julkaisu.py` vertaa julkaistua sivustoa manifestiin ja Gitiin HTTP:n yli.
- `tests/julkaisualue-225.py` ja `tests/julkaisutarkistus-225.py` sisältävät regressiot.

Profiili valitaan Pagesissa haarasta: `CF_PAGES_BRANCH == main` (tai `JULKAISU_TUOTANTOHAARA`) on
**tuotanto**, kaikki muut haarat ovat **esikatselu**. Ero:

| | tuotanto | esikatselu (beta, PR-haarat) |
| --- | --- | --- |
| `vain_esikatselu`-sivut (Otelautaopas BETA) | puu, jossa sivu on, hylätään | julkaistaan, jos puussa on |
| Linkki tai skriptiviittaus vain esikatseluun kuuluvaan sivuun | hylätään | sallitaan |
| Muut säännöt ja tarkistukset | samat | samat |

Mainin, betan ja RC:n sisältö eroaa siis Git-puiden kautta. Beta säilyttää Otelautaopas BETAn, ja RC:stä
se on poistettu (K4). Kokoaja varmistaa, ettei sivu voi päätyä tuotantoon.

## 2. Mitä julkaistaan

Vain Gitiin committoidut tavalliset tiedostot (ei symlinkkejä). Lähteen on aina oltava Git-työpuu tai
nimetty commit: ilman Gitiä kokoaja ei julkaise mitään. Pagesissa jokaisen julkaistavan tiedoston tavut
verrataan HEAD-commitin blobiin.

- `julkaisualue.json`:n juuritiedostot ja lisenssiliitteet. Jokaisen on oltava olemassa.
- `book/`, `oppi/`: `.html`, `.css`, `.svg`
- `assets/`: `.css`, `.js`, `.svg`, `.png`, `.jpg`, `.webp`; `assets/audio/`: `.mp3`, `.m4a`, `.ogg`, `.wav`
- `pelit/ensikeikka/index.html` ja `pelit/ensikeikka/assets/*.css|js`
- `images/`: kuvatiedostot

Ehdottomat kiellot koskevat myös `julkaisualue.json`:n luetteloita, joten virheellinen sallintalista hylkää
kokoamisen eikä julkaise kiellettyä tiedostoa: piste- tai alaviiva-alkuiset polut (myös Pagesin `_headers`,
`_redirects`, `_routes.json`, `_worker.js`), `docs/`, `tests/`, `tools/`, `auditoinnit/`, `reviews/`,
`functions/`, lähdehakemistot sekä muut kuin julkiset tiedostotyypit (HTML, CSS, JS, kuvat, äänet, PDF,
`LICENSE`). Markdown- ja tekstitiedostot julkaistaan vain lisenssiluettelon kautta ja vain
`assets/audio/`-lisenssiliitteinä tai `THIRD-PARTY-NOTICES.txt`-tiedostoina.

Pages Functions (`functions/assets/audio/[[path]].ts`, äänten Range-vastaukset) käännetään edelleen
**repon juuren** `functions/`-hakemistosta. Cloudflaren ohjeen mukaan hakemisto on projektin juuressa,
ei staattisessa tuloshakemistossa. Kokoaja varmistaa, että levyn `functions/` vastaa commitia (ei muutettuja
eikä committoimattomia tiedostoja), ja kirjaa manifestin `functions`-osioon tiedostojen tiivisteet ja reitit.

## 3. Turvallinen epäonnistuminen

Kokoaja palauttaa koodin 1 eikä luo `dist/`:iä, jos

- juuressa on HTML-sivu, jota ei ole luetteloitu, tai luetteloitu tiedosto puuttuu
- tuotantoprofiilin puussa on vain esikatseluun kuuluva sivu tai tuotantosivu viittaa siihen
- julkaistava HTML-, CSS- tai JS-tiedosto viittaa paikalliseen kohteeseen, jota ei julkaista
- tiedosto on yli 25 MiB tai tiedostoja on yli 19 000
- lähde ei ole Git-työpuu, työpuun tavut eroavat HEAD-commitista, `functions/`-hakemistossa on muuttuneita
  tai committoimattomia tiedostoja tai `CF_PAGES_COMMIT_SHA` ei vastaa HEADia
- `--vertaa`-manifesti eroaa (tiedostot tai Functions): vertailu tehdään ennen kuin tulos ilmestyy
- tuloshakemisto on olemassa, ei ole `.gitignore`ssa tai on repon juuri
- Pagesissa haaraa ei tunneta

Pagesissa epäonnistunut build ei korvaa voimassa olevaa julkaisua.

## 4. Cloudflare-asetukset (omistaja tekee, ei vielä tehty)

**Vaihe A, testiprojekti (suositus ennen tuotantoprojektia).** Erillinen Pages-projekti erillisestä
repokopiosta tai haarasta, jotta nykyinen projekti ei rakenna mitään ylimääräistä. Samat asetukset kuin
vaiheessa B. Tuotantohaaraksi esimerkiksi `julkaisu/koe`. Tarkista:
`python3 tools/julkaisu/tarkista-julkaisu.py https://<testiprojekti>.pages.dev --revision <commit> --profiili tuotanto`.

**Vaihe B, tuotantoprojekti `musiikin-kartta`.** Settings → Builds & deployments:

| Asetus | Arvo |
| --- | --- |
| Framework preset | None |
| Build command | `python3 tools/julkaisu/kokoa-julkaisu.py` |
| Build output directory | `dist` |
| Root directory | tyhjä (repon juuri) |
| Build system version | nykyinen, v2 tai v3, Python ≥ 3.11 riittää |
| Production branch | `main` (ennallaan) |
| Ympäristömuuttuja, Production ja Preview | `SKIP_DEPENDENCY_INSTALL=1` (Pages ei asenna npm-riippuvuuksia turhaan) |

Muut asetukset (custom domainit, Browser Cache TTL, Web Analytics, Functions) pysyvät ennallaan.

## 5. Käyttöönoton järjestys

1. Tämä muutos katselmoidaan ja yhdistetään betaan (beta julkaisee vielä koko juuren vanhoilla asetuksilla).
2. Sama muutos tulee RC-haaraan. Kuivaharjoitus:
   `python3 tools/julkaisu/kokoa-julkaisu.py --revision <RC> --profiili tuotanto --tulos /tmp/julkaisu --manifesti /tmp/m.json`

Tarkistimen tulos: exit 0 HYVÄKSYTTY, 1 HYLÄTTY (sisältö, Range-tavut, Functionin otsakkeet, vuoto tai
manifesti eroaa), 2 KESKEYTYI (verkkovirhe, aikakatkaisu, vieras uudelleenohjaus, puuttuva vertailuaineisto).
Molemmat nollasta poikkeavat ovat hylkäyksiä. Range-vastaukset verrataan Gitin alkuperäisen tiedoston tavuihin.
3. Vaihe A testiprojektissa, tarkistin vihreä.
4. Omistaja vaihtaa vaiheen B asetukset **juuri ennen** RC → main -yhdistämistä. Mainin uudelleenbuildi
   ennen yhdistämistä epäonnistuisi turvallisesti, koska mainista puuttuu kokoaja, ja vanha tuotanto jäisi voimaan.
5. Betaan tehdään tyhjä commit, jotta beta rakentuu uudella tavalla. Tarkistus `--profiili esikatselu`.
6. RC yhdistetään mainiin merge-commitilla. Pages rakentaa tuotannon. Tarkistus tuotanto-osoitteeseen
   `--revision <merge-commit> --profiili tuotanto` sekä savutestit S1–S14.

Haarat, joista kokoaja puuttuu, eivät uusien asetusten jälkeen saa esikatselua (build epäonnistuu).
Ne on päivitettävä betasta.

## 6. Palautus

1. **Ensisijainen:** Pages → Deployments → edellinen tuotantojulkaisu → Rollback. Vain onnistuneet
   tuotantojulkaisut kelpaavat. Buildia ei ajeta uudelleen, joten asetusmuutos ei estä palautusta.
2. **Git-palautus:** `git revert -m 1 <merge>` palauttaa mainin puun, josta kokoaja puuttuu. Pages ei
   silloin rakenna mitään, ja rikkinäinen julkaisu jää voimaan. Git-palautus tehdään siksi valmiiksi
   valmistellusta palautushaarasta (vanha sisältö, kokoaja ja vanhan puun `julkaisualue.json`). Toinen tapa
   on palauttaa samalla Build command tyhjäksi ja output `/`, jolloin vanha koko juuren julkaisu palaa.
3. Palautuksen jälkeen ajetaan tarkistin palautetun commitin manifestia vasten.
