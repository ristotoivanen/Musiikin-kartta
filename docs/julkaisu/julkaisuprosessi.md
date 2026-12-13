# Rajattu julkaisualue Cloudflare Pagesissa (#225 L1)

**Tila · GO KORJAUKSIN testiprojektin koenäytön perusteella.** Omistaja päättää oikean tuotantoprojektin
käyttöönotosta erikseen. [K2–K7-koepöytäkirja](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7473527132).

## 1. Periaate

Pages-projekti säilyy Git-integraatiossa betaesikatselua varten. Automaattinen main-julkaisu kytketään pois
omistajan erillisellä luvalla. Julkaisuportti kokoaa tuotantoprofiilin valitusta commitista ja kutsuu
kiinnitettyä Wrangleria vasta erillisellä, saman raportin tiivisteeseen sidotulla julkaisuluvalla.
Sivuston JS-, CSS- ja HTML-tiedostot tuotetaan ja versioidaan kehityksessä (`npm run build`) ja committoidaan.

- `tools/julkaisu/kokoa-julkaisu.py` kokoaa julkaisualueen ja kirjoittaa `julkaisu-manifesti.json`:n.
- `tools/julkaisu/julkaisualue.json` luettelee juuren tiedostot, lisenssiliitteet ja vain esikatseluun
  kuuluvat sivut. Hakemistojen säännöt ovat kokoajassa.
- `tools/julkaisu/tarkista-julkaisu.py` vertaa julkaistua sivustoa manifestiin ja Gitiin HTTP:n yli.
  Poikkeava HTML erotellaan koosteesta tiukalla säännöllä (`tools/julkaisu/cf_html.py`); tuntematon muutos hylätään.
- `tests/julkaisualue-225.py` ja `tests/julkaisutarkistus-225.py` sisältävät regressiot.

Julkaisuportti käyttää aina profiilia **tuotanto**. Git-integroitu beta-build käyttää profiilia **esikatselu**
haarasta `CF_PAGES_BRANCH`.

| | tuotanto | esikatselu (beta) |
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

Beta-build kääntää Pages Functionsin repon juuressa. Hallittu tuotantoajo käyttää erillisen tilapäisen
työhakemiston `functions/`-kansiota, johon portti kopioi vain Gitistä luetut ja SHA-256-tarkistetut
manifestin lähteet. Wrangler kääntää Functionsin samassa työhakemistossa. Staattinen artefakti ja
Functions-reitti `/assets/audio/*` varmennetaan julkaisun jälkeen HTTP:llä.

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

Epäonnistunut beta-build jättää aiemman esikatselun voimaan. Hallitun tuotantoajon tarkistusvirhe
pysäyttää komennon ennen Wrangleria. Ulkoisesta virheestä keskeytyneen uploadin tila tarkistetaan
Pagesista ennen uutta yritystä.

## 4. Cloudflare-asetukset omistajan luvalla

Pidä tuotantohaara `main`. Poista **Enable automatic production branch deployments** käytöstä ja
valitse esikatseluun **Custom branches**, mukaan `beta`. Tallenna asetukset ja kirjaa nykyinen
aktiivinen deployment-ID ennen ensimmäistä main-yhdistämistä. Todennä testinäytön mukainen haarojen
erottelu ennen kuin jatkat tuotantoon. [Pagesin haarasäädöt](https://developers.cloudflare.com/pages/configuration/branch-build-controls/).

| Betaesikatselun asetus | Arvo |
| --- | --- |
| Framework preset | None |
| Build command | `python3 tools/julkaisu/kokoa-julkaisu.py` |
| Build output directory | `dist` |
| Root directory | repon juuri |
| Build system | Python vähintään 3.11 |
| Preview-ympäristömuuttuja | `SKIP_DEPENDENCY_INSTALL=1` |

Katselmoi tuotantoaliaksen välimuisti ja runtime-asetukset erikseen. Testin Pages-aliaksen välimuistinäyttö
ei ratkaise `rinnepelto.com`:n havaittua neljän tunnin välimuistia. [H:n vertailuaineisto](h-vertailu.md).

## 5. Käyttöönoton järjestys

1. Varmenna H ja pyydä omistajan hyväksyntä sen rajatulle vertailuaineistolle. Valmistele A:n tarkka
   Git-puu ja varmista H ↔ A:n L6/L11 molempiin suuntiin. Varmista PR:n elävät viitteet ja L9 omistajan
   käsin ajamalla luotetulla portilla.
2. Pyydä omistajan päätös mainiin yhdistämisestä. Varmista ensin, että automaattinen main-julkaisu
   on poissa käytöstä ja betaesikatselu säilyy. Vertaa yhdistämisen jälkeistä main-committia ja -puuta
   hyväksyttyyn ehdokkaaseen. Main-pushin jälkeen aktiivinen Pages-deployment pysyy aiemmassa ID:ssä.
3. Aja tuoreessa luotetussa kloonissa eristettynä (`python3 -I -B`, ks. [luotettu ajoympäristö](hallittu-julkaisu.md#luotettu-ajoympäristö-l15)) `julkaise-hallitusti.py tarkista`. Katselmoi raportin
   työkalukommitti, main-commit, Git-puu, vertailudeployment, manifestitiiviste ja tarkistukset. Omistaja
   antaa erillisen tuotantojulkaisuluvan saman raportin täydelle SHA-256:lle. Aja vasta sen jälkeen
   `julkaise-hallitusti.py julkaise`, joka tarkistaa samat sidokset uudelleen ja käynnistää Wranglerin.
4. Varmenna uusi deployment-ID, commit ja manifestin tavut sekä hash-osoitteesta että aliaksesta.
   Aja HTTP- ja Functions-tarkistukset sekä julkaisuajokirjan savutestit. Tallenna A omistajan hyväksymäksi
   vertailudeploymentiksi ennen B:tä. B:llä on oma main-puu, hyväksyntäraportti ja julkaisulupa.

Tarkat komennot, hyväksyntäkentät, vaiheiden järjestys ja varmistukset ovat
[hallitun julkaisun ajokirjassa](hallittu-julkaisu.md).

## 6. Palautus

1. B:n ensisijainen palautus on Pages → Deployments → **varmennettu A:n deployment-ID** → Rollback.
   Tarkista aktiivinen ID, lähdecommit, sama elävä manifesti aliaksesta ja hash-osoitteesta, Functions
   sekä A:n savukoe. Säilytä A:n deployment ja palautustiedot ennen B:tä. [Pages Rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/).
2. Git-revert tai palautushaaran yhdistäminen muuttaa mainin Git-puuta. Automaattinen main-julkaisu on
   poissa käytöstä, joten Git-toimi jättää aktiivisen Pages-deploymentin ennalleen. Valmistele palautuspuu
   kokoajan ja yhteensopivien julkaisualueasetusten kanssa. Jos palautettu Git-puu on tarkoitus julkaista,
   varmista uusi main-commit, täsmällinen puu, senhetkinen aktiivinen vertailudeployment sekä L6/L11 molempiin
   suuntiin. Varmista valitun julkaisuvaiheen vertailuedellytykset ja hanki erillinen lupa uudelle
   raporttitiivisteelle ennen Wrangler-julkaisua.
3. Tee samat HTTP-tarkistukset palautuksen tai uuden hallitun julkaisun jälkeen. Säilytä havaittu
   deployment-ID ja palautuksen tulos pöytäkirjassa.
