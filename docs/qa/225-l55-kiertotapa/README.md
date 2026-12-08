# #225 / L5.5 – P2b: sovellustason kiertotavan QA-prototyyppi

**Tila:** kesken. Tämä tiedosto täydentyy vaiheittain, ja jokaisen vaiheen ennakkokirjaus tehdään ennen sen CI-ajoa.

**Rajaus:**

- QA-haara `qa/225-l55-kiertotapa`. Lähtö on L5:n lopullinen ehdokas `042f78f529ec8a850796997f2b95ea9298c647ed`.
- Itse tuotantoehdokasta (haara `qa/225-l5-lopullinen-ehdokas`) ei muuteta.
- Mitään ei yhdistetä eikä julkaista. Prototyyppi ei ole tuotantoehdotus ilman erillistä päätöstä.

## 1. Lähtökohta

- **H-GC** (`docs/qa/225-l55-webkit-a2/README.md`, kohta 6.1, haarassa `qa/225-l55-webkit-a2`): pudotus edellyttää,
  että soivan `AudioBufferSourceNode`n JS-kääre on roskienkeruun kannalta elossa. Kääreen pitää elossa JS-viite tai
  ended-kuuntelija.
- **Ehdokkaan 042f78f5 soitin** (`harjoittelija/chunkPlayer.ts`) pitää jokaisen soivan lähteen viitteen
  (`Scheduled.sources`). Lisäksi raidan 0 lähteellä on ended-kuuntelija (`sources[0].onended → finished()`). Pysäytys
  (`stopItem`, `discardSources`) on `stop()` + `disconnect()`.
- **Kiertotavan ajatus:** soivaan lähteeseen ei jää viitettä eikä kuuntelijaa. Pysäytys ja päättymisen havaitseminen
  hoidetaan muiden solmujen kautta. WebKitin lähdekoodin mukaan vain `AudioBufferSourceNode`lla on
  `JSCustomMarkFunction`, joka ottaa `processLock`in. `GainNode`lla ja `ConstantSourceNode`lla sitä ei ole, eikä
  niiden `process()` lukitse.
- **Toimeksiannon varoitus:** viitteiden ja kuuntelijoiden poistamista ei oleteta turvalliseksi. Ensin mitataan, miten
  lähteet vapautuvat.

## 2. Vaihe 1: lähteiden vapautuminen pysäytystavoittain (kirjattu ennen ajoa)

**Kysymys:** millä pysäytystavalla lähde saavuttaa päättyneen tilan kussakin moottorissa?

WebKit 7624.1.3:

- `AudioScheduledSourceNode::finish()` kutsuu `sourceNodeDidFinishPlayback()`-funktiota ja lähettää ended-tapahtuman.
- `sourceNodeWillBeginPlayback()` lisää soivan lähteen listaan `m_referencedSourceNodes`.
- Lista tyhjennetään päättyneistä (`derefFinishedSourceNodes`). Päättymättömät vapautuvat vasta kontekstin sulkeutuessa
  (`derefUnfinishedSourceNodes`).

Jos ended ei tule, lähde jää siis kontekstin viitteeksi. Lähdekoodin perusteella WebKit 26.0 ei käsittele lähdettä,
joka ei ole kytkettynä vedettyyn graafiin. WebKitin main (2026-12) korjaa tämän. Ennuste on siksi, että irrotettu
lähde ei päädy finish()-kutsuun ennen kontekstin sulkemista.

**Koe:** `vapautuminen/index.html`, kuljetin `vapautuminen/aja.mjs` ja työnkulku
`.github/workflows/qa-225-l55-vapautuminen.yml`.

- Reaaliaikainen `AudioContext` käynnistetään napsautuksesta.
- Kierroksia on 3. Kierroksella on 20 yksikköä kuviota kohti, eli kuviota kohti yksiköitä on yhteensä 60.
- Lähde alkaa hetkellä t0, ja ajastettu `stop()` on t0 + 1,5 s. Toimenpide tehdään soiton aikana hetkellä
  t0 + 0,5 s. Ended-tapahtumia seurataan 2,5 s ajastetun lopun jälkeen.
