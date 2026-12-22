# #225 L5.3 – R1-A: toteutus ja myöhästymisrajan perustelu

Soitin `harjoittelija/chunkPlayer.ts`:
- `df3b36c4`: R1-A:n ensimmäinen versio.
- `c973f0fd` ja raja-commit (README): lopullinen suoran kellon raja, raitakohtainen tarkistus ja palan perän nollaus.
  Muutokset perustuvat CI-ajon 47679219722 löydöksiin, ks. kohta *CI-löydökset ja korjaukset*.

Yksikkötestit: `tests/chunkPlayer.test.ts`, 15 uutta L5.3-testiä.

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
  myös saman JavaScript-tehtävän aikana. Äänisäie renderöi kuitenkin **purskeittain**: jaksot (128 kehystä) tulevat
  mikrosekuntien välein, ja purskeiden väli on äänilaitteen kutsun mittainen.

  | Ympäristö | Purske, p50 / p90 (kehystä) |
  | --- | --- |
  | Linux-Chromium | 512 / 512 (44,1 kHz: 384 / 512) |
  | macOS-WebKit, CI | 256 / 384–512 |
  | macOS paikallinen | 128–384 |
  | iOS-simulaattori | 512 |

  Kuorman aikaiset suuremmat arvot ovat pääsäikeen varauksen kasaamia lukuja, eivät purskeita. Purske voi alkaa kesken
  `start()`-kutsujen, joten kiinteä 256 ei riitä. Tätä tukevat R1-tutkimuksen Chromium-tapaus (−160 kehystä) ja
  kohdan 2 kilpailukoe.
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
   - Kello muuttuu enintään 40 ms:n synkronisen luvun aikana → **suora**. Lisäksi mitataan **purske**: käynnissä
     olevan purskeen loppu (kello paikallaan 1 ms), sitten seuraava purske kokonaan. Kahdesta suurempi, vähintään 128.
   - Kello ei muutu luvun aikana, mutta etenee tehtävien välissä → **tilannekuva**.
   - Kello ei etene lainkaan (konteksti keskeytetty, `state ≠ running`) → laji jää tuntemattomaksi, ja koe
     toistetaan seuraavan aloituksen jälkeen.
   - Kesto: suoralla kellolla noin kaksi purskeväliä (Linux-Chromium ≤ 25 ms), tilannekuvalla 40 ms kerran.
   - Tuntematon laji käsitellään kuten tilannekuva. Tämä kattaa ensimmäisen ajastuksen ilman historiaa.
2. **Suora kello:** raja = **max(256, purske + 2 × 128)**. Linux-Chromiumissa ja iOS-simulaattorissa se on 768
   kehystä (16 ms), macOS:llä 384–640.
   - **Kokonainen purske:** raja kattaa purskeen, joka alkaa juuri tarkistuksen jälkeen.
   - **Ensimmäinen jakso:** tarkistus voi laueta enintään yhden jakson rajan alla, joten toinen 128 kehyksen jakso
     varmistaa, että palan alku on purskeen jälkeenkin käynnissä olevan jakson ulkopuolella.
   - Ensimmäinen versio (purske + 128) jätti iOS-simulaattorissa vain 97 kehystä, jolloin soitin ohitti varmuuden
     vuoksi 31 kehystä, vaikka renderöity ääni osoitti, ettei mitään soinut.
3. **Raitakohtainen tarkistus** (suora ja tilannekuva, jatkopala):
   - Ennen jokaista `start()`-kutsua tarkistetaan, että kello on yhä rajan päässä palan alusta.
   - Jos ei ole, loput raidat jätetään käynnistämättä ja käynnistetyt pysäytetään. Pala alkaa tuoreena aloituksena,
     ja alivuoto kirjataan (`kilpailu`, `raita`, `tarkistusEnnakko`).
   - Pysäytyksen jälkeen luettu kello ratkaisee, onko pysäytetty raita voinut soida. Jos on, uusi aloitus ohittaa
     sen osuuden, jotta mitään ei toistu (`ohitettu`).
   - Raja kattaa kokonaisen purskeen, joten ohitus vaatisi kaksi pursketta yhden tarkistuksen aikana.
   - Tilannekuvakellolla tarkistus ei laukea, koska kello ei muutu tehtävän aikana.
