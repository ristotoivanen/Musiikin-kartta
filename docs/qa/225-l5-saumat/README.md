# #225 / L5 – D2-äänentoiston saumojen regressiosuoja ja riippumaton varmennus

**Suositus: GO KORJAUKSIN** (perustelu lopussa). Sovellusta ei muutettu. Fyysistä laite- tai kuuntelukoetta ei tehty.

- **Lähtö:** beta `334d3a84468e7349adda7a02407e2a59bf7a8408` (puu `e95d155d`), haara `claude/225-l5-d2-saumat`.
- **Lähteet:**
  - L5-auditointi [issuecomment-7442869481](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7442869481)
  - ajokirjan kohta A3 [issuecomment-7442959108](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7442959108)
  - #213/#215:n PCM-suoja (`song-d2.spec.ts`, `fixtures/d2-audio*`)
  - A- ja A2-korjausten D2-testit (`song-d2-tuotantovalmius`, `-lukitus`, `-sovellusvaihto`)
  - #235 (macOS-WebKitin testipalvelin).

| Tiedosto | Sisältö |
| --- | --- |
| `tests/e2e/song-d2-saumat.spec.ts` | 15 testiä: osat a–f × 48 / 44,1 kHz sekä varasoitin |
| `tests/e2e/fixtures/d2-saumat.ts` | Luotain, AudioWorklet-rengasnauhuri, verkkoportti ja analyysi |
| [kattavuus.md](kattavuus.md) | Kohta 1: mitä D2-testit todensivat ennen L5:tä |
| [menetelma.md](menetelma.md) | Mittaus, toleranssien mittausnäyttö, poikkeamat auditoinnista ja kontrollikokeet |
| [havainnot.md](havainnot.md) | Firefoxin saumaviat V1–V2, havainnot H1–H4 ja selainrajoitteet |
| [skriptit/mutaatiot.mjs](skriptit/mutaatiot.mjs) | Mutaatiokokeet erillisessä työpuussa (bundle käännetään lähteestä) |

## Toteutetut testit

| Osa | Testi (molemmilla taajuuksilla) | Väite |
| --- | --- | --- |
| a + b | Kelaus 9,0 s → soitto 11 s:iin; kelaus 19,5 s → 20,6 s:iin | Saumat 10 ja 20 s kaikilla raidoilla. Kehysrako 0, sisältö jatkuu bittitarkasti ±1e-4, ja renderöity ääni vastaa ajastusta. Kohta etenee monotonisesti nopeudella 1 ± 1e-3 ja vastaa sisällöstä haettua kohtaa ±1 kehys. |
| c | Kelaus soiton aikana 9,95 / 10,00 / 10,05 s ja soitto 1 s | Aloitus täsmälleen ruudukkoon pyöristetyssä kohdassa (haettu sisällöstä). a ja b pätevät. Ei virhettä. |
| d | Tauko 9,98 s (9,97–10,00), jatko 2 s:n kuluttua | Tauon aikana kohta ei muutu, uusia lähteitä ei synny ja renderöinti on täysin hiljaa. Jatko alkaa ±1 ruudukon päästä, ja sauma 10 s on jatkuva. |
| e1 | Seuraavan palan purku valmistuu 0,7 s myöhässä | Sauma on silti jatkuva (6 s:n ennakko riittää), eikä alivuotoa synny. |
| e2 | Palan 10–20 s tavut puuttuvat sauman yli (sivun virtaportti) | Odotus näkyy ("Ladataan valittua kohtaa…"), soitin pysyy soittotilassa ja kohta pysyy saumassa (ei hiljaista ylitystä). Jatko alkaa saumasta sisällöltään jatkuvana, eikä raitoja ladata uudelleen. |
| e3 | Verkkovirhe palan k+1 odotuksen aikana | Virhe näkyy, painike palaa tilaan "Soita kappale" ja kohta säilyy. Uusi Soita lataa raidat ja jatkaa ±1 ruudukon päästä sauman yli. |
| f | Kitara ja laulu pois ennen saumaa ja takaisin sen jälkeen | Tasot muuttuvat (0,85/0/0 → 0,85/0,78/0,78), aloituksia on yksi ja sauma on jatkuva kaikilla raidoilla. |
| varasoitin | `?soitin=vanha`, kelaus 8 ja 18 s, mittaus 10 ja 20 s:n yli | Taustaraita etenee monotonisesti ilman hyppyjä nopeudella 0,97–1,03. D2:ta ja palalogiikkaa ei käytetä. Raitojen ero kirjataan liitteeseen. |

