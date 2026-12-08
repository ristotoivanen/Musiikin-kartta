# #225 / L5 – Integraatioehdokkaan viimeistely (A4-testikorjaus, A1/A2-dokumentointi, lopullinen ehdokas)

**Tila:** QA- ja varmennusaineisto haarassa `qa/225-l54-final`. Tätä haaraa ei yhdistetä.
- Lopullinen ehdokas on omassa haarassaan `qa/225-l5-lopullinen-ehdokas`.
- Mitään ei yhdistetty eikä julkaistu.
- Nykyiset PR-haarat, `main`, `beta`, tallennuseheys, julkaisuportti ja Cloudflare ovat ennallaan.

**Omistajan päätös:** L5.4:n A3-tutkimustulos ja valjaskorjaus on hyväksytty jatkointegraation pohjaksi.
- Lähde: #225:n loppuraportti issuecomment-7500860642.
- Hyväksytty ehdokas: `fcc47f0a`.

**Tämän tehtävän rajaus:**
- A4:n rajattu testikorjaus kontrolleineen.
- A1/A2 pidetään avoimina ja dokumentoidaan.
- Lopullinen ehdokas omassa haarassaan, varmennus, muutospaketti #248:n jatkoksi ja pöytäkirjan päivitys.
- Ei tuotantosoittimen muutoksia eikä uutta laajaa tutkimuskierrosta.
- #249:n tutkimusaineisto pidetään erillään.

Automaattiset tulokset eivät ole fyysisen laitteen tai musiikillista hyväksyntää.

## 1. Lopullinen ehdokas

| | |
| --- | --- |
| Haara | `qa/225-l5-lopullinen-ehdokas` |
| Commit | `042f78f529ec8a850796997f2b95ea9298c647ed` |
| Git-puu | `1c3a6acb2962cf715d046b1d247a3eb70a1bfe52` |
| Pohja | #248 `claude/225-l53-r1-ajastus` @ `bdffcc50`, jonka jälkeläinen ehdokas on (siirto eteenpäin onnistuu) |
| Muutokset #248:aan nähden | 5 tiedostoa, vain `docs/` ja `tests/` |
| CI-varmennettu commit | `4505bedd` (puu `cce1e90c`). Lopullinen `042f78f5` eroaa siitä vain kahdessa dokumentissa: testikoodi, valjas ja tuotantokoodi ovat samat (`tulokset/paikallinen/rajaus.txt`). |

| Commit | Puu | Sisältö |
| --- | --- | --- |
| `fcc47f0a` | `963db4c0` | L5.4-valjaskorjaus (A3): AudioWorkletin esilataus ja L5.4-esiehto D2-valjaaseen. Hyväksytty pohja, ennallaan. |
| `286b9e5b` | `1909451c` | A4: c-testi raportoi kellovahdin pysäytyksen epäonnistuneena esiehtona. Lisäksi positiivinen ja negatiivinen kontrolli. |
| `4505bedd` | `cce1e90c` | Dokumentaatio: A1/A2-ilmiöperhe ja portin tulkinta (`docs/qa/225-l54-valjas/README.md`), pöytäkirjan lisäykset ja `song-d2-r1.spec.ts`:n otsikkokommentti. |
| `042f78f5` | `1c3a6acb` | Dokumentaatio: tämän varmennuksen A1/A2-tapaukset A2-u2 (48 kHz) ja A2-u3 valjaskuvaukseen ja pöytäkirjan A18-perusteluun. |

| Tiedosto | Muutos |
| --- | --- |
| `tests/e2e/fixtures/d2-saumat.ts` | A3-korjaus (`fcc47f0a`), ei muutoksia sen jälkeen |
| `tests/e2e/song-d2-saumat.spec.ts` | A4: kellovahtiesiehto c-testiin ja `reach()`-virheeseen, kaksi kontrollitestiä |
| `tests/e2e/song-d2-r1.spec.ts` | Otsikkokommentti: A1/A2:n hylkäys on portin hylkäys, sitä ei hyväksytä uusinnalla |
| `docs/qa/225-l54-valjas/README.md` | Muutospaketin kuvaus: A3, A4, A1/A2, portti, avoimet ehdot |
| `docs/qa/225-a-aanentoisto/laitetesti.md` | Kellovahti (Ennen kokeita, kohta 5), F4:n täydennys, uudet rivit A18, C9 ja F6, päätöstaulukon rivi |