4. **Tilannekuvakello ja tuntematon laji:**
   - Jatkopala, jonka ennakko on alle 0,25 s (tai alle 2 × raja), päätetään tuoreella kellolla. `freshClock` odottaa
     seuraavaa päivitystä, kuten L5.2:n tuore aloitus.
   - Saman tehtävän tuoretta havaintoa (enintään 5 ms vanha, kello ennallaan) käytetään ilman uutta odotusta,
     esimerkiksi esivalmistellulle parille.
   - Raja: `256 + 3 × havaittu päivitysväli + vanheneminen`. Vanheneminen on väli edellisestä muuttumattomasta
     luvusta lisättynä havainnon iällä, ja pääsäikeen varaus kasvattaa sitä.
   - Jos kello ei päivittynyt odotuksessa (enintään 100 ms), päivitysväliksi oletetaan 25 ms ja vanhenemiseksi
     odotuksen kesto.
5. **Tuore aloitus** on vähintään yhtä kaukana kuin raja: `max(START_LEAD + päivitysväli, raja)`. Suoralla kellolla ja
   normaalikuormalla tämä on sama kuin L5.2:ssa.
6. **Palan perän nollaus:**
   - Kappaleen lopun lyhyen palan perään nollataan 2048 näytettä.
   - Ilman nollausta allaspaikan vanha data vaikutti Firefoxin 44,1 kHz:n uudelleennäytteistyksessä palan viimeiseen
     renderöityyn näytteeseen. Poikkeama oli 7,4e-4 kappaleen lopussa ja 1,05e-3 loopin rajalla, sama joka ajossa.
   - Vika on ollut olemassa jo ennen L5.3:a, D2:sta lähtien. Se näkyi vasta, kun R1-testi täytti altaan ennen
     kappaleen loppua.
7. **Alivuototapahtuma** kertoo ennakon, rajan, kellon lajin ja tarvittaessa tarkistuksen tiedot. Jokainen alivuoto
   kirjataan diagnostiikkaan (`player.events`), kuten omistaja päätti.

Toteutuksessa huomioidut tekijät:

| Tehtävänannon tekijä | Toteutus |
| --- | --- |
| AudioContextin kellon päivitysväli | Suora: mitattu purske. Tilannekuva: havaittu harppaus × 3 |
| Graafin ja pääsäikeen kellon ero | Kellon laji (suora / tilannekuva); tilannekuvalla 3 päivitysväliä |
| Pääsäikeen kuormitus | Vanheneminen = väli edellisestä luvusta + havainnon ikä. Kuormassa myös harppaus kasvaa |
| Purun ja verkko-odotuksen vaikutus | Saumaa lähellä oleva jatkopala päätetään purun ja verkko-odotuksen jälkeen tuoreella kellolla; `clockLag` tuoreessa aloituksessa (L5.2) |
| Vanhentunut kellomittaus | Havainto kelpaa vain, jos kello ei ole muuttunut ja havainnosta on ≤ 5 ms. Muuten odotetaan uusi päivitys, tai ilman havaintoa oletetaan vanhenemiseksi 100 ms |
| Ensimmäinen ajastus ilman historiaa | Laji tuntematon → varovainen raja. Koe ensimmäisen tuoreen aloituksen jälkeen |
| AudioContextin suspend/resume | Koetta ei tehdä keskeytetyssä kontekstissa. Pysähtynyt kello → oletusväli ja odotuksen kesto rajaan |
| Ajastustarkistuksen ja `start()`-kutsun väli | Lähteet luodaan ennen lukua. Raitakohtainen tarkistus ennen jokaista `start()`-kutsua. Raja kattaa kokonaisen purskeen |

## Tilannekuvakellon rajan perustelu (kerroin 3)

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
- Suoran kellon raja seuraa mitattua pursketta. Esimerkiksi pienellä äänilaitteen puskurilla (128 kehyksen purske)
  raja on 384.

## Mitä ei muutettu

- `LATE_FRAMES`, `LOOKAHEAD_SECONDS`, `START_LEAD_SECONDS`, `PREPARE_SECONDS`
- allas (4 paikkaa)
- esivalmistelu
- L5.2:n tuoreen aloituksen suojat
- varasoitin, H1–H4, tallennuskorjaukset ja julkaisusuojat.