- Ended-kuuntelija on mittauksen vuoksi kaikissa kuvioissa. Se ei vaikuta siihen, vedetäänkö solmua graafissa.

| Kuvio | Toimenpide |
| --- | --- |
| N | ei toimenpidettä, normaali päättyminen |
| S | `stop()`, kytkentä säilyy |
| B | `stop()` + `disconnect()` (ehdokkaan 042f78f5 tapa) |
| BL | `stop()`, `disconnect()` 100 ms myöhemmin |
| D | `disconnect()`, ajastettu `stop()` säilyy |
| GD | lähde → portti (`GainNode`) → väylä; portti irti |
| GS | kuten GD, mutta portti kytketään hiljaiseen nieluun (vahvistus 0 → kohde) |
| G0 | portin vahvistus 0, kytkentä säilyy |
| CN, CU, CS | `ConstantSourceNode` (offset 0): väylään kytkettynä normaali loppu, kytkemättä, väylään kytkettynä `stop()` |
| CG | lähde ja `ConstantSourceNode` samassa portissa; portti irti |

**Ennuste WebKit 26.0:lle (lähdekoodista):**

- ended tulee kaikille kuvioissa N, S, BL, GS, G0, CN ja CS.
- ended ei tule kuvioissa B, D, GD, CU ja CG.
- Chromium ja Firefox: ei ennustetta. Paikallinen savutesti Chromium 141:llä, 10 × 2 yksikköä: ended tuli kaikille
  kuvioille, myös irrotetuille ja kytkemättömälle.

**Päätössäännöt prototyypille:**

1. Kiertotavan ennenaikainen pysäytys (`stopItem`) valitaan vain kuvioista, joissa ended tuli kaikille 60 yksikölle
   WebKit macOS:ssä, Chromiumissa ja Firefoxissa.
   - Jos GD täyttää ehdon, valitaan GD (ei mykistettyä jälkikäsittelyä).
   - Muuten valitaan G0 tai GS (lähde soi mykistettynä ajastettuun loppuunsa).
2. Päättymisen havaitsija (`ConstantSourceNode`) kytketään niin, että kuvion CN tai CS ehto (ended kaikille) täyttyy.
3. **Ehdokkaan oma tapa:** jos B jää WebKitissä ilman ended-tapahtumaa, se kirjataan ehdokkaan 042f78f5
   todennäköiseksi lähdevuodoksi tauon ja kelauksen yhteydessä.
   - Vuoto on olemassa oleva ominaisuus, ei kiertotavan aiheuttama.
   - Vakavuus arvioidaan erikseen. Kontekstin sulkeminen vapauttaa lähteet, mutta ehdokas säilyttää altaan ja
     kontekstin versionvaihdossa.
   - Jos BL täyttää ehdon, se kirjataan mahdolliseksi korjaukseksi. Toteutusta ei tehdä tässä tehtävässä.

### 2.1 Tulokset: ajot 1 ja 2

Raakatulokset (`raportti.json`, `tuloste.txt`, `ymparisto.txt`) ovat hakemistossa `tulokset/<ajo>/<selain>-<alusta>/`.

| Ajo | Commit | Selain ja alusta | Tila |
| --- | --- | --- | --- |
| [48040839782](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48040839782) | `f269ef04` | Chromium 141.0.7390.37, Linux | tulos, 44,1 kHz |
| 48040839782 | `f269ef04` | WebKit 26.0 (Playwright 1.56.1), Linux | tulos, 44,1 kHz |
| 48040839782 | `f269ef04` | Firefox 142.0.1, Linux | ei tulosta: aikakatkaisu 300 s. Todennäköinen syy: näennäinen äänilaite puuttui, joten kello ei edennyt. Uusinta (ajo 2) onnistui sen kanssa. |
| 48040839782 | `f269ef04` | WebKit 26.0, macOS 15.7.9 (x86_64) | ei tulosta: aikakatkaisu 300 s, syy tuntematon. Ei tulkita tulokseksi. |
| [48042069665](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48042069665) | `13206d78` | Firefox 142.0.1, Linux, PulseAudio null-sink | tulos, 44,1 kHz |

