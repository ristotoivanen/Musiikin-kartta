# #225 / L5.5 – A1/A2: WebKit-renderöintipoikkeaman juurisyyanalyysi

**Tila:** valmis. E1 ja E2 (CI 48000899135) sekä E3 (CI 48005173961) on ajettu. Tulokset, johtopäätökset ja suositus
ovat kohdissa 1–10. Ennakkokirjaukset on säilytetty muuttamattomina: alkuperäinen koeasetelma commitissa `d99e54d2` ja
lisäkoe E3 commitissa `c963ad89`. Ainoa jälkikäteinen merkintä on alla oleva korjaushuomautus yhteen lukuvirheeseen.

**P2-jatko:** WebKit-virheraportin englanninkielinen luonnos ja itsenäinen toistin ovat hakemistossa `webkit-raportti/`.
Raporttia ei ole lähetetty. Toistin validoitiin ennalta kirjatulla rajalla toisella ajolla (CI 48039195109). Ensimmäinen
ajo (CI 48037263382) ei täyttänyt rajaa toistimen virheen vuoksi, ja se on kirjattu samaan tiedostoon.

**Rajaus:** tutkimushaara `qa/225-l55-webkit-a2`. L5:n kehitystyö on jäädytetty. Tuotantokoodia, PR-haaroja, L5:n
lopullista ehdokasta, tallennuseheyttä, julkaisuporttia, mainia, betaa ja Cloudflarea ei muuteta. Mitään ei yhdistetä
eikä julkaista. Tämä ei ole ääniarkkitehtuurin kehityskierros.

**Lähtötila:** L5:n lopullinen ehdokas `042f78f529ec8a850796997f2b95ea9298c647ed`, Git-puu
`1c3a6acb2962cf715d046b1d247a3eb70a1bfe52` (sama kuin ehdokkaan). Tämä haara lisää vain tämän hakemiston ja
työnkulut `.github/workflows/qa-225-l55-webkit-a2.yml` ja `.github/workflows/qa-225-l55-toistin.yml`.

## Tiivistelmä

- **Ilmiö (todennettu).** A1/A2 on WebKit 26.0:n renderöintivirhe. Se toistuu sovelluksesta riippumattomalla
  koesivulla ilman AudioWorkletia ja ScriptProcessoria: E1:ssä 16, E2:ssa 5 ja E3a:ssa 58 tapahtumaa. Chromium 141:ssä
  ja Firefox 142:ssa tapahtumia ei ollut.
- **Mekanismi (H-GC todennettu ennalta kirjatulla päätössäännöllä).** Roskienkeruun merkitsijä
  (`JSAudioBufferSourceNode::visitAdditionalChildren`) ottaa soivan lähteen prosessilukon. Jos äänisäie renderöi lähdettä
  samaan aikaan, sen `tryLock()` epäonnistuu, ja lähde antaa jakson nollaa etenemättä.
  - E3a: 43 tapahtumaa, kun lähteen kääre on elossa, ja 0, kun se ei ole (p = 1,1·10⁻¹³).
  - Lukon kilpailua ei havaittu suoraan.
  - Reaaliaikainen E3b jäi epäselväksi liian pienen tapahtumamäärän vuoksi.
  - Kuuntelija-haaran tapahtumamäärä jäi ennustetta pienemmäksi (kohta 6.1).
- **Sovelluksen viisi tapausta.** Allekirjoitus on sama, mutta syy on päätelty eikä havaittu suoraan sovelluksessa
  (kohdat 2 ja 6.1).
- **g8.** Soiton käynnistymisen esiehto epäonnistui. Juurisyy on avoin, eikä yhteyttä A1/A2:een ole (kohta 1).
- **Tuotantoriski.**
  - Tuotannon kappalesoitin (`HTMLAudioElement`) ei altistu.
  - Beta ja L5-ehdokas altistuvat WebKitissä.
  - Vaikutus: 2,7 ms hiljaisuutta ja 2,7 ms:n jättämä yhdessä raidassa palan loppuun asti.
  - Esiintyvyys tavallisessa käytössä ja laitteilla on tuntematon (kohdat 7 ja 8).
- **Suositus L5-integraatiolle: GO KORJAUKSIN.** Korjaukset koskevat dokumentaatiota ja menettelyä, eivät koodia
  (kohta 9). Korjausehdotus ja vaikutusarvio ovat tiedostossa `korjausehdotus.md`.

## Koeasetelma ja ennusteet (kirjattu ennen ajoa)

### Testattava hypoteesi H-GC

WebKitin lähdekoodissa (tagit WebKit-7623.1.5 ja 7624.1.3, jotka ympäröivät CI:n WebKit 26.0:aa, sekä main 2026-12):

- `AudioBufferSourceNode::process()` ottaa prosessilukon `tryLock()`-kutsulla. Jos se epäonnistuu, lähtö nollataan ja
  funktio palaa ennen `updateSchedulingInfo()`- ja `renderFromBuffer()`-kutsuja. Lukukohta ei etene.
- Lukkoa pitävät JS-asettimet `buffer`, `loop`, `loopStart` ja `loopEnd` sekä `start()` ajastamattomalle solmulle.
  Soitin ja D2-valjas eivät kutsu niitä soivalle lähteelle.
- **Lisäksi lukkoa pitää roskienkeruun merkintä:** `JSAudioBufferSourceNode::visitAdditionalChildren`
  (`Source/WebCore/bindings/js/JSAudioBufferSourceNodeCustom.cpp`, IDL-määre `JSCustomMarkFunction`) ottaa
  `wrapped().processLock()`-lukon estävällä `Locker`-oliolla. Mainissa funktion nimi on
  `visitAdditionalChildrenInGCThread`.

H-GC: kun JSC:n roskienkeruu käy soivan lähteen JS-kääreen läpi täsmälleen sillä hetkellä, kun äänisäie kutsuu sen
`process()`-funktiota, lähde antaa yhden jakson tarkkaa hiljaisuutta etenemättä. Tämä vastaa A1/A2-allekirjoitusta:
jaksorajalta alkava 128 kehyksen nolla, sen jälkeen +128 kehyksen jättämä ja absoluuttisen `stop(E)`-kohdan leikkaus.

### Sarjat

Koesivu `koe/index.html` ei käytä sovelluskoodia, AudioWorkletia eikä ScriptProcessoria. Kuljetin on `koe/koe.mjs`
ja sarjat `koe/sarjat-*.json`.

| Sarja | Mitä tehdään | Mitä testataan | Ennuste, jos H-GC pitää | Ennuste, jos H-GC ei pidä |
| --- | --- | --- | --- | --- |
| Analyysitesti | Synteettiset kanavat: ehjä, yksi pudotus, kaksi pudotusta, ohitettu ensimmäinen jakso | Analyysin herkkyys (positiivinen kontrolli) | 3 tapahtumaa ja 1 alkuviive kaikissa selaimissa | sama |
| E1 `ei` | OfflineAudioContext, 24 lähdettä × 10 s, pääsäie joutilaana | Perustaso | 0 tai hyvin harvoin | 0 |
| E1 `cpu` | Sama, pääsäie laskee ilman allokointia | Kuormitus ilman roskienkeruuta | ≈ `ei` | ≈ `ei` |
| E1 `alloc` | Sama, lyhytikäisiä olioita | Roskienkeruu ilman lähdekääreiden uudelleenkäyntiä | vähän (vain täydet keruut käyvät kääreet) | 0 |
| E1 `alloc-kosketus-gain` | `alloc` + kirjoitus GainNode-kääreisiin | Kääreiden uudelleenkäynti ilman prosessilukkoa | ≈ `alloc` | 0 |
| E1 `alloc-kosketus` | `alloc` + kirjoitus AudioBufferSourceNode-kääreisiin | Lähdekääreiden toistuva merkintä | selvästi enemmän kuin `alloc` ja `alloc-kosketus-gain`; kaikilla tapahtumilla A-allekirjoitus | 0 |
| E2 K | Reaaliaika 48 kHz, nollaparit, joka 4. pala backingin vastaluku +128 | Havainnon herkkyys (positiivinen kontrolli) | kaikki kontrollipalat havaitaan, arvo +128 | sama |
| E2 R-a | 48 kHz, ennakko 1 s, ei lisäkuormaa | Tuotantoa vastaava perustaso | harvinainen (mahdollisesti 0 tämän pituisessa ajossa) | 0 |
| E2 R-b | 48 kHz, ennakko 20 ms, `decodeAudioData` jokaisen palan jälkeen | R1-tyyppinen sauma: kääre luodaan juuri ennen soittoa ja purku allokoi | ≥ R-a | 0 |
| E2 R-c | 48 kHz, ennakko 20 ms, jatkuva kuorma ja lähdekääreiden kosketus | Vahvistettu altistus | selvästi > R-a | 0 |
| E2 R-d | 48 kHz, ennakko 1 s, jatkuva kuorma ja kosketus | Kääreen iän vaikutus | > R-a | 0 |
| E2 R-e | 44,1 kHz:n konteksti, 48 kHz:n puskurit (A2-u3:n taajuuspari), ennakko 20 ms, purku | Taajuusriippumattomuus | kuten R-b | 0 |
| Vertailu | Samat sarjat Chromium 141:ssä ja Firefoxissa (Linux) | Onko ilmiö WebKit-kohtainen | 0 (eri toteutus, GC ei lukitse lähdettä) | 0 |

**Erottelu:**

- **Todellinen WebKitin renderöintivirhe** näkyy, jos A-allekirjoitus syntyy E1:ssä tai E2:ssa. Molemmat ovat ilman
  soitinta ja ilman AudioWorklet- tai ScriptProcessor-nauhuria.
