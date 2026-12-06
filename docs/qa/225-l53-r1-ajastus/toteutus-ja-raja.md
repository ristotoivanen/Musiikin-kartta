# #225 L5.3 – R1-A: toteutus ja myöhästymisrajan perustelu

Soitin `harjoittelija/chunkPlayer.ts`, commit `df3b36c4`. Lisäksi yksikkötestit (`tests/chunkPlayer.test.ts`, 11 uutta)
ja suspend/resume-testi `b7f03964`.

## Lähtökohta

R1-tutkimus (`docs/qa/225-r1-tutkimus/`, CI 47670614418):
- Firefoxissa verkko-odotuksen jälkeinen jatkopala, jonka purku valmistui 10–40 ms ennen saumaa, ajastettiin
  saumattomaksi, koska ennakko ylitti kiinteän rajan `LATE_FRAMES` = 256 kehystä.
- Firefoxin äänigraafi oli kuitenkin jo renderöinyt kohdan. Seurauksena oli hiljainen 17–21 ms:n katko tai
  sisällön siirtymä, josta soitin ei ilmoittanut.
- Normaalikuormalla tällaisia virheitä oli 24/54, ja niiden ennakko oli enintään 1829 kehystä. Kuormassa virheitä
  oli 41/54, ja ennakko oli enintään 4448 kehystä.

## Mitattu kellon käyttäytyminen

Mittaus tehtiin QA-haaran `qa/225-l53-linux` spec-tiedostolla `qa225l53/kello.spec.ts` (CI 47674087535 ja
47675025051, testikoodi `29dd4e60`), paikallisesti macOS:llä sekä iOS-simulaattorissa.

| Selain | Kellon harppaus tiheällä luvulla, p50 / p90 kehystä | Päivitysväli p50 / p90 | Muuttuiko kello saman tehtävän aikana (synkroninen luku ≤ 40 ms) |
| --- | --- | --- | --- |
| Linux-Chromium (CI) normaali / jank | 128 / 128–256 | 0 / 10 ms (purskeittain) | **kyllä 48/48**, ensimmäinen muutos ≤ 20,9 ms |
| Firefox 142 + PulseAudio (CI) normaali | 768–896 / 896 | 19 / 21 ms | **ei 0/24** |
| Firefox 142 + PulseAudio (CI) jank | 896 / 1664–1792 (enintään 2816) | 19 / 50 ms | **ei 0/24** |
| macOS-WebKit (CI) normaali / jank | 256 / 384–640 (lukutiheys rajoittaa) | 6 / 10–25 ms | **kyllä 48/48**, ≤ 3 ms |
| macOS paikallinen Chromium / WebKit | 128 / 256 | – | **kyllä 24/24 + 24/24** |
| iOS-simulaattori (Safari 27.2) | – | – | **kyllä** 9/9 koetta, soittimen koe sama |

**Johtopäätös: kaksi mekanismia.**
- **Suora kello** (Chromium ja WebKit): `currentTime` luetaan äänisäikeen renderöinnin edistymisestä, joten se muuttuu
  myös saman JavaScript-tehtävän aikana. Renderöinti on enintään yhden renderöintijakson (128 kehystä) lukeman edellä.
  Kiinteä raja 256 riittää, mikä vastaa R1-tutkimuksen tulosta: ennakot 256–1023 olivat kaikki saumattomia.
- **Tilannekuvakello** (Firefox): `currentTime` on äänigraafin pääsäikeelle välittämä tilannekuva, joka muuttuu vain
  tehtävien välissä.
  - Tilannekuva päivittyy graafin kierroksittain, CI:ssä 768–1024 kehyksen välein.
  - Graafi voi olla renderöinyt tilannekuvan edelle, ja start-viesti saapuu graafille vasta seuraavalla kierroksella.
  - Pääsäikeen varaus vanhentaa tilannekuvaa lisää.

Harppauksen koko ei yksin erota mekanismeja. Chromiumin purske (4 × 128 kehystä 10 ms:n välein) on samaa
suuruusluokkaa kuin Firefoxin kierros. Vain tilannekuvakello tarvitsee kuitenkin suuren marginaalin. Siksi soitin
mittaa lajin suoraan.

## Toteutus

Soitin mitoittaa rajan kellon havaitun käyttäytymisen mukaan. Selaimen nimeä tai user-agentia ei käytetä.

1. **Kellon lajin koe** (`probeClock`) ajetaan kerran soittimen elinaikana, ensimmäisen tuoreen aloituksen jälkeen
   omana tehtävänään (`setTimeout 0`). Silloin aloitus on jo välitetty äänigraafille.
   - Kello muuttuu enintään 40 ms:n synkronisen luvun aikana → **suora**.
   - Kello ei muutu luvun aikana, mutta etenee tehtävien välissä → **tilannekuva**.
   - Kello ei etene lainkaan (konteksti keskeytetty, `state ≠ running`) → laji jää tuntemattomaksi, ja koe
     toistetaan seuraavan aloituksen jälkeen.
   - Kesto: suoralla kellolla enintään yksi päivitysväli (mitattu ≤ 21 ms), tilannekuvalla 40 ms kerran.
   - Tuntematon laji käsitellään kuten tilannekuva. Tämä kattaa ensimmäisen ajastuksen ilman historiaa.
2. **Suora kello:**
   - Raja on `LATE_FRAMES` = 256 kuten ennen.
   - Lähteet luodaan ennen kellon lukua, jotta tarkistuksen ja `start()`-kutsujen väli on mahdollisimman lyhyt.
   - **Ajastuksen jälkeinen tarkistus:** jos kello ohitti palan alun `start()`-kutsujen aikana (alku < kello + 128),
     lähteet pysäytetään ja pala ajastetaan tuoreena aloituksena. Soitin kirjaa alivuodon `kilpailu: true`.
     Tämä korjaa R1-tutkimuksen Chromium-tapauksen (−160 kehystä kuormassa).