## Selain- ja näytetaajuusmatriisi

Lopullinen testikoodi on `3c63da3e`. CI-ajo 47590592111 tehtiin commitilla `e1af5cb1`, jonka väitteet ovat samat (`3c63da3e` lisää vain diagnostiikkaa). Paikalliset ajot tehtiin macOS 27.2.1:llä ja Playwright 1.56.1:llä. Jokainen rivi on 3 toistoa (`--repeat-each=3`), ja jokainen toisto kattaa molemmat taajuudet.

| Selain | Ympäristö | Projektit | Tulos | Kesto |
| --- | --- | --- | --- | --- |
| Chromium (Google Chrome) | paikallinen macOS | desktop + phone | **90/90** | 97 s (rinnakkain) |
| WebKit 26 | paikallinen macOS (`playwright.regressio-d2-macos.config.ts`) | desktop + phone | **90/90** | 443 s (1 worker) |
| WebKit + #235 | paikallinen yhdistelmäpuu L5 + `416498d0` | desktop + phone | 30/30 (1 toisto) | 150 s |
| Chromium | Linux-CI (2 workeria, kuten beta-regressio) | desktop + phone | **90/90** jokaisessa ajossa 47590592111, 47591726613 ja 47593187573 (270/270) | 4,2–4,3 min |
| WebKit | macOS-CI (macos-15-intel, 1 worker) | desktop + phone | **90/90** jokaisessa ajossa 47590592111, 47591726613 ja 47593187573 (270/270). Ensimmäinen ajo 47588338282 ennen valjaskorjauksia: 83/90 (d-jatkon näytteistys 6, kellovahti H4 1). | 9,9–10,4 min |
| Firefox 142.0.1 | Linux-CI + PulseAudio null-sink (1 worker) | desktop | Ajot 47590592111, 47591726613 ja 47593187573: 44/45, 39/45 ja 39/45. Muut kuin c: **117/117**. c 9,95 s: 13/18 hylätty, **kaikki Firefoxin saumavikoja** (V1-pudotus 9, joista yhdessä ennakko 954 kehystä; V2-alivuoto 4). | 6,8–7,7 min |
| Firefox, vain c (15 toistoa) | sama | desktop | 47591726613: 30/30 läpi (palan b ennakko 1850–3009 kehystä). 47593187573: 0/30 (V1 24, V2 6). Purkunopeus vaihtelee runner-koneittain. | 4,7 min |
| Firefox paikallisesti | macOS 27.2.1 | – | **ei käynnisty** (`sandbox_extension_issue`, myös hiekkalaatikon ulkopuolella) | – |
| WebKit Linux | Linux-CI, tiedoksi | desktop | 1/15 (varasoitin läpi, 14 D2-testiä hylätään tunnetusti: GStreamer ei kalibroidu). Ei hyväksyntäehto. | 5,5 min |

Testikohtaiset kestot (mediaani / suurin, 6 ajoa, paikallisesti): Chromium 3,1–6,8 / ≤ 6,9 s, WebKit 3,3–7,8 / ≤ 8,4 s.
macOS-CI:ssä yksittäinen testi kesti 4,4–14,0 s, kaikki alle 30 s:n rajan. Kiinteät odotukset ovat vain vaatimuksen mukainen 2 s:n tauko (d),
virheen jälkeinen 0,5 s:n tarkistus (e3) ja tahdistimen 1,6 s:n vakiintuminen (varasoitin). Automaattisia uusintoja ei ole.

## Mutaatiokokeet

Jokainen mutaatio tehtiin `harjoittelija/chunkPlayer.ts`:ään erillisessä työpuussa, ja bundle käännettiin uudelleen (`npm run build`).
Kontrolli = sama työpuu ilman muutosta. Ajot: Chromium desktop + phone (30 testiä) ja WebKit desktop (15 testiä), lopullisella valjaalla `e1af5cb1`.