- **Soittimen oma toiminta** on poissa kaikista sarjoista. E2 jäljittelee vain soittimen saumarakennetta: allaspaikka,
  `copyToChannel`, `createBufferSource`, `buffer`, `connect`, `start`, `stop` ja `disconnect` onendedissä.
- **Mittausvaljaan vaikutus:** D2-valjaan AudioWorklet puuttuu. Sen allokointikuormaa vastaa vain sarjojen oma kuorma,
  jonka määrä tunnetaan.

**Ei sokeita toistoja:** WebKit-ajo on yksi CI-työ, jossa on noin 13 min reaaliaikaista ja noin 1 min offline-kokeita.
Uusinta tehdään vain, jos tulos jättää ennalta nimetyn kysymyksen auki, ja silloin kysymys kirjataan ennen uusintaa.

### Lisäkoe E3 (kirjattu E1/E2:n jälkeen, ennen E3:n ajoa)

**Avoin kysymys.** E1/E2 (CI 48000899135) tuotti A-allekirjoituksen WebKit 26.0:ssa ilman sovellusta. Chromium 141:ssä
ja Firefox 142:ssa tapahtumia ei ollut.

| Koe | WebKit-tapahtumat | Allokoivilla kuormilla | Altistusosuus |
| --- | --- | --- | --- |
| E1 | 16 | 15 | 60 % lähdesekunneista |
| E2 | 5 | 5 (jatkuva kuorma) | 42 % raitapaloista |

H-GC:n erityisennuste ei kuitenkaan toteutunut: `alloc-kosketus` (3 tapahtumaa) ei ylittänyt `alloc`-tilaa (8) eikä
`alloc-kosketus-gain`-tilaa (4). Siksi kysymys siitä, onko mekanismi roskienkeruun merkinnän pitämä prosessilukko,
jäi auki.

**Jälkikäteinen lähdehavainto (ei vielä testattu).** WebKitin sidosgeneraattori (`CodeGeneratorJS.pm`,
`JSCustomMarkFunction`-haara) ja `DOMGCOutputConstraint.cpp` ajavat `visitAdditionalChildren`-funktion uudelleen
kaikille merkityille AudioBufferSourceNode-kääreille:

- vähintään kerran jokaisessa eden-keruussa;
- jokaisen samanaikaisen keruun mutaattorijakson jälkeen;
- rinnakkain ja samanaikaisesti mutaattorin kanssa (`ConstraintConcurrency::Concurrent`,
  `ConstraintParallelism::Parallel`).

Kääreen kosketus ei siksi lisää läpikäyntejä, mikä selittäisi kosketusennusteen epäonnistumisen. Selitys on
jälkikäteinen, joten se testataan uudella ennusteella.

**Ennuste.** Kun lähteen kääre ei ole JS:stä saavutettavissa (ei viitettä eikä `ended`-kuuntelijaa), roskienkeruu ei
merkitse sitä eikä aja sen `visitAdditionalChildren`-funktiota, joten prosessilukkoa ei oteta.

- Jos H-GC pitää, tapahtumia ei synny, vaikka lähde soi ja roskienkeruuta on yhtä paljon.
- Jos tapahtumat johtuvat jostain muusta roskienkeruun sivuvaikutuksesta (esimerkiksi säikeiden kilpailusta),
  viitteettömillä lähteillä tapahtumia on yhtä paljon.

| Sarja | Haara | Mitä tehdään | Ennuste, jos H-GC pitää | Ennuste, jos H-GC ei pidä |
| --- | --- | --- | --- | --- |
| E3a | `kaikki` | OfflineAudioContext 48 kHz, 24 lähdettä × 10 s, kuorma `alloc`. Lähteet taulukossa kuten E1:ssä. 40 sarjaa × 9 renderöintiä, haarat vuorotellen ja alkuhaara kiertäen, 120 renderöintiä haaraa kohti. | ≥ 10 tapahtumaa (E1 `alloc`: 8 / 24 renderöintiä) | sama kuin muissa haaroissa |
| E3a | `ei` | Sama, mutta lähteisiin ei jää JS-viitettä eikä kuuntelijaa (luonti omassa funktiossaan). | ≤ kaikki / 10. Mahdolliset jäännöstapahtumat renderöinnin alussa, koska käynnissä oleva samanaikainen keruu voi pitää juuri luodut kääreet merkittyinä yhden kierroksen ajan. | ≈ kaikki |
| E3a | `kuuntelija` | Ei viitettä, mutta `onended`-kuuntelija pitää kääreen elossa soiton ajan (`virtualHasPendingActivity`). | ≈ kaikki | ≈ kaikki |
| E3b | viitteet | Reaaliaika 48 kHz, ennakko 20 ms, jatkuva allokointi ilman kosketusta (`jatkuva-alloc`), kontrollipalat. Kolme 150 s:n lohkoa. | ≥ 4 A-perhettä (E2 R-c: 3 / 150 s) | ≈ ei viitteitä |
| E3b | ei viitteitä | Sama, mutta lähteisiin ei jää viitettä eikä kuuntelijaa ajastuksen jälkeen. Kolme 150 s:n lohkoa. Lohkojärjestys koko sarjassa: viitteet, ei, ei, viitteet, viitteet, ei. | 0 | ≈ viitteet |

**Päätössäännöt (kirjattu ennen ajoa):**

- **E3a.**
  - H-GC:n kääreehto todennetaan, jos kaikki kolme ehtoa täyttyvät:
    - `kaikki` ≥ 10;
    - `ei` ≤ `kaikki` / 10;
    - yksisuuntainen ehdollinen binomitesti (`ei` vastaan `kaikki`, altistuksena lähdesekunnit) antaa p < 0,001.
  - H-GC hylätään, jos `ei` ≥ `kaikki` / 2.
  - Muuten tulos on epäselvä.
- **E3b.**
  - Tukee, jos kaikki kolme ehtoa täyttyvät:
    - viitteet ≥ 4;
    - ei viitteitä ≤ viitteet / 8;
    - p < 0,05.
  - On ristiriidassa, jos ei viitteitä ≥ viitteet / 2.
  - Muuten tulos on epäselvä.
- **Kelpoisuus:**
  - Analyysitesti antaa oikean tuloksen.
  - E3a:n `ei`- ja `kuuntelija`-haarojen kanavat soivat: ei "ei ääntä"- tai muita poikkeamia.
  - E3b:n kontrollipalat havaitaan molemmissa haaroissa (≥ 90 %).
  - Kääreiden keräytyminen kirjataan WeakRefillä haaran toteutumisen tarkistukseksi. Odotus WebKitissä: `ei`-haarassa
    kääreitä kerätään, `kaikki`-haarassa ei.
- **Luokittelu:** E3b:n havaintojen jälkiluokitus (`classify` tiedostossa `skriptit/yhteenveto.py`) on commitoitu ennen
  ajoa. Kontrollipalan alkureuna on luokitteluartefakti. Yhden jakson pudotus näkyy ikkunan viimeisenä jaksona, ja
  sitä seuraava jättämä on A-perhettä.
- **Toissijainen havainto, ei päätösperuste:** E1:ssä viimeisenä luotu lähde (k = 23) oli yliedustettu (8 / 16).
  Kirjataan, toistuuko se `kaikki`-haarassa.
- **Vertailuselaimet:** Chromiumissa ja Firefoxissa ajetaan E3a (54 renderöintiä) ja lyhyt E3b (2 × 60 s)
  koodipolkujen tarkistukseksi. Odotus on 0 kaikissa haaroissa.
- **Ei uusinta:** E3 ei ole E1/E2:n uusinta vaan uusi koe uudella ennusteella. Se ajetaan kerran. Työnkulun
  `SARJAT_ETULIITE: 'e3-'` valitsee sarjat `koe/sarjat-e3-*.json`.

**Korjaus ennakkokirjaukseen (lisätty E3:n ajon jälkeen):** Toissijaisen havainnon lukema "8 / 16" on virhe.
Oikea lukema on 7/16: k = 23 sai seitsemän E1:n 16 WebKit-tapahtumasta (`tulokset/ci-48000899135/webkit/tulos.jsonl`).
Virhe ei vaikuta päätössääntöihin, eikä ennakkokirjauksen tekstiä ole muutettu.

## 1. g8:n luokittelun täydennys

Pääkeskustelu latasi alkuperäisen artefaktin 16137065272 ja luki `kontrolli-desktop.json`-raportin. Tämä kohta
kirjaa luokituksen. g8-testiä ei uusittu, koska toimeksianto kieltää uusinnan pelkän virhetekstin saamiseksi.

| Kohta | Arvo |
| --- | --- |
| Odotettu | `/Tauko/` |
| Saatu | `"▶ Soita kappale"` |
| Aikakatkaisu | 20000 ms |
| Virheen kohta | `tests/e2e/fixtures/d2-saumat-sivu.ts:82`, funktio `warmUp()` |
| Kutsuja | `tests/e2e/song-d2-saumakorjaus.spec.ts:212`, testi g8 |

Tarkistin rivit L5-ehdokkaasta `042f78f5`:

- Rivi 82 on `await expect(playButton(page)).toHaveText(/Tauko/, { timeout: 20000 });`. Se tulee lämmittelyn
  ensimmäisen Soita-painalluksen jälkeen.
- Rivi 212 on g8:n `await warmUp(page, rate);`.
- Kelaus (`seek(9.95)`, r. 219) ja verkkovirhe (`gate.fail()`, r. 221) tulevat vasta lämmittelyn jälkeen.

