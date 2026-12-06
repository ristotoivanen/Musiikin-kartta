# #225 R1 – kohdennettu tutkimus (iOS Safari, Xcode-simulaattori ja selaimet)

**Tutkimushaara `qa/225-r1-tutkimus`, ei yhdistetä.** Pohja on L5.2:n hyväksytty versio (PR #245, `880bf19c`).
Soitinta ei muutettu. Omistajan päätös (#225, 6.12.): R1 on ehdollinen jäännösriski, ja `LATE_FRAMES` ei muutu.

**Tulos:** R1 toistui todellisena äänivirheenä Firefoxissa. Juurisyy ja korjausvaihtoehdot ovat erillisessä
raportissa [r1-juurisyy-ja-korjausvaihtoehdot.md](r1-juurisyy-ja-korjausvaihtoehdot.md).

| Tiedosto | Sisältö |
| --- | --- |
| `qa225r1/r1-verkko.spec.ts` | Hallittu verkko-odotus juuri ennen saumaa: purku valmis 60–2 ms ennen saumaa |
| `qa225r1/purkuajat.spec.ts` | Palan purkuajat. Chromiumissa myös CDP-suoritinrajoitus 4× ja 6× |
| `qa225r1/tauotus.spec.ts` | #242:n d-testin tauotusesiehdon luotettavuus, neljä menetelmää |
| `.github/workflows/qa-225-r1.yml` | Firefox (PulseAudio), Linux-Chromium ja macOS-WebKit, normaali ja kuorma (`jank` 40 ms / 100 ms), 3 toistoa |
| [skriptit/yhteenveto-r1.py](skriptit/yhteenveto-r1.py) | Tulosten yhteenveto |

Ajot:
- CI 47670614418, testikoodi `7cc01132` = QA-haaran commit.
- Paikallinen macOS (Chromium ja WebKit).
- iOS-simulaattori iPhone 17e, iOS 27.2, Safari 27.2.

## 1. Hallittu verkko-odotus juuri ennen saumaa

- **Tilanne:** soitto kohdasta 8 s. Palan 10–20 s tavut puuttuvat (sivun virtaportti 17,5 s), ja soitin odottaa
  niitä. Portti avataan kohdassa 9,6 s. Purun valmistuminen pidätetään `kohde` ms:iin ennen saumaa
  (`decodeHold`).
- **Luokat:**
  - *saumaton:* aukko 0 ja renderöity ääni = malli
  - *ilmoitettu alivuoto:* soitin kirjaa `alivuoto`, aukko > 0 ja ääni jatkuu oikein
  - **HILJAINEN VIRHE:** renderöity ääni poikkeaa mallista ilman alivuotoilmoitusta.

| Selain (CI) | Kuorma | Saumaton | Ilmoitettu alivuoto | **Hiljainen virhe** | Kesto |
| --- | --- | --- | --- | --- | --- |
| Firefox 142 | normaali | 8 | 22 | **24** | 12 min |
| Firefox 142 | jank | 4 | 9 | **41** | 14 min |
| Chromium | normaali | 28 | 26 | 0 | 9 min |
| Chromium | jank | 19 | 34 | 1 (ennakko −160 kehystä) | 9 min |
| macOS-WebKit | normaali | 31 | 23 | 0 (yhdessä kokeen esiehto ei täyttynyt: purkua ei ehditty pidättää) | 11 min |
| macOS-WebKit | jank | 25 | 29 | 0 | 12 min |
| iOS-simulaattori | normaali | 3 (ennakot 608, 678, 1121) | 1 (kohde 6 ms) | 0 | – |
| Paikallinen Chromium / WebKit (1 toisto) | normaali | 9 / 10 | 9 / 8 | 0 / 0 | – |

- **Firefoxin hiljaiset virheet normaalikuormalla:** ennakot olivat 10–40 ms (464–1829 kehystä).
  60 ms:n kohde oli saumaton 6/6. Kuormassa virheitä esiintyi kaikilla kohteilla.
- **Ilmoitetun alivuodon aukko** (nykyinen myöhästyneen palan polku: tuore aloitus, kellon odotus ja marginaali):
  - Chromium 64–79 ms (kuorma 67–128)
  - WebKit 51–70 ms (60–139)
  - Firefox 84–103 ms (104–195).

## 2. Firefoxin 256–1024 kehyksen ajastusikkuna

- **Normaalikuorma:** kaikki 20 Firefoxin tapausta, joissa jatkopalan ennakko oli 256–1023 kehystä, tuottivat
  hiljaisen virheen (20/20). Ennakolla 1024–2687 kehystä virheitä oli 4/9.
- **Johtopäätös:** L5:n kontrollikokeen raja "≥ 1024 kehystä riittää Firefoxille" ei päde verkko-odotuksen
  jälkeen. Todellinen raja on Linux-CI:ssä noin yksi äänigraafin kierros (≈ 2688 kehystä), ja kuormassa enemmän.
- **Muut selaimet:** Chromiumissa ja WebKitissä 256–1023 kehyksen ennakot olivat kaikki saumattomia: Chromium
  14/14 ja 10/10, WebKit 15/15 ja 12/12 (normaali/kuorma).

## 3. Todellisen renderöidyn äänen jatkuvuus

- **Mittaus:** saumaikkuna ±1024 kehystä AudioWorklet-nauhurilla, sama malli kuin L5/L5.2. Lineaarinen
  interpolointi tai Firefoxin offline-renderöinti; raja 1e-6.
- **Firefoxin virheet olivat todellisia äänivirheitä:**
  - 4/8 tutkittua tapausta: palan k+1 alussa vähintään noin 835 kehyksen (17 ms) hiljaisuus.
  - 3/8: sisältö siirtynyt 31, 160 tai 816 kehystä.
  - Yksi oli sekoittunut.
- **Kaikissa saumattomiksi luokitelluissa tapauksissa** renderöidyn äänen suurin poikkeama oli ≤ 2,8e-8.

## 4. Mahdollisen alivuodon tunnistaminen

- **Mitä soitin tunnistaa:** soitin ilmoittaa alivuodon (`alivuoto`, ja käyttöliittymä jatkaa) vain, kun ennakko on
  pääsäikeen kellolla alle 256 kehystä. Nämä tapaukset tunnistettiin kaikissa selaimissa oikein, ja ääni jatkui
  aukon jälkeen oikeasta kohdasta.
- **Mitä se ei tunnista:** Firefoxin hiljaisia virheitä, eikä niitä voi tunnistaa jälkikäteen. Web Audio ei kerro,
  milloin lähde todella alkoi soida. Tunnistus on mahdollinen vain ennakoivasti, vertaamalla ennakkoa selaimen
  havaittuun kellon tarkkuuteen (korjausvaihtoehto R1-A).
- **Chromiumin yksittäistapaus kuormassa (ennakko −160):** myöhästymistarkistus ja `start()` näkivät eri kellon
  arvon, koska äänipalautekutsu päivitti kellon niiden välissä. Ilmoitusta ei tullut.

## 5. Hitaiden laitteiden purkuajat

Palan purkuaika (3 raitaa × 10 s, ilman keinotekoista viivettä), mediaani / suurin ms:

| Ympäristö | Purku |
| --- | --- |
| macOS paikallinen Chromium (cpu 1× / 4× / 6×) | 18–20 / 16–17 / 20, suurin 41. Paikallisesti CDP-rajoitus ei hidasta purkua, joka tehdään omassa säikeessään |
| Linux-CI Chromium cpu 1× / 4× / 6× | 29–32 / 45–56 / 62–73, suurin 127 (cpu 6× ja jank) |
| Linux-CI Firefox normaali / jank | 78 / 108, suurin 127 |
| macOS-CI WebKit normaali / jank | 49–53, suurin 110 |
| iOS-simulaattori (Safari 27.2) | 34–66 |
| L5.2:n mittaukset (vertailu) | suurin luonnollinen 214 ms (macOS-CI WebKit) |

- **Kynnyksen marginaali:** L5.2:n kynnys `PREPARE_SECONDS` = 1 s antaa purulle noin 1,03 s, ja suurin mitattu
  purku on 214 ms, joten marginaali on noin 4,8×.
- **Fyysiset hitaat laitteet** (vanha iPhone, edullinen Android) ovat mittaamatta. CPU-rajoitus ei ole luotettava
  jäljitelmä: paikallisesti se ei vaikuttanut purkuun, Linux-CI:ssä noin 2–2,5×.
- **Ohje laitekokeeseen:**
  1. Yhdistä Macin Safarin Web Inspector iPhoneen.
  2. Avaa kappale ja aja konsolissa `__kappaleD1`. Se vaatii testitilan, joten tuotantosivulla tämä ei onnistu.
     Vaihtoehtoisesti katso purun kesto aikajanalta.
  3. Kirjaa tapahtumien `pala.kesto` ja `esivalmistelu.kesto` 10 kaukaisen kelauksen jälkeen.
  4. Jos suurin arvo ylittää 300 ms, kynnys arvioidaan uudelleen.

## 6. Kuormitustestien tauotusesiehtojen luotettavuus

- **Tavoite:** tauko välillä [9,97, 10 − ruudukko) s, jolloin jatko ylittää sauman 10 s. 44,1 kHz:llä ikkuna on
  26,7 ms ja 48 kHz:llä 30 ms.
- **Kokeen laajuus:** 10 yritystä per menetelmä ja taajuus, 3 toistoa, eli 60 per rivi.

| Menetelmä | Chromium norm. / jank | Firefox norm. / jank | WebKit norm. / jank |
| --- | --- | --- | --- |
| A nykyinen (#242: kierto kunnes ≥ 9,98, sitten painike) | 57 / 47 | 48 / 38 | 58 / 40 |
| B kierto ja suora `pause()` | 60 / 49 | 52 / 38 | 59 / 33 |
| C ajastin 30 ms ennen + kierto + painike | 60 / 55 | 52 / 45 | 58 / 35 |
| **D tauko 9,7 s:ssa ja kelaus tauolla kohtaan 9,98** | **60 / 60** | **60 / 60** | **60 / 60** |

- **Johtopäätös:** nykyinen menetelmä A on epäluotettava Firefoxissa jo normaalikuormalla (44,1 kHz 18/30) ja
  kaikissa selaimissa kuormassa. Syy on pääsäikeen kellon karkeus: Firefoxin kello päivittyy 50–75 ms:n
  harppauksin, mikä on enemmän kuin 27–30 ms:n ikkuna. Lisäksi pääsäikeen varaus vaikuttaa.
- **Menetelmä D on deterministinen**, ja jatko käyttää samaa polkua (`play(offset)`).
- **Suositus:** #242:n d-testin esiehto muutetaan menetelmään D erillisessä muutoksessa omistajan luvalla. Tässä
  tehtävässä #242:ta ja #245:tä ei muutettu. Kuormitusajojen kaksi esiehtovirhettä (L5.2) selittyvät tällä.

## Rajaukset ja tila

- **Ei muutettu:** soitinta, L5.2-haaraa (#245), #242:ta, RC:tä eikä Cloudflarea. Ei yhdistämisiä eikä
  julkaisuja. Commitit alkavat `[CF-Pages-Skip]`.
- **Ei testattu:** fyysisiä laitteita (iPhone, Android, Firefox oikealla äänilaitteella). Firefoxin tulokset ovat
  Linux-CI:n PulseAudion näennäiseltä äänilaitteelta, ja oikean laitteen kierroksen koko on mittaamatta.
- **Simulaattori:** kokeet tehtiin Web Inspector -yhteydellä (`docs/qa/225-l52-saumakorjaus/skriptit/simulaattori/`).
  Simulaattori käyttää Macin suoritinta ja äänilaitetta.
