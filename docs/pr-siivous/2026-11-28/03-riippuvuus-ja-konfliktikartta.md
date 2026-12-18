# Riippuvuus- ja konfliktikartta 28.11.2026

**Pohja:** beta `f8cf3986`. Konfliktit laskettiin `git merge-tree`llä ja tärkeimmät yhdistelmät koottiin väliaikaisessa työpuussa. Mitään haaraa ei muutettu.

## 1. Aktiiviset PR:t keskenään

Laskettu kaikki 55 paria joukosta [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178), [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218), [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220), [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221), [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46), [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185), [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212), [#183](https://github.com/ristotoivanen/Musiikin-kartta/pull/183), [#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131), [#113](https://github.com/ristotoivanen/Musiikin-kartta/pull/113) ja [#90](https://github.com/ristotoivanen/Musiikin-kartta/pull/90): **yhtään yhteistä tiedostoa ja yhtään tekstikonfliktia ei ole**, kun kukin yhdistetään ensin betaan.

Tekstikonfliktin puuttuminen ei riitä, joten neljä sovelluksiin tai testeihin vaikuttavaa PR:ää yhdistettiin kokeeksi järjestyksessä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) → [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220) → [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221) → [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) ja koko tulos testattiin (macOS, Node 22, ei retryjä):

| Tarkistus | Tulos |
| --- | --- |
| `npm run lint`, `tsc --noEmit` | läpi |
| Vitest | 927/927 (beta 836 + 77 Sävelkorva + 14 Arpeggiot) |
| `rakenna.py --tarkista` | puhdas, ei generoituja eroja |
| `tarkista-linkit.py` | 131 sivua, 3 172 viittausta, 0 ongelmaa |
| Koko Chromium, desktop ja phone | **1551 läpi, 53 ohitettu, 0 virhettä** (17,5 min) |
| WebKit: Sävelkorva | 75 läpi, 3 ohitettu |
| WebKit: yhteinen UI ja Sävelnimet | 40 läpi |
| WebKit: Musapelit | 32 läpi, 2 ohitettu |
| WebKit: Arpeggiot (iPhone 13) | 20 läpi |
| WebKit: Otelauta | 74 läpi, 2 virhettä: `otelauta-ydinopinnot:170`. **Sama testi kaatuu muuttamattomalla betalla samalla koneella**; Linux-CI:ssä 76/76. Kyse on macOS-WebKitin sarkaimesta, ei PR:istä |

