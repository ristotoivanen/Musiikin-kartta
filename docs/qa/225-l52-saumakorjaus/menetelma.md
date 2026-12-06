# #225 / L5.2 – mittausmenetelmän muutokset ja kontrollikokeet

Pohja on L5:n menetelmä ([../225-l5-saumat/menetelma.md](../225-l5-saumat/menetelma.md)). Toleranssit (sisältö 1e-4,
renderöinti 1e-6, nopeus 1 ± 1e-3) ovat ennallaan. #242:n hyväksyntäaineistoa ei muutettu. Alla luetellaan vain
L5.2:n lisäykset (`tests/e2e/fixtures/d2-saumat.ts`, `d2-saumat-sivu.ts`, `song-d2-saumakorjaus.spec.ts`).

## Uudet ja tiukennetut väitteet

| Muutos | Miksi | Näyttö |
| --- | --- | --- |
| **Ennakkoraja 1024 kehystä** (oli 128) kaikille paloille kaikissa selaimissa | V1:n juurisyy on myöhäinen ajastus. L5:n kontrollikoe: Firefox kadotti palan alun ennakolla 0–1023, ei koskaan ≥ 1024. Raja tarkistetaan pääsäikeen kellosta `start()`-kutsun hetkellä | Korjatussa soittimessa pienin ennakko 1693–2400 kehystä kaikissa ajoissa (README). Alkuperäinen toteutus hylätään Chromiumissa ja WebKitissä g1:ssä "ajastettu vain 570–576 kehystä" |
| **V1 deterministisesti** (g1): seuraavan palan purku pidätetään, kunnes istunnon seuraavaan saumaan on 18 ms (`decodeHold`) | Alkuperäinen toteutus ajastaa silloin jatkopalan noin 10 ms (≈ 500 kehystä) etukäteen kaikissa selaimissa. Luonnollinen toisto riippuu koneen purkunopeudesta (L5: 0/30–24/30) | Pidätys koskee vain purkua, jonka sauma on alle 1 s:n päässä. Korjatussa soittimessa jatkopala puretaan ennen aloitusta, joten pidätystä ei synny |
| **V2 deterministisesti** (g2, g4): purku hidastetaan 300 / 200 ms | Purku ei ehdi lyhyen osuuden aikana | Alkuperäinen: aukko 11 875–12 960 kehystä (g2) ja 7 523–7 584 (g4) |
| **Loopin sauma** (g4): aikajana kiertää kappaleen lopusta kohtaan 0 | Uusi tarkistettava sauma. Vertailupurusta talletetaan nyt myös kappaleen viimeiset 12 s | Analyysi: `T[k+1] = T[k] + L[k]`, ja kappaleen pituus vaihtuu nollaan. Kohdan monotonisuus sallii kierron vain loopin saumassa |
| **Kappaleen loppu** (g5): viimeisen palan pysäytys renderöidystä äänestä | Pala ei saa soittaa altaan vanhaa dataa lopun jälkeen | Ikkuna ±1024 kehystä loppukehyksen ympäriltä. Malli on 0 pysäytyksen jälkeen |
| **Pidempi vertailuikkuna hiljaisessa kohdassa** (2048 → 24 000 näytettä vain tarvittaessa) | Kappaleen alku on hiljainen: ±1 näytteen siirros erottui vain 3,6e-4:n verran (vaatimus 1e-3) | Pidennetään vain, jos sisältö vastaa mutta ei erota. Väärä kohta hylätään edelleen 2048 näytteellä |
| **Aloitusviive** | Ennen/jälkeen-mittaus | Kelauksen tai painalluksen hetkestä (`performance.now()`) ensimmäisen palan ajastettuun alkuun: `perf(start) + (when − kello kutsussa)` |
| **Hallittu kuormitus** `L5_KUORMA=jank|cpu4` | Tehtävän vaatimus | `jank`: pääsäie varataan 40 ms:ksi 100 ms:n välein (kaikki selaimet). `cpu4`: Chromiumin CDP-rajoitus 4× |

