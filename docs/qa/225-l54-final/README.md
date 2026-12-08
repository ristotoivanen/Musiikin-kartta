# #225 / L5.4-final – Äänentoiston laaja lopullinen regressiovarmennus (L5-luovutus)

**Tila 8.12.2026:** QA-haara `qa/225-l54-final`. Haaraa ei yhdistetä eikä julkaista.

- **Tuotantokoodia, tuotantobundleja, tallennuseheyttä, julkaisuporttia, mainia, betaa tai Cloudflarea ei ole muutettu.**
- #242-, #245-, #248-, #249-, #237- ja B-ehdokkaan haaroihin ei ole koskettu.
- Työ jatkaa A3-juurisyyanalyysiä:
  - raportti: issuecomment-7494721119
  - haara `qa/225-l54-a3` @ `fe3afd32`
  - korjausprototyyppi `3ce03c44`

Jokaisen tuloksen kohdalla kerrotaan, onko se **CI**-ajo (GitHub Actions) vai **paikallinen** ajo (Linux-kontti, 4 ydintä). Paikallista ajoa ei esitetä CI-ajona.

## 1. Päätökset

Merkitykset:
- **GO:** työpaketin tulos hyväksyttävissä sellaisenaan.
- **GO KORJAUKSIN:** hyväksyttävissä, kun luetellut ehdot täyttyvät.
- **NO-GO:** ei hyväksyttävissä.

| Työpaketti | Päätös | Peruste | Ehdot |
| --- | --- | --- | --- |
| 1. A3 / S-01: valjaan korjaus | **GO** | CI, Chromium 141: ennen 25/400 hylkäystä, jälkeen 0/400. Kaikki 25 ovat tasan N × 128 -jättämiä, ja riippumattomat menetelmät B1 ja B2 ovat samaa mieltä. Esilataus valmistui ennen ensimmäistä lähdettä 400/400 testissä. Deterministinen mutantti havaittiin 20/20. | Omistaja hyväksyy valjasmuutoksen `fcc47f0a` (kohta 9) |
| 2. Selainmatriisi | **GO** | CI, korjattu valjas: Chromium 276/276. Firefox 134/138, ja 4 ohitusta ovat ennestään perusteltuja. WebKit 274/276: kaksi testin esiehtoa (ei tuotevirhe, ei L5.4-esiehto); WebKitin muuttamaton kontrolli 69/69. L5.4-esiehto ei hylännyt yhtään testiä. Negatiiviset kontrollit havaitaan samaan tapaan kuin L5.3:ssa. | – |
| 3. A2: WebKitin renderöintipoikkeama | **GO KORJAUKSIN** | Toistui kerran 240 ajossa (uusi tapaus A2-u1). Luonnehdittu signaalitasolla: yksi lähde pudottaa yhden 128 kehyksen renderöintijakson. Muut raidat ovat samoilla jaksoilla tarkkoja, eikä kyse ole A3:sta eikä nauhurin virheestä. Mekanismi WebKitin sisällä on todentamatta. | A2 pysyy avoimena. WebKit-portin tulkintasääntö (kohta 5.6). Fyysinen kuuntelukoe |
| 4. A4: c-testin aikakatkaisu | **GO KORJAUKSIN** | Toistui 2/100 (1/50 kummassakin haarassa). Mekanismi selitetty: äänikello pysähtyi aidosti ≥ 0,5 s macOS-CI:ssä, sovelluksen kellovahti pysäytti soiton suunnitellusti, ja testi kelasi pysäytettyyn soittimeen. Ei soittimen etenemisvirhettä eikä ajoitusmarginaalin ongelmaa. | Erillinen rajattu tehtävä: c-testi tunnistaa kellovahdin tauon esiehtona. Aikarajoja ei nosteta eikä uusintoja lisätä |
| 5. Mutaatiokattavuus | **GO** | Paikallinen, #248:n puu: kontrolli 0/70, M-L5.2-e 1/70, M-L5.2-f2 8/70, M-L5.2-f 12/70 yksikkötestissä. Konkreettista kattavuuspuutetta ei löytynyt. | – |
| 6. L5-integraatioehdokas | **GO** | `fcc47f0a` muuttaa vain valjasta (`d2-saumat.ts`, +35/−1). Paikallinen integraatioharjoitus betaa vasten on puhdas. #249:n kanssa kaksi additiivista ristiriitaa on ratkaistu, ja ratkaistu puu läpäisi 69/69. V4- ja B-ristiriidat koskevat vain generoituja tiedostoja. | Omistaja päättää integraatiosta |
| L5 kokonaisuutena | **Betaan: GO KORJAUKSIN. Tuotantoon: NO-GO** | Automaattinen näyttö riittää betaintegraatioon. Fyysiset laite- ja kuuntelukokeet puuttuvat. | Omistajan hyväksyntä ja integraatiojärjestys (kohta 13). Tuotantoon vasta fyysisten kokeiden jälkeen (kohta 14) |

## 2. Lähtötila, lähteet ja ympäristö

Lähtötila on tarkistettu 8.12.2026, ja kaikki alla olevat kärjet ovat ennallaan.

| Viite | SHA | Huom. |
| --- | --- | --- |
| `origin/beta` | `334d3a84468e7349adda7a02407e2a59bf7a8408` | Merge PR #232 |
| #242 `claude/225-l5-d2-saumat` | `def87dfc66af` | Draft, pohja beta |
| #245 `claude/225-l52-saumakorjaus` | `880bf19cf4a4` | Draft, pohja #242 |
| #248 `claude/225-l53-r1-ajastus` (L5.3) | `bdffcc5020519cfce2367203e2df37f0fb36dcdf` | Draft, pohja #245 |
| #249 `qa/225-sim` (SIM-225) | `e262c60ea3a58e6d05397cf27a6e503df133b428` | Draft, pohja #248 |
| #237 V4 `claude/225-v4-aanisessio-mikrofoni` | `610de8403d83` | Draft, pohja beta |
| B-ehdokas `claude/225-uusi01-5-b-candidate` | `90554611841b` | Toisen agentin UUSI-01.6, sisältää V4:n |
| A3-tutkimus `qa/225-l54-a3` | `fe3afd32688b266bb2249ca2823e51007604edb5` | Puu `329bb47eb91916bcbe5b8e0fb839b0daaa3dd218` |
| Korjausprototyyppi | `3ce03c44` | – |

**Selaimet ja koneet**