**Tulkinta:** [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n betaan sovituksessa ei näy teknistä estettä, kun [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) on mukana. Koe ei korvaa [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n omaa Linux-CI:tä, kuuntelua eikä laitekokeita, eikä se ole yhdistämislupa. Koeyhdistelmä on purettu, eikä sitä ole pushattu.

## 2. Yhteiset lähteet ja niitä muuttavat avoimet PR:t

Mukana vain PR:t, joiden muutos ei ole betassa.

| Lähde | Avoimet PR:t | Riski |
| --- | --- | --- |
| `tools/oppimiskartta/rakenna.py`, `aiheet.json` | [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) (aktiivinen); [#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#134](https://github.com/ristotoivanen/Musiikin-kartta/pull/134) (vanhoja) | Pieni: vain yksi aktiivinen. Kasvaa heti, jos [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210), [#154](https://github.com/ristotoivanen/Musiikin-kartta/issues/154) tai 07/08-aiheet alkavat ennen [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):aa |
| `tools/oppimiskartta/sisaltorekisteri.json`, `package.json` | [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221) | Pieni, yksi rivi kumpikin |
| `assets/kokonaisuudet.css/.js` | [#134](https://github.com/ristotoivanen/Musiikin-kartta/pull/134) (vanha) | Ei aktiivista. [#166](https://github.com/ristotoivanen/Musiikin-kartta/issues/166), [#154](https://github.com/ristotoivanen/Musiikin-kartta/issues/154) ja [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210) koskisivat tätä |
| `assets/osiot.css` ja neljän sivun versiotunnisteet | [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220) | Pieni. Generoitu `?v=` lasketaan uudelleen yhdistämisessä |
| `assets/otelauta.js` | – | Ei avoimia. [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221) ja Ensikeikka sisältävät siitä käännetyn kopion |
| `harjoittelija/Board.tsx` | [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37) | Konflikti: [#187](https://github.com/ristotoivanen/Musiikin-kartta/pull/187) kirjoitti otelaudan uudelleen |
| `harjoittelija/style.css` | [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37), [#38](https://github.com/ristotoivanen/Musiikin-kartta/pull/38), [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39) | Konflikti |
| `harjoittelija/audio.ts`, `main.tsx` | [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39) | `main.tsx`: konflikti 14.11. pelilinkkien kanssa (`31395895`), ei [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219):n |
| `harjoittelija/SongJourney.tsx` | [#92](https://github.com/ristotoivanen/Musiikin-kartta/pull/92), [#161](https://github.com/ristotoivanen/Musiikin-kartta/pull/161), [#162](https://github.com/ristotoivanen/Musiikin-kartta/pull/162), [#171](https://github.com/ristotoivanen/Musiikin-kartta/pull/171) | Konflikti: D2 korvasi soittimen. Kaikki ovat kokeiluja |
| `harjoittelija/NoteJourney.tsx` | [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39), [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46) | **Keskinäinen konflikti**, vaikka [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46) yhdistyy betaan |
| `harjoittelija/LearningPaths.tsx` | [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39), [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86) | Konflikti |
| `riffikaiku.html`, `riffikaiku.spec.ts` | [#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75), [#81](https://github.com/ristotoivanen/Musiikin-kartta/pull/81) | Konflikti betaan, lähteet yhdistyvät |
| `ensikeikka/*` | [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76), [#80](https://github.com/ristotoivanen/Musiikin-kartta/pull/80), [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86) | [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76) ja [#80](https://github.com/ristotoivanen/Musiikin-kartta/pull/80): vain generoitu konflikti. [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86): `index.html` ja `betapelien-navigointi.spec.ts` |
| `index.html` | [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37), [#62](https://github.com/ristotoivanen/Musiikin-kartta/pull/62), [#63](https://github.com/ristotoivanen/Musiikin-kartta/pull/63), [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86), [#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#134](https://github.com/ristotoivanen/Musiikin-kartta/pull/134), [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) | Aktiivisista vain [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178), yksi rivi |
| `tests/e2e/aihesivut.spec.ts`, `navigation.spec.ts`, `lukumerkinnat.spec.ts` | [#62](https://github.com/ristotoivanen/Musiikin-kartta/pull/62), [#63](https://github.com/ristotoivanen/Musiikin-kartta/pull/63), [#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110), [#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#134](https://github.com/ristotoivanen/Musiikin-kartta/pull/134) | Kaikki vanhoja |
| `.github/workflows/build-beta-trainer.yml` | [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76), [#80](https://github.com/ristotoivanen/Musiikin-kartta/pull/80), [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86) | Lisäävät testin betan koontiin |
| `assets/soitinpankki/*` | [#136](https://github.com/ristotoivanen/Musiikin-kartta/pull/136), [#157](https://github.com/ristotoivanen/Musiikin-kartta/pull/157), [#159](https://github.com/ristotoivanen/Musiikin-kartta/pull/159), [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160), [#168](https://github.com/ristotoivanen/Musiikin-kartta/pull/168) ja [#168](https://github.com/ristotoivanen/Musiikin-kartta/pull/168):n pino | Samat tiedostot kolmena kopiona ([#136](https://github.com/ristotoivanen/Musiikin-kartta/pull/136): 20, [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160): 23, [#168](https://github.com/ristotoivanen/Musiikin-kartta/pull/168): 23 tiedostoa). Tekstikonfliktia ei ole niin kauan kuin kopiot pysyvät samoina |

## 3. Riippuvuuspinot

```text
Valmiit:      #218 ──► #178 ──► #210
              #220   #131   #212   #185 (D2:n tuotantoa ennen)
Arpeggiot:    #221 (erillinen, ei betaan)

Harjoittelija: #37 ──► #38 ──► #39          (#46 erillinen, mutta konfliktissa #39:n kanssa)
Riffikaiku:    betan d84b6167 ──► #75 ──► #81 ──► (#89)
Ensikeikka:    betan 6dfa9674 ──► [305a99d1, 6fca4564: ei PR:ää] ──► #76 ──► #80 ──► #86
Intervallit:   #109 (korvattu) ──► #110 (puuttuva H/B-muutos)

Äänipankki:    #135 (valinta tehty)   #136 ──► #157
                                      #136 ──► #159
M0–M3:         #130 ──► #160
               #168 ──► #170 ──► #173 ──► #174 ──► #177   (#168 = #130 + #136 + #159 kopioituna)

iOS (kokeet):  #92 ──► #100 ──► #101 ──► #106 ──► #121 ──► #122 ──► #126 ──► #129
               (#155 betassa) ──► #161 ──► #162
               (#155 betassa) ──► #165 ──► #171
                                  #165 ──► #172 ──► #176 ──► #180   (betassa #181:n kautta)
Sointupaja:    (#187 betassa) ──► #189 ──► #190 ──► #191 ──► #192 ──► #194 (betassa #196:n kautta)
               (#198 betassa #208:ssa) ──► #201 (betassa #208:n kautta)
```

## 4. Koeyhdistämiset betaan

Jokainen yhdistettiin yksinään `f8cf3986`:een väliaikaisessa työpuussa.

| PR tai pino | Konfliktit | `tsc` | Vitest | Johtopäätös |
| --- | --- | --- | --- | --- |
| [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46) | 0 | **3 virhettä** (`note-journey-audio.spec.ts` 8, 47, 78) | 836/836 | Rikkoisi `npm run build`in ja betan koonnin. Tyypit korjattuna toiminto toimii, mutta oman testin loppuodotus kaatuu (desktop ja phone) |
| [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) | 0 | läpi | 855/855 | Yhdistettävissä |
| [#135](https://github.com/ristotoivanen/Musiikin-kartta/pull/135) | 0 | läpi | 837/837 | Tekninen este puuttuu, tarve puuttuu |
| [#157](https://github.com/ristotoivanen/Musiikin-kartta/pull/157) | 0 | läpi | 849/849 | Sama |
| [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160) | 0 | läpi | 851/851 | Sama |
| [#177](https://github.com/ristotoivanen/Musiikin-kartta/pull/177) (koko pino) | 0 | läpi | 854/854 | Tuo mukanaan vanhan B-äänen |
| [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76), [#80](https://github.com/ristotoivanen/Musiikin-kartta/pull/80) | 1 generoitu | – | – | Lähteet yhdistyvät, käännös uusiksi |
| [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86) | 3 generoitua, 2 lähdettä | – | – | Käsin sovitus |
| [#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75), [#81](https://github.com/ristotoivanen/Musiikin-kartta/pull/81) | 4 generoitua, 1 testi | – | – | Pieni käsin sovitus |
| [#92](https://github.com/ristotoivanen/Musiikin-kartta/pull/92) | 3 generoitua, 2 lähdettä | – | – | Ei yhdistetä |
| [#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110) | 1 generoitu, 4 lähdettä | – | – | Uusi toteutus helpompi |
| [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39) (pino [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37)–[#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39)) | 4 generoitua, 21 lähdettä | – | – | Ei yhdistetä pinona |

## 5. Rakenteelliset konfliktilähteet

1. **Käännetyt bundlet versionhallinnassa.** `assets/harjoittelija/`, `assets/riffikaiku/`, `pelit/ensikeikka/` ja `kitaraharjoittelija.html`:n `?v=` konfliktoivat jokaisessa vanhassa pinossa. Betan koonti committaa vain ensimmäisen. Ensikeikan committoitu bundle on 19.11. versio: sama lähde tuottaa nyt eri tiedoston, koska jaettu otelautamoduuli muuttui 24.11. ([#187](https://github.com/ristotoivanen/Musiikin-kartta/pull/187)). Käyttäjälle näkyvää eroa ei löytynyt, mutta `npm run build` likaa työpuun jokaisella koneella.
2. **Versiotunnisteet `?v=` generoiduissa sivuissa.** Yksi CSS-muutos koskee kymmeniä sivuja. Ratkaisu yhdistämisessä on aina generaattorin uudelleenajo, ei käsin valinta.
3. **Testit, jotka kiinnittävät laskureita ja tekstejä.** Kun [#179](https://github.com/ristotoivanen/Musiikin-kartta/pull/179) ja [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) sovitettiin, neljä testitiedostoa konfliktoi `progress_text`-odotuksista. Sama toistuu 07- ja 08-aiheissa.
4. **Aihekohtaiset QA-työnkulut.** 15 työnkulusta 11 käynnistyy vain haaroista, joita ei enää kehitetä. Uusi PR saa Actions-tarkistuksia vain, jos se osuu [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117):n, [#151](https://github.com/ristotoivanen/Musiikin-kartta/issues/151):n tai [#164](https://github.com/ristotoivanen/Musiikin-kartta/issues/164):n polkurajauksiin. [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218):lla ja [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220):lla on PR:ssä pelkkä Cloudflare-tarkistus.

## 6. Mitä voi tehdä samanaikaisesti

| Rinnakkain turvallinen joukko | Perustelu |
| --- | --- |
| [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218), [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220), [#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131), [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212), [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) | Ei yhteisiä tiedostoja, kukin yhdistyy betaan |
| D2:n tuotanto-PR mainiin | Eri kohdehaara, 9 lähdetiedostoa |
| Kappaleharjoittelijan mobiilikorjaukset ([#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):stä) ja sivujen iOS-äänen kestävyys | Eri tiedostot: `SongChordChart.tsx`, `style.css` ja `paavalikko.css` vastaan `otelauta-ydinopinnot.js`, `korvatreeni.js`, `oktaavit.js` ja muut äänitiedostot |
| Pysyvä beta-CI | Vain `.github/` ja mahdolliset apuskriptit |
| [#43](https://github.com/ristotoivanen/Musiikin-kartta/issues/43)/#46-poiminta | Vain `NoteJourney.tsx`, README ja testi |
| [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221):n laitekokeet | Erillinen sivu |

| Älä tee samanaikaisesti | Miksi |
| --- | --- |
| [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178), [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210), [#154](https://github.com/ristotoivanen/Musiikin-kartta/issues/154), [#166](https://github.com/ristotoivanen/Musiikin-kartta/issues/166) ja uudet 07/08-aiheet | `rakenna.py`, `aiheet.json`, `kokonaisuudet.*` ja yhteiset testit |
| Mobiilikorjaukset ([#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37)) ja [#38](https://github.com/ristotoivanen/Musiikin-kartta/pull/38)/#39-poiminta | `style.css`, `Board.tsx` |
| [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46)-poiminta ja [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39)-poiminta | `NoteJourney.tsx` |
| [#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75)/#81 ja [#89](https://github.com/ristotoivanen/Musiikin-kartta/issues/89) | Sama näkymä |
| M2-pino ja [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160) | Samat koetiedostot kolmena kopiona |
| iOS-äänen kestävyys ja [#139](https://github.com/ristotoivanen/Musiikin-kartta/issues/139)/#132-rajapintatyö | Samat soittimet |
