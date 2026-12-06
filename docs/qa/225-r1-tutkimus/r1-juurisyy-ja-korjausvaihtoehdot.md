# #225 R1 – juurisyy ja korjausvaihtoehdot (erillinen raportti)

**Tila: R1 toistui todellisena äänivirheenä Firefoxissa.** Hyväksyttyyn L5.2-haaraan (PR #245, `880bf19c`) ei tehty
muutoksia. Korjaus on omistajan päätös ja erillinen tehtävä.

## Mitä tapahtuu

Tilanne syntyy, kun hitaalla yhteydellä seuraavan palan tavut saapuvat juuri ennen saumaa:
1. Soitin odottaa palan k+1 tavuja (`awaitBytes`, ilmoitus "Ladataan valittua kohtaa…").
2. Kun tavut saapuvat, pala puretaan ja ajastetaan jatkopalaksi samaan kehykseen, johon pala k päättyy.
3. Soitin pitää palaa myöhässä vain, jos ennakko on alle `LATE_FRAMES` = 256 kehystä (5,3 ms) pääsäikeen kellolla.
   Silloin pala ajastetaan tuoreena aloituksena ja soitin ilmoittaa alivuodosta. Muuten pala ajastetaan
   saumattomaksi.

Firefox (Linux-CI, PulseAudion näennäinen äänilaite) renderöi tällaisen jatkopalan kuitenkin usein väärin, kun
ennakko on alle noin 40–50 ms. Soitin ei saa tästä mitään tietoa: ei `alivuoto`-tapahtumaa, ei odotustilaa, ja
toistokohta etenee normaalisti.

## Näyttö (QA-ajo 47670614418, `qa225r1/r1-verkko.spec.ts`)

Koeasetelma:
- Purun valmistuminen pidätettiin 60, 40, 25, 18, 12, 8, 6, 4 ja 2 ms:iin ennen saumaa.
- Kaikki 9 kohdetta ajettiin 3 toistolla molemmilla taajuuksilla (54 tapausta per ajo).
- Saumaikkunan (±1024 kehystä) renderöity ääni verrattiin malliin AudioWorklet-nauhurilla.

| Selain | Kuorma | Hiljaiset virheet | Ennakko virhetapauksissa | Saumaton |
| --- | --- | --- | --- | --- |
| **Firefox 142** | normaali | **24/54** | 464–1829 kehystä (10–40 ms) | ennakolla ≥ noin 50 ms (60 ms:n kohde 6/6) |
| **Firefox 142** | jank (40 ms / 100 ms) | **41/54** | 288–4448 kehystä; myös 3 tapausta ≥ 56 ms | 4/54 |
| Chromium | normaali | 0/54 | – | kaikki ennakolla ≥ 256 |
| Chromium | jank | 1/54 | −160 kehystä (ajastettiin jo menneeseen) | muut |
| macOS-WebKit | normaali / jank | 0/54 / 0/54 | – | kaikki ennakolla ≥ 256 |
| iOS-simulaattori (Safari 27.2) | normaali | 0/4 | – | ennakot 608–1121 saumattomia; 6 ms → ilmoitettu alivuoto |

**Virheen luonne** (Firefox 48 kHz, 8 tapausta verrattuna raidan erilliseen purkuun):
- 4 tapauksessa palan k+1 alussa oli **vähintään noin 835 kehyksen (17 ms) hiljaisuus**, eli hiljainen katko.
- 3 tapauksessa sisältö oli siirtynyt 31, 160 tai 816 kehystä, eli kuuluva hyppy tai toisto.
- 1 tapauksessa sisältö oli sekoittunut.
- Sama ilmiö kuin V1:ssä (L5) ja L5.2:n 288 kehyksen löydöksessä: Firefoxin äänigraafi on jo renderöinyt
  ajastushetken ohi, vaikka pääsäikeen kello näyttää ennakkoa.

## Juurisyy

1. **Firefoxin pääsäikeen kello on äänigraafia jäljessä.** Kello päivittyy kierroksittain (Linux-CI:ssä
   2432–3584 kehystä, L5). Ajastus näyttää siksi ennakkoa, jota ei enää ole.
   - Kuormassa jälki kasvaa pääsäikeen varauksen verran.
   - L5:n kontrollikokeen raja ≥ 1024 kehystä piti hiljaisella pääsäikeellä, mutta ei verkko-odotuksen jälkeen:
     virheitä esiintyi myös 1574–1829 kehyksen ennakoilla.
2. **Soittimen myöhästymisraja on kiinteä 256 kehystä.** Se on mitoitettu Chromiumille.
   - L5.2:n kellosuojat (`freshClock`, päivitysvälin marginaali, `clockLag`) koskevat vain tuoretta aloitusta.
   - Verkko-odotuksen jälkeinen jatkopala ei ole tuore aloitus, joten suojat eivät koske sitä.
3. **Chromiumin yksittäistapaus kuormassa:** pala ajastettiin 160 kehystä menneeseen. Myöhästymistarkistuksen ja
   `start()`-kutsun välissä pääsäikeen kello ehti edetä yli 256 kehyksen marginaalin. Linuxin
   äänipalautekutsu päivittää kellon kerralla.

## Vaikutus käyttäjään

- **Ehdot:** Firefox työpöydällä ja hidas yhteys, jolla lataus pysyy juuri ja juuri soiton edellä. Seuraavan
  palan tavujen on saavuttava noin 5–50 ms ennen saumaa, kuormassa leveämmässä ikkunassa.
- **Seuraus:** noin 17–21 ms:n katko tai lyhyt sisällön hyppy saumassa. Soitin ei ilmoita siitä, ja kaikki
  kolme raitaa siirtyvät yhtä aikaa, joten tahdistus säilyy.
- **Muissa selaimissa** sama tilanne on saumaton tai ilmoitettu alivuoto, eikä hiljaisia virheitä havaittu
  Chromiumissa normaalikuormalla eikä WebKitissä.
- **Esiintyvyys:** todellisessa käytössä tuntematon. Se edellyttää verkkoon odottavaa saumaa ja osumista
  kapeaan ikkunaan. Oikealla äänilaitteella Firefoxin kierros voi olla lyhyempi kuin PulseAudion näennäisellä
  laitteella; tätä ei ole mitattu (koe F5).

## Korjausvaihtoehdot

| # | Vaihtoehto | Mitä muuttuu | Plussat | Miinukset ja riskit |
| --- | --- | --- | --- | --- |
| **R1-A** | Mukautuva myöhästymisraja: myöhässä, jos ennakko < max(256 kehystä, k × havaittu kellon päivitysväli). Väli mitataan samasta pääsäikeen kellosta kuin L5.2:n marginaali | Pala, jonka ennakko on alle selaimen todellisen kellon tarkkuuden, ajastetaan tuoreena aloituksena: ilmoitettu alivuoto, `freshClock` ja marginaali | Kohdistuu mekanismiin, ei selaimen tunnistukseen. Chromiumissa ja WebKitissä raja kasvaa vähän (päivitysväli pieni). Firefoxissa hiljainen virhe muuttuu ilmoitetuksi aukoksi. Nykyisen myöhästyneen palan polun aukko oli Firefoxissa normaalikuormalla 84–103 ms, Chromiumissa 64–79 ms ja WebKitissä 51–70 ms (sama ajo). Aikajana pysyy oikeana | Päivitysvälin arvio on ylläpidettävä myös jatkopaloille. Firefoxissa aukko on pidempi kuin hiljainen katko, mutta se on ilmoitettu ja jatkuu oikeasta kohdasta. Vaatii laitekokeen |
| R1-B | Kiinteä raja vain verkko-odotuksen jälkeen (esim. 60 ms) | Verkko-odotuksen jälkeinen pala, jonka ennakko on alle 60 ms, ajastetaan tuoreena | Yksinkertainen ja rajattu R1-polkuun | Chromium ja WebKit menettävät saumattomuuden ikkunassa 5–60 ms, vaikka ne toimivat nyt oikein. Selainkohtaista tarvetta ei mitata |
| R1-C | Odotuksen pidennys: jos tavut saapuvat alle X ms ennen saumaa, pysäytetään saumaan ja jatketaan tuoreena aloituksena | Kuten B, mutta päätös tehdään tavujen saapuessa | Ei uusia mittareita | Samat miinukset kuin B:ssä |
| R1-D | Ennakkolataus hitaalla yhteydellä (suurempi lataustavoite odotuksen jälkeen) | Pienentää todennäköisyyttä osua ikkunaan | Ei muuta ajastusta | Ei poista vikaa; verkko ratkaisee |
| R1-E | Hyväksytään (nykytila) | – | Ei muutosta | Firefoxissa hiljainen 17–21 ms:n katko verkkoon odottavassa saumassa on todennettu CI:ssä |

**Suositus: R1-A** erillisenä, rajattuna tehtävänä. Se on sama periaate kuin L5.2:n tuoreen aloituksen
päivitysvälin marginaali, laajennettuna jatkopaloihin. Ennen toteutusta:
1. Kirjataan Firefoxin kellon päivitysväli oikealla äänilaitteella (koe F5:n yhteydessä: macOS, kuulokkeet tai
   kaiutin), jotta tiedetään, kuinka laaja ikkuna on CI:n ulkopuolella.
2. Toteutus omaan haaraan #245:n päälle. Regressiosuojaksi lisätään tämän tutkimuksen pyyhkäisy invariantilla
   "ei hiljaisia virheitä" kaikissa selaimissa. Chromiumissa ja WebKitissä vaaditaan lisäksi, että ennakot
   ≥ 256 kehystä pysyvät saumattomina.
3. Mutaatio: alkuperäinen 256 kehyksen raja → pyyhkäisy hylkää Firefoxissa hiljaisen virheen perusteella.

## Mitä ei tehty

- L5.2-haaraa (#245) ja #242:ta ei muutettu.
- Korjausta ei toteutettu.
- Fyysisiä laitteita ei testattu: Firefox oikealla äänilaitteella, iPhone ja Android.
