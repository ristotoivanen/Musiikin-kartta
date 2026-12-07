# #225 / UUSI-01.5 · Tallennuseheyden korjaukset V-poisto ja E3-K!

**Tila:** toteutettu ja varmennettu toteuttajan ympäristössä. Odottaa riippumatonta uusintakatselmointia ja omistajan
päätöksiä. Ei yhdistetty eikä julkaistu.

> **UUSI-01.6 (7.12.2026):** uusintakatselmoinnin havainnot Y1–Y5 on korjattu sovellustasolla ja dokumenteissa
> ([225-uusi016-korjaus.md](225-uusi016-korjaus.md)). Tämän dokumentin kohdan 6 riski 2 ja kohdan 7 E1-HV-teksti
> korvautuvat sillä. Tallentajablob `d110bc7b` ja tämän dokumentin muu näyttö ovat ennallaan.

**Lähde:** UUSI-01.4:n riippumaton mallivarmennus `fb390d7a`
([225-uusi014-mallivarmennus.md](https://github.com/ristotoivanen/Musiikin-kartta/blob/fb390d7ab284268bbcb0a0746917358d17741e3c/docs/qa/225-uusi014-mallivarmennus.md)),
päätös GO KORJAUKSIN. Tämä toimitus korjaa kohdan 5 virheet ja kohtien 2 ja 6 dokumentaation.

**Lähtötila 7.12.2026:** #243 `c1bc30cb`, #244 `81e67096`, #240 `1c8eef58`, B-ehdokas `4660d8aa`, yhteinen
tallentajablob `866ce738`. Codex ei muuttanut tallennushaaroja työn aikana: sen käynnissä oleva istunto teki
julkaisusuojien koetta ja pushasi vain erilliseen koerepositorioon.

## 1. Korjaukset

Yhteinen tallentaja `shared/storage-writes.ts`, blob **`d110bc7b57c0b49712ed0617b3520fbb768069c6`**, on tavu tavulta
sama A:ssa (#243), #244:ssä ja B-ehdokkaassa (`git rev-parse <commit>:shared/storage-writes.ts`). Samoin
`shared/StorageEvidence.tsx` `9638b013`, `harjoittelija/storage.ts`, `harjoittelija/Progress.tsx`,
`tests/e2e/storage-writes.spec.ts` `964ccb72` ja dokumentit. Riffikaiun `store.ts` ja `main.tsx` eroavat A:n ja B:n
välillä kuten ennenkin (B:ssä peli ja Riffiharjoitus). Tietueen muoto ei muuttunut.

### 1.1 V-poisto: poisto vain näytettyihin kopioihin

- `forgetKept(key, storage, shown, locks?, options?)`. `shown = { digests, ambiguous? }`.
- Transaktio poistaa `kept`-listasta vain `shown.digests`-tiivisteet. `ambiguous` poistuu vain, jos sen `kind`,
  `revision` ja `id` ovat samat kuin `shown.ambiguous`. Jos mikään ei muutu, tietuetta ei kirjoiteta.
- `shownEvidence(notice)` muodostaa kohteen ilmoituksesta: eriävät ja rikkinäiset kopiot sekä aikeen tunnisteet.
  Tuntemattoman version kopiot eivät kuulu siihen.
- `StorageEvidence` laskee kohteen siitä ilmoituksesta, jonka käyttäjä näki napauttaessaan, ja välittää sen
  `actions.forget(shown)`-kutsulla. Vahvistusikkuna kertoo määrän, esimerkiksi ”Kitaraharjoittelija: poistetaanko
  tallessa oleva eriävä kopio? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita.”
- Kitaraharjoittelija, Riffikaiku-peli ja Riffiharjoitus välittävät kohteen tallentajalle.

### 1.2 E3-K!: keskeytynyt nollaus ei talleta nollattua arvoa

- Nollauksen vahvistus (`forget`) kirjaa `known`-listaan tietueen ja tämän vahvistuksen `kept`-listojen eriävät ja
  rikkinäiset arvot (`revision: 0`), myös samassa vahvistuksessa talletetun eriävän peilin. Tuntemattomia ei kirjata.
- Jos nollauksen julkaisu ei valmistu (sulkeminen, kaatuminen, kiintiö, keskeytys tai ilman Web Locksia toisen
  välilehden julkaisu), seuraava julkaisu luokittelee nollausta edeltävän peilin omaksi vanhemmaksi ja korvaa sen
  ilman kopiota ja ilmoitusta.
- **Jäännöksen sulkeminen:** nollaus hylätään, jos vahvistuksen `localStorage.getItem` epäonnistuu. Mallivarmennuksen
  jäännös (lukuvirhe + sulkeminen) ei siksi voi syntyä. Käyttäjä näkee varoituksen, tiedot säilyvät ennallaan, ja
  nollauksen voi tehdä uudelleen. Tietuetta ei muutettu, eikä pysyvää ”poista ennen peilausta” -merkintää tarvittu.

**Rajat:** `kept` ≤ 3 ja `known` ≤ 16 säilyvät. Nollaus kirjaa enintään neljä tiivistettä (kolme kopiota ja peili),
jolloin oman historian kattavuus voi hetkellisesti laskea noin 12 revisioon. Uudet tallennukset jatkuvat.

### 1.3 Tarkistetut sivuvaikutukset

| Ehto | Tulos | Näyttö |
| --- | --- | --- |
| Ei palauta nollattuja tietoja | `known` vaikuttaa vain peilin luokkaan (korvataan, ei omaksuta). | malli E3 ja R puhtaat; e2e E3-K! × 3 |
| Ei poista tuntematonta versiota ilman vahvistusta | Tuntemattomia ei kirjata `known`-listaan eikä poiston kohteeseen. | malli T; e2e ”tuntemattoman version kopio”, ”ei korvaa tuntematonta” |
| Ei hävitä nollauksen jälkeistä tarkoituksellista tallennusta | Nollauksen julkaisun jälkeen kirjoitettu H-arvo talletetaan kopioksi (E3-K). | e2e E3-K! × 3, viimeinen vaihe |
| 16 tiivisteen raja | `remember` rajaa 16:een. | yksikkötesti `testi_u15_known_raja`; e2e `known` 16 |
| Kolmen kopion raja | ennallaan | malli B; e2e |
| Ei estä uusia tallennuksia | Nollauksen jälkeen tallennus onnistuu. | e2e ja koeskripti |
| C3-V1–V3 eivät heikkene | Vahvistus ei edelleenkään riipu peilistä. | malli L1/L2 puhtaat, U13-kontrollit; koesta-peiliristiriita |

## 2. Mallintarkistin

Haara `qa/225-uusi015-malli` (`80449d6c`), raportti `docs/qa/225-uusi015-mallivarmennus.md`. Malliin on päivitetty
toteutettu korjaus protokollana `U15`. UUSI-01.4 (`U14`) on negatiivinen kontrolli uusille löydöksille.

| Tila | Hakuja | Tiloja | Katkenneet | Paluuarvo |
| --- | --- | --- | --- | --- |
| nopea | 380 | 636 261 | 0 | 0 (kelpaa, ei uusia virheitä) |
| perusteellinen (+ sulkeminen, transaktion keskeytys ja lukuvirhe missä tahansa kohdassa) | 825 | 5 086 213 | 0 | 0 |

- UUSI-01.5: ei luokittelemattomia rikkeitä eikä yhtään rikettä, jota UUSI-01.4:llä ei olisi samassa haussa.
  V-poisto poistui 12 hausta, E1-H(kopioiden-poisto) 6 hausta ja E3-K! 22 hausta, myös kaikista lisävikahauista.
- Negatiiviset kontrollit: UUSI-01.3 toistaa C3-V1, C3-V1b, C3-V2 ja C3-V3. UUSI-01.4 toistaa V-poiston (U-poisto,
  U-poisto-aie) ja E3-K!:n (U-nollaus-keskeytys, U-nollaus-lukuvirhe, U-paluu-U14).
- Kaikki 11 aiempaa mutaatiota havaitaan UUSI-01.5:een kohdistettuina. Uudet mutaatiot `poistokaikki`, `aie`,
  `nollaushistoria` ja `nollausluku` havaitaan.
- Yksikkötestit 11/11.

## 3. Testit ja selainvarmennus

Ympäristö: macOS (Apple Silicon), Node 22.23.4, Playwright 1.56.1: Chromium 141.0.7390.37, WebKit 26.0 ja Google Chrome
158.0.8127.108 (projektin oletuskonfiguraatio). Paikallinen Firefox ei käynnisty Claude Coden hiekkalaatikossa
(`sandbox_extension_issue_file_to_process … Operation not permitted`). Firefox-näyttö tulee #244:n CI:stä
(Linux-Firefox, `storage-writes.spec.ts`), ja Firefox-koeskriptit ovat testaamatta.

### 3.1 Moduulin selaintestit (`tests/e2e/storage-writes.spec.ts`, 13 uutta)

| Testi | Kattaa |
| --- | --- |
| mallin 21 askeleen vastaesimerkki | Uusi kopio vahvistuksen ja transaktion välillä: T1 jonossa ensin, H kirjoittaa, T0:n poisto odottaa Web Locks -vuoroa. |
| normaali poisto ja toisen välilehden kopio | Normaali poisto; toisen välilehden ilmoituksen jälkeen lisäämä kopio säilyy. |
| uusi H-kirjoitus vahvistuksen ja poiston välissä | Uusi historiallinen H-kirjoitus talletetaan. |
| vanhentunut tilannekuva | Ilmoituksen kopio syrjäytyi kopiorajassa; vanha kohde ei poista uusia. |
| rinnakkaiset poistot, Web Locks päällä ja pois | Eri kohteet samanaikaisesti; sama kohde kahdesti. |
| epäselvä aie | Ilmoitus ennen aikeen merkintää; synteettinen aikeen vaihto; täsmäävä aie poistuu. |
| tuntematon versio | Tuntemattoman version kopio ja tuntematon peili eivät kuulu poistoon. |
| E3-K!: sulje, keskeytys, kiintio | Nollauksen julkaisu jää kesken; seuraava välilehti julkaisee ilman kopiota; tallennus jatkuu; nollauksen jälkeinen H-arvo talletetaan. |
| E3-K!: lukuvirhe | Nollaus hylätään ja onnistuu virheen poistuttua. |
| E3-K!: tuntematon ja rajat | Keskeytynyt nollaus ei kirjaa tuntematonta; `known` 16, `kept` ≤ 3. |

| Ajo | Tulos |
| --- | --- |
| Playwright Chromium, korjattu (A) | 39/39 |
| Playwright WebKit, korjattu (A) | 39/39 |
| Google Chrome, korjattu (A) | 38/39: aiempi epävakaa testi ”saman välilehden jonossa, Web Locks päällä” kaatuu myös korjaamattomalla blobilla 866ce738 (3/40 toistossa). Ei liity korjaukseen. |
| **Negatiivinen kontrolli** `STORAGE_WRITES_SOURCE=<blob 866ce738>` (Chrome, Chromium, WebKit) | 11/13 uutta testiä kaatuu jokaisessa. Kaksi läpäisee tarkoituksella, koska ne vartioivat säilyviä ominaisuuksia (H:n uusi kirjoitus talletetaan; tuntematon versio ja rajat). |
| Vitest `tests/storage-writes-shown.test.ts` | 2/2 |

### 3.2 Oikeat julkaisut ja käyttöliittymä (`tools/julkaisu/koesta-poisto-ja-nollaus.mjs`)

Julkaisut koottiin `kokoa-julkaisu.py --profiili tuotanto` -komennolla. Korjaamattomien manifestit vastaavat Codexin
raportoimia (A `85ee4d0e…`, B `327bcae8…`), joten kokoaminen on toistettava. H on `main` `68b8a77` sellaisenaan.

Kitaraharjoittelijan käyttöliittymä. Omistaja = A-välilehti, joka näyttää ilmoituksen ja poistaa tai nollaa; toinen
välilehti = B. B → A -ajossa julkaisut vaihdettiin päittäin. `--negatiivinen` = korjaamaton UUSI-01.4 (A `c1bc30cb`,
B `4660d8aa`).

| Koe | UUSI-01.5: Chromium A→B, B→A | UUSI-01.5: WebKit A→B, B→A | UUSI-01.4 (negatiivinen): Chromium, WebKit |
| --- | --- | --- | --- |
| `v-poisto-vanhentunut`: A näyttää 1 kopion, H kirjoittaa uuden, B tallettaa sen, A poistaa | 1 kopio (H:n uusi) säilyy; vahvistus ”poistetaanko tallessa oleva eriävä kopio”; uusi ilmoitus näyttää sen | sama | molemmat kopiot poistuvat (V-poisto) |
| `v-poisto-jonossa`: mallin 21 askelta; tarkkailija pitää Web Locks -vuoroa, B jonossa ensin, A:n poisto toisena, H kirjoittaa | H:n uusi arvo säilyy | sama | poistuu (V-poisto) |
| `e3-k-sulje`: H kirjoittaa ennen nollausta, A:n välilehti suljetaan nollauksen vahvistuksen jälkeen, B avautuu | ei kopiota eikä ilmoitusta, peili nollattu, B tallentaa | sama | nollausta edeltävä H-arvo kopioksi (E3-K!) |
| `e3-k-keskeytys`: julkaisutransaktio keskeytetään | sama kuin yllä | sama | E3-K! |
| `e3-k-kiintio`: `setItem` heittää `QuotaExceededError` | sama kuin yllä | sama | E3-K! |
| `e3-k-lukuvirhe`: `getItem` heittää nollauksen aikana | nollaus hylätään, varoitus, tiedot ennallaan; uusi nollaus onnistuu | sama | nollaus vahvistuu lukematta peiliä |
| `e3-k-sigkill` (vain Chromium, pysyvä profiili): nollaus valmis, selainprosessi tapetaan SIGKILLillä ennen kuin LocalStorage on levyllä | levyllä nollausta edeltävä H-arvo; uudelleenkäynnistys korjaa sen ilman kopiota | – | H-arvo kopioksi (E3-K!) |

Kaikki ajot päättyivät tilaan `pass`. Raakadata JSON-riveinä on toteuttajan väliaikaishakemistossa; ajo toistetaan
kohdan 8 komennolla.

### 3.3 Regressiot

| Ajo | Chromium | WebKit |
| --- | --- | --- |
| `koesta-peiliristiriita.mjs` H, A, B, UUSI-01.2 (C3-V1 ×3, K4b ja UI-poisto, C3-V2 hallittu 1/2/3, C3-V3 ×2, Chromium SIGKILL) | läpi: ei estoa, kopio on H:n arvo, nollaus, palautus ja vienti toimivat | läpi |
| sama `--negatiivinen` UUSI-01.3:lla (A `d4b23a57`, B `36a017c5`) | pysyvä esto C3-V1 ×3, K4b, hallittu 2 ja 3, C3-V3 ×2, SIGKILL; hallittu 1 ei estä (kuten ennen) | sama, ilman SIGKILLiä |
| `koesta-keskeytys.mjs` (6 katkoskohtaa, rinnakkaiset kirjoittajat, viivästynyt julkaisu, perintöaikeet, IDB-versionvaihto, Riffikaiun palautuminen, SIGKILL) | läpi | läpi |
| `koesta-kuittaus.mjs` A→B ja B→A (tulos, nollaus, palautus; vika ja vanha luku) | 18/18 | 18/18 |
| A `playwright.a-release.config.ts` (desktop, phone, phone-webkit, vanhat osoitteet) | 309 läpi, 7 ohitettu | (sis.) |
| B `storage-writes`, `l43-selaintallennukset`, `vakautus-225`, `practice`, `riffikaiku`, `riffikaiku-mikrofoni-elinkaari`, `ensikeikka`; Chrome desktop + phone ja `playwright.regressio-webkit.config.ts` | 367 läpi, 8 ohitettu, 3 kaatui: jonotesti ×2 (aiempi epävakaus) ja `practice.spec.ts:117` kuormassa (5/5 erikseen) | 368 läpi, 8 ohitettu, 2 kaatui: `riffikaiku.spec.ts:185` Tab-kulku, kaatuu myös `4660d8aa`:lla |
| Vitest | A 487/487, #244 ja B 918/918 | – |
| Lint ja tyypit | A, #244, B puhtaat | – |

Toistettavuus: muuttamaton A `c1bc30cb` tuotti uudelleenkäännettynä tavuittain saman `app.js`:n. A:n ja B:n
julkaisun tiedostot eivät muuttuneet dokumentticommitissa (manifestien tiedostolistat samat, vain `commit` eroaa).

### 3.4 CI

| Kohde | Ajo | Tulos |
| --- | --- | --- |
| #243 A `636abefa` (puu `c3c612e0`) | [A-julkaisun regressio 47778640883](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/47778640883) | läpi: `npm run check` (Vitest 487/487), toistettavuus, manifesti, Playwright 309 läpi / 7 ohitettu |
| #244 `0a556509` (puu `fa4ca4ad`) | [Beta-regressio 47778649843](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/47778649843) ja muut tarkistukset | 24/24 läpi. Chromium 1670 läpi / 50 ohitettu, WebKit 1181 / 31, **Firefox 140 / 5** (mukana 13 uutta tallennustestiä), 0 kaatunutta |
| B `claude/225-uusi01-5-b-candidate` | beta-regression `workflow_dispatch` | katso #225:n luovutuskommentti |

## 4. A/B-protokolla ja palautuskohde

- **Sama blob:** `d110bc7b` A:ssa, #244:ssä ja B:ssä. B:n ja #244:n ero lähdetiedostoissa on täsmälleen sama kuin
  ennen korjausta (`81e67096..4660d8aa`, 134 tiedostoa).
- **A → B → A → B ja H → A → B** (`tarkista-yhteensopivuus.mjs`, sama origin ja selainprofiili): Chromium ja WebKit
  läpi. H:n lukulista siirtyi, avoimen H:n kirjoitus talletettiin kopioksi, tuntemattomat versiot säilyivät, ja
  Ensikeikka, Riffikaiku-peli, Riffiharjoitus, Kitaraharjoittelija, lukumerkinnät ja Sointuhaaste läpäisivät.
- **Ristikkäiset A/B-välilehdet:** jokainen V-poisto- ja E3-K!-koe ajettiin sekä A → B että B → A (kohta 3.2).

- **Palautuskohde:** vain UUSI-01.5:n mukainen A. Korjaamaton UUSI-01.4 (A `c1bc30cb`, B `4660d8aa`) lukee saman
  tietueen muodon, mutta palauttaa V-poiston ja E3-K!:n (malli `U-paluu-U14`, selainkoe `--negatiivinen`). Sitä ei
  pidä hyväksyä lopulliseksi palautuskohteeksi pelkän tietuemuodon perusteella. UUSI-01.3 on edelleen kielletty.

## 5. Erottelu

| Väite | Mallissa todettu | Oikeassa selaimessa todettu | Synteettinen virhesimulaatio | Testaamatta |
| --- | --- | --- | --- | --- |
| V-poisto korjattu | kyllä (12 hakua, 3 kokoonpanoa, lisäviat) | Chromium, WebKit: UI, vanhentunut ilmoitus ja lukkojono; moduulitestit | aikeen vaihto suoralla IDB-kirjoituksella | Firefox-UI; fyysiset laitteet |
| E3-K! korjattu | kyllä (22 hakua, myös lisäviat) | Chromium, WebKit: UI ja moduulitestit; **Chromium: oikea SIGKILL nollauksen jälkeen** | sulkeminen `window.close()`/sivun sulku vahvistuksen jälkeen, keskeytys `tx.abort()`, kiintiö ja lukuvirhe korvatulla `Storage`-metodilla | Firefox-UI; WebKitin prosessikaatuminen; laitteet |
| Jäännös (lukuvirhe + sulkeminen) suljettu | kyllä (U-nollaus-lukuvirhe, `nollausluku`-mutaatio) | Chromium, WebKit: nollaus hylätään | lukuvirhe korvatulla `getItem`-metodilla | todellinen LocalStorage-vika |
| UUSI-01.4 toistaa virheet (kontrolli) | kyllä | Chromium, WebKit | – | Firefox |
| C3-V1–V3 pysyvät korjattuina | kyllä | koesta-peiliristiriita Chromium, WebKit | – | Firefox |
| Firefox | – | CI (Linux-Firefox): `storage-writes.spec.ts`, 13 uutta testiä, #244 | sulkeminen, keskeytys, kiintiö ja lukuvirhe moduulitesteissä | paikallinen Firefox, koeskriptit Firefoxissa |

## 6. Jäljelle jäävät riskit

1. **E1-HV ja H-rajoitukset** (dokumentoitu, omistajan hyväksyntä tarvitaan; teksti kohdassa 7).
2. **Tuntemattoman version kopio** ei poistu *Poista eriävät kopiot* -toiminnolla. Se poistuu nollauksessa tai
   syrjäytyy kopiorajassa. Ilmoituksessa voi silloin näkyä vain *Lataa eriävät kopiot*. Käytösmuutos UUSI-01.4:ään
   nähden, joka poisti myös nämä kopiot ilman, että vahvistusikkuna mainitsi niitä.
3. **Nollaus estyy LocalStorage-lukuvirheessä.** Jos selaimen LocalStorage on pysyvästi lukukelvoton, nollaus ei
   onnistu ennen kuin sivuston tiedot poistetaan. Tallennus jatkuu.
4. **Oman historian kattavuus** voi nollauksen jälkeen laskea noin 12 revisioon. Vanhempi palautunut peili
   talletetaan kopioksi, ei estä.
5. **Aiemmat epävakaat testit** (ei korjauksen syy): ”saman välilehden jonossa, Web Locks päällä”, kuormassa
   `practice.spec.ts:117` ja macOS-WebKitin Tab-kulku `riffikaiku.spec.ts:185` (kaatuu myös `4660d8aa`:lla).
6. **Testaamatta:** Firefox paikallisesti ja koeskriptit Firefoxissa, WebKitin prosessikaatuminen, iPhone/Safari ja
   Android/Chrome fyysisillä laitteilla (iOS-simulaattoria ei tarvittu: muutos ei koske ääntä eikä mobiilin
   elinkaarta), ITP:n tallennuksen poistokäytännöt.
7. **B-ehdokkaalla ei ole PR:ää.** Sen CI käynnistetään beta-regression `workflow_dispatch`-ajona.

## 7. Omistajan päätettävä: E1-HV-jäännösriskin hyväksyntäteksti

Teksti on valmisteltu omistajan päätettäväksi. Toteuttaja ei hyväksy riskiä omistajan puolesta.

> Hyväksyn #225:n E1-HV-jäännösriskin UUSI-01.5:n tallentajalle (blob `d110bc7b`) seuraavassa muodossa.
> Historiallinen Kitaraharjoittelija (H, `main` `68b8a77` ja sitä vanhemmat) ei osallistu tallennusprotokollaan. Jos H
> on auki samassa selaimessa kuin uusi versio, H:n käyttäjälle tallennetuksi ilmoittamaa tulosta ei siirretä
> vahvistettuun tilaan eikä yhdistetä automaattisesti. UUSI-01.5 tallettaa sen ladattavaksi eriäväksi kopioksi ja näyttää
> ilmoituksen seuraavin rajoituksin:
>
> 1. Kopioita on enintään kolme avainta kohden, ja raja on yhteinen kaikille kopioille: myöhemmät H-kirjoitukset sekä
>    tuntemattoman version ja rikkinäisen arvon kopiot syrjäyttävät vanhimman.
> 2. Kopioksi päätyy vain H:n kirjoitus, jonka jokin uuden version välilehti lukee LocalStoragesta. Jos toinen
>    H-kirjoitus tai uuden version oma peilikorjaus peittää sen ennen lukua (eri prosesseissa olevien välilehtien
>    LocalStorage ei ole atominen), tulos katoaa ilman kopiota ja ilmoitusta.
> 3. Nollauksen napautuksen ja nollauksen julkaisun välillä kirjoitettu H-arvo poistuu ilman kopiota.
> 4. Tuntemattoman tallennusversion kopio voi syrjäytyä kopiorajan vuoksi.
> 5. H:n kirjoitus, joka on tavuittain sama kuin uuden version oma aiempi revisio tai nollauksen poistama arvo, korvataan
>    ilman kopiota.
> 6. Ilman Web Locksia tallennusten ja nollauksen vahvistusjärjestys voi poiketa napautusjärjestyksestä, jolloin
>    aiemmin napautettu nollaus voi poistaa myöhemmin napautetun tuloksen.
>
> Hyväksyntä koskee vain UUSI-01.5:n mukaista A:ta ja B:tä. Se ei koske palautusta UUSI-01.3:een tai korjaamattomaan
> UUSI-01.4:ään.

## 8. Toistaminen

```bash
npx playwright test tests/e2e/storage-writes.spec.ts --project=desktop
```

```bash
STORAGE_WRITES_SOURCE=<korjaamaton storage-writes.ts> npx playwright test tests/e2e/storage-writes.spec.ts -g "UUSI-01.5"
```

```bash
node tools/julkaisu/koesta-poisto-ja-nollaus.mjs <H> <A> <B> chromium|webkit|firefox [--negatiivinen]
```

`<H>`, `<A>` ja `<B>`: `python3 tools/julkaisu/kokoa-julkaisu.py --revision <commit> --profiili tuotanto --tulos <hakemisto>`
(H: `git archive 68b8a772`). Negatiivinen kontrolli: A `c1bc30cb`, B `4660d8aa`.
