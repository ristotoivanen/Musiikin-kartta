# #225 P3 – Kokonaisintegraation kuivaharjoitus (yhdistelmäehdokas C1)

**Tila 13.12.2026: päättynyt, historiallinen hyväksyntäaineisto.**
- C1 `e67641e4` on vanhempi koe-ehdokas. Sen korvaa uudempi H6-integraatio: H6-A `4098d110`, H6-portti `9e4ce602` ja
  H6-B `ed3dc8f0`.
- Tuotantojulkaisun valmistelu jatkuu H6-loppukatselmoinnissa.
- Löydösten suhde H6:een ja H6-katselmoijan tarkistukset ovat tiedostossa [h6-katselmoijalle.md](h6-katselmoijalle.md).

**Alkuperäinen tila (8.12.2026):** QA-kuivaharjoitus. **Tämä ei ole RC**, koska yksikään lähtöversio ei ole hyväksytty (kaikki PR:t ovat luonnoksia).
Etähaaroja ei ole yhdistetty eikä mitään julkaistu. Yhdistelmä on vain omassa QA-haarassa `qa/225-p3-yhdistelma`.
Mikään sen työnkulku ei käynnisty push-tapahtumasta. HEAD-commitissa on `[CF-Pages-Skip]`.

Tarkistus tehtiin 8.12.2026. Ohje: [suunnittelu- ja PR-katselmointiohje](../../suunnittelu/suunnittelu-ja-pr-katselmointi.md) §8–9.
Tilat ovat **todennettu / puute / ei testattu / ei sovellu**. Riippuvuusauditointi on erillisessä tiedostossa
[p4-riippuvuusauditointi.md](p4-riippuvuusauditointi.md). Hyväksyntämatriisi on tiedostossa
[p5-hyvaksyntamatriisi.md](p5-hyvaksyntamatriisi.md).

## 1. Lähtötila ja käytetyt HEADit

HEADit on tarkistettu GitHubista kuivaharjoituksen aikana ja uudelleen raportin kirjoitushetkellä 8.12.2026. Mikään ei
ollut muuttunut.

Jälkitarkistus 13.12.2026:
- UUSI-01.7:n myötä B on edennyt fast-forwardina `90554611` → `8eca9137` ja #244 `04dbbdc6` → `ecaf14f7` (kohta 7).
- beta, main, `042f78f5` ja muiden taulukon PR:ien HEADit ovat ennallaan.

| Työpaketti | Käytetty commit | Tila GitHubissa | Huomio |
| --- | --- | --- | --- |
| beta (lähtöhetki) | `334d3a84` | haara | ennallaan koko työn ajan |
| main | `68b8a772` | haara | vertailukohta; ei julkaisualuetta (L1) |
| B-julkaisuehdokas | `90554611` | – | 46 committia betan päällä. Sisältää #234:n `79e39603`, V4 #237:n `610de840` ja UUSI-01.6:n. |
| #234 L1 julkaisualue | `79e39603` | Draft, pohja beta | B:n esivanhempi |
| #237 V4 äänisessio ja mikrofoni | `610de840` | Draft, pohja beta | B:n esivanhempi |
| #244 tallennusintegraatio | `04dbbdc6` | Draft, pohja beta | Yhdistetty, mutta muutos on tyhjä: `2f1e58ba`:n puu on sama kuin B:n (`af175310`). |
| #242 L5 D2-saumat | `def87dfc` | Draft, pohja beta | L5-pinon pohja |
| #245 L5.2 | `880bf19c` | Draft, pohja #242 | |
| #248 L5.3 | `bdffcc50` | Draft, pohja #245 | |
| L5:n lopullinen ehdokas | `042f78f5` | haara (ei PR:ää) | #248 + L5.4-kirjaukset; sisältää betan `334d3a84` |
| #246 L1.6 (L6/L9/L11-julkaisusuojat) | `62ac5980` | Draft, pohja #234 | Odottaa muun kuin Clauden uusintakatselmointia. Mukana vain koeyhdistelmässä C2. |
| UUSI-01.7 | – | **ei saatavilla P3:n aikana** | Ehdollinen integraatio tehtiin UUSI-01.6:lla (B). Julkaistiin myöhemmin 8.12.2026: #244 `ecaf14f7`, B `8eca9137` ja A `d62a4e11`. C1 ei sisällä niitä (kohta 7). |

