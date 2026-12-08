# #225 / L5.4 – D2-valjaan korjaus (A3), c-testin kellovahtiesiehto (A4) ja A1/A2-ilmiöperhe

**Tila:** muutospaketti #248:n (`claude/225-l53-r1-ajastus`, `bdffcc50`) jatkoksi. Ei yhdistetty eikä julkaistu.

- Omistaja hyväksyi 8.12.2026 L5.4:n A3-tutkimustuloksen ja valjaskorjauksen jatkointegraation pohjaksi.
- Muutos koskee vain testejä ja dokumentaatiota. Tuotantokoodi, bundlet, äänitiedostot ja PCM-referenssit ovat ennallaan.
- Näyttö:
  - A3:n juurisyy: issuecomment-7494721119
  - L5.4:n loppuraportti: issuecomment-7500860642
  - QA-haara `qa/225-l54-final`, hakemistot `docs/qa/225-l54-final/` ja `docs/qa/225-l5-viimeistely/`

## 1. Muutokset

| Tiedosto | Muutos |
| --- | --- |
| `tests/e2e/fixtures/d2-saumat.ts` | A3: valjaan AudioWorklet-moduulin esilataus ja esiehto `L5.4-esiehto` |
| `tests/e2e/song-d2-saumat.spec.ts` | A4: c-testin kellovahtiesiehto, `reach()`-virheen luokittelu ja kaksi kohdennettua kontrollia |
| `tests/e2e/song-d2-r1.spec.ts` | A1/A2: viittaus tähän kuvaukseen (vain kommentti) |
| `docs/qa/225-a-aanentoisto/laitetesti.md` | Kellovahdin havaintosääntö, F4:n täsmennys sekä rivit A18, C9 ja F6 |
| `docs/qa/225-l54-valjas/README.md` | Tämä kuvaus |

## 2. A3: valjaan AudioWorklet-esilataus

- **Juurisyy:**
  - Kun soivaan Chromium-kontekstiin rekisteröidään ensimmäinen AudioWorklet-prosessori, Chromium käynnistää renderöinnin uudelleen (`NotifyWorkletIsReady → RestartRendering`).
  - Soivat lähteet jäävät silloin N × 128 kehystä jälkeen, ja absoluuttinen `stop()` leikkaa hännän.
  - Valjaan nauhuri oli tällainen ensimmäinen prosessori. Soittimessa ei ole A3:a selittävää virhettä.
- **Korjaus:**
  - `installSeamProbe` lataa moduulin jo kontekstin konstruktorissa.
  - `attachSeamRecorder` hylkää testin esiehtona, jos esilataus puuttuu tai epäonnistui tai jos lähteitä aloitettiin ennen sitä.
- **Näyttö (CI, Chromium 141):**
  - Ennen korjausta 25/400 hylkäystä, jälkeen 0/400.
  - Deterministinen 384 kehyksen mutantti havaittiin 20/20.
  - Esilataus valmistui ennen ensimmäistä lähdettä jokaisessa testissä.

## 3. A4: c-testin kellovahtiesiehto

**Kellovahti** (`SongJourney.tsx`, `contextClock.ts`):
- Soiton aikana vahti vertaa äänikontekstin kelloa seinäkelloon vähintään 1 s:n ikkunassa.
- Jos kello etenee alle puolet seinäkellon matkasta, vahti pysäyttää toiston ja näyttää viestin "Ääni pysähtyi …".
- Kelaus tauolla ei jatka soittoa. Tämä on suunniteltu toiminta.

**Aiempi ongelma:** macOS-WebKit-CI:ssä äänikello pysähtyi aidosti, vahti pysäytti soiton, ja c-testi kelasi pysäytettyyn soittimeen. Tulos oli harhaanjohtava aikakatkaisu ("kohta saavutti").

**Muutos:**
- c-testi tarkistaa vahdin hälytyksen jokaisen kelauksen jälkeen ennen etenemisväitettä sekä ennen renderöidyn äänen analyysiä.
- `reach()` nimeää vahdin pysäytyksen esiehdoksi myös lämmittelyssä.
- Tulos on epäonnistunut esiehto "esiehto: kellovahti keskeytti soiton (äänikello ei edennyt testiympäristössä) …", ja liitteenä on `a4-kellovahti.json`.
- Tulosta ei merkitä läpäisyksi eikä soittimen etenemisvirheeksi.
- Hyväksyntärajat ja aikarajat ovat ennallaan, eikä uusintoja ole (0).

**Kontrollit** (48 kHz, kaikissa projekteissa):