## 2. A4 – c-testin viimeistely

**Kellovahti** (`SongJourney.tsx`, `contextClock.ts`):
- Vahti pysäyttää toiston ja näyttää viestin "Ääni pysähtyi …", kun äänikontekstin kello etenee soiton aikana alle puolet seinäkellon matkasta vähintään 1 s:n ikkunassa.
- Kelaus tauolla ei jatka soittoa (suunniteltu).

**Toteutus** (`286b9e5b`):
- c-testi tarkistaa vahdin hälytyksen jokaisen kelauksen jälkeen ennen etenemisväitettä ja vielä ennen taukoa ja renderöidyn äänen analyysiä.
- `reach()` nimeää vahdin pysäytyksen esiehdoksi myös lämmittelyssä.
- Tulos: testi hylätään viestillä "esiehto: kellovahti keskeytti soiton (äänikello ei edennyt testiympäristössä) ennen vaihetta … – soittimen toimintaa ei testattu". Liitteenä on `a4-kellovahti.json` (vaihe, hälytys ja soittimen tila).
- Tulosta ei merkitä läpäisyksi, ohitukseksi eikä soittimen etenemisvirheeksi.
- Mutaatioskripti luokittelee viestin esiehdoksi (`/esiehto/`), joten sitä ei lasketa äänivirheen havaitsemiseksi.
- Aikarajoja, hyväksyntärajoja ja hylkäyslogiikkaa ei muutettu. Uusintoja ei lisätty (0).

**Kontrollit** (48 kHz, kaikissa projekteissa; vahti ei riipu näytetaajuudesta):

| Kontrolli | Asetelma | Odotettu tulos |
| --- | --- | --- |
| Positiivinen | Sovelluksen näkemä kontekstin kello pysäytetään (`currentTime`-ominaisuus kontekstiolioon), konteksti pysyy tilassa `running` kuten A4:n CI-havainnossa. Sama kelaus ja näytteistys kuin c-testissä. | Kohta ei etene, sovelluksen oma vahti laukeaa ja pysäyttää toiston, ja esiehdon tunnistin löytää hälytyksen. |
| Negatiivinen | Toisto pysäytetään ilman vahtia (tauko käyttöliittymästä), sama kelaus ja näytteistys. | Kohta ei etene, mutta esiehto ei laukea. c-testi raportoisi siis etenemisvirheen, ei esiehtoa. |

**Tulokset:**

| Ajo | Kattavuus | Tulos |
| --- | --- | --- |
| Paikallinen, Chromium 141 | c 48 ja 44,1 kHz sekä molemmat kontrollit, desktop + phone | **8/8** läpi |
| Paikallinen vikakoe, Chromium 141 (väliaikainen, ei commitoitu) | Sovelluksen näkemä kello pysäytettiin c-testissä kolmessa vaiheessa | Kukin hylättiin esiehtona oikealla vaiheella: lämmittely (`reach()`: "esiehto: kellovahti … – soittimen toimintaa ei testattu. Kohta ei saavuttanut 0.2 s:ia …"), kelaus ("… ennen vaihetta c-10.00 …") sekä tauko ja analyysi ("… ennen vaihetta tauko ja analyysi …"). `a4-kellovahti.json` liitettiin, ja hälytys oli sovelluksen oma teksti. |
| CI 47987931527, A4-työ, WebKit 26.0 desktop (macOS) | c 44,1, c 48 ja molemmat kontrollit, kukin 15 kertaa | normaali **60/60**, jank **60/60**, kellovahtiesiehtoja 0 |
| CI, selainmatriisi | c-testit ja kontrollit kolmella moottorilla, molemmilla kuormilla | kaikki 20 c-testiä ja 20 kontrolliajoa läpi |
| CI, negatiiviset kontrollit | kontrollit mutanttien kanssa (L5- ja kaikki-jaot, 12 työtä) | kaikki 24 kontrolliajoa läpi: mutantti ei vaikuta kontrolleihin |