V4 #237 ja #244 tulevat mukaan B:n kautta. P2b-kiertotavan prototyyppi (`qa/225-l55-kiertotapa`) on tutkimushaara, **ei** osa yhdistelmää.

## 2. Yhdistelmän rakenne

```text
334d3a84 (beta) --ff--> 90554611 (B) --merge #244--> 2f1e58ba (puu = B) --merge L5 042f78f5--> e67641e4 = C1
C1 + #246 62ac5980 --merge (paikallinen, ei haaraa)--> 4eede162 = C2, puu f3d8560f
```

| Ehdokas | Commit | Git-puu | Harjoittelijan bundle |
| --- | --- | --- | --- |
| B | `90554611` | `af175310` | `app.js?v=9e1a9d7b5214` |
| L5 | `042f78f5` | `1c3a6acb` | `app.js?v=9c483a59d330` |
| **C1** | **`e67641e4`** | **`b0f1105a`** | **`app.js?v=3540d1578033`** (rakennettu uudelleen) |
| C2 | `4eede162` | `f3d8560f` | sama kuin C1 |

## 3. Ristiriidat, päällekkäiset muutokset ja generoidut tiedostot

| Kohta | Tila | Näyttö |
| --- | --- | --- |
| Päällekkäiset muutokset | todennettu | B muuttaa betaan nähden 210 tiedostoa ja L5 39 tiedostoa. Molempien muuttamia on vain kolme generoitua tiedostoa: `assets/harjoittelija/app.js`, `app.js.map` ja `kitaraharjoittelija.html`. |
| Todelliset ristiriidat | todennettu | Ristiriitoja oli vain näissä kolmessa generoidussa tiedostossa. Lähdekoodissa niitä ei ollut. |
| Generoitujen uudelleenrakennus | todennettu | `npm run build` yhdistetyistä lähteistä tuotti `v=3540d1578033`. `node tools/ci/tarkista-bundlet.mjs` → puhdas. Uusi `npm run check` ei muuttanut yhtään tiedostoa (`git status` tyhjä). |
| #244 | todennettu | Yhdistäminen ei muuttanut puuta: `git diff 90554611 2f1e58ba` on tyhjä. |
| #246 (C2) | todennettu | Puhdas yhdistäminen. Muuttuneita tiedostoja on 29, eikä yksikään niistä ole julkaisualueen hakemistossa (`docs/`, `tests/`, `tools/`, `.github/`). |

## 4. Aiempien korjausten säilyminen ja yhteisten moduulien blobit

| Lähde | Muutetut tiedostot | C1:n blob = lähteen blob | Poikkeavat |
| --- | --- | --- | --- |
| B (`334d3a84..90554611`) | 210 | 207 | 0. Lisäksi 3 generoitua, rakennettu uudelleen. |
| L5 (`334d3a84..042f78f5`) | 39 | 36 | 0. Lisäksi samat 3 generoitua. |
| #246 (`79e39603..62ac5980`), C2 | 29 | 29 | 0 |

| Yhteinen moduuli | C1 | B | L5 | beta | main |
| --- | --- | --- | --- | --- | --- |
| `shared/storage-writes.ts` | `d110bc7b` | `d110bc7b` | – | – | – |
| `shared/StorageEvidence.tsx` | `16448983` | `16448983` | – | – | – |
| `harjoittelija/chunkPlayer.ts` | `2d7c8378` | `25d9fc00` | `2d7c8378` | `25d9fc00` | – |
| `harjoittelija/audioSession.ts` (V4) | `cc9c5286` | `cc9c5286` | – | – | – |
| `tools/julkaisu/kokoa-julkaisu.py` | `c0bc2548` | `c0bc2548` | – | – | – |

Tallennusprotokolla (UUSI-01.6) ja V4 ovat C1:ssä B:n mukaisia. D2-soitin on L5:n mukainen.
B ei muuttanut `chunkPlayer.ts`:ää, joten L5:n korjaukset säilyvät sellaisinaan.