| Mutaatio | Muutos | Chromium | WebKit | Hylkäys tarkoitetussa väitteessä (esimerkki) |
| --- | --- | --- | --- | --- |
| kontrolli | – | 30/30 läpi | 15/15 läpi | – |
| M-L5-1 | `when = (frame + 1) / rate`, kun pala > 0 | 26/30 hylätty | 13/15 hylätty | a: `a-10: sauma 10.0000 s: aukko 1.000 kehystä`, `a-20: … 20.0000 s: aukko 1.000`; 44,1 kHz: `soitettu sisältö 479998.9116 … ei ole kokonaisluku` |
| M-L5-2 (sanamuoto) | `segmentLength`: `Math.round` `floor`in tilalle | 30/30 läpi | 15/15 läpi | **Ekvivalentti mutantti:** 480000/160 = 3000 tasan. Kontrollin ja mutantin täysien palojen `L` ja kehyskesto ovat identtiset (menetelma.md, kohta 7). |
| M-L5-2b (korvaava) | pyöristys MP3-kehyksiin (1152) ruudukon sijaan | 28/30 hylätty | 14/15 hylätty | a 44,1 kHz: `soitettu sisältö 480384.2177 … ei ole kokonaisluku`, renderöity ero saumassa 0,009. 48 kHz: sauma siirtyy 10,008 s:iin (`saumaa 10 s ei soitettu`). |
| M-L5-3 | kelauksen jälkeisen palan offset + 1 ruudukko | 28/30 hylätty | 14/15 hylätty | c: `c-9.95: soitto alkoi aikajanan kohdasta 477601 …, odotettu 477600`; 44,1 kHz: `477760 … odotettu 477600 (ruudukko 160)` |
| M-L5-4 | `LOOKAHEAD_SECONDS = 0.2` | 16/30 hylätty | 8/15 hylätty | e1: `e1: sauma 10.0000 s: aukko 34943.000 kehystä` (44,1 kHz: 31608) |

Kaikki muut kuin ekvivalentti mutantti hylätään tarkoitetussa väitteessä mitatulla poikkeamalla (ei aikakatkaisulla).
Läpi menneet testit ovat odotetusti niitä, joihin mutaatio ei vaikuta:
- varasoitin
- e2 48 kHz M-L5-1:ssä (odotuksen aukko sallittu)
- c ja d M-L5-4:ssä (pala ajastetaan heti istunnon alussa)
- e2 M-L5-4:ssä (odotuksen aukko sallittu).

## Löydökset

**Firefoxin saumaviat (todelliset, muuttamattomassa betassa).** Juurisyy, kontrollikoe ilman soitinta ja korjausvaihtoehdot ovat tiedostossa [havainnot.md](havainnot.md).
- **V1:** pala, joka ajastetaan alle noin 1024 kehystä (21 ms) ennen alkuaan, menettää enintään 1024 kehystä ilman ilmoitusta. Firefoxin pääsäikeen kello jää graafisäikeestä jälkeen, ja `LATE_FRAMES = 256` riittää vain Chromiumille.
- **V2:** kelaus alle noin 0,1 s ennen palan rajaa jättää seuraavan palan purulle noin 0,1 s. Hitaalla koneella saumaan tulee raportoitu aukko.

Molemmat syntyvät vain kelauksessa tai jatkossa juuri ennen saumaa. Chromium ei menettänyt kehyksiä kontrollikokeessa ≥ 256 kehyksen ennakolla. WebKitin c-osa meni läpi kaikissa ajoissa, mutta WebKitiä ei mitattu kontrollikokeella. V2 riippuu purkunopeudesta, ja sen mahdollisuus iPhonella on avoin.

**Havainnot (ei estäviä):**
- **H1:** verkkovirhe odotuksen aikana katkaisee toiston enintään 6 s etuajassa.
- **H2:** "Ladataan valittua kohtaa…" näkyy jo ennen saumaa pysähtyneellä yhteydellä.
- **H3:** varasoittimen raidat poikkeavat macOS-WebKitissä kelauksen jälkeen jopa 0,65 s.
- **H4:** kellovahti pysäytti toiston kerran macOS-CI:ssä (1/90).

**Selainrajoitteet** (havainnot.md):
- Firefox paikallisesti
- Linux-WebKitin MP3
- B5:n Firefox-oraakkeli
- CDP vain Chromiumissa
- testipalvelin ilman Range-tukea
- Chromiumin `currentFrame`.

## Yhteensopivuus avoimien PR:ien kanssa