Ended-tapahtumat 60 yksiköstä (src = `AudioBufferSourceNode`, cs = `ConstantSourceNode`):

| Kuvio | Chromium Linux | WebKit 26.0 Linux | Firefox Linux | Ennuste WebKitille |
| --- | --- | --- | --- | --- |
| N | 60/60 | 60/60 | 60/60 | 60/60 |
| S | 60/60 | 60/60 | 60/60 | 60/60 |
| B (ehdokas 042f78f5) | 60/60 | **0/60** | 60/60 | 0/60 |
| BL | 60/60 | 60/60 | 60/60 | 60/60 |
| D | 60/60 | **0/60** | 60/60 | 0/60 |
| GD | 60/60 | **0/60** | 60/60 | 0/60 |
| GS | 60/60 | 60/60 | 60/60 | 60/60 |
| G0 | 60/60 | 60/60 | 60/60 | 60/60 |
| CN | cs 60/60 | cs 60/60 | cs 60/60 | 60/60 |
| CU | cs 60/60 | cs **0/60** | cs 60/60 | 0/60 |
| CS | cs 60/60 | cs 60/60 | cs 60/60 | 60/60 |
| CG | src 60/60, cs 60/60 | src **0/60**, cs **0/60** | src 60/60, cs 60/60 | 0/60 |

Ended tuli viimeistään 20 ms (Chromium), 3 ms (WebKit) tai 38 ms (Firefox) odotetun päättymisen jälkeen. Kunkin
kuvion viiveet ovat raakatuloksissa.

**Tulkinta (todennettu WebKit 26.0 Linuxissa, ei vielä macOS:ssä):**

- WebKit 26.0 Linux toimi täsmälleen lähdekoodista tehdyn ennusteen mukaan. Lähde tai `ConstantSourceNode`, joka ei
  ole kytkettynä vedettyyn graafiin, ei päädy `finish()`-kutsuun eikä lähetä ended-tapahtumaa. Chromium ja Firefox
  päättävät myös irrotetut ja kytkemättömät lähteet.
- **Päätössääntö 3 laukeaa WebKit Linuxissa.** Ehdokkaan 042f78f5 pysäytys (B) jätti kaikki 60 lähdettä ilman
  ended-tapahtumaa. Lähdekoodin perusteella ne jäävät kontekstin viitteiksi (`m_referencedSourceNodes`), kunnes konteksti
  suljetaan. Kirjataan ehdokkaan todennäköiseksi, olemassa olevaksi lähdevuodoksi tauon, kelauksen ja loopin
  poistamisen yhteydessä. Vahvistus WebKit macOS:ssä odottaa ajoa 3.
- BL täytti ehdon kaikissa kolmessa tuloksen antaneessa moottorissa. Se kirjataan mahdolliseksi korjaukseksi
  vuotoon; toteutusta ei tehdä tässä tehtävässä.
- **Päätössääntö 1:** GD ei täytä ehtoa (WebKit Linux 0/60). G0 ja GS täyttävät sen kaikissa tuloksen antaneissa
  moottoreissa. Prototyyppiin valitaan **GS**. Se poistaa äänipolun raidan tuloon samalla hetkellä kuin ehdokkaan
  `disconnect()`, joten graafin tila vastaa ehdokasta. Lisäksi GS ei riipu `AudioParam`-arvon asettamisen ajoituksesta.
  Valinta G0:n ja GS:n välillä on suunnitteluratkaisu, ei datan pakottama.
- **Päätössääntö 2:** CN ja CS täyttävät ehdon. Prototyypin merkkisolmu (`ConstantSourceNode`, offset 0) kytketään
  samaan hiljaiseen nieluun (vahvistus 0 → kohde) kuin GS-kuvion portti. Kuvion GS tulos osoittaa, että nielun kautta
  kulkeva solmu vedetään ja päättyy. Merkkisolmun kytkentä on siis CS:n ja GS:n yhdistelmä, ei suoraan mitattu kuvio.
- Lopullinen valinta edellyttää sääntöjen mukaan WebKit macOS -tulosta (ajo 3).

