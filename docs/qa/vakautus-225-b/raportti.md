# #225 työpaketti B – toiminnallinen vakauttaminen, 30.11.–1.12.2026

Draft-PR [#226](https://github.com/ristotoivanen/Musiikin-kartta/pull/226), haara `claude/225-b-vakautus`, pohja `beta` `2668ebe4`. Ei yhdistetä ilman omistajan hyväksyntää.
Lopullisen HEADin CI-ajo on kirjattu PR-kuvaukseen, koska se syntyy vasta tämän tiedoston commitin jälkeen.

## 1. #222:n neljä selainhavaintoa

| Havainto | Juurisyy | Laji | Toimenpide |
| --- | --- | --- | --- |
| WebKit: Ensikeikan uudelleenlataus kaataa sivuprosessin (`ensikeikka-toinen-ilta:294`) | Selainmoottorin virhe funktiossa `Navigation::initializeForNewWindow`. Toistuu **tyhjällä sivulla ilman sovelluskoodia**: push, push, back, push, reload (`skriptit/webkit-kaatuminen.mjs`). iOS 27.2:n Safarissa (simulaattori, Navigation API käytössä) sama sarja ei kaadu tyhjällä sivulla eikä Ensikeikassa | Testiselain (Playwright WebKit 26.0) | Ei sovelluskorjausta. Suora osoite ja uudelleenlataus katetaan uudella WebKit-testillä |
| WebKit: seiskasoinnun E/A-juurikieli väärä (`visualizer:347`) | Safari hylkää yli 100 `history.replaceState`-kutsua 10 sekunnissa. Poikkeus keskeytti käsittelyn **ennen piirtämistä**: otsikko, otelauta ja valinta jäivät edelliseen sointuun. Toistettu iOS 27.2:n Safarissa | **Sovellusvika** | Korjattu: näkymä piirtyy aina, estynyt osoite kirjoitetaan hetken kuluttua, sama osoite vain kerran |
| WebKit: Takaisin jättää fokuksen näkymän ulkopuolelle (`navigation:246`) | WebKit vierittää osoitteen ankkuriin noin 60 ms kortin palauttamisen jälkeen. iOS 27.2 Safari, beta: kortti 1170–1338 px, näkymä 714 px | **Sovellusvika** | Korjattu: kortti pidetään näkyvissä enintään sekunnin tai kunnes käyttäjä koskee sivuun. Safarissa korjauksen jälkeen 546–714 px |
| Firefox: Takaisin, uudelleenlataus ja Eteenpäin (`navigation:435`) | Playwrightin `page.reload()` hukkaa Firefoxissa eteenpäin-historian myös tyhjällä sivulla. `location.reload()` toimii oikein 16/16 tapauksessa (`skriptit/firefox-historia.mjs`) | Testityökalu | Ei sovelluskorjausta. Uusi testi käyttää selaimen omaa latausta, Firefox vihreä |

Lisälöydös: `otelautaopas-beta:91` ei ollut WebKitin aikaraja, kuten #222 luokitteli, vaan sama osoiteraja. BETA-näkymä kirjoitti osoitteen kahdesti painallusta kohti.

## 2. Korjaukset

| Commit | Sisältö |
| --- | --- |
| `ae7fe6ce` | **#220** poimittu (alkuperäinen tekijä säilyy). Katselmointi: korjaus on oikea ja rajattu, betan CSS:llä sen testeistä kaatuu 6. 200 %:n rajaus on korkeampi kuin betassa |
| `f10f27c1` | Otelautaoppaan ja Otelautakartan osoiteraja (havainto 2) |
| `5571af55` | Paluun fokus (havainto 3) |
| `32e03ebf` | **#210**: `touch-action: manipulation` vain ohjaimille yhteisessä `paavalikko.css`:ssä, tarkkuus 0. Sivua, tekstiä ja otelaudan pohjaa ei rajata. Sävelverkon lauta esti aiemmin myös nipistyksen (`pan-x pan-y`); nyt nipistys toimii siinäkin |
| `d30a204b`, `289fe73f`, `17a1b8a8` | **200 %:n teksti** (uusi P1, §3) |
| `336f8fe4` | Regressiot `vakautus-225.spec.ts`, lisätty WebKit- ja Firefox-listoihin (yksi tiedostonimi kumpaankin) |
| testin jako | `soinnut-kokonaisuudet` "v0.5 sopii …" kahtia osoitteiden mukaan (§6). Osoitteet, koot, väitteet ja aikaraja ennallaan |

Muut muuttuneet tiedostot ovat generoituja tyylitunnisteita. Sisältöä, ääniä, pedagogiikkaa, tallennusavaimia, URL:eja tai ankkureita ei muutettu. D2-soittimeen ei koskettu.

## 3. Uusi P1-löydös: suurennettu teksti kutisti palstat kirjaimen levyisiksi

Aiemmat testit mittasivat vaakavieritystä, eivät luettavuutta. Beta, 320 px / 200 %:

- **Etusivun aihekortit:** otsikolle jäi 0 px, kortti 4 198 px korkea (390 px: 25 px / 3 610 px). Nyt 156 px / 754 px (390 px: 226 px / 502 px). Myös 195 px eli iPhonen 200 %:n sivuzoom.
- **Knoppitiedon otsikko** 0 em, **Rytmin iskuruudukko** 1,0 em, **taputuskuvion nimi** 0,1 em.
- Rytmin Kuuntele-painike ylitti näytön (367–376 px / 320 px, 320 ja 360 px). Nyt ei ylitä.
- Teoriaoppaan pitkät sanat ja korvaharjoituksen tasovalinta ylittivät näytön. Nyt eivät.

![Beta ja haara, 320 px / 200 %](vertailu-320px-200.png)

**Tavallinen tekstikoko ei muutu:** jokaisen näkyvän elementin sijainti ja koko betaan verrattuna: Chromium 774 vertailua (129 näkymää × 6 kokoa) ja WebKit 504 (tuore lataus), 0 eroa. Ainoat poikkeamat ovat satunnainen harjoitustehtävä ja nuolen siirtymäanimaatio.

**Kaksi omaa virhettä löytyi ja korjattiin ennen luovutusta:** (1) ensimmäinen asetteluvertailu ajettiin vahingossa haaraa itseään vasten; oikea vertailu löysi neljä poikkeamaa, jotka korjattiin. (2) Ensimmäinen toteutus käytti `container-type`-säiliöitä ja `vw`-mittoja. WebKitissä yhdistelmä jättää media queryt vanhaan leveyteen, kun puhelin käännetään (pienoissivu: `skriptit/webkit-sailio-vw.mjs`), ja `vw` olisi laukaissut saman myös Sointujen vanhassa säiliössä. Nyt käytössä on `min(rem, px)`, kynnysfunktiot ja em-media query, ja testi kääntää puhelimen. **Älä lisää `vw`-mittoja sivuille, joilla on `container-type`.**

## 4. Aiempien korjausten säilyminen

- **#142:** vaakavieritystä ei ole, `musapelit-142` läpi kolmessa selaimessa. **#143:** `intervallimuisti` läpi (Chromium, Linux-WebKit). **#144:** `kitaran-otelaudan-geometria-144` läpi; CI:n DejaVu-fontilla 320 px / 200 %: otelauta 195 px, sävelnimen vara 4,7 px (betan korjaus 183 / 3,6 px).
- #117 ja #151: omat työt ja portti, ks. PR.

## 5. Järjestelmällinen läpikäynti

| Tarkistus | Laajuus | Tulos |
| --- | --- | --- |
| Ylivuoto, leikkautuminen, konsoli- ja verkkovirheet, nimet, ARIA-viitteet, `h1`, `lang` | 139 näkymää × 9 kokoa (320/360/390, pysty ja vaaka, 100/200 %), Chromium ja WebKit | 0 poikkeamaa teoriaoppaan taulukoita lukuun ottamatta (§7) |
| Reitit: avaus, ensimmäinen toiminto, vaakakäännös, uudelleenlataus, Takaisin | Neljän pääosion kaikki 75 sisältölinkkiä (aiheet, pelit, työkalut), Chromium ja WebKit | 75/75 kummassakin (PDF on lataus) |
| Tallennusten vikakokeet | 33 sivua × 13 tapausta (rikkinäiset arvot, estetty ja täysi tallennus, ääni puuttuu) | 429/429 |
| Päivitys ja paluu: main → haara → main → haara samalla profiililla | Chromium ja WebKit | Ei menetyksiä avauksissa; vain kaksi uutta avainta (`aihenakyma`, `kappale-sointuvihjeet`) |
| Musiikki: kaaviot ja tabulatuurit kielestä ja nauhasta laskettuna | 274 kaaviota ja tabulatuurisointua, 24 Sointupajan otetta ja niiden näytteet | 0 väärää säveltä. C7:n puuttuva kvintti ja Bm:n ja C:n osaotteet ovat tarkoituksellisia |
| Kontrasti | Kaikki sivut | Yksi P2 (§7); muut merkinnät koristeita tai lukittuja |
| Sarkainkierto | 32 näkymää × 3 kokoa, Chromium | Ei puuttuvia fokusrenkaita, näkymän ulkopuolista tai peittyvää fokusta |

## 6. Testiajot

- `npm run check`: lint, tyypit, Vitest 836/836, build ei muuta tiedostoja.
- Koko Chromium-sarja, WebKit-portti ja Firefox: lopullinen CI, ks. PR-kuvaus.
- **Ajo [46713849570](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46713849570) (`f2d422e9`): 15/16 selain- ja tarkistustyötä läpi, WebKit 6/6 kaatui 30 s:n aikarajaan** testissä `soinnut-kokonaisuudet:1631` (phone, 1200 px), jonka #222 nimesi tiukimmaksi. Parimittaus samalla runnerilla, beta ja haara vuorotellen ([ajo 46716647708](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46716647708)): Xeon 8573C beta 27,4–28,3 s, haara 27,7–28,2 s; Xeon 6975P-C beta 21,7–22,5 s, haara 21,8–22,8 s; macOS 4,1 / 4,1 s. **Syy on runnerin konetyyppi, ei muutos.** Aikarajaa ei nostettu eikä ajoa vihreytetty uusinnalla, vaan testi jaettiin kahtia (#222:n ehdotus).
- macOS-WebKit, koko sarja ilman Riffikaikua (mikrofonilupa): beta 23 kaatunutta, haara 18 (`f2d422e9`, 1428 läpi), ei uusia. Jäljellä: moottorin kaatuminen 2, Safarin sarkainoletus 9 (Linux-WebKit läpi), CDP vain Chromiumissa 6, `song-volume-scales:22` 1 (§7).
- Firefox, **koko sarja** Linuxissa näennäisellä äänilaitteella (`289fe73f`, [ajo 46498481975](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46498481975)): 742 läpi, 20 kaatui (ilman äänilaitetta 123). Luokittelu: `page.reload()` 1, liukulukuvertailu 0,00003 px 2, CDP 3, D2 ja sen äänimittaus 5, Kitaraharjoittelijan toistonseuranta 9 (§7).
- Linux-WebKit, portin ulkopuoliset kahdeksan tiedostoa (sama ajo): 395 läpi, 5 kaatui: moottorin kaatuminen 2, 73 osoitteen aikaraja 2, `responsive:184` 1 (macOS läpi). **`visualizer`, `otelautaopas-beta` ja `navigation` läpi kokonaan.**
- Mutaatiot: jokaisen korjatun tiedoston palauttaminen betan versioon kaataa vähintään yhden uuden testin. Kiertotesti kaatuu versiolla `289fe73f`.

## 7. Toistamatta jääneet, jäännösriskit ja luovutukset

**Työpaketille A (D2, ei muutettu):**
1. Firefox, näennäinen äänilaite: `song-d2-lukitus` :54, :80 ja :135 – palautuksen jälkeen "▶ Soita kappale" ei vaihdu Tauko-tilaan. Ei tiedetä, onko vika sovelluksessa vai kellon jäljittelyssä.
2. Firefox: `song-d2:21` (dekooderin viiveviite) ja `song-volume-scales:331` (signaali ennen GainNodea).
3. macOS-WebKit: `song-volume-scales:22` kaatuu samoin betassa.
4. Kontrasti 3,15:1 sointukartan "Tahti"-tekstissä (`.song-measure-number`), P2.

**Avoimet, eivät estä (P2):**
- **QA-01:** teoriaoppaan leveät taulukot vierittävät sivua vaakasuunnassa 200 %:n tekstillä. Sama tuotannossa. Teksti ja ohjaimet mahtuvat nyt; taulukoiden ratkaisu (katkaisu vai vieritysalue) on omistajan päätös.
- 195 px (200 %:n sivuzoom): Kitaraharjoittelija, Riffikaiku-valikko ja Otelautaopas BETA vierivät vaakasuunnassa. Sama betassa; WCAG:n raja on 320 px.
- Firefox: Kitaraharjoittelijan toistonseuranta ehtii näyttää runnerilla liian vähän säveliä (9 testiä). Epävakaus vai vika selviää vasta oikealla Firefoxilla ja äänellä.
- **Palautuksen riski:** jos päivityksen jälkeen palataan nykyiseen mainiin ja käyttäjä **pelaa** siellä, vanha versio tallentaa Ensikeikasta vain kappaleet 1–5 ja Riffikaiusta ilman harjoituskenttää. Pelkkä avaaminen ei muuta mitään.
- `.game-filter` on 200 %:ssa korkeampi (#220).

**Fyysiset kokeet, ei tehty:** iPhone/Safari ja Android/Chrome, erityisesti (1) kaksoisnapautus Rytmin, Sointujen, Otelaudan ja Sävelkorvan painikkeissa ja nipistyszoom samoissa kohdissa sekä Sävelverkon laudalla, (2) Takaisin aiheesta etusivulle, (3) etusivu 200 %:n sivuzoomilla ja suurella järjestelmätekstillä, (4) kääntäminen kesken harjoituksen, (5) VoiceOver ja TalkBack, (6) äänet oikealla laitteella. Simulaattorin napautuskoe jäi tekemättä, koska laitelupaa ei annettu.

## 8. Yhteensopivuus ja paketti C

- **C-5** (Ensikeikan kaatuminen): selainmoottorin virhe ilman sovelluskoodia, ei toistu iOS 27.2:n Safarissa (simulaattori). Fyysinen laite avoin.
- **C-6** (seiskasointu): raja tuli BETA-näkymässä vastaan jo 50 painalluksella 10 sekunnissa, ja näppäimen pohjassa pitäminen voi ylittää sen. Korjattu.
- **C-1** (vanha JavaScript välimuistissa) on yhä avoin **P0**, eikä sitä tehty tässä: C:n suunnitelma ajoittaa K1:n viimeiseksi A:n ja B:n jälkeen. Tämä paketti muuttaa versioimattomia tiedostoja `assets/visualizer.js` ja `assets/oppimiskartta.js`. Uusi HTML toimii myös niiden vanhojen versioiden kanssa, joten uutta riippuvuutta ei synny, mutta korjaukset näkyvät palaavalle kävijälle vasta välimuistin vanhennuttua (enintään 4 h), ellei K1 kata myös näitä.
- **C-3** (Rytmi 03:n keskeneräisyysteksti, K3) tehdään vasta tämän jälkeen, koska generoidut sivut ovat samat.

Koeyhdistäminen ilman ristiriitoja: paketti A (#227, `claude/225-a-aanentoisto`), A2 (#228), #178 ja #221. #220 korvautuu tällä. Yhdistämisen jälkeen aja `npm run build` (tyylitunnisteet).

Skriptit: `skriptit/`. Useimmat olettavat palvelimen `python3 tools/playwright-server.py` ja vertailut betan puun portissa 8931.