## Valjaan omat rajoitteet (eivät soittimen vikoja)

| Havainto | Näyttö | Käsittely |
| --- | --- | --- |
| WebKitin juuri luodussa kontekstissa nauhurin kehysnumerointi hyppäsi yhden jakson liikaa | g6 (sovellusvaihto) macOS-CI:ssä 6/6. 20 s:n saumaikkunan ero 0,023 vastasi tarkasti mallia siirroksella +128 kehystä (laulu, 44,1 kHz). Muissa testeissä nauhuri kytketään käynnissä olevaan kontekstiin, eikä siirrosta esiinny | Nauhuri kytketään vasta, kun uusi istunto on soinut 0,3 s, ja renderöinti tarkistetaan 250 ms:n kuluttua kytkennästä. Ajoitus ja sisältö tarkistetaan kaikista saumoista |
| Kuormitetulla koneella sovellusvaihto osui 10,000 s:iin tai yli | Chromium jank/cpu4: jatkokohta 10,000 / 10,002 s, jolloin uusi pala puretaan jatkokohdasta eikä 10 s:n saumaa ole | g6 vaatii saumat todellisen jatkokohdan mukaan: alle 10 s → 10 ja 20 s, muuten jatkokohta + 10 s |
| #242:n d-testin esiehto (tauko välillä 9,97–10,00 s, ikkuna 30 ms) ei aina täyty | macOS-CI:n WebKit normaalikuormalla kerran 10,06 s (ajo 47639141827); kuormitusajoissa 10,007–10,011 s | Esiehto asetetaan uudelleen kohdasta 9,5 s enintään kolme kertaa omalla istuntomerkinnällään (`651d5bac`). Väitteet eivät muutu, testiä ei uusita, ja ohitukset kirjataan liitteeseen. Kuormitusajossa (jank, 40 ms / 100 ms) kolmekaan yritystä ei aina riitä: tämä raportoidaan kuormitusajon rajoitteena |
| #242:n f-testin näytteistys alkoi kerran vasta sauman jälkeen | macOS-CI:n WebKit 1/93 (ajo 47640473131): 18 näytettä, ensimmäinen sauman jälkeen, kohta ja nopeus oikein (poikkeama 0) | Painallus ja ensimmäinen näyte samassa sivukutsussa kuten d-jatkossa (`61f3c6df`). Väitteet eivät muutu |

## Firefox: purun jälkeinen aloitus 288 kehystä myöhässä (korjattu)

- **Havainto:** Firefox (Linux-CI, PulseAudio) renderöi purun jälkeen ajastetun tuoreen aloituksen toisinaan väärin
  (CI-ajot 47635759851 ja 47635759852). Tällainen aloitus on esivalmistelun jälkeen, kaukaisessa kelauksessa tai
  verkko-odotuksen jälkeen. Erot (0,15–0,33) näkyivät istunnon alussa ja seuraavassa saumassa.
- **Siirroksen mittaus:** nauhurin näytteet verrattiin raidan erilliseen purkuun. Kaikki viisi 48 kHz:n tapausta
  vastasivat mallia täsmälleen siirroksella **287–288 kehystä**:
  - d-alku (phone)
  - e2 kahdesti (portti ja phone)
  - c-9.95 alku ja sauma kuormassa.
- **Vaikutus:** pala alkoi 6 ms myöhässä ja soi alustaan. Kiinteä pysäytys katkaisi sen 288 kehystä ennen sisällön
  loppua, joten seuraavassa saumassa sisältö hyppää 6 ms eteenpäin.