### 2.2 Ajo 3: WebKit macOS -uusinta (kirjattu ennen ajoa)

**Syy:** ajossa 1 WebKit macOS ei tuottanut tulosta. Ilman sitä päätössääntöjä 1–3 ei voi soveltaa ennakkokirjauksen
mukaisesti.

**Muutokset sivuun ja ajuriin** (eivät muuta kuvioita, yksikkömäärää eikä ajoitusta):

- Kontekstin näytetaajuus on nyt 48 kHz, kuten L5.5:n E2-kokeessa, joka toimi macOS-CI:ssä. Ajoissa 1–2 käytettiin
  oletustaajuutta 44,1 kHz. Taajuuden ei odoteta vaikuttavan päättymiseen.
- `resume()` on rajattu 5 sekuntiin, ja käynnissä oleva vaihe kirjataan (`window.__vaihe`).
- Tulos julkaistaan ennen kontekstin sulkemista.
- Ajuri raportoi aikakatkaisun (3 min) tuloksena ja vaiheen, jossa sivu oli.
- Paikallinen savutesti Chromium 141:llä (k = 2, 1 kierros, 48 kHz): ended kaikille kuvioille.

**Parametrit:** k = 20, 3 kierrosta, matriisissa vain WebKit macOS. Ajo tehdään kerran.

**Tulkinta:**

- **GS ja CS 60/60:** prototyypin rakenne (GS-pysäytys ja nieluun kytketty merkkisolmu) vahvistetaan.
- **GS ei täytä ehtoa, G0 täyttää:** prototyyppi vaihdetaan G0:aan.
- **Kumpikaan ei täytä ehtoa:** turvallista ennenaikaista pysäytystä ei löytynyt näistä kuvioista. Prototyypin arvio
  päättyy siihen.
- **CS ei täytä ehtoa:** merkkisolmu ei ole luotettava päättymisen havaitsija. Prototyypin arvio päättyy siihen.
- **B 0/60:** vuoto vahvistetaan myös macOS:n WebKit 26.0:ssa (Playwrightin rakennus, ei Safari).
- **B 60/60:** vuoto rajataan Linux-rakennukseen.
- **Ajo 3 ei tuota tulosta:** kirjataan infrastruktuuriesteeksi, eikä neljättä ajoa tehdä. WebKit macOS jää
  testaamatta. Valinnat tehdään WebKit Linuxin perusteella ja merkitään alustaviksi.

### 2.3 Ajo 3: tulos (WebKit macOS)

[Ajo 48043223478](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48043223478), commit `c59a73af`.
Selain: WebKit 26.0 (Playwright 1.56.1, revisio 2215), macOS 15.7.9 (x86_64), 48 kHz. Konteksti oli tilassa
`running` kaikilla kierroksilla. Raakatulokset ovat hakemistossa `tulokset/ci-48043223478/webkit-macos/`.

| Kuvio | N | S | B | BL | D | GD | GS | G0 | CN | CU | CS | CG |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ended / 60 | 60 | 60 | **6** | 60 | **0** | **0** | 60 | 60 | cs 60 | cs **0** | cs 60 | src **0**, cs **0** |

Ended tuli viimeistään 5 ms odotetun päättymisen jälkeen.

**Tulkinta ennakkokirjauksen (2.2) mukaan:**

- **GS ja CS 60/60.** Prototyypin rakenne (GS-pysäytys ja hiljaiseen nieluun kytketty merkkisolmu) vahvistetaan.
  Päätössäännöt 1 ja 2 täyttyvät kaikissa neljässä yhdistelmässä: Chromium Linux, Firefox Linux, WebKit Linux ja
  WebKit macOS.
- **B 6/60.** Ennakkokirjauksessa määriteltiin vain tapaukset 0/60 ja 60/60. Osittainen tulos kirjataan sellaisenaan
  sääntöjä muuttamatta: 54 lähdettä 60:stä jäi ilman ended-tapahtumaa. Päätössäännön 3 ehto täyttyy näissä 54:ssä.
  - Vuoto kirjataan ehdokkaan 042f78f5 todennäköiseksi lähdevuodoksi myös macOS:n WebKit 26.0:ssa (Playwrightin
    rakennus).
  - Kuuden päättyneen lähteen syy on hypoteesi, ei todennettu: renderöintijakso ehti käsitellä `stop()`-kutsun ennen
    kuin irrotus tuli voimaan.