3. **Tilannekuvakello ja tuntematon laji:**
   - Jatkopala, jonka ennakko on alle 0,25 s (tai alle 2 × raja), päätetään tuoreella kellolla. `freshClock` odottaa
     seuraavaa päivitystä, kuten L5.2:n tuore aloitus.
   - Saman tehtävän tuoretta havaintoa (enintään 5 ms vanha, kello ennallaan) käytetään ilman uutta odotusta,
     esimerkiksi esivalmistellulle parille.
   - Raja: `LATE_FRAMES + 3 × havaittu päivitysväli + vanheneminen`. Vanheneminen on väli edellisestä
     muuttumattomasta luvusta lisättynä havainnon iällä, ja pääsäikeen varaus kasvattaa sitä.
   - Jos kello ei päivittynyt odotuksessa (enintään 100 ms), päivitysväliksi oletetaan 25 ms ja vanhenemiseksi
     odotuksen kesto.
4. **Tuore aloitus** on vähintään yhtä kaukana kuin raja: `max(START_LEAD + päivitysväli, raja)`.
   - Suoralla kellolla ja normaalikuormalla tämä on sama kuin L5.2:ssa.
   - Tilannekuvakellolla raja ylittää L5.2:n ennakon vain, jos havaittu päivitysväli on suuri (kuorma).
5. **Alivuototapahtuma** kertoo ennakon, rajan ja kellon lajin, joten jokainen ilmoitettu alivuoto voidaan
   tarkistaa (rajan alla, suoralla kellolla raja 256).

Toteutuksessa huomioidut tekijät:

| Tehtävänannon tekijä | Toteutus |
| --- | --- |
| AudioContextin kellon päivitysväli | Havaittu harppaus (`fresh.step`) tuoreen kellon odotuksessa, kerrottuna kolmella |
| Graafin ja pääsäikeen kellon ero | Kellon laji (suora / tilannekuva). Tilannekuvalla 3 päivitysväliä |
| Pääsäikeen kuormitus | Vanheneminen = väli edellisestä luvusta + havainnon ikä. Kuormassa myös harppaus kasvaa |
| Purun ja verkko-odotuksen vaikutus | Saumaa lähellä oleva jatkopala päätetään purun ja verkko-odotuksen jälkeen tuoreella kellolla; `clockLag` tuoreessa aloituksessa (L5.2) |
| Vanhentunut kellomittaus | Havainto kelpaa vain, jos kello ei ole muuttunut ja havainnosta on ≤ 5 ms. Muuten odotetaan uusi päivitys, tai ilman havaintoa oletetaan vanhenemiseksi 100 ms |
| Ensimmäinen ajastus ilman historiaa | Laji tuntematon → varovainen raja. Koe ensimmäisen tuoreen aloituksen jälkeen |
| AudioContextin suspend/resume | Koetta ei tehdä keskeytetyssä kontekstissa. Pysähtynyt kello → oletusväli ja odotuksen kesto rajaan |
| Ajastustarkistuksen ja `start()`-kutsun väli | Lähteet luodaan ennen lukua. Suoralla kellolla ajastuksen jälkeinen tarkistus |

## Rajan perustelu (kerroin 3)

Tilannekuvakellolla graafi voi renderöidä tuoreenkin tilannekuvan edelle seuraavasti:
- enintään yksi kierros, joka on renderöity mutta jonka päivitystä pääsäie ei ole vielä käsitellyt
- yksi kierros, joka on käynnissä
- yksi kierros, jonka aikana start-viesti odottaa seuraavaa kierrosta.

Mittauksissa:
- **L5.2:** tuore aloitus purun jälkeen 2400 kehyksen ennakolla alkoi tasan 288 kehystä myöhässä. Graafi oli siis
  2688 kehystä tilannekuvan edellä, eli **3 × 896**.
- **R1:** normaalikuorman virheet ≤ 1829 kehystä (2 × 896 + 37). 60 ms:n kohde (≥ 2880 kehystä) oli 6/6 saumaton.
- **L5.2:n tuore aloitus**, ennakko `START_LEAD + päivitysväli` = 2400 + 896 = 3296 kehystä tuoreella kellolla:
  ei renderöintivirheitä Firefoxissa (93/93 + 92/93 kuormassa, ainoa hylkäys d-esiehto).

Raja on siis `256 + 3 × 896 + vanheneminen ≈ 3000` kehystä (CI:ssä noin 62 ms). Se ylittää suurimman mitatun
virheen (2688) ja alittaa todennetusti turvallisen tuoreen aloituksen (3296). Kuormassa raja kasvaa havaitun
harppauksen ja vanhenemisen mukana. Rajan riittävyys todennetaan R1-regressiolla kaikilla kohteilla ja kuormilla
(README, kohdat 2 ja 3).

**Adaptiivisuus:**
- Oikealla äänilaitteella Firefoxin kierros voi olla lyhyempi kuin PulseAudion näennäisellä laitteella, jolloin
  raja pienenee samassa suhteessa. Tätä ei ole mitattu (F5).
- Jos tilannekuvakellon kierros on 128 kehystä, raja on 256 + 384 + vanheneminen.
- Suoralla kellolla raja ei muutu.

## Mitä ei muutettu

- `LATE_FRAMES`, `LOOKAHEAD_SECONDS`, `START_LEAD_SECONDS`, `PREPARE_SECONDS`
- allas (4 paikkaa)
- esivalmistelu
- L5.2:n tuoreen aloituksen suojat
- varasoitin, H1–H4, tallennuskorjaukset ja julkaisusuojat.