| Kontrolli | Asetelma | Odotettu tulos |
| --- | --- | --- |
| Positiivinen | Sovelluksen näkemä kontekstin kello pysäytetään tilassa `running`. | Sovelluksen oma vahti laukeaa, ja esiehto tunnistaa hälytyksen. |
| Negatiivinen | Toisto pysäytetään ilman vahtia (tauko käyttöliittymästä). | Kohta ei etene, mutta esiehto ei laukea, joten c-testi raportoisi etenemisvirheen. |

## 4. A1/A2: WebKitin renderöintipoikkeama (avoin, yhteinen ilmiöperhe)

**Tunnusmerkki:**
- Yksi lähde renderöi yhden 128 kehyksen jakson digitaalisena hiljaisuutena jaksorajalta alkaen ja jatkaa siitä etenemättä.
- Raita on sen jälkeen 128 kehystä jäljessä palan loppuun asti, ja absoluuttinen pysäytys leikkaa sen viimeiset 128 kehystä.
- Muut raidat olivat samoilla jaksoilla tarkkoja tapauksessa A2-u1. A1:ssä tämä on päätelty. A2:ssa sekä A2-u2:ssa ja A2-u3:ssa valjas tallensi vain pahimman raidan, joten muiden raitojen tila on tuntematon.
- A2-u1:ssä riippumattomat nauhurit B1 (AudioWorklet) ja B2 (ScriptProcessor) näkivät saman. Ehdokkaan valjaassa niitä ei ole.

**Havainnot** (kaikki macOS-CI:n WebKit 26.0:ssa tilanteessa, jossa seuraava pala valmistui lähellä saumaa: R1 tai hidas purku loopin rajalla):

| Tapaus | CI-ajo | Projekti ja testi | Konteksti |
| --- | --- | --- | --- |
| A1 | 47728984553 (L5.3) | desktop, `r1-loppu 44,1 kHz: purku valmis 40 ms` | 44,1 kHz |
| A2 | 47728984553 (L5.3) | phone, `r1-verkko 44,1 kHz: purku valmis 12 ms` | 44,1 kHz |
| A2-u1 | 47926794709 | phone, `r1-loppu 44,1 kHz: purku valmis 4 ms` | 44,1 kHz |
| A2-u2 | 47987931527 (L5-viimeistely, matriisi) | phone, `r1-purku 48 kHz: seuraavan palan purku valmis 4 ms ennen saumaa` | **48 kHz** |
| A2-u3 | 47987931527 (L5-viimeistely, muuttamaton kontrolli) | desktop, `g4 44,1 kHz: loopin raja – kelaus 0,05 s ennen kappaleen loppua, loopin alku ei altaassa, hidas purku` | 44,1 kHz |

- **A2-u2:** kitaran lähde oli 128 kehystä jäljessä pysäytykseensä asti, ja seuraava pala alkoi tarkasti (leikkausmallin jäännös 0). Pudotuskohta jäi tallennetun ikkunan ulkopuolelle.
- **A2-u3:** laulun lähde renderöi 128 kehyksen hiljaisuuden jaksorajalta (kehys 181 120, mod 128 = 0) ja oli sen jälkeen 128 kehystä jäljessä pysäytykseensä asti (pudotusmallin jäännös 2,4·10⁻¹⁰). Kyse on loopin saumaa edeltävästä palasta.
- **Esiintyvyys (WebKit, A4-työn c-testit pois lukien):**
  - Vanha valjas: 3/1 384 testiä (noin 0,22 %).
  - Korjattu valjas: 2/820 testiä (noin 0,24 %). Luku koostuu L5.4-finalin 0/465:stä ja L5-viimeistelyn 2/355:stä.
  - A3-korjaus ei siis vaikuta ilmiöön, kuten luokitus ennustaa.

**Luokitus:**
- Ei A3 (A3:ssa kaikki raidat jättävät, selaimena on Chromium ja laukaisijana rekisteröinti).
- Ei nauhurin numerointivirhe eikä soittimen ajastusvirhe.
- Mekanismi WebKitin sisällä on todentamatta. Poikkeama ei toistunut ilman soitinta 560 minimikokeessa.

**Tuotantoaltistus:**
- Tuotanto pyytää aina 48 kHz:n kontekstia. 44,1 kHz:n konteksti syntyy vain, jos selain ei hyväksy pyydettyä taajuutta.
- `?naytetaajuus=44100` toimii vain selainautomaatiossa.
- A2-u2 sattui 48 kHz:n kontekstissa, joten tuotannon taajuus ei suojaa ilmiöltä.
- CI-tapaukset syntyivät valjaan AudioWorklet-nauhurin ollessa käytössä; tuotannossa nauhuria ei ole.
- Esiintymistä tuotannossa oikealla laitteella ei ole todennettu eikä poissuljettu.