## 5. Julkaisurajaus

| Tarkistus | Tila | Näyttö |
| --- | --- | --- |
| C1:n tuotantoprofiili | todennettu | `kokoa-julkaisu.py --revision e67641e4 --profiili tuotanto`: 307 tiedostoa, 105 435 688 tavua, Function `/assets/audio/*` ja manifestin sha256 `a7cb8e8b…` |
| C1 vs B | todennettu | Tiedostoja ei lisätty eikä poistettu. Muuttuneet: `assets/harjoittelija/app.js` ja `kitaraharjoittelija.html`. Functions-osio on sama. |
| C2 vs C1 | todennettu | Julkaisujoukko on identtinen. #246 muuttaa vain työkaluja, testejä ja dokumentaatiota. |
| Viitatut kohteet | todennettu | Kokoajan viitetarkistus läpäisty. Lisäksi on tarkistettu, ettei mitään julkaisusta pois jätettyä tiedostoa viitata ajonaikaisesti (P4 / L-2). |
| vs main | todennettu | mainissa ei ole julkaisualuetta: tuotanto palvelee nykyisin koko repon. C1:stä puuttuu mainin julkisista HTML- ja PDF-poluista vain `ensikeikka/index.html` (P4 / L-6). |

## 6. Testit

### Paikalliset (tämä Linux-kontti, C1 `e67641e4`)

| Komento | Tulos |
| --- | --- |
| `npm run check` (lint, Vitest, build) | exit 0. Vitest 57 tiedostoa / 942 testiä. Työpuu puhdas buildin jälkeen. |
| `npm run typecheck` | exit 0 |
| `node tools/ci/tarkista-bundlet.mjs` | puhdas |
| `kokoa-julkaisu.py --profiili tuotanto` B, C1 ja C2 | onnistui (kohta 5) |
| `npm run check:song-audio` | exit 0, kaikki 10 MP3:a löytyivät |
| `python3 tools/aanet/kitara.py --tarkista` | exit 0 |

### CI (GitHub Actions, `workflow_dispatch` haaralla `qa/225-p3-yhdistelma`, HEAD `e67641e4`)

