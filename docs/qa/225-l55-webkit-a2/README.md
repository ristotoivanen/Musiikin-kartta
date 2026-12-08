# #225 / L5.5 – A1/A2: WebKit-renderöintipoikkeaman juurisyyanalyysi

**Tila:** koeasetelma kirjattu ennen tuloksia (tämä versio). Tulokset, johtopäätökset ja suositus lisätään tähän
tiedostoon kokeiden jälkeen.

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
