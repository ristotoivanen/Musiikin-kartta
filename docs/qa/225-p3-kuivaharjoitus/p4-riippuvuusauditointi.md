# #225 P4 – Julkaisuehdokkaan riippuvuusauditointi (yhdistelmäehdokas C1)

**Kohde:** C1 `e67641e4` (puu `b0f1105a`) ja tarvittaessa C2 `4eede162`. Vertailukohta on main `68b8a772`. Kuvaus: [README.md](README.md).
**Tila 13.12.2026:** päättynyt, historiallinen hyväksyntäaineisto. Kohde C1 on vanhempi koe-ehdokas, ja H6 korvaa
sen. Löydösten jälkitila on kohdassa ”Tila 13.12.2026”.
**Alkuperäinen tila:** auditointi, ei korjauksia. Riippuvuuksia ei ole päivitetty eikä tuotantokoodia muutettu.
**Tehty:** 8.12.2026. Testattu ympäristö on paikallinen Linux-kontti; CI-ajot luetellaan P3-raportin kohdassa 6.

## Vakavuusasteikko

Asteikko vastaa [katselmointiohjeen §8](../../suunnittelu/suunnittelu-ja-pr-katselmointi.md) luokkia.

| Taso | Merkitys |
| --- | --- |
| P0 | Kriittinen: tieto katoaa, tietoturva- tai tietosuojaloukkaus tai tuotanto rikkoutuu. Estää julkaisun. |
| P1 | Vakava: estää tuotantojulkaisun ennen korjausta tai omistajan yksilöityä määräaikaista poikkeusta. |
| P2 | Merkittävä riski tai puuttuva varmistus. Korjataan tai päätetään erikseen ennen tuotantoa; ei estä QA-jatkoa. |
| P3 | Vähäinen: ei estä tehtävää. Kirjataan ja korjataan erillisessä tehtävässä. |
| P4 | Huomio tai tieto; toimenpidettä ei tarvita, ellei omistaja päätä toisin. |

## Löydökset

**P0: ei yhtään. P1: ei yhtään.**