- A4:n kellovahtipysäytys ei toistunut tässä varmennuksessa: 0 esiehtoa 60 WebKit-c-testissä A4-työssä ja 20 c-testissä matriisissa. L5.4-finalissa vastaava oli 2/100 (tutkimusvaljas, `SIM_RIIPPUMATON=1`).
- Esiehdon tunnistus on näytetty positiivisella kontrollilla ja paikallisilla vikakokeilla. Laukeaminen CI:ssä tuottaisi esiehtohylkäyksen, ei läpäisyä.
- Tulokset: `tulokset/ci/a4.json`, `tulokset/paikallinen/c-kontrollit-chromium141-yhteenveto.json` ja `tulokset/paikallinen/a4-vikakoe-*-yhteenveto.json`.

## 3. A1/A2 – avoimet, yhteinen ilmiöperhe

Dokumentoitu ehdokkaaseen: `docs/qa/225-l54-valjas/README.md`, kohta 4, ja `song-d2-r1.spec.ts`:n otsikko.
- **Tunnusmerkki:** yksi lähde pudottaa yhden 128 kehyksen jakson ja jää 128 kehystä jälkeen palan loppuun asti.
- **Tapaukset ennen tätä varmennusta:** A1, A2 ja A2-u1, kaikki macOS-CI:n WebKitissä, 44,1 kHz:n kontekstissa ja R1-tilanteessa. Tämän varmennuksen tapaukset A2-u2 (48 kHz) ja A2-u3 ovat alla.
- **Mekanismi:** WebKitin sisäinen mekanismi on todentamatta.
- **Tuotantoaltistus:** tuotanto pyytää 48 kHz:n kontekstia, mutta A2-u2:n jälkeen taajuus ei enää perustele pienempää altistusta. Esiintymistä tuotannossa ei ole todennettu eikä poissuljettu.

**Portti ei hyväksy toistumaa automaattisesti** (tarkistettu konfiguraatioista):
- D2-konfiguraatioissa `retries: 0`, pääkonfiguraatiossa oletus 0 ja Beta-regressiossa `--retries=0`.
- `tools/ci/kooste.mjs` hylkää epävakaat ja uusitut testit.
- `tools/ci/portti.mjs` merkitsee käsin tehdyn uusinta-ajon.
- Rajoihin, ikkunoihin tai hylkäyslogiikkaan ei ole A1/A2-poikkeusta.
- Rajoite: `d2-macos-webkit.yml` ei merkitse käsin tehtyä uusinta-ajoa, joten uusinta on silloin ihmisen päätös.

**Ei tehty:**
- tuotantosoittimen korjausta, koska juurisyytä ei ole osoitettu
- uutta tutkimuskierrosta
- #249:n tutkimusdiagnostiikan siirtoa ehdokkaaseen

**Tässä varmennuksessa (CI 47987931527) perhe toistui kahdesti, ja portti hylkäsi molemmat.** Ajoa ei uusittu.

| Tapaus | Työ | Testi | Raita | Analyysi (`tulokset/ci/a2/`) |
| --- | --- | --- | --- | --- |
| A2-u2 | matriisi webkit normaali | phone, `r1-purku 48 kHz: seuraavan palan purku valmis 4 ms ennen saumaa ilman verkko-odotusta` | kitara | Lähde (F 36 832 – E 108 832) on 128 kehystä jäljessä ainakin kehyksestä 107 808 pysäytykseen asti. Seuraava pala on tarkka (leikkausmallin jäännös 0). Pudotuskohta jäi tallennetun ikkunan ulkopuolelle. |
| A2-u3 | negatiivinen webkit kontrolli (muuttamaton ehdokas) | desktop, `g4 44,1 kHz: loopin raja – kelaus 0,05 s ennen kappaleen loppua, loopin alku ei altaassa, hidas purku` | laulu | 128 kehyksen hiljaisuus jaksorajalta 181 120 (mod 128 = 0), sen jälkeen +128 pysäytykseen E 183 227 asti. Pudotusmallin jäännös 2,4·10⁻¹⁰, leikkausmallin 2,1·10⁻⁹. |