- **BL 60/60 kaikissa neljässä yhdistelmässä.** Se kirjataan mahdolliseksi korjaukseksi; toteutusta ei tehdä.
- D, GD, CU ja CG jäivät 0/60:een kuten Linuxissa ja ennusteessa.

**Vaiheen 1 johtopäätös:**

| Väite | Tila |
| --- | --- |
| Irrotettu tai kytkemätön lähde ei päädy päättyneeseen tilaan WebKit 26.0:ssa (Linux ja macOS, Playwright) | todennettu |
| Ehdokkaan pysäytystapa B jättää lähteitä päättymättä WebKit 26.0:ssa (Linux 60/60, macOS 54/60) | todennettu |
| Päättymättömät lähteet jäävät kontekstin viitteiksi, kunnes konteksti suljetaan | lähdekoodin perusteella, ei mitattu |
| Vuodon muistivaikutus | ei mitattu, katso arvio alla |
| Safari 26 ja iOS Safari oikealla laitteella | ei testattu |
| Chromium ja Firefox: kaikki kuviot päättyvät | todennettu (Linux) |

**Vuodon vakavuus** (lähdekoodiin perustuva arvio, ei mittaus):

- Vuotava lähde viittaa altaan omaan `AudioBuffer`iin. WebKit ei kopioi puskuria lähteelle, joten puskurimuisti ei kasva.
- Jokainen vuotava lähde on silti oma C++-solmunsa ulostuloväylineen. Yksi tauko, kelaus tai loopin poisto voi jättää
  enintään kuusi lähdettä: kolme raitaa × kaksi ajastettua palaa.
- Vuoto kasvaa rajatta kontekstin elinaikana. Kappaleen vaihto (`teardownD2`) sulkee kontekstin ja vapauttaa lähteet.
  Versionvaihto (`release()`) säilyttää kontekstin.
- `derefFinishedSourceNodes` poistaa päättyneet lähteet listasta lineaarisella haulla. Vuotaneet lähteet pidentävät
  listaa, mikä lisää renderöintisäikeen työtä. Vaikutusta ei mitattu.

## 3. Vaihe 2: prototyyppi ja sen tarkistukset (kirjattu ennen CI-ajoa)

### 3.1 Prototyyppi

Muutos on tehty tiedostoon `harjoittelija/chunkPlayer.ts`, vain tässä QA-haarassa.

- Jokaisella palalla on raitakohtainen portti (`GainNode`, vahvistus 1) raidan tuloon. Lähteet kytketään porttiin.
- Lähteeseen jää JS-viite vain `schedule()`-kutsun ajaksi, eikä sillä ole ended-kuuntelijaa.
- **Päättymisen havaitsija** on `ConstantSourceNode` (offset 0), joka on kytketty hiljaiseen nieluun (vahvistus 0 →
  kohde). Sen `start` ja `stop` ajastetaan samoihin kehyksiin kuin palan lähteet. Havaitsijan `onended` kutsuu
  `finished()`-funktiota; ehdokkaassa sitä kutsui raidan 0 lähteen `onended`.
- **Ennenaikainen pysäytys** (`stopItem`: tauko, kelaus, loopin poisto, versionvaihto ja `dispose`) ohjaa portit
  raitojen tuloista hiljaiseen nieluun (kuvio GS) ja pysäyttää havaitsijan. Lähteet soivat mykistettyinä ajastettuun
  loppuunsa ja päättyvät.
- **Kilpailutilanteen hylätyt lähteet** (`discardSources`) pysäytetään `stop()`-kutsulla ilman irrotusta (kuvio S).
- Portit ja havaitsija irrotetaan, kun palan ajastetusta lopusta on kulunut 1 s. `sweepRetired` tekee tämän soiton ja
  pumpun yhteydessä, ja `dispose` irrottaa kaikki.