**Luokitus:**

- Soiton käynnistymisen esiehto epäonnistui: lämmittelyn ensimmäinen soitto ei siirtynyt Tauko-tilaan 20 sekunnissa.
- Varsinaista palautumistoimintoa (verkkovirhe kelauksen odotuksessa) ei testattu.
- Juurisyytä ei ole osoitettu. Kellovahdin osuutta ei voi päätellä pelkästä virhetekstistä.
- Yhteyttä A1/A2-ilmiöperheeseen ei ole osoitettavissa. A-allekirjoitus syntyy soivan lähteen renderöinnissä. g8
  pysähtyi ennen kuin soitto alkoi.

## 2. Viiden tapauksen vertailu

Lähteet: raakaikkunat ja niiden analyysit QA-haarassa `qa/225-l54-final` (`f9957625`). Tapaukset A1, A2 ja A2-u1 ovat tiedostoissa `docs/qa/225-l54-final/tulokset/ci/a2/a2-ikkunat.json` ja `a2-analyysi.json`. A2-u2 ja A2-u3 ovat tiedostoissa `docs/qa/225-l5-viimeistely/tulokset/ci/a2/a2-u2-r1-purku-*.json` ja `a2-u3-g4-*.json`. Analyysiskripti on `docs/qa/225-l54-final/skriptit/a2-analyysi.py`. Kehykset ovat nauhurin kontekstikehyksiä. F on palan aloitus ja E sen absoluuttinen pysäytys (soittimen `start`- ja `stop`-kutsut). o on offset ja L palan pituus puskurikehyksinä (48 kHz).

| | A1 | A2 | A2-u1 | A2-u2 | A2-u3 |
| --- | --- | --- | --- | --- | --- |
| CI-ajo, projekti | 47728984553, desktop | 47728984553, phone | 47926794709, phone | 47987931527, phone (matriisi) | 47987931527, desktop (kontrolli) |
| Testi | r1-loppu, purku 40 ms ennen saumaa | r1-verkko, purku 12 ms ennen saumaa | r1-loppu, purku 4 ms ennen saumaa | r1-purku, purku 4 ms ennen saumaa | g4, kelaus loopin rajalle, hidas purku |
| Konteksti / puskuri | 44,1 / 48 kHz | 44,1 / 48 kHz | 44,1 / 48 kHz | **48 / 48 kHz** | 44,1 / 48 kHz |
| Raita | laulu | kitara | backing | kitara | laulu |
| Pala (F → E; o, L) | 176264 → 228008; 0, 56320 (loopin alku) | 56614 → 144814; 384000, 96000 | 181161 → 232905; 0, 56320 (loopin alku) | 36832 → 108832; 408000, 72000 | 181022 → 183227; 0, 2400 (loopin alku) |
| Pudotuskohta | ikkunan 226984 edellä (ei tallessa) | ikkunan 143790 edellä (ei tallessa) | **182016 = F + 855** | ikkunan 107808 edellä (ei tallessa) | **181120 = F + 98** (lähteen 2. jakso) |
| Jaksoraja | – | – | 182016 mod 128 = 0 | – | 181120 mod 128 = 0 |
| Hiljaisuus | – | – | 128 tarkkaa nollaa | – | 128 tarkkaa nollaa |
| Jättämä pysäytykseen asti | +128 | +128 | +128 | +128 | +128 |
| Leikkaus kohdassa E (E mod 128) | 228008 (40) | 144814 (46) | 232905 (73) | 108832 (32) | 183227 (59) |
| Mallin jäännös | leikkaus 2,1·10⁻⁹ | leikkaus 2,7·10⁻⁸ | pudotus 5,0·10⁻¹⁰, leikkaus 4,2·10⁻⁹ | leikkaus 0,0 | pudotus 2,4·10⁻¹⁰, leikkaus 2,1·10⁻⁹ |
| Puhdas siirros (hylätty malli) | 5,2·10⁻⁴ | 0,097 | 5,3·10⁻³ | 0,29 | 3,5·10⁻³ |
| Muut raidat | päätelty tarkoiksi | ei tallessa | tarkat (jäännös ~2·10⁻⁹) | ei tallessa | ei tallessa |
| Seuraava pala | – | alkoi 147869 (aukon jälkeen) | – | alkoi tarkasti E:ssä | alkoi tarkasti E:ssä |
| Valjas | vanha (pahin raita) | vanha (pahin raita) | B1 + B2 + D2 | korjattu D2 | korjattu D2 |

**Yhteistä kaikille viidelle:**

- Yksi lähde, ei kaikki raidat.
- Jättämä on tasan 128 kehystä ja kestää palan absoluuttiseen pysäytykseen asti, jossa lähteen viimeiset 128 kehystä leikkautuvat.
- E mod 128 vaihtelee (32–73), joten leikkaus ei osu jaksorajalle. Tämä on lähteen oman lukukohdan viive, ei ulostulon siirros.
- 44,1 kHz:n kontekstissa 48 kHz:n puskurilla sisällön lisäys olisi noin 117,6 kehystä (128 / 1,088). Havaittu 128 on renderöintitason tapahtuma (yksi kokonainen renderöintijakso), ei sisältötason.
- Kahdessa tapauksessa (A2-u1 ja A2-u3) itse pudotus on tallessa: tasan 128 nollaa jaksorajalta kesken soiton. A2-u3:ssa se on lähteen toinen jakso, A2-u1:ssä noin 73 ms `start()`-kutsun jälkeen.
- Kaikki ovat WebKit 26.0:ssa (Playwright 1.56.1) macOS-15-intel-runnerilla, kaikki palan purun ollessa myöhässä tai lähellä saumaa (R1 tai hidas purku). A2-u1 tuli kohdennetusta R1-uusinnasta, joten R1-painotus johtuu osin testivalinnasta.
- Kolme viidestä on loopin alkupaloja (o = 0), jotka ajastettiin myöhään (A1, A2-u1, A2-u3). Kaksi (A2, A2-u2) on soivia paloja, joiden aikana seuraavan palan myöhäinen purku valmistui.

**Erot:** taajuus (A2-u2 48 kHz), raita (kaikki kolme raitatyyppiä esiintyvät), projekti (phone ja desktop) ja valjasversio (vanha ja korjattu). Ilmiö ei siis ole sidottu taajuuteen, raitaan, projektiin eikä valjasversioon.

## 3. WebKitin lähdekoodi

**Lukeminen onnistui.** WebKit-lähde haettiin osittaisena kloonina (`WebKit/WebKit`, vain luku). Tarkastellut versiot:

| Versio | Päiväys | Rooli |
| --- | --- | --- |
| tagi `WebKit-7623.1.5` | 2025-08-23 | ennen CI:n WebKit 26.0:aa |
| tagi `WebKit-7624.1.3` | 2025-11-09 | CI:n WebKit 26.0:n jälkeen |
| `main` `68ac3970` | 2026-12 | nykyinen kehityshaara |

CI:n WebKit 26.0 on Playwright 1.56.1:n revisio 2215. Sen tarkkaa lähdetilaa ei ole tagattu, mutta kaksi tagia
ympäröivät sen. Tagien välillä tiedostot `AudioBufferSourceNode.cpp`, `AudioScheduledSourceNode.cpp` ja
`JSAudioBufferSourceNodeCustom.cpp` ovat tavulleen samat. `AudioBufferSourceNode.h` eroaa vain tyyppipiirremakrolla,
joka ei vaikuta toimintaan. Rivinumerot alla viittaavat tagiin 7624.1.3.

### 3.1 Polut, joissa lähde ei etene

`AudioBufferSourceNode::process()` (`Source/WebCore/Modules/webaudio/AudioBufferSourceNode.cpp`, r. 100–150)
palaa nollatulla lähdöllä ennen `updateSchedulingInfo()`-kutsua (r. 133) neljässä tapauksessa. Lukukohta
`m_virtualReadIndex` etenee vain `renderFromBuffer()`-kutsussa (r. 144), joten näissä tapauksissa lähde ei etene.

| Rivi | Ehto | Voiko tapahtua kesken soiton? |
| --- | --- | --- |
| 104 | `!isInitialized()` | Ei: solmu alustetaan luonnissa. |
| 110 | `!m_processLock.tryLock()` ("Too bad - tryLock() failed") | **Kyllä**, jos toinen säie pitää lukkoa juuri silloin. |
| 117 | `!m_buffer` | Ei: puskuri asetetaan ennen `start()`-kutsua, eikä sitä vaihdeta. |
| 125 | kanavamäärä ≠ puskurin kanavamäärä | Vain puskurin asetuksen jälkeen. Soittimessa asetus tapahtuu ennen `connect()`- ja `start()`-kutsuja. |

Jos jokin näistä osuu soiton aikana yhteen jaksoon, tulos on täsmälleen A1/A2-allekirjoitus:

- jaksorajalta alkava 128 kehyksen hiljaisuus;
- sen jälkeen +128 kehyksen jättämä, koska lukukohta ei edennyt;
- leikkaus absoluuttisessa `stop(E)`-kohdassa, koska pysäytysaika on kontekstiajassa.

Jos sama osuu lähteen ensimmäiseen jaksoon, `updateSchedulingInfo()` käynnistää lähteen seuraavan jakson alusta. Tulos
on silloin aloitusviive 128 − (F mod 128), ei 128.

### 3.2 Prosessilukon pitäjät