- Muiden raitojen tila on tuntematon, koska valjas tallentaa vain pahimman raidan.
- **A2-u2 on perheen ensimmäinen tapaus 48 kHz:n kontekstissa**, jota tuotanto käyttää. A2-u3 on ensimmäinen R1-testien ulkopuolella: L5.2:n g4, loopin raja hitaalla purulla.
- **Esiintyvyys** (A4-työn c-testit pois lukien):
  - korjattu valjas 2/820 WebKit-testiä: L5.4-final 0/465 ja tämä varmennus 2/355 (matriisi 284 ja muuttamaton kontrolli 71)
  - vanha valjas 3/1 384
  - A4-työn 120 c-testissä 0
- Ehdokkaan valjaskuvaus ja pöytäkirjan A18-perustelu päivitettiin (`042f78f5`). Tutkimuskierrosta ei käynnistetty, eikä tuotantokoodia muutettu.
- Analyysi: `a2-analyysi.py` (L5.4-final) tallennetuille ikkunoille. A2-u3:n ikkunat on poimittu mutaatioskriptin hylkäysperusteista (`poimi-ikkunat.py`, kohta 7).

**Luokittelematon hylkäys samassa muuttamattomassa WebKit-kontrollissa:** desktop, `g8 48 kHz: verkkovirhe kelauksen odotuksessa – virhe näkyy, kohta säilyy ja Soita jatkaa saumattomasti`.
- **Peruste:** `expect(locator('.song-play')).toHaveText(…)` epäonnistui (luokka muu). Kesto oli 23,7 s, kun läpäisevä g8 kestää WebKitissä 4,8 s.
- **Puuttuva tieto:** odotettu ja saatu teksti puuttuvat. Mutaatioskripti tallentaa lokiin vain virheen kolme ensimmäistä riviä, eikä artefaktia voi ladata tästä ympäristöstä (blob-isäntä estetty).
- **Vertailu:**
  - g8 48 kHz läpäisi WebKitin matriisissa neljästi (desktop ja phone, normaali ja jank).
  - g8:n testikoodi, valjas ja tuotantobundle (`9c483a59d330c4b0`) ovat samat kuin L5.4-finalissa, jossa sama kontrolli läpäisi 69/69.
- **Luokittelu on avoin:** kellovahti (A4:n kaltainen), ajoitus tai muu. Hylkäys on portin hylkäys, eikä sitä hyväksytä automaattisesti.

## 4. Varmennus

**Yhteenveto (§9-runko):**