- Altaan logiikka (`freeSlot`, `fill`, `users`), ajastus, myöhästymistarkistus ja kello ovat ennallaan.

**Bundle ja valjaat:**

- `assets/harjoittelija/app.js` on rakennettu `npm run build`illa, ja versiotunniste on `kitaraharjoittelija.html`issa.
  - Työpuun `node_modules`-symbolinen linkki tuotti lähdekarttaan absoluuttiset polut. Ne on normalisoitu CI:n
    muotoon `../../node_modules/…`; muu sisältö on buildin tuottama.
  - Riffikaiun karttaan tullut vastaava polkumuutos palautettiin.
  - CI tarkistaa bundlen toistettavuuden (`tools/ci/tarkista-bundlet.mjs`).
- Valjaat (`tests/e2e/fixtures/d2-saumat.ts`, `d2-audio.ts`):
  - Raita tunnistetaan myös portin kautta (`player.gateTrack`).
  - Portin irrotus kirjataan lähteen pysäytykseksi (`stoppedAt`, `observed.stop`), koska ehdokkaan `source.stop()`
    puuttuu. Ehdokkaassa (ei `gateTrack`) muutos ei tee mitään.
  - `d2-audio.ts`:n pysäytyslogiikka on siirretty funktioon `noteStop`, joten mutaatiot `pool-reuse` ja `later-stop`
    toimivat kuten ennen.
  - Valjaisiin ei lisätty viitettä lähteisiin.
- Yksikkötestit (`tests/chunkPlayer.test.ts`): 70 testiä on sovitettu portteihin ja havaitsijaan, ja 4 testiä on uusia.

### 3.2 Tunnetut kustannukset ja riskit (suunnittelusta, ennen mittausta)

- **Mykistetty jälkisoitto.** Tauon tai kelauksen jälkeen enintään kaksi palaa × 3 raitaa soi mykistettyinä noin 20 s
  ajan: nykyinen pala loppuun ja jo ajastettu seuraava pala.
  - Nopeat peräkkäiset kelaukset kasvattavat samanaikaisten mykistettyjen lähteiden määrää.
  - Renderöintisäikeen kuorma kasvaa. Sitä ei mitata tässä, erityisesti ei mobiilissa.
- **Vapautetun paikan lukeminen.** Mykistetty lähde lukee altaan puskuria senkin jälkeen, kun paikka on vapautettu
  (`users` = 0) ja ehkä täytetty uudelleen.
  - Kuultavaa vaikutusta ei ole, koska ääni kulkee nieluun vahvistuksella 0.
  - Firefoxissa käynnistetyn lähteen data voi säilyä muistissa mykistetyn lähteen loppuun asti, koska `copyToChannel`
    kopioi jaetun datan. Arvio perustuu lähdekoodiin; sitä ei mitata.
- **Lisäsolmut.** Jokainen pala lisää neljä solmua (3 porttia ja havaitsija). Ne irrotetaan 1 s palan lopun jälkeen.
- **`dispose()` ennen jälkisoiton loppua.** `dispose()` irrottaa portit heti. Jos lähteet soivat vielä mykistettyinä, ne
  jäävät WebKitissä päättymättä, kunnes konteksti suljetaan. `teardownD2` sulkee kontekstin heti perään.
- **A1/A2 voi olla muutakin kuin H-GC.** Prototyyppi poistaa H-GC:n ehdon, eli soivan lähteen elävän kääreen. Muuta
  mahdollista A1/A2-mekanismia se ei poista. Pudotusten loppumista sovelluksessa ei voi osoittaa yhdellä CI-ajolla,
  koska ilmiö on harvinainen.

### 3.3 Paikalliset tulokset ennen CI-ajoa

Ajot tehtiin tässä työympäristössä (Linux), eivät CI:ssä.