- **Selitys:** 2688 − 2400 = 288. Pääsäikeen kello oli purun jälkeen äänigraafia jäljessä tasan yhden
  kierroksen (2688 kehystä). Kierroksen koon L5 mittasi samassa ympäristössä (päivitykset 2432–3584 kehyksen
  harppauksin). 50 ms:n (2400 kehyksen) päähän ajastettu aloitus osui jo renderöityyn kierrokseen ja alkoi seuraavan
  kierroksen alussa.
- **Esiintyvyys ennen kellokorjausta:**
  - Firefox desktop 8/93 (c, d, e2, g2, g7) ja phone 3/93
  - kuormitettuna c-9.95 2/2
  - kelauskoe 1/60.
- **Betassa:** ilmiö on myös betassa verkko-odotuksen jälkeisessä jatkossa (e2). Esivalmistelu teki purun
  jälkeisistä aloituksista yleisempiä, joten korjaus ilman tätä olisi siirtänyt V1:n osittain istunnon alkuun.
- **Kontrollikoe ilman soitinta** (`qa225l52/aloitus.spec.ts`, ajo 47637276282):
  - 3 raidan purku, kopiointi 480 000 näytteen puskureihin ja askelsignaalin ajastus 50 / 100 ms:n päähän, heti
    tai tehtävänvaihdon jälkeen: 0/240 myöhässä.
  - Pelkkä purku ja kopiointi eivät siis toista ilmiötä, vaan siihen tarvitaan sivun muu pääsäikeen työ.
  - Koe ei siksi kelpaa korjauksen valintaan. Korjaus todennetaan oikealla sivulla kuormitettuna (README).
- **Korjaus, osa 1** (`chunkPlayer.ts`, `clockLag`, `a3ab2cbf`):
  - Pumppu kirjaa kontekstin kellon ja seinäkellon ennen mahdollista purkua.
  - Tuore aloitus siirtyy sen verran, kuin kontekstin kello jäi seinäkellosta odotuksen aikana.
  - Chromiumissa ja WebKitissä kello etenee odotuksen ajan, joten viive on noin 0 eikä aloitus hidastu.
  - Viive kirjataan tapahtumiin (`soitto`/`alivuoto`, `kellonViive`). Yksikkötesti kattaa molemmat tapaukset.
- **Mutaatio M-L5.2-e** (kompensointi pois) on Chromiumissa ja WebKitissä ekvivalentti. Se erottuu vain
  Firefoxissa, ja Firefox-portti ajaa juuri nämä testit. Ajo 47641359181 (Firefox, kuorma, 3 toistoa, ennen
  tuoreen kellon odotusta) hylkäsi 14/93.
- **Jatkohavainto** (ajo 47642236916, testikoodi `61f3c6df`): kuormitetussa Firefoxissa f-testi (jatko valmiista
  palasta, ei purkua) hylättiin 2/6 samalla 6 ms:n myöhästymisellä.
  - Kello oli vanhentunut jo ennen pumpun kierrosta, joten odotukseen perustuva korjaus ei nähnyt viivettä.
  - Normaalikuormalla f meni läpi kaikissa ajoissa.
  - Lisäkorjaus `8b8cbc5e` (`freshClock`): tuore aloitus odottaa kontekstin kellon seuraavaa päivitystä,
    enintään 100 ms, ja ajastaa heti sen jälkeen. Yksikkötesti simuloi kierroksen harppauksen (2688 kehystä).
  - Ajo 47644813959 (`8b8cbc5e`) kuormitetussa Firefoxissa: lopullinen koodi 1/93 hylätty (g3, sama 288 kehystä).
    M-L5.2-e (ilman `clockLag`) hylkäsi 5/93 ja M-L5.2-f (ilman `freshClock`) 2/93 (ajo 47644814017).
    Kumpikin suoja siis auttaa, mutta päivittynytkin kello voi olla kuormassa yhden välin jäljessä.
  - Lisäkorjaus `da1f544a`: odotuksessa havaittu päivitysväli lisätään aloituksen ennakkoon (enintään 100 ms).
    Tulokset ovat README:ssä.