`git merge-tree` L5-haaran kanssa (päät 6.12.2026 klo 2.30):
- **Ei ristiriitoja:** #233, #234, #235, #236, #237, #238, #239, #241.
- **#240** kohdistuu mainiin, ja sen ristiriidat ovat jo betan ja mainin välillä (myös `origin/beta` + #240), eivät L5:stä.
- **Tiedostot:** L5 lisää vain uusia tiedostoja. Mikään avoin PR ei muuta `song-d2*`- tai `fixtures/d2-*`-tiedostoja.
  - #235 muuttaa `playwright.regressio-d2-macos.config.ts`:ää ja testipalvelinta. Yhdistelmäpuussa saumatesti meni läpi 30/30.
  - #234 muuttaa `beta-regressio.yml`:ää ja #241 Firefox- ja WebKit-konfiguraatioita. L5 ei koske niihin.

## Ehdotus pysyvästä regressioportista

Tämä PR ei muuta yhtään työnkulkua, konfiguraatiota tai pakollista tarkistusta. Testi tulee portteihin tiedostonimensä kautta:

1. **Chromium, beta-regressio** (`playwright.config.ts`, kaikki `tests/e2e`): mukana automaattisesti, 30 suoritusta.
   - Linux-CI:ssä yksi toisto kestää noin 1,4 min kahdella workerilla (90 testiä 4,2–4,3 min:ssa), eli noin 20–40 s lisää osaa kohden.
   - Epävakautta ei havaittu (270/270 Linux-CI:ssä valjaalla `e1af5cb1`/`3c63da3e`).
2. **macOS-WebKit** (`d2-macos-webkit.yml`, `song-*.spec.ts`): mukana automaattisesti, 30 suoritusta, noin 3,5–4 min lisää.
   - Nykyinen ajo kestää 10–14 min, työn aikaraja on 30 min.
   - Kellovahti pysäytti toiston kerran 90:stä ennen valjaskorjauksia (H4). Lopullisella valjaalla tapauksia oli 0/270.
3. **Firefox:** ei porttiin ennen V1/V2-päätöstä. Testi hylkää todellisen vian ajoittain, joten portti olisi epävakaa.
   - Päätöksen jälkeen erillinen pieni PR, Codexin CI-muutosten (#234) jälkeen: Firefox-jobi PulseAudion null-sinkillä (valmis malli `qa225l5/` ja `.github/workflows/qa-225-l5.yml` haarassa `qa/225-l5-linux`).
   - Vaihtoehto C:ssä (hyväksytään) c-osa rajataan Firefoxissa nimetyllä poikkeuksella ja jäännösriskillä, ei toleranssia löysentämällä.
4. **Linux-WebKit:** ei D2:ta (GStreamer). Ennallaan.
5. **Riski portissa:** c-osan 9,95 s:n kelaus jättää seuraavan palan purulle noin 0,1 s (V2). Chromium- ja WebKit-CI:ssä tämä ei ole vielä hylännyt yhtään ajoa (0/540 ajoa CI:ssä, 0/180 paikallisesti). Hitaampi runner voi silti tuottaa hylkäyksen. Se olisi todellinen soittimen rajoite, ei testin epävakautta, joten sitä ei pidä ohittaa uusinnalla.
6. **Pakollisuus:** omistajan päätös. Ehdotus: Chromium-osa beta-regressioportissa heti (se on jo mukana). macOS-WebKit seurantaan kahden viikon ajaksi ennen pakollisuutta.

## Arvio: GO KORJAUKSIN

- **GO:**
  - Regressiosuoja on toteutettu auditoinnin osille a–f ja varasoittimelle.
  - Väitteet mittaavat todellista ääntä ja sisältöä riippumattomasti.
  - Chromium ja macOS-WebKit ovat vihreitä 3 toistolla paikallisesti ja CI:ssä.
  - Mutaatiot M-L5-1, M-L5-2b, M-L5-3 ja M-L5-4 hylätään tarkoitetussa väitteessä.
- **Korjaukset ja päätökset ennen ajokirjan A3-ehdon täyttymistä:**
  1. Omistaja hyväksyy M-L5-2:n korvaamisen M-L5-2b:llä (ekvivalenssi on todennettu).
  2. Omistaja päättää Firefoxin saumavioista V1/V2 (vaihtoehto A, B tai C). A3:n "vihreä Firefoxissa" ei täyty ennen päätöstä.
  3. Firefox-portti toteutetaan päätöksen jälkeen erillisenä pienenä CI-muutoksena.
- **Ei testattu:** fyysinen iPhone, Android tai Safari, kuuntelukoe, Windowsin Firefox ja Chrome.