| Pitäjä | Rivi | Säie | Koskeeko soivaa lähdettä soittimessa tai valjaassa? |
| --- | --- | --- | --- |
| `setBufferForBindings` (`buffer`-asetin) | 447 | pää | Ei: asetetaan kerran ennen `start()`-kutsua. Lukko otetaan ennen `m_wasBufferSet`-tarkistusta, joten virheellinenkin toinen asetus lukitsisi. |
| `setLoop`, `setLoopStart`, `setLoopEnd` | 497, 504, 511 | pää | Ei: soitin ei käytä lähteen loop-ominaisuutta. |
| `startPlaying` (`start()`) | 535 | pää | Ei: lukitsee vain ajastamattoman solmun (tarkistus r. 520 ennen lukkoa). |
| `propagatesSilence` | 618 | ääni | Ei: `tryLock`. Epäonnistuessa palauttaa `false`, jolloin `process()` kutsutaan normaalisti. |
| `noiseInjectionMultiplier` | 628 | ääni | Ei: kutsutaan vain `OfflineAudioContext.cpp`:stä (r. 106). |
| **`JSAudioBufferSourceNode::visitAdditionalChildren`** | `bindings/js/JSAudioBufferSourceNodeCustom.cpp` r. 38–45 | **roskienkeruun merkitsijä** | **Kyllä, JS-kutsuista riippumatta**, aina kun roskienkeruu käy lähteen JS-kääreen. |

Merkintäfunktio (IDL-määre `JSCustomMarkFunction` tiedostossa `AudioBufferSourceNode.idl`):

```cpp
template<typename Visitor>
void JSAudioBufferSourceNode::visitAdditionalChildren(Visitor& visitor)
{
    Locker locker { wrapped().processLock() };
    // ... buffer's wrapper stays alive as long as the buffer is used by the AudioBufferSourceNode.
    addWebCoreOpaqueRoot(visitor, wrapped().buffer());
}
```

- Lukko otetaan estävällä `Locker`-oliolla. Äänisäie käyttää `tryLock()`-kutsua, eli äänisäie häviää, jos
  merkitsijä pitää lukkoa juuri sen `process()`-kutsun hetkellä.
- Mainissa funktion nimi on `visitAdditionalChildrenInGCThread`. Lukko on sama, ja kommentti "Cannot ref on the GC
  thread" osoittaa, että funktio ajetaan roskienkeruun omassa säikeessä.
- Getterit (`buffer`, `loop`) ja `stop()` eivät lukitse.
- JS-kääre pysyy elossa, jos JS viittaa siihen. Lisäksi `AudioScheduledSourceNode::virtualHasPendingActivity()`
  (`AudioScheduledSourceNode.cpp` r. 184–187) pitää kääreen elossa soiton ajan, jos lähteellä on `ended`-kuuntelija.
  Soitin pitää kaikki palan lähteet taulukossa ja asettaa `onended`-kuuntelijan palan ensimmäiselle lähteelle.

### 3.3 Graafitaso

