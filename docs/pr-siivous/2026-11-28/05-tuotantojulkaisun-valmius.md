# Tuotantojulkaisun valmiusarvio 28.11.2026

**Arvio: koko beta EI ole julkaisuvalmis. D2-soitin on erillisenä poimintana lähimpänä tuotantoa.** Tämä ei ole julkaisulupa.

## 1. Lähtötila

| Asia | Todettu |
| --- | --- |
| main | `68b8a772`, viimeinen julkaisu 14.11.2026 ([#42](https://github.com/ristotoivanen/Musiikin-kartta/pull/42)) |
| beta | `f8cf3986`, main on betan esi-isä: 0 jäljessä, 759 committia edellä |
| Ero | 750 tiedostoa, +74 941 / −13 252 riviä |
| Koko | main 95 Mt, beta 144 Mt. Betasta 38 Mt on `docs/`- ja `auditoinnit/`-aineistoa |
| Julkiset HTML-sivut | 20 → 127 |
| Live | beta.rinnepelto.com tarjoilee kärjen bundlet (`87b5163d209b`, `c8a32b7403f8`). Tuotanto tarjoilee mainin bundlen `d9c5fc9d089b` |

## 2. Käyttäjälle näkyvät uudistukset, jotka ovat vain betassa

| Kokonaisuus | PR:t | Kypsyys |
| --- | --- | --- |
| Neljä pääosiota: Opi & oivalla, Musapelit, Kitaratreeni, Soittopakki | [#119](https://github.com/ristotoivanen/Musiikin-kartta/pull/119), [#127](https://github.com/ristotoivanen/Musiikin-kartta/pull/127) | Vakiintunut, regressiot vihreät |
| Kahdeksan aihesivua ja 73 aiempaa sisältösivua omilla osoitteillaan | [#61](https://github.com/ristotoivanen/Musiikin-kartta/pull/61), [#65](https://github.com/ristotoivanen/Musiikin-kartta/pull/65), [#83](https://github.com/ristotoivanen/Musiikin-kartta/pull/83), [#119](https://github.com/ristotoivanen/Musiikin-kartta/pull/119) | Vakiintunut |
| Ydinopinnot: Rytmi (4), Sävelnimet (3), Otelauta (4), Soinnut (6) | [#141](https://github.com/ristotoivanen/Musiikin-kartta/pull/141), [#158](https://github.com/ristotoivanen/Musiikin-kartta/pull/158), [#169](https://github.com/ristotoivanen/Musiikin-kartta/pull/169), [#179](https://github.com/ristotoivanen/Musiikin-kartta/pull/179), [#205](https://github.com/ristotoivanen/Musiikin-kartta/pull/205) | Osittainen: 4/8 aihetta. Sävelkorva ([#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178)) tulossa, 07 ja 08 aloittamatta |
| Kitaran perusteiden kertaus ja minitunnit | [#83](https://github.com/ristotoivanen/Musiikin-kartta/pull/83), [#204](https://github.com/ristotoivanen/Musiikin-kartta/pull/204) | Omistaja hyväksynyt, laitekokeet kesken |
| D2-kappalesoitin, lukituksen ja sovellusvaihdon palautus | [#155](https://github.com/ristotoivanen/Musiikin-kartta/pull/155), [#181](https://github.com/ristotoivanen/Musiikin-kartta/pull/181), [#182](https://github.com/ristotoivanen/Musiikin-kartta/pull/182) | Omistajan iPhone-koe 24.11. läpi |
| Intervallien opettelukortit ja muistiharjoitus | [#95](https://github.com/ristotoivanen/Musiikin-kartta/pull/95), [#128](https://github.com/ristotoivanen/Musiikin-kartta/pull/128), [#145](https://github.com/ristotoivanen/Musiikin-kartta/pull/145) | Regressiot vihreät |
| Sävelverkko | [#187](https://github.com/ristotoivanen/Musiikin-kartta/pull/187) | Omistaja hyväksynyt betaan |
| Sointupaja ja Sointuhaaste | [#196](https://github.com/ristotoivanen/Musiikin-kartta/pull/196), [#208](https://github.com/ristotoivanen/Musiikin-kartta/pull/208) | Betassa "beta"-leimalla, `noindex`, osoite `sointipaja-prototyyppi.html` |
| Otelautaopas BETA | [#195](https://github.com/ristotoivanen/Musiikin-kartta/pull/195), [#197](https://github.com/ristotoivanen/Musiikin-kartta/pull/197), [#199](https://github.com/ristotoivanen/Musiikin-kartta/pull/199), [#200](https://github.com/ristotoivanen/Musiikin-kartta/pull/200), [#202](https://github.com/ristotoivanen/Musiikin-kartta/pull/202), [#209](https://github.com/ristotoivanen/Musiikin-kartta/pull/209) | `noindex`, BETA-leima, hyväksyntäpoikkeama [#193](https://github.com/ristotoivanen/Musiikin-kartta/issues/193) |
| Riffikaiun erotettu peli ja harjoitus sekä Ensikeikan keikka 2 | [#61](https://github.com/ristotoivanen/Musiikin-kartta/pull/61), [#64](https://github.com/ristotoivanen/Musiikin-kartta/pull/64), `d84b6167`, `6dfa9674` | Betassa 15.11. alkaen |
| Yhtenäinen tumma teema harjoittelijoissa | [#127](https://github.com/ristotoivanen/Musiikin-kartta/pull/127) | Vakiintunut |
| Kaksoispainallus ei vastaa kysymykseen | [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219) | Pikakoe iPhonella, kohtia ei eritelty |

## 3. Tuotannon kannalta kriittiset korjaukset

| Korjaus | Tuotannon nykytila | Riski jättää pois |
| --- | --- | --- |
| **D2-soitin ([#9](https://github.com/ristotoivanen/Musiikin-kartta/issues/9))** | Mainissa on mediaelementtisoitin ilman kellovahtia (0 osumaa). Omistajan iPhonella raitoja katosi ja lukitus mykisti toiston | Korkea: näkyvä vika kappaleharjoittelussa iPhonella |
| Kaksoispainallus ([#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219)) | Suojakoodi puuttuu mainin `main.tsx`:stä (vikaa ei toistettu mainissa erikseen) | Keskitaso: arvaamaton vastaus |
| Soivan tahdin kontrasti 3,15:1 ([#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37) K3) | Sama koodi mainissa ja betassa | Keskitaso, saavutettavuus (WCAG 1.4.3) |
| PDF-rakennus ([#152](https://github.com/ristotoivanen/Musiikin-kartta/pull/152)) | `pdf/musiikin-kartta.pdf` on 10.11. versio kummassakin | Matala nyt, korkea jos betan teoriateksti julkaistaan ilman uutta PDF:ää |

## 4. Mikä ei kuulu tuotantoon

- `sointipaja-prototyyppi.html` prototyyppinimellä ja `noindex`-merkinnällä. Nimi ja osoite päätettävä ennen julkaisua, jotta julkinen linkki ei myöhemmin muutu.
- `otelautaopas-beta.html`. Soittopakki osoittaa siihen; teoriaoppaan seitsemän linkkiä osoittavat yhä vanhaan oppaaseen. Julkaisussa olisi kaksi opasta.
- `?soitin=vanha`, `?valjas=1`, `?diag=1` ja käyttämätön `bufferPlayer.ts`:n D1-osa. Eivät haittaa, mutta eivät ole tuotantotoimintoja.
- `docs/`, `auditoinnit/`, `tests/`, `reviews/`, `CLAUDE.md` ja `AGENTS.md`. Ne tarjoillaan nyt julkisesti beta-sivustolta (tarkistettu: 200), ja main julkaisee samalla tavalla `package.json`in. Repo on julkinen, joten kyse ei ole salaisuuksista vaan siisteydestä, koosta ja hakukonenäkyvyydestä.
- Vanhat kokeilut ([#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#130](https://github.com/ristotoivanen/Musiikin-kartta/pull/130)–[#177](https://github.com/ristotoivanen/Musiikin-kartta/pull/177):n koesivut, [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221)): eivät ole betassa, pidettävä poissa.

## 5. URL-, tallennus- ja sisältöyhteensopivuus

| Riski | Näyttö | Vakavuus | Toimenpide |
| --- | --- | --- | --- |
| Vanhat osoitteet ja ankkurit | Kaikki mainin 20 HTML-sivua ovat betassa. 276 mainin ankkurista 275 on samalla sivulla; ainoa puuttuva `index.html#harjoittelija` ohjautuu skriptillä kuten ennenkin | Matala | Säilytä [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117):n testit |
| **Puuttuva sivu palauttaa 200 ja etusivun** | Live: `/olematon-sivu.html`, `/oppi/olematon.html` ja `/assets/olematon.js` antavat 200 `text/html` sekä betassa että tuotannossa. `404.html` puuttuu | Keskitaso | Väärä osoite tai puuttuva skripti ei näy virheenä eikä savutestissä. Lisää `404.html`; testaa sisältötyyppi, ei vain tilakoodia |
| Tallennukset eteenpäin (main → beta) | Avaimet säilyvät; uusia ovat `aihenakyma` ja `sointuhaaste:v1:*`. Formaattilisäykset ovat yhteensopivia | Matala | – |
| **Tallennukset takaisin (beta → main)** | **Todennettu kokeella mainin koodilla:** Riffikaiun betatallenne luettuna menettää `practice`-kentän (tilastot säilyvät), ja Ensikeikan `[1…7]` tallentuu muotoon `[1,2,3,4,5]`. Ensimmäinen tallennus vanhalla versiolla poistaa riffiharjoituksen kuittaukset ja kappaleet 6–9 | Keskitaso | Julkaisun peruminen ei ole häviötön. Julkaise Riffikaiku ja Ensikeikka vasta, kun perumista ei enää odoteta, tai hyväksy riski kirjallisesti |
| `musiikin-kartta:luvut` | Molemmat suunnat säilyttävät tuntemattomat tunnisteet | Matala | – |
| beta ja tuotanto | Eri alkuperä, joten betan tallennukset eivät siirry tuotantoon | Tiedoksi | Kerro käyttäjille tarvittaessa |
| PDF | Tuloste vanhempi kuin teoriasivut | Keskitaso | Rakenna ja silmäile 71 sivua ennen julkaisua, jossa teoriasivut muuttuvat |
| H/B-linjaus | [#115](https://github.com/ristotoivanen/Musiikin-kartta/issues/115):n päätös ei toteudu ([#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110)) | Matala, sisällöllinen | Päätä ennen teoriasivujen julkaisua |
| Äänten oikeudet | Uudet äänet: 54 tiedostoa `soinnut/` (Meta Steel, CC0, lähteet ja tarkisteet kirjattu) ja 3 omaa `kitara/`-ääntä. Suno-äänitteet ennallaan | Matala | – |
| Konekohtaiset polut | 3 tiedostoa `docs/qa/savelnimet-ydinopinnot/`. [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212) korjaa yhden | Matala | Täydennä [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212) |

## 6. Puuttuvat laite- ja saavutettavuustestit

| Testi | Tila |
| --- | --- |
| iPhone/Safari: D2 | 24.11. kuusi kohtaa läpi. B3–B6 uusimatta, yksi laite ja iOS-versio |
| iPhone/Safari: Sävelnimet | Omistajan koe 25.11. läpi |
| iPhone/Safari: Rytmi, Soinnut, Otelauta, Sävelverkko, Sointupaja | Osittain tai ei eriteltyä koetta |
| **iPhone äänettömällä tilassa** | Ei testattu. Koodissa `audioSession`-asetus puuttuu kuudelta soittimelta ([08](08-puuttuvat-hyodylliset-muutokset.md), A1) |
| **iPhone lukitus ja paluu** muilla kuin D2:lla | Ei testattu. Kellovahti vain D2:ssa |
| Android/Chrome | Ei testattu millekään kokonaisuudelle |
| VoiceOver ja TalkBack | Ei testattu |
| Oikea kitara | Ei testattu Ydinopinnoille, Otelautaoppaan otteille eikä Arpeggioille |
| 200 % ja 320 px | Emulaatiossa laajasti testattu. Avoin: [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220) |
| Näppäimistö | Emulaatiossa. WebKitin sarkain macOS:ssä kaatuu `otelauta-ydinopinnot:170` (vain testiympäristö, Linux läpi) |
| Käyttäjäkoe kohderyhmällä | Ei tehty |

## 7. Mitkä CI-ongelmat ovat todellisia

| Ongelma | Todellinen? | Näyttö |
| --- | --- | --- |
| Riffikaiun 5 s aikakatkaisu ([#217](https://github.com/ristotoivanen/Musiikin-kartta/issues/217)) | **Kyllä**, korjaus valmiina [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218):ssa | Osui 28.11. kolmeen ajoon: beta-koonti [46145609013](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46145609013) (yritys 1), [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n [#151](https://github.com/ristotoivanen/Musiikin-kartta/issues/151)-ajo [46147259422](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46147259422) ja [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220):n CI (yritys 1) |
| `otelauta:540`, `otelauta:604`/`:607`, `practice:209`, `otelautaopas-beta:282` | **Ei enää** | [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219); Linux 1402/0/50 kahdella runnerilla, paikallisesti 1551/0/53 koeyhdistelmällä |
| B1–B6 | Ei enää | [#214](https://github.com/ristotoivanen/Musiikin-kartta/pull/214), [#215](https://github.com/ristotoivanen/Musiikin-kartta/pull/215), [#216](https://github.com/ristotoivanen/Musiikin-kartta/pull/216) |
| **Ei pysyvää täyttä regressiota PR:ille eikä betalle** | **Kyllä** | Betan koonti ajaa vain osan testeistä. 11/15 työnkulkua on sidottu vanhoihin haaroihin |
| Ensikeikan bundle ei synny uudelleen samana | **Kyllä**, hygieniahaitta | Rakennettu `index-Cpt4ndEs.js`, committoitu `index-DkcWymn9.js` |
| macOS-WebKitin 33 virhettä koko sarjassa | Vain paikallinen ympäristö, mutta **WebKitin koko sarjaa ei ajeta missään** | [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n kirjaus ja [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221):n 10 virhettä muilla sivuilla |
| `riffikaiku.spec.ts`:n vanha mikrofonikorvike | Mahdollinen tuleva epävakaus | [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219):n havainto |

## 8. Ehdotettu vaiheittainen julkaisusuunnitelma

**Periaate:** tuotantoon mennään pienissä, peruttavissa osissa. Jokaisella vaiheella on oma PR mainiin ja omistajan GO.

### Vaihe 0: valmistelu (ei julkaisua)

- Yhdistä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218), [#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131), [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220), [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) ja [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212) betaan.
- Pysyvä beta-CI (tehtävä 3).
- Päätä Cloudflaren julkaisuhakemisto ja `404.html`. Asetukset pitää lukea Cloudflaresta, sillä repossa niitä ei ole.

### Vaihe 1: D2 ja kaksoispainallus mainiin

- Rajaus: yhdeksän lähdetiedostoa (`SongJourney.tsx`, `songAudio.ts`, `chunkPlayer.ts`, `bufferPlayer.ts`, `contextClock.ts`, `downloadProgress.ts`, `DownloadProgressLine.tsx`, `mp3Layout.ts`, `progressiveLoad.ts`), `style.css`:n `.song-load`, [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219):n muutos, testit, bundle ja versiotunniste.
- **Irrotettavuus kokeiltu 28.11.** mainin `68b8a772` päällä väliaikaisessa työpuussa (yhdeksän lähdettä, `.song-load`-tyylit, [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219), käännös):
  - `tsc` puhdas, Vitest 527/527. `functions/` ja kappaleiden äänet ovat identtiset betan kanssa.
  - D2:n omat selaintestit (`song-d2*`, `song-start-readiness`): 48/48.
  - Mainin oma sarja: 43 virhettä, kaikki neljässä tiedostossa (`song-chords` 28, `song-volume-scales` 7, `learning-paths` 6, `song-download` 2), jotka olettavat mediaelementtisoittimen. Betan versioilla samoista neljästä tiedostosta 95 läpi, 1 ohitettu. Muu mainin sarja 292 läpi, 29 ohitettu, 0 muuta virhettä.
  - Muuttuneita generoituja tiedostoja vain `assets/harjoittelija/` ja `kitaraharjoittelija.html`.
  - Ei testattu: Linux, WebKit, esikatselu, laite.
- Vanha poimintahaara (`f1602603`, 23.11.) ei sisällä [#182](https://github.com/ristotoivanen/Musiikin-kartta/pull/182):ta, joten sitä ei pidä käyttää.
- Portti: omistajan iPhone-koe juuri tästä PR:stä (A, B1–B7), Android-pikakoe, Range-tarkistus esikatselusta (206), savutesti julkaisun jälkeen. Peruminen: yksi revert, tallennusformaatti ei muutu.

### Vaihe 2: saavutettavuus- ja mobiilikorjaukset

- [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):stä poimitut K3, K4, K5 ja K7 ensin betaan, sitten mainiin. Ei riipu oppimisuudistuksesta.

### Vaihe 3: oppimisympäristö kokonaisuutena

- Neljä pääosiota, aihesivut, Ydinopinnot ja kertaus. Näitä ei voi mielekkäästi julkaista osissa, koska päävalikko, linkit ja generaattori ovat yhteisiä.
- Portit: [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) betassa, [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210), iOS-äänen kestävyys, laitetestit (iPhone, Android, VoiceOver), PDF uusiksi, H/B-päätös, Sointupajan osoite, Otelautaoppaan korvaaminen, [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117):n sopimuksen laajennus uusiin sivuihin, omistajan käyttäjäkoe.
- Ennen julkaisua: jäädytä beta, aja koko Chromium ja WebKit, vertaa esikatselu mainiin, merkitse palautuspiste.

### Vaihe 4: pelit

- Riffikaiku ja Ensikeikka viimeisenä tallennusten perumisriskin takia. Sointupaja ja Sävelverkko voivat kulkea vaiheen 3 mukana.

### Ei missään vaiheessa ilman uutta päätöstä

Arpeggiot [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221), M2/M3-äänipino ja Ensikeikan 10–12.
