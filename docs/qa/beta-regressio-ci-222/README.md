# Beta-regressio: pysyvä PR-CI (#222)

Työnkulku: [`.github/workflows/beta-regressio.yml`](../../../.github/workflows/beta-regressio.yml).
Vanha→uusi: [matriisi.md](matriisi.md). Ajonäyttö, kokeet, kustannukset ja päätösehdotukset: [raportti.md](raportti.md).

## Mitä ajetaan

| Työ | Sisältö | Kevyt polku |
| --- | --- | --- |
| Luokittelu ja CI-skriptit | `tools/ci/ci.test.mjs`, muutoksen luokittelu | ajetaan |
| Lint, tyypit ja Vitest | ESLint, `tsc`, koko yksikkötestisarja | ajetaan |
| Generoidut sivut, CSS-versiot, linkit ja lähteet | `rakenna.py`, `rakenna-osiot.py`, `versioi-tyylit.mjs`, linkit, #117- ja #151-lähteet, uusinta-ajo muuttamatta tiedostoja | ajetaan |
| Käännetyt tiedostot ja ääniaineistot | `npm run build` ei saa muuttaa yhtään tiedostoa, `app.js?v=`, MP3:t, soitinnäytteiden tarkisteet | ohitetaan |
| #151: PDF-kooste ja tarkistus | uusi PDF Chromella, PyMuPDF-tarkistus | ohitetaan |
| Chromium 1–4 | koko selainsarja, desktop ja phone | ohitetaan |
| WebKit 1–6 | 28 testitiedostoa, Safari-työpöytä ja iPhone-emulaatio | ohitetaan |
| Firefox-savutesti | 7 testitiedostoa, työpöytä | ohitetaan |
| Selainraportti ja testien täydellisyys | yhdistetty raportti, vertailu testiluetteloon, ajotunnisteet | ohitetaan |
| **Beta-regressioportti** | yksi lopputulos kaikista yllä olevista | ajetaan |

- **Käynnistimet:** jokainen PR betaan (myös Draft) ja käsin `gh workflow run beta-regressio.yml --ref <haara>`.
  Käsin käynnistetty ajo on aina täysi, testaa pelkän haaran ja tuottaa eri nimisen tarkistuksen (`Beta-regressioportti (käsin)`). GitHubin Run workflow -painike edellyttää, että tiedosto on myös `main`-haarassa.
- **Testattava koodi:** PR:n ja betan yhdistelmäcommit. Konfliktissa olevalle PR:lle GitHub ei käynnistä ajoa.
- **Oikeudet:** vain `contents: read`, ei tallennettuja tunnuksia checkoutissa, ei salaisuuksia. CI ei committaa, pushaa tai julkaise.
- **Lukitus:** ubuntu-24.04, Node 22.23.5, `npm ci`, Playwright 1.56.1 lukkotiedostosta, PyMuPDF 1.26.6, actionit commit-SHA:lla.
- **Yksi ajo PR:ää kohti:** uusi push peruuttaa edellisen. Peruutettu ajo ei ole hyväksytty.
- **Retryt:** 0. `test.only` kaataa ajon (`--forbid-only`).

## Kevyt dokumentaatiopolku

Raskaat työt ohitetaan vain, kun **kaikki** muuttuneet tiedostot ovat dokumentaatiota: `*.md` muualla kuin `.github/`-kansiossa, tai
`docs/`-, `reviews/`- tai `auditoinnit/`-kansion teksti, loki, kuva, JSON, CSV tai PDF. Skriptit, sivut ja äänet myös
näissä kansioissa vaativat täyden ajon, samoin tyhjä muutosjoukko, tiedoston siirto pois koodikansiosta ja epäselvä Git-tila.

Yksikkötestit, generaattorit ja linkit ajetaan silti, koska testit lukevat myös dokumentteja
(`tests/yhteensopivuus-117.test.ts`). Työnkulussa ei ole `paths`-suodatinta: se jättäisi vaaditun tarkistuksen odottamaan.

## Portin lopputulos

`Beta-regressioportti` ajetaan aina. Se hylkää kaatuneen, peruuntuneen, puuttuvan ja tuntemattoman työn. Ohitettu raskas työ
kelpaa vain kevyellä polulla. Selainsarja hylätään myös, jos testi puuttuu tuloksista, jäi ajamatta, oli epävakaa tai ajettiin uudelleen.
Uusinta-ajo (yritys 2 tai suurempi) näkyy portin yhteenvedossa: tarkista ensimmäinen yritys ennen hyväksyntää.

## Kun ajo on punainen

1. Avaa portin yhteenveto: taulukko kertoo kaatuneen työn.
2. **Käännetyt tiedostot:** aja `npm ci && npm run build`, tarkista ero ja committaa syntyneet tiedostot. Artefaktissa `bundlet-ero-*` on `ero.patch`.
3. **Generoidut sivut:** muuta lähdettä ja aja generaattori. Älä korjaa generoitua HTML:ää käsin.
4. **Selaintesti:** lataa `beta-regressio-raportti-*`, avaa `<sarja>/html/index.html` ja testin jälki (trace).
5. **Epäily epävakaudesta:** aja sama testi `--repeat-each`illä sekä betalla että PR:llä. Älä lisää ohituksia, retryjä tai pidempiä aikarajoja portin vihertämiseksi.

## Ylläpito

- Uusi työ työnkulkuun: lisää se myös `tools/ci/portti.mjs`:n listaan ja portin `needs`-listaan. Muuten `ci.test.mjs` kaataa ajon.
- Uusi selaintesti kuuluu automaattisesti Chromium-sarjaan. WebKit- ja Firefox-joukot ovat nimettyjä listoja:
  `playwright.regressio-webkit.config.ts` ja `playwright.regressio-firefox.config.ts`.
- PR:n kohdehaaran vaihto betaan ei yksin käynnistä ajoa. Pushaa commit, avaa PR uudelleen tai käynnistä ajo käsin.
- Emulaatio ei ole fyysinen iPhone-, Android- tai kuuntelutesti.
