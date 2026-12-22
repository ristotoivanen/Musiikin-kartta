# #225 / SIM-225.2 · UUSI-01.6:n tallennus- ja palautusvarmennus iOS Safarissa

**Tila 8.12.2026 (yötyö 7.–8.12.):** tutkimus, ei tuotantokoodia. Tallennusprotokolla (blob `d110bc7b`) kesti kaikki
simulaattorikokeet ilman tiedonmenetystä tai väärää kopiota. Löytyi neljä uutta käyttöliittymä- ja tekstihavaintoa
(S2-01–S2-04, P3–P4), ei P0–P2-vikoja. Fyysiset kokeet, Android ja Firefox puuttuvat. Mitään ei yhdistetty eikä julkaistu.

Lähde: [UUSI-01.6:n korjausraportti](https://github.com/ristotoivanen/Musiikin-kartta/blob/90554611841b585c2f1be2ed62e5ddd060400ad0/docs/qa/225-uusi016-korjaus.md),
[tallennuseheys](https://github.com/ristotoivanen/Musiikin-kartta/blob/90554611841b585c2f1be2ed62e5ddd060400ad0/docs/qa/225-tallennuseheys.md),
SIM-225-raportti (`docs/qa/225-sim/README.md`, #249) ja fyysinen pöytäkirja (#225 issuecomment-7442869740).

Merkinnät: **todennettu** = ajettu ja tulos tallennettu tähän hakemistoon; **simulaattori** = iOS 27.2 -simulaattorin oikea
MobileSafari, ei fyysinen laite; **keinotekoinen** = koukun tai testin aiheuttama virhe; **EI TESTATTU** = ei ajettu.

## 1. Testatut versiot ja julkaisut

| Tunnus | Commit | Git-puu | Julkaisu (tässä kokeessa) | Manifestin SHA-256 | Tallentajablob |
| --- | --- | --- | --- | --- | --- |
| H | `68b8a772ac228371744e32b7fbc84c500b073687` | `d39540c7` | `git archive` koko puusta (tuotanto julkaisee repon juuren ilman buildia), 261/261 tiedostoa = Git | – (H:ssa ei kokoajaa) | ei protokollaa |
| A (#243) | `68b5baca8a9b3a4f0118419456e6453f8e0f1897` | `14d197e0` | A:n oma `kokoa-julkaisu.py --profiili tuotanto`, 112 tiedostoa | `7b0e29b0dadede1ba7d60e048287cdcca52ff1443e4a1b5c0d7904471b424c59` (= UUSI-01.6:n kirjaama) | `d110bc7b` |
| #244 | `04dbbdc6f2e7955b0fee101d9ca9eefd9726b04c` | `7d8fb6dc` | ei koottu (B sisältää #244:n) | – | `d110bc7b` |
| B | `90554611841b585c2f1be2ed62e5ddd060400ad0` | `af175310` | B:n oma `kokoa-julkaisu.py --profiili tuotanto`, 307 tiedostoa | `5bbdb7054faaec5f2752cbf7947aa41ce211a877ac18987d159ac4cf8234a96a` | `d110bc7b` |
| SIM-225 | `e262c60ea3a58e6d05397cf27a6e503df133b428` | – | tämän haaran pohja (työkalut) | – | – |

**Julkaisujen eheys (todennettu):**
- A ja B tarkistettiin omalla `tarkista-julkaisu.py`:llä sellaisina kuin testipalvelin ne palveli: manifesti tavuittain
  sama, jokaisen tiedoston SHA-256 = Git, Functionin Range/If-Range/416/HEAD/latausotsake, julkaisuun kuulumattomat
  tiedostot eivät tule näkyviin → **HYVÄKSYTTY** molemmat (`tulokset/tarkistus-A.json`, `tarkistus-B.json`).
- Tallennusmoduuli bundlessa: A:n ja B:n `assets/harjoittelija/app.js` ja `assets/riffikaiku/app.js` sourcemapin
  `shared/storage-writes.ts`-lähde = blob `d110bc7b` kaikissa neljässä, ja julkaistut bundlet ovat tavuittain samat kuin
  Gitissä (`tulokset/blobit-ja-bundlet.json`).
- Ensikeikan tallennuskoodi `ensikeikka/progress.ts` on A:ssa ja B:ssä sama blob `8dd3cf67` (H: `1597a675`).

**Sama origin:** kaikki versiot palveltiin samasta osoitteesta `http://localhost:8786` kääntämällä palvelimen juurilinkkiä
(H → A → B → A → B). R5 käytti omaa originia `8788` ja Y-kokeet `8787`, `8789`, `8790`, jotta kokeet eivät sekoita
pääketjun tilaa.

**Tuotantoa jäljittelevä testipalvelin** (`scripts/qa/ios-safari/palvelin-tuotanto.py`, uusi): säännöt luettiin
tuotannon julkisista vastauksista 7.12.2026 – `*.html` → 308 päätteettömään osoitteeseen, HTML
`max-age=0, must-revalidate`, muut tiedostot `max-age=14400, must-revalidate` (#225 C-1), ETag/304, Pagesin SPA-paluu ja
äänifunktion Range-säännöt. SIM-7 käytti `no-cache`-palvelinta, joten se ei näyttänyt 4 tunnin välimuistin vaikutusta.
Cloudflaren reunavälimuistia ja Web Analyticsia ei jäljitelty.

**Testiprofiili:** erillinen, tätä koetta varten luotu ja tyhjennetty simulaattori *iPhone 16 Pro – SIM2 225 tallennus*
(UDID `954B1B00-…`, iOS 27.2, MobileSafari 27.2). Siinä ei ole omistajan selaintietoja; profiili tyhjennettiin
(`simctl erase`) ennen ketjua. Tuotannon kirjoittavaa tunnistetta ei käytetty eikä Cloudflareen koskettu.

## 2. B-regressio (GitHub Actions) ja WebKit 1/6

| Ajo | Tila | Näyttö |
| --- | --- | --- |
| [47893813134](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/47893813134) yritys 1 (B `90554611`) | WebKit 1/6 **cancelled** (30 min työraja), portti HYLÄTTY | Ei testivika: `playwright install --with-deps webkit` kesti 18.44–19.04 (19 min, apt-peilit). Testit alkoivat 19.04 ja olivat kohdassa 192/204 ilman virheitä, kun työ katkaistiin. |
| sama, yritys 2 (uusinta vain WebKit 1/6) | WebKit 1/6 **197 passed, 7 skipped (11,5 min)**, Selainraportti success, Beta-regressioportti (käsin) **LÄPI** | Asennus 31 s. **Huom.:** GitHub merkitsi yrityksen 2 ajotason tulokseksi `startup_failure` (päivitetty 19.18), vaikka kaikki työt valmistuivat onnistuneesti 19.29. Ristiriita on GitHubin puolella. |
| [47900011257](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/47900011257) (workflow_dispatch, B) | **queued** 19.19 UTC alkaen, 0 työtä vielä 22.17 UTC | githubstatus.com: kaikki järjestelmät toiminnassa. Ei odotettu, ei käynnistetty uusia ajoja. |

**Johtopäätös:** B:n regressioportin kaikki työt ovat GitHub Actionsissa läpäisseet (yritykset 1+2), mutta ajotason
tulos on `startup_failure` ja uusi ajo on jonossa. Paikallista näyttöä ei merkitty CI-näytöksi. Omistaja päättää,
riittääkö yrityksen 2 työtason näyttö vai ajetaanko 47900011257 loppuun. UUSI-01.6:n pysyvä luovutuskommentti
odottaa tätä päätöstä tai ajon valmistumista (kohta 9).

## 3. Tallennusten koko elinkaari iOS Safarissa (todennettu, simulaattori)

Toimet tehtiin sovelluksen omilla säätimillä (DOM-click Web Inspector -sillan kautta) ja tila luettiin jokaisen askeleen
jälkeen LocalStoragesta ja IndexedDB:stä (`tulokset/ketju.jsonl`, 49 riviä). Osa toimista tehtiin oikeilla
napautuksilla (R5-13, Y2:n natiivi-ikkuna, välilehtivaihdot).

### 3.1 H → A → B → A → B (sama origin, sama profiili, lämmin välimuisti)

| Askel | Versio | Harjoittelija (revisio / vastauksia / peili) | Riffikaiku-ennätykset | Riffiharjoitus | Luvut | Äänenv. | Sointuvihjeet | Ensikeikka |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H: 4 vastausta¹, luku, asetukset, Riffikaiku | H | LS 4 (ei protokollaa) | 1 tulos, ei `best`-kenttää (H) | – | 1 | 37 | pois / 2 | [1]² |
| A1 avaus | A | LS 4, UI 4 | – | – | 1 | 37 | pois / 2 | [1] |
| A2 vastaus (siirto) | A | r2 / 5 / ok | – | – | 1 | 37 | pois / 2 | [1] |
| A3 Riffikaiku jatkoi H:n kierrosta (Riffi 2/3) | A | r2 / 5 | b-vaihto = 0 (r1) | – | 2 | 37 | pois / 2 | [1] |
| B1 avaus | B | r2 / 5 / ok | b-vaihto = 0 | – | 2 | 37 | pois / 2 | [1] |
| B2–B6 vastaus, kuittaus, riffi, luku, taso 3, Ensikeikka 2/5² | B | r4 / 6 / ok | b-vaihto, b-takaisin (r2); Kotitreeni 1 suoritettu | b-kaari (r2) | 3 | 37 | pois / 3 | [1,2] |
| A6 paluu B→A | A | r4 / 6 / ok | b-vaihto, b-takaisin | b-kaari (A ei tunne avainta, ei koskenut siihen) | 3 | 37 | pois / 3 | [1,2] |
| A7–A8 vastaus, Kotitreeni 2 -riffi | A | r6 / 7 / ok | + g-nousu (r4) | b-kaari (r2) | 3 | 37 | pois / 3 | [1,2] |
| B8–B9 uudelleen B:hen, vastaus | B | r8 / 8 / ok | 3 ennätystä | b-kaari | 3 | 37 | pois / 3 | [1,2] |

¹ Kaksi H:n vastauksista syntyi askelkääreen ensimmäisestä, virheellisestä kutsusta (zsh:n `path`-muuttuja); ne ovat
tavallisia H-vastauksia ja kulkevat ketjun läpi. ² Ensikeikan suoritus kirjoitettiin sovelluksen omassa muodossa
`{version:1,completed:[…]}` (keinotekoinen kirjoitus): kappaleen suoritus vaatii kuuntelun, jota simulaattorissa ei tehty.
UI luki arvon oikein jokaisessa versiossa (1/5, 2/5).

- **H:n tallennukset siirtyivät A:han:** 4 vastausta, asetus *20 kysymystä*, äänenvoimakkuus 37, sointuvihjeet, luku,
  Riffikaiun kierros (A jatkoi kohdasta Riffi 2/3) ja Ensikeikka. H:n arvo tuli A:n ensimmäisen vahvistuksen pohjaksi.
- **A:n tallennukset säilyivät B:ssä** ja **B:ssä syntyneet säilyivät palattaessa A:han** (vastaukset, Riffiharjoituksen
  kuittaus, Kotitreeni 1 -suoritus, ennätykset, luku, taso 3, Ensikeikka 2/5).
- **A ei kadottanut B:n kenttiä:** Riffikaiun tallenteen kaikki B:n polut säilyivät A:n kirjoituksen jälkeen
  (`tulokset/riffi-ennen-A8.json` vs. `riffi-jalkeen-A8.json`: 0 poistunutta polkua). A ei kirjoittanut B:n
  `riffikaiku:harjoitus:v1`-avaimeen.
- Kaikkien 14 vastauksen tunnisteet ovat lopputilassa oikeassa järjestyksessä (varmuuskopio P2).

### 3.2 Välimuisti, uudelleenlataus, Safari, BFCache, sovellusvaihto

| Koe | Tulos |
| --- | --- |
| Lämmin välimuisti H→A | HTML revalidoitiin (If-None-Match → 200 uusi sisältö), `app.js?v=1183db…` haettiin uutena, muuttumattomat CSS:t välimuistista. Oikea versio latautui. |
| Versioimattomat tiedostot (C-1-riski) | Ainoa versioiden välillä eroava versioimaton tiedosto on `/assets/edistyminen.js`; sitä lataa vain H. A ja B käyttävät `?v=`-osoitetta. Ei vanhentunutta bundlea A:ssa eikä B:ssä (`skriptit/valimuisti-analyysi.py`). |
| Kylmä välimuisti (uusi Safari-prosessi + `Network.setResourceCachingDisabled`) B→A ja A→B | Kaikki tiedostot haettiin ilman If-None-Matchia (200). Tiedot säilyivät (r16→r18→r20, 14 vastausta). |
| Sivun uudelleenlataus | Ei muutosta (r8 / 8). |
| Safari suljettu (`simctl terminate`) ja avattu | Ei muutosta; kaikki 9 avainta tallessa. |
| BFCache ja sivuhistoria | Takaisin palautti dokumentin (`pageshow persisted: true`). Palautettu sivu näytti vanhan määrän (9) toisen dokumentin kirjoituksen (10) jälkeen, mutta sen seuraava vastaus vahvistui oikein (11): **ei kadonnutta päivitystä**. Vanha näyttö ennen seuraavaa toimea: havainto H-1 (kohta 6). |
| Sovellusvaihto (HOME → Asetukset 20 s → Safari) | Sama dokumentti jatkoi, tiedot ennallaan, seuraava vastaus r16 / 12. |
| Useat välilehdet | R5:ssä samanaikaisesti H-, A- ja B-dokumentit; vanhan A-dokumentin kirjoitus (oikea napautus) vahvistui B:n kirjoituksen päälle ilman menetystä (kohta 5). |

### 3.3 Varmuuskopio, palautus ja nollaus (pääketjun lopputila, B)

| Koe | Tulos |
| --- | --- |
| Vienti H, A, B | Sovelluksen oma tiedosto kaapattiin (`tulokset/*-varmuuskopio.json`): H 4, A 5, B 6 ja 14 vastausta. |
| H:n varmuuskopio B:hen | Ikkuna "Varmuuskopio korvaa …", r21 / 4 vastausta, asetus 20 säilyi. *Varmuuskopio palautettu.* |
| B:n oma varmuuskopio takaisin | r22 / 14, kaikki tunnisteet järjestyksessä. |
| Palautus peruttu | Ei muutosta. |
| Rikkinäinen tai tuntemattoman version tiedosto | Virheilmoitus *Tiedostoa ei voitu lukea …* (virheluokka), ei muutosta. |
| Nollaus | Vain harjoitustulokset nollautuivat (r23 / 0). Asetukset, Riffikaiku, kuittaus, luvut, äänenvoimakkuus, sointuvihjeet ja Ensikeikka säilyivät. Palautus nollauksen jälkeen toi 14 vastausta. |
| Eriävät kopiot: säilytys, lataus ja poisto | R5: H:n kirjoitukset talletettiin, ladattu tiedosto sisälsi H:n vastauksen, *Poista eriävät kopiot* poisti juuri ilmoituksessa näytetyt 2 (ikkuna: "poistetaanko 2 …"). |

## 4. UUSI-01.6:n käyttöliittymäkorjaukset Y1–Y3 iOS Safarissa

Keinotekoiset virheet: koukku `scripts/qa/ios-safari/sim2-koukku.js` heittää `SecurityError`in `localStorage.getItem`ille tai
`QuotaExceededError`in `setItem`ille vain nimetylle avaimelle (viesti "SIM2 …", lasketaan). Todellisia selain- tai
prosessivikoja ei esiintynyt näissä kokeissa. Tulokset `tulokset/y.jsonl`.

| Koe | B | A | Huomio |
| --- | --- | --- | --- |
| Y1 lukuvirhe nollauksessa | PASS: *Tuloksia ei poistettu … ennallaan … uudelleen … varmuuskopio … sivuston tiedot*, virheluokka, IDB r2 / 1 ennallaan; vian poistuttua *Harjoitustulokset poistettu.* | PASS (sama teksti, IDB ennallaan) | |
| Y1 peili odottaa (kiintiö) | PASS: *… poistettiin selaintietokannasta, mutta … yhteensopivuuskopiota ei voitu vielä päivittää …*; IDB 0 / LS 1; ei väitettä säilymisestä | PASS | **S2-01:** korjauksen jälkeen ilmoitus jää |
| Y1 epävarma | PASS: *Nollausta ei voitu vahvistaa, eikä … tarkistaa …*; ei väitettä kumpaankaan suuntaan (todellisuudessa LS 4 säilyi); vian jälkeen nollaus onnistui | – | |
| Y2 tuntemattoman version kopio, lataus ennen nollausta | PASS: kopio `tuntematon`, ei *Poista eriävät kopiot* -painiketta, ladattu tiedosto sisältää kopion | – | |
| Y2 natiivi nollausikkuna (oikeat napautukset) | Teksti mainitsee kopion ja lataamisen; **Kumoa** säilytti kopion ja tuloksen; **OK** nollasi tulokset | – | **S2-03:** teksti sanoo "Peruuta"; **S2-02:** kopio palasi heti |
| Y2 korvaus + nollaus | Korvauksen ja yhden vastauksen jälkeen nollaus poisti kopion (kept = []) | – | |
| Y3 Riffikaiku-peli | PASS: selitysteksti, ei poistopainiketta, lataus sisältää alkuperäisen | PASS | **S2-04:** sijamuoto |
| Y3 Riffiharjoitus (B) | PASS | – | |
| Varmuuskopiointiohje | Sama A:ssa ja B:ssä: *Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia.* | sama | |

## 5. R5 – vanha avoin välilehti (todennettu, simulaattori)

Oma origin `8788`, kolme välilehteä (H, A, B) ja tarkkailijavälilehti. Välilehdet vaihdettiin Safarin välilehtinäkymästä
oikeilla napautuksilla (iOS keskeyttää taustavälilehden ajastimet). `tulokset/r5.jsonl`.

| # | Tapahtuma | Tallennustila | Käyttäjälle näkyvä |
| --- | --- | --- | --- |
| 1–2 | H-välilehti: 2 vastausta | LS 2 | 2 |
| 3–4 | Versio → A, A uuteen välilehteen, vastaus | r2: H:n 2 + A:n 1 | 3 |
| 5 | H-välilehti etualalle (muistissa 2), vastaus | Peili ylikirjoitettu H:n 3:lla (ilman A:n vastausta); IDB ennallaan | H näyttää 3 |
| 6 | A etualalle | Ei vielä luokiteltu | A näyttää 3 (oma vahvistettu); ei ilmoitusta ennen lukua |
| 7 | A:n vastaus | H:n kirjoitus → `eriava` (r2), vahvistettu r4 / 4 A:n historiasta | Ilmoitus: *eriävä kopio … ei yhdistetty … (1 kpl)* — vastaa tilaa |
| 8 | Lataa eriävät kopiot | Tiedosto sisältää H:n vastauksen `0b1dea87` | |
| 9 | A: nollaus | r5 / 0, kopiot poistettu, known 6 | Ikkuna mainitsi kopiot; *Harjoitustulokset poistettu.* |
| 10 | H-välilehti kirjoittaa vanhasta muistista (4) | Peili ylikirjoitettu | |
| 11 | Versio → B, B uuteen välilehteen | E3-K: H:n kirjoitus `eriava`, peili palautettu nollattuun tilaan, vahvistettu r5 / 0 | Ilmoitus 1 kpl |
| 12 | B: vastaus | r7 / 1 | |
| 13 | Versio → A; vanha A-dokumentti (muistissa nollaustila) vastasi **oikealla napautuksella** | r8 / 2 = B:n vastaus + uusi; ei menetystä | |
| 14 | H-välilehti: kolmas kirjoitus | Peili ylikirjoitettu | |
| 15 | B-välilehti ladattiin uudelleen (A palveltiin = palautus) | A:n bundle; r8 / 2 ennallaan, 2 `eriava`-kopiota | Ilmoitus 2 kpl |
| 16 | A: Poista eriävät kopiot | kept = [] | Ikkuna "poistetaanko 2 …" |
| 17 | Versio → B, uudelleenlataus | r8 / 2, ei kopioita | |

**Johtopäätös:** käyttäjäilmoitukset vastasivat todellista tallennustilaa jokaisessa vaiheessa. Vanhan H-välilehden
tulokset eivät siirry vahvistettuun tilaan (E1-HV, dokumentoitu jäännösriski): ne näkyvät ladattavina kopioina vasta, kun
uusi versio lukee peilin. H:n välilehti itse näyttää omat lukunsa koko ajan.

**Estynyt vaihe (mittaus, ei sovellus):** Web Inspector -silta ei saanut uutta tarkastinyhteyttä samaan sivuun toisen
liittymän jälkeen (ei `targetCreated`-tapahtumaa). Vaihe 13 tehtiin siksi oikeilla napautuksilla ja tila luettiin
tarkkailijavälilehdestä. Taustavälilehden async-luku (IDB) pysähtyi iOS:n keskeytykseen.

## 6. Lisävarmennus

### 6.1 Hallittu WebKit-prosessin keskeytys (simulaattori, eristetty profiili)

Kaikki testilaitteen WebContent-prosessit tapettiin (`SIGKILL`) heti vastauksen jälkeen. Ajoitus mitattiin sivun
klikkaushetkellä lähettämästä merkkipyynnöstä (`skriptit/kaada-merkki.py`). `tulokset/kaatumiset-tarkka.jsonl`.

| Tappo klikkauksesta | Kokeita | Tulos avauksen jälkeen |
| --- | --- | --- |
| 0 ms (ennen palautetta) | 2 | Vastausta ei tallennettu; tila ennallaan |
| 4–6 ms (*Oikein!* jo näytetty) | 2 | Vastausta ei tallennettu (muistissa); tila ennallaan |
| 10–40 ms | 4 | Vastaus vahvistettu, peili ajantasainen |
| 155–1000 ms (ensimmäinen sarja) | 8 | Vastaus vahvistettu, peili ajantasainen |

Ei yhtään väärää eriävää kopiota, epäselvää aietta tai rikkinäistä tilaa. Alle ~10 ms:n ikkuna, jossa näytetty vastaus
katoaa kaatumisessa, vastaa dokumentoitua tilaa *Muutos vasta muistissa*. Lisäksi 8 kontrollikierrosta ilman tappoa
(`kaatumiset-kontrolli-ei-tappoa.jsonl`, zsh ei jakanut PID-listaa).

### 6.2 macOS-WebKit ja Chromium (todennettu, paikallinen Playwright – ei GitHub Actions -näyttöä)

Ympäristö: macOS 27.2.1 Apple Silicon, Node 22.23.4, Playwright 1.56.1 (Chromium 141.0.7390.37, WebKit 26.0). Julkaisut
samat H/A/B-hakemistot kuin simulaattorissa. Työkalut A:n commitista `68b5baca` (`tools/julkaisu/`).
Tulokset `tulokset/playwright/`.

| Koe | Chromium | WebKit |
| --- | --- | --- |
| `koesta-poisto-ja-nollaus.mjs H A B` (V-poisto, E3-K, E3-K-lukuvirhe, SIGKILL-katkos) | pass, exit 0 | pass, exit 0 |
| `koesta-keskeytys.mjs A B` (välilehden katkaisu, sulkeminen, rinnakkaiset kirjoittajat, IDB-esto, prosessin uudelleenkäynnistys) | pass, exit 0 | pass, exit 0 |
| `koesta-kuittaus.mjs A B` (palautus ja tallennus A↔B, viat ja vanhentuneet välilehdet) | 18/18 läpi | 18/18 läpi |
| `tarkista-yhteensopivuus.mjs A B … H` (H→A→B; A→B→A→B: Ensikeikka, Riffikaiku, Riffiharjoitus, harjoittelija, luvut, Sointuhaaste) | läpi | läpi |
| `skriptit/havainnot.mjs` S2-01 (A, B) | **toistuu** | **toistuu** |
| `havainnot.mjs` S2-02a (A, B) | **toistuu**: kopio jäi, ja painike oli nollauksen jälkeen pois käytöstä | **toistuu** |
| `havainnot.mjs` S2-02b | ei toistu tässä järjestyksessä: tuntematon peili ennen ensimmäistä vahvistusta hylkää kirjoituksen (dokumentoitu tila *Hylatty*), joten kopiota ei synny | sama |
| `havainnot.mjs` S2-04 (A, B) | **toistuu** | **toistuu** |
| Näyttökoot 320, 375, 768 px ja 200 % teksti (tuntemattoman kopion ilmoitus + asetukset) | ei vaakavieritystä, painikkeet 44 px, ei ylivuotoa¹ | sama |

¹ Chromium raportoi yhden 0 × 0 px -painikkeen: suljetun osion piilotettu *Nauhat 0–5*, ei havainto.
Simulaattorissa tallennusilmoitukset ja natiivi-ikkuna mahtuivat 402 pt:n näyttöön (kuvat `Y2-*`, `Y3-*`).

## 7. Havainnot

| ID | Vakavuus | Havainto | Toisto | Ehdotus |
| --- | --- | --- | --- | --- |
| **S2-01** | P3 (ilmoitus ≠ tila) | Y1 *peili odottaa*: kun *Tarkista selaintallennus uudelleen* korjaa peilin, ilmoitus jää: "… ei voitu vielä päivittää … Valitse Tarkista selaintallennus uudelleen", vaikka peili = vahvistettu ja painike on poistunut. Virhe on varovaiseen suuntaan. UI-regressio ei tarkista ilmoitusta korjauksen jälkeen. | iOS-simulaattori A ja B (`kuvat/Y1b-korjauksen-jalkeen-vanha-ilmoitus.png`); Chromium ja macOS-WebKit, A ja B (`havainnot.mjs` S2-01) | Tyhjennä tai päivitä `progress-note`, kun tarkistus korjaa peilin; lisää tarkistus `tallennuseheys-ui.spec.ts`:n kiintiötestiin. |
| **S2-02** | P3 (lupaus ≠ toteuma, ei tietohäviötä) | Kitaraharjoittelijan nollaus ei poista tuntemattoman version kopiota, (a) jos peili on yhä tuntematon (nollauksen julkaisu tallettaa saman arvon heti uudelleen; tilakoneen *Nollattu → Tuntematon*) tai (b) jos tuloksia ei ole (*Poista harjoitustulokset* on pois käytöstä). Vahvistusikkuna ("kopio poistetaan") ja Y3-kappale ("kopio poistuu, kun poistat harjoitustulokset") eivät mainitse ehtoja. Korvaus + yksi vastaus + nollaus poisti kopion. | iOS-simulaattori B (Y2-4…Y2-9, `kuvat/Y2-5-nollattu.png`); Chromium ja macOS-WebKit, A ja B (`havainnot.mjs` S2-02a). Ennen ensimmäistä vahvistusta tuntematon peili hylkää kirjoitukset (S2-02b, dokumentoitu). | Omistajan päätös: tarkenna tekstit (ensin *Korvaa yhteensopivuuskopio*; ei tuloksia → sivuston tiedot) tai salli poisto ilman tuloksia. Ei protokollamuutosta tässä tehtävässä. |
| **S2-03** | P3 (iOS-teksti) | Nollausikkuna neuvoo "valitse **Peruuta**", mutta suomenkielisen iOS Safarin natiivi-ikkunan painike on **Kumoa**. | `kuvat/Y2-natiivi-nollausikkuna-Kumoa-OK.png` | Muotoile selainriippumattomasti ("peru nollaus"). |
| **S2-04** | P4 (kieli) | Korvausikkuna: "Korvataanko tuntemattoman version sisältävä **yhteensopivuuskopion** / **tallenteen** (…)?" – sijamuoto ei täsmää. | A ja B, kaikki kolme sovellusta; iOS-simulaattori, Chromium, macOS-WebKit | "…sisältävä yhteensopivuuskopio / tallenne" |
| H-1 | P4, havainto | BFCachesta palautettu Kitaraharjoittelija näyttää toisen dokumentin kirjoitusta edeltävän määrän seuraavaan toimeen asti (tieto ei katoa). | B | Ei testattu H:ssa, joten uutuutta ei ole todettu. |
| H-2 | infra | GitHub: yrityksen 2 ajotaso `startup_failure` vaikka työt onnistuivat; 47900011257 jonossa ilman töitä > 3 h. | kohta 2 | Omistajan päätös CI-näytöstä. |

## 7b. Fyysisen hyväksyntäpöytäkirjan näyttömatriisi (T ja R, issuecomment-7442869740)

Luokat: **S** = simulaattorissa todennettu (tämä raportti), **P** = Playwright Chromium/WebKit paikallisesti,
**–** = ei näyttöä. Yksikään rivi ei ole PASS ennen kuin omistaja ajaa sen fyysisellä laitteella.

| Rivi | Näyttö tässä | Puuttuu |
| --- | --- | --- |
| T1 Ensikeikka säilyy | S (UI luki 1/5 ja 2/5 kaikissa versioissa; suoritus keinotekoinen kirjoitus) | oikea kappaleen suoritus, I, AN |
| T2 Ensikeikka, kaksi välilehteä | P (`tarkista-yhteensopivuus`, Ensikeikan tallenne) | S, I, AN |
| T3 Riffikaiku-kuittaukset | S (1 kuittaus säilyi A↔B, uudelleenlataus, kylmä välimuisti) | 2 kuittausta + vaihto virtuaalikitaraan, I, AN |
| T4 Lukumerkinnät kahdessa välilehdessä | P (`tarkista-yhteensopivuus`, lukumerkinnät) | päivitys ilman uudelleenlatausta, I, AN |
| T5 Harjoittelijan tulokset ja asetukset | S (vastaukset ja *20 kysymystä* säilyivät sulkemisen, uudelleenlatauksen ja versioiden yli) | I, AN |
| T6 Tarkoituksellinen nollaus | S (nollaus pysyi; vanhan H-välilehden kirjoitus jäi kopioksi, ei palauttanut tietoja); P (E3-K) | Ensikeikan "Aloita alusta", I, AN |
| T7 Yksityinen selaus | – | I, AN |
| T8 BFCache | S (`persisted: true`, ei kadonnutta päivitystä; vanha näyttö H-1) | luku välilehdessä A + Takaisin välilehdessä B, I, AN |
| T9 Varmuuskopio | S (vienti, nollaus, palautus 14/14; vanhat välilehdet eivät tuoneet poistettuja takaisin vahvistettuun tilaan, R5) | I, AN |
| R1 H→A | S (koko pääketju), P | testiprojekti, I, AN, FX |
| R2 A→B | S, P | testiprojekti, I, AN, FX |
| R3 B→A | S (kuittaukset, ennätykset, luvut säilyivät; Ensikeikka `[1,2]` keinotekoinen); Ensikeikan koodi A = B (blob `8dd3cf67`) | oikea kappale 3 A:ssa kappaleen 6 jälkeen, I, FX |
| R4 A→B uudelleen | S, P | testiprojekti, I, FX |
| R5 Vanha välilehti | S (kohta 5, 17 vaihetta, oikeat napautukset) | FX, omistajan riskipäätös E1-HV |

## 8. Testaamatta (perustelut)

- **Fyysinen iPhone ja Android Chrome:** kaikki yllä on simulaattoria. Erityisesti oikean laitteen muistipaine ja
  prosessin lopetus, yksityinen selaus (T7), iOS:n 7 päivän skriptitallennuksen poisto (ITP), VoiceOver-ilmoitukset.
- **Ensikeikan oikea kappaleen suoritus ja R3-palautus `[1,2,3,6]`:** suoritus vaatii kuuntelun oikealla napautuksella;
  A:n ja B:n tallennuskoodi on sama blob, H:n ei.
- **T2 (Ensikeikka kahdessa välilehdessä), T4 (luvut kahdessa välilehdessä ilman uudelleenlatausta):** ei ajettu.
- **macOS Safari** (`safaridriver` vaatisi etäautomaation, tietoturva-asetusta ei muutettu) ja **Firefox** (ei käynnisty
  Claude-sovelluksen hiekkalaatikossa).
- **Cloudflaren todelliset otsakkeet ja reunavälimuisti:** jäljitelty paikallisesti, ei ajettu Pagesissa.
- **#244:n oma julkaisu:** B kattaa #244:n tallennuskoodin; #244:ää ei koottu erikseen.
- **UUSI-01.2/U-julkaisua vaativa `koesta-peiliristiriita.mjs`:** U-julkaisua ei koottu.

## 9. Suositukset

| Kohde | Suositus | Perustelu |
| --- | --- | --- |
| Tallennusprotokolla (blob `d110bc7b`) iOS Safarissa | **GO** (simulaattori; fyysinen laite puuttuu) | H→A→B→A→B, R5, palautukset, kylmä/lämmin välimuisti, BFCache, sovellusvaihto ja 16 prosessin tappoa ilman tietohäviötä tai väärää kopiota. Samat A:n kokeet läpi Chromiumissa ja macOS-WebKitissä. |
| UUSI-01.6:n käyttöliittymä Y1–Y3 | **GO KORJAUKSIN** | Y1–Y3 toimivat; S2-01–S2-04 ovat teksti- ja ilmoitusvirheitä (P3–P4). Omistaja päättää, korjataanko ennen A-julkaisua. |
| B-ehdokkaan CI-portti | **ODOTTAA PÄÄTÖSTÄ** | Työt läpi, ajotaso `startup_failure`, uusi ajo jonossa. |
| Tuotanto | **NO-GO** (ennallaan) | Fyysiset kokeet, F5, A3/S-01, CI-ristiriita ja omistajan hyväksynnät puuttuvat. |

## 10. Omistajan fyysiset kokeet (tiivis)

1. iPhone Safari, erillinen profiili: **T1, T3, T5, T6, T9** (simulaattorissa todennettu, vahvista oikealla laitteella) ja **T2, T4, T7** (ei testattu).
2. **R1–R5** testiprojektissa samassa aliaksessa (simulaattorissa todennettu H→A→B→A→B ja R5); R3:ssa oikea Ensikeikan kappale 3 A:ssa kappaleen 6 jälkeen.
3. **Y2 natiivi-ikkuna** suomenkielisessä iPhonessa: kirjaa painikkeiden nimet (S2-03) ja että *Kumoa* säilyttää kopion.
4. Yksi **muistipaine-/taustalopetuskoe**: vastaa, vaihda raskaaseen sovellukseen, palaa (iOS lopettaa välilehden).
5. **Android Chrome**: T1–T9 ja Y1-tekstit (S2-01 näkyy myös Chromiumissa, kohta 6.2).

## 11. Hakemisto

- `tulokset/` – askelkohtaiset tallennuskuvat (JSONL), tarkistukset, varmuuskopiot, ladatut kopiot, palvelinlokit (gz),
  `playwright/` (A:n kokeet) ja `havainnot/` (S2-kokeet ja näyttökokojen kuvat).
- `kuvat/` – simulaattorikuvat (pienennetty 900 px).
- `skriptit/` – askelkääre (`ymp.sh`, `kirjaa.py`), kaatumiskoe, välimuistianalyysi, `havainnot.mjs`.
- `scripts/qa/ios-safari/` – uusi `palvelin-tuotanto.py`, `sim2-koukku.js`, `skenaariot/tallennus2.js`; `wird.py`:hen
  lisätty `$`-loppuvertailu sivusuodattimeen.
