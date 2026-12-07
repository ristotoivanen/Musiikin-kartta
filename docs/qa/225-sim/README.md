# #225 / SIM-225: Äänentoiston loppuvarmennus ja automatisoitu iOS Safari -hyväksyntäympäristö

**Tila 7.12.2026:** tutkimus- ja QA-haara `qa/225-sim`. Haaraa ei yhdistetä. Tuotantokoodia ei ole muutettu.

Tämä raportti ei ole fyysinen hyväksyntä. Simulaattorin mikrofoni on Macin äänitulo, ja ääntä ei ole kuunneltu.

## 0. Tiivistelmä

**SIM-0: avoimet äänilöydökset**

| Löydös | Tulos |
| --- | --- |
| Riippumaton varmennus | Kaksi uutta kaappaustapaa, jotka eivät käytä nauhurin kehysnumerointia, ks. kohta 2.1 |
| **A3** (Chromium, 44,1 kHz) | **Todellinen renderöidyn äänen poikkeama, ei mittausvirhe.** Toistui CI:ssä 1/100. Kolme menetelmää näkee saman poikkeaman (0,236), ja nauhurin numerointi oli oikein. Juurisyy on auki. |
| **A2** (WebKit) | Ei toistunut 110 CI-ajossa eikä iOS-simulaattorissa. Säilyy avoimena, mutta seuraava esiintymä luokitellaan nyt automaattisesti. |
| **A4** (c-testin aikakatkaisu) | Ei toistunut 40 ajossa. Vianmääritys lisätty. |