- Playwright 1.56.1:
  - Chromium headless shell 141.0.7390.37 (rev 1194)
  - Firefox 142.0.1
  - WebKit 26.0 (rev 2215)
- CI-koneet:
  - Chromium ja Firefox: `ubuntu-24.04`
  - WebKit: `macos-15-intel` (macOS 15.7.9, 4 ydintä, i7-8700B)
- Paikallinen kone: Linux-kontti, 4 ydintä, Chrome for Testing 141.0.7390.37 Playwrightin selainpolussa.

**CI-ajot**

Työkulut käynnistetään vain pushilla tähän haaraan. "Työ valmis" tarkoittaa, että työ ajettiin loppuun. Testien hylkäykset raportoidaan erikseen, koska ajovaiheet jatkavat hylkäyksistä huolimatta.

| Ajo | Työnkulku | Haaran commit |
| --- | --- | --- |
| 47926795256 | `qa-225-l54-a3.yml`: A3 ennen/jälkeen, vahvistettu, mutantti | `b3148483` |
| 47926794820 | `qa-225-l54-matriisi.yml`: selainmatriisi ja 25 negatiivista kontrollia (ehdokas `fcc47f0a`) | `b3148483` |
| 47926794709 | `qa-225-l54-webkit.yml`: A2 ja A4 WebKitissä, minimikoe 3 selaimella, L5.3:n raakadata | `b3148483` |
| 47931711860 | `qa-225-l54-webkit-a2.yml`: A2:n kohdennettu minimikoe 3 selaimella | `62237ca1` |

**Tulosten kuljetus:** artefakteja ei voi ladata tästä ympäristöstä. Tulokset pakataan työn lokiin `lokiin.sh`-skriptillä ja puretaan `lokista.py`:llä. Tiiviit tulokset ovat hakemistossa `tulokset/ci/`.

## 3. A3 / S-01: lopputila

