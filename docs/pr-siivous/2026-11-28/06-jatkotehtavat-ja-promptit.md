# Kymmenen tärkeintä jatkotyötä ja toteutuspromptit 28.11.2026

Ehdotus. Prioriteetit ja luvat ratkaistaan [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54):ssä. Työmäärä: **S** alle puoli päivää, **M** 1–2 päivää, **L** yli 2 päivää agenttityötä.

## Yhteenveto

| # | Työ | Koko | Riski | Itsenäinen agenttityö | Omistajaa tarvitaan |
| --- | --- | --- | --- | --- | --- |
| 1 | [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) betaan, [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n sovitus ja CI | S | Pieni | Kyllä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218):n yhdistämisen jälkeen | Kaksi yhdistämislupaa |
| 2 | D2 ja kaksoispainallus mainiin (Draft-PR) | M | Keskitaso | **Kyllä** | iPhone- ja Android-koe, tuotanto-GO |
| 3 | Pysyvä beta-regressio-CI ja bundlejen eheys | M | Pieni | **Kyllä** | CI-portin hyväksyntä |
| 4 | iOS-äänen kestävyys kaikilla sivuilla | M | Keskitaso | **Kyllä** toteutus ja simulaattori | Fyysinen iPhone |
| 5 | [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210) kaksoisnapautuszoom | S | Pieni | Kyllä [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen | iPhone-koe |
| 6 | Kappaleharjoittelijan mobiilikorjaukset ([#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):stä) | M | Pieni | **Kyllä** | Ulkoasun hyväksyntä, iPhone-koe |
| 7 | Tuotantohygienia: 404, julkaistava hakemisto, PDF, perumissuunnitelma | M | Keskitaso | Osittain | Cloudflare-asetukset ja päätökset |
| 8 | Valitun sävelen ääni ([#43](https://github.com/ristotoivanen/Musiikin-kartta/issues/43), [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46)) | S | Pieni | **Kyllä** | Kuuntelu |
| 9 | H/B-historia vain Kitaran perusteisiin ([#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110)) | S | Pieni | Kyllä vahvistuksen jälkeen | Linjauksen vahvistus |
| 10 | Riffikaiun viimeistely ([#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75), [#81](https://github.com/ristotoivanen/Musiikin-kartta/pull/81), [#89](https://github.com/ristotoivanen/Musiikin-kartta/issues/89)) | M | Pieni | Kyllä päätöksen jälkeen | Onko korvakuulo oletus? |

## Perustelut ja hyväksymiskriteerit

### 1. [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) betaan, [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n sovitus ja CI

- **Tavoite ja hyöty:** viides Ydinopintojen aihe betaan ja vakaa CI kaikille.
- **Riippuvuudet:** [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) ensin. Koeyhdistelmä 28.11. on läpi ([03](03-riippuvuus-ja-konfliktikartta.md)).
- **Riski:** pieni. Aiemmat punaiset johtuivat betasta, eivät Sävelkorvasta.
- **Hyväksymiskriteerit:** [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) betassa ja koonti vihreä ensimmäisellä yrityksellä; [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) sovitettu merge-commitilla; check, generointi, linkit, koko Chromium, WebKit, [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117) ja [#151](https://github.com/ristotoivanen/Musiikin-kartta/issues/151) vihreänä ilman retryjä; [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n toteutus- ja QA-tiedostot ennallaan.
- **Omistaja:** kaksi erillistä yhdistämislupaa. Fyysiset testit kuten [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):ssa.

### 2. D2 ja kaksoispainallus mainiin

- **Tavoite ja hyöty:** poistaa tuotannon vakavimman tunnetun vian, iPhonen kappaleharjoittelun mykistymisen ja raitojen katoamisen.
- **Riippuvuudet:** ei muuta betaa. [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) hyödyllinen ensin.
- **Riski:** keskitaso: iso soitinmuutos tuotantoon, mutta rajattu ja yhdellä revertillä peruttava.
- **Hyväksymiskriteerit:** prompti 1.
- **Omistaja:** fyysinen iPhone (A, B1–B7), Android-pikakoe, erillinen tuotanto-GO.

### 3. Pysyvä beta-regressio-CI ja bundlejen eheys

- **Tavoite ja hyöty:** jokainen PR betaan saa saman täyden tarkistuksen. Nyt jokainen työ kirjoittaa oman työnkulun, ja betan koonti ajaa vain osan testeistä. Poistaa 11 käyttämätöntä työnkulkua.
- **Riippuvuudet:** [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) (muuten portti on epävakaa).
- **Riski:** pieni koodille, kohtalainen CI-minuuteille (koko Chromium noin 24 min yhdellä runnerilla).
- **Hyväksymiskriteerit:** prompti 2.
- **Omistaja:** hyväksyy uuden CI-portin. Suunnitteluohje kieltää pakottavan portin lisäämisen dokumentaation sivussa, joten tämä on oma päätöksensä.

### 4. iOS-äänen kestävyys kaikilla sivuilla

- **Tavoite ja hyöty:** sama äänikäyttäytyminen joka sivulla äänettömässä tilassa ja lukituksen jälkeen. Löydökset A1 ja A2 ([08](08-puuttuvat-hyodylliset-muutokset.md)).
- **Riippuvuudet:** ei sekoiteta [#132](https://github.com/ristotoivanen/Musiikin-kartta/issues/132)/#139-rajapintatyöhön. `melodia-ydinopinnot.js` mukaan vasta, kun [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) on betassa.
- **Riski:** keskitaso: monta soitinta, mutta muutos on käynnistyspolussa eikä ajoituksessa.
- **Hyväksymiskriteerit:** prompti 3.
- **Omistaja:** fyysinen iPhone äänettömässä tilassa ja lukituksen jälkeen. Ilman sitä ei saa väittää korjatuksi.

### 5. [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210) kaksoisnapautuszoom

- **Tavoite ja hyöty:** nopea napauttelu ei zoomaa Rytmissä, Soinnuissa eikä Otelaudassa. Nipistyszoom säilyy.
- **Riippuvuudet:** [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) betassa, jotta sääntö tulee kerralla yhteisiin tyyleihin.
- **Riski:** pieni, mutta koskee yhteistä CSS:ää ja versiotunnisteita kymmenillä sivuilla.
- **Hyväksymiskriteerit:** `touch-action: manipulation` kaikissa Ydinopintojen painikkeissa ja avausohjaimissa; viewport ennallaan; nipistyszoom, vieritys ja näppäimistö testattu; Chromium ja WebKit vihreänä; [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117) läpi.
- **Omistaja:** iPhone-koe.

### 6. Kappaleharjoittelijan mobiilikorjaukset

- **Tavoite ja hyöty:** soiva sointu ja Soita-painike samaan näkymään, luettava tahtinumero, kosketuskohteet. Löydökset A3–A6.
- **Riippuvuudet:** ei riippuvuuksia. Sulkee [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):n.
- **Riski:** pieni.
- **Hyväksymiskriteerit:** prompti 4.
- **Omistaja:** ulkoasun hyväksyntä esikatselusta ja iPhone-koe.

### 7. Tuotantohygienia

- **Tavoite ja hyöty:** virheellinen osoite näkyy virheenä, sisäiset dokumentit eivät kuulu julkaistuun sivustoon, PDF vastaa lähteitä ja peruminen on suunniteltu.
- **Riippuvuudet:** Cloudflare-projektin todelliset asetukset, joita repossa ei ole.
- **Riski:** keskitaso: julkaisuhakemiston muutos voi rikkoa esikatselut ja äänten Range-funktion.
- **Hyväksymiskriteerit:** `404.html` palauttaa 404:n ja ohjaa takaisin; puuttuva `.js` ei palauta HTML:ää 200:lla; `docs/`, `auditoinnit/` ja `tests/` eivät ole julkaistussa sivustossa; 206-vastaukset säilyvät; PDF rakennettu ja 71 sivua silmäilty; perumisohje kirjattu.
- **Omistaja:** Cloudflare-asetukset, julkaisurajauksen päätös, PDF:n silmäily.

### 8. Valitun sävelen ääni

- **Tavoite ja hyöty:** sävelen nimi, paikka ja ääni yhdistyvät. Pieni valmis koodi.
- **Riippuvuudet:** ennen mahdollista [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39)-poimintaa.
- **Riski:** pieni.
- **Hyväksymiskriteerit:** prompti 5.
- **Omistaja:** kuuntelu puhelimella.

### 9. H/B-historia vain Kitaran perusteisiin

- **Tavoite ja hyöty:** [#115](https://github.com/ristotoivanen/Musiikin-kartta/issues/115):n sisältölinjaus toteutuu. Yksi selitys, yksi paikka.
- **Riippuvuudet:** [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen (`aihesivut.spec.ts`).
- **Riski:** pieni. Säilytä `h-savelnimi`-ankkuri, `book/h-savelnimen-alkupera.html` ja [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117):n testit.
- **Hyväksymiskriteerit:** H-nimi vain Kitaran perusteissa ja lisäsivulla; `#b-ja-h` avaa suljetun osion; vanhat linkit toimivat; uuden 03-aiheen teksti tarkistettu.
- **Omistaja:** vahvistaa, että linjaus pätee myös teoriaoppaan osaan 2.

### 10. Riffikaiun viimeistely

- **Tavoite ja hyöty:** oma ja mallin sävel erottuvat, puhelimella oton aloitus pysyy näkyvissä, näkymä kevenee.
- **Riippuvuudet:** [#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75) → [#81](https://github.com/ristotoivanen/Musiikin-kartta/pull/81) → [#89](https://github.com/ristotoivanen/Musiikin-kartta/issues/89) samassa PR:ssä uudelleen toteutettuna.
- **Riski:** pieni.
- **Hyväksymiskriteerit:** lähteet poimittu ilman vanhoja bundleja; `riffikaiku.spec.ts` päivitetty; tallennus ja tähdet ennallaan; 320 ja 390 px.
- **Omistaja:** päättää, onko korvakuulo kotitreenien oletus.

## Kymmenen ulkopuolelle jätetyt ja miksi

Ensikeikan pino (L, kuulonvarainen hyväksyntä puuttuu), Asteikot- ja Kappaleet-aiheiden Ydinopinnot (L, sisältöpäätös [#115](https://github.com/ristotoivanen/Musiikin-kartta/issues/115):ssä), M2/M3-ääni (kuuntelu- ja oikeuspäätös), soitinäänipankin arkkitehtuuri ([#132](https://github.com/ristotoivanen/Musiikin-kartta/issues/132)), vaalea teema ([#124](https://github.com/ristotoivanen/Musiikin-kartta/issues/124)) ja iOS-raporttien arkistointi (S, hyödyllinen mutta ei kiireellinen).

---

# Toteutuspromptit

Viisi tärkeintä työtä, jotka agentti voi aloittaa heti ilman toista PR:ää tai päätöstä. Jokainen on tarkoitettu kopioitavaksi sellaisenaan.

## Prompti 1: D2-soitin rajattuna Draft-PR:nä mainiin

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: D2-kappalesoittimen ja kaksoispainalluskorjauksen rajattu tuotantoehdokas mainiin.

LUE ENSIN: CLAUDE.md/AGENTS.md, docs/suunnittelu/suunnittelu-ja-pr-katselmointi.md, issue #9, PR #181, #182, #185 ja #219 sekä docs/pr-siivous/2026-11-28/05-tuotantojulkaisun-valmius.md (PR #149). Tarkista live-SHA:t: main oli 68b8a772 ja beta f8cf3986 28.11.2026. Jos main on muuttunut, pysähdy ja raportoi.

TAVOITE: yksi Draft-PR mainiin, joka tuo betan D2-soittimen ja #219:n kaksoispainalluskorjauksen EIKÄ MITÄÄN muuta betasta.

RAJAUS
- Oma haara mainista ja oma työpuu. Älä käytä vanhaa haaraa kokeilu/issue9-d2-main-poiminta: siitä puuttuu PR #182.
- Lähteet betasta sellaisenaan: harjoittelija/SongJourney.tsx, songAudio.ts, chunkPlayer.ts, bufferPlayer.ts, contextClock.ts, downloadProgress.ts, DownloadProgressLine.tsx, mp3Layout.ts, progressiveLoad.ts.
- style.css: vain D2:n .song-load-säännöt. main.tsx: vain #219:n onClickCapture-muutos. Älä tuo teeman, otelaudan tai navigaation muutoksia.
- Testit: chunkPlayer, progressiveLoad, downloadProgress, contextClock, songAudio (yksikkö) ja song-d2*, song-start-readiness, kaksoispainallustesti (selain) sekä niiden fixturet ja tools/playwright-server.py. Neljä mainin testitiedostoa olettaa vanhan soittimen (song-chords, song-volume-scales, learning-paths, song-download: 43 virhettä kokeessa 28.11.); ota niistä betan ?soitin=vanha-sovitukset, mutta älä betan muita muutoksia. Sovita vain se, minkä mainin rakenne pakottaa, ja kirjaa jokainen poikkeama.
- README: vain soittimen osuus. Käännä npm run buildilla. Committaa assets/harjoittelija, sen THIRD-PARTY-NOTICES.txt ja kitaraharjoittelija.html:n ?v=. Palauta muut buildin muuttamat tiedostot (pelit/ensikeikka, riffikaiku).
- Älä muuta functions/-hakemistoa tai äänitiedostoja. Varmista, että ne ovat identtiset betan kanssa.

TARKISTA
1. git diff main...HEAD sisältää vain yllä olevat tiedostot. Liitä lista PR:ään.
2. npm run lint, tsc, npm test, npm run build, npm run check:song-audio.
3. Koko Playwright-sarja mainin testeillä: mikään aiemmin vihreä ei saa kaatua. Erota mainin vanhat viat ajamalla sama sarja muuttamattomalla mainilla.
4. Esikatselu: curl -H "Range: bytes=100-199" palauttaa 206 jokaiselle kuudelle MP3-raidalle. Molemmat versiot soivat, kelaus, looppi, mykistys ja Lataa MP3 toimivat.
5. iOS-simulaattori: käynnistys, tauko ja jatko, kelaus, versionvaihto, Koti-näyttö ja paluu. Kirjaa, ettei simulaattori todista laitetta.
6. Tallennusavaimet kappale-aanenvoimakkuus:v1 ja kappale-sointuvihjeet:v1 toimivat molempiin suuntiin.

ÄLÄ: yhdistä, julkaise, muuta betaa, poista haaroja tai pushaa mainiin. Cloudflaren main-haara julkaisee automaattisesti.

LUOVUTUS: Draft-PR, jossa on suunnitteluohjeen §9-runko, omistajan iPhone-testilista (docs/qa/issue9-d2-integraatio-2026-11-23/laitetesti.md A ja B1–B7), Android-pikakoe, savutestilista julkaisun jälkeen ja perumisohje (yksi revert). Raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN. Tuotanto-GO on omistajan erillinen päätös.
```

## Prompti 2: pysyvä beta-regressio-CI ja bundlejen eheys

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: yksi pysyvä regressiotyönkulku betaan kohdistuville PR:ille ja käännettyjen tiedostojen eheystarkistus.

LUE ENSIN: CLAUDE.md/AGENTS.md, suunnitteluohje, .github/workflows/*, package.json, playwright*.config.ts, docs/pr-siivous/2026-11-28/03-riippuvuus-ja-konfliktikartta.md (PR #149). Pohja beta. Edellytys: #218 on betassa; jos ei ole, tee työ valmiiksi Draftina ja kirjaa riippuvuus.

TAUSTA (tarkista itse): 15 työnkulusta 11 käynnistyy vain vanhoista haaroista. PR betaan saa Actions-tarkistuksia vain, jos polku osuu #117:ään, #151:een tai #164:ään. Betan koonti ajaa lintin, yksikkötestit, buildin ja osan selaintesteistä ja committaa vain assets/harjoittelija/ ja kitaraharjoittelija.html. pelit/ensikeikka-bundle ei synny lähteistä samana.

TEE
1. .github/workflows/beta-regressio.yml: pull_request betaan ja workflow_dispatch, concurrency per PR, permissions: contents: read. Työt:
   - static: npm ci, lint, typecheck, vitest, rakenna.py --tarkista, rakenna-osiot.py --tarkista, versioi-tyylit.mjs --tarkista, tarkista-linkit.py.
   - bundlet: npm run build ja git diff --exit-code lähteistä syntyville tiedostoille. Ratkaise ensin Ensikeikan poikkeama: rakenna bundle kerran Linuxissa ja committaa se tähän PR:ään. Jos tulos eroaa macOS:n ja Linuxin välillä, selvitä syy ja raportoi; älä peitä eroa poissulkemalla.
   - chromium: koko sarja desktop + phone 3–4 shardissa, ei retryjä, trace ja raportti artefakteiksi.
   - webkit: kohdennetut aihe-, UI- ja soitintestit (nykyiset webkit-konfiguraatiot yhdeksi projektiksi).
2. Pelkkä docs/-, reviews/- tai *.md-muutos: ohita raskaat työt niin, että tarkistus raportoi silti onnistuneen tilan (ei jumiin jäävää vaadittua tarkistusta).
3. Poista 11 vanhentunutta työnkulkua. Ennen poistoa: tee taulukko siitä, mitä kukin tarkistaa ja missä se jatkossa tarkistetaan. Mitään tarkistusta ei saa kadota. Säilytä #117, #151 ja #164 tai sulauta ne niin, että niiden testit ajetaan edelleen.
4. build-beta-trainer.yml: committaa myös muut bundlet, jos kohta 1 osoittaa ne toistettaviksi; muuten jätä ennalleen ja kirjaa päätösehdotus.

HYVÄKSYMINEN
- Muuttamattomalla betalla kaikki työt vihreitä kaksi kertaa peräkkäin ilman retryjä.
- Kolme negatiivista koetta väliaikaisissa committeissa kaatuu oikeaan työhön: generoitu sivu käsin muutettu, bundle vanhentunut, yksi selaintesti rikottu. Palauta kokeet.
- Kirjaa kesto ja runner-minuutit per PR. Tavoite alle 25 min seinäkelloa.
- Ei sovelluskoodin, testiväitteiden, aikarajojen tai sisällön muutoksia.

ÄLÄ: muuta branch protection -asetuksia, yhdistä, pushaa betaan. Uusi portti on omistajan päätös; PR jää Draftiksi.

LUOVUTUS: Draft-PR, §9-runko, taulukko vanhoista ja uusista tarkistuksista, ajolinkit, raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN.
```

## Prompti 3: iOS-äänen kestävyys kaikilla sivuilla

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: yhtenäinen äänen käynnistys iOS:llä niille soittimille, joilta se puuttuu.

LUE ENSIN: CLAUDE.md/AGENTS.md, suunnitteluohje (AUDIO-1, AUDIO-2, MIC-1, DEVICE-1), issue #9, PR #35 (audioSession, iPhone-koe 13.11.), PR #92 (lukituksen mykistys, iPhone-koe 17.11.), harjoittelija/contextClock.ts ja SongJourney.tsx, docs/pr-siivous/2026-11-28/08-puuttuvat-hyodylliset-muutokset.md A1 ja A2 (PR #149). Pohja beta, oma haara ja työpuu.

ONGELMA 1: navigator.audioSession.type = 'playback' puuttuu soittimilta assets/otelauta-ydinopinnot.js, assets/korvatreeni.js, assets/oktaavit.js, assets/perustaitojen-minitunnit.js, harjoittelija/audio.ts (ReferencePlayer, myös Riffikaiku) ja ensikeikka/audio.ts.
ONGELMA 2: lukituksen jälkeen iOS voi jättää AudioContextin tilaan running, vaikka currentTime ei etene. Vain D2 tunnistaa tämän. Muut soittimet näyttävät soivan mutta ovat mykkiä.

RAJAUS
- Ei uutta äänimoottoria, ei ajoituksen, äänten, tasojen tai sisällön muutoksia, ei #132/#139-rajapintaa, ei D2:n muutoksia.
- Yksi pieni jaettu apuri kummallekin maailmalle: assets/-sivuille tavallinen JS-moduuli, TypeScriptille contextClock.ts:n uudelleenkäyttö. Jos jakaminen vaatisi rakenteen muutoksen, tee pienin paikallinen muutos ja perustele.
- Mikrofonia käyttävät sivut (Riffikaiku, viritin, harjoittelijan mikrofonitilat): älä aseta playback-tyyppiä mikrofonin ollessa auki. Selvitä nykyinen tila (micInput.ts) ja raportoi, muuta vain jos oikea tyyppi on varma.
- assets/melodia-ydinopinnot.js mukaan vain, jos #178 on betassa.

TEE
1. Inventaario: taulukko jokaisesta AudioContextin luontipaikasta, sen käynnistyspolusta, audioSession-asetuksesta, pysäytyksestä (visibilitychange, pagehide) ja toipumisesta.
2. Toisto testeillä ennen korjausta: valekonteksti, jonka tila on running mutta kello ei etene (kokeessa 28.11. Sävelnimet, Sointupaja, Rytmi ja Sävelverkko näyttivät soivan eivätkä yrittäneet palautusta). Testin pitää kaatua nykyisessä koodissa.
3. Korjaus: audioSession käyttäjäeleen aikana ennen odotuksia; ennen soittoa havaittu pysähdys → suspend() ja resume(), yksi palautus kerrallaan, aikaraja; epäonnistuessa ymmärrettävä viesti ja uusi konteksti seuraavasta painalluksesta. Ei automaattista toistoa.
4. Yksikkö- ja selaintestit joka korjatulle soittimelle: tavallinen käynnistys ennallaan, pysähtynyt kello, epäonnistunut palautus, nopeat painallukset, kortin sulku ja sivun piilotus palautuksen aikana.

TARKISTA: npm run check, rakenna.py --tarkista, koko Chromium, kohdennettu WebKit, #117. iOS-simulaattorissa Koti-näyttö ja paluu sekä lukitus jokaisella korjatulla sivulla. Aja sama simulaattorikoe betan versiolla vertailuksi.

ÄLÄ VÄITÄ KORJATUKSI ilman fyysistä laitetta: äänetön kytkin ja lukituksen mykistys eivät toistu simulaattorissa. Kirjoita omistajalle enintään 10 kohdan iPhone-testilista (laite, iOS, sivu, kytkimen asento, odotus).

ÄLÄ: yhdistä tai julkaise. LUOVUTUS: Draft-PR, §9-runko, inventaariotaulukko, testinäyttö, laitetestilista, raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN.
```

## Prompti 4: kappaleharjoittelijan ja otelautojen mobiilikorjaukset

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: PR #37:n yhä puuttuvat mobiilikorjaukset nykyiseen betaan.

LUE ENSIN: CLAUDE.md/AGENTS.md, suunnitteluohje (A11Y-4, A11Y-5, A11Y-6, A11Y-7), PR #37, docs/pr-siivous/2026-11-28/08-puuttuvat-hyodylliset-muutokset.md A3–A6 (PR #149). Pohja beta, oma haara ja työpuu. Älä yhdistä PR #37:n haaraa: siinä on 22 konfliktitiedostoa ja vanhentuneita osia (vaalea teema, vanha otelauta).

LÄHTÖMITTAUS betassa f8cf3986 (toista ja kirjaa ennen muutoksia, Chromium-emulaatio):
- Soivan tahdin numeron kontrasti 3,15:1 (tausta rgb(75,47,214), teksti rgb(168,159,196)).
- Kappale 390×844: Soita-painikkeen ja .song-now-next-rivin etäisyys 941 px; 320×568: 1064 px; 844×390: 582 px. Kelausliukusäädin 16 px korkea.
- Tunnista sointu -lauta 355 px leveä, 390 px:n näkymässä näkyy 3/4 saraketta.
- 844×390: otelauta 349 px korkea, päävalikon linkit 40 px.

TEE
1. K3: soivan tahdin numero, pienteksti ja sointu vähintään 4,5:1 käytössä olevassa tummassa teemassa.
2. K4 (SongChordChart.tsx, style.css): soiva ja seuraava sointu ennen asetuksia; harjoituskartan asetukset avattavaan osaan, joka on puhelimessa aluksi suljettu ja leveällä näytöllä auki. Asetusten tila, piilotustasot, Täydet/Power-valinta, sanoitus ja tallennus toimivat ennallaan. Kelaus- ja äänenvoimakkuussäätimelle 44 px:n kosketusala.
3. K5: matalassa vaakanäytössä tiiviimpi otsikko ja vaihevalinta; pelkkää mallisoittoa näyttävä lauta matalammaksi. Vastattavien ruutujen 46 px säilyy.
4. K7: päävalikon ja alavalikon linkit vähintään 44 px kosketuslaitteella myös leveässä näkymässä.
5. K2: Tunnista sointu -lauta mahtuu 360 px:n näkymään käyttämällä #187:n yhteistä kielisaraketta. Musiikillinen sisältö, sävelet ja sormitukset ennallaan.
6. Älä koske: D2-soitin, songChart-data, NoteJourney, LearningPaths, teeman valinta (#124), #38/#39:n sisältö.

TESTIT: päivitä responsive.spec.ts ja song-chords.spec.ts vain muuttuneen rakenteen osalta; lisää kontrasti-, etäisyys- ja kosketusalatestit, joiden pitää kaatua betan CSS:llä. npm run check, koko Chromium (desktop + phone), WebKit kohdennettuna, 320/360/390 px ja 844×390, 100 % ja 200 %, näppäimistö ja fokus, ruudunlukijan nimet saavutettavuuspuusta. Käännä npm run buildilla ja committaa assets/harjoittelija sekä ?v=; palauta muut buildin muutokset.

HYVÄKSYMINEN: Soita-painike ja soiva sointu näkyvät yhtä aikaa 390×844:ssä; kontrastit ≥ 4,5:1; ei uutta vaakavieritystä; kaikki vanhat testit vihreitä ilman retryjä; ennen–jälkeen-taulukko ja kuvakaappaukset PR:ssä.

ÄLÄ: yhdistä tai julkaise. LUOVUTUS: Draft-PR, §9-runko, mittaustaulukko, omistajan iPhone-testilista (kosketustarkkuus, vaaka-asento, liukusäädin), raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN. Ehdota #37:n sulkemista, älä sulje.
```

## Prompti 5: valitun sävelen ääni Etsi sävelet -harjoituksessa

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: issue #43 nykyiseen betaan PR #46:n pohjalta.

LUE ENSIN: CLAUDE.md/AGENTS.md, suunnitteluohje (AUDIO-1, PED-1, PED-2), issue #43, PR #46, harjoittelija/NoteJourney.tsx, audio.ts, Board.tsx ja README.md. Pohja beta, oma haara ja työpuu. Älä yhdistä PR #46:n haaraa: koeyhdistys 28.11.2026 ei mennyt tyyppitarkistuksesta läpi (tests/e2e/note-journey-audio.spec.ts rivit 8, 47 ja 78), joten betan build kaatuisi. Testejä ei ole koskaan ajettu.

TEE
1. NoteJourney.tsx: jokainen otelaudan painallus soittaa juuri valitun kieli+nauha-paikan sävelen nykyisellä ReferencePlayerillä, myös väärästä ja jo löydetystä paikasta. Uusi painallus katkaisee edellisen. Seuraava sävel, alusta aloitus, näkymästä poistuminen ja sivun piilotus pysäyttävät äänen. Äänivirhe näkyy tekstinä eikä estä tehtävää. Ei mikrofonilupaa.
2. Arvioi äänen pituus: 0,7 s:n mallisävel nopeassa etsinnässä. Säilytä nykyinen sointi; jos pituus häiritsee, ehdota eikä muuta yhteistä soitinta.
3. Tarkista yhteensopivuus #187:n laudan (vapaat kielet otsikkosolussa) ja #219:n kaksoispainallussuojan kanssa.
4. Laskenta, vihjeet, palaute, järjestys ja tallennus ennallaan. Ei automaattista siirtymistä.
5. README: korvaa väite "Äänentoistoa ei käytetä" todellisella toiminnalla.
6. Tuo PR #46:n testi korjattuna (kolme tyyppivirhettä; loppuodotus 'Mitä haluat harjoitella?' on väärä, koska paluu vie Sävelkorva ja otelauta -valikkoon) ja lisää: vapaan kielen paikka, oktaaviero, väärä paikka, nopeat painallukset, poistuminen, äänivirhe, näppäimistö ja kosketus. Testien pitää kaatua betan koodilla.
7. Älä tuo reviews/2026-11-14-jatkokehityspaatokset.md-tiedostoa, ellei omistaja pyydä.

TARKISTA: npm run check, learning-paths, practice, responsive ja uusi spec Chromiumissa ja WebKitissä, sitten koko Chromium. Käännä npm run buildilla, committaa assets/harjoittelija ja ?v=, palauta muut buildin muutokset.

ÄLÄ: muuta audio.ts:ää, Board.tsx:ää tai muita polkuja; älä yhdistä tai julkaise. Ilmoita, että #39 muuttaa samaa tiedostoa ja konfliktoi.

LUOVUTUS: Draft-PR, §9-runko, omistajan kuuntelulista (puhelimen kaiutin ja kuulokkeet, oktaavierot, nopea etsintä), raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN. Ehdota #46:n sulkemista korvattuna ja #43:n sulkemista yhdistämisen jälkeen.
```

## Ehdollinen prompti: [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n sovitus (käytä vasta, kun [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) on betassa)

```text
Repository: ristotoivanen/Musiikin-kartta. Työ: PR #178 (claude/116-savelkorva-ydinopinnot, HEAD 34fa0b7a) ajantasaiseen betaan ja oma CI. Edellytys: #218 on yhdistetty ja betan koonti vihreä; muuten pysähdy.

Lue PR #178:n arkistointimuistio ja docs/pr-siivous/2026-11-28/03-riippuvuus-ja-konfliktikartta.md (PR #149). Koeyhdistelmä 28.11. (beta f8cf3986 + #218 + #220 + #221 + #178) oli läpi: Vitest 927/927, Chromium 1551/0/53, generaattori ja linkit puhtaat.

Tee yksi merge-commit betasta haaraan (ei rebasea, ei force-pushia). Aja generaattori ja osiot --tarkista-tilassa; jos tiedostoja syntyy, committaa vain generoidut tulosteet. Varmista blob-vertailulla, että Sävelkorvan toteutus-, testi- ja 84 QA-arkistotiedostoa ovat ennallaan ja että betan #219- ja #218-testit ovat identtisiä. Aja haaran oma QA-työnkulku: check, generointi, linkit, koko Chromium, WebKit, #117 ja #151. Ei retryjä, ei testimuutoksia. Jos jokin kaatuu, vertaa samaan testiin muuttamattomalla betalla ennen päätelmiä.

Ei ominaisuus-, sisältö- tai äänimuutoksia, ei uutta auditointia, ei yhdistämistä. Päivitä PR-kuvauksen kärki yhdellä kappaleella. Luovutus: raportti TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN ja omistajalle yksi kysymys: lupa yhdistää.
```