| Tarkistus | Tulos |
| --- | --- |
| `npm run typecheck`, ESLint muutetuille tiedostoille | läpi |
| `npm test` (Vitest) | 51 tiedostoa, 876 testiä läpi |
| Chromium 141, `song-*` desktop, 2 työntekijää | 135/135 läpi |
| Elinkaarikoe Chromium 141, prototyyppi | 3/3 läpi; soivia kääreitä ei kerätty (Chromium pitää ne elossa), päättymättömiä 0, pitkä soitto ilman alivuotoja |
| Elinkaarikoe Chromium 141, ehdokas (042f78f5:n bundle palautettuna työpuuhun) | 3/3 läpi; samat havainnot |
| Valjaiden mutaatiot (`docs/qa/d2-b5-b6-213/mutations.mjs`, Chromium 141): pool-reuse, later-stop, tail-stop, seam, start-duration ja pool-copy | kaikki 12 (6 × desktop ja phone) hylättiin odotetulla väitteellä |

### 3.4 CI-ajo ja odotetut tulokset

Työnkulku: `.github/workflows/qa-225-l55-kiertotapa.yml`. Ajo tehdään kerran. Infrastruktuurivirheessä (runner,
asennus) epäonnistunut työ ajetaan uudelleen enintään kerran, ja uusinta kirjataan.

| Toimeksiannon vaatimus | Tarkistus | Odotettu tulos |
| --- | --- | --- |
| Puskurialtaan eheys | yksikkötestit; `song-d2.spec.ts` B5 (allas, PCM, revisiot); g3 (allas ≤ 4 paikkaa); D2-kelaus ja -versionvaihto ilman altaan kasvua | läpi |
| Lähteiden vapautuminen | elinkaarikokeen testit 2 ja 3 (ended) | WebKit: prototyyppi 0 päättymätöntä, ehdokas ≥ 1 |
| Kääreiden elinkaari (H-GC:n ehto) | elinkaarikokeen testi 1 | WebKit: prototyypillä ≥ 1 soivan sovelluslähteen kääre kerätty, ehdokkaalla 0. Kontrollit: vapaa ≥ 1, viitattu 0 |
| ended-kuuntelijoiden tarpeellisuus | yksikkötestit (havaitsija kutsuu `finished()`); saumatestit (palat jatkuvat) | läpi |
| Muistinkulutus | allasraja (`POOL_LIMIT_BYTES`) D2-testeissä; solmujen irrotus yksikkötesteissä | läpi; muu muisti jää testaamatta |
| Pitkäkestoinen soitto | elinkaarikokeen testi 3: 60 s, loopin sauma | ei alivuotoja; kohta seuraa kelloa < 50 ms |
| Raitojen tahdistus | B5, saumat a+b ja f, r1-kilpailu | läpi |
| Loopit | g4, D2-loop, elinkaarikokeen testi 3 | läpi |
| Kelaukset | c, d, d2, g1, g3, D2-kelaukset | läpi |
| Alivuodot | r1-verkko, r1-kilpailu, e2, g7 (ilmoitettu alivuoto) | läpi |
| D2-, L5.2-, L5.3- ja R1-A-regressiot | WebKit macOS (desktop ja iPhone), Firefox, Chromium (desktop ja phone) | läpi |
| Bundle ja yksikkötestit | lint, typecheck, Vitest, build ja `tarkista-bundlet` | läpi |

**Päätössäännöt:**

1. Prototyyppi arvioidaan toimivaksi QA-prototyypiksi vain, jos kaikki taulukon tarkistukset ovat läpi.
   Yksikin D2- tai R1-A-regressio kumoaa arvion. Uusintaa ei tehdä.
2. Jos elinkaarikokeen esiehto ei täyty (kontrolli vapaa 0 WebKitissä), kääreiden elinkaari jää todentamatta. Sitä ei
   tulkita kumpaankaan suuntaan.
3. Jos WebKitin regressioissa näkyy A1/A2-tyyppinen pudotus (yksi 128 kehyksen jakso, raita jää 128 kehystä jälkeen),
   se kirjataan näytöksi siitä, että H-GC ei ole ainoa mekanismi tai että kääre pysyi elossa muusta syystä. Pudotus
   kumoaa myös arvion säännön 1 mukaan.
4. Ehdokkaan vuoto ja prototyypin toimivuus eivät ole tuotantopäätöksiä. Muutos tuotantoon edellyttää omistajan
   päätöstä ja erillistä katselmointia.
