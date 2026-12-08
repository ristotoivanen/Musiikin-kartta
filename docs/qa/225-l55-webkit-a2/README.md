# #225 / L5.5 – A1/A2: WebKit-renderöintipoikkeaman juurisyyanalyysi

**Tila:**

- E1 ja E2 on ajettu (CI 48000899135).
- Lisäkoe E3 on kirjattu ennen sen ajoa (tämä versio, kohta "Lisäkoe E3").
- Tulokset, johtopäätökset ja suositus lisätään tähän tiedostoon E3:n jälkeen.
- Alkuperäinen koeasetelma alla on muuttamaton (commit `d99e54d2`).

**Rajaus:** tutkimushaara `qa/225-l55-webkit-a2`. L5:n kehitystyö on jäädytetty. Tuotantokoodia, PR-haaroja, L5:n
lopullista ehdokasta, tallennuseheyttä, julkaisuporttia, mainia, betaa ja Cloudflarea ei muuteta. Mitään ei yhdistetä
eikä julkaista. Tämä ei ole ääniarkkitehtuurin kehityskierros.

**Lähtötila:** L5:n lopullinen ehdokas `042f78f529ec8a850796997f2b95ea9298c647ed`, Git-puu
`1c3a6acb2962cf715d046b1d247a3eb70a1bfe52` (sama kuin ehdokkaan). Tämä haara lisää vain tämän hakemiston ja
työnkulun `.github/workflows/qa-225-l55-webkit-a2.yml`.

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