| Vaatimus | Näyttö | Tila |
| --- | --- | --- |
| Tuotantokoodi ennallaan | `tulokset/paikallinen/rajaus.txt`: muutokset vain `docs/`- ja `tests/`-poluissa, muut ylätason puut identtiset #248:n kanssa. Kontrolliajojen bundle `9c483a59d330c4b0` on sama kuin L5.4-finalissa. | **Todennettu** |
| A3-korjaus ennallaan | `d2-saumat.ts` identtinen `fcc47f0a`:n kanssa. L5.4-esiehdon hylkäyksiä 0 kaikissa 33 CI-työssä. Paikallinen vikakoe: esiehto hylkää puuttuvan ja myöhästyneen esilatauksen (`tulokset/paikallinen/a3-esiehto-vikakoe.json`). | **Todennettu.** A3:n 400 ajon toistoa ei ajettu uudelleen (valjas identtinen, ei uutta tutkimuskierrosta). |
| Negatiiviset kontrollit säilyvät | CI: 25 työtä, kaikki 21 mutanttia havaitaan (kohta 4.2). Muuttamaton kontrolli: Chromium 0/71, Firefox 0 hylkäystä (69 läpi + 2 perusteltua ohitusta) kummallakin kuormalla, WebKit 2/71 (A2-u3 ja g8, kohta 3). | **Todennettu.** WebKit-kontrollissa 2 avointa hylkäystä. |
| L5-, L5.2- ja L5.3-regressiot | CI-matriisi (kohta 4.1) ja paikallinen Chromium 141 desktop + phone **142/142** (`tulokset/paikallinen/regressio-chromium141-yhteenveto.json`) | **Chromium ja Firefox todennettu.** WebKit: 1 hylkäys (A2-u2), ei hyväksytty. |
| `npm run check` | Paikallinen, lopullinen `042f78f5` (`npm-check.log`) ja `4505bedd` (`npm-check-4505bedd.log`): molemmat exit 0. Lint OK, Vitest **872/872** (51 tiedostoa), build OK, generoidut tiedostot tavulleen ennallaan. | **Todennettu (paikallinen, ei CI)** |
| Erillinen tyyppitarkistus | `npm run typecheck` exit 0 sekä `4505bedd`:llä että `042f78f5`:llä (`tulokset/paikallinen/typecheck*.log`) | **Todennettu (paikallinen)** |
| #249-yhteensopivuus | Kohta 4.4 | **Todennettu (paikallinen harjoitus):** ristiriidat ratkeavat additiivisesti, typecheck ja lint OK, D2 desktop 71/71 |
| Fyysiset laite- ja kuuntelukokeet | `docs/qa/225-a-aanentoisto/laitetesti.md` | **Ei testattu** |

### 4.1 Selainmatriisi (CI 47987931527, ehdokas `4505bedd`)

Playwright 1.56.1, `--retries=0`, `--workers=1`. Testit: `song-d2-saumat.spec.ts` (L5, myös c-kontrollit), `song-d2-saumakorjaus.spec.ts` (L5.2 g1–g8) ja `song-d2-r1.spec.ts` (L5.3), 44,1 ja 48 kHz.

| Selain | Projektit | Normaali | Jank | Kesto (mediaani) |
| --- | --- | --- | --- | --- |
| Chromium 141.0.7390.37 | desktop + phone | **142/142** | **142/142** | 5,6 / 5,9 s |
| Firefox 142.0.1 (PulseAudio null-sink) | desktop | **69 läpi + 2 ohitettua (/71)** | **69 läpi + 2 ohitettua (/71)** | 8,7 / 9,0 s |
| WebKit 26.0 (macOS 15) | desktop + phone | **141/142** (A2-u2) | **142/142** | 5,8 / 6,7 s |

- L5.4-esiehto 0 ja kellovahtiesiehto 0 kaikissa matriisitöissä.
- Firefoxin ohitukset ovat `r1-kilpailu` 44,1 ja 48 kHz: perusteltu ohitus (tilannekuvakello) kuten L5.3:ssa ja L5.4:ssä.
- L5.4-finalin matriisiin verrattuna testejä on 4 (Chromium, WebKit) tai 2 (Firefox) enemmän: c-kontrollit.

### 4.2 Negatiiviset kontrollit (CI 47987931527, `tulokset/ci/negatiiviset.json`)

Alkuperäiset mutantit (`docs/qa/225-sim/skriptit/mutaatiot.mjs`) samoilla jaoilla kuin L5.3 ja L5.4. Havaitseminen = hylätty testi, jonka peruste ei ole pelkkä esiehto. Esiehtohylkäyksiä 0 kaikissa töissä.

