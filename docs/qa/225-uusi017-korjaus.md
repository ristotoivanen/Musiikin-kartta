# #225 / UUSI-01.7 · Tallennuseheyden käyttöliittymän viimeistely (SIM-225.2:n S2-01–S2-04)

**Tila 8.12.2026:** toteutettu ja testattu paikallisesti (Chromium, macOS-WebKit, iOS 27.2 -simulaattorin MobileSafari).
Tallentaja `shared/storage-writes.ts` on ennallaan (blob `d110bc7b` A:ssa, #244:ssä ja B:ssä). Ei tallennusprotokollan
muutosta. Ei yhdistetty eikä julkaistu. GitHub Actions -näyttö puuttuu, kunnes omistaja hyväksyy pushin ja regressioajon.

Lähteet: SIM-225.2-raportti `docs/qa/225-sim2/README.md` (Draft PR #251, `qa/225-sim2-uusi016` `cd092a1a`), UUSI-01.6:n
korjausraportti `docs/qa/225-uusi016-korjaus.md` ja tallennuseheyden kuvaus `docs/qa/225-tallennuseheys.md`.

Merkinnät: **todennettu** = ajettu ja tulos tallennettu; **simulaattori** = iOS 27.2 -simulaattorin oikea MobileSafari, ei
fyysinen laite; **keinotekoinen** = koukun tai testin aiheuttama virhe; **EI TESTATTU** = ei ajettu.

## 1. Versiot

| | Lähtö | UUSI-01.7 koodi (1) | UUSI-01.7 jatkokorjaus (2) |
| --- | --- | --- | --- |
| A (#243, `codex/225-storage-reliability-a`) | `68b5baca` | `cb1a6e83` | `93a50d4f` (puu `a5688114`) |
| #244 (`codex/225-storage-reliability-b`) | `04dbbdc6` | `12fbfb16` | `af520efa` (puu `e687ec5f`) |
| B (`claude/225-uusi01-5-b-candidate`) | `90554611` | `7d316022` | `844617cd` (puu `07456e94`) |

Tämä raportti on kolmas, pelkkä dokumentaatiocommit. Lopulliset HEADit, puut ja manifestit kirjataan #225:een, koska
manifestiin kirjautuu commit. Raportticommit ei muuta julkaisun tiedostoja (tarkistettu manifestien `tiedostot`-vertailulla).

Muutetut tiedostot (samat kaikissa kolmessa; Riffikaiun `riffikaiku/main.tsx` ennallaan):
`harjoittelija/Progress.tsx`, `harjoittelija/storage.ts` (vain lippu `evidenceRead`), `shared/StorageEvidence.tsx`
(S2-04), `tests/tallennusilmoitukset.test.ts` (uusi), `tests/e2e/tallennuseheys-ui.spec.ts`, `docs/qa/225-tallennuseheys.md`
sekä uudelleen rakennetut bundlet `assets/harjoittelija/app.js(.map)`, `assets/riffikaiku/app.js(.map)` ja niiden
`?v=`-viitteet. Bundlet ovat toistettavia: muuttamattoman lähtö-HEADin `npm run build` ei muuta Git-puuta (A ja B tarkistettu).

## 2. Korjaukset

### S2-01 – vanha *peili odottaa* -ilmoitus

Nollauksen ilmoitus lasketaan nyt luetusta tallennustilasta (`clearNote`). *Peili odottaa* -teksti näkyy, kunnes
yhteensopivuuskopio on luettu ajantasaiseksi (`evidenceRead` ja `mirror === 'ajantasainen'`): painikkeella *Tarkista
selaintallennus uudelleen* tai seuraavassa onnistuneessa tallennuksessa. Sen jälkeen teksti on: ”Harjoitustulokset
poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.” Virheluokka poistuu. Jos vika jatkuu, ilmoitus pysyy.

### S2-02 – tuntemattoman tallennusversion kopio

Tallentaja tallettaa tuntemattoman peilin uudelleen kopioksi heti nollauksen jälkeen, jos sama tuntematon versio on yhä
selaimessa. Tätä ei muutettu. Korjaus on sovellustasolla:

| Vaatimus | Toteutus |
| --- | --- |
| Käyttäjä ymmärtää, miksi kopio säilyy | Vahvistusikkuna: ”Selaimen yhteensopivuuskopiossa on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen …”. Nollauksen jälkeen: ”Tuntemattoman tallennusversion kopio on yhä tallessa, koska selaimen yhteensopivuuskopiossa on edelleen sama tuntematon versio.” |
| Kopion voi ladata ennen poistoa | *Lataa eriävät kopiot* ennallaan; ikkuna neuvoo lataamaan ennen vahvistusta. |
| Toimiva poistoreitti | ”valitse ensin Korvaa yhteensopivuuskopio (tai Korvaa tuntematon tallenne) ja sitten Poista harjoitustulokset” – ikkunassa, nollauksen ilmoituksessa ja kopion selitystekstissä. |
| Tulosten puuttuminen ei estä reittiä | *Poista harjoitustulokset* on käytössä myös ilman tuloksia, kun tallessa on tuntemattoman version kopio, jonka lähde ei ole enää selaimessa. Ikkuna: ”Harjoitustuloksia ei ole. Poistetaanko tallessa oleva tuntemattoman tallennusversion kopio tästä selaimesta?” Kun lähde on yhä selaimessa, painike pysyy pois käytöstä, koska poisto ei onnistuisi. |
| Poistoa ei ilmoiteta ilman varmennusta | ”Myös tuntemattoman tallennusversion kopio poistettiin.” vain, kun kopiot on luettu nollauksen jälkeen IndexedDB:stä (`ProgressStore.evidenceRead`) ja niitä ei ole. Jos julkaisu epäonnistui: ”… kopion poistoa ei voitu vielä tarkistaa.” |

Jos peilissä on tuntematon versio ja tallessa on lisäksi *eri* tuntemattoman version kopioita, ikkuna kertoo niiden
poistosta erikseen (tiivistevertailu), koska nollaus poistaa ne.

**Jatkokorjaus (2), löytyi iOS-uusinnassa:** korvauksen jälkeen nollauksen ilmoitus väitti yhä tuntemattoman version
olevan yhteensopivuuskopiossa (sama virheluokka kuin S2-01). Säilyneen kopion ilmoitus seuraa nyt tilaa, kunnes kopio
poistuu: ”Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset
tai ladata sen …”. Lisäksi kopion poisto-ohjetta lyhennettiin, koska korvausikkuna vieri iPhone 16 Pron näytöllä
(`kuvat/B1-S2-04-korvausikkuna-vierii.jpg` → `B2-S2-04-korvausikkuna-mahtuu.jpg`).

**Protokollavaihtoehdot (ei toteutettu, omistajan päätös, jos sovellustaso ei riitä):** (a) nollaus korvaisi
tuntemattoman peilin samalla kertaa (yhdistää *Korvaa* ja *Poista* yhdeksi vahvistukseksi; muuttaa tallentajan
`forget`-sääntöä); (b) erillinen *Poista tuntemattoman version kopio* ilman nollausta (uusi `forgetKept`-poikkeus, kumoaa
UUSI-01.5:n rajauksen); (c) tuntemattoman peilin tiiviste kirjattaisiin nollauksessa `known`-listaan (peili korjattaisiin
myöhemmin ilman vahvistusta – ristiriidassa UUSI-01.5:n periaatteen kanssa). Sovellustason reitti täyttää toimeksiannon
ehdot ilman näitä.

### S2-03 – selaimen painikenimet

Nollausikkunan ohje ei nimeä selaimen painikkeita: ”Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin
painikkeella Lataa eriävät kopiot.” (iOS:ssä painikkeet ovat *Kumoa* ja *OK*, muualla *Peruuta*/*Cancel*.)

### S2-04 – sijamuoto

”Korvataanko tuntemattoman version sisältävä **yhteensopivuuskopio** / **tallenne** (…)?” – passiivin objekti
nominatiivissa. Koskee Kitaraharjoittelijaa, Riffikaiku-peliä ja Riffiharjoitusta (B) jaetun `StorageEvidence`-osan kautta.

## 3. Testit ja tulokset

### 3.1 Yksikkö- ja käyttöliittymäregressiot (todennettu, paikallinen – ei GitHub Actions -näyttöä)

Ympäristö: macOS 27.2.1 Apple Silicon, Node 22.23.4, Vitest 5.1.0, Playwright 1.56.1 (Chromium 141.0.7390.37, WebKit 26.0).

| Koe | A | #244 | B |
| --- | --- | --- | --- |
| `tests/tallennusilmoitukset.test.ts` (uusi, 9) + `tests/storage.test.ts` (22) | 31/31 | 31/31 | 31/31 |
| `tallennuseheys-ui.spec.ts` (14 = 7 × 2 projektia) | 14/14 desktop + phone-webkit (A-julkaisukonfiguraatio) | 14/14 Chromium, 14/14 WebKit | 14/14 Chromium, 14/14 WebKit |

Uudet ja muutetut e2e-kohdat: S2-01 kiintiötestin jatko (ilmoitus vaihtuu, ei virheluokkaa); **S2-01-negatiivinen
kontrolli** (vika jatkuu → ilmoitus ja Tarkista-painike pysyvät); S2-02 kokonaan uusi testi (peili tuntematon → ikkuna ei
lupaa poistoa, lataus, nollaus säilyttää kopion ja kertoo syyn, painike pois käytöstä, korvaus → ilmoitus päivittyy →
poisto ilman tuloksia → kopio poistettu, IndexedDB `kept` tyhjä); Y2:ssa S2-03 (ei *Peruuta*/*Kumoa*) ja S2-04; Y3:ssa
Riffikaiun S2-04.

**Negatiivinen kontrolli korjaamattomalla A:lla (`68b5baca`):** sama spec A:n vanhalla julkaisulla → 8 kaatui, 6 läpi.
Kaatuneet ovat täsmälleen S2-01-jatko (”… ei voitu vielä päivittää” jäi), S2-02 (uusi teksti puuttui), Y2 (S2-04
”yhteensopivuuskopion”) ja Y3 (S2-04 ”tallenteen”) molemmissa projekteissa. Läpi menivät Y1:n kaksi muuta koetta ja S2-01:n
negatiivinen kontrolli, joiden käytös ei muuttunut.

### 3.2 SIM-225.2:n toistettavat kokeet (`docs/qa/225-sim2/skriptit/havainnot.mjs`, Chromium ja WebKit)

| Koe | Ennen (A `68b5baca`, B `90554611`) | Jälkeen (UUSI-01.7 koodit 1 ja 2, sama tulos) |
| --- | --- | --- |
| S2-01 | toistuu | **ei toistu**: ”Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.” |
| S2-02a | toistuu (kopio jäi, ikkuna lupasi poiston) | kopio jää edelleen (tallentaja ennallaan), mutta `vahvistusikkunaLupasiPoiston: false`; reitti testattu e2e:ssä ja iOS:ssä |
| S2-02b | ei toistu (dokumentoitu *Hylatty*) | sama |
| S2-04 | toistuu | **ei toistu** |
| Näyttökoot 320/375/768 px ja 200 % teksti | ei vaakavieritystä | sama (yksi 0 × 0 px piilopainike Chromiumissa kuten ennen) |

### 3.3 iOS Safari -simulaattori (todennettu, simulaattori)

iPhone 16 Pro – SIM2 225 tallennus, iOS 27.2, MobileSafari 27.2; tuotantoa jäljittelevä palvelin
(`scripts/qa/ios-safari/palvelin-tuotanto.py`, `max-age=14400`, 308, ETag) ja SIM-225.2:n Web Inspector -koukku. Oma
origin (`localhost:8791`). Tulokset `225-uusi017/ios-tulokset.jsonl`, kuvat `225-uusi017/kuvat/`.

| Koe | B (koodi 1) | B (koodi 2) | A (koodi 2) |
| --- | --- | --- | --- |
| S2-01: kiintiövirhe (keinotekoinen) nollauksessa → vian poisto → *Tarkista* | PASS: ilmoitus päivittyi, painike poistui, peili 0 tulosta | PASS | PASS |
| S2-02/S2-03: iOS:n oma nollausikkuna, peili tuntematon (oikeat napautukset) | PASS: ei poistolupausta, syy ja reitti, ei *Peruuta*; **Kumoa** säilytti tuloksen ja kopion; **OK** nollasi tulokset, kopio jäi ja ilmoitus kertoi syyn; painike pois käytöstä | PASS (skriptattu vahvistus) | PASS (skriptattu) |
| S2-02: *Korvaa yhteensopivuuskopio* (iOS-ikkuna, OK) → ilmoitus | ilmoitus jäi vanhaksi (→ jatkokorjaus 2) | PASS: ”… kopio on yhä tallessa. Voit poistaa sen …” | PASS |
| S2-02: poisto ilman tuloksia (iOS-ikkuna, OK) | PASS: ”Harjoitustuloksia ei ole. Poistetaanko …”; kopio poistettu, IndexedDB `kept` tyhjä, peili = vahvistettu | PASS | PASS |
| S2-04: Kitaraharjoittelijan korvausikkuna | PASS (vieri, → jatkokorjaus 2) | PASS, mahtuu näyttöön | PASS |
| S2-04: Riffikaiun korvausikkuna | – | PASS: ”… sisältävä tallenne (Riffikaiku-peli)?” | PASS: ”… sisältävä yhteensopivuuskopio (Riffikaiku)?” |

Huomio testiapurista: skenaarion `vastaa` voi napauttaa E-kysymyksessä väärää avointa kieltä ennen oikeaa (”Tuo on ohut
E-kieli”), jolloin vastausta ei tallennu. Tämä selitti yhden puuttuvan tuloksen eikä ole sovelluksen vika; kokeet
toistettiin, kunnes palaute oli *Oikein*.

### 3.4 Julkaisukokeet ja täysi regressio (todennettu, paikallinen)

Ajettu koodi 2:lla (A `93a50d4f`, #244 `af520efa`, B `844617cd`). Julkaisukokeet A:n työkaluilla (`tools/julkaisu/`)
julkaisuihin H (`68b8a772`, SIM-225.2:n `git archive`), A koodi 2 ja B koodi 2.

| Koe | Chromium | WebKit |
| --- | --- | --- |
| `koesta-poisto-ja-nollaus.mjs H A B` (V-poisto, E3-K, E3-K-kiintiö, E3-K-lukuvirhe, SIGKILL) | pass, exit 0 | pass, exit 0 |
| `koesta-keskeytys.mjs A B` | pass, exit 0 | pass, exit 0 |
| `koesta-kuittaus.mjs A B` | 18/18 läpi | 18/18 läpi |
| `tarkista-yhteensopivuus.mjs A B … H` (H→A→B; A→B→A→B) | läpi | läpi |
| `havainnot.mjs` koodi 2 (A ja B) | S2-01 ja S2-04 eivät toistu; S2-02a ikkuna ei lupaa poistoa; näyttökoot kunnossa | sama |

| Ajo | A | #244 | B |
| --- | --- | --- | --- |
| `npm run check` (lint, Vitest, build) | läpi (Vitest 497/497); build ei muuttanut Git-puuta | läpi (928/928); puu ennallaan | läpi (928/928); puu ennallaan |
| Playwright Chromium, desktop + phone (koko joukko) | A-julkaisukonfiguraatio: 330 läpi, 7 ohitettu, 0 kaatui | 1682 läpi, 50 ohitettu, **2 kaatui** | 1681 läpi, 50 ohitettu, **3 kaatui** |
| Playwright `regressio-webkit` (koko joukko, 3 rinnakkaista) | – | 1186 läpi, 31 ohitettu, **9 kaatui** | 1173 läpi, 30 ohitettu, **23 kaatui** |

**Kaatumisten luokittelu (uusinta yhdellä työntekijällä, uusi B `844617cd` ja korjaamaton B `90554611`):**

- **WebKit, 9 deterministististä, olemassa jo ennen muutosta:** `intervallimuisti:671`, `osiot:191/385/418`,
  `otelauta-ydinopinnot:170`, `riffikaiku:185` (desktop ja/tai phone). Kaikki näppäimistö- ja Tab-kokeita. Ne kaatuvat
  samoina korjaamattomalla B:llä, ja macOS-WebKitin Tab-käytös on tunnettu paikallinen ero (korjaamattoman B:n CI-ajossa 47893813134 Linux-WebKit-portti
  meni läpi). Eivät koske muutettuja tiedostoja.
- **WebKit, 14 kuormasta johtuvaa:** B:n täyden ajon muut kaatumiset (mm. `soinnut-kokonaisuudet`, `song-chords`,
  `storage-writes:558`, `vakautus-225:243`) menivät läpi uusinnassa sekä uudella että korjaamattomalla B:llä.
- **Chromium, 2 satunnaista, olemassa jo ennen muutosta:** `storage-writes:233` (UUSI-01.4, saman välilehden jono, Web Locks
  päällä; tunnettu epävakaa) ja `practice:117` (vihjeiden vähentäminen). Uusinnassa kumpikin kaatui vuorollaan
  korjaamattomalla tai uudella B:llä (1/6 kummallakin), joten kaatuminen ei johdu UUSI-01.7:stä.

Tulos: ei UUSI-01.7:n aiheuttamaa regressiota paikallisissa ajoissa. Firefox puuttuu (kohta 5).

## 4. Julkaisut ja manifestit

Kokoaja `tools/julkaisu/kokoa-julkaisu.py --revision HEAD --profiili tuotanto` (molempien omat työkalut):

| Julkaisu | Commit | Manifestin SHA-256 |
| --- | --- | --- |
| A koodi 1 | `cb1a6e83` | `3cc9d177095b704a7d94b58e11be1e2a27f0d8f46251195b1d8bd8708af5fa7b` |
| B koodi 1 | `7d316022` | `1f12044ac3d70b9bdc3b361bedf88238f241a5fb75e7bbc48893c5307aad4ad4` |
| A koodi 2 | `93a50d4f` | `72bb4c96e954402367566402bbbfcb2294b56d684a1d1b8f3a1fee7ef65cad44` |
| B koodi 2 | `844617cd` | `ccb51dc8935059ef6ad0c8fc2acb2a76e555b85e0507b9233cd7b674b67da469` |

Lopulliset manifestit (raportticommit) kirjataan #225:een. #244:llä ei ole omaa julkaisuprofiilia tässä kokeessa (B
sisältää #244:n muutokset); sen bundlet ja testit tarkistettiin erikseen.

## 5. Testaamatta ja rajoitukset

- **GitHub Actions:** ei ajettu (push odottaa omistajan lupaa). Paikallista näyttöä ei merkitä CI-näytöksi.
- **Firefox:** Playwrightin Firefox ei käynnisty Claude Coden hiekkalaatikossa (UUSI-01.5/01.6). Firefox-näyttö tulee
  vain CI:n beta-regressiosta.
- **Fyysinen iPhone ja Android:** EI TESTATTU. Erityisesti iOS:n oman vahvistusikkunan pituus pienemmällä näytöllä
  (iPhone SE) ja Androidin Chrome-ikkuna.
- **Ruudunlukija:** ilmoitukset ovat `role="status"`-elementeissä kuten ennen; VoiceOver-lukua EI TESTATTU.
- Muut sovellukset (Riffikaiku, Ensikeikka) eivät muuttuneet toiminnallisesti; vain jaettu korvausikkunan teksti (S2-04).

## 6. Omistajan päätökset

1. Hyväksytäänkö S2-02:n sovellustason ratkaisu (korvaa ensin, sitten poista; poisto käytössä ilman tuloksia), vai
   halutaanko jokin kohdan 2 protokollavaihtoehdoista erillisenä tehtävänä?
2. Lupa pushata A, #244 ja B sekä ajaa lopullisen B-ehdokkaan beta-regressio (yksi ajo).
3. Riippumaton loppukatselmointi (ei Claude).
