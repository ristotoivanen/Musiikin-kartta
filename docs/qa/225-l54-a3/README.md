# #225 / L5.4: A3/S-01-äänentoistovirheen rajattu juurisyyanalyysi

**Tila 7.12.2026:** tutkimushaara `qa/225-l54-a3`, jonka pohja on `e262c60` (#249:n kärki, SIM-225). Haaraa ei yhdistetä eikä julkaista. **Tuotantokoodia ei ole muutettu.** Muutokset ovat D2-testivaljaassa (`tests/e2e/fixtures/d2-saumat.ts`, `d2-saumat-sivu.ts`) ja tässä hakemistossa.

Raportti ei ole fyysinen eikä musiikillinen hyväksyntä: ääntä ei ole kuunneltu, eikä oikeaa laitetta testattu. Kaikki äänitulokset ovat renderöidystä äänestä Linux-Chromiumissa (`--disable-audio-output`).

## 0. Tiivistelmä

| Kohta | Tulos |
| --- | --- |
| **Juurisyy** | **Osoitettu.** Valjas lataa sovellusvaihdon jälkeen uuteen kontekstiin ensimmäisen AudioWorklet-moduulinsa (`attachSeamRecorder` → `audioWorklet.addModule()`), kun soittimen palat jo soivat. Moduulin prosessorin rekisteröinti käynnistää Chromiumissa renderöintikohteen uudelleen (`NotifyWorkletIsReady` → `RestartRendering`). Jos pysäytys osuu kesken äänisäikeen renderöintisilmukan, jäljellä olevat 128 kehyksen jaksot nollataan ja kello etenee, mutta graafia ei vedetä. Kaikki soivat lähteet jäävät N × 128 kehystä kellosta jälkeen. Palan ajastettu `stop()` leikkaa sen viimeiset N × 128 kehystä, ja seuraava pala alkaa ajallaan. |
| **Luokka** | Todellinen renderöidyn äänen poikkeama, jonka **mittausinstrumentti aiheuttaa**. Kyse ei ole soittimen (#248) virheestä. Tuotantokoodi ei käytä AudioWorkletia eikä `setSinkId`:tä, ja `suspend()`/`resume()` ajetaan vain ennen soittoa (kohta 7). |
| **Toisto** | Linux-Chromium, 44,1 kHz, `r1-sovellusvaihto`, `L5_KUORMA=jank`, `SIM_RIIPPUMATON=1`, vanha valjas (`e262c60`): **3/150** (N = 1, 3, 7). Jokaisessa tapauksessa A, B1 ja B2 antavat saman tuloksen, ja pilotin numerointi on ehjä. Ikkuna on malli täsmälleen N × 128 kehystä myöhästettynä ja `stop()`-kohdassa leikattuna (jäännös ≤ 2,3e-8, Float32-tarkkuus). |
| **Alkuperäiset tapaukset** | SIM-225 (CI, Chromium 141): N = 3. L5.3: N = 4. Jäännös 2,3e-8 kummassakin. Laskettu tallennetusta raakadatasta samalla skriptillä (kohta 3.5). |
| **Korjausprototyyppi** | Vain valjas (`3ce03c4`). Jokaiseen AudioContextiin ladataan heti luonnissa prosessorin rekisteröivä AudioWorklet-moduuli. Esiehto: esilataus valmistuu ennen kontekstin ensimmäistä lähdettä, muuten testi hylätään. |
| **Ennen/jälkeen** | Vahvistamaton: ennen 3/150, jälkeen 0/150 (p = 0,12, ei yksin riittävä). Vahvistettu (renderöintikuorma) ja vuorotellen samassa valjaassa: korjaamaton 6/53, korjattu 0/53 (Fisherin tarkka testi, yksisuuntainen p = 0,013). Minimikoe raskaalla kuormalla: laukaisu 12/60, korjattu 0/60 (p = 0,0001). Kohta 5. |
| **Negatiiviset kontrollit** | (1) Korjaamaton käytös samassa valjaassa (`L54_A3_ESILATAUS=0`) toistaa A3:n. (2) Deterministinen 384 kehyksen jättämämutantti havaitaan 5/5: sama tunnusmerkki kuin luonnollisessa N = 3 -tapauksessa (A = B1 = B2 = 0,2356, 332 kehystä ennen loppua). (3) Palan loppu, jossa A3 näkyy, tarkistettiin jokaisessa testissä kaikissa haaroissa. (4) Minimikoe ilman soitinta toistaa jättämän ja sen poiston. |
| **Regressiot** | D2-saumatestit (69 testiä: saumat, raitojen tahdistus, loopit, kelaukset) läpi sekä korjatulla että vanhalla valjaalla, normaalikuormalla ja jankilla (4 × 69/69). Aloitusviive painalluksesta ensimmäiseen ajastettuun ääneen ei kasvanut: testipareittain ero mediaanissa −1,5 ms ja +0,8 ms. Uuden kontekstin luonnista ensimmäiseen palaan kului mediaanissa 5–17 ms enemmän (kohta 5.4). Allas ennallaan. Yksikkötestit 872/872, lint ja tyyppitarkistus läpi. |
| **Sivuhavainto** | L5.3:n "nauhurin kehyshyppy kaikissa" on `currentFrame`-alustuksen artefakti eikä todellinen hyppy (kohta 3.7). |
| **M-L5.2-e / M-L5.2-f2** | **Yksikkötestit havaitsevat molemmat** #248:n tarkassa puussa: e kaataa 1 testin, f2 kaataa 8 ja kontrolli 0. SIM-225:n "ei havaittu" koskee vain Firefoxin E2E-testejä, koska sen mutaatioajossa ei ollut `--vitest`-valitsinta. Regressiosuojassa kokonaisuutena ei ole aukkoa (kohta 6). |
| **Suositus A3:lle** | **GO KORJAUKSIN** (kohta 8) |

## 1. Lähtötila ja lähteet

| Tunnus | Commit / Git-puu | Käyttö |
| --- | --- | --- |
| #248 (L5.3) | `bdffcc5020519cfce2367203e2df37f0fb36dcdf` / puu `c9ab22d84837bf944a89f1f607e6b4bc6ab633d2` | Soitin ja yksikkötestit, mutaatioajo (kohta 6) |
| #249 (SIM-225) | `e262c60ea3a58e6d05397cf27a6e503df133b428` | Tutkimushaaran pohja ja "ennen"-valjas. `harjoittelija/` on sama kuin #248:ssa |
| Tutkimushaara | `qa/225-l54-a3` | Valjaan korjausprototyyppi `3ce03c4` ja tämä raportti |

**Selaimet**
- Paikallinen: Chrome for Testing 158.0.8127.88 (Linux, Playwright 1.56.1, `--mute-audio --disable-audio-output`), 4 suoritinta.
- SIM-225:n A3 syntyi CI:ssä Chromium 141.0.7390.37:llä (ubuntu-24.04).
- Chromiumin lähdekoodi luettiin tagista `141.0.7390.37`. Kohdan 3.1 mekanismi on sama myös main-haarassa (eri rivinumeroin).

**Luetut lähteet**
- `docs/qa/225-sim/README.md` ja A3-raakadata `docs/qa/225-sim/tulokset/a3-tapaus-chromium-r1-sovellusvaihto.json`
- `docs/qa/225-l53-r1-ajastus/` (README ja tallennettu ikkuna `avoin-chromium-jank-sovellusvaihto-ikkuna.json`)
- `harjoittelija/chunkPlayer.ts`, `SongJourney.tsx`, `contextClock.ts`
- `tests/e2e/song-d2-r1.spec.ts`, `tests/e2e/fixtures/d2-saumat.ts`, `d2-saumat-sivu.ts`
- SIM-225:n skriptit `a3-tayshaku.mjs` ja `mutaatiot.mjs`

## 2. Toisto Linux-Chromiumissa

Kaikissa ajoissa:
- `song-d2-r1.spec.ts`, testi `r1-sovellusvaihto 44,1 kHz`, projekti `desktop`, `--workers=1`, `L5_KUORMA=jank`, `SIM_RIIPPUMATON=1`;
- käytössä A (AudioWorklet-nauhuri), B1 (pilotin numerointi ja riippumaton rengas) ja B2 (ScriptProcessor-kaappaus).

| Haara | Valjas ja kytkimet | Testejä | A3 | Muut hylkäykset | Jättämät (kehystä) |
| --- | --- | --- | --- | --- | --- |
| Perustaso (ennen) | `e262c60` | 150 | **3** | 0 | 128, 384, 896 |
| Korjattu (jälkeen) | `3ce03c4` | 150 | **0** | 0 | – |
| Vahvistettu, korjaamaton | `3ce03c4` + `L54_A3_ESILATAUS=0` + `L54_RENDERKUORMA=160` | 53 | **6** | 0 | 128 × 3, 256 × 1, 384 × 2 |
| Vahvistettu, korjattu | `3ce03c4` + `L54_RENDERKUORMA=160` | 53 | **0** | 0 | – |

- Perustasossa oli neljäs 50 testin erä. Se pysähtyi istunnon taustatehtävien 30 minuutin aikarajaan 43 testin jälkeen (pisteraportin mukaan kaikki läpi). JSON-raporttia ei syntynyt, joten erää ei lasketa.
- Vahvistetut haarat: 10 kierrosta × (5 korjaamatonta + 5 korjattua) vuorotellen sekä savukoe 3 + 3. Renderöintikuorma on 160 HRTF-panoroijaa (äänetön haara), ja se pidentää äänisäikeen renderöintisilmukkaa.
- Samanaikaisuus: perustaso ajettiin rinnakkain vahvistetun vuorottelun kanssa. Korjattu haara ajettiin rinnakkain jatkojonon kanssa (minimikoe ja regressiot). Kummassakin oli siis kaksi Playwright-ajoa samassa koneessa.

**A3-tapaukset perustasossa (vanha valjas, ei vahvistusta)**

| Tapaus | N | Jättämä | Pahin raita | Amplitudi | Hylätty kehys | Palan loppu (`stop`) | Ennen loppua | A / B1 / B2 | Pilotin numerointi | Jäännös |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `ennen-2`, 1 | 1 | 128 kehystä = 2,90 ms | kitara | 0,2204 | 110 045 | 110 251 | 206 | 0,2204 kaikilla | 11 jaksoa, 0 poikkeavaa | 2,3e-8 |
| `ennen-2`, 2 | 3 | 384 = 8,71 ms | kitara | 0,2356 | 106 952 | 107 284 | 332 | 0,2356 kaikilla | 11 / 0 | 2,3e-8 |
| `ennen-3`, 3 | 7 | 896 = 20,32 ms | kitara | 0,2625 | 107 991 | 108 767 | 776 | 0,2625 kaikilla | 11 / 0 | 2,2e-8 |

**Vahvistetut korjaamattomat tapaukset (uusi diagnostiikka kaikille raidoille)**

| N | Tapauksia | Amplitudi | Ennen loppua | Jättämä raidoittain | Jäännös |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | 0,2204 | 206 | säestys 128, kitara 128 (laulu hiljaa) | 6e-10 / 2e-8 |
| 2 | 1 | 0,2117 | 352 | säestys 256, kitara 256 | 6e-10 / 2e-8 |
| 3 | 2 | 0,2356 | 332 | säestys 384, kitara 384 | 6e-10 / 2e-8 |

**Yhteistä kaikille tapauksille**
- **Ikkuna:** aina `ennen aukkoa`, eli palan viimeiset 1 024 kehystä ennen verkko-odotusta. Sauman jälkeinen ikkuna vastaa mallia (7,3e-9).
- **Kesto:** N × 128 kehystä (2,9–20,3 ms) puuttuu palan lopusta. Uudelleenkäynnistyksen kohdalla on lisäksi N × 128 kehyksen hiljaisuus. Nauhuri ei näe sitä, koska se kytketään vasta uudelleenkäynnistyksen jälkeen.
- **Sijainti:** sen palan loppu, joka soi `attachSeamRecorder`-kutsun aikana (aikajanalla noin 8,6 → 10,0 s).
- **Amplitudi:** 0,21–0,26 kitararaidalla. Arvo riippuu N:stä ja leikkauskohdan sisällöstä. Sama N tuottaa eri ajoissa saman amplitudin ja saman etäisyyden palan loppuun. Esimerkiksi N = 3 antaa 0,2356 ja 332 kehystä perustasossa, vahvistetussa ajossa ja SIM-225:n CI-tapauksessa.
- **Raidat:** kaikki soivat raidat jättävät saman N × 128. Raidat pysyvät siis keskenään tahdissa, ja kaikki ovat yhtä paljon kelloa jäljessä.
- **Ajoitus:** ennakot ja alivuodot ovat tavalliset (ensimmäinen ennakko 2 589–4 127 kehystä, yksi testin edellyttämä ilmoitettu alivuoto), eikä myöhäistä ajastusta ole.
- **Toistumatta jääminen ei ole korjaus.** Korjatun haaran nolla tulkitaan vain yhdessä perustason esiintyvyyden, vahvistetun vertailun ja negatiivisten kontrollien kanssa (kohta 5).

## 3. Juurisyy

### 3.1 Mekanismi (Chromium 141.0.7390.37, `third_party/blink/renderer/`)

1. `modules/webaudio/audio_worklet_global_scope.cc:185`: `registerProcessor()` kutsuu `SynchronizeProcessorInfoList()`, kun moduuli suoritetaan.
2. `audio_worklet_object_proxy.cc:45–66`:
   - Prosessoritiedot postitetaan pääsäikeelle (`TaskType::kInternalLoading`).
   - Jos moduuli ei rekisteröi prosessoria, mitään ei postiteta (rivi 48).
3. `audio_worklet_messaging_proxy.cc:63–74` → `audio_worklet.cc:35–41`: ensimmäisellä kerralla kutsutaan `NotifyWorkletIsReady()` (`worklet_started_`).
4. `base_audio_context.cc:939–975`: soivassa kontekstissa kutsutaan `RestartRendering()`, jotta renderöinti siirtyy worklet-säikeelle heti.
5. `realtime_audio_destination_handler.cc:181–186, 448–457, 378–446`: `RestartRendering()` = `StopPlatformDestination()` + `StartPlatformDestination()` pääsäikeessä.
   - Pysäytys kutsuu ensin `DisablePullingAudioGraph()` ja vasta sitten alustan `Stop()`. Lähdekoodin kommentti: kohde voi pyytää dataa vielä jonkin aikaa.
   - Käynnistys kutsuu `StartWithWorkletTaskRunner()` ja sen jälkeen `EnablePullingAudioGraph()`.
6. `realtime_audio_destination_handler.cc:199–280` (`Render`): kun veto on estetty, ulostulo nollataan (`destination_bus->Zero()`), mutta `AdvanceCurrentSampleFrame(number_of_frames)` (rivi 274) ajetaan silti. Kello etenee, mutta lähteitä ei käsitellä.
7. `platform/audio/audio_destination.cc:553–665` (`RequestRender`, silmukka rivillä 607): yksi laitekutsu renderöi useita 128 kehyksen jaksoja.
   - Linux-Chromiumissa kello etenee pääsäikeen näkökulmasta 512 kehyksen purskeina (R1-mittaus, kaikki vahvistamattomat ajot), eli yksi kutsu renderöi 4 jaksoa.
   - Jos estäminen osuu kesken silmukan, sen jäljellä olevat jaksot siirtävät kelloa ilman lähteitä.
   - Jos laite ehtii vielä seuraavaan kutsuun ennen alustan pysäytystä, jaksoja kuluu enemmän. Havaittu N = 7 on yli 4, joten se edellyttää vähintään kahta kutsua (päätelmä, ei erikseen mitattu).
8. `core/workers/worklet_module_tree_client.cc:96–99` ja `worklet.cc:150–151`: `addModule()`-lupaus ratkaistaan saman `kInternalLoading`-jonon tehtävässä, joka postitetaan moduulin suorituksen jälkeen.
   - Uudelleenkäynnistys ajetaan siksi ennen lupauksen ratkaisua.
   - Valjaan nauhuri, pilotti ja kaappaus luodaan sen jälkeen. Ne näkevät valmiiksi jättäneet lähteet mutta eivät itse uudelleenkäynnistystä.

Lähteiden alku ja loppu (`start(frame / rate)`, `stop((frame + span) / rate)`) ovat absoluuttisia kontekstin aikoja. Siksi uudelleenkäynnistyksen aikana soiva pala soi loppuun asti N × 128 kehystä myöhässä, ja sen ajastettu `stop()` leikkaa viimeiset N × 128 kehystä. Seuraava, vasta tulossa oleva pala alkaa oikeassa kehyksessä.

### 3.2 Miksi poikkeama näkyy vain ikkunassa `ennen aukkoa`

`r1-sovellusvaihto` kytkee nauhurin uuteen kontekstiin pian uuden aloituksen jälkeen, kun saman palan loppuun (10,0 s) on vielä noin 1,4 s.
- Analyysi tarkistaa vain nauhurin kytkennän jälkeiset ikkunat.
- Palan lopun ikkuna on ensimmäinen tarkistettava ikkuna, ja siinä jättämä ja leikkaus näkyvät.
- Verkko-odotuksen jälkeen alkava pala ajastetaan vasta uudelleenkäynnistyksen jälkeen, joten se on kohdallaan.

`g6` (`song-d2-saumakorjaus.spec.ts`) kytkee nauhurin samoin, ja L5.3 kirjasi sen kerran. Molemmat testit kuuluvat SIM-225:n CI-valintaan.

### 3.3 Todisteet

| Todiste | Tulos |
| --- | --- |
| Alkuperäiset tapaukset (kohta 3.5) | SIM-225 (CI, Chromium 141): N = 3. L5.3: N = 4. Jäännös 2,3e-8 kummassakin. |
| Paikallinen toisto, vanha valjas (kohta 2) | 3/150. Kaikissa sama tunnusmerkki: N × 128, leikkaus palan lopussa, A = B1 = B2. |
| Vahvistettu toisto samassa valjaassa (kohta 2) | Korjaamaton 6/53, korjattu 0/53. Jättämä on sama kaikilla soivilla raidoilla. |
| Minimikoe ilman soitinta (kohta 3.6) | `addModule()` soivassa kontekstissa raskaalla kuormalla: jättämä 5/30 (44,1 kHz) ja 7/30 (48 kHz). Moduuli ennen soittoa (kontrolli) 0/60. Esiladattuna (korjattu) 0/60. |
| Negatiivinen kontrolli (kohta 5.2) | Deterministinen 384 kehyksen jättämä tuottaa saman hylkäyksen ja amplitudin (0,2356) kuin luonnollinen N = 3. |
| Sisältö ajastus- ja analyysihetkellä | Ajastushetken kopiot palan alusta ja lopusta vastaavat erillistä vertailupurkua (`loppu.ok`, ero 0, kaikki perustason tapaukset). Analyysihetkellä puskuri on sama kuin ajastushetkellä (ero 0, ei myöhempiä käyttäjiä, kaikki vahvistetut tapaukset). Sisältö ei muuttunut. |

### 3.4 Läpikäydyt hypoteesit

| Hypoteesi | Tulos | Peruste |
| --- | --- | --- |
| AudioBufferin elinkaari, `fill` ja `copyToChannel` | **Hylätty** | Puskurin sisältö on sama ajastus- ja analyysihetkellä (ero 0). Poikkeava ikkuna on oikea sisältö ajassa siirrettynä, ei vierasta dataa. SIM-225:n tapahtumissa seuraava pala purettiin uuteen allaspaikkaan. |
| AudioBufferSourceNoden puskurit | **Hylätty** | Kaikki soivat raidat jättävät saman verran. Puskurin vaihto selittäisi vain yhden raidan, eikä se tuottaisi täsmällistä N × 128 -siirrosta. |
| Chromiumin AudioBufferin acquire-käyttäytyminen | **Ei vaikuta** | Puskuria ei kirjoiteta ajastuksen ja soiton välillä (edellinen rivi). |
| Uusi AudioContext sovellusvaihdon jälkeen | **Osa syytä** | Uusi konteksti on soiva konteksti, johon valjaan ensimmäinen worklet-moduuli ladataan. Kun moduuli ladataan ennen soittoa tai esiladataan, jättämää ei synny (minimikoe 0/60 + 0/60). |
| Vanhojen lähteiden pysäytys | **Hylätty** | Pysäytetyt lähteet ovat vanhassa, suljetussa kontekstissa. Vanhan lähteen sisältö ei selitä poikkeamaa (SIM-225, `jaannos.muut` tyhjä). |
| 44,1 kHz:n uudelleennäytteistys | **Ei syy** | Minimikoe tuottaa jättämän myös 48 kHz:llä (7/30). CI ajoi vain 44,1 kHz:n testit. 44,1 kHz:llä N × 128 kontekstikehystä ei ole kokonainen MP3-näytemäärä, joten SIM-225:n täyshaku ohitti sen (kohta 3.5). |
| Altaan uudelleenkäyttö ja ajoitus | **Hylätty** | Kuten ensimmäinen rivi. Lisäksi ennakot ovat tavalliset, eikä kilpailutilannetta ole. |
| Mittausvirhe | **Hylätty** (kuten SIM-225) | A, B1 ja B2 antavat saman tuloksen. Pilotti alkaa uudelleenkäynnistyksen jälkeen ja numeroi todellisen kellon. |
| **Valjaan `addModule()` soivassa kontekstissa** | **Juurisyy** | Kohdat 3.1, 3.3 ja 5 |

### 3.5 Miksi aiemmat haut eivät löytäneet syytä

`skriptit/yhteenveto.py --alkuperaiset` laskee tallennetuista ikkunoista (tulos `tulokset/alkuperaiset-tapaukset.json`):
- **SIM-225:n tapaus:** paras siirros 384 (3 × 128), jäännös 2,31e-8, leikkaus kehyksessä 107 800, hylätty kehys 332 ennen sitä.
- **L5.3:n ikkuna:**
  - ilman `stop()`-leikkauksen mallia paras siirros on 9 ja jäännös 0,075, joten mikään siirros ei selitä ikkunaa;
  - kun leikkaus mallinnetaan palan loppuun (`from` + 1 024, valjaan ikkunamäärittelyn mukaan), siirros on 512 (4 × 128) ja jäännös 2,31e-8.
- **SIM-225:n täyshaku** (`a3-tayshaku.mjs`) siirsi vertailua kokonaisina MP3-näytteinä samassa interpolointivaiheessa. 44,1 kHz:llä N × 128 kontekstikehystä on N × 139,32 MP3-näytettä, joten oikea siirros jäi haun ulkopuolelle. Haku ei myöskään mallintanut leikkausta.

### 3.6 Minimikoe (`skriptit/minimikoe/`, ilman soitinta ja sovellusta)

Lähde A soittaa ramppia (arvo = lukukohta + 1). Kokeen kulku:
1. AudioWorklet-moduuli ladataan, kun A jo soi.
2. Nauhuri ja kontekstin taajuinen pilotti B luodaan.
3. A:n jättämä lasketaan pilotin antamasta kehysnumeroinnista.

Tilat:
- `laukaisu`: moduuli ladataan A:n soidessa.
- `kontrolli`: moduuli ladataan ennen A:n alkua.
- `korjattu`: prosessorin rekisteröivä esilatausmoduuli ladataan heti kontekstin luonnissa, ja nauhurin moduuli ladataan A:n soidessa kuten laukaisutilassa.

Kaikissa jank 40/100 ms. Renderöintikuorma on HRTF-panoroijien määrä.

| Kuorma | Taajuus | Laukaisu | Kontrolli | Korjattu | Esilataus ennen A:ta (korjattu) |
| --- | --- | --- | --- | --- | --- |
| 160 | 44 100 | 5/30 (128 × 2, 256 × 3) | 0/30 | 0/30 | 30/30 |
| 160 | 48 000 | 7/30 (128 × 2, 256 × 2, 384 × 3) | 0/30 | 0/30 | 30/30 |
| 48 | 44 100 | 1/20 (256) | 0/20 | 0/20 | 20/20 |
| 48 | 48 000 | 1/20 (256) | 0/20 | 0/20 | 20/20 |
| 0 | 44 100 | 0/20 | 0/20 | 0/20 | 10/20 |
| 0 | 48 000 | 0/20 | 0/20 | 0/20 | 10/20 |

- Todennäköisyys kasvaa renderöintisilmukan keston mukana, mikä on kilpatilan tunnusmerkki.
- Korjattu tila mittaa korjausta vain silloin, kun esilataus valmistui ennen A:n alkua. Raskaalla kuormalla näin kävi kaikissa kokeissa. Ilman kuormaa vain puolessa, mutta silloin myös laukaisu antoi 0.
- Raakatulokset: `tulokset/minimikoe-kuorma160.txt`, `minimikoe-kuorma48.txt`, `minimikoe-kuorma0.txt`.

### 3.7 Sivuhavainto: nauhurin kehyshyppy

Laukaisutilassa nauhuri kirjasi `currentFrame`-hypyn useimmissa kokeissa (raskas kuorma 25/30 ja 26/30, ilman kuormaa 12/20 ja 7/20). Kontrolli- ja korjatussa tilassa hyppyjä ei ollut.
- Hyppy on aina ensimmäisen ja toisen `process()`-kutsun välissä (384–2 176 kehystä).
- A:n rampin askel samojen jaksojen välillä on 128,000 kehystä, joten ääni ei hypännyt.
- Ensimmäinen `process()` näkee globaalin näkyvyysalueen luontihetken kehyksen:
  - `audio_worklet_object_proxy.cc:41` asettaa `SetCurrentFrame(context_sample_frame_at_construction_)`;
  - `base_audio_context.cc:976–991` päivittää arvon vain worklet-säikeellä ja vain, jos graafin lukko saadaan (`TryLock`).
- Sama `TryLock` selittää SIM-225:n havainnot, joissa `currentFrame` jäi 1–2 jaksoa pilotista.
- L5.3:n nauhuri oli kontekstin ensimmäinen worklet, joten se kirjasi hypyn. SIM-225:n nauhuri luotiin myöhemmin, joten se ei kirjannut.
- Hyppy ei aiheuta A3:a, mutta sillä on sama alkulähde: ensimmäinen worklet-moduuli soivassa kontekstissa.

### 3.8 Instrumentoinnin vaikutus esiintymiseen

- **Laukaisija:** instrumentti itse (`addModule()` soiton aikana). Kun sama moduuli ladataan ennen lähteiden aloitusta tai esilataus tehdään kontekstin luonnissa, jättämää ei synny.
- **Todennäköisyys:** riippuu siitä, osuuko pääsäikeen uudelleenkäynnistys äänisäikeen renderöintisilmukkaan. Renderöintikuorma pidentää silmukkaa: minimikokeessa 0/40 ilman kuormaa, 2/40 kuormalla 48 ja 12/60 kuormalla 160. Oikeassa testissä 3/150 (2 %) ilman lisäkuormaa ja 6/53 (11 %) kuormalla 160. Suoritinkilpailu todennäköisesti vaikuttaa myös, mutta sitä ei mitattu erikseen.
- **Valjaan muut kuormat:** jank, mikrotehtävien kopiot sekä SIM-225:n pilotti ja kaappaus eivät ole laukaisijoita. B1 ja B2 luodaan uudelleenkäynnistyksen jälkeen.
- **Valjaan versiot:** SIM-225:n valjas (kaksi `addModule()`-kutsua ja offline-kalibrointi) ei muuta itse uudelleenkäynnistystä. Se muuttaa vain sen, näkeekö nauhuri `currentFrame`-artefaktin (kohta 3.7).

## 4. Korjausprototyyppi (vain valjas, `3ce03c4`)

`tests/e2e/fixtures/d2-saumat.ts`, `installSeamProbe`:
- `window.AudioContext` korvataan aliluokalla. Sen konstruktori kutsuu heti `audioWorklet.addModule()` moduulille, joka rekisteröi tyhjän prosessorin (`l54-esilataus`).
  - Prosessorin rekisteröinti on välttämätön: ilman sitä Chromium ei käynnistä renderöintiä uudelleen (kohta 3.1, vaihe 2), ja uudelleenkäynnistys siirtyisi taas nauhurin kohdalle.
- Uudelleenkäynnistys tapahtuu ennen kuin soitin ajastaa yhtään lähdettä. Nauhurin myöhempi `addModule()` käyttää samaa globaalia näkyvyysaluetta eikä käynnistä mitään uudelleen (`worklet_started_`).
- **Esiehto** (`attachSeamRecorder`): esilatauksen on oltava valmis, eikä kontekstissa saa olla yhtään `start()`-kutsua ennen sen valmistumista. Muuten testi hylätään viestillä `L5.4-esiehto`. Uudelleenkäynnistys ajetaan pääsäikeessä ennen lupauksen ratkaisua (kohta 3.1, vaihe 8), joten ehto on riittävä.
- **Tutkimuskytkimet** (`d2-saumat-sivu.ts`, `withLoad`):
  - `L54_A3_ESILATAUS=0` palauttaa vanhan käytöksen;
  - `L54_RENDERKUORMA=n` lisää n äänetöntä HRTF-panoroijaa;
  - `L54_A3_MUTANTTI=kehykset` siirtää lähteiden `start()`-ajan annetun määrän myöhemmäksi, mutta analyysi saa alkuperäisen ajan, joten seurauksena on deterministinen jättämä. Kytkin koskee vain sivun toista ja myöhempiä reaaliaikaisia konteksteja ennen nauhurin kytkentää, ei offline-vertailumalleja eikä kalibrointia.
- **Diagnostiikka** hylätylle ikkunalle (ajetaan vasta hylkäyksen jälkeen, ei vaikuta hyväksyntään):
  - `worstInfo.jattama`: raitakohtainen kokonaislukujättämä −256…4 096, `stop()`-leikkaus mallinnettuna;
  - `worstInfo.sisaltoAnalyysissa`: puskurin sisältö analyysihetkellä verrattuna ajastushetken kopioon;
  - `l54`: esilatauksen tila ja kontekstin lähteet.

**Ei muutettu:** hyväksyntärajat (`TOLERANCE` 1e-4, `RENDER_TOLERANCE` 1e-6), analyysi-ikkunat, hylkäyslogiikka, soitin, testien kulku ja ajoitukset. `git diff e262c60 3ce03c4 -- harjoittelija/ functions/` on tyhjä.

Rajaus: esilataus muuttaa testiolosuhdetta niin, että renderöinti on worklet-säikeellä koko kontekstin ajan eikä vasta nauhurin kytkennästä alkaen. Mitattava osuus oli worklet-säikeellä jo ennen korjausta. R1-olot verrataan kohdassa 5.6.

## 5. Varmennus

### 5.1 Ennen ja jälkeen

| Vertailu | Ennen | Jälkeen | Yksisuuntainen Fisher |
| --- | --- | --- | --- |
| Vahvistamaton (`e262c60` vs. `3ce03c4`) | 3/150 | 0/150 | 0,12 |
| Vahvistettu, vuorotellen samassa valjaassa (10 kierrosta) | 5/50 | 0/50 | 0,028 |
| Vahvistettu + savukoe | 6/53 | 0/53 | 0,013 |
| Minimikoe, raskas kuorma (laukaisu vs. korjattu) | 12/60 | 0/60 | 0,0001 |

- Vahvistamaton vertailu ei yksin riitä: perustason 2 %:n esiintyvyydellä 150 testin nolla on mahdollinen myös ilman vaikutusta (p ≈ 0,12).
- Korjauksen näyttö on yhdistelmä:
  - lähdekoodista johdettu mekanismi: vain ensimmäinen rekisteröinti käynnistää uudelleen, ja esilatauksessa se tapahtuu ennen yhtään lähdettä;
  - minimikoe;
  - vahvistettu vuorottelu samassa valjaassa;
  - esiehdon toteutuminen jokaisessa korjatussa testissä (`r1-sovellusvaihto` 203/203 ja regressio 136/136: lähteitä ennen esilatausta 0, esilataus valmis 14–136 ms luonnista).

### 5.2 Negatiiviset kontrollit

1. **Korjaamaton käytös samassa valjaassa** (`L54_A3_ESILATAUS=0`): 6/53. Korjattu valjas havaitsee A3:n, kun esilataus on pois. Nolla ei siis johdu rikkinäisestä havaitsimesta.
2. **Deterministinen mutantti** (`L54_A3_MUTANTTI=384`, korjattu valjas, jank, `SIM_RIIPPUMATON=1`, 5 ajoa): **5/5 hylätty**, ja luokittelija tunnisti kaikki A3-tunnusmerkiksi.
   - jättämä 384 säestyksellä ja kitaralla (laulu hiljaa), jäännös 6e-10 / 2e-8;
   - A = B1 = B2 = 0,2356, hylätty kehys 332 ennen palan loppua, pilotin numerointi ehjä (11 jaksoa, 0 poikkeavaa);
   - sama kuin luonnollinen N = 3 perustasossa ja vahvistetussa ajossa sekä SIM-225:n CI-tapaus (0,2356, 332 kehystä).
   - Mutantti siis toistaa A3:n tunnusmerkin, ja valjas, riippumattomat menetelmät ja luokittelija havaitsevat sen.
3. **Havaitsimen kattavuus:** A3:n ikkuna `ennen aukkoa` tarkistettiin jokaisessa testissä kaikissa haaroissa: 3 840 näytettä eli 1 280 kehystä × 3 raitaa (`ennenAukkoaVerrattu`). Poikkeus on yksi korjatun haaran testi, jossa purku ehti ja sauma oli saumaton. Siinä palan loppu tarkistettiin sauman ikkunassa (6 144 näytettä, poikkeama 2,3e-8).
4. **Minimikoe:** laukaisu tuottaa jättämän, ja kontrolli ja korjattu eivät (kohta 3.6).

### 5.3 Raitojen tahdistus, saumat, loopit ja kelaukset

D2-saumatestit `song-d2-r1.spec.ts`, `song-d2-saumakorjaus.spec.ts` ja `song-d2-saumat.spec.ts`, 69 testiä, `desktop`, 48 ja 44,1 kHz. Kattavuus:
- saumat 10 ja 20 s kaikilla raidoilla (`a+b`), raitojen kytkentä sauman yli (`f`);
- kelaukset (`c`, `d`, `g1`–`g3`, `g7`, `g8`, `r1-kelaukset`);
- loopin raja (`g4`, R1:n loopin alun muunnelmat) ja kappaleen loppu (`g5`);
- renderöity ääni tarkistetaan kaikilta raidoilta, joten raitojen välinen siirtymä hylätään.

| Ajo | Valjas | Kuorma | Testejä | Läpi | Hylätty | Kesto |
| --- | --- | --- | --- | --- | --- | --- |
| `reg-ennen-normaali` | `e262c60` | – | 69 | 69 | 0 | 7,5 min |
| `reg-jalkeen-normaali` | `3ce03c4` | – | 69 | 69 | 0 | 7,7 min |
| `reg-ennen-jank` | `e262c60` | jank + `SIM_RIIPPUMATON=1` | 69 | 69 | 0 | 9,2 min |
| `reg-jalkeen-jank` | `3ce03c4` | jank + `SIM_RIIPPUMATON=1` | 69 | 69 | 0 | 9,4 min |

- Uusintoja ei ole (`retries` 0), joten läpi tarkoittaa ensimmäisellä yrityksellä läpi.
- Korjatulla valjaalla esilataus valmistui ennen ensimmäistä lähdettä jokaisessa testissä, jossa sen tila kirjataan: 136/136. Vanhan varasoittimen testi (2 ajoa) ei tee sauma-analyysiä, joten siitä tilaa ei kirjata.
- Testikohtaiset tilat: `tulokset/testit.json`.

### 5.4 Muisti ja aloitusviive

- **Tuotanto:** ei muutosta, koska tuotantokoodia ei muutettu.
- **Valjas:**
  - Allas `allasTavut`: `r1-sovellusvaihto`-ajoissa 23 040 000 tavua jokaisessa testissä kaikissa haaroissa. Regressioajoissa 23 040 000–46 080 000 tavua, samoin molemmilla valjailla.
  - Esilataus valmistui 14–136 ms kontekstin luonnista, rinnakkain purun kanssa.
  - Uuden kontekstin luonnista ensimmäisen palan aloitukseen (kontekstin kehyksinä, 44,1 kHz), kvartiilit:
    - vahvistamaton: ennen 729 / 782 / 800 ms, jälkeen 773 / 799 / 819 ms. Haaroja ei ajettu vuorotellen, ja rinnakkaiskuorma oli eri;
    - vuorotellen samoissa oloissa: ennen 760 / 793 / 830 ms, jälkeen 776 / 798 / 853 ms.
    - Mediaani kasvoi 5–17 ms. Todennäköinen syy on esilatauksen worklet-säikeen käynnistys ja renderöinnin uudelleenkäynnistys luonnissa samaan aikaan kuin ensimmäinen purku. Syytä ei eroteltu erikseen. Vaikutus koskee vain testivaljasta.
  - Aloitusviive regressioajoissa (painalluksesta tai kelauksesta ensimmäisen lähteen ajastettuun alkuun, 24 testiparia):
    - normaalikuorma: mediaani 76,4 → 74,2 ms, parikohtainen ero mediaanissa −1,5 ms (kvartiilit −8,2 / +3,8 ms);
    - jank: mediaani 77,6 → 85,8 ms, parikohtainen ero mediaanissa +0,8 ms (kvartiilit −8,3 / +11,9 ms).
    - Systemaattista kasvua ei ole. Suurimmat yksittäiset erot (−102…+92 ms) ovat molempiin suuntiin tahallisesti viivästetyissä testeissä (hidas purku, sovellusvaihto, verkkovirhe).
  - Testin kesto (mediaani): vahvistamaton 8,32 → 8,43 s, vuoroteltu 8,83 → 8,80 s.
  - AudioWorkletin globaali näkyvyysalue oli kummassakin kontekstissa jo ennen korjausta, koska nauhuri ladataan molempiin: ensimmäiseen `warmUp`-vaiheessa tauolla (ei soivia lähteitä) ja uuteen soiton aikana. Korjaus siirtää alueen luonnin kontekstin luontiin ja lisää siihen yhden tyhjän prosessorirekisteröinnin.

### 5.5 L5-, L5.2- ja L5.3-korjausten säilyminen

- `git diff e262c60 3ce03c4 -- harjoittelija/ functions/` on tyhjä: soittimen korjaukset ovat ennallaan.
- Yksikkötestit (Vitest) tutkimushaarassa: 872/872 läpi, mukana L5.2:n ja L5.3:n R1-A-testit. `npm run lint` ja `npm run typecheck` läpi.
- E2E-regressio: kohta 5.3.
- Hyväksyntärajat, ikkunat ja hylkäyslogiikka ennallaan (kohta 4).

### 5.6 R1-olot haaroittain (`r1-tulos.json`)

| Haara | Kello | Purske (kehystä) | Ilmoitetut alivuodot | Ensimmäinen ennakko, kehystä (min / mediaani / max) | Aukko odotuksessa, kehystä (mediaani) |
| --- | --- | --- | --- | --- | --- |
| Perustaso (ennen) | suora 150/150 | 512 × 150 | 1 jokaisessa testissä | 2 589 / 2 663 / 4 382 | 4 068 |
| Korjattu (jälkeen) | suora 150/150 | 512 × 149, 896 × 1 | 1 × 149, 0 × 1 (saumaton) | 2 589 / 2 590 / 3 998 | 3 793 |
| Vahvistettu, korjaamaton | suora 53/53 | 128 × 1, 256 × 27, 384 × 11, 512 × 14 | 1 jokaisessa testissä | 2 333 / 2 462 / 2 974 | 3 847 |
| Vahvistettu, korjattu | suora 53/53 | 256 × 31, 384 × 10, 512 × 12 | 1 jokaisessa testissä | 2 205 / 2 487 / 3 102 | 3 492 |

Kello oli kaikissa testeissä suora. Ilman lisäkuormaa purske oli 512 kehystä kaikissa testeissä yhtä lukuun ottamatta (korjattu haara, 896). Renderöintikuormalla purske vaihteli 128–512 kehyksen välillä samalla tavalla molemmissa vuorotelluissa haaroissa. Yhdessä korjatun haaran testissä purku ehti ennen saumaa, joten sauma oli saumaton. R1-testi sallii tämän, ja renderöity ääni vastasi mallia (2,3e-8).

## 6. Täydentävä: M-L5.2-e ja M-L5.2-f2

**Kysymys:** SIM-225 (CI 47757478605) kirjasi molemmat havaitsematta jääneiksi ("kattavuusaukko", S-04).

**Ajo:** `docs/qa/225-sim/skriptit/mutaatiot.mjs --vitest` (`VAIN_YKSIKKO=1`) #248:n tarkassa puussa (`bdffcc50`, puu `c9ab22d8`) erillisessä työpuussa. Skripti tekee saman lähdemuutoksen ja käännöksen kuin SIM-225:n ajo ja ajaa `tests/chunkPlayer.test.ts`:n (70 testiä). Tulos: `tulokset/mutaatiot-yksikko.json`.

| Mutantti | Yksikkötestit | Kaatuneet / 70 |
| --- | --- | --- |
| kontrolli | läpi | 0 |
| M-L5.2-e (kellon viiveen kompensointi pois) | **havaittu** | 1: "kontekstin kello jäi purun aikana jälkeen (Firefox): tuore aloitus siirtyy viiveen verran, muuten ei" |
| M-L5.2-f2 (tuoreen kellon odotus pois lajin mittauksen jälkeen) | **havaittu** | 8, muun muassa "tilannekuvakello: jatkopala alle rajan … on ilmoitettu alivuoto, rajan yli saumaton" ja "vanhentunut havainto ei kelpaa … → odotetaan tuore kello" |
| M-L5.2-f (vertailu) | havaittu | 12 |

**Johtopäätös: regressiosuojassa kokonaisuutena ei ole kattavuusaukkoa.**
- Molemmille mutanteille on kohdennettu, deterministinen yksikkötesti väärennetyllä kellolla.
- SIM-225:n mutaatioajo ajoi vain Playwright-testit (`--specs …`, ei `--vitest`), joten tulos "ei havaittu" koskee vain Firefoxin E2E-tasoa.
- Uutta testiä ei lisätty, koska olemassa olevat testit kattavat käytöksen.

**Miksi E2E-taso ei havaitse niitä.** Selitys on johdettu koodista, eikä sitä ole mitattu Firefoxilla: tässä ympäristössä ei ole Firefoxia, eikä CI-artefakteja saatu verkkorajauksen vuoksi.
- **M-L5.2-e:** tuore aloitus ajastetaan kohtaan `clock + lag + max(START_LEAD + step, lateLimit / rate)`.
  - Tilannekuvakellon `lateLimit` sisältää 3 × päivitysvälin ja havainnon vanhenemisen. Voimassa olevalla havainnolla vanheneminen on `gap + (now − wall)`, mikä kattaa kellon jäljen purun aikana.
  - Ilman `lag`-termiä ennakko on yhä vähintään raja, joten myöhästynyttä aloitusta ei synny. Ero näkyy vain aloituksen tarkassa kehyksessä, jota E2E ei vertaa.
  - Kyse on turvallisuuden kannalta päällekkäisestä marginaalista, ei ekvivalentista mutantista: yksikkötesti havaitsee eron.
- **M-L5.2-f2:** lajin mittauksen jälkeen tuoretta kelloa ei odoteta. Silloin `lateLimit` käyttää varovaista oletusta (`stale` = 100 ms ja `step` = 25 ms, jos havainto ei ole voimassa).
  - Saumaa lähellä oleva pala päätetään alivuodoksi tai ajastetaan pidemmällä ennakolla.
  - Tuloksena voi olla tarpeeton ilmoitettu alivuoto, mutta ei hiljaista äänivirhettä, ja E2E-testit sallivat ilmoitetut alivuodot.
- Mahdollinen jatkotesti (omistajan päätös, ei tehty): Firefoxin E2E-testi, joka rajaa tarpeettomien alivuotojen määrän saumaa lähellä, kun kellon laji on mitattu.

## 7. Rajaukset, riskit ja avoimet kohdat

**Ei estävät**
- Korjaus on todennettu paikallisesti Chromium 158:lla. Chromium 141:n (CI) mekanismi on lähdekoodissa sama, mutta korjattua valjasta ei ole ajettu CI:ssä.
- WebKit ja Firefox: esilataus muuttaa myös niiden testiolosuhdetta (worklet heti luonnissa), eikä sitä testattu niillä. Niiden lähdekoodia ei tarkistettu vastaavan uudelleenkäynnistyksen varalta.
- `g6` on samassa asemassa kuin `r1-sovellusvaihto` (kohta 3.2) ja korjautuu samalla muutoksella. Sitä ei toistettu erikseen satoja kertoja, vaan ainoastaan regressioajoissa.

**Jäännösriski tuotannossa (ei tutkittu laitteella)**
- Chromium pysäyttää kohteen samalla `StopRendering`-polulla myös kontekstin keskeytyksessä ja `setSinkId`:ssä (main-haara: `audio_context.cc:2378` `StartContextInterruption`, `:1020` piilotetun kehyksen keskeytys asetuksen takana, `:2077` `NotifySetSinkIdBegins`).
- Jos keskeytys alkaa kesken soiton, soiva pala voi samalla tavalla jäädä N × 128 kehystä jälkeen ja leikkautua lopustaan (valjaassa havaittu enintään 20 ms).
- Sovellus ei käytä `setSinkId`:tä. Kellon palautus (`recoverContext`: `suspend()` + `resume()`) ajetaan Soita-painalluksesta ennen soiton aloitusta (`SongJourney.tsx`).
- Vaikutus olisi lyhyt hyppy palan lopussa keskeytyksen jälkeen. Tätä ei ole havaittu eikä testattu.

**Fyysiset kokeet:** ennallaan. A3 ei muuta SIM-225:n fyysisen pöytäkirjan vaatimuksia.

## 8. Suositus

**A3: GO KORJAUKSIN.**

Juurisyy on osoitettu, ja se on mittausinstrumentin aiheuttama. Soittimessa (#248) ei ole A3:a selittävää virhettä, eikä soitinta tarvitse korjata. A3 ei ole soittimen virheenä #248:n integraation este.

Ehdot ennen kuin `r1-sovellusvaihto` ja `g6` ovat Chromiumissa pakollisia:
1. Omistaja päättää, otetaanko valjaan esilataus ja esiehto (`3ce03c4`, `d2-saumat.ts`) #248:n/#249:n testeihin. Tämä on erillinen rajattu tehtävä; muutosta ei ole tehty niiden haaroihin.
2. Korjattu valjas ajetaan CI:ssä (Chromium 141): `r1-sovellusvaihto` + `g6`, 44,1 kHz, jank, `SIM_RIIPPUMATON=1`, vähintään 150 + 150 ennen ja jälkeen. Mukaan vahvistettu vuorottelu (`L54_RENDERKUORMA=160`) ja mutanttikontrolli.
3. Jos valjasta ei korjata, A3-tyyppinen hylkäys luokitellaan instrumentin aiheuttamaksi vain, jos `jattama` on sama N × 128 kaikilla soivilla raidoilla ja jäännös on Float32-tasolla. Muu hylkäys tutkitaan normaalisti.

S-01:n luokitus muuttuu: "todellinen äänipoikkeama, juurisyy auki" → "todellinen renderöity poikkeama, mittausvaljaan aiheuttama (Chromiumin renderöintikohteen uudelleenkäynnistys AudioWorkletin ensimmäisessä prosessorirekisteröinnissä)".

## 9. Toistettavuus

Ympäristö: Linux, Chromium `/opt/pw-browsers/chromium`. Paikallisissa työpuissa portti muutettiin (8766–8768), jotta ajot voivat olla rinnakkain. Muutosta ei ole commitoitu.

```bash
# A3-toisto (vanha valjas: tarkista e262c60; korjattu: 3ce03c4)
PLAYWRIGHT_CHROME_EXECUTABLE=/opt/pw-browsers/chromium L5_KUORMA=jank SIM_RIIPPUMATON=1 \
  npx playwright test -c playwright.config.ts tests/e2e/song-d2-r1.spec.ts --project=desktop \
  -g "r1-sovellusvaihto 44,1" --workers=1 --repeat-each=50 --reporter=dot,json
# Korjaamaton käytös samassa valjaassa: L54_A3_ESILATAUS=0. Vahvistus: L54_RENDERKUORMA=160. Mutantti: L54_A3_MUTANTTI=384.

# Yhteenveto ja hylättyjen testien tiiviit tietueet
python3 -I docs/qa/225-l54-a3/skriptit/yhteenveto.py ennen='ajot/ennen-*.json' jalkeen='ajot/jalkeen-*.json' \
  --json yhteenveto.json --testit testit.json --poimi tapaukset
python3 -I docs/qa/225-l54-a3/skriptit/yhteenveto.py --alkuperaiset \
  docs/qa/225-sim/tulokset/a3-tapaus-chromium-r1-sovellusvaihto.json \
  docs/qa/225-l53-r1-ajastus/avoin-chromium-jank-sovellusvaihto-ikkuna.json

# Regressio (69 testiä); vanha valjas e262c60, korjattu 3ce03c4; jank-ajossa L5_KUORMA=jank SIM_RIIPPUMATON=1
PLAYWRIGHT_CHROME_EXECUTABLE=/opt/pw-browsers/chromium npx playwright test -c playwright.config.ts \
  tests/e2e/song-d2-r1.spec.ts tests/e2e/song-d2-saumakorjaus.spec.ts tests/e2e/song-d2-saumat.spec.ts \
  --project=desktop --workers=1 --reporter=dot,json

# Minimikoe: palvelin hakemistossa skriptit/minimikoe (python3 -m http.server 8791 --bind 127.0.0.1)
PLAYWRIGHT_CHROME_EXECUTABLE=/opt/pw-browsers/chromium node docs/qa/225-l54-a3/skriptit/minimikoe/koe.mjs \
  http://127.0.0.1:8791/index.html 30 44100,48000 laukaisu,kontrolli,korjattu 1 160

# M-L5.2-e/f2 yksikkötesteillä (erillinen työpuu #248:n tarkasta puusta)
VAIN_YKSIKKO=1 node docs/qa/225-sim/skriptit/mutaatiot.mjs <työpuu> <tulos> --vitest kontrolli M-L5.2-e M-L5.2-f2 M-L5.2-f
```

**Tulokset** (`tulokset/`)
- `yhteenveto.json`: kaikkien ajojen yhteenveto (testimäärät, A3-tapaukset, R1-olot, allas, aloitus, esilataus, havaitsimen kattavuus). Luokittelija merkitsee myös mutantin tapaukset A3:ksi, koska niillä on sama tunnusmerkki;
- `tapaukset/`: luonnollisten A3-tapausten (3 + 6) ja yhden mutanttitapauksen tiiviit tietueet (näytetaulukot 9 merkitsevällä numerolla, Float32-arvot säilyvät tarkasti);
- `alkuperaiset-tapaukset.json`;
- `minimikoe-kuorma*.txt`;
- `mutaatiot-yksikko.json`;
- `testit.json`: jokaisen testin nimi, tila ja kesto ajoittain.