**Luokitus (ennallaan, nyt CI-todennettu):** todellinen renderöity poikkeama, jonka mittausvaljas aiheuttaa.
- Chromium käynnistää renderöintikohteen uudelleen, kun soivaan kontekstiin rekisteröidään ensimmäinen AudioWorklet-prosessori (`NotifyWorkletIsReady → RestartRendering`).
- Soivat lähteet jäävät silloin N × 128 kehystä jälkeen, ja absoluuttinen `stop()` leikkaa hännän.
- Soittimessa (#248) ei ole A3:a selittävää virhettä.

### 3.1 Ennen/jälkeen (CI 47926795256, Chromium 141)

**Asetelma:**
- Testit: `r1-sovellusvaihto` ja `g6` 44,1 kHz:llä, `desktop`-projekti, `SIM_RIIPPUMATON=1` (pilotti, numerointivahti, B1, B2).
- Jokaisella kierroksella ajetaan sama koe ensin haaralla "ennen" (`L54_A3_ESILATAUS=0`, vanha käytös) ja heti perään haaralla "jälkeen" (esilataus) samalla koneella.
- Hyväksyntärajat, ikkunat ja hylkäyslogiikka ovat alkuperäiset.

| Ajo | Kuorma | Kierrokset × testit | Ennen: hylätty / testit | Jälkeen: hylätty / testit | Fisher (yksisuunt.) |
| --- | --- | --- | --- | --- | --- |
| a3-normaali | ei | 15 × 10 | **0 / 150** | **0 / 150** | – |
| a3-jank | `L5_KUORMA=jank` | 15 × 10 | **2 / 150** (r1 1, g6 1; molemmat 384) | **0 / 150** | p = 0,25 |
| a3-vahvistettu | jank + `L54_RENDERKUORMA=160` | 10 × 10 | **23 / 100** (r1 8, g6 15) | **0 / 100** | p = 2,9·10⁻⁸ |
| **Yhteensä** | | | **25 / 400** | **0 / 400** | **p = 2,0·10⁻⁸** |

**Hylkäysten tunnusmerkki (kaikki 25 ennen-haaran hylkäystä)**
- Renderöity ääni on malli myöhästettynä tasan N × 128 kehystä kaikilla soivilla raidoilla, sama N. Jäännös on ≤ 2,3·10⁻⁸ (Float32-taso).
- Jakauma: N = 1 10 kpl, N = 2 12 kpl ja N = 3 3 kpl.
- `r1-sovellusvaihto`: ikkuna "ennen aukkoa", A3-luokittelija.
- `g6`: sama tunnusmerkki saumaikkunassa (luokka "muu-ikkuna").
- B1 (riippumaton worklet ja numerointi) ja B2 (ScriptProcessor) hylkäsivät jokaisen tapauksen samalla arvolla.

**Ilman kuormaa** A3 ei näy CI:ssä kummassakaan haarassa (0/150 + 0/150), joten normaaliajo ei erottele haaroja. Erottelevat ajot ovat jank (2 vs 0) ja vahvistettu (23 vs 0).

**Yläraja korjatulle valjaalle:** 0/400, joten hylkäystodennäköisyyden 95 %:n yläraja on 0,75 %. Vahvistetussa ajossa 0/100 tarkoittaa ylärajaa 2,9 % (lähtötaso 23 %).

**Esilauksen esiehto (jokainen jälkeen-haaran testi)**
- Esilataus valmistui ennen ensimmäisen lähteen käynnistystä 400/400 testissä (`lahteitaEnnenEsilatausta` = 0).
- Valmistumisaika `valmisMs`:

| Ajo | `valmisMs` |
| --- | --- |
| normaali | 30,3–58,1 ms |
| jank | 27,5–118,6 ms |
| vahvistettu | 18,4–95,8 ms |

**Sivuvaikutukset:**
- Testien kesto ei muuttunut (mediaani 10,7 / 11,9 / 11,6 s molemmissa haaroissa).
- Aloitusviive on kirjattu mutta ei hyväksyntäehto:

| Ajo | Ennen (mediaani) | Jälkeen (mediaani) | Ero |
| --- | --- | --- | --- |
| normaali | 363 ms | 370 ms | +7 ms |
| jank | 524 ms | 563 ms | +39 ms |
| vahvistettu | 474 ms | 478 ms | +4 ms |

- Jank-ajon vaihteluvälit menevät päällekkäin (477–609 ja 439–607 ms).
- Esilataus koskee vain valjasta, ei tuotantoa.

### 3.2 Deterministinen mutanttikontrolli (CI, `a3-mutantti`)

- Asetelma: korjattu valjas, jank, `L54_A3_MUTANTTI=384` (lähteet siirretään 384 kehystä). `r1-sovellusvaihto` ja `g6` 44,1 ja 48 kHz:llä, 5 toistoa.
- Hylätty **20/20**:
  - r1: 10 hylkäystä, A3-luokittelija (384 kaikilla raidoilla, B1 ja B2 samaa mieltä).
  - g6: 10 hylkäystä saumaikkunassa.
- Esilataus valmistui ennen ensimmäistä lähdettä 20/20 testissä (26,9–79,2 ms).

**Johtopäätös:** esilataus ei peitä N × 128 -tyyppistä ajoitusvirhettä.

### 3.3 Minimikoe ilman soitinta (CI, kolme selainta)

| Tila | Chromium 141 | WebKit 26.0 | Firefox 142 |
| --- | --- | --- | --- |
| laukaisu (ensimmäinen rekisteröinti soiton aikana) | 0/80 jättämää (kuorma 0 ja 48) | 0/80 jättämää. Nauhurin ensimmäinen `process()` näkee vanhan `currentFrame`-arvon (näennäinen hyppy 75/80), mutta renderöity jättämä on 0 | vain menetelmän artefaktit (kohta 11) |
| kontrolli ja korjattu | 0/80 + 0/80 | 0/80 + 0/80 | artefaktit |
| keskeytys (`suspend()` + `resume()` soiton aikana) | **48 kHz + 48 HRTF-panoroijaa: 10/20 jättämää (9 × 128, 1 × 256)**. 44,1 kHz 0/20, kuorma 0 0/40 | 0/80 | – |

Paikalliset A3-ajot Chromium 158:lla (A3-raportti) näyttivät laukaisutilassa jättämiä raskaalla kuormalla. CI:n Chromium 141 ei näyttänyt niitä minimikokeessa, mutta D2-valjaassa A3 toistui CI:ssä selvästi (kohta 3.1).

**Jäännösriski:** keskeytys soiton aikana tuottaa saman N × 128 -jättämän Chromiumissa (`StopRendering`-polku). Sovelluksen `recoverContext` ajaa `suspend()` + `resume()`:n Soita-painalluksesta ennen soiton aloitusta. Riski koskee siis vain mahdollisia selaimen omia keskeytyksiä soiton aikana, kuten äänilaitteen vaihtoa. Sitä ei ole todennettu laitteella (kohta 14, F4).

## 4. Selainmatriisi (CI 47926794820, ehdokas `fcc47f0a`)

**Kattavuus:**
- D2-saumatestit (`song-d2-saumat.spec.ts`, L5 a–g sekä d ja d2).
- L5.2:n V1/V2-regressiot (`song-d2-saumakorjaus.spec.ts`, g1–g8).
- L5.3:n R1-A-regressiot (`song-d2-r1.spec.ts`).
- 44,1 ja 48 kHz, kuormat normaali ja `L5_KUORMA=jank`.

| Selain | Projektit | Normaali | Jank | Kesto (mediaani) |
| --- | --- | --- | --- | --- |
| Chromium 141 | desktop + phone | **138/138** | **138/138** | 5,6 / 6,0 s |
| Firefox 142 | desktop | **67/69 + 2 ohitettua** | **67/69 + 2 ohitettua** | 8,4 / 9,1 s |
| WebKit 26.0 | desktop + phone | **137/138** (1 esiehto) | **137/138** (1 esiehto) | 6,5 / 7,6 s |
| WebKit, muuttamaton kontrolli (negatiivinen työ) | desktop | **69/69** | – | – |

- **L5.4-esiehto:** 0 hylkäystä missään työssä (kaikki matriisi- ja kontrollityöt).
- **Firefox:** ohitetut ovat `r1-kilpailu` 44,1 ja 48 kHz, perusteltu ohitus kuten L5.3:ssa (tilannekuvakello).
- **WebKit, kaksi testin esiehtoa (desktop 44,1 kHz)**. Nämä eivät ole tuotevirheitä, mutta kohdekäytös jäi kyseisessä ajossa todentamatta.

| Testi | Kuorma | Esiehto | Arvio |
| --- | --- | --- | --- |
| `g6` | normaali | "sovellusvaihto sauman lähellä": tallennettu kohta 10,343 s > 10,2 | Piilotus käsiteltiin noin 370 ms kohdetarkistuksen jälkeen (pääsäikeen ajoitus). Esilataus tehdään kontekstin luonnissa ennen soittoa, joten yhteys on epätodennäköinen. Sama testi läpäistiin WebKitin jank-ajossa ja kontrollissa. |
| `r1-kilpailu` | jank | "ei tuoretta aloitusta": `stall.stalls` 0 ≠ 1 | Sama kilpailupolku jäi ajamatta jo vanhalla valjaalla: L5.3:n CI 47721554672, WebKit phone jank 48 kHz, "raitakohtainen tarkistus aloitti palan tuoreena" = undefined. Läpäistiin WebKitin normaaliajossa ja kontrollissa. |

**Johtopäätös:** esilataus ei aiheuttanut uusia selainkohtaisia virheitä.

## 5. A2: WebKitin renderöintipoikkeama

**Lopputila:** luonnehdittu, avoin. Ei A3:n kaltainen, ei nauhurin numerointivirhe, ei soittimen ajastusvirhe. Mekanismi WebKitin sisällä on todentamatta.

### 5.1 Alkuperäinen havainto

- Ajo: L5.3:n CI 47728984553, WebKit phone, `r1-verkko 44,1 kHz: purku valmis 12 ms`.
- Ikkuna "ennen aukkoa", pahin raita kitara.
- Raakadata (`tulokset/ci/a2/a2-ikkunat.json`) ja analyysi (`skriptit/a2-analyysi.py`, `a2-analyysi.json`):
  - Koko tallennettu ikkuna on tasan 128 kehystä myöhässä (N = 1), ja leikkaus osuu tasan absoluuttiseen pysäytyskohtaan E = 144814 (E mod 128 = 46, ei jaksorajalla).
  - Leikkausmallin jäännös on 2,65·10⁻⁸. Puhtaan siirroksen jäännös on 0,0972, joten nauhurin pysyvä +128-virhe (SIM-225:n hypoteesi) on poissuljettu.
  - Jättämän alku oli ennen ikkunaa.
  - Vanha valjas tallensi vain pahimman raidan, joten muiden raitojen tila jäi tuntemattomaksi.

### 5.2 Uusi tapaus A2-u1 (CI 47926794709, `a2-webkit-puhelin`)

**Asetelma:**
- WebKit phone, `r1-verkko 44,1 kHz 12 ms` ja `r1-loppu 44,1 kHz` (4 ja 40 ms), `SIM_RIIPPUMATON=1`.
- Vuorotellen 10 kierrosta × 4 toistoa × 3 testiä haaraa kohti.

**Tulos:**
- Ennen 1/120, jälkeen 0/120 (p = 0,5, ei eroa).
- Tapaus: `r1-loppu 44,1 kHz: purku valmis 4 ms` haarassa "ennen" (`tulokset/ci/a2/a2-uusinta-tapaus.json`).

**Signaalitason näyttö:**
- Luupin alkupala: F = 181161, E = 232905, o = 0, L = 56320.
- Backing-raita:
  - kehykset 180905–182015 vastaavat mallia tarkasti
  - **kehykset 182016–182143 ovat tasan 128 näytettä digitaalista hiljaisuutta, ja ne alkavat jaksorajalta (182016 mod 128 = 0)**
  - kehyksestä 182144 alkaen raita on tasan 128 kehystä myöhässä
  - jättämä jatkuu pysäytykseen E asti, jossa absoluuttinen stop leikkaa hännän (E mod 128 = 73)
- Mallien jäännökset:
  - pudotusmalli (malli → 128 hiljaista → malli −128 → leikkaus E) koko ikkunassa: 5,0·10⁻¹⁰
  - loppuikkunan leikkausmalli: 4,2·10⁻⁹
- **Kitara- ja laulu-raidat ovat samoilla jaksoilla tarkat** (raitakohtainen jättämä 0, jäännös noin 2·10⁻⁹).
- B1 ja B2 ovat samaa mieltä. Numerointivahti: `currentFramePoikkeaa` 0 ja `nauhuriPoikkeaa` 0.
- Puskurien sisältö ei muuttunut ajastuksen jälkeen (`sisaltoAnalyysissa` 0), eikä altaan paikkaa käytetty uudelleen (`myohemmat` 0).

### 5.3 A1:n uudelleenluokitus (sama perhe)

- Ajo: L5.3:n CI 47728984553, WebKit desktop, `r1-loppu 44,1 kHz 40 ms`.
- Sama luupin alkupala kuin A2-u1:ssä (o = 0, L = 56320, E − F = 51744).
- Loppuikkuna on tasan 128 kehystä myöhässä ja leikkautuu kohdassa E = 228008 (E mod 128 = 40). Leikkausmallin jäännös on 2,1·10⁻⁹, puhtaan siirroksen 5,2·10⁻⁴.
- Pahin kohta on molemmissa E − 403 (sama sisältö).
- A1:n pahin raita oli laulu, 0,0774. Jos backing olisi jättänyt, sen poikkeama samassa kohdassa olisi ollut 0,0837, kuten A2-u1:ssä. **Päättely:** backing ei jättänyt A1:ssä, joten jättämä oli raitakohtainen myös A1:ssä. Tämä edellyttää, että dekoodattu sisältö on ajojen välillä sama, mikä on oletus samasta MP3:sta ja samasta taajuudesta.

### 5.4 Tehtävänannon kysymykset

| Kysymys | Vastaus | Näyttö |
| --- | --- | --- |
| AudioWorkletin ensimmäisen rekisteröinnin vaikutus WebKitissä | Ei jättämää | Minimikoe: laukaisu 0/80 (jank, kuorma 0 ja 48 HRTF-panoroijaa) ja A2-tilat 0/240. A2-u1 sattui soitossa, joka alkoi vasta rekisteröinnin jälkeen. Jättämä on yksittäisen lähteen, ei kaikkien. |
| Kehysnumeroinnin todelliset ja näennäiset hypyt | Näennäinen: WebKitin nauhurin ensimmäinen `process()` näkee vanhan `currentFrame`-arvon (minimikoe 75/80 laukaisussa). Renderöityyn ääneen sillä ei ole vaikutusta. | A2:ssa ja A2-u1:ssä numerointi oli puhdas (siirrot [0]). B2 (ScriptProcessor, ei kehysnumeroita) näki saman poikkeaman. |
| Vastaako alkuperäinen poikkeama A3:n N × 128 -tunnusmerkkiä | Osittain. N = 1 ja leikkaus kohdassa E täsmäävät. Erot: A3:ssa kaikki raidat jättävät yhtä paljon, laukaisijana on rekisteröinti ja selaimena Chromium. A2-perheessä yksi lähde pudottaa yhden jakson kesken soiton. | 5.2 ja 5.3 |
| Nauhurin tilakoneen virhe | Poissuljettu | Puhdas siirros ei sovi (jäännös 0,0972 / 5,2·10⁻⁴), leikkausmalli sopii Float32-tarkkuudella, muut raidat samassa nauhurissa ovat tarkkoja, ja B2 on samaa mieltä. |
| Todellinen renderöidyn äänen virhe | **Kyllä:** WebKit renderöi yhden lähteen jakson hiljaisena ja jatkaa siitä etenemättä | 5.2 |

**Hypoteesi (todentamaton):**
- WebKitin `AudioBufferSourceNode::process` antaa hiljaisuutta jakson ajan etenemättä, jos se ei saa prosessilukkoa (`tryLock`). Lukkoa pitää pääsäie, kun se muuttaa samaa solmua.
- Tämä sopisi raitakohtaisuuteen ja tarkkaan yhden jakson pudotukseen.
- WebKitin lähdekoodia ei tarkistettu (työn GitHub-oikeudet on rajattu tähän repositorioon). Sitä pääsäikeen toimintoa, joka koskisi soivaan lähteeseen noin 73 ms `start()`-kutsun jälkeen, ei ole tunnistettu.

### 5.5 Kohdennettu minimikoe (CI 47931711860)

Kaksi lähdettä, 2,5 s nauhoitus, allaskuorma (`createBuffer` + `copyToChannel` + `decodeAudioData` + pääsäikeen kuorma noin 115 ms välein). Kaappaus AudioWorkletilla ja ScriptProcessorilla.

| Selain | Positiivinen kontrolli (128 kehyksen siirto kesken) | A2-tilat normaali + jank | Kesken syntyneet |Δ| ≥ 64 |
| --- | --- | --- | --- |
| WebKit 26.0 | **20/20 havaittu** (AW ja SP) | 240 koetta, kaikki jättämä 0 | 0 |
| Chromium 141 | 20/20 | 240, kaikki 0 | 0 |
| Firefox 142 | 20/20 (44,1 kHz resamplerin siirros + 128) | 48 kHz: 120 koetta 0. 44,1 kHz: resamplerin vaihtelu 6–39 kehystä | 0, mutta 44,1 kHz:n herkkyys on rajallinen (kohta 11) |

Lisäksi WebKitin kuorma 0 -perusajo uusittiin: 160 koetta, kaikki 0 (aiempi ajo epäonnistui palvelimen käynnistykseen).

**Johtopäätös:** pudotusta ei saatu toistettua ilman soitinta ja D2-valjasta 560 WebKit-kokeessa (A2-tilat 240 ja perustilat 320, positiiviset kontrollit pois lukien). Laukaisija liittyy todennäköisesti johonkin, mitä minimikoe ei sisällä, esimerkiksi soittimen tai valjaan pääsäikeen toimintoon soivalle solmulle.

### 5.6 Testimäärä, epävarmuus ja ehdot

**Havaitut tapaukset:** A1, A2 ja A2-u1, kaikki WebKitissä macOS-CI:ssä, 44,1 kHz:llä ja R1-testeissä.

**Altistus (vain WebKit):**
- Vanha valjas: L5.3:n kaksi CI-ajoa 2 × 632 testiä + A2-työn ennen-haara 120 = 1 384 testiä, 3 tapausta (noin 0,2 % testiä kohti).
- Korjattu valjas: matriisi 276 + kontrolli 69 + A2-työn jälkeen-haara 120 = 465 testiä, 0 tapausta.
- Ero ei ole tilastollisesti merkitsevä (Fisher p ≈ 0,42), joten esilauksen ei voi väittää estävän A2:ta.

**Kuultava vaikutus, jos ilmiö esiintyy tuotannossa:**
- yhden raidan 2,9 ms:n katko (128 näytettä)
- 2,9 ms:n raitaero palan loppuun asti
- palan viimeisten 2,9 ms:n leikkaus

Raitaero on musiikillisesti alle havaintokynnyksen, mutta katko voi kuulua napsahduksena. **Tuotantoesiintymää ei ole testattu.** Tuotanto ei käytä AudioWorkletia, joten WebKit renderöi siellä eri säikeessä.

**Ehdot (GO KORJAUKSIN):**
1. A2 pysyy avoimena issuessa #225.
2. **WebKit-portin tulkintasääntö:** hylkäys, jossa yksi lähde pudottaa jaksorajalla alkavan 128 näytteen hiljaisen jakson, sen jälkeen +128 pysäytykseen asti, muut raidat ovat tarkkoja ja B1 ja B2 ovat samaa mieltä, kirjataan A2-perheen toistumaksi. Ajoa ei uusita sokeasti. Omistaja päättää, estääkö se portin.
3. iPhone Safari -kuuntelukoe (kohta 14).

## 6. A4: c-testin aikakatkaisu

**Lopputila:** mekanismi selitetty. Testiympäristön äänikellon pysähdys sai sovelluksen kellovahdin pysäyttämään soiton suunnitellusti. Testi ei tunnista tätä esiehtona, joten tuloksena on harhaanjohtava aikakatkaisu.

**Uusinta** (CI 47926794709, `a4-webkit-tyopoyta`):
- WebKit desktop, `c 48 kHz: kelaus`, `SIM_RIIPPUMATON=1`, vuorotellen 10 × 5 toistoa haaraa kohti.
- **Hylätty 2/100:** ennen 1/50 ("c-9.95: kohta saavutti 10.95 s") ja jälkeen 1/50 ("c-10.00: kohta saavutti 11 s").

**SIM-225:n diagnostiikka (`a4-diagnostiikka.json`, molemmat tapaukset)**
- `halytys`: "Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."
- Soittimen tila: `soi: false`, `tila: valmis`, `odottaa: false`.
- Kohta pysyi kelauskohdassa (9,95 / 10) koko 8 s:n ajan. Konteksti oli `running`, ja kello eteni sen jälkeen normaalisti (7,9 s / 7,4 s seinäkellon samassa ajassa).
- Pääsäikeen ajastinviive oli 0–3 ms, sivu `visible`, ja MP3-pyynnöt valmistuivat normaalisti.
- Tapahtumat:
  - **ennen-5:** soitto → tauko kohdassa 0,834 (kellovahti, noin 0,94 s soiton alusta, jona aikana ääni eteni vain 0,342 s) → kelaus 9,95 tauolla → ei etenemistä.
  - **jälkeen-9:** ensimmäinen kelaus (9,95) eteni kohtaan 11,13 asti → kellovahdin tauko → kelaus 10,00 tauolla → ei etenemistä.

**Kellovahti** (`SongJourney.tsx`, `contextClock.ts`):
- Soiton aikana verrataan vähintään 1000 ms:n ikkunaa: jos kontekstin kello etenee alle 0,5 × seinäkellon matkan, soitto pysäytetään ja käyttäjää pyydetään painamaan Soita.
- Vahdin laukeaminen edellyttää siis **aitoa ≥ 0,5 s:n äänikellon pysähdystä**.
- Kelaus tauolla ei käynnistä soittoa. Tämä on suunniteltua (PR #92 / D6).

**Resurssit** (top 20 s välein; prosessikohtainen CPU ei ole saatavilla `top -l 1` -näytteestä):
- Molemmat hylkäykset osuivat kuormitettuun näytteeseen (vapaana 18,9 % ja 20,9 %).
- Sama kuormitus oli kuitenkin yleistä koko työn ajan (mediaani 46 % vapaana, 30 % näytteistä alle 20 %), eikä se yleensä johtanut hylkäykseen.
- Resurssiloki on siis yhdenmukainen kuormaselityksen kanssa mutta ei todista sitä.

**Vaihtoehtojen arvio**

| Vaihtoehto | Arvio |
| --- | --- |
| Testiympäristön resurssiongelma | **Todennäköisin alkusyy.** ≥ 0,5 s:n äänikellon pysähdys macOS-CI:n WebKitissä, kuormitettu 4 ytimen VM. Mahdollisesti valjaan worklet-säierenderöinti: WebKit ajaa valjaan AudioWorkletin JavaScriptiä renderöintisäikeessä, mitä tuotanto ei tee. Tätä ei todennettu. |
| Epäonnistunut esiehto | **Kyllä:** "soitto käynnissä kelaushetkellä" ei toteutunut, eikä testi tarkista sitä. |
| Testin ajoitusongelma | Ei. Kohta oli jäätynyt, ja 8 s:n budjetti on moninkertainen. |
| Soittimen etenemiskyvyn todellinen virhe | Ei. Sovellus pysäytti soiton tarkoituksella mitatun kellopysähdyksen vuoksi. |

**Ehto (erillinen rajattu tehtävä, ei tehty):** c-testi tunnistaa kellovahdin tauon (hälytysteksti tai `clockStalled`) ja raportoi sen esiehtona "kellovahti keskeytti soiton". Aikarajoja ei nosteta eikä uusintoja lisätä.

**Tuotantonäkökulma:** vahdin herkkyys lyhyisiin, ohimeneviin pysähdyksiin on tuotesuunnittelun valinta. Muutosta ei tehty. Fyysisessä kokeessa C3:n kellovahtiviestit ovat FAIL.

## 7. L5:n, L5.2:n ja L5.3:n regressiot

| Kokonaisuus | Testit | Tulos (ehdokas tai integroitu puu) |
| --- | --- | --- |
| L5 (D2-saumat, myös d ja d2) | `song-d2-saumat.spec.ts` | CI: Chromium, Firefox ja WebKit kaikki läpi molemmilla kuormilla. Paikallinen Chromium 141, integroitu puu: läpi |
| L5.2 V1/V2 (#245) | `song-d2-saumakorjaus.spec.ts` g1–g8 | CI: kaikki läpi, paitsi WebKitin `g6`:n esiehto kerran (kohta 4) |
| L5.3 R1-A (#248) | `song-d2-r1.spec.ts` | CI: kaikki läpi. Firefox: 2 perusteltua ohitusta. WebKit: `r1-kilpailu`:n esiehto kerran |
| #242:n regressiosuoja | sama valjas, rajat ja ikkunat | Säilyy, koska rajoja, ikkunoita ja hylkäyslogiikkaa ei muutettu. Negatiiviset kontrollit havaitaan (kohta 8) |
| Ääninäytteet ja PCM-referenssit | – | Ennallaan, koska ehdokas muuttaa vain `d2-saumat.ts`:ää |

**Paikallinen integraatioharjoitus** (Chromium 141):
- Täysi harjoituspuu `16924d53`: beta + #242 + #245 + #248 + ehdokas + V4 #237 + B `90554611`, generoidut tiedostot rakennettu uudelleen. D2 E2E desktop + phone **138/138**, lint OK, Vitest **942/942** (57 tiedostoa).
- Build OK kaikissa kolmessa vaiheessa: L5 + ehdokas, + V4, + B.
- Pelkän L5-pinon puu on sama kuin ehdokkaan puu `963db4c0`, joka ajettiin CI-matriisissa (kohta 4).

## 8. Mutaatiokontrollit

**Negatiiviset kontrollit ehdokasvaljaalla** (CI 47926794820, `tulokset/ci/negatiiviset/yhteenveto.json`). Esiehdon epäonnistumista ei lasketa havaitsemiseksi.

| Mutantti | Selain, kuorma | Nyt | L5.3:n viite |
| --- | --- | --- | --- |
| kontrolli | Chromium | 0/69 | 0/36 |
| kontrolli | Firefox normaali ja jank | 0/69 + 2 ohitettua kummassakin | 0/36 + 2 |
| kontrolli | WebKit | 0/69 | 0/36 |
| M-L5-1 / -2b / -3 / -4 | Chromium | 28 / 29 / 32 / 9 (/33) | 28 / 29 / 32 / 9 |
| M-L5.2-0 / -a / -b / -d | Chromium | 9 / 2 / 6 / 2 (/33) | 6 / 2 / 6 / 2 |
| M-L5.3-0 | Chromium | 11 (raja 9 + raitakohtainen tarkistus 2) | 11+2 tai 12+2 |
| M-L5.3-0 | Firefox normaali / jank | 17 / 18 (/34 ajettavaa) | 17–20 / 22 |
| M-L5.3-a | Firefox normaali | 1 | 2–3 (jank 0–2) |
| M-L5.3-b | Firefox jank | 3 | 0–2 |
| M-L5.3-c | Chromium / WebKit | 2 / 2 | 2 / 1–2 |
| M-L5.3-d | Firefox | 36/36 | 36/36 |
| M-L5.3-e | Chromium / WebKit | 36/36 / 36/36 | 36/36 |
| M-L5.3-f | Chromium / WebKit | 14 / 13 | 12+2+1 tai 14+2 / 10+1 |
| M-L5.3-g | Firefox normaali | 4 | 4 (+4 jank) |
| M-A3 (`L54_A3_MUTANTTI=384`) | Chromium jank, tutkimusvaljas | 20/20 | – |

- Kaikki mutantit havaitaan.
- M-L5.2-0 havaitsi enemmän (9 vs 6). Lisähylkäykset ovat `g6` × 2 (aukot 496 ja 763 kehystä) ja `g3` 44,1 kHz:n alivuoto, eli V2:n tarkoitettu tunnusmerkki.
- M-L5.3-0:n Firefox-jank 18 vs 22 sopii ajojen väliseen vaihteluun (L5.3:n normaaliajot 17 ja 20). Ero ei ole merkitsevä (Fisher p ≈ 0,46), eikä se osoita, että esilataus peittäisi virheitä.

**Yksikkötestit, M-L5.2-e ja -f2** (paikallinen, #248:n puu `bdffcc50`, `tulokset/mutaatiot-yksikko/`):

| Mutantti | Hylätty / testit |
| --- | --- |
| kontrolli | 0/70 (läpäisee) |
| M-L5.2-e | 1/70 (Firefoxin kellon viive purun jälkeen) |
| M-L5.2-f2 | 8/70 (tuore aloitus ja R1-A:n tilannekuvaraja) |
| M-L5.2-f | 12/70 |

Aiempi tulos vahvistuu. Uutta laajaa Firefox-sarjaa ei rakennettu. E2E-havainnon puuttuminen M-L5.2-e:ltä on aiemmin tunnettu (L5.2: 2/93 kuormassa). Konkreettista, merkittävää käyttäjävaikutusta ilman yksikkötestikattavuutta ei löytynyt, joten erillistä löydöstä ei tehty.

## 9. Lopullinen minimaalinen muutosehdotus ja integraatioharjoitus

**Ehdotus:** haara `qa/225-l54-l5-ehdokas` @ `fcc47f0a687848b63d8a63869427d07cdb1d3407` (puu `963db4c0cba6c3741cf0891a1359a44c7ff7ec4b`), #248:n päällä.

**Muutos:** vain `tests/e2e/fixtures/d2-saumat.ts` (+35/−1).
1. `installSeamProbe` korvaa `window.AudioContext`:n aliluokalla, joka lataa konstruktorissa prosessorin rekisteröivän AudioWorklet-moduulin (Blob, `process()` palauttaa `false`). Samalla kirjataan, montako lähdettä kontekstissa aloitettiin ennen valmistumista.
2. `attachSeamRecorder` tarkistaa esiehdon `L5.4-esiehto` ja hylkää, jos esilatausta ei ole, jos se epäonnistui tai jos lähteitä aloitettiin ennen sitä.

**Ei muuteta:**
- tuotantosoitinta, bundleja, rajoja, ikkunoita tai hylkäyslogiikkaa
- d- ja d2-testejä, ääninäytteitä tai PCM-referenssejä
- tutkimusdiagnostiikka (`valmisMs`, renderkuorma, mutantti- ja haarakytkimet) jää QA-haaroihin

Tutkimusvaljaan esilatausmekanismi (CI:n ennen/jälkeen) on sama: sama moduuli, sama konstruktorikutsu ja sama esiehto.

### Paikallinen integraatioharjoitus nykyistä betaa vasten (ei pushattu)

| Vaihe | Tulos |
| --- | --- |
| beta `334d3a84` + #242 `def87dfc` + #245 `880bf19c` + #248 `bdffcc50` | Puhdas yhdistyminen. Puu = #248:n puu `c9ab22d8` |
| + ehdokas `fcc47f0a` | Puhdas. Puu = ehdokkaan puu `963db4c0` |
| + V4 #237 `610de840` | Ristiriita vain generoiduissa tiedostoissa (`assets/harjoittelija/app.js`, `app.js.map`, `kitaraharjoittelija.html`:n versiotiiviste), ratkaistu rakentamalla uudelleen. V4:n muu muutos `harjoittelija/audio.ts`:ään on vain virheviesti |
| + B-ehdokas `90554611` (sisältää V4:n) | Sama: vain generoidut tiedostot. B muuttaa lisäksi `playwright.regressio-d2-macos.config.ts`:ää, `playwright.regressio-webkit.config.ts`:ää ja `tools/playwright-server.py`:tä ilman päällekkäisyyttä L5:n kanssa |
| Lopputila | `16924d53` (puu `f6ab87f7`), vain paikallinen |

Bundlet syntyvät lähteistä toistettavasti. `app.js.map`-erot johtuvat ympäristön `node_modules`-symlinkkipoluista, ja ne palautettiin.

### #249:n QA-aineisto (paikallinen)

- `e262c60e` + `fcc47f0a`: kaksi additiivista ristiriitaa `d2-saumat.ts`:ssä (probe-kentät ja `attachSeamRecorder`:n tyyppi). Molemmat kentät säilytettiin (`tulokset/integraatio/sim249-ristiriidan-ratkaisu.diff`).
- tsc ja eslint OK.
- D2 E2E desktop, `SIM_RIIPPUMATON=1`, Chromium 141: **69/69**, 0 esiehtohylkäystä (`sim249-d2-chromium141-yhteenveto.json`).

**Konfliktit L5:n, V4:n ja B:n välillä:** vain generoidut tiedostot. Muiden agenttien toteutuksiin ei koskettu.

## 10. Avoimet todelliset ohjelmistovirheet

- **Sovelluksen tai soittimen todellisia virheitä ei löytynyt.**
- **A2-perhe (WebKit):** todellinen renderöity poikkeama selaimen tasolla, laukaisija tuntematon (kohta 5). Avoin.
- **Chromiumin `StopRendering`-polku:** keskeytys soiton aikana tuottaa N × 128 -jättämän ja hännän leikkauksen (minimikoe). Sovellus ei aja keskeytystä soiton aikana, mutta selaimen omat keskeytykset, kuten äänilaitteen vaihto, ovat todentamatta. Jäännösriski.
- **A4:** ei ohjelmistovirhe. Testin diagnostiikkapuute (kohta 6).

## 11. Mittausvaljaan tunnetut rajoitteet

- **WebKit:** nauhurin ensimmäinen `process()` näkee vanhan `currentFrame`-arvon. Numerointivahti tunnistaa tämän näennäiseksi hypyksi, eikä se näy renderöidyssä äänessä.
- **WebKit, renderöintisäie:** valjaan AudioWorklet siirtää WebKitin renderöinnin worklet-säikeeseen, mitä tuotanto ei tee. A2- ja A4-havainnot voivat siksi olla valjasriippuvaisia (todentamatta).
- **Firefox 44,1 kHz:** resamplerin 12–14 kehyksen vakiosiirros ja kesken vaihteleva 6–39 kehyksen siirros (minimikoe). Firefoxissa vain |Δ| ≥ 64 tulkitaan jättämäksi. 44,1 kHz:n myöhäisen pudotuksen havaitsemisherkkyys on rajallinen, koska kirjataan vain 4 yleisintä siirrosta ja 6 ensimmäistä muutosta. Laukaisu- ja korjattu-tiloissa näkyy myös negatiivisia arvoja, koska pilotti alkaa tilannekuvakellon vuoksi myöhään.
- **Vanha raakadata:** vain pahimman raidan ikkuna tallennettiin (A1, A2). L5.4:n raitakohtainen `jattama` korjaa tämän tutkimusvaljaassa.
- **Esiehtojen herkkyys kuormassa:** `g6`:n ja `r1-kilpailu`:n esiehdot epäonnistuvat WebKit-CI:ssä satunnaisesti, jolloin kohdekäytös jää kyseisessä ajossa todentamatta (L5.2/L5.3-käytäntö).
- **Kuorma-ajot eivät ole porttia.** A3 näkyy CI:ssä vain kuormassa.
- **`c`-testi** ei tunnista kellovahdin taukoa (kohta 6).
- **Resurssiseuranta macOS-CI:ssä:** `top -l 1` ei anna prosessikohtaista CPU:ta.
- **CI-artefaktit** säilyvät 14 päivää. Tiiviit tulokset on tallennettu tähän hakemistoon.

## 12. Commitit ja Git-puut

| Haara | Commit | Sisältö |
| --- | --- | --- |
| `qa/225-l54-final` | `b3148483` | CI-työnkulut ja skriptit (A3, matriisi, WebKit A2/A4, minimikoe, raakadata) |
| `qa/225-l54-final` | `62237ca1` | A2:n kohdennettu minimikoe |
| `qa/225-l54-final` | tämä commit | Raportti, tulokset ja `a2-analyysi.py` |
| `qa/225-l54-l5-ehdokas` | `fcc47f0a687848b63d8a63869427d07cdb1d3407`, puu `963db4c0cba6c3741cf0891a1359a44c7ff7ec4b` | Minimaalinen valjaskorjaus #248:n päällä |
| `qa/225-l54-a3` | `fe3afd32688b266bb2249ca2823e51007604edb5`, puu `329bb47eb91916bcbe5b8e0fb839b0daaa3dd218` | A3-juurisyyanalyysi (ennallaan) |

Paikalliset harjoituspuut (ei pushattu):
- integraatio `16924d5330dbb38c4faefb3f5c8711c21bfc154f` (puu `f6ab87f7bd4cfa62ac1cc9bcb14999e271650b1d`)
- #249 + ehdokas `a5b7fb8950031e075776e65703675d316f1634c2` (puu `c72b86ed5cb8e0be016aa691d842927f90fcc769`)

## 13. Suositeltu integraatiojärjestys

1. #242 → beta
2. #245 → beta
3. #248 → beta
4. **L5.4-valjaskorjaus `fcc47f0a`**, esimerkiksi #248:n jatkoksi tai omana PR:nään #248:n päälle
5. (#249:n QA-aineisto, jos se otetaan mukaan) ratkaistaan additiivisesti: molemmat probe-kentät säilyvät
6. V4 #237 ja B-ehdokas omistajan päätöksen mukaan

Rakenna generoidut bundlet (`npm run build`) jokaisen vaiheen jälkeen. Aja D2-regressio (Chromium desktop + phone) ja Vitest jokaisen vaiheen jälkeen.

Mitään näistä ei ole yhdistetty. Jokainen vaihe vaatii omistajan hyväksynnän.

## 14. Omistajalle jäljellä olevat fyysiset kokeet

- **Pöytäkirja:** `docs/qa/225-a-aanentoisto/laitetesti.md` ja issuecomment-7442869740. SIM-225:n luokittelu: `docs/qa/225-sim/README.md` §11.
- **Kaikki ★-rivit ovat pakollisia, ja F5 on pakollinen.** L5.4 ei poista yhtään koetta.

L5.4:n havaintojen perusteella korostettavat:

| Koe | Miksi |
| --- | --- |
| iPhone Safari: A8 (looppisauma kolmesti) ja A12 (koko kappale kuunnellen) | A2-perhe sattui luupin alkupalassa ja R1-tilanteissa. Kuuntele yksittäisen raidan napsahduksia saumojen jälkeen. Laulun tai kitaran mykistys (A3) helpottaa erottamista. |
| iPhone ja Android: C3 (Bluetooth, kylmä käynnistys) ja B1–B3 | Kellovahdin viestit ("Ääni pysähtyi") ovat FAIL (A4:n mekanismi). |
| Chromium, työpöytä ja Android: F4 (äänilaitteen vaihto kesken soiton) | `StopRendering`-polun jäännösriski: hyppy palan lopussa laitteen vaihdon jälkeen. |
| 44,1 ja 48 kHz:n laitteet | A2- ja A4-havainnot ovat taajuuskohtaisia (44,1 / 48). |

Automaattiset tulokset eivät korvaa näitä. Tätä ei pidä tulkita fyysisen laitteen tai musiikillisen laadun hyväksynnäksi.

## 15. Toistettavuus

```bash
# CI-lokin haku ja purku (työn tunniste ajon jobs-listasta)
gh api repos/ristotoivanen/Musiikin-kartta/actions/jobs/<id>/logs > loki.txt
python3 -I docs/qa/225-l54-final/skriptit/lokista.py loki.txt '*' purettu/

# A3-yhteenveto (CI-työn sisällä sama komento)
python3 -I docs/qa/225-l54-a3/skriptit/yhteenveto.py "ennen=tulokset/ennen-*.json" "jalkeen=tulokset/jalkeen-*.json" \
  --json yhteenveto.json --poimi tapaukset --testit testit.json

# A1/A2/A2-u1-ikkunoiden analyysi
python3 -I docs/qa/225-l54-final/skriptit/a2-analyysi.py docs/qa/225-l54-final/tulokset/ci/a2/a2-ikkunat.json

# Matriisin ja negatiivisten kontrollien yhteenveto
python3 -I docs/qa/225-l54-final/skriptit/matriisi-yhteenveto.py --liitteet --json matriisi.json tulokset/

# Minimikoe (palvelin hakemistossa skriptit/minimikoe: python3 -m http.server 8791 --bind 127.0.0.1)
KOE_SELAIN=webkit node docs/qa/225-l54-final/skriptit/minimikoe/koe.mjs http://127.0.0.1:8791/index.html 20 \
  44100,48000 pitka,kuormitus,pitka-sp,kuormitus-sp 0 0

# Paikallinen Chromium 141 (ehdokkaan regressio)
PLAYWRIGHT_BROWSERS_PATH=<selainpolku> npx playwright test -c playwright.config.ts tests/e2e/song-d2-saumat.spec.ts \
  tests/e2e/song-d2-saumakorjaus.spec.ts tests/e2e/song-d2-r1.spec.ts --project=desktop --workers=1 --retries=0 --trace off
```

**Tulokset** (`tulokset/`)

`ci/` (CI-ajoista purettu):

| Polku | Sisältö |
| --- | --- |
| `a3/{normaali,jank,vahvistettu,mutantti}/` | `yhteenveto.json`, `matriisi.json`, `testit.json` |
| `matriisi/` | selainmatriisin yhteenvedot |
| `negatiiviset/yhteenveto.json` | 25 negatiivisen kontrollin tilat ja luokat |
| `a2/` | `a2-ikkunat.json` (A1:n, A2:n ja A2-u1:n ikkunat), `a2-analyysi.json`, `a2-uusinta-tapaus.json`, A2-työn yhteenveto, testit ja resurssiloki |
| `a2/minimikoe/` | minimikokeiden tulosteet: perus = ajo 47926794709, a2koe = ajo 47931711860 |
| `a4/` | `yhteenveto.json`, `testit.json`, `matriisi.json` (sisältää `a4-diagnostiikka.json`-liitteet), `resurssit.log` |

Paikalliset ajot:

| Polku | Sisältö |
| --- | --- |
| `integraatio/` | integroidun puun D2 E2E, lint ja Vitest sekä #249-yhteensopivuus ja ristiriidan ratkaisu |
| `mutaatiot-yksikko/` | M-L5.2-e, -f2, -f ja kontrolli yksikkötesteillä |