| Mutantti | Selain, kuorma | Nyt | L5.4-final (`fcc47f0a`) |
| --- | --- | --- | --- |
| kontrolli | Chromium | 0/71 | 0/69 |
| kontrolli | Firefox normaali / jank | 0/71 + 2 ohitettua / 0/71 + 2 ohitettua | 0/69 + 2 / 0/69 + 2 |
| kontrolli | WebKit | **2/71** (A2-u3, g8) | 0/69 |
| M-L5-1 / -2b / -3 / -4 | Chromium | 28 / 29 / 32 / 8 (/35) | 28 / 29 / 32 / 9 (/33) |
| M-L5.2-0 / -a / -b / -d | Chromium | 9 / 2 / 6 / 2 (/35) | 9 / 2 / 6 / 2 (/33) |
| M-L5.3-0 | Chromium | 15 (alivuoto) | 11 |
| M-L5.3-0 | Firefox normaali / jank | 19 / 19 (/34 ajettavaa) | 17 / 18 |
| M-L5.3-a | Firefox normaali | 1 | 1 |
| M-L5.3-b | Firefox jank | 1 | 3 (L5.3: 0–2) |
| M-L5.3-c | Chromium / WebKit | 2 / 2 | 2 / 2 |
| M-L5.3-d | Firefox | 36/36 | 36/36 |
| M-L5.3-e | Chromium / WebKit | 36/36 / 36/36 | 36/36 / 36/36 |
| M-L5.3-f | Chromium / WebKit | 13 / 14 | 14 / 13 |
| M-L5.3-g | Firefox normaali | 4 | 4 |

- Kaikki mutantit havaitaan.
- Erot ovat ajoitusriippuvaisissa mutanteissa ja testeissä, joiden koodia ei muutettu. Esimerkiksi M-L5-4:n e3 hylkäsi aiemmin 1/2 ja nyt 0/2, ja M-L5.3-0:n Chromium-havainnot vaihtelevat aiemmin raportoidulla tavalla.
- c-kontrollit läpäisivät jokaisessa L5- ja kontrollityössä (kohta 2).

### 4.3 Paikalliset ajot (Chromium 141.0.7390.37, Playwright 1.56.1, ei CI)

| Ajo | Tulos |
| --- | --- |
| D2-regressio, 3 tiedostoa, desktop + phone, `4505bedd` | **142/142**, 15,5 min, L5.4-esiehto 0, kellovahti 0 |
| c-testit ja c-kontrollit | 8/8 |
| A4-vikakoe (3 vaihetta) | 3/3 hylätty oikealla esiehdolla |
| A3-esiehdon vikakoe (2 muunnelmaa) | 2/2 hylätty oikealla esiehdolla |
| `npm run check` ja `npm run typecheck` | exit 0 / exit 0 (`4505bedd` ja `042f78f5`) |

### 4.4 #249-yhteensopivuus (paikallinen harjoitus, ei pushattu)

- **Asetelma:** väliaikainen työpuu `qa/225-sim` @ `e262c60e` + yhdistetty `4505bedd`. Commit ja puu jäivät paikallisiksi.
- **Ristiriidat** (3, additiiviset):
  - `d2-saumat.ts`: probe-kentät ja `attachSeamRecorder`-tyyppi
  - `song-d2-saumat.spec.ts`: c-testin silmukka
- **Ratkaisu:** molemmat säilytetään, ja #249:n `a4-diagnostiikka.json`-liite tulee ennen kellovahtiesiehtoa (`muutospaketti/249-ristiriidan-ratkaisu.diff`).
- **Tarkistukset:** `npm run typecheck` exit 0 ja `npm run lint` exit 0. D2 desktop E2E `SIM_RIIPPUMATON=1`: **71/71** läpi (9,0 min), L5.4-esiehto 0 ja kellovahti 0 (`tulokset/paikallinen/249-harjoitus/`).
- **Lopullinen ehdokas:** `git merge-tree` `042f78f5`:llä antaa samat ristiriitatiedostot. Dokumentaatiocommit ei tuo uusia ristiriitoja.
- **Muut haarat:** `042f78f5` yhdistyy puhtaasti betaan (`334d3a84`) ja #245:n haaraan. V4 (#237) ja B (`90554611`) ovat ristiriidassa vain generoiduissa tiedostoissa (`app.js`, `app.js.map`, `kitaraharjoittelija.html`), jotka tulevat #242–#248:n tuotantomuutoksista, eivät tästä paketista.