| Työnkulku | Kattaa | Ajo | Tulos |
| --- | --- | --- | --- |
| Beta-regressio | lint, tyypit, Vitest, generoinnit, julkaisualue L1, bundlet ja ääniaineistot, #151 PDF, Chromium koko sarja (desktop + phone, 4 osaa), WebKit-regressio (Linux, 6 osaa) tallennuseheyden e2e-testeineen, Firefox-savutesti | [48048069531](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048069531) | **success**, 18/18 työtä. Vitest 942/942; Chromium 1872 luettelossa: 1822 läpi, 50 ohitettu, 0 kaatui, 0 epävakaa; WebKit 1222: 1191 läpi, 31 ohitettu, 0 kaatui; Firefox 150: 145 läpi, 5 ohitettu, 0 kaatui; testattu commit `e67641e4` |
| Äänentoisto (macOS-WebKit) | D2, L5.2, L5.3 ja R1-A macOS-WebKitissä (desktop + iPhone-emulaatio) | [48048074118](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048074118) | **success**, 1/1 työ (`macos-15-intel`, macOS 15.7.9, WebKit 26.0). 264 testiä: 263 läpi, 1 ohitettu, 0 kaatui, `retries: 0`. Testattu commit `e67641e4`. Testipalvelin oli valmis 0,37 s:ssa (#235:n korjaus tulee B:n kautta). |
| D2-saumat Firefox (#225 L5.2) | D2-saumat Firefoxissa | [48048078639](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048078639) | success |
| #117 compatibility contract | vanhat osoitteet ja yhteensopivuus | [48048082908](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048082908) | success |
| #151 PDF generation and verification | PDF-kooste ja tarkistus | [48048086809](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048086809) | success |

### Ei testattu

- C2:lle ei ole CI-ajoa. Se on vain paikallinen koeyhdistäminen, ja #246 muuttaa vain työkaluja, testejä ja dokumentaatiota.
- Fyysiset laitteet (iPhone/Safari, Android/Chrome), oikea äänilaite, oikea kitara ja mikrofoni, VoiceOver ja TalkBack. Näistä ks. [julkaisupöytäkirja](../225-julkaisuehdokas/julkaisupoytakirja.md).
- Cloudflare-esikatselu, Pages Functionin todellinen ajo ja julkaisutarkistin (`tarkista-julkaisu.py`) oikeaa julkaisua vasten. Cloudflareen ei ole koskettu.
- Musiikillinen ja pedagoginen hyväksyntä.

## 7. Vanhentuneet ja puuttuvat riippuvuudet

| Riippuvuus | Tila | Vaikutus |
| --- | --- | --- |
| UUSI-01.7 | puuttui P3:ssa; julkaistu myöhemmin | Jälkitarkistus 13.12.2026: UUSI-01.7 julkaistiin 8.12.2026 illalla (#244 `ecaf14f7`, B `8eca9137`). Sen raportti `docs/qa/225-uusi017-korjaus.md` kattaa S2-01–S2-04. Tilannetta ei integroitu C1:een, koska toimeksianto 13.12.2026 kielsi uuden yhdistelmäehdokkaan. Alkuperäinen kirjaus: SIM-225.2 (8.12.2026) suositti, että UUSI-01.7 korjaa havainnot S2-01–S2-04 (kaikki P3). C1 on UUSI-01.6-tasolla, joten nämä korjaukset puuttuvat. Kun UUSI-01.7 valmistuu, yhdistelmä on koottava uudelleen ja tallennuseheyden regressiot ajettava. |
| Hyväksynnät | puute | Kaikki lähde-PR:t ovat luonnoksia. #234 L1 ja #246 L1.6 vaativat muun kuin Clauden katselmoinnin. L5:n ja V4:n riippumaton katselmointi ja fyysiset kokeet puuttuvat. |
| B-ehdokkaan päivitys | huomio | Jos B, beta tai jokin PR muuttuu, yhdistelmä kootaan uudelleen samoilla vaiheilla. Ristiriitojen pitäisi silloinkin rajoittua generoituihin tiedostoihin, mutta se on tarkistettava. |

## 8. Johtopäätös

C1 on teknisesti johdonmukainen yhdistelmä:
- lähdekoodissa ei ole ristiriitoja;
- generoidut tiedostot rakentuvat lähteistä toistettavasti;
- kaikkien lähteiden blobit säilyvät;
- julkaisujoukko muuttuu B:hen nähden vain harjoittelijan bundlen ja sen sivun osalta.

C1 ei kuitenkaan ole RC. Lähtöversiot eivät ole hyväksyttyjä, UUSI-01.7 puuttui ja fyysiset kokeet ovat tekemättä.
Kaikki C1:lle käynnistetyt CI-ajot (5/5) onnistuivat, mutta ne koskevat vain commitia `e67641e4`.

13.12.2026 alkaen C1 on historiallinen koe-ehdokas, ja H6 korvaa sen. C1:n näyttöä ei saa siirtää H6:n hyväksynnäksi.
Tunnistettavissa ovat vain samat blobit: H6-katselmoija voi verrata niitä tiedoston
[h6-katselmoijalle.md](h6-katselmoijalle.md) komennoilla.

## Toistaminen

```bash
git fetch origin beta qa/225-p3-yhdistelma
git worktree add --detach /tmp/p3 e67641e47b1070e71fcbdbbc7de9e7b8334e7832
cd /tmp/p3 && npm ci && npm run check && npm run typecheck && node tools/ci/tarkista-bundlet.mjs
python3 tools/julkaisu/kokoa-julkaisu.py --revision HEAD --profiili tuotanto --tulos /tmp/p3-julkaisu
```

C2 (C1 + #246) on vain paikallinen commit. Sama puu syntyy uudelleen ilman haaraa:

```bash
git fetch origin refs/pull/246/head
git merge-tree --write-tree e67641e47b1070e71fcbdbbc7de9e7b8334e7832 62ac5980fd846aeadd35b54919ef578b20ab2a2f
# odotettu puu: f3d8560f90a9ad3abaedbd040854ea903e3c69af
```