- Versioissa 7622–7624 `sourceNodeWillBeginPlayback` ei lisää ajastettua lähdettä automaattisesti vedettäviin
  solmuihin. Main lisää ("Scheduled source nodes must be processed on every render quantum even when they are not
  connected"). WebKit 26.0:ssa graafista hetkeksi irronnut lähde ei siis etene, mikä tuottaisi saman allekirjoituksen.
- Soittimen graafista ei löytynyt tällaista hetkeä:
  - `AudioSummingJunction` pitää odottavan listan `m_outputs`-joukon peilinä.
  - `disableOutputsIfNecessary` edellyttää, ettei soiva lähde ole kytkettynä. Kytkentä pitää yhteysviitettä.
  - Raidan tulo `inputs[T]` on kahden kuluttajan takana (taso ja valjaan nauhuri).
  - `GainNode::checkNumberOfChannelsForInput` alustaa solmun uudelleen välittömästi.
- `AudioBuffer::m_channelsLock` on vain irrotusmerkinnässä, muistin vapautuksessa, kääreen läpikäynnissä ja
  `memoryCost`issa. `renderFromBuffer()` ei ota sitä, joten puskurin kopiointi ei voi pysäyttää lähdettä.
- `OfflineAudioDestinationNode` renderöi omassa säikeessään. Pääsäikeen JS ja roskienkeruu jatkuvat
  OfflineAudioContextin renderöinnin aikana. Tähän koe E1 perustuu.

## 4. Tulokset E1 ja E2 (CI 48000899135)

**Ajo:** [48000899135](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48000899135), commit `d99e54d2`.

| Selain | Versio | Runner |
| --- | --- | --- |
| WebKit | 26.0 (Playwright 1.56.1, revisio 2215) | macOS 15, Intel x86_64 |
| Chromium | 141.0.7390.37 | Ubuntu 24.04 |
| Firefox | 142.0.1 | Ubuntu 24.04 |

Raakatulokset ovat hakemistossa `tulokset/ci-48000899135/`. Yhteenvedon saa komennolla
`python3 -I skriptit/yhteenveto.py tulokset/ci-48000899135/*/tulos.jsonl`.

Kaikki tämän kohdan tulokset ovat CI-ajoja Playwrightin ohjaamissa selaimissa. Paikallisia ajoja ei ole esitetty
CI-tuloksina. Oikeilla laitteilla ei ole ajettu mitään.

### 4.1 Kontrollit

- **Analyysitesti:** kaikissa kolmessa selaimessa 3 tapahtumaa (k1 @ 4096, k2 @ 4096, k2 @ 8192) ja aloitusviive
  91 (k3), ei muita poikkeamia. Tulos vastaa odotusta.
- **E2 K (positiivinen kontrolli):** kaikki kontrollipalat havaittiin.

  | Selain | Havaitut kontrollipalat |
  | --- | --- |
  | WebKit | 10/10 |
  | Chromium | 5/5 |
  | Firefox | 5/5 |

- **Kontrollipalan alkureuna.** Jokaisessa selaimessa näkyi 1–2 havaintoa, jotka ovat seuraavan kontrollipalan
  alkureuna: nouseva ramppi 1…128 ennen myöhästettyä vastalukua.
  - Sivu kohdisti ne palojen rajalla edelliseen palaan (`lastFrame < E + 2·128`).
  - WebKitissä toinen niistä luokittui sivulla "A-perheeksi", koska ikkunassa näkyi jo vakio 128.
  - Jälkiluokitus (`classify`) tunnistaa nämä artefakteiksi. Ne eivät ole poikkeamia.
  - **Tämä sääntö kirjattiin E2:n tulosten jälkeen.**

### 4.2 E1 (OfflineAudioContext)

| Selain | Lähdesekunteja | A-tapahtumia | Aloitusviiveitä | Muita poikkeamia |
| --- | --- | --- | --- | --- |
| WebKit 26.0 | 28 740 | **16** (14 × 128 ja 2 × 256 kehystä) | 0 | 0 |
| Chromium 141 | 14 370 | 0 | 0 | 0 |
| Firefox 142 | 14 370 | 0 | 0 | 0 |

WebKitin A-tapahtumat kuormittain:

| Kuorma | 48 kHz | 44,1 kHz | Yhteensä |
| --- | --- | --- | --- |
| `ei` | 1 | 0 | 1 |
| `cpu` | 0 | 0 | 0 |
| `alloc` | 3 | 5 | 8 |
| `alloc-kosketus-gain` | 2 | 2 | 4 |
| `alloc-kosketus` | 2 | 1 | 3 |

Kullakin kuormalla on 5 748 lähdesekuntia (24 renderöintiä).

**Tapahtumien ominaisuudet:**

- Jokainen tapahtuma on A-allekirjoitus: tarkkoja nollia jaksorajalta, pituus 128 · m, ja sen jälkeen jättämä on
  kasvanut tasan saman verran. Lähde jatkoi muuten virheettä.
- Tapahtumat ovat eri kohdissa renderöintiä, 16 230–349 218 kehystä lähteen alusta (mediaani 177 246). Ne eivät siis
  liity aloitukseen eikä loppuun.
- **Samanaikaiset tapahtumat eri lähteissä:**
  - Sarjan 13 renderöinnissä 2 lähde k = 23 pudotti jakson 114 688–114 815, ja lähde k = 16 heti perään kaksi jaksoa
    114 816–115 071.
  - Sarjan 27 renderöinnissä 0 lähde k = 2 pudotti kaksi jaksoa 279 040–279 295, ja lähde k = 5 heti perään jakson
    279 296–279 423.
  - Molemmat 256 kehyksen tapahtumat kuuluvat näihin pareihin. Toisistaan riippumattomina tällainen osuminen olisi
    hyvin epätodennäköistä. Havainto sopii yhteen yhteiseen hetkeen, jolloin useamman lähteen lukko oli varattuna.
- **Viimeisenä luotu lähde k = 23 oli yliedustettu: 7 / 16** (tasajakaumalla odotus 0,7). Syytä ei tunneta. Havainto
  on jälkikäteinen. E3:n esirekisteröinnissä luku oli virheellisesti 8 / 16. Se korjataan tässä, eikä korjaus vaikuta
  mihinkään päätössääntöön.

### 4.3 E2 (reaaliaika, 48 kHz ellei toisin mainita)

| Sarja | Ennakko | Kuorma | Raitapaloja | A-perhe (jälkiluokitus) |
| --- | --- | --- | --- | --- |
| R-a | 1 s | ei | 306 | 0 |
| R-b | 20 ms | purku | 303 | 0 |
| R-c | 20 ms | jatkuva (alloc + kosketus) | 306 | **3** |
| R-d | 1 s | jatkuva | 312 | **2** |
| R-e (44,1 / 48 kHz) | 20 ms | purku | 246 | 0 |

Chromium ja Firefox ajoivat sarjat R-b, R-c ja R-e: 0 A-perhettä.

WebKitin viisi tapahtumaa. Jokaisessa yksi lähde vaikeni yhden jakson (128 kehystä, jaksorajalla), jolloin vain sen
parin toinen lähde soi. Sen jälkeen jäännös pysyi vakiona ∓128 palan loppuun asti.

| Sarja | Raita, pala | Vaiennut lähde | Kohta palassa |
| --- | --- | --- | --- |
| R-c | laulu, 20 | + | 0,375 s |
| R-c | backing, 16 | vastaluku | 1,378 s |
| R-c | backing, 42 | + | 0,122 s |
| R-d | backing, 44 | + | 1,423 s |
| R-d | backing, 45 | + | 1,379 s |

Sivun oma luokitus merkitsi kolme näistä "muuksi", koska ensimmäinen havaittu ikkuna päättyi juuri pudotusjaksoon.
Jälkiluokitus tunnistaa ne A-perheeksi kahdella perusteella:

- ikkunan viimeinen jakso on yksin soivan lähteen ramppi;
- jäännös näkyi 19–45 kyselyssä, kun yksi jakso näkyy enintään noin 17 kyselyssä. Jättämä siis jatkui.

**Tämä sääntö kirjattiin E2:n tulosten jälkeen**, ja se commitoitiin ennen E3:a.

### 4.4 Ennusteiden arviointi (ennusteet kirjattu commitissa `d99e54d2` ennen ajoa)

| Sarja | Ennuste, H-GC | Ennuste, ei H-GC | Tulos (WebKit) | Arvio |
| --- | --- | --- | --- | --- |
| Analyysitesti | 3 tapahtumaa + 1 viive | sama | sama kaikissa selaimissa | kelpaa |
| E1 `ei` | 0 tai hyvin harvoin | 0 | 1 | H-GC:n mukainen |
| E1 `cpu` | ≈ `ei` | ≈ `ei` | 0 | molempien mukainen |
| E1 `alloc` | vähän | 0 | 8 | ei-H-GC-ennuste ei toteutunut. H-GC:n "vähän" ei myöskään toteutunut: oletus, että vain täydet keruut käyvät kääreet, oli väärä (ks. 6.1). |
| E1 `alloc-kosketus-gain` | ≈ `alloc` | 0 | 4 | H-GC:n mukainen, ei-H-GC ei |
| E1 `alloc-kosketus` | selvästi enemmän kuin `alloc` ja `-gain` | 0 | 3 | **ei toteutunut kummallakaan** |
| E2 K | kontrollit havaitaan | sama | 10/10 | kelpaa |
| E2 R-a | harvinainen, ehkä 0 | 0 | 0 | molempien mukainen |
| E2 R-b | ≥ R-a | 0 | 0 | molempien mukainen (triviaali) |
| E2 R-c | selvästi > R-a | 0 | 3 | H-GC:n mukainen, ei-H-GC ei |
| E2 R-d | > R-a | 0 | 2 | H-GC:n mukainen, ei-H-GC ei |
| E2 R-e | kuten R-b | 0 | 0 | molempien mukainen |
| Vertailuselaimet | 0 | 0 | 0 | molempien mukainen |

**Jälkikäteiset ryhmävertailut (ei ennalta kirjattuja testejä):**

| Koe | Allokoivat kuormat | Muut kuormat | Altistusosuus | Yksisuuntainen p |
| --- | --- | --- | --- | --- |
| E1 | 15 tapahtumaa (`alloc`, `alloc-kosketus-gain`, `alloc-kosketus`) | 1 tapahtuma (`ei`, `cpu`) | 60 % | 0,003 |
| E2 | 5 tapahtumaa (jatkuva kuorma) | 0 tapahtumaa | 42 % raitapaloista | 0,013 |

### 4.5 Erottelu (toimeksiannon kohta 3)

| Kysymys | Tila | Peruste |
| --- | --- | --- |
| Todellinen WebKitin renderöintivirhe | **todennettu** | A-allekirjoitus syntyy WebKit 26.0:ssa E1:ssä (OfflineAudioContext, lähteet suoraan ChannelMergeriin) ja E2:ssa (AudioContext, AnalyserNode). Kumpikaan ei käytä sovelluskoodia, AudioWorkletia eikä ScriptProcessoria. Chromiumissa ja Firefoxissa 0. |
| Soittimen oma toiminta | **ei tarvita ilmiöön** | Ilmiö syntyy ilman soitinta. Soittimen rakenne altistaa samalla tavalla kuin mikä tahansa sivu, joka pitää viitteitä soiviin lähteisiin. |
| Mittausvaljaan vaikutus | **ei tarvita ilmiöön**; vahvistus mahdollinen, ei mitattu | Ilmiö syntyy ilman valjasta. Valjaan allokointi lisää roskienkeruuta. Se sopii siihen, että kaikki viisi tapausta osuivat allokointiraskaisiin saumatesteihin, mutta vahvistusta ei mitattu suoraan. |

## 5. Tulokset E3 (CI 48005173961)

**Ajo:**

- Commit `c963ad89`, jossa E3 kirjattiin ennen ajoa. CI-ajo 48005173961 ajettiin 8.12.2026, ja kaikki kolme työtä
  onnistuivat. Sivuvirheitä tai aikakatkaisuja ei ollut.
- WebKit 26.0 (Playwright 1.56.1, rakennelma 2215) macOS 15.7.9:llä (24G830, Intel Core i7-8700B).
- Chromium 141.0.7390.37 ja Firefox 142.0.1 Ubuntu 24.04:llä.
- Raakatulokset ovat hakemistossa `tulokset/ci-48005173961/`.
- Koe ajettiin kerran, kuten kirjattiin. Päätösrajoja ei muutettu ajon jälkeen.

### 5.1 Kelpoisuus

| Ehto (kirjattu ennen ajoa) | Tulos | Täyttyy |
| --- | --- | --- |
| Analyysitesti antaa oikean tuloksen | Kaikissa kolmessa selaimessa 3 tapahtumaa ja 1 alkuviive odotetusti | kyllä |
| E3a:n `ei`- ja `kuuntelija`-haarojen kanavat soivat | WebKit: 0 muuta poikkeamaa kummassakin haarassa (2 880 kanavaa × 10 s haaraa kohti) | kyllä |
| E3b:n kontrollipalat havaitaan (≥ 90 %) | 75/75 kummassakin haarassa, K 5/5 | kyllä |
| WeakRef: `ei`-haarassa kääreitä kerätään, `kaikki`-haarassa ei | E3a: `ei` 2 880 / 2 880, `kaikki` 0 / 2 880. E3b: ei viitteitä 1 806 / 1 818, viitteet 0 / 1 812. | kyllä |

### 5.2 E3a (OfflineAudioContext 48 kHz, kuorma `alloc`), WebKit 26.0

| Haara | Renderöintejä | Lähdesekunteja | A-tapahtumia | Muita poikkeamia | Kääreitä kerätty renderöinnin jälkeen |
| --- | --- | --- | --- | --- | --- |
| `kaikki` | 120 | 28 760 | **43** | 0 | 0 / 2 880 |
| `ei` | 120 | 28 760 | **0** | 0 | 2 880 / 2 880 |
| `kuuntelija` | 120 | 28 760 | **15** | 0 | 1 440 / 2 880 |

**Päätössääntö:** kaikki kolme ehtoa täyttyvät, joten **H-GC:n kääreehto on todennettu.** Hylkäysehto (`ei` ≥ 21,5)
ei täyty.

- `kaikki` 43 ≥ 10.
- `ei` 0 ≤ 4,3.
- Yksisuuntainen ehdollinen binomitesti P(`ei` ≤ 0 | n = 43, osuus 0,5) = 1,1·10⁻¹³ < 0,001.

**Tapahtumien ominaisuudet (kuvaileva):**

- Kaikki 58 tapahtumaa alkavat jaksorajalta (kehys mod 128 = 0), ja jättämä on yhtä suuri kuin pituus.
  - Pituudet: 56 yhden jakson, yksi kahden ja yksi kolmen jakson (128·m).
  - E1:ssä vastaavasti 14 yhden ja 2 kahden jakson tapahtumaa.
- Tapahtumia oli 47 renderöinnissä. Yhdeksässä oli kaksi tapahtumaa ja yhdessä kolme, aina eri lähteissä ja eri
  kohdissa.
- Kohta soiton alusta (mediaani): `kaikki` 200 237 kehystä (4,2 s), `kuuntelija` 165 427 (3,4 s). Tapahtumat eivät
  keskity renderöinnin alkuun.

**Kuuntelija-haara:** 15 tapahtumaa.

- Lähteeseen ei ollut JS-viitettä. Kääre pysyi elossa vain `ended`-kuuntelijan ja soiton keston ajan
  (`virtualHasPendingActivity`).
- Tapahtumia syntyy siis myös ilman JS-viitettä, kun roskienkeruu pitää kääreen elossa ja merkitsee sen. Tämä erottaa
  H-GC:n vaihtoehdosta, jossa JS-koodin pääsy kääreeseen aiheuttaisi tapahtuman.
- Kuuntelija vs `ei`: 15 vs 0 (jälkikäteinen vertailu, P = 3·10⁻⁵).
- **Ennuste "≈ kaikki" ei toteutunut määrällisesti:** 15 vs 43 (jälkikäteinen kaksisuuntainen binomitesti
  p = 3·10⁻⁴). Ero on selittämätön. Mahdollisia selityksiä, joita ei testattu:
  1. Kuuntelijan varassa elävät kääreet löytyvät heikkojen kahvojen kautta (`isReachableFromOpaqueRoots`). Niiden
     läpikäyntien määrä keruuta kohti voi poiketa taulukossa olevista kääreistä.
  2. Osa kuuntelijakääreistä on voinut kerääntyä jo soiton aikana. Keräytymisluku 1 440 / 2 880 jakautui
     sarjoittain tasan 24 tai 48 / 72 eli kokonaisina renderöinteinä. Tämä viittaa mittaushetken ajoitukseen eikä
     soiton aikaiseen keräytymiseen.

**Toissijainen havainto (k = 23), ei päätösperuste:**

- `kaikki`-haarassa k = 23 sai 6/43 tapahtumaa (14 %, tasajakaumalla odotus 1,8). Lisäksi k = 0 sai 7/43.
- Kuuntelija-haarassa ei ollut kumpaakaan.
- E1:ssä k = 23 sai 7/16 ja k = 0 ei yhtään. Lisäkoe E3:n kirjauksessa lukema on virheellisesti 8/16, ks. kohta
  "Korjaus ennakkokirjaukseen".
- Yliedustus toistui osittain. Jälkikäteinen, testaamaton selitys: taulukon ensimmäinen ja viimeinen alkio käydään
  merkinnässä läpi erityisessä kohdassa.

### 5.3 E3b (reaaliaika 48 kHz, ennakko 20 ms, `jatkuva-alloc`), WebKit 26.0

| Haara | Lohkot | Raitapaloja | Kontrollit | A-perhe (jälkiluokitus) | Kontrollin reuna | Luokittelematon | Kääreitä kerätty | GC-havaintoja |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| viitteet | 3 × 150 s | 906 | 75/75 | **1** | 12 | 0 | 0 / 1 812 | 13 578 |
| ei viitteitä | 3 × 150 s | 909 | 75/75 | **0** | 5 | 0 | 1 806 / 1 818 | 13 842 |

**Päätössääntö:** tulos on **epäselvä**, eli E3b ei tue eikä kumoa H-GC:tä.

- Tukiehto ei täyty, koska viitteet-haarassa oli 1 tapahtuma (< 4).
- Ristiriitaehto ei täyty, koska ei viitteitä -haarassa oli 0 tapahtumaa (< 0,5).
- Tapahtumia syntyi liian vähän: 1 / 450 s, kun ennuste oli ≥ 4. Vertailukohta E2 R-c tuotti 3 / 150 s jatkuvalla
  kuormalla ja kosketuksella.

**Yksityiskohdat:**

- **Ainoa tapahtuma:** viitteet-haaran toinen lohko, laulu, pala 55, 0,29 s palan alusta. Jäännös ±128 pysyi 47
  kyselyn ajan. Lohkossa ei ollut siirrettyjä paloja, ja palan oma ennakko oli 18 ms.
- **Siirretty pala:** ensimmäisessä viitteet-lohkossa yksi pala siirrettiin myöhäisen ajastuksen vuoksi. Pienin ennakko
  ennen siirtoa oli −21 ms. Siirto koskee paria yhdessä, joten se ei voi tuottaa A-perhettä. Lohkossa ei ollut
  tapahtumia.
- **Sivun omat A-perhe-merkinnät** (viitteet 9, ei viitteitä 3) olivat kontrollipalan alkureunan artefakteja. Ennen
  ajoa commitoitu jälkiluokitus tunnisti ne.

### 5.4 Vertailuselaimet

| Selain | E3a (18 renderöintiä haaraa kohti; `kaikki` / `ei` / `kuuntelija`) | E3b (2 × 60 s) |
| --- | --- | --- |
| Chromium 141.0.7390.37 | 0 / 0 / 0 tapahtumaa, 0 muuta poikkeamaa | 0 A-perhettä. Sivun kolme merkintää olivat kontrollin reunoja. |
| Firefox 142.0.1 | 0 / 0 / 0 tapahtumaa, 0 muuta poikkeamaa | 0 |

- Odotus (0) toteutui molemmissa.
- Firefoxissa WeakRef-kääreitä ei kerätty yhdessäkään haarassa (0 / 432). Haarojen toteutumista ei siksi voi varmentaa
  Firefoxissa, mutta tulos on 0 joka tapauksessa.

### 5.5 Ennusteiden arviointi

| Ennuste (kirjattu ennen ajoa) | Tulos | Arvio |
| --- | --- | --- |
| E3a `kaikki` ≥ 10 | 43 | toteutui |
| E3a `ei` ≤ `kaikki` / 10 (H-GC) tai ≈ `kaikki` (ei H-GC) | 0 | H-GC:n ennuste toteutui |
| E3a `kuuntelija` ≈ `kaikki` | 15 vs 43 | Suunta toteutui (selvästi yli `ei`-haaran), määrä ei. |
| E3b viitteet ≥ 4 | 1 | ei toteutunut, liian vähän tapahtumia |
| E3b ei viitteitä 0 (H-GC) | 0 | Yhteensopiva H-GC:n kanssa, mutta ei informatiivinen |
| Vertailuselaimet 0 | 0 | toteutui |

## 6. Juurisyy ja hypoteesit

### 6.1 Lopullinen arvio H-GC:stä

Arvio erottaa kolme tasoa: selainmoottorissa todennetun ilmiön, sen mekanismin ja sovelluksen tapaukset.
Tuotantoriski on kohdassa 7.

**1. Selainmoottorissa todennettu ilmiö: todennettu.**

- WebKit 26.0 tuottaa A-allekirjoituksen ilman sovellusta, AudioWorkletia ja ScriptProcessoria.
  - E1: 16 tapahtumaa.
  - E2: 5 A-perheen tapahtumaa.
  - E3a: 58 tapahtumaa.
- Chromium 141:ssä ja Firefox 142:ssa tapahtumia ei ollut yhdessäkään kokeessa.
- Allekirjoitus on sama kuin sovelluksen viidessä tapauksessa:
  - Yksi lähde.
  - 128·m kehystä tarkkaa nollaa jaksorajalta alkaen.
  - Sen jälkeen yhtä suuri jättämä absoluuttiseen pysäytykseen asti.

**2. Mekanismi: H-GC on todennettu ennalta kirjatulla päätössäännöllä. Lukon kilpailua ei havaittu suoraan.**

- **Koe.** Tapahtuma edellyttää, että lähteen JS-kääre on roskienkeruun kannalta elossa: E3a:ssa 43 vs 0
  tapahtumaa, p = 1,1·10⁻¹³. Pelkkä kääreen elossa pitävä `ended`-kuuntelija riittää (15 tapahtumaa). Tapahtumaa ei
  siis aiheuta JS-koodin pääsy kääreeseen vaan se, että roskienkeruu merkitsee kääreen.
- **Lähdekoodi.** Ainoa roskienkeruun toimenpide, joka koskee lähteen prosessilukkoa, on
  `JSAudioBufferSourceNode::visitAdditionalChildren`. Se ottaa lukon estävällä `Locker`-oliolla. Kohdan 3.2
  luettelossa ei ole muita pitäjiä, jotka eivät riippuisi JS-kutsuista.
  - Generoitu `visitOutputConstraints` ja `DOMGCOutputConstraint` ajavat funktion jokaiselle merkitylle kääreelle:
    jokaisessa eden-keruussa, jokaisen samanaikaisen keruun mutaattorijakson jälkeen sekä rinnakkain mutaattorin
    kanssa.
  - `AudioBufferSourceNode::process` (7624.1.3, r. 110) nollaa lähdön ja palaa ennen `updateSchedulingInfo`- ja
    `renderFromBuffer`-kutsuja, jos `tryLock()` epäonnistuu. Lähteen lukukohta ei silloin etene.
- **Johtopäätös.** A1/A2-ilmiön mekanismi on roskienkeruun merkitsijän ja äänisäikeen kilpailu lähteen
  prosessilukosta.
  - Merkitsijä pitää lukkoa juuri, kun äänisäie renderöi lähdettä.
  - Lähde menettää jakson (tai useamman peräkkäisen) ja jää samalla määrällä jälkeen.
  - Pysäytys `stop(E)` on absoluuttinen, joten se leikkaa lähteen lopusta saman määrän.

**Mitä ei ole osoitettu:**

- Lukon epäonnistumista ei havaittu suoraan. Käytössä ei ollut debug-rakennelmaa, jäljitystä eikä instrumentoitua
  WebKitiä. Mekanismi päätellään kokeen kääreehdosta ja lähdekoodista yhdessä.
- Kuuntelija-haaran pienempi tapahtumamäärä (15 vs 43) on selittämätön (kohta 5.2).
- E3b (reaaliaika) jäi epäselväksi liian pienen tapahtumamäärän vuoksi. Reaaliaikaisessa kontekstissa kääreehto on
  siis todennettu vain epäsuorasti: E2:n tapahtumat syntyivät viitteellisillä lähteillä, ja offline- ja
  reaaliaikakontekstin lähteillä on sama `process()`-polku.
- Jälkikäteinen selitys sille, miksi E1:n kosketusennuste epäonnistui (kohta 4.4), testattiin E3:ssa uudella
  ennusteella, joka toteutui. E1:n kosketusennusteen epäonnistuminen on kirjattu sellaisenaan.

**3. Sovelluksen viisi tapausta: syy on päätelty, ei havaittu suoraan.**

- Allekirjoitus on täsmälleen sama (kohta 2).
- `ChunkSongPlayer` pitää jokaisen soivan lähteen kääreen elossa koko soiton ajan:
  - lähteet ovat palan `sources`-taulukossa;
  - palan ensimmäisellä lähteellä on `onended`-kuuntelija.
- D2-valjas ja sovellus allokoivat soiton aikana, joten keruita on.
- Sovelluksessa ei ole muuta lukon pitäjää, koska soitin ja valjas eivät kutsu lukitsevia asettimia soivalle lähteelle
  (H1–H3, kohta 6.2).

### 6.2 Hypoteesit

Merkinnät (ohjeen §9):

- **todennettu**
- **hylätty**: näytöllä poissuljettu
- **ei tukea**: mekanismi on mahdollinen, mutta laukaisijaa ei löydy
- **tuettu epäsuorasti**: näyttö sopii hypoteesiin, mutta sitä ei ole testattu ennalta kirjatulla kokeella
- **avoin**

| # | Toimeksiannon kohta | Hypoteesi | Tila | Näyttö |
| --- | --- | --- | --- | --- |
| H1 | prosessilukko | Pääsäikeen JS-asetin (`buffer`, `loop`, `loopStart`, `loopEnd`) samaan soivaan lähteeseen pitää lukkoa | **hylätty** soittimen ja D2-valjaan osalta | Soitin asettaa `buffer`in ennen `connect()`- ja `start()`-kutsuja. Loop-asettimia ei kutsuta. Valjas käyttää vain gettereitä (`this.buffer` = `bufferForBindings`, ei lukitse). |
| H2 | ajastus | `start()` pitää lukkoa | **hylätty** | `startPlaying` lukitsee vain ajastamattoman solmun (tarkistus r. 520 ennen lukkoa r. 535). Soivaa solmua ei käynnistetä uudelleen. |
| H3 | pysäytys | `stop()` tai pysäytyksen ajastus pitää lukkoa | **hylätty** | `stopLater` asettaa pysäytysajan ilman lukkoa. |
| H4 | palanvaihto | Palanvaihto (uuden solmun luonti ja kytkentä, vanhan irrotus) katkaisee graafin hetkeksi | **ei tukea** | WebKit 26.0 ei vedä ajastettuja lähteitä automaattisesti, joten graafikatko tuottaisi saman allekirjoituksen. Soittimen graafista ei löytynyt katkoa (kohta 3.3). |
| H5 | loopin raja | `AudioBufferSourceNode.loop`-raja | **hylätty** | Soitin ei käytä lähteen loop-ominaisuutta. Kappaleen looppi on erillisiä paloja. A2 ja A2-u2 eivät ole loopin rajalla. |
| H6 | puskurialtaan uudelleenkäyttö | `copyToChannel` soivaan tai juuri vapautettuun allaspuskuriin | **hylätty** mekanismina | `copyToChannel` ei ota mitään `process()`-kutsun käyttämää lukkoa. Sisällön muutos ei tuottaisi tarkkaa 128 kehyksen nollaa ja +128-jättämää. A2-u1:ssä sisältöanalyysi ei löytänyt muutosta. |
| H7 | prosessilukko | Kanavamäärän epäsuhta | **hylätty** | Mahdollinen vain puskurin asetuksen jälkeen. Tuottaisi aloitusviiveen, ei soitonaikaista pudotusta. A2-u1 ja A2-u3 pudottivat kesken soiton. |
| H8 | – | `renderFromBuffer`-tarkistukset | **hylätty** | Kanavamäärä, puskurin pituus ja offset ovat soiton aikana vakioita. |
| H9 | – | Alustatason katko (kohdesolmu, uudelleennäytteistys, säikeen myöhästyminen) | **hylätty** yhden lähteen tapahtumana | Nollaisi koko väylän eli kaikki raidat. A2-u1:ssä muut raidat olivat tarkat. |
| H10 | mittausvaljas | Valjaan nauhurin oma virhe | **hylätty** puhtaana mittausvirheenä | Jättämä näkyy sisällössä (+128 ja leikkaus kohdassa E). Pelkkä nauhurin menetys ei siirtäisi sisältöä. A2-u1:ssä kaksi eri nauhuria (AudioWorklet ja ScriptProcessor) näkivät saman. |
| H11 | pääsäikeen ja äänisäikeen kilpailu | **Roskienkeruun merkintä** (`JSAudioBufferSourceNode::visitAdditionalChildren`) pitää soivan lähteen prosessilukkoa, ja äänisäikeen `tryLock()` epäonnistuu | **todennettu** ennalta kirjatulla päätössäännöllä (kääreehto). Lukon kilpailua ei havaittu suoraan. | E3a: 43 tapahtumaa, kun kääre on elossa, ja 0, kun se ei ole (p = 1,1·10⁻¹³). Pelkkä kuuntelija riittää (15). Lähdekoodi: ainoa JS-kutsuista riippumaton pitäjä (kohdat 3.2 ja 6.1). Sopii kaikkiin viiteen tapaukseen. |
| H12 | mittausvaljas | Valjas vahvistaa ilmiötä allokoimalla (lisää roskienkeruuta) | **tuettu epäsuorasti**. Valjas ei ole ilmiön edellytys. | Allokointikuorma liittyy tapahtumiin: E1:ssä 15/16 tapahtumaa allokoivilla kuormilla ja E2:ssa 5/5 jatkuvalla kuormalla (jälkikäteiset vertailut, p = 0,0033 ja p = 0,013). Tapahtumia syntyy myös ilman valjasta (E1–E3). Valjas allokoi `copyFromChannel`-kopioita ja nauhurin purkuja. Lisäksi se kirjoittaa omia ominaisuuksia (`connect`, `start`, `stop`) jokaiseen lähdekääreeseen, mikä ei E1:n mukaan lisää tapahtumia. Valjaan osuutta sovelluksen tapausten määrään ei mitattu. |

## 7. Tuotantoriski

| Ympäristö | Kappaleen soitin | Altistus A1/A2-mekanismille |
| --- | --- | --- |
| Tuotanto (`main` `68b8a772`) | `HTMLAudioElement` (`harjoittelija/SongJourney.tsx`, `BackingTrackMixer.tsx`) | Kappaleen soitto ei käytä AudioBufferSourceNodea, joten mekanismi ei koske sitä. Lyhyet syntetisoidut äänet (`assets/harjoitustausta.js`, `korvatreeni.js`, `oktaavit.js`) ja Ensikeikan otto (`ensikeikka/audio.ts`) käyttävät sitä. Niissä pudotus olisi yksi noin 3 ms:n aukko yhdessä äänessä. Raitojen välistä tahdistusta ei ole. Ei havaittu eikä testattu. |
| Beta (`334d3a84`) ja L5-ehdokas (`042f78f5`) | `ChunkSongPlayer` (`harjoittelija/chunkPlayer.ts`), kaikki raidat AudioBufferSourceNode-paloina | Altis WebKitissä: macOS Safari, iPhonen ja iPadin Safari sekä muut WebKitiä käyttävät iOS-selaimet. Chromium 141:ssä ja Firefox 142:ssa ei havaittu (L5.4 ja tämä koe). |

**Mekanismin rajaus (kohta 6.1):** tapahtuma voi osua vain lähteeseen, jonka JS-kääre on elossa soiton aikana eli jolla on JS-viite
tai `ended`-kuuntelija. `ChunkSongPlayer` pitää molemmat jokaiselle soivalle palalle. Todennäköisyys kasvaa allokoinnin eli
roskienkeruun määrän mukana (jälkikäteinen havainto kokeista E1 ja E2).

**Vaikutus, kun tapahtuma osuu:**

- Yksi raita vaikenee yhden renderöintijakson ajaksi: 128 kehystä eli 2,7 ms 48 kHz:llä (2,9 ms 44,1 kHz:llä).
- Raita jää 128 kehystä muista jälkeen palan loppuun asti. Palan absoluuttinen pysäytys leikkaa raidan viimeiset 128
  kehystä.
- Seuraava pala alkaa ajallaan. Virhe ei kasva palasta toiseen.
- Soittokohta, eteneminen, tallennus ja käyttöliittymän tila eivät muutu, koska ne lasketaan kontekstin kellosta, joka
  jatkaa normaalisti.
- Kuultavuus on tuntematon. Odotus: kestävässä äänessä mahdollisesti heikko napsahdus, usein huomaamaton. Tätä ei ole
  kuunneltu.

**Esiintyvyys:**

| Aineisto | Esiintyvyys | Huomio |
| --- | --- | --- |
| L5.4:n saumarasitustestit CI-WebKitissä, korjattu valjas | 2/820 testiä | Testit kohdistuvat myöhäisiin saumoihin. |
| Sama, vanha valjas | 3/1384 testiä | |
| Tavallinen kuuntelu | tuntematon | |
| Fyysiset laitteet | tuntematon | |

## 8. Tarvittavat fyysiset kokeet

1. **A18-b (uusi, mittaava laitekoe).** Koesivun laitetila oikeilla laitteilla. Ensisijaisesti iPhone Safari
   (nykyinen iOS), lisäksi Mac Safari (oikea Mac, ei Playwright) ja vertailuna Android Chrome. Koe ei nojaa kuuloon:
   nollapari ja offline-analyysi havaitsevat tapahtuman tarkasti.
   - Palvelin samassa verkossa olevalla tietokoneella: `python3 -m http.server 8792 --bind 0.0.0.0` hakemistossa
     `docs/qa/225-l55-webkit-a2/koe`. Avaa laitteella `http://<tietokoneen-osoite>:8792/`. Älä julkaise sivua
     Cloudflareen.
   - Sarjat valitaan valikosta, ja jokainen ajetaan omalla Aloita-painalluksella: analyysi, `e1-kosketus` ×3,
     `e1-ei` ×3, `e3a` ×3, `k`, `r-c` ×2 ja `r-b` ×2.
   - `e3a` vertaa haaroja kuten E3a (kohta 5.2). Jos laitteella syntyy A-tapahtumia, haarat kertovat, päteekö
     kääreehto myös siellä: tapahtumia `kaikki`- ja `kuuntelija`-haaroissa, ei `ei`-haarassa.
   - Näyttö päällä, Safari etualalla, virransäästötila pois. Älä vaihda sovellusta kesken sarjan. Ääntä ei kuulu,
     koska nollaparin summa on nolla.
   - Kirjaa issueen #225 jokaisen sarjan yhteenvetorivi ja tulos-JSON.
   - PASS ei todista ilmiön puuttumista. Jokainen A-tapahtuma on FAIL ja kirjataan.
2. **A18 (nykyinen, kuuntelu sovelluksessa).** Edelleen tarpeen, koska vain se kertoo, kuuluuko tapahtuma.
   Tarkennus: odotettu ääni on noin 3 ms:n aukko tai napsahdus yhdessä raidassa. Raita voi jäädä 3 ms jälkeen palan
   loppuun asti, mikä ei yleensä kuulu ajoitusvirheenä.
3. **C9, F6 ja F4** pysyvät ennallaan. Ne eivät liity A1/A2:een, mutta ne kannattaa ajaa samalla laitekerralla.

## 9. Suositus L5-integraatiolle (A1/A2:n osalta)

**GO KORJAUKSIN.** Korjaukset ovat dokumentaatio- ja menettelykorjauksia. L5-ehdokkaan koodiin ei tarvita muutosta
A1/A2:n vuoksi.

**Perustelut:**

1. A1/A2 on WebKitin virhe (kohta 6.1), joka syntyy ilman sovellusta. Se ei ole L5:n regressio, koska betan
   `ChunkSongPlayer` pitää lähteet elossa samalla tavalla ja on yhtä altis.
2. Vaikutus rajautuu yhteen raitaan ja yhteen palaan: 2,7 ms hiljaisuutta ja 2,7 ms:n jättämä palan loppuun asti.
   Soittokohta, eteneminen, tallennus ja tila eivät muutu. Kuultavuutta ei ole testattu.
3. Rasitustesteissä ilmiö on harvinainen (2/820 ja 3/1384). Esiintyvyys tavallisessa käytössä ja fyysisillä
   laitteilla on tuntematon.
4. Mekanismin poistaminen sovelluksesta vaatisi soittimen rakennemuutoksen (korjausehdotus S2). Se tutkitaan erikseen
   QA-prototyyppinä, eikä L5:n hyväksyntä riipu siitä.

**Korjaukset (ehdotuksia, ei toteutettu tässä tehtävässä):**

- **K1.** L5:n A1/A2-dokumentaatio päivitetään: ilmiö on tunnettu WebKit-virhe, sillä on todennettu mekanismi, ja
  viitteenä on tämä raportti.
- **K2.** Porttiin lisätään luokittelumenettely. A-allekirjoitus luokitellaan käsin tunnetuksi WebKit-virheeksi, kun
  kaikki seuraavat täyttyvät:
  - yksi lähde;
  - 128·m nollaa jaksorajalta alkaen;
  - sama jättämä pysäytykseen asti;
  - leikkaus kohdassa E.

  Automaattista hyväksyntää ei edelleenkään ole. Muut poikkeamat hylkäävät kuten ennenkin.
- **K3.** A18-b lisätään fyysisten kokeiden pöytäkirjaan ennen tuotantojulkaisua.

**Ehdot, jotka eivät kuulu A1/A2:een:**

- **g8 on avoin ja erillinen.** Soiton käynnistymisen esiehto epäonnistui, eikä juurisyytä ole osoitettu (kohta 1).
  Omistaja päättää, estääkö se integraation.
- **Fyysiset kokeet** A18, A18-b, C9, F6 ja F4 ovat tuotantojulkaisun ehtoja, eivät tämän integraation.

## 10. Rajoitukset, tiedostot ja toisto

### 10.1 Rajoitukset

- **Selain ja laite.** Kokeet ajettiin Playwrightin WebKit 26.0:lla (Playwright 1.56.1, rakennelma 2215) GitHubin
  macOS 15 Intel -ajoympäristössä. Se ei ole Safari eikä iOS. Web Audio ja JSC:n roskienkeruu ovat sama koodipolku,
  mutta säikeiden ajoitus, suoritin, muisti ja äänilaite eroavat. iPhonen Safaria ei ole mitattu (koe A18-b, kohta 8).
- **Lähdekoodin versio.** Lähdekoodi luettiin WebKitin tageista 7623.1.5 ja 7624.1.3 sekä mainista (2026-12). Tagit
  ympäröivät CI:n WebKit 26.0:aa, ja niiden merkitykselliset tiedostot ovat tavu tavulta samat. Playwrightin rakennelma
  sisältää Playwrightin omia automaatiopaikkauksia. Niiden ei oleteta koskevan Web Audiota, mutta tätä ei tarkistettu
  rakennelman lähteestä.
- **Lukon pitäjää ei havaittu suoraan.** Kokeissa ei käytetty WebKitin debug-rakennelmaa, jäljitystä eikä
  debuggeria. Lukon pitäjä päätellään lähdekoodista ja koeasetelmasta (kohta 6.1).
- **Sovelluksen viisi tapausta.** Niiden syy päätellään allekirjoituksen täsmällisestä samuudesta ja siitä, ettei
  sovelluksessa ole muuta lukon pitäjää. Syytä ei havaittu suoraan sovelluksessa.
- **Jälkikäteiset analyysit** on merkitty erikseen: E1:n ja E2:n allokointiyhteys, kontrollin reunan ja pudotusjakson
  luokittelusäännöt E2:ssa sekä E1:n lähdejakauma (k = 23). Niitä ei käytetä päätösperusteina.
- **Kuormat ovat keinotekoisia.** Esiintyvyys ei kuvaa tavallista käyttöä.
- **Kuultavuutta ei ole testattu.**
- **g8:aa ei uusittu** toimeksiannon mukaisesti (kohta 1).

### 10.2 Tiedostot

| Polku (tästä hakemistosta) | Sisältö |
| --- | --- |
| `korjausehdotus.md` | Korjausehdotus ja vaikutusarvio |
| `koe/index.html` | Sovelluksesta riippumaton koesivu: analyysitesti, E1, E2, E3 ja laitetila. Laitetilan sarja `e3a` lisättiin E3:n ajon jälkeen fyysistä koetta A18-b varten (kohta 8). |
| `koe/koe.mjs` | Playwright-kuljetin, joka ajaa sarjatiedoston ja kirjoittaa JSON-rivit |
| `koe/sarjat-webkit.json`, `koe/sarjat-vertailu.json` | E1/E2-sarjat (CI 48000899135) |
| `koe/sarjat-e3-webkit.json`, `koe/sarjat-e3-vertailu.json` | E3-sarjat (CI 48005173961) |
| `skriptit/yhteenveto.py` | Yhteenveto, jälkiluokitus ja päätössäännöt |
| `skriptit/lokiin.sh`, `skriptit/lokista.py` | Tulosten pakkaus CI-lokiin ja purku |
| `tulokset/ci-48000899135/<selain>/` | E1/E2-raakatulokset (`tulos.jsonl`) ja ympäristö (`ymparisto.txt`) |
| `tulokset/ci-48005173961/<selain>/` | E3-raakatulokset ja ympäristö |
| `webkit-raportti/README.md` | WebKit-virheraporttiluonnos (englanniksi, ei lähetetty) ja toistimen validoinnin kirjaus |
| `webkit-raportti/toistin.html`, `webkit-raportti/aja-toistin.mjs` | Itsenäinen toistin ja sen Playwright-kuljetin |
| `tulokset/ci-48037263382/<selain>-<alusta>/` | Toistimen validointiajo 1 (hyväksymisraja ei täyttynyt, ks. `webkit-raportti/README.md`) |
| `tulokset/ci-48039195109/<selain>-<alusta>/` | Toistimen validointiajo 2 korjatulla toistimella (raja täyttyi) |
| `.github/workflows/qa-225-l55-toistin.yml` (repositorion juuresta) | Toistimen validointityönkulku |
| `.github/workflows/qa-225-l55-webkit-a2.yml` (repositorion juuresta) | CI-työnkulku. Muuttuja `SARJAT_ETULIITE` valitsee sarjajoukon. |

### 10.3 Toisto

CI: haaran `qa/225-l55-webkit-a2` push, joka muuttaa tiedostoa `koe/**` tai työnkulkua, käynnistää ajon. Paikallisesti
repositorion juuressa `npm ci`:n jälkeen:

```bash
cd docs/qa/225-l55-webkit-a2/koe && python3 -m http.server 8792 --bind 127.0.0.1
```

```bash
KOE_SELAIN=webkit node docs/qa/225-l55-webkit-a2/koe/koe.mjs http://127.0.0.1:8792/index.html docs/qa/225-l55-webkit-a2/koe/sarjat-e3-webkit.json tulos.jsonl
```

```bash
python3 -I docs/qa/225-l55-webkit-a2/skriptit/yhteenveto.py tulos.jsonl
```

Laitetila: kohta 8.