## 5. Muutospaketti #248:n jatkoksi

Hakemisto `muutospaketti/`:

| Tiedosto | Sisältö |
| --- | --- |
| `0001-…patch` | `fcc47f0a`: L5.4-valjaskorjaus (A3) |
| `0002-…patch` | `286b9e5b`: A4-testikorjaus ja kontrollit |
| `0003-…patch` | `4505bedd`: dokumentaatio ja pöytäkirja |
| `0004-…patch` | `042f78f5`: A2-u2- ja A2-u3-tapaukset dokumentaatioon |
| `SHA256SUMS` | pakettien tarkistussummat |
| `249-ristiriidan-ratkaisu.diff` | #249:n kanssa syntyvien ristiriitojen ratkaisu (`git show --remerge-diff`) |

**Käyttö (omistajan päätös, ei tehty):**
1. **Ensisijainen:** siirrä #248:n haara `claude/225-l53-r1-ajastus` eteenpäin `bdffcc50` → `042f78f5` (fast-forward). Commitit ja SHA:t säilyvät sellaisinaan.
2. **Vaihtoehto:** `git am --keep-non-patch muutospaketti/000*.patch` `bdffcc50`:n päälle.
   - Lopputuloksen puu on `1c3a6acb`, eli sama kuin ehdokkaan (todennettu paikallisesti).
   - Pelkkä `git am` poistaa otsikoista `[CF-Pages-Skip]`-merkinnän. Puu on silloinkin sama, mutta Cloudflare Pages -ohitus katoaa commiteista.

**Riippuvuudet ja ristiriidat:**
- **beta `334d3a84`:** #248:n esivanhempi.
- **#249 (`qa/225-sim` @ `e262c60e`, pohja #248):**
  - kaksi additiivista ristiriitaa tiedostossa `d2-saumat.ts` (`fcc47f0a`)
  - yksi ristiriita c-testissä (`286b9e5b`)
  - Ratkaisu: molempien rivit säilytetään, ja #249:n `a4-diagnostiikka.json`-liite tulee ennen kellovahtiesiehtoa (kohta 4.4).