**Mutaatiot lopullisella valjaalla (#248:n tarkka puu)**
- Muuttamattomat kontrollit ovat puhtaat kaikissa kolmessa selaimessa.
- M-L5.2-f kaatuu vain aikakatkaisuun, joten sitä ei lasketa havaituksi.
- M-L5.2-e ja tarkennettu M-L5.2-f2 eivät tule havaituiksi. Tämä on regressiosuojan kattavuusaukko.

**SIM-1–SIM-7: iOS Safari -simulaattori**
- Pysyvä testausympäristö: `scripts/qa/ios-safari/`.
- Kolme laitekokoa, 126 sivua kahdella laitteella, 0 JS-virhettä, 0 vaakavieritystä.
- D2-soitin, koeyhdistelmä K: 20 äänikoetta. Renderöity ääni vastasi mallia kolmella menetelmällä kaikissa ikkunoissa, eikä hiljaisia virheitä syntynyt.
- 6 minuutin rasituskoe: muisti ei kasvanut.
- V4-korjaus toimii simulaattorissa. Negatiivinen kontrolli RC:llä toisti alkuperäisen vian.
- Tallennusketju H → A → B → A → B säilytti testatut tiedot (koe-ehdokkaat).

**Julkaisuesteet:**
- P0/P1-tasoisia vikoja ei löytynyt.
- A3 (P2-ehdotus) on ehto #248:n integraatiolle.
- Tuotanto on yhä **NO-GO**: fyysiset kokeet, F5 ja omistajan hyväksynnät puuttuvat.

## 1. Lähtötila ja testatut puut

| Tunnus | Puu | Commit / Git-puu | Käyttö |
| --- | --- | --- | --- |
| #248 | L5.3, `claude/225-l53-r1-ajastus` | `bdffcc50` / `c9ab22d8` | SIM-0 (CI), mutaatiot (tarkka puu tarkistettu työnkulussa) |
| #245 | L5.2 | `880bf19c` | SIM-0-vertailu: soitinbundle #245, valjas #248+SIM |
| RC | `release/2026-12` (#233) | `60861de6` / `51351bf1` | SIM-2 (iPad mini, 18 Pro Max), SIM-4:n V4-kontrolli |
| **K** | **Paikallinen koeyhdistelmä, ei pushattu:** #248 `bdffcc50` + #237 `610de840`, generoidut tiedostot käännetty uudelleen (`npm run build`), yksikkötestit 138/138 | `23a8bde2` / `b9417888` | SIM-3, SIM-4, SIM-6 |
| H | `main` (historiallinen tuotanto) | `68b8a772` / `d39540c7` | SIM-7 |
| A (koe-ehdokas) | `codex/225-storage-reliability-a` | `c1bc30cb` / `ef41aed7` | SIM-7. Ei hyväksytty A. |
| B (koe-ehdokas) | `codex/225-uusi01-4-b-candidate` | `4660d8aa` / `87ae89dd` | SIM-7. Ei hyväksytty B. |
| QA | `qa/225-sim` (pohja #248) | `c14f5cfa`, `29686cdd`, `6c5ac865` ja tämä raportti | Valjas, työnkulut, ympäristö |

**Ympäristö (`tulokset/inventaario.json`):**
- macOS 27.2.1, Xcode 27.2 (27B52)
- iOS 27.2 -ajonaikaiset 24B8117 ja 24B91016s, MobileSafari 27.2 (8625.2.8.x)
- Laitteet:
  - iPhone 16 Pro – RC 225 (402 pt)
  - iPhone 18 Pro Max (440 pt)
  - iPad mini A20 Pro (744 pt, Safari pyytää työpöytäsivuston)
- iPhone 17e oli toisen istunnon käytössä, eikä siihen koskettu.

## 2. SIM-0: avoimien äänilöydösten loppuselvitys

### 2.1 Menetelmä: nauhurista riippumaton varmennus

Valjas: `tests/e2e/fixtures/d2-saumat.ts`, valinta `SIM_RIIPPUMATON=1`. Ilman valintaa valjas toimii kuten #248:ssa.

**Pilotti**
- Samaan AudioContextiin ajastetaan silmukkalähde, jonka arvo on kehysnumero + 1.
- Arvo kertoo jokaisesta renderöidystä näytteestä sen todellisen kehyksen ilman `currentFrame`-arvoa.
- Lähteen alkuhetken käsittely kalibroidaan saman moottorin offline-kontekstissa. Chromium, WebKit ja iOS Safari interpoloivat: ensimmäinen arvo on 1,5, ja kerroin c = −0,5.
- Pilotin kelpoisuus tarkistetaan: ensimmäinen arvo on kalibroitu ja alkaa odotetusta kehyksestä.

**Numerointivahti**
- AudioWorklet kirjaa jokaisesta jaksosta `currentFrame`-arvon, pilotin arvon ja nauhurin numeroinnin samalla tilakoneella kuin nauhuri.
- Vahdin laskurit vastasivat nauhurin laskureita kaikissa 370 ajossa.
- Näin jokainen kehysnumerointihyppy tunnistetaan jakson tarkkuudella.

**B1 ja B2**
- B1: AudioWorklet-rengas, johon raidat kirjataan pilotin kehysnumerolla.
- B2: täysin erillinen kaappaus. ScriptProcessorNode toimii pääsäikeessä eri toteutuksella, ja kehysnumero tulee pilotista.
- Analyysi vertaa jokaista ikkunaa samaan malliin kuin nauhurin vertailu.
- Hylkäysviestiin lisätään B1:n ja B2:n tulos sekä nauhurin siirros. Hyväksyntäehtoja ei muutettu.

**Valjaan omat virheet, jotka löytyivät ja korjattiin**
- Pilotti alkoi CI:ssä kolmesti 1279 kehystä myöhässä, kun solmujen luonti pysäytti äänisäikeen 46 ms:n ennakolla. Korjaus: 250 ms:n ennakko ja kelpoisuustarkistus.
- Pilotin 90 s:n silmukan kiertoa ei tunnistettu interpoloidusta kiertonäytteestä. Korjaus: kierto tunnistetaan odotetusta arvosta.
- Kumpikaan ei vaikuta CI-ajojen 47757211377 A3-tulokseen. Pilotti oli kelvollinen, ja ajot olivat alle 90 s. #245:n kolme myöhästynyttä pilottia on tunnistettu jälkikäteen vakiosiirroksesta 1279.

### 2.2 Ajot

| CI 47757211377 | Soitin | Testit | Tulos |
| --- | --- | --- | --- |
| Chromium, kuorma (jank), 44,1 kHz: `r1-sovellusvaihto` + `g6` × 50 | #248 | 100 | **99/100.** A3 toistui kerran (`r1-sovellusvaihto`). |
| Chromium, kuorma, 44,1 kHz: `g6` × 50 | #245 | 50 | 50/50 |
| WebKit puhelin (macOS-15-intel), 44,1 kHz: g5, g7, r1-verkko 12/6/2 ms, r1-loppu × 10 | #248 | 70 | 70/70 |
| WebKit puhelin, 44,1 kHz: g5, g7 × 20 | #245 | 40 | 40/40. Kolmessa ajossa pilotti oli myöhässä, joten B on todentamaton. |
| WebKit työpöytä, 48 kHz: L5 c × 40 (A4) | #248 | 40 | 40/40 |

Kehysnumerointi, 0,7 miljoonaa jaksoa:
- Chromiumin `currentFrame` jäi 27 jaksossa 1–2 jaksoa pilotista jälkeen. Nauhurin tilakone korjasi kaikki: nauhurin numerointi oli 0 kertaa väärin.
- WebKitissä `currentFrame` vastasi pilottia aina.

### 2.3 Luokittelu

**A3: todellinen äänipoikkeama, juurisyy auki.** Raakadata: `tulokset/a3-tapaus-chromium-r1-sovellusvaihto.json`.

Havaittu:
- Tapaus syntyi Chromiumissa 44,1 kHz:llä. Sovellusvaihdon jälkeen luotiin uusi AudioContext, ja sitä seurasi verkko-odotus.
- Poikkeama oli palan (F 33565–E 107800) viimeisissä ≥ 1024 kehyksessä ennen verkko-odotuksen aukkoa, kitararaidalla.
- A, B1 ja B2 antoivat saman arvon (0,2356 kehyksessä 107468). Nauhurin numerointi oli 0/11 jaksoa väärin, kaappaus oli täydellinen eikä puuttuvia kehyksiä ollut.
- Aukon jälkeinen ikkuna vastasi mallia.
- **Mittausvirhe on poissuljettu.**

Juurisyytä ei löytynyt (`skriptit/a3-*.mjs`):
- Renderöity sisältö ei vastaa yhtäkään raitaa tai kanavaa missään kappaleen kohdassa samalla interpolointivaiheella. Täyshaku 1e-3:n tarkkuudella.
- Myöskään jäännös (renderöity − malli) ei vastaa mitään raitaa.
- Altaan paikan ylikirjoitus ei selitä tapausta: tapahtumien mukaan seuraava pala purettiin uuteen paikkaan (`allas`, `pala`), eikä sisältö ole purettua ääntä.

Esiintyvyys:
- Tämä ajo 1/100. L5.3: 3/166 ja paikallisesti 1/~60.
- Ei ole esiintynyt WebKitissä, Firefoxissa eikä iOS-simulaattorissa.
- #245:llä ei voi ajaa `r1-sovellusvaihto`-testiä. `g6` meni läpi #245:llä 50/50 ja #248:lla 50/50.

**A2: luokittelematon, säilyy avoimena.** Ei toistunut 70 + 40 WebKit-ajossa eikä iOS-simulaattorin 20 äänikokeessa. WebKitin `currentFrame` ei poikennut pilotista kertaakaan, joten L5.3:ssa havaittua nauhurin hyppyä ei saatu esiin. Uusi valjas luokittelee seuraavan esiintymän automaattisesti: numerointivahti ja B1/B2. Uusintoja ei jatkettu tämän pidemmälle.

**A1** (L5.3, WebKit, −128): nauhurin tilakone jää pysyvästi +128 edelle, jos `currentFrame` kerran hyppää eteenpäin ja palaa sitten oikeaan arvoon. Mekanismi on mahdollinen. Tätä ei havaittu yhdessäkään tämän tutkimuksen jaksossa.

**A4: ei toistunut 40 ajossa.** c-testi tallentaa nyt aikakatkaisusta vianmääritystiedot (`a4-diagnostiikka.json`), joiden avulla seuraava esiintymä voidaan luokitella:
- äänikellon eteneminen ja nopeus;
- soittimen tila ja tapahtumat;
- kellovahdin hälytys ("Ääni pysähtyi");
- MP3-pyyntöjen ajat;
- pääsäikeen ajastinviive.

### 2.4 Mutaatiot lopullisella valjaalla (CI 47757478605)

Ajo tehtiin #248:n tarkassa puussa: työnkulku tarkistaa Git-puun `c9ab22d8`. Skripti on `skriptit/mutaatiot.mjs`, L5.3:n skripti täydennettynä f2:lla, toistoilla ja hylkäysperusteiden luokilla.

| Selain, kuorma | Kontrolli | M-L5.2-e | M-L5.2-f | M-L5.2-f2 |
| --- | --- | --- | --- | --- |
| Firefox, normaali | 67/69 + 2 ohitettua (r1-kilpailu tilannekuvakellolla) | 134/138 + 4 ohitettua: **ei havaittu** | 33/69. Kaikki 36 hylkäystä ovat aikakatkaisuja kellon lajin odotuksessa: **ei lasketa havainnoksi** | 134/138: **ei havaittu** |
| Firefox, kuorma | 67/69 + 2 ohitettua | sama: ei havaittu | sama: ei lasketa | ei havaittu |
| Chromium normaali / kuorma | 69/69 / 69/69 | – | – | – |
| WebKit | 69/69 | – | – | – |

- **M-L5.2-f2** poistaa tuoreen kellon odotuksen vasta, kun kellon laji on mitattu. Mittaus säilyy, joten testit eivät kaadu esiehtoon.
- Regressiosuoja ei havaitse f2:ta. Kaksi selitystä on mahdollisia:
  - R1-A:n tilannekuvaraja, johon sisältyy kellon vanheneminen, tekee odotuksesta tarpeettoman;
  - testit eivät aja polkua, jolla odotuksella on merkitystä.
- Omistajan päätös (kohta 12): kohdennettu testi tai dokumentoitu ekvivalenssi.

## 3. SIM-1: pysyvä iOS Safari -testausympäristö (`scripts/qa/ios-safari/`)

| Osa | Tehtävä |
| --- | --- |
| `sim.py` | Kaikki apukomennot `--help`-tulosteessa. Tila tallentuu hakemistoon `$SIM_TILA`, laite valitaan muuttujalla `SIM_UDID` tai valitsimella `--laite`. Komennot: `inventaario`, `kaynnista`, `palvelin`, `tarkastin`, `avaa [--tuore]`, `js`, `mittaa`, `koukku [valjas] [--lataa]`, `skenaario`, `siirry`, `nappi`, `kuva`, `muisti`, `ulkoasu`, `siivous [--sammuta]` |
| `wird.py` | Web Inspector -silta oikeaan Safariin `webinspectord_sim`-soketin kautta. Laite valitaan soketin omistavan `launchd_sim`-prosessin perusteella. Rajapinnat: `/eval`, `/cmd` (`Page.setBootstrapScript`, `Network.*`, `DOM.getAccessibilityPropertiesForNode`), `/intercept`, `/reconnect?url=` |
| `palvelin.py` | Staattinen palvelin: Range-tuki ja `no-cache`. Juuri voidaan vaihtaa symbolisella linkillä samassa originissa (SIM-7). |
| `bootstrap.js` | Passiivinen mittauskoukku: AudioContextit ja tilat, lähteet, purut ja puskurit, `getUserMedia`, raidat, `audioSession`, virheet, `pagehide`/`pageshow persisted` |
| `rakenna-valjas.sh` | D2-saumavaljas (A, B1, B2) simulaattorin bootstrap-skriptiksi (esbuild IIFE) |
| `skenaariot/aani.js`, `kestot.js`, `tallennus.js` | SIM-3, SIM-6 ja SIM-7 |
| `kierros.py`, `mittaukset/*.js`, `ax.py` | SIM-2 ja SIM-5: asettelu, kosketuskohteet, kontrasti, linkit, JS-virheet ja WebKitin AX-puu |
| `tallennusketju.py` | SIM-7: H → A → B → A → B |

**Rajoitukset**
- `safaridriver` ei toimi iOS 27.2 -simulaattorissa.
- Kosketukset, kääntö ja HOME tehdään simulaattorin ohjaustyökalulla tai käsin. Komentorivi ei lähetä kosketuksia: idb ja AppleScript vaatisivat uusia järjestelmäkomponentteja tai käyttöoikeuksia.
- AudioContext avautuu vain oikeasta napautuksesta.
- iOS Safari keskeyttää taustalle jääneen välilehden ajastimet. `simctl openurl` avaa uuden välilehden etualalle, mikä pysäytti ensimmäisen kahden välilehden SIM-7-ketjun.
- Mittauskoukku ei nähnyt `getUserMedia`-kutsua yhdessä BFCachesta palautetussa dokumentissa. Mikrofonin tila on luettava myös sovelluksen omista tilaviesteistä.
- Pilotti ja kaappaukset lisäävät mittaustilassa kuormaa. Ne ovat mittauksia, eivät tavallisen käyttäjän istuntoja.

**Siivous:** omat palvelimet (8782–8785), sillat (8795–8797) ja simulaattorit (16 Pro, 18 Pro Max, iPad mini) on pysäytetty. Portti 8768 ja iPhone 17e kuuluvat muille.

## 4. SIM-2: koko sivuston mobiilivarmennus (RC `60861de6`)

| Laite | Sivuja | Vaakavieritys | JS-virheet | Rikkinäiset kuvat | Nimettömät ohjaimet |
| --- | --- | --- | --- | --- | --- |
| iPad mini, pysty (756 CSS px) | 126 (koko linkkikierros) | 0 | 0 | 0 | 0 |
| iPad mini, vaaka (1158 × 670) | 20 pääsivua: 4 pääosiota, kirja, 8 oppimisaihetta, soittimet, pelit | 0 | 0 | 0 | 0 |
| iPhone 18 Pro Max, pysty (440 px) | 126 | 0 | 0 | 0 | 0 |

**Pienet kosketuskohteet**
- Erillisiä alle 24 px korkeita linkkejä on 37–42 sivulla: lähdeluetteloiden linkit ja "Avaa omalla sivullaan" (20 px). Sama P3-huomio on RC-testissä (K1).
- Valintaruudut (16–19 px) ja liukusäätimet (16 px): kosketusalue on label-elementissä (44 px, RC-testi), joten tarkistin raportoi pelkän ohjaimen. Tämä on tarkistimen rajoite.

**Kontrasti**
- Sävelverkon nimikkeet C4/C5 saivat tuloksen 1,16:1. Tämä on väärä hälytys: tumma teksti on vaaleilla ympyröillä, eikä tarkistin näe taustaa (kuvakaappaus tarkistettu).

**Navigointi**
- Uudelleenlataus, BFCache (`pageshow persisted: true`), Takaisin ja sovellusvaihdot on todennettu SIM-3:ssa ja SIM-4:ssä.
- Takaisin-ja-eteenpäin-pyyhkäisyt, 200 %:n zoomaus, kosketusnipistys ja pelien läpipelaus (16 Pro ja 17e) testattiin 5.12. RC-testissä (#225 issuecomment-7436601480). Niitä ei uusittu, koska RC on sama puu.

## 5. SIM-3: D2-äänentoisto (K, iPhone 16 Pro, iOS 27.2 -simulaattori, mittausvaljas)

Jokaisessa kokeessa ensimmäinen Soita tehtiin oikealla napautuksella. A tarkoittaa nauhuria, B1 ja B2 riippumattomia kaappauksia. Raja on 1e-6.

| Koe | 48 kHz normaali | 48 kHz akustinen | 44,1 kHz normaali |
| --- | --- | --- | --- |
| Kylmä käynnistys (uusi Safari-prosessi) ja saumat 10 s ja 20 s | PASS (viive 75 ms) | PASS (63 ms)¹ | PASS (63 ms) |
| Toistuvat kelaukset soiton aikana (7 kelausta, sitten 10,5 s soittoa) | PASS, 2 saumaa | PASS, 2 saumaa | PASS, 2 saumaa |
| Tauko 9,88 s:ssa, 2 s, jatko | PASS | – | PASS |
| Loopin raja | PASS | PASS | PASS |
| Kappaleen loppu (pysähtyy kohtaan 212,17 s) | PASS | PASS | PASS |
| Raitojen vaihto sauman yli (taso 0,78 → 0 → 0,78) | PASS | – | PASS |
| Miksaus (äänenvoimakkuus 30/100/0/70 %) | PASS (tasot lineaariset, ei uusia lähteitä) | – | – |
| Verkko-odotus, purku 40 ms ennen saumaa | PASS, saumaton | – | – |
| Verkko-odotus, purku 6 ms ennen saumaa | – | – | **Ilmoitettu alivuoto** (8 ms myöhässä, raja 768), ääni oikein, ilmoitus "Ladataan valittua kohtaa…" |
| Sovellusvaihto: HOME 20 s ja paluu | PASS. Tausta pysäytti kohtaan 12,16 s. Yksi napautus jatkoi samasta kohdasta uudessa kontekstissa (vanha suljettu), saumat oikein. | – | – |

¹ Alkuikkuna oli ennen pilotin alkua, joten B ei kattanut sitä. Korjattu skenaariossa: 350 ms:n odotus.

**Yhteenveto**
- 20 koetta, 0 hylkäystä, kaikki A/B1/B2 samaa mieltä.
- `currentFrame` ei poikennut pilotista.
- Kellon laji oli suora, purske 512, aloitusviive 63–138 ms.
- Tulokset: `tulokset/sim3/`.

Ei testattu:
- kuuntelu;
- todellinen iOS-äänikeskeytys (puhelu, Siri);
- lukitus;
- kaistanrajoitus (simulaattorista puuttuu `setEmulatedConditions`).

## 6. SIM-4: mikrofoni ja äänisessio (K, iPhone 16 Pro)

Simulaattorin mikrofoni on Macin äänitulo (`MicrophoneBuiltIn`), joten tulos ei ole fyysinen näyttö.

| Rivi | Tulos (simulaattori) |
| --- | --- |
| M1 lupakysely | PASS: Safari kysyy luvan ("localhost haluaa käyttää mikrofonia"). Sallimisen jälkeen raita on live ja taso "alle äänikynnyksen". |
| M2 epääminen | PASS: NotAllowedError ja selkeä ohje, sivu toimii (virtuaalinen vastaus mainitaan) |
| M3 nopeat avaukset ja sulkemiset | PASS: 10 painallusta 1 s:n välein ja 9 painallusta 120 ms:n välein. Lopputila vastasi viimeistä painallusta, elossa oli 0 tai 1 raitaa, ja AudioContext käytettiin uudelleen (yksi). |
| M4 poistuminen avauksen aikana | PASS: palattaessa (BFCache) mikrofoni ei ole auki ja konteksti on suljettu. Lupakyselyn näkymistä ei todennettu. |
| M5 sovellusvaihto mikrofoni auki | PASS: sulkeutuu, ilmoitus "Mikrofoni suljettiin, koska välilehti siirtyi taustalle", Avaa mikrofoni |
| M7/M8 V4-ketju: kappale soi (session `playback`) → Riffikaiku → mikrofoni → takaisin | **PASS K:lla:** mikrofoni avautui 20 ms:ssa. **Negatiivinen kontrolli RC:llä: FAIL** (InvalidStateError "AudioSession category is not compatible with audio capture", ohje "Lataa sivu uudelleen", `tulokset/sim4/`). V4-korjauksen vaikutus on todennettu simulaattorissa. |
| M13 BFCache mikrofoni auki | PASS tilan osalta: mikrofoni ja konteksti on suljettu. **P3:** viesti "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite." johtaa harhaan, koska käyttäjä vain siirtyi sivulta. |
| Siivous | **P3:** mikrofonin sulkemisen jälkeen Riffikaiun AudioContext jää tilaan running, kunnes sivulta poistutaan (vrt. RC-testin O-3) |
| M6, M9–M12, M14, G1–G5 | EI SIMULAATTORIN TUKEMA (lukitusta ei tehty): oikea mikrofoni, kuulokkeet, Bluetooth, puhelu ja kitara |

## 7. SIM-5: saavutettavuus

AX-puu kymmenellä keskeisellä sivulla (18 Pro Max, `tulokset/sim5/`):
- jokaisella sivulla on yksi h1, eikä otsikkotasoissa ole hyppyjä;
- main, nav, header ja footer ovat paikallaan;
- tilailmoitukset ovat live-alueina soittimessa (3), rytmissä (5) ja Sävelverkossa (4);
- nimettömiä näkyviä ohjaimia ei ole. Sävelverkon seitsemän "nimetöntä" ovat `hidden`-painikkeita, joten kyse on tarkistimen rajoitteesta.

| Tarkistus | Tulos |
| --- | --- |
| Vaakavieritys | 0 / 272 sivukäyntiä |
| Kosketuskohteet | Ks. kohta 4 |
| Kontrasti | 0 todellista havaintoa (Sävelverkon havainto on väärä hälytys) |
| 200 % teksti | 5.12. RC-testin P3-havainnot V1–V5 ovat voimassa, ei uusittu |
| VoiceOver | EI SIMULAATTORIN TUKEMA. AX-puu ei ole VoiceOver-hyväksyntä. |

## 8. SIM-6: kuorma ja pitkäkestoinen käyttö (K, 16 Pro)

Koe kesti 6 min: 112 kierrosta satunnaisia kelauksia (myös palarajoille ja loppuun), taukoja, looppia ja 14 versionvaihtoa.

**Muisti**
- WebContent-prosessin RSS 224–398 Mt ilman nousevaa trendiä (alku 372 Mt, loppu 353 Mt).
- GPU 76–85 Mt, Networking 63–76 Mt (`tulokset/sim6/`).
- Kyse on Macin prosesseista simulaattorissa, ei iPhonen muistista.

**Resurssit**
- Avoimia AudioContexteja 1.
- Allas vakiona 43,9 Mt.
- Elossa olevia lähteitä ≤ 7.
- Purkuja 241, keskimäärin 35 ms.
- Alivuotoja 0, virheitä 0, odotuksia 0.

**Kelausviive** (kelauksesta ensimmäisen palan ajastettuun alkuun): mediaani 91 ms, p90 136 ms, max 152 ms.

**Rajaus:** suoritinrajoitusta ei käytetty. Simulaattori ei kerro hitaan iPhonen suorituskyvystä.

## 9. SIM-7: tallennukset ja versionvaihdot (koe-ehdokkaat, ei julkaisuvarmennus)

Ketju H → A → B → A → B ajettiin samassa originissa (`localhost:8785`), samalla Safari-profiililla ja lämpimällä välimuistilla (`tulokset/sim7/`).

| Tieto | Tulos |
| --- | --- |
| Lukumerkinnät `luvut` ja lukukohtaiset avaimet `luvut:v1:*` (#239) | Säilyivät jokaisessa vaiheessa. B:ssä lisätyt merkinnät säilyivät A:ssa ja palasivat B:hen. |
| Äänenvoimakkuus (`kappale-aanenvoimakkuus:v1` = 37) ja sointuvihjeet | Säilyivät |
| IndexedDB `tallennusjarjestys` (A, B) | Luotiin A:ssa, säilyi |
| Riffikaiun kuittaus | EI TESTATTU: automaatio ei sopinut H:n käyttöliittymään |
| Ensikeikka, harjoitustulokset, ennätykset, nollaus, varmuuskopio | EI TESTATTU tässä ajossa: työkalu on valmis, toimet puuttuvat |
| R5 vanha avoin välilehti | EI TESTATTU. Vaatii välilehden vaihdon käsin, koska iOS keskeyttää taustavälilehden. Ensimmäinen yritys pysähtyi juuri siihen. |

Aloitustilassa profiilissa oli kolme lukumerkintää keskeytyneestä ensimmäisestä ajosta. Ne säilyivät koko ketjun.

## 10. SIM-8: muut selaimet

| Selain | Mitä | Tulos |
| --- | --- | --- |
| Chromium (Linux CI) | A3-tutkimus 150 testiä, kontrollit 2 × 69 | Kohta 2 |
| WebKit (macOS-15-intel CI, työpöytä ja iPhone 13 -emulointi) | 150 testiä, kontrolli 69 | Kohta 2 |
| Firefox (Linux CI, PulseAudio) | Kontrollit ja mutaatiot, 8 työtä | Kohta 2.4 |
| macOS Safari | EI AJETTU: `safaridriver` vaatii Safarin etäautomaatioasetuksen. Tietoturva-asetusta ei muutettu ilman lupaa. | – |
| Firefox paikallisesti | Ei asennettu. **F5 oikealla äänilaitteella säilyy pakollisena.** | – |

## 11. SIM-9: fyysisen hyväksyntäpöytäkirjan luokittelu

Pöytäkirja: issuecomment-7442869740 ja `docs/qa/225-a-aanentoisto/laitetesti.md`.

Luokat:
1. automatisoitu ja todennettu
2. simulaattorissa todennettu
3. oikea iPhone tai Android
4. oikea kitara tai mikrofoni
5. kuulokkeet, Bluetooth tai puhelu
6. kuunteluarvio
7. lopullinen A/B-ympäristö

**Kaikki ★-rivit säilyvät pakollisina.**

| Rivit | Luokat | Peruste |
| --- | --- | --- |
| A1, A2, A3, A5, A6, A7, A8, A9, A10, A13 | 1 + 2 + 3 + 6 | Ajoitus, sisältö, saumat, kelaukset, looppi ja loppu on todennettu renderöidystä äänestä (CI ja simulaattori). Kuultavuus ja laite puuttuvat. |
| A4, A11, A12 | 3 + 6 | Latauksen aikaiset asetukset, MP3-lataus ja koko kappaleen kuuntelu |
| B1–B6, B10, B11 | 2 (osittain) + 3 | Sovellusvaihto todennettu simulaattorissa. Lukitus ja todellinen `interrupted`-polku vaativat laitteen. |
| B7 | 2 + 3 | Kohta 5 |
| B8, B9 | 3 + 5 | Toinen ääni, puhelu tai Siri |
| C1–C4, C6, C7 | 3 + 5 | Äänetön-kytkin, kuulokkeet, mobiiliyhteys |
| C5 | 2 (osittain) + 3 | Verkko-odotus ja virhe sieppauksella. Lentotila vaatii laitteen. |
| C8 | 2 (RC-testi) + 6 | – |
| D1–D3 | 2 (RC-testi) + 3 | – |
| D4, D6 | 2 | Vaaka ja 200 %: RC-testi ja kohta 4 |
| D5 | 3 | VoiceOver tai TalkBack |
| E1, E2 | 4 + 6 (+ 5) | – |
| F1–F4, F5, A14–A17 | 3 + 6 | **FX: oikea äänilaite. F5 on pakollinen.** |
| M1–M5, M7, M8, M13 | 2 + 3 (+ 4) | Kohta 6. Oikea mikrofoni ja merkkivalo vaativat laitteen. |
| M6, M9–M12, M14 | 3 + 5 | – |
| G1–G5 | 4 | – |
| T1–T9 | 2 (osittain, T4/T8 lukumerkinnät) + 7 | Kohta 9 |
| R1–R5 | 7 | Kohta 9. R5: välilehden vaihto käsin. |
| S1, S2 | 3 | – |
| S3, S4 | 2 + 3 | – |
| S5 | 3 (FX) | – |

**Omistajan testausjärjestys** (pöytäkirjan istunnot ennallaan, alla vain kohdistus):

1. **iPhone, noin 90 min.** Painopiste on asioissa, joita simulaattori ei kata:
   - lukitus B1–B3 ja B10
   - puhelu tai Siri B9
   - äänetön-kytkin, kuulokkeet ja Bluetooth (C1–C4 sekä M9–M11)
   - mikrofonin merkkivalo M3–M6 ja M13
   - V4-ketju M7–M8 oikealla mikrofonilla
   - kuuntelu A1–A12 ja A14–A17
   - E1 kitaralla
   - VoiceOver S1
2. **Android Chrome, noin 75 min.** Kuten pöytäkirjassa, lisäksi **A3-kohde:** 44,1 kHz:n Bluetooth-kuulokkeet, sovellusvaihto juuri ennen saumaa hitaalla yhteydellä. Kirjaa mahdollinen säröisku ennen latausilmoitusta.
3. **Firefox oikealla äänilaitteella, F5 ja F1–F4, noin 30 min.**
4. **A/B-ketju R1–R5**, kun hyväksytyt A- ja B-puut ovat olemassa.

## 12. SIM-10: löydökset

| ID | P | Kuvaus | Toisto | Puu, laite ja selain | Odotettu → toteutunut | Juurisyy | Vaikutus | Este? | Ehdotettu korjaus ja regressiotesti |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **S-01 (A3)** | **P2, ehdotus** | Palan loppu ennen verkko-odotusta soi väärää sisältöä sovellusvaihdon jälkeen | `song-d2-r1.spec.ts` r1-sovellusvaihto 44,1 kHz, `L5_KUORMA=jank`, Chromium, 1–2 % | #248 `bdffcc50`, Linux CI, Chromium | Ajastettu sisältö → ≥ 1024 kehystä poikkeaa (0,24). Kolme menetelmää samaa mieltä. | Auki: ei mittaus, ei altaan ylikirjoitus, ei purettua sisältöä | Lyhyt (≥ 23 ms) väärä ääni juuri ennen ilmoitettua latauskatkoa, Chromiumissa | **#248:n integraation ehto**, ei RC:n este (RC:ssä ei R1:tä) | Rajattu jatkotehtävä: instrumentoi `fill`/`copyToChannel` ja lähteiden puskurit, vertaa puskurin sisältöä renderöintihetkellä tilannekuvaan ja selvitä Chromiumin AudioBufferin acquire-käyttäytyminen. Regressiotesti on olemassa (r1-sovellusvaihto + riippumaton varmennus). |
| S-02 | P3 | M13: harhaanjohtava viesti BFCache-paluun jälkeen | Mikrofoni auki → linkki → Takaisin | K (#237), iOS 27.2 -simulaattori | "Mikrofoni suljettiin, koska…" → "Yhteys mikrofoniin katkesi… Tarkista laite." | `pagehide` sulkee raidan, ja `ended` tulkitaan laitteen irrotukseksi | Hämmentävä ohje | Ei | Erota oma sulkeminen (`pagehide`) laitteen katkoksesta. Vitest + `riffikaiku-mikrofoni-elinkaari.spec.ts` |
| S-03 | P3 | Riffikaiun AudioContext jää tilaan running mikrofonin sulkemisen jälkeen | Avaa ja sulje mikrofoni | K, RC (vrt. O-3) | suspend tai close → running | Konteksti käytetään uudelleen | Akku ja äänisessio laitteella? (laitekoe) | Ei | Suspend sulkiessa. Yksikkötesti. |
| S-04 | P3 (testi) | Regressiosuoja ei havaitse M-L5.2-f2:ta (tuoreen kellon odotus poistettu lajin mittauksen jälkeen) | CI 47757478605 | #248 | Kaatuu → 134/138 läpi | Tilannekuvaraja voi tehdä odotuksesta tarpeettoman | Kattavuusaukko | Ei | Omistajan päätös: kohdennettu Firefox-testi tai ekvivalenssin dokumentointi |
| S-05 | P3 (doku) | #248:n raportissa kohdat 6 ja 7 ovat kahteen kertaan (rivit 150–260) | – | #248 `bdffcc50` | – | Muokkausvirhe | Luettavuus | Ei | Poista kaksoiskappale #248:ssa (ei tässä haarassa) |
| A2 | – | Luokittelematon, ei toistunut | – | WebKit | – | – | – | Ei | Uusi valjas luokittelee seuraavan |
| A4 | – | Ei toistunut 40 ajossa | – | WebKit | – | – | – | Ei | Vianmääritys valmiina |

- Ei P0- tai P1-tasoisia vikoja.
- RC-testin 5.12. P3-havainnot (K1, V1–V5, O-1–O-4) ovat ennallaan.
- Valjaan omat virheet (kohta 2.1) on korjattu tässä haarassa, eivätkä ne ole tuotevikoja.

## 13. Arviot

| Kohde | Arvio | Perustelu ja ehdot |
| --- | --- | --- |
| A2–A4-loppuselvitys | **GO KORJAUKSIN** | A3 on luokiteltu todelliseksi äänipoikkeamaksi, juurisyy auki (S-01). A2 ja A4 eivät toistuneet ja jäävät avoimiksi rajatun tutkimuksen jälkeen. |
| Riippumaton varmennus valjaaseen | **GO KORJAUKSIN** | Ehdotus omaksi Draft-PR:ksi #248:n päälle: numerointivahti + B1 (+ B2 valinnaisena) ja todentamaton-luokka, kun nauhurin numerointi poikkeaa. Hyväksyntärajat ennallaan. |
| Firefox-portti ja regressiosuoja | **GO** (portti), **GO KORJAUKSIN** (kattavuus) | Kontrollit puhtaat. S-04 päätettävä. |
| #248:n integraatio | **GO KORJAUKSIN** | Ehto: S-01:n juurisyy tai omistajan kirjattu riskinhyväksyntä. Järjestys #242 → #245 → #248 ennallaan. |
| #237 V4 (koeyhdistelmä K) | **GO KORJAUKSIN** | V4 on todennettu simulaattorissa ja negatiivisella kontrollilla. S-02 ja S-03 ovat P3. Laitekokeet M1–M14 puuttuvat. |
| iOS Safari -testausympäristö (SIM-1) | **GO** | Käytettävissä, rajoitteet dokumentoitu |
| RC:n mobiilisivusto (SIM-2/5) | **GO fyysiseen testiin** | Ei P0- tai P1-tasoisia vikoja. P3-havainnot ennallaan. |
| Tallennusten A/B-koe | **GO KORJAUKSIN** (väline), tulos ei lopullinen | Testatut tiedot säilyivät. R5 ja muut tietotyypit ovat EI TESTATTU. Lopulliset A ja B puuttuvat. |
| **Tuotanto** | **NO-GO** | Fyysiset istunnot 1–4, F5, S-01, R5 sekä omistajan yhdistämis- ja julkaisuluvat puuttuvat |

## 14. Mitä ei tehty

- macOS Safari, paikallinen Firefox ja F5 (kohta 10).
- 200 %:n zoomaus uusilla laitteilla (RC-testi kattaa 16 Pron ja 17e:n).
- Pelien läpipelaus uusilla laitteilla.
- Lukitus simulaattorissa.
- SIM-7:n tietotyypeistä osa, ja R5.
- S-01:n juurisyy.
- Codexin haaroihin, #242:een, #245:een, #248:aan, mainiin, betaan, RC:hen ja Cloudflareen ei koskettu.
- Koeyhdistelmää K ei pushattu.
