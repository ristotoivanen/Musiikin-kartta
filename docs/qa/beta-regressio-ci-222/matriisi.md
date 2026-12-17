# Vanhojen työnkulkujen inventaario ja tarkistusmatriisi (#222)

Tarkistettu betasta `268596b8` 29.11.2026. Yhtään vanhaa työnkulkua ei ole muutettu eikä poistettu.

## Inventaario: 15 työnkulkua

| Työnkulku | Käynnistin | Oikeus | Haaran tila | Artefaktit |
| --- | --- | --- | --- | --- |
| `build-beta-trainer.yml` | push `beta`, dispatch | **write**, pushaa betaan | aktiivinen | – |
| `issue-117-compat.yml` | PR betaan, polkurajaus; dispatch | read | aktiivinen | – |
| `issue-151-pdf.yml` | PR betaan, polkurajaus; dispatch | read | aktiivinen | PDF ja esikatselut |
| `issue-164-arvaa-qa.yml` | PR betaan, polkurajaus; push `codex/issue-164-arvaa-palaute`; dispatch | read | #167 betassa, PR-käynnistin aktiivinen | – |
| `intervallimuisti-143-qa.yml` | push `codex/intervallimuisti-mobiili-a11y-143`, dispatch | read | #145 betassa | virhejäljet |
| `issue-116-stacked-qa.yml` | push `codex/issue-116-kahdeksan-aihesivua`, dispatch | **write**, pushaa haaraan | #158 betassa | – |
| `issue-163-pulse-qa.yml` | push `codex/issue-163-pulssivihje`, dispatch | read | #169 betassa | – |
| `kitara-144-qa.yml` | push `codex/kitara-144-otelaudan-luettavuus` (polut), dispatch | read | #148 betassa | virhejäljet |
| `kitara-perusteet-116-qa.yml` | push `chatgpt/116-kitara-perusteet-integraatio`, dispatch | read | #204 betassa | – |
| `musapelit-142-qa.yml` | push `chatgpt/musapelit-reflow-a11y-142`, dispatch | read | #147 betassa | virhejäljet |
| `otelauta-ydinopinnot-qa.yml` | push `claude/116-otelauta-ydinopinnot`, dispatch | read | #179 betassa | – |
| `sointipaja-34-qa.yml` | push `chatgpt/48-sointipaja-tasot-3-4` | **write**, pushaa haaraan | #191 **avoin** | – |
| `sointipaja-beta-integraatio-qa.yml` | push `chatgpt/48-beta-integraatio` | **write**, pushaa haaraan | #196 betassa, #194 **avoin** | – |
| `sointipaja-haaste-qa.yml` | push `chatgpt/48-sointipaja-haaste` | read | #192 **avoin** | – |
| `ydinopinnot-draft-qa.yml` | push `codex/ydinopinnot-yhteinen-ui-pilotti`, dispatch | **write**, pushaa haaraan | #141 betassa | – |

