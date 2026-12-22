# #225 L5.3 – R1:n mukautuva ajastus ja d-testin deterministinen regressiosuoja

**Draft-PR, ei yhdistetä.** Haara `claude/225-l53-r1-ajastus` on pinottu PR #245:n päälle (`880bf19c`).
- QA-ajot: haara `qa/225-l53-linux`, jota ei yhdistetä.
- Tulokset: kohdat 6 (mutaatiot ja ennen/jälkeen) ja 8 (lopullinen regressiomatriisi). Avoimet löydökset: kohta 9. Arviot: kohta 10.

Omistajan päätökset (#225):
- R1:n ehdollinen hyväksyntä on peruttu, ja R1-A toteutetaan.
- d-testi muutetaan menetelmään D, ja alkuperäinen taukopolku säilyy testinä d2.
- R1-testi hyväksytään Firefox-porttiin, kun testisarja ja muuttamattomat kontrollit läpäisevät.
- Yksittäisestä hyvin lyhyestä alivuodosta ilman verkko-odotusta ei näytetä ilmoitusta. Kaikki alivuodot kirjataan
  diagnostiikkaan.
- Merkittävästä tai toistuvasta katkoksesta näytetään hillitty, syytä vastaava tilailmoitus.
- F5 ja muut fyysiset kokeet ovat pakollisia.

| Tiedosto | Sisältö |
| --- | --- |
| [toteutus-ja-raja.md](toteutus-ja-raja.md) | Kellomittaukset, toteutus ja rajojen perustelut |
| `tests/e2e/song-d2-r1.spec.ts` | R1:n pysyvä regressiosuoja (18 testiä × 2 taajuutta) |
| `tests/e2e/song-d2-saumat.spec.ts` | d (menetelmä D) ja d2 (alkuperäinen taukopolku) |
| [skriptit/mutaatiot.mjs](skriptit/mutaatiot.mjs) | Mutaatiotyökalu: L5-, L5.2- ja L5.3-mutantit |
| [skriptit/yhteenveto-l53.py](skriptit/yhteenveto-l53.py) | CI-raporttien yhteenveto |
| [skriptit/simulaattori/](skriptit/simulaattori/) | iOS-simulaattorin skenaariot (Web Inspector, ks. L5.2:n LUEMINUT) |
| [simulaattori-tulokset.json](simulaattori-tulokset.json), [simulaattori-tulokset-2.json](simulaattori-tulokset-2.json) | iOS-simulaattorin tulokset |

## 1. Muutokset

**Soitin** (`harjoittelija/chunkPlayer.ts`):
- **Kellon laji mitataan, ei päätellä selaimesta.**
  - Suora kello muuttuu saman tehtävän aikana. Lisäksi mitataan renderöintipurske.
  - Tilannekuvakello muuttuu vain tehtävien välissä.
- **Suoran kellon raja:** max(256, purske + 2 × 128).
- **Tilannekuvakellon raja:** 256 + 3 × havaittu päivitysväli + kellon vanheneminen. Saumaa lähellä oleva jatkopala
  päätetään tuoreella kellolla.
- **Raitakohtainen tarkistus ennen jokaista `start()`-kutsua:** pala keskeytetään puhtaasti, joten mikään ei toistu
  eikä raitojen välille synny eroa.
- **Kappaleen lopun lyhyen palan perä nollataan.**
- Kaikki alivuodot kirjataan, ja käyttöliittymälle ilmoitetaan syy (`onUnderrun`).

Yksityiskohdat ovat tiedostossa [toteutus-ja-raja.md](toteutus-ja-raja.md).

**Käyttöliittymä** (`harjoittelija/SongJourney.tsx`): hillitty tilailmoitus (`role=status`, 6 s), kun katkos on
merkittävä tai toistuva:

| Tilanne | Ilmoitus |
| --- | --- |
| Laite ei ehtinyt valmistella ääntä: purku ≥ 250 ms myöhässä, tai 3 katkosta 20 s:ssa | "Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa." |
| Verkko: 3 katkosta 20 s:ssa | "Yhteys on hidas: toisto pysähtyy hetkittäin, kun kappaletta ladataan." |

Yksittäinen verkon aiheuttama katkos ei tuota toista ilmoitusta, koska "Ladataan valittua kohtaa…" näkyi jo
odotuksen aikana.

**Testit:**
- 15 uutta yksikkötestiä (Vitest 857 → 872).
- `song-d2-r1.spec.ts`.
- d/d2.
- Valjaan korjaukset (kohta 2).
- R1-testi Firefox-porttiin (`playwright.regressio-d2-firefox.config.ts` ja työnkulun polkurajaus).

**Ennallaan:**
- `LATE_FRAMES` alarajana, `LOOKAHEAD_SECONDS`, `START_LEAD_SECONDS`, `PREPARE_SECONDS`
- allas, esivalmistelu ja L5.2:n tuoreen aloituksen suojat
- varasoitin, H1–H4, tallennuskorjaukset ja julkaisusuojat.

## 2. Ensimmäisen CI-ajon löydökset ja korjaukset (47679219722, regressio 9/19 työtä)

Kaikki hylkäykset käytiin läpi mittausliitteistä. Jokaisen kohdalla on erotettu, onko kyse soittimen virheestä,
selainmoottorin renderöintierosta vai testivaljaan virheestä.

| Ryhmä | Havainto | Luokitus | Näyttö | Korjaus |
| --- | --- | --- | --- | --- |
| Chromium: alivuoto ilman havaittua aukkoa, viimeisen palan NaN, loopin kierto "taaksepäin" | Alivuotoihin liittyi `kilpailu: true`. Ensimmäinen versio pysäytti jo ajallaan alkaneen palan ja aloitti sen alusta, jolloin alku toistui | **Soittimen virhe** (L5.3:n ensimmäinen versio). Lisäksi valjas peitti toiston: keskeytetyn palan lähellä olevia näytteitä ei verrattu, ja ketju katkesi (NaN) | Palan ennakko oli `start()`-kutsussa 280–387 kehystä, mutta tarkistuksessa −17…−228. Toisen yrityksen pala alkoi samasta kohdasta | Raitakohtainen tarkistus ennen `start()`-kutsua, pysäytys ennen soittoa ja raja purskeen mukaan (kohta 3) |
| Sama ryhmä, laukaisija | Kello eteni 384 kehystä (8 ms) kolmen `start()`-kutsun aikana | **Testivaljaan virhe** | Luotain kopioi puskurin näytteet synkronisesti `start()`-kutsussa | Kopiot mikrotehtävään. Altaan paikka ei muutu ennen seuraavaa tehtävää |
| Suoran kellon renderöintipurske | Purske voi alkaa kesken `start()`-kutsujen. Raja 256 ei kata sitä | **Soittimen virhe** (myös #245:ssä) | Kellomittaus: Linux-Chromiumin purske 512. R1-tutkimuksen −160 kehyksen tapaus. Kilpailukoe: purske + 128 jätti iOS-simulaattorissa 97 kehystä | Raja purske + 2 × 128 |
| Firefox 44,1 kHz: kappaleen lopun ja loopin rajan viimeinen näyte (7,4e-4 ja 1,05e-3, sama joka ajossa) | Allaspaikan vanha data palan perässä näkyi uudelleennäytteistimen viimeisessä tulosnäytteessä | **Soittimen virhe** (pieni, olemassa D2:sta lähtien) | Vain viimeinen kehys, vain Firefox 44,1 kHz, vain kun allas oli täytetty muulla datalla, sama arvo kaikissa kuormissa | Palan perän nollaus (2048 näytettä). Mutantti M-L5.3-g tarkistaa |
| Pidätyksen esiehto (WebKit jank, Firefox phone jank, Chromium cpu4, kontrolli jank) | Purku valmistui luonnostaan tavoitehetken jälkeen | **Testivaljaan virhe**: sama koe lyhyemmällä ennakolla | Luotaimen ehto `target <= now` | Esiehto hyväksyy myös myöhästyneet purut. Pidätetyt ja myöhästyneet kirjataan |
| Mutaatio M-L5.3-0 "vihreä" | Käännös epäonnistui (tyyppivirhe), joten testejä ei ajettu | **Työkaluvirhe** | `build 2, 0/0` | Mutantti korjattu. Kaikki mutantit tyyppitarkistettiin |
| Muuttamaton kontrolli 24/32 ja 28/32 (Firefox) | Yllä mainitut Firefox 44,1 kHz:n loppunäyte ja esiehto | Kuten yllä | – | Kontrollit ajettiin uudelleen lopullisella puulla |
| Ennen/jälkeen 9/12 | WebKitissä vanha esiehto. Lisäksi sovelluksen kellovahti pysäytti soiton macOS-runnerilla ("Ääni pysähtyi"), ja mittausvaihe jäi ajamatta | **Valjas ja ympäristö** | Työt 146176092892/910/940 | Esiehto korjattu. Mittaus ajetaan aina |

Renderöidyn äänen hyväksyntävaatimusta (1e-6) ei heikennetty. Ainoa valjaan väljennys on osittain peruttu pala:
- **Ehto:** pala ei ole ajastusvirhe, jos jokainen käynnistetty raita pysäytettiin vähintään 128 kehystä ennen alkuaan.
- **Itsenäinen näyttö:** saumaikkunan renderöity ääni on täsmälleen malli (kohta 3).

Kellon marginaalia ei kasvatettu testien vuoksi. Suoran kellon raja johdetaan mitatusta purskeesta, ja tilannekuvan
kerroin on ennallaan.

## 3. Raitakohtainen tarkistus renderöidystä äänestä (start()-kutsujen jälkeinen uudelleenajastus)

**Ensimmäinen versio** (`df3b36c4`) tarkisti kellon `start()`-kutsujen jälkeen ja ajasti palan tarvittaessa uudelleen.
- Jo ajallaan alkanut osuus toistui. Testivaljas ei havainnut toistoa, koska keskeytetyn palan lähellä olevia näytteitä
  ei verrattu.
- Korjattu versio tarkistaa ennen jokaista `start()`-kutsua.

**Koe:** `r1-kilpailu` (suora kello).
- Valjas odottaa ensimmäisen raidan `start()`-kutsun jälkeen, kunnes kello on alle rajan.
- Soittimen tarkistus jättää loput raidat käynnistämättä ja pysäyttää ensimmäisen. Pala alkaa tuoreena.
- Saumaikkunat (sauman ympäriltä ±1024 kehystä renderöityä ääntä) verrataan malliin, josta peruttu pala puuttuu.
  Jos pysäytetty raita olisi soinut, sen ääni näkyisi poikkeamana.

| Ympäristö | Raja / purske | Ennakko pysäytyksen jälkeen | Ohitettu | Renderöity poikkeama |
| --- | --- | --- | --- | --- |
| Paikallinen Chromium / WebKit, 48 ja 44,1 kHz (raja purske + 128) | 384–512 / 128–384 | 170–353 | 0 | 0 … 2,8e-8 |
| iOS-simulaattori, purske + 128 (ensimmäinen versio) | 640 / 512 | **97** | **31** (varovainen arvio) | 4e-15: raita ei soinut, mutta 31 kehystä menetettiin turhaan |
| iOS-simulaattori, lopullinen (purske + 2 × 128), 48 / 44,1 kHz | 768 / 512 | 608 / 550 ja 166 | 0 | 4e-15 / 2,8e-8 |
| CI (kohta 6) | | | | |

**Johtopäätökset:**
- Pysäytetty raita ei soi, mitään ei toistu, eikä raitojen välille synny eroa.
- Ohituspolku (`ohitettu > 0`) vaatisi kaksi pursketta yhden tarkistuksen aikana. Se on varmistettu yksikkötestillä,
  ja R1-testi hylkää sen, jos sitä ilmenee.

## 4. d-testi: menetelmä D ja d2

**d (menetelmä D):**
- Tauko noin 9,7 s:ssa ja kelaus tauon aikana kohtaan 9,98 s soittimen `seek`-funktiolla, jota myös liukusäädin
  kutsuu. Liukusäätimen askel 0,1 s ei salli kohtaa 9,98 s.
- Jatko kulkee samaa polkua `play(offset)`.
- Soitinväitteet ovat ennallaan yhteisessä apufunktiossa: kohta ja lähteet tauon aikana, tauon hiljaisuus, jatkon
  sauma, sisältö, renderöity ääni ja toistokohta.

**d2 (alkuperäinen taukopolku):** tauko soiton aikana, kun kohta ohittaa 9,85 s, ikkunassa [9,80, 10 − ruudukko).

Toistettavuus × 10 kummallakin taajuudella:

| Ajo | Chromium norm. / jank | Firefox norm. / jank | WebKit norm. / jank |
| --- | --- | --- | --- |
| 47679219722 | läpi / läpi | läpi / läpi | läpi / läpi |
| 47698759480 | läpi / läpi | läpi / läpi | läpi / läpi |
| Lopullinen (kohta 6) | | | |

## 5. iOS-simulaattori (iPhone 17e, iOS 27.2, Safari)

Web Inspector -yhteys (`skriptit/simulaattori/`). Kaikissa kokeissa laji oli suora, ja soittimen koe vastasi testin
mittausta. Purske oli 512, joten raja on 768.

| Koe | Tulos |
| --- | --- |
| R1 verkko 40 / 25 / 12 / 6 / 2 ms, 48 ja 44,1 kHz (9 koetta, ensimmäinen versio) | 5 saumatonta, 4 ilmoitettua alivuotoa, 0 hiljaista virhettä |
| Purku ilman verkko-odotusta 12 / 4 ms | saumaton, ennakko 368 / 259 (ensimmäinen versio, raja 256) |
| Kappaleen loppu 4 / 40 ms (48 / 44,1 kHz) | ilmoitettu alivuoto, saumaton (lopullinen raja); kappale päättyi, renderöinti 0 / 3e-9 |
| Loopin raja 4 / 40 ms (44,1 / 48 kHz) | ilmoitettu alivuoto, saumaton (lopullinen raja); kierto ja renderöinti 4e-9 / 4e-14 |
| Raitakohtainen tarkistus 48 / 44,1 kHz | puhdas keskeytys (kohta 3) |
| **Oikea sovellusvaihto** (Koti-painike, paluu Safariin, uusi Soita-napautus) | Tauko kohdassa 6,88 s ja ilmoitus "Kappaleen lataus jatkuu taustalla". Uusi konteksti ja uusi soitin, laji mitattu uudelleen (koe 16 ms). Verkko-odotuksen sauma 10 s saumaton (ennakko 1105 / raja 768), renderöinti 1,5e-15. Toistokohdan näytteet puuttuvat (skenaarion nimiövirhe, korjattu) |
| Lopullinen bundle: verkko 12 ms (48 kHz) | koe ennen ensimmäistä soittoa; ilmoitettu alivuoto (ennakko 64 < 768), renderöinti 8e-15 |

Simulaattori käyttää Macin suoritinta ja äänilaitetta. Fyysistä iPhonea se ei korvaa: purkuaika, äänisessio, oikea
purske ja kuultava tulos jäävät todentamatta.

## 7. Fyysiset kokeet ja rajaukset

- **Firefoxin mittaus oikealla äänilaitteella (F5) ei onnistunut.**
  - Koneelle ei ole asennettu Firefoxia.
  - Playwrightin Firefox (Nightly 142) kaatuu macOS:n hiekkalaatikkovirheeseen (`sandbox_extension_issue_file_to_process
    … plugin-container.app: Operation not permitted`), myös suoraan käynnistettynä.
  - F5 säilyy pakollisena. Siinä mitataan Firefoxin kellon laji, päivitysväli ja raja macOS:llä oikealla laitteella
    (kuulokkeet tai kaiutin) ja kuunnellaan verkko-odotuksen sauma.
- **Fyysisiä iPhone- ja Android-kokeita (A14–A17) ei tehty.**
  - Lisäkohta: kellon laji ja purske (`kello`-tapahtuma) kirjataan laitteella.
  - Lisäkohta: kuunnellaan, ettei sovellusvaihdon ja verkko-odotuksen saumassa kuulu toistoa eikä raitojen eroa.
- **Ei muutoksia:** mainiin, betaan, RC:hen, Cloudflareen, #242:n tai #245:n haaroihin, varasoittimeen, H1–H4:ään,
  tallennuskorjauksiin tai julkaisusuojiin.
  - Firefox-porttiin lisättiin R1-testi omistajan päätöksen mukaisesti (`64d24e08`).
- **Ei yhdistämisiä eikä julkaisuja.** Commitit alkavat `[CF-Pages-Skip]`.

## 6. Varmennus lopullisella soittimella

Soitin `6d505ca4` (lopullinen). Testikoodin myöhemmät muutokset koskevat vain valjasta (kohta 2).

### Mutaatiot ja muuttamattomat kontrollit

- CI-ajo 47721572105 (QA-puu `910492bb`): R1-testit, sekä L5.2-mutanteille myös L5- ja L5.2-testit. Firefox normaali
  ja jank, Chromium ja WebKit normaali.
- Paikallinen Chromium (`d818b1f6`, sama soitinlogiikka L5/L5.2-mutanteille): L5- ja L5.2-testit sekä yksikkötestit.

Esiehdon epäonnistumista ei lasketa mutantin havaitsemiseksi.

| Mutantti | Odotettu virhe | Tulos (hylätyt, peruste) | Yksikkötestit |
| --- | --- | --- | --- |
| kontrolli | – | Chromium 36/36, Firefox 34/36 + 2 perustellusti ohitettua (normaali ja jank), WebKit 35/36 (1 valjaan näytteistys, korjattu: kohta 2), paikallinen L5/L5.2 33/33 | 0 kaatui |
| M-L5.3-0 alkuperäinen kiinteä 256 | R1:n hiljainen äänivirhe Firefoxissa | **Firefox: renderöity ääni 17 (normaali) ja 22 (jank) / 36.** Chromium: rajan tarkistus 12 + raitakohtainen tarkistus 2 | 9 |
| M-L5.3-a marginaali pois | hiljainen äänivirhe Firefoxissa | **Firefox normaali: renderöity ääni 2**; jank 0 tässä ajossa (edellisillä puilla 2 ja 2) | 5 |
| M-L5.3-b vanhentunut mittaus | vanha kello päätöksessä | **Firefox jank: renderöity ääni 1**; normaali 0 | 6 |
| M-L5.3-c raitakohtainen tarkistus pois | kilpailun pala ilman puhdasta keskeytystä | Chromium ja WebKit: r1-kilpailu 2 / 1 | 2 |
| M-L5.3-d kaikki kellot suoria | Firefoxin kellon laji väärin | Firefox 36/36: laji ristiriidassa testin oman mittauksen kanssa | 2 |
| M-L5.3-e kaikki kellot tilannekuvia | tarpeettomat alivuodot Chromiumissa ja WebKitissä | Chromium ja WebKit 36/36: laji ristiriidassa | 2 |
| M-L5.3-f purske ohitetaan | suoran kellon raja liian pieni | Chromium: raja 12, tarkistus 2 ja **1 osittain peruttu pala, jonka raita pysäytettiin alle jakson ennen alkuaan** (purskevaara toteutui). WebKit: raja 10 + tarkistus 1 | 3 |
| M-L5.3-g palan perää ei nollata | Firefox 44,1 kHz: loppunäyte | **Firefox: renderöity ääni 4 + 4** | 1 |
| M-L5-1, -2b, -3, -4 | L5:n virheet | paikallinen Chromium: 28, 29, 32 ja 9 / 33, tarkoitetut perusteet (aukko 1 kehys, sauma puuttuu, puskurin yli, aukot) | 14, 17, 5, 18 |
| M-L5.2-0, -a, -b, -d | L5.2:n virheet | paikallinen Chromium: 6, 2, 6 ja 2 / 33 (V1/V2:n aukot, loopin raja, g7:n odotus) | 12, 1, 4, 0 |
| M-L5.2-e | Firefoxin kellon jälki purun jälkeen | e2e: ei eroa (L5.2: 2/93 kuormassa) | 1 |
| M-L5.2-f | tuoreen kellon odotus pois | e2e: R1-testit kaatuvat, koska kellon laji jää mittaamatta (koe ajetaan tuoreen kellon odotuksessa). Ei äänivirheenä | 8 |

### Ennen/jälkeen

"Ennen" tarkoittaa #245:n soitinta `880bf19c` ja "jälkeen" tämän haaran soitinta (CI 47721554631, kaikki 12 työtä
läpi).

**R1-pyyhkäisy:** purku valmis 60–2 ms ennen saumaa verkko-odotuksen jälkeen. 54 tapausta per rivi: 9 kohdetta × 2
taajuutta × 3 toistoa.

| Selain | Kuorma | Ennen: saumaton / ilmoitettu / **hiljainen** | Jälkeen: saumaton / ilmoitettu / **hiljainen** | Ilmoitetun aukon mediaani (p90), ennen → jälkeen |
| --- | --- | --- | --- | --- |
| Firefox | normaali | 9 / 21 / **24** | 0 / 54 / **0** | 87 (91) → 83 (136) ms |
| Firefox | jank | 7 / 5 / **42** | 0 / 54 / **0** | 92 (101) → 206 (260) ms |
| Chromium | normaali | 27 / 27 / 0 | 13 / 41 / 0 | 72 (78) → 72 (82) ms |
| Chromium | jank | 19 / 35 / 0 (aiemmassa ajossa 1 hiljainen) | 12 / 42 / 0 | 75 (91) → 76 (105) ms |
| macOS-WebKit | normaali | 33 / 21 / 0 | 27 / 27 / 0 | 63 (70) → 61 (67) ms |
| macOS-WebKit | jank | 26 / 28 / 0 | 21 / 33 / 0 | 74 (89) → 75 (89) ms |

Kolmen ajon yhteenveto: Firefoxin hiljaiset virheet ennen 24–36 (normaali) ja 35–42 (jank) / 54, jälkeen 0 kaikissa.

**Chromiumin ja WebKitin lisäalivuodot:**
- Lisäalivuodot osuvat ennakkoon 256 – (purske + 256), Linux-Chromiumissa 256–768 kehystä (5–16 ms).
- Tällä alueella `start()`-kutsujen aikana alkava renderöintipurske voi siirtää raidan alkua hiljaa:
  - R1-tutkimuksen −160 kehyksen tapaus ja aiemman "ennen"-ajon hiljainen virhe (Chromium jank 1/54)
  - kilpailukoe ja iOS-simulaattorin 97 kehyksen tulos
  - mutantin M-L5.3-f osittain peruttu pala.
- Lisäalivuodot eivät siis ole tarpeettomia, vaan hiljaisen virheen vaihtoehto. Raja on mitattu, ei arvattu.
- Omistajan päätettäväksi jää, hyväksytäänkö noin 7–14 lisäalivuotoa 54:stä tässä keinotekoisessa pyyhkäisyssä.
  Todellisessa käytössä tilanne vaatii, että tavut tai purku valmistuvat 5–16 ms ennen saumaa.

**Firefoxin aukko kuormassa** (mediaani 206 ms): kuormassa havaittu päivitysväli kasvaa (1792–2816 kehystä), ja raja
ja tuore aloitus kasvavat sen mukana. Aiemmin sama tilanne tuotti hiljaisen virheen.

**Aloitus- ja kelausviive sekä muisti:** `qa225l53/mittaus.spec.ts`, 20 kelausta palarajojen lähellä × 2 taajuutta,
mediaanit.

| Selain | Kuorma | Kelaus palan viimeiseen sekuntiin, ennen → jälkeen | Kelaus 3 s ennen rajaa, ennen → jälkeen | Alivuodot | Raitojen tahti | Allas, JS-keko |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium | normaali | 97 → 111 ms | 72 → 70 ms | 0 → 0 | 40/40 → 40/40 | 46 Mt (4 paikkaa), 90 Mt → sama |
| Chromium | jank | 99 → 97 ms | 67 → 70 ms | 0 → 0 | 40/40 | sama |
| Firefox | normaali | 143 → 142 ms | 88 → 86 ms | 0 → 0 | 40/40 | sama |
| Firefox | jank | 207 → 252 ms | 87 → 87 ms | 0 → 0 | 40/40 | sama |
| macOS-WebKit | normaali | 91 → 91 ms | 61 → 60 ms | 0 → 0 | 40/40 | sama |
| macOS-WebKit | jank | 94 → 93 ms | 61 → 62 ms | 0 → 0 | 40/40 | sama |

- **Firefox kuormassa:** kelaus palan viimeiseen sekuntiin hidastuu 45 ms. Esivalmistellun parin tuore aloitus on
  vähintään raja, ja raja kasvaa kuormassa.
- **Chromium normaali (+14 ms):** muutos on runnerien vaihtelun suuruinen. Kuormitusajossa eroa ei ole.
- **Uuden soittimen ensimmäinen aloitus:** kellon lajin koe on kertakustannus, iOS-simulaattorissa 16–30 ms. Suoralla
  kellolla koe kestää enintään kolme purskeväliä, tilannekuvalla 40 ms ja yhden päivityksen.

## 7. Fyysiset kokeet ja rajaukset

- **Firefoxin mittaus oikealla äänilaitteella (F5) ei onnistunut.**
  - Koneelle ei ole asennettu Firefoxia.
  - Playwrightin Firefox (Nightly 142) kaatuu macOS:n hiekkalaatikkovirheeseen (`sandbox_extension_issue_file_to_process
    … plugin-container.app: Operation not permitted`), myös suoraan käynnistettynä.
  - F5 säilyy pakollisena. Siinä mitataan Firefoxin kellon laji, päivitysväli ja raja macOS:llä oikealla laitteella
    (kuulokkeet tai kaiutin) ja kuunnellaan verkko-odotuksen sauma.
- **Fyysisiä iPhone- ja Android-kokeita (A14–A17) ei tehty.**
  - Lisäkohta: kellon laji ja purske (`kello`-tapahtuma) kirjataan laitteella.
  - Lisäkohta: kuunnellaan, ettei sovellusvaihdon ja verkko-odotuksen saumassa kuulu toistoa eikä raitojen eroa.
- **Ei muutoksia:** mainiin, betaan, RC:hen, Cloudflareen, #242:n tai #245:n haaroihin, varasoittimeen, H1–H4:ään,
  tallennuskorjauksiin tai julkaisusuojiin.
  - Firefox-porttiin lisättiin R1-testi omistajan päätöksen mukaisesti (`64d24e08`).
- **Ei yhdistämisiä eikä julkaisuja.** Commitit alkavat `[CF-Pages-Skip]`.

## 6. Varmennus korjatulla puulla

### Mutaatiot ja muuttamattomat kontrollit

Soittimen puu on `a06eb8e4`, ja testikoodi on sama kuin lopullisessa puussa, lukuun ottamatta kilpailukokeen esiehtoa
ja diagnostiikkaa.
- CI-ajo 47704741595 (QA-puu `cb1c923f`): R1-testit, sekä L5.2-mutanteille myös L5- ja L5.2-testit.
- Paikallisesti `d818b1f6` (Chromium): L5- ja L5.2-testit sekä yksikkötestit.

Esiehdon epäonnistumista ei lasketa mutantin havaitsemiseksi.

| Mutantti | Odotettu virhe | Tulos (hylätyt / testit, peruste) | Yksikkötestit |
| --- | --- | --- | --- |
| kontrolli | – | Chromium 36/36, WebKit 36/36, Firefox 34/36 + 2 perustellusti ohitettua (normaali ja jank), paikallinen Chromium L5/L5.2 33/33 | 0 kaatui |
| M-L5.3-0 alkuperäinen kiinteä 256 | R1:n hiljainen äänivirhe Firefoxissa | **Firefox: renderöity ääni 20/36 (normaali) ja 22/36 (jank).** Chromium: rajan tarkistus 11 + raitakohtainen tarkistus 2 | 9 |
| M-L5.3-a marginaali pois | hiljainen äänivirhe Firefoxissa | **Firefox: renderöity ääni 3 + 2** | 5 |
| M-L5.3-b vanhentunut mittaus | vanha kello päätöksessä | e2e: ei eroa kontrolliin tässä ajossa (edellisellä puulla Firefox jank: renderöity ääni 2) | **6** |
| M-L5.3-c raitakohtainen tarkistus pois | kilpailun pala ilman puhdasta keskeytystä | Chromium ja WebKit: r1-kilpailu 2/36 (tarkistus puuttuu) | 2 |
| M-L5.3-d kaikki kellot suoria | Firefoxin kellon laji väärin | Firefox 36/36: laji ristiriidassa testin oman mittauksen kanssa | 2 |
| M-L5.3-e kaikki kellot tilannekuvia | tarpeettomat alivuodot Chromiumissa ja WebKitissä | Chromium ja WebKit 36/36: laji ristiriidassa | 2 |
| M-L5.3-f purske ohitetaan | suoran kellon raja liian pieni | Chromium: raja 14 + tarkistus 2. WebKit-työ ei ajanut testejä (palvelin) | 3 |
| M-L5.3-g palan perää ei nollata | Firefox 44,1 kHz: loppunäyte | **Firefox: renderöity ääni 4 + 4** | 1 |
| M-L5-1, -2b, -3, -4 | L5:n virheet | paikallinen Chromium: 28, 29, 32 ja 9 hylättyä / 33, tarkoitetut perusteet (aukko 1 kehys, sauma puuttuu, puskurin yli, aukot) | 14, 17, 5, 18 |
| M-L5.2-0, -a, -b, -d | L5.2:n virheet | paikallinen Chromium: 6, 2, 6 ja 2 / 33 (V1/V2:n aukot, loopin raja, g7:n odotus) | 12, 1, 4, 0 |
| M-L5.2-e | Firefoxin kellon jälki purun jälkeen | e2e: ei eroa tässä ajossa (L5.2: 2/93 kuormassa) | 1 |
| M-L5.2-f | tuoreen kellon odotus pois | e2e: R1-testit kaatuvat, koska kellon laji jää mittaamatta (koe ajetaan tuoreen kellon odotuksessa). Ei äänivirheenä | 8 |

### Ennen/jälkeen

"Ennen" tarkoittaa #245:n soitinta `880bf19c` ja "jälkeen" tämän haaran soitinta (CI 47704741490).

**R1-pyyhkäisy:** purku valmis 60–2 ms ennen saumaa verkko-odotuksen jälkeen. 54 tapausta per rivi: 9 kohdetta × 2
taajuutta × 3 toistoa.

| Selain | Kuorma | Ennen: saumaton / ilmoitettu / **hiljainen** | Jälkeen: saumaton / ilmoitettu / **hiljainen** | Ilmoitetun aukon mediaani (p90), ennen → jälkeen |
| --- | --- | --- | --- | --- |
| Firefox | normaali | 8 / 15 / **31** | 0 / 54 / **0** | 91 (91) → 90 (148) ms |
| Firefox | jank | 7 / 12 / **35** | 0 / 54 / **0** | 89 (102) → 206 (270) ms |
| Chromium | normaali | 29 / 25 / 0 | 15 / 39 / 0 | 72 (77) → 67 (80) ms |
| Chromium | jank | 22 / 32 / 0 (edellisessä ajossa 1 hiljainen) | 15 / 39 / 0 | 96 (105) → 83 (118) ms |
| macOS-WebKit | normaali | 36 / 18 / 0 | 30 / 24 / 0 | 62 (68) → 64 (69) ms |
| macOS-WebKit | jank | 20 / 34 / 0 | 17 / 37 / 0 | 86 (136) → 78 (131) ms |

**Chromiumin ja WebKitin lisäalivuodot:**
- Lisäalivuodot osuvat ennakkoon 256 – purske + 256. Linux-Chromiumissa se tarkoittaa ennakkoa 256–768 kehystä
  (5–16 ms).
- Tällä alueella `start()`-kutsujen aikana alkava renderöintipurske voi siirtää raidan alkua hiljaa:
  - R1-tutkimuksen −160 kehyksen tapaus ja "ennen"-ajon hiljainen virhe (Chromium jank 1/54)
  - kilpailukoe ja iOS-simulaattorin 97 kehyksen tulos.
- Lisäalivuodot eivät siis ole tarpeettomia, vaan hiljaisen virheen vaihtoehto. Raja on mitattu, ei arvattu.
- Omistajan päätettäväksi jää, hyväksytäänkö noin 10 lisäalivuotoa 54:stä tässä keinotekoisessa pyyhkäisyssä.
  Todellisessa käytössä tilanne vaatii, että tavut tai purku valmistuvat 5–16 ms ennen saumaa.

**Firefoxin aukko kuormassa** (mediaani 206 ms): kuormassa havaittu päivitysväli kasvaa (1792–2816 kehystä), ja raja
ja tuore aloitus kasvavat sen mukana. Aiemmin sama tilanne tuotti hiljaisen virheen.

**Aloitus- ja kelausviive sekä muisti:** `qa225l53/mittaus.spec.ts`, 20 kelausta palarajojen lähellä × 2 taajuutta,
mediaanit.

| Selain | Kuorma | Kelaus palan viimeiseen sekuntiin, ennen → jälkeen | Kelaus 3 s ennen rajaa, ennen → jälkeen | Alivuodot | Raitojen tahti | Allas |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium | normaali | 98–100 → 99–102 ms | 70 → 70 ms | 0 → 0 | 80/80 → 80/80 | 46 Mt, 4 paikkaa (JS-keko 90 Mt) → sama |
| Chromium | jank | 109–131 → 114–142 ms | 68 → 67 ms | 0 → 0 | 80/80 | sama |
| Firefox | normaali | 141–143 → 159–166 ms | 86 → 89 ms | 0 → 0 | 80/80 | sama |
| Firefox | jank | 202–211 → 159–268 ms | 85 → 81 ms | 0 → 0 | 80/80 | sama |
| macOS-WebKit | normaali | 94–95 → 110–114 ms | 60 → 61 ms | 0 → 0 | 80/80 | sama |
| macOS-WebKit | jank | 99–102 → 100–102 ms | 65 → 66 ms | 0 → 0 | 80/80 | sama |

- **Firefox:** kelaus palan viimeiseen sekuntiin hidastuu noin 20 ms. Esivalmistellun parin tuore aloitus on
  vähintään raja, joka on tilannekuvakellolla 256 + 3 × päivitysväli.
- **WebKit, normaali:** ero (+16–20 ms) on samaa suuruusluokkaa kuin runnerien vaihtelu. Kuormitusajossa eroa ei ole.
- **Uuden soittimen ensimmäinen aloitus:** kellon lajin koe on kertakustannus. iOS-simulaattorissa se kesti 16–19 ms.
  Suoralla kellolla koe kestää enintään noin kaksi purskeväliä, tilannekuvalla 40 ms ja yhden päivityksen.

## 8. Lopullinen regressiomatriisi (CI 47728984553, QA-puu `7f1957cd`)

Matriisi: L5- (`song-d2-saumat`), L5.2- (`song-d2-saumakorjaus`) ja R1-testit (`song-d2-r1`).
- Työpöytä normaalikuormalla 3 toistoa, muut 1 toisto.
- d- ja d2-testit × 10 kummallakin taajuudella.

| Selain | Työpöytä normaali | Työpöytä jank | Puhelin normaali | Puhelin jank | cpu4 | d/d2 × 10 normaali / jank |
| --- | --- | --- | --- | --- | --- | --- |
| Firefox 142 + PulseAudio | **201/201** (+6 ohitettua) | **201/201** (+6) | **67/67** (+2) | **67/67** (+2) | – | 40/40 / 40/40 |
| Linux-Chromium | **207/207** | **207/207** | **69/69** | **69/69** | **69/69** | 40/40 / 40/40 |
| macOS-WebKit | 205/207 | **207/207** | 68/69 | **69/69** | – | 40/40 / 40/40 |

- Ohitetut testit: r1-kilpailu tilannekuvakellolla (ks. kohta 3).
- R1-regressiossa ei ollut yhtään hiljaista äänivirhettä.
- Tarkistettu jokaisesta alivuodosta (suora kello):
  - kellon laji vastasi testin omaa mittausta
  - raja oli max(256, purske + 256)
  - raitakohtainen tarkistus ei ohittanut sisältöä
- Lisäksi paikallisesti macOS Chromium ja WebKit:
  - saumatestit 138/138 ja kilpailu- ja verkkokokeet 24/24
  - muut kappalesoittimen e2e-testit 122/122
- `npm run check` (lint, Vitest 872/872 ja build) on puhdas.

WebKitin normaalikuorman kolme hylkäystä ovat kohdassa 9.

## 9. Avoimet löydökset (ei luokiteltu soittimen virheiksi, ei hyväksytty)

| # | Löydös | Esiintyvyys | Näyttö | Luokitus |
| --- | --- | --- | --- | --- |
| A1 | WebKit 44,1 kHz, r1-loppu: kappaleen lopun ikkuna poikkeaa (0,077) | 1 / ajo 47728984553 | Koko ikkuna vastaa mallia täsmälleen −128 kehyksen siirroksella (jäännös 5e-4). Nauhuri raportoi kehyshypyn | **Valjas:** nauhurin +128 numerointi (sama ilmiö L5.2:ssa WebKitin uusissa konteksteissa) |
| A2 | WebKit puhelin 44,1 kHz, r1-verkko 12 ms: ikkuna ennen aukkoa poikkeaa (0,22) | 1 | Palan loppu vastaa mallia täsmälleen 128 kehystä myöhemmin (virhe 0,0), mutta saman ajon myöhempi ikkuna on kohdallaan. Nauhurin kehyshyppy 1 | **Luokittelematta.** Yksi nauhurin hyppy ei selitä myöhemmän ikkunan kohdistusta. Vaihtoehtona on, että palan loppu soi yhden jakson myöhässä |
| A3 | Chromium 44,1 kHz, uusi konteksti sovellusvaihdon jälkeen (r1-sovellusvaihto jank, paikallisesti kerran g6): palan lopun 1024 kehystä ennen saumaa poikkeavat | 3/166 CI-ajoa kuormassa, 1/~60 paikallisesti | Sauman jälkeinen ikkuna on täsmälleen malli. Mikään siirros (−4000…+256) tai paloittainen 128 kehyksen siirros ei selitä poikkeamaa. Nauhurin kehyshyppy kaikissa | **Luokittelematta.** Nauhurin hyppyjä tulee myös #245:n soittimella (g6: 5/20) ja ilman hylkäystä |
| A4 | WebKit 48 kHz, L5 c: soitto ei saavuttanut kohtaa 10,95 s 8 sekunnissa | 1 | macOS-runnerilla sovelluksen kellovahti on aiemmin pysäyttänyt soiton ("Ääni pysähtyi") | Todennäköisesti ympäristö, ei todennettu |

Yhteistä löydöksille A1–A3: 44,1 kHz:n uudelleennäytteistys ja nauhurin kehyshyppy. Raakadata on tiedostossa
[avoin-chromium-jank-sovellusvaihto-ikkuna.json](avoin-chromium-jank-sovellusvaihto-ikkuna.json), ja analyysi
tallentaa jatkossa jokaisen hylätyn ikkunan. Renderöidyn äänen vaatimusta ei heikennetty.

**Ehdotus:** oma rajattu selvitys. Nauhuri merkitsee hypyn ylittävän ikkunan todentamattomaksi, ja samaa tilannetta
verrataan toisella, nauhurista riippumattomalla kaappauksella. Näin A2 ja A3 voidaan luokitella.

## 10. Arviot

| Kohde | Arvio | Perustelu ja ehdot |
| --- | --- | --- |
| **R1-A** (soitin) | **GO KORJAUKSIN** | Firefoxin hiljaiset virheet 24–42/54 → 0 kaikissa ajoissa ja kuormissa. Chromiumin purskeriski poistettu, ja raitakohtainen tarkistus on todennettu renderöidystä äänestä. Ehdot: (1) omistaja hyväksyy Chromiumin ja WebKitin lisäalivuodot ennakolla 5–16 ms ja Firefoxin pidemmän aukon kuormassa; (2) A2/A3 luokitellaan ennen tuotantoa; (3) F5 ja A14–A17 |
| **R1-regressiosuoja** (`song-d2-r1.spec.ts`) | **GO KORJAUKSIN** | Kattaa kaikki tehtävänannon tilanteet. Hylkää alkuperäisen 256 kehyksen rajan Firefoxissa todellisella äänivirheellä ja muut mutantit tarkoitetusta syystä. Muuttamattomat kontrollit puhtaat. Ehto: A1–A3 ratkaistaan ennen kuin testi on pakollinen Chromiumissa ja WebKitissä |
| **Firefox-portti** (R1 mukana) | **GO** | Omistajan ehto täyttyy: Firefox läpäisi lopullisessa matriisissa kaikki työt (työpöytä ja puhelin, normaali ja jank), ja muuttamattomat kontrollit ovat puhtaat. Käyttöönotto integraation jälkeen omistajan aiemman päätöksen mukaisesti |
| **d-testi** (menetelmä D + d2) | **GO** | d ja d2: 120/120 + 120/120 kolmessa selaimessa ja kuormassa lopullisessa matriisissa |
| **Integraatio** | **GO KORJAUKSIN** | #242:n ja #245:n yhdistämispäätökset ensin. Sen jälkeen uusi käännös ja regressio integraatiopuussa sekä A2/A3. **Ei yhdistetä nyt** |
| **Tuotantojulkaisu** | **NO-GO** | Fyysiset kokeet F5 ja A14–A17 sekä avoimet löydökset |