**Portti:** nykyiset rajat hylkäävät tunnusmerkin, ja kaikki viisi tapausta hylättiin. Toistumaa ei hyväksytä automaattisesti:
- D2-ajot eivät uusi testejä: D2-konfiguraatioissa on `retries: 0`, pääkonfiguraatiossa oletus 0 ja Beta-regressiossa `--retries=0`.
- Beta-regressioportti hylkää myös epävakaat ja uusitut testit (`tools/ci/kooste.mjs`) ja merkitsee käsin tehdyn uusinta-ajon (`tools/ci/portti.mjs`).
- A1/A2:lle ei ole poikkeusta hyväksyntärajoista, ikkunoista tai hylkäyslogiikasta.
- **Toistuman käsittely:**
  1. Älä uusi ajoa sokeasti.
  2. Analysoi raakadata (`docs/qa/225-l54-final/skriptit/a2-analyysi.py` QA-haarassa).
  3. Kirjaa issueen #225 ajo, testi, raita, kehykset ja tunnusmerkki.
  4. Omistaja päättää jatkosta.
- **Rajoite:** macOS-WebKit-työnkulku (`d2-macos-webkit.yml`) ei merkitse käsin tehtyä uusinta-ajoa. Uusinta on silloin ihmisen päätös, ei automaattinen hyväksyntä.
- Tuotantosoittimeen ei tehdä korjausta ilman osoitettua juurisyytä.

**Fyysinen koe:** `laitetesti.md`, rivi A18.

## 5. Mitä ei muutettu

- `harjoittelija/`, `functions/`, `assets/` (bundlet), `kitaraharjoittelija.html`, äänitiedostot ja PCM-referenssit.
- D2-valjaan rajat (`TOLERANCE`, `RENDER_TOLERANCE`), ikkunat ja hylkäyslogiikka.
- d- ja d2-testit, #242:n regressiosuoja, #245:n V1/V2-testit ja #248:n R1-A-testit.
- Tutkimusdiagnostiikka jää QA-haaroihin: `valmisMs`, renderkuorma, mutantti- ja haarakytkimet ja `SIM_RIIPPUMATON`.
- #249:n SIM-225-aineisto on erillään tästä muutoksesta.

## 6. Varmennus

Tulokset ja komennot ovat QA-haaran hakemistossa `docs/qa/225-l5-viimeistely/` ja issuen #225 luovutuskommentissa.

**Vaaditut tarkistukset:**
- tuotantokoodin säilyminen ennallaan
- A3-korjauksen ja negatiivisten kontrollien säilyminen
- L5-, L5.2- ja L5.3-regressiot kolmella selainmoottorilla
- `npm run check` ja erillinen `npm run typecheck`

Automaattiset tulokset eivät korvaa fyysisiä laite- tai kuuntelukokeita.

## 7. Avoimet hyväksyntäehdot

- **Fyysiset kokeet** (`docs/qa/225-a-aanentoisto/laitetesti.md`):
  - kaikki ★-rivit
  - L5.2:n rivit A14–A17 ja F5
  - L5.4:n rivit A18, C9 ja F6
  - kellovahdin havainto
- **A1/A2** pysyy avoimena (kohta 4). Perhe toistui L5-viimeistelyn CI-varmennuksessa kahdesti (A2-u2 48 kHz:llä ja A2-u3),
  ja portti hylkäsi molemmat. Omistaja päättää, estääkö perhe integraation ja käynnistetäänkö kohdennettu juurisyyselvitys.
- **Chromiumin `StopRendering`-jäännösriski:** renderöinnin keskeytys soiton aikana jätti soivat palat N × 128 kehystä jälkeen L5.4:n minimikokeessa. Laitteella todentamatta (C9, F6).
- **Omistajan päätökset:** integraatio, järjestys ja #249:n mukaanotto.
- **#249:n ristiriidat:** #249 (`qa/225-sim`) on ristiriidassa tämän muutoksen kanssa additiivisesti: kaksi ristiriitaa tiedostossa `d2-saumat.ts` (`fcc47f0a`) ja yksi c-testissä. Ratkaisu: molempien rivit säilytetään. #249:n diagnostiikkaliite tulee ennen kellovahtiesiehtoa.