| ID | Taso | Löydös | Näyttö | Ehdotettu jatko (ei tehty) |
| --- | --- | --- | --- | --- |
| L-1 | P2 | **Julkaisun rajaus riippuu hyväksymättömästä L1:stä ja todentamattomasta Cloudflare-asetuksesta.** mainissa ei ole julkaisualuetta, joten tuotanto palvelee nykyisin koko repon: muun muassa `CLAUDE.md`, `docs/`, `tests/`, `auditoinnit/` ja lähdekartat. C1:n rajattu joukko (307 tiedostoa) toteutuu vain, jos #234 (L1), #246 (L1.6) ja Cloudflaren koontiasetus otetaan käyttöön. Repo on julkinen, joten kyse ei ole luottamuksellisuusvuodosta vaan tahattomasta näkyvyydestä. | `git ls-tree origin/main tools/julkaisu` on tyhjä. P3-raportin kohta 5. | Omistaja hyväksyy L1-polun ja [käyttöönoton](https://github.com/ristotoivanen/Musiikin-kartta/blob/62ac5980fd846aeadd35b54919ef578b20ab2a2f/docs/julkaisu/kayttoonotto-l15.md) (#246:n ajokirja, ei C1:ssä) erikseen. |
| L-2 | P2 | **D2-soittimen lähdevuoto WebKitissä (ehdokas 042f78f5, kuvio B).** WebKit 26.0 ei vie loppuun pysäytettyjä ja irrotettuja lähteitä: ennakkokirjatussa kokeessa 60/60 (Linux) ja 54/60 (macOS) lähdettä jäi päättymättä. Muisti- ja suoritinvaikutusta ei ole mitattu. | [Kiertotapa-README 2.3](https://github.com/ristotoivanen/Musiikin-kartta/blob/qa/225-l55-kiertotapa/docs/qa/225-l55-kiertotapa/README.md) | Omistajan päätös: hyväksy ja seuraa, BL-korjaus tai P2b-prototyypin jatko (QA:ssa). |
| L-3 | P3 | **UUSI-01.7 puuttuu.** C1 on UUSI-01.6-tasolla. SIM-225.2:n havainnot S2-01–S2-04 (P3, tallennusilmoitusten käyttöliittymä) jäävät korjaamatta. | P3-raportin kohta 7 | Kun UUSI-01.7 valmistuu, yhdistelmä kootaan uudelleen ja tallennuseheyden regressiot ajetaan. |
| L-4 | P3 | **npm audit: kehitysaikaiset riippuvuudet.** Lukitustiedoston mukaan 8 pakettia (1 kriittinen, 7 korkea), jotka kaikki johtuvat lint-työkaluketjun kahdesta alipaketista. Tuotantoriippuvuuksissa (`pitchy`, `react`, `react-dom`) ei ole yhtään. Lukitustiedosto on sama kuin mainissa, betassa, B:ssä, L5:ssä, C1:ssä ja C2:ssa (sha256 `fc67351e77…`), joten ehdokas ei muuta tilannetta. GitHub näyttää oletushaaralla yhden korkean tason Dependabot-hälytyksen. | `npm audit --package-lock-only` ja `--omit=dev` jokaiselle puulle | Erillinen ylläpitotehtävä omistajan luvalla (työkaluketjun lukitustiedoston päivitys). Yksityiskohdat näkyvät vain ylläpitäjän Dependabot-näkymässä ja komennolla `npm audit`; niitä ei kirjata julkisesti tähän. |
| L-5 | P4 | **`ensikeikka/index.html` poistuu tuotannosta.** Mainissa se on Viten lähde-entry (`noindex`, lataa `/main.tsx`), joka ei toimi julkaistuna. Varsinainen peli on polussa `pelit/ensikeikka/`. Mainin sivut eivät linkitä vanhaan polkuun. | `git show origin/main:ensikeikka/index.html`. Haku mainin HTML-sivuista ei löytänyt linkkejä. | Uudelleenohjausta ei tarvita; omistaja voi halutessaan lisätä sen. |
| L-6 | P4 | **`sointipaja-prototyyppi.html` on julkinen osoite, jonka nimessä on ”prototyyppi”.** Sivu on julkaisualueen `juuritiedostot`-listalla tarkoituksella, merkitty `noindex` ja ”beta”, ja siihen linkittävät `musapelit.html` ja `assets/oppimistapa.js`. | `tools/julkaisu/julkaisualue.json` | Tuotepäätös. Myöhempi uudelleennimeäminen vaatii #117:n kaltaisen yhteensopivuusohjauksen. |
| L-7 | P4 | **`assets/soinnut-beta.js` ja `.css` (20 kt) tulevat tuotantoon.** `assets/visualizer.js` tuo ne staattisesti `otelautaharjoittelija.html`-sivulle. Beta-paneeli aktivoituu vain esikatselusivulla `otelautaopas-beta.html` (`#chord-beta`), joka ei kuulu tuotantoon. | `assets/visualizer.js` rivit 3 ja 59–60 | Ei toimenpidettä; nimeäminen on omistajan valinta. |
| L-8 | P4 | **Lähdekarttaviite osoittaa pois jätettyyn tiedostoon.** Bundleissa on `//# sourceMappingURL=app.js.map`, mutta kartat on tarkoituksella jätetty julkaisun ulkopuolelle (L1:n vahtitiedostot). Seurauksena on vain kehitystyökalujen 404. | `kokoa-julkaisu.py` / `tarkista-julkaisu.py`, `SENTINELS` | Ei toimenpidettä. |
| L-9 | P4 | **Ainoa automaattinen kolmannen osapuolen pyyntö on Cloudflare Web Analytics.** Cloudflare Pages lisää sen sivuihin palvelun puolella (`static.cloudflareinsights.com`). Kyse on nykyisen tuotannon asetuksesta repon ulkopuolella. | `tarkista-julkaisu.py`:n `ANALYTICS`. Repon sisällössä ei ole muita automaattisia ulkoisia latauksia (kohta ”Todennettu”). | Tietosuojaseloste ja suostumus ovat omistajan päätöksiä. Asetukseen ei ole koskettu. |
| L-10 | P4 | **Mikrofoni (V4).** `harjoittelija/audioSession.ts` lisää iOS-äänisession hallinnan. Mikrofonia käytettiin jo mainissa (`harjoittelija/vendor/micInput.ts` ja `riffikaiku/audioAdapter.ts`). Bundleissa ei ole lähetysrajapintoja (XHR, WebSocket, sendBeacon, EventSource), ja `fetch` hakee vain sivuston omia varoja. Ääni käsitellään paikallisesti. | Staattinen haku julkaisujoukosta | Lupakehotteiden käytös oikeilla laitteilla: ei testattu. |
| L-11 | P4 | **Paikallistallennus (UUSI-01.6).** IndexedDB ja LocalStorage säilyttävät enintään kolme eriävää raakakopiota avainta kohden, kunnes käyttäjä nollaa. Nollaus poistaa raakakopiot ja jättää vain SHA-256-tiivisteet. Tietoja ei siirretä minnekään. | `shared/storage-writes.ts` (`maxKept`, `forget`) | Ei toimenpidettä; tieto tietosuojaselosteeseen omistajan harkinnan mukaan. |

## Tila 13.12.2026 (jälkikirjaus)

**Saatavuus.**
- H6-committeja (`4098d110`, `9e4ce602`, `ed3dc8f0`) ja luovutusaineistoa `exports/225-h6-20261213/` ei löytynyt
  GitHubista: commit-rajapinta vastasi ”No commit found”. Niitä ei löytynyt myöhemmin myöskään tästä ympäristöstä.
- Siksi H6-sarake kertoo, mitä H6-katselmoijan on tarkistettava. Se ei ole todennettu H6-tila. Komennot ja odotetut
  arvot ovat tiedostossa [h6-katselmoijalle.md](h6-katselmoijalle.md).

**Tila-sarakkeen vertailukohdat:** B `8eca9137`, #244 `ecaf14f7`, #243/A `d62a4e11` ja beta `334d3a84`.

| ID | Tila GitHubin uusimmassa tilassa | H6:ssa tarkistettava |
| --- | --- | --- |
| L-1 | **ajankohtainen.** #234 ja #246 ovat yhä luonnoksia, eikä mainissa ole julkaisualuetta. | Mitä H6-portti `9e4ce602` sisältää ja onko Cloudflaren koontiasetus todennettu. Jos H6-portti on L1/L1.6-polku, löydös siirtyy H6-katselmointiin. |
| L-2 | **ajankohtainen, vahvistunut.** Elinkaarikokeen uusinta 48048588619 (macOS-WebKit 26.0) osoitti vuodon sovelluksen todellisessa polussa: ehdokas jätti tauon ja kelausten jälkeen 12/12 lähdettä ja loop-soitossa 9/27 lähdettä päättymättä. Betan soittimessa (`chunkPlayer.ts` `25d9fc00`, myös B ja #244) on koodin perusteella sama `stop()` + `disconnect()` -kuvio. Sitä ei mitattu erikseen. | `harjoittelija/chunkPlayer.ts`:n blob. Jos se on `25d9fc00` tai `2d7c8378`, löydös koskee H6:ta sellaisenaan. |
| L-3 | **vanhentunut.** UUSI-01.7 julkaistiin 8.12.2026 (#244 `ecaf14f7`, B `8eca9137`). Sen raportti kattaa S2-01–S2-04. | Sisältääkö H6 UUSI-01.7:n committien puut. |
| L-4 | **ajankohtainen.** Lukitustiedosto on yhä sama kaikissa haaroissa (`fc67351e77…`). | `package-lock.json`:n sha256. |
| L-5–L-11 | **ajankohtaisia P4-tietoja.** B:n julkaisualue (`julkaisualue.json` `85c99148`) on sama kuin C1:ssä. | Sama blob ja tuotantoprofiilin tiedostolista. |

**Uusi havainto (ei koske C1:tä):** testipalvelimen käänteishaun korjaus #235 (`416498d0`) puuttuu betasta ja
L5-pinosta.
- Niiden puissa `tools/playwright-server.py` on blob `63ddcd71`, kun B:ssä ja C1:ssä se on `9cfd4887`.
- Ilman korjausta macOS-Intel-runnerin palvelin käynnistyi P2b-ajoissa 35 s:ssa, ja URL-tarkistus aikakatkesi 60 s:ssa.
- Vaikutus on vain testivaljaaseen, ei tuotantoon. Taso P3.
- Näyttö: [kiertotapa-README 3.5](https://github.com/ristotoivanen/Musiikin-kartta/blob/qa/225-l55-kiertotapa/docs/qa/225-l55-kiertotapa/README.md).

## Todennettu ilman löydöstä

| Auditointikohta | Tila | Näyttö |
| --- | --- | --- |
| Tuotantoon päätyvät tiedostot | todennettu | `kokoa-julkaisu.py --profiili tuotanto`: 307 tiedostoa. 126 HTML, 119 ääni, 27 JS, 21 CSS, 5 MD ja 4 TXT (lisenssit ja lähteet `julkaisualue.json`:n mukaan), 3 SVG, 1 PDF ja `LICENSE`. Function: `/assets/audio/*`. |
| Vahingossa mukaan tulevat QA- ja BETA-tiedostot | todennettu | Nimihaulla (qa, beta, proto, luonnos, test, debug, fixture, spec, map, py, mjs, ts, json ym.) löytyi vain kohdat L-6 ja L-7 sekä lisenssitiedostot. `kappale-1-luonnos.m4a/.wav` on tarkoituksellinen esimerkki: kirjan osa 9 ”Esimerkki: luonnoksesta kappaleeksi”, vaihe 1. Se on jo mainissa. `otelautaopas-beta.html` ei ole C1:n puussa eikä tuotantoprofiilissa. |
| Puuttuvat tiedostot | todennettu | Kokoajan viitetarkistus (HTML-attribuutit, inline-importit, CSS `url()`, JS-importit) läpäisty. Lisäksi yksikään pois jätetyistä 728 Git-tiedostosta ei esiinny julkaistuissa teksteissä ajonaikaisena viitteenä. Osumat olivat README-mainintoja ja lähdekarttaviitteitä (L-8). |
| Vanhat osoitteet | todennettu | #117-yhteensopivuusajo [48048082908](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048082908) success. Mainin 22 julkisesta HTML- ja PDF-polusta kaikki löytyvät C1:n julkaisusta, paitsi L-5. |
| Bundlejen ja CSS:n versiointi | todennettu | `npm run check` ajaa buildin, `versioi-tyylit`, `versioi-skriptimoduulit`, `rakenna.py`, `rakenna-osiot.py` ja `script_versions.py`, eikä työpuuhun syntynyt muutoksia. `tarkista-bundlet` puhdas. Kaikissa julkaisun HTML-sivujen CSS- ja JS-viitteissä on `?v=`, paitsi Ensikeikalla, jonka tiedostonimet on tiivistetty sisällön mukaan. |
| Välimuistien yhteensopivuus | todennettu (osittain) | Mainissa ja C1:ssä ei ole service workeria, `_headers`-tiedostoa eikä `_redirects`-tiedostoa. Versiot vaihtuvat `?v=`-tunnisteilla. Kaikki 21 mainin tallennusavaimen literaalia löytyvät C1:stä, eikä yhtäkään poistettu. Uusia avaimia ovat esimerkiksi `musiikin-kartta:tallennusjarjestys`, `:aihenakyma`, `:riffikaiku:harjoitus:v1` ja `:sointuhaaste:v1:`. Haku on heuristinen: dynaamisesti muodostettuja avaimia se ei tavoita. Selainvälimuistin päivitys oikeassa julkaisussa: ei testattu. |
| Ääniaineistojen eheys | todennettu | Yhtäkään mainin äänitiedostoa ei muutettu eikä poistettu. Uusia on 55: `assets/audio/soinnut/` 52 (Meta Open Sound, CC0 1.0, `LAHTEET.md`) ja `assets/audio/kitara/` 3 (omia generoituja, Unlicense, `AANITTEET-LISENSSI.md`). `npm run check:song-audio` ja `python3 tools/aanet/kitara.py --tarkista` exit 0. CI-työ ”Käännetyt tiedostot ja ääniaineistot” onnistui ajossa [48048069531](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048069531). |
| PDF:n eheys | todennettu | `pdf/musiikin-kartta.pdf` on rakennettu uudelleen (muuttunut mainiin nähden, odotettu). #151-ajo [48048086809](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048086809) success. |
| Ulkoiset verkkopyynnöt | todennettu | Julkaisun HTML:ssä ja CSS:ssä ei ole ulkoisia automaattisia resursseja: ei `script`-, `link`-, `img`-, `audio`-, `iframe`- eikä `form`-viittauksia. JS:ssä on vain nimiavaruus-URI:t, Reactin virhedekooderin URL sekä kolme näytettävää linkkiä. Navigointilinkkejä on 26 isäntään; ne avautuvat vain käyttäjän valinnasta. |
| Riippuvuudet | todennettu | `package.json` ja `package-lock.json` ovat samat kuin mainissa; ehdokas ei lisää eikä päivitä riippuvuuksia. |

## Ei testattu

- Oikea Cloudflare-julkaisu, Pages Functionin Range-käytös tuotannossa ja `tarkista-julkaisu.py` oikeaa osoitetta vasten.
- Selainvälimuistin päivitys siirryttäessä mainista ehdokkaaseen oikeilla laitteilla. Repossa on tähän valmis [palautuskoe](../225-ensikeikka-palautus.md) (`tarkista-ensikeikka-palautus.mjs`), mutta sitä ei ajettu tässä tehtävässä.
- Mikrofonin lupakehotteet ja äänisessio oikeilla iPhone- ja Android-laitteilla.
- Tietosuojaselosteen ja Cloudflare Web Analyticsin oikeudellinen arviointi (ei sovellu QA:han, omistajan päätös).