Auditoinnin luku pitää paikkansa: 11/15 käynnistyy vain yhdestä vanhasta haarasta. Kaikkien 12 haaran kärki on
jo betassa (`git merge-base --is-ancestor`), mutta kolmella on yhä avoin PR. Haarat ovat olemassa. Muilla avoimilla
haaroilla on lisäksi omia työnkulkuja (esim. #178 `savelkorva-116-qa.yml`), jotka eivät ole betassa.

Vanhoissa työnkuluissa on `workflow_dispatch`, mutta ajohistoriassa ei ole yhtään käsin käynnistettyä ajoa.

## Päällekkäisyydet

- Koko Vitest 13 työnkulussa, generaattori (`rakenna.py`) 11:ssä, linkkitarkistus 9:ssä, koko Chromium 5:ssä.
- PR, joka osuu #117:n ja #151:n polkuihin, ajaa koko yksikkötestisarjan kahdesti. PR, joka ei osu mihinkään
  polkurajaukseen, ei aja mitään (esim. #218 ja #220).
- Uusi CI ajaa saman sarjan kerran jokaiselle PR:lle. Niin kauan kuin vanhat #117-, #151- ja #164-työnkulut
  säilyvät, ne ajavat omat tarkistuksensa lisäksi.

## Vanha → uusi

Uuden työnkulun työt: `luokittelu`, `staattinen`, `generointi`, `bundlet`, `pdf`, `chromium`, `webkit`, `firefox`,
`raportti`, `portti`. "Aina" = ajetaan myös kevyellä dokumentaatiopolulla.

| Vanha tarkistus | Missä vanhassa | Korvaava ajopolku | Ero |
| --- | --- | --- | --- |
| `npm ci` | kaikki | jokainen npm-työ | Node lukittu 22.23.5 |
| `npm run lint` | 117, 151, 164, 163, 144, beta-koonti, draft, `check`-ajot | `staattinen` (aina) | sama |
| `npm run typecheck` | 117, 151, 164, 163, 144, 116-perusteet | `staattinen` (aina) ja `bundlet` | sama |
| `npm test`, koko Vitest | samat | `staattinen` (aina), JSON-raportti | sama |
| Vitest: `issue-116-aihesivut`, `oppimiskartta-kokonaisuudet`, `rytmi-ydinopinnot` | 116-stacked | `staattinen` (aina) | osajoukko koko sarjasta |
| `npm run build` | 163, 164, `check`-ajot, beta-koonti | `bundlet` | tiukempi: työpuu pysyy puhtaana |
| `rakenna.py --tarkista` | 117, 151, 164, 163, 116-ajot, 142, 143, draft, otelauta | `generointi` (aina) | sama |
| `rakenna.py` ja puhdas `git status` / `git diff` | 163, 144 | `generointi` (aina), `bundlet` | koko työpuu, ei vain nimetyt tiedostot |
| `rakenna-osiot.py --tarkista` | otelauta, Sointipaja-integraatio | `generointi` (aina) | sama |
| Sallittujen generoitujen muutosten lista | Sointipaja-integraatio | `generointi` (aina) | tiukempi: yhtään muutosta ei sallita |
| `versioi-tyylit.mjs --tarkista` | 142, 143 | `generointi` (aina) | sama |
| `tarkista-linkit.py` | 117, 151, 164, 163, 116-ajot, 142, 143, draft, otelauta | `generointi` (aina) | sama |
| `tests/issue-117-pdf-sources.py` | 117, 164 | `generointi` (aina) | sama |
| `issue-117-pdf-sources.py` commitista `b7441d36` | 151 | `generointi` (aina) | betan tiedosto on tavulleen sama (`cmp`), joten erillistä hakua ei tarvita |
| `tests/issue-151-pdf.py --source-only` | 151 | `generointi` (aina) | sama |
| Uusi PDF Chromella ja PyMuPDF-tarkistus, PDF artefaktina | 151 | `pdf` | sama, PyMuPDF 1.26.6 |
| #117-selaintestit, desktop ja phone | 117 | `chromium` | osajoukko koko sarjasta; lisäksi `firefox` |
| `soinnut-naytteet.py tarkista` | 116-stacked | `bundlet` | sama |
| `tuo-soinnut-f4.py`, `tuo-soinnut-a-am.py` | 116-stacked | `bundlet` | tarkistaa olemassa olevat; luotu tiedosto näkyy poikkeamana eikä sitä commitoida |
| `tuo-sointipaja-34.py` | Sointipaja 3–4 | `bundlet` | sama periaate |
| Generoitujen tiedostojen automaattinen commit haaraan | 116-stacked, draft, Sointipaja 3–4 ja integraatio | **ei korvata tarkoituksella** | PR-CI:llä ei ole kirjoitusoikeutta; puuttuva generointi kaataa `generointi`- tai `bundlet`-työn |
| Koko Chromium, desktop ja phone | 116-stacked, 163, 164, draft, otelauta | `chromium` 4 osassa | ei `--max-failures`-katkaisua; kooste vertaa testiluetteloon |
| Kohdennettu Chromium (Soinnut, Rytmi, yhteinen UI, vieritys, Kitara, Musapelit, Sointupaja, Sävelverkko, Intervallimuisti, Otelauta) | 116-ajot, 142, 143, 144, Sointipajat, draft, otelauta | `chromium` | osajoukkoja koko sarjasta |
| Betan koonnin selaintestit (asteikot ja silta, Musapelit, Ensikeikka, Riffikaiku) | beta-koonti | `chromium` ennen yhdistämistä | beta-koonti säilyy ennallaan |
| #142:n `--grep-invert "selaimen Takaisin palauttaa …"` | musapelit-142 | `chromium`, `webkit` | suodatin poistui: testi ajetaan ja menee läpi molemmissa |
| WebKit: `intervallimuisti` | 143 | `webkit` | sama |
| WebKit: 7 pulssivihjetestiä (otsikkosuodatin) | 163 | `webkit` | laajempi: koko `rytmi-ydinopinnot` |
| WebKit: `musapelit-142`, `osiot`, `betapelien-navigointi` | 142 | `webkit` | laajempi: ei suodatinta |
| WebKit: `sointipaja-prototype`, `sointipaja-challenge`, `osiot`, `musapelit-142`, `savelverkko` | Sointipajat | `webkit` | sama, lisäksi `sointipaja-mobiiliasettelu` |
| WebKit: `otelauta-ydinopinnot`, `ydinopinnot-scroll` | otelauta | `webkit` | sama |
| WebKit: `ydinopinnot-scroll`, `savelnimet-ydinopinnot` | 164, draft | `webkit` | sama; lisäksi #164:n `soinnut-kokonaisuudet` WebKitissä |
| Virhejäljet artefaktina | 142, 143, 144 | jokainen selaintyö ja `raportti` | jälki jokaisesta kaatuneesta testistä |
| `app.js?v=`-tunnisteen päivitys | beta-koonti | `bundlet` tarkistaa, beta-koonti päivittää | PR:n pitää sisältää oikea tunniste |
| `npm run check:song-audio` | ei missään | `bundlet` | uusi |
| Firefox | ei missään | `firefox` | uusi |
| Kevyt polku ja yksi lopputulos | ei missään | `luokittelu`, `portti` | uusi |

## Erikoistestit ja korjaukset

| Kokonaisuus | Testit | Ajopolku |
| --- | --- | --- |
| #117 | `tests/yhteensopivuus-117.test.ts`, `tests/e2e/yhteensopivuus-117.spec.ts`, `tests/issue-117-pdf-sources.py`, linkkitarkistus | `staattinen`, `chromium`, `firefox`, `generointi` |
| #151 | `tests/issue-151-pdf.py` (lähteet ja oikea PDF) | `generointi`, `pdf` |
| #164 | `tests/e2e/soinnut-kokonaisuudet.spec.ts` (Arvaa ja tunnistus), `ydinopinnot-scroll.spec.ts` | `chromium`, `webkit` |
| B1–B3 (#214) | `aihesivut.spec.ts`, `otelautaopas-beta.spec.ts` | `chromium` |
| B4 (#216) | `practice.spec.ts`, äänikortin ja otelaudan nauha-alueet | `chromium`, `webkit` |
| B5–B6 (#215) | `song-d2.spec.ts` ja lukittu viite `d2-audio-reference.json` | `chromium` (testit vaativat Chromiumin CDP:n) |
| #218 | `tests/riffikaiku-pipeline.test.ts` | `staattinen` (aina) |
| #219 | `otelauta-ydinopinnot` :540 ja :607, `otelautaopas-beta` :282-jako, `practice` :209, :486 ja :639 sekä kaksoispainallus | `chromium`; `otelauta-ydinopinnot` ja `practice` myös `webkit` |