- **V4 (#237) ja B-ehdokas:** `git merge-tree` (kohta 4.4): ristiriidat vain generoiduissa tiedostoissa (`app.js`, `app.js.map`, `kitaraharjoittelija.html`). Ratkaistaan rakentamalla uudelleen. Tämä paketti ei muuta generoituja tiedostoja.
- **#249:n tutkimusaineisto** (raportit, simulaattorit, iOS-ympäristö, SIM-diagnostiikka) ei ole tässä paketissa.

## 6. Avoimet hyväksyntäehdot

- **Fyysiset kokeet** (`docs/qa/225-a-aanentoisto/laitetesti.md`), ei tehty:
  - kaikki ★-rivit
  - L5.2:n A14–A17 ja F5
  - L5.4:n A18 (A1/A2-kuuntelu), C9 ja F6 (äänilaitteen vaihto) sekä täydennetty F4
  - kellovahdin havaintosääntö (Ennen kokeita, kohta 5) ja päätöstaulukon rivi
- **A1/A2 avoin:**
  - Uudet A2-u2 (48 kHz) ja A2-u3.
  - Mekanismi on todentamatta. Tuotannossa ilmiötä ei ole todennettu eikä poissuljettu.
  - Omistaja päättää, estääkö perhe integraation ja käynnistetäänkö kohdennettu juurisyyselvitys. L5 on jäädytetty, ellei omistaja päätä toisin.
- **g8 (WebKit) luokittelematon** (kohta 3).
- **A4:** vahdin herkkyys lyhyisiin pysähdyksiin on tuotesuunnittelun valinta. Tässä varmennuksessa vahti ei lauennut. Laitteella näkyvä vahtiviesti ilman keskeytystä on FAIL.
- **Chromiumin `StopRendering`-jäännösriski:** laitteella todentamatta (C9, F6).
- **Integraatio** (omistajan päätös): #248:n siirto eteenpäin tai `git am --keep-non-patch`, järjestys sekä #249:n mukaanotto ja ristiriitojen ratkaisu.
- **CI-ajon luonne:** ajo 47987931527 on QA-työnkulku, ei Beta-regressioportti. Varsinainen portti ajetaan integraatiossa.

## 7. Tiedostot ja toistettavuus

| Polku | Sisältö |
| --- | --- |
| `muutospaketti/` | 4 patchia (`git format-patch bdffcc50..042f78f5`), `SHA256SUMS`, `249-ristiriidan-ratkaisu.diff` |
| `tulokset/ci/matriisi.json` | Matriisin yhteenvedot (`matriisi-yhteenveto.py`, liitteet poistettu) |
| `tulokset/ci/negatiiviset.json` | 25 negatiivisen kontrollin tilat, luokat ja perusteiden alut (300 merkkiä) |
| `tulokset/ci/a4.json` | A4-työn yhteenvedot |
| `tulokset/ci/a2/` | A2-u2:n ja A2-u3:n ikkunat (9 merkitsevää numeroa) ja analyysit |
| `tulokset/ci/tyot.tsv` | CI-ajon 33 työtä: tunniste, nimi, tulos ja ajat |
| `tulokset/paikallinen/` | Rajaus (`rajaus.txt` lopulliselle, `rajaus-4505bedd.txt`), check- ja typecheck-lokit, regressio, c-kontrollit, vikakokeet ja #249-harjoitus (`249-harjoitus/`) |
| `skriptit/` | `koosta.py` (CI-pakettien koonti) ja `poimi-ikkunat.py` (ikkunat mutaatioskriptin perusteista) |

CI-työnkulku: `.github/workflows/qa-225-l5-viimeistely.yml` (tämä haara). Yhteenvetoskripti `docs/qa/225-l54-final/skriptit/matriisi-yhteenveto.py` laskee nyt myös kellovahtiesiehdot.

```bash
# CI-lokien haku ja purku (työtunnisteet: tulokset/ci/tyot.tsv)
gh api repos/ristotoivanen/Musiikin-kartta/actions/jobs/<id>/logs > lokit/<id>.txt
python3 -I docs/qa/225-l54-final/skriptit/lokista.py lokit/<id>.txt '*' purettu/
python3 -I docs/qa/225-l5-viimeistely/skriptit/koosta.py purettu/ koonti/

# A1/A2-ikkunat ja analyysi
python3 -I docs/qa/225-l54-final/skriptit/a2-analyysi.py --poimi purettu/viimeistely-matriisi-webkit-normaali/yhteenveto.json --ulos a2u2.json
python3 -I docs/qa/225-l5-viimeistely/skriptit/poimi-ikkunat.py \
  purettu/viimeistely-negatiivinen-webkit-kontrolli-normaali/mutaatiot/kontrolli-desktop-yhteenveto.json kontrolli a2u3.json
python3 -I docs/qa/225-l54-final/skriptit/a2-analyysi.py a2u3.json

# Paikallinen regressio (Chromium 141, Playwright 1.56.1)
PLAYWRIGHT_BROWSERS_PATH=<selainpolku> npx playwright test -c playwright.config.ts tests/e2e/song-d2-saumat.spec.ts \
  tests/e2e/song-d2-saumakorjaus.spec.ts tests/e2e/song-d2-r1.spec.ts --project=desktop --project=phone --workers=1 --retries=0

# Muutospaketin käyttö vaihtoehtoisesti (puu 1c3a6acb)
git checkout --detach bdffcc50 && git am --keep-non-patch docs/qa/225-l5-viimeistely/muutospaketti/000*.patch
```
