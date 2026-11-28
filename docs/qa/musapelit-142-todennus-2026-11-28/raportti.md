# #142 – Musapelit 320 px / 200 %: todennus ja jälkikorjaus 28.11.2026

**Tulos:** issuen vaakavieritys oli jo korjattu betassa (PR [#147](https://github.com/ristotoivanen/Musiikin-kartta/pull/147), yhdistetty 22.11.2026). Todennus löysi kuitenkin korjauksen sivuvaikutuksen: suurennetulla tekstillä aiherajauksen numerot ja sanat katkesivat kesken. Se on korjattu pienellä CSS-muutoksella ([Draft-PR #220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220)). Mitään ei ole yhdistetty betaan tai mainiin.

| | SHA |
| --- | --- |
| `beta` työn alussa | `9600d05f13ee20ad2a63863e838cdb5b02f140e9` |
| `beta`, johon haara sovitettiin ja jota vastaan lopulliset ajot tehtiin | `f8cf3986cfbb14f8be9b979d7ad1a6aed88a54de` |
| #147:ää edeltävä `beta` ("ennen") | `5a8905694e0b29b306e473173ea8d3dde72eab53` |
| CI:ssä testattu HEAD | `3d12d2db6cf26e96a30b73eaccf5036e07b2d0af` |

CI:ssä testatun HEADin jälkeen haaraan lisättiin vain tämä raportti ja vertailukuva sekä poistettiin väliaikainen CI-tiedosto. Sovelluksen lähteet ja testit eivät muuttuneet. Betan välimuutos (PR [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219)) ei koskenut `assets/osiot.css`-, `musapelit.html`- tai `musapelit-142.spec.ts`-tiedostoja.

## 1. Alkuperäinen virhe ja juurisyy

`/musapelit.html#aihe-korva`, 320 px, 200 %:n teksti: `scrollWidth` 341 px (`#aihe-kappaleet`: 328 px). Toistui #147:ää edeltävässä puussa Chromiumissa ja WebKitissä.

`.game-filter a` oli rivittymätön `inline-flex`, jonka osat olivat aihenumero, nimi ja lukumäärä. Osien yhteenlaskettu vähimmäisleveys väleineen, sisämarginaaleineen ja reunoineen (328,9 px valitussa, lihavoidussa pillerissä) ylitti 296 px:n sisältöalueen.

Ylitys riippuu fontista: DejaVu Sansilla (CI:n `system-ui`) se toistuu, paikallisen ympäristön oletusfontilla Interillä ei toistunut.

**Muuttamattomalla betalla vaakavieritystä ei ole:** 216 mittausta selainta kohden, 0 ylitystä. Samassa ajossa "ennen"-puussa oli 16 ylitystä (341 / 328 px).

## 2. Sivuvaikutus ja sen juurisyy

#147 lisäsi linkille `overflow-wrap: anywhere`. Se pienentää flex-osien vähimmäisleveyden yhteen merkkiin, joten rivittymätön flex kutistaa numeron ja nimen vierekkäin sen sijaan, että siirtäisi ne omille riveilleen. Betassa 216 mittauksessa selainta kohden:

| Katkennut teksti | Tapauksia |
| --- | --- |
| "04", "06", "08" kahdelle riville | 144 kutakin |
| "Sävelkorva" | 8 |
| "Kappaleet" | 8 |

Issuen hyväksymisraja (`scrollWidth ≤ 320`) ei mittaa tätä, joten testit olivat vihreät.

## 3. Korjaus

`assets/osiot.css`, sääntö `.game-filter a`:

- `flex-wrap: wrap` ja `gap: 0 .375rem`: numero, nimi ja lukumäärä siirtyvät tarvittaessa omille riveilleen.
- `border-radius: 999px` → `1.375rem`: puolet 44 px:n vähimmäiskorkeudesta. Matala pilleri näyttää ennallaan, eikä korkean pillerin kaareva reuna leikkaa tekstiä.
- `overflow-wrap: anywhere` säilyy varmistuksena ylivuotoa vastaan.

Lisäksi `node tools/versioi-tyylit.mjs` päivitti tyylitunnisteen (`b2e71fa651` → `290ad2fd38`) tiedostoihin `musapelit.html`, `kitaratreeni.html`, `soittopakki.html` ja `sointipaja-prototyyppi.html`. Ylivuotoa ei piiloteta, eikä yhtään olemassa olevaa testiä muutettu.

Mitatut ja hylätyt vaihtoehdot:

- Pelkkä `nowrap` numerolle ja lukumäärälle: sanat katkesivat edelleen 200 %:ssa.
- `flex-wrap` ja vanha 999 px:n säde: teksti ylitti pillerin reunan (60 tapausta 200 %:ssa).

![Vertailu 320 px / 200 %: ennen #147:aa, beta ja korjaus](vertailu-320px-200.png)

Kuva: paikallinen Chromium 153, DejaVu Sans.

### Hinta: rajaus on 200 %:ssa korkeampi

Rajauksen korkeus pikseleinä, `#aihe-korva`, juurifontti 200 %:

| Fontti ja leveys | Ennen #147:aa | Beta | Korjaus |
| --- | --- | --- | --- |
| DejaVu 320 | 481 | 516 | 695 |
| DejaVu 360 | 481 | 446 | 660 |
| DejaVu 390 | 446 | 446 | 660 |
| Inter 320 | 481 | 481 | 695 |
| Inter 360 | 446 | 446 | 660 |
| Inter 390 | 446 | 446 | 590 |

100 %:ssa rajauslinkkien geometria on mittauksissa sama kuin betassa.

## 4. Testitulokset

### Lopullinen Linux-CI

[Ajo 46175297301](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46175297301), Playwright 1.56.1, Chromium 141.0.7390.37, WebKit 26.0.

| Tarkistus | Korjaus | Muuttamaton beta |
| --- | --- | --- |
| `npm run check` | 836/836 ja build (2. yritys, ks. alla) | 836/836 ja build |
| Koko Chromium-regressio (`desktop` + `phone`, ei uusintayrityksiä) | **1414 läpi, 50 ohitettu, 0 virhettä** | 1402 läpi, 50 ohitettu, 0 virhettä |
| Kohdennetut, Chromium desktop + phone | 122 läpi, 12 ohitettu | – |
| Kohdennetut, WebKit desktop + iPhone-emulaatio | 122 läpi, 12 ohitettu | – |
| Uudet testit betan CSS:llä (mutaatio), Chromium ja WebKit | 6 kaatuu (200 %), 6 läpi (100 %) | – |
| Vertailuskripti, Chromium ja WebKit | ei poikkeamia | ks. kohta 2 |

Kohdennetut testit: `musapelit-142.spec.ts`, `osiot.spec.ts`, `betapelien-navigointi.spec.ts`. Regressioiden 12 testin erotus on tämän PR:n uudet testit (6 per projekti).

Lisäksi ajettiin generaattorien `--tarkista`, tyyliversioiden tarkistus ja linkkitarkistus (127 sivua, 3104 viittausta, 0 ongelmaa). Paikallinen `npm run check` lopullisesta puusta ilman väliaikaista CI-tiedostoa: 836/836 ja build.

### Uudet testit

`Aiherajauksen numerot ja sanat pysyvät ehjinä` 320 / 360 / 390 px × 100 / 200 %, viisi Musapelien reittiä. Testi kaatuu, jos rajauslinkin sana jakautuu usealle riville tai teksti ylittää pillerin pyöristetyn reunan.

### Vertailuskripti (`todenna.mjs`)

216 mittausta puuta ja selainta kohden: työpöytä ja puhelinemulaatio, kaksi fonttiasetusta (CI:ssä molemmat DejaVu), 320 / 360 / 390 px, 100 % sekä kaksi 200 %:n suurennustapaa, kuusi reittiä.

- Korjaus: 0 `scrollWidth`-ylitystä, 0 leikattua sisältöä, 0 näkymän ulkopuolista tekstiä, 0 alle 44 px:n rajauslinkkiä, 0 katkennutta sanaa, 0 reunan ylitystä.
- Rajauksen saavutettavuuspuu on sama kuin betassa.
- Näppäimistö: Chromium 7/7 (sarkainkierto ja Enter), WebKit 5/5 (vain Enter).
- Pelikorttien navigointi: 38/38 sekä korjauksella että betalla, molemmissa selaimissa.

Paikallinen koko sivun pikselivertailu 100 %:ssa (Chromium 153, pohja `9600d05`; Inter, DejaVu, Liberation; 320–1280 px): 54/54 identtistä.

Ajo uudelleen: `node docs/qa/musapelit-142-todennus-2026-11-28/todenna.mjs --beta=<betan työpuu> --ennen=<5a89056:n työpuu>`.

## 5. Betan omat virheet erillään tästä muutoksesta

| Havainto | Missä | Tulkinta |
| --- | --- | --- |
| `riffikaiku-pipeline.test.ts` "mitattu kynnys…" 5000 ms:n aikakatkaisu | Paikallisesti muuttumattomalla betalla `9600d05` (835/836) ja lopullisen CI:n 1. yrityksellä tässä haarassa (835/836, 5079 ms) | Tunnettu epävakaus [#217](https://github.com/ristotoivanen/Musiikin-kartta/issues/217); korjaus-PR [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) on avoin. Saman commitin 2. yritys 836/836. Ei korjattu tässä. |
| `otelautaopas-beta.spec.ts:282` desktop, 30 s:n aikakatkaisu | Muuttumaton beta `9600d05`, [ajo 46172969245](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46172969245): 1361 läpi, 50 ohitettu, 1 virhe. Samassa ajossa korjaus: 1374 läpi, 0 virhettä | PR #219 käsitteli testiä; `f8cf398`:lla ei virheitä. |
| `npm run check` muuttaa `pelit/ensikeikka`-tiedostoja | Paikallinen build | Muutos palautettiin; ei kuulu PR:ään. |

Tämän muutoksen aiheuttamia regressioita ei ajoissa löytynyt.

## 6. Jäljelle jäävät riskit ja puutteet

- Rajaus vie 200 %:ssa enemmän pystytilaa, ja lukumäärä siirtyy omalle rivilleen (kohta 3).
- Sana, joka ei mahdu pilleriin yksin (suurempi suurennus tai uusi pitkä aihenimi), katkeaa edelleen ylivuodon sijaan.
- Pelikorttien pitkät sanat katkeavat 200 %:ssa kesken (esim. "Ensikeikka", "Virtuaalikitara"). Sama kuin betassa; ei korjattu.
- Rasituskoe, vaatimusten ulkopuolella: **400 %:n tekstikoko** 320 px:llä tuottaa 365 px:n sivun sekä betassa että korjauksella päävalikon "Kitaratreeni"-linkin takia. 300 %:ssa ylitystä ei havaittu.
- Ei testattu: fyysinen iPhone/Safari ja Android/Chrome, VoiceOver, TalkBack, selaimen tai käyttöjärjestelmän oma tekstisuurennus (testi suurentaa fontin CSS:llä), iOS:n järjestelmäfontti, WebKitin sarkainkierto, vaaka-asento.
- Ensimmäisessä vertailuajossa WebKit-sivu kaatui kerran navigointikokeessa. Skripti muutettiin käyttämään korttikohtaista sivua; kaatuminen ei toistunut kahdessa seuraavassa ajossa. Syytä ei selvitetty.
- Avoimet Sointipaja-PR:t (#188–#192, #194, #201) muuttavat osin samoja HTML-tiedostoja. Yhteensopivuutta ei testattu; sovituksen jälkeen aja `node tools/versioi-tyylit.mjs`.

## 7. Suunnittelu ja katselmointinäyttö

Ohje: `docs/suunnittelu/suunnittelu-ja-pr-katselmointi.md` §9.

- **Issue / SHA / URL:** #142; SHA:t yllä; esikatselu https://claude-142-aiherajaus-rivity.musiikin-kartta.pages.dev/musapelit.html#aihe-korva
- **Riski ja rajaus:** pieni CSS-korjaus yhteen komponenttiin. Käyttäjän kulku, sisältö, ääni ja tallennus eivät muutu.
- **Oppija ja tavoite:** suurennettua tekstiä käyttävä puhelinkäyttäjä rajaa pelit aiheen mukaan. Tulos ei mittaa oppimista.

| Kohta | Tila | Näyttö tai syy |
| --- | --- | --- |
| UX-1 aloitus, suora linkki, paluu | todennettu (emulaatio) | Kohdennetut testit ja korttinavigointi 38/38 |
| UX-2 ilman JavaScriptiä | todennettu (emulaatio) | `musapelit-142.spec.ts` |
| UX-2 tallennukset ja latausvirheet | ei sovellu | CSS-muutos |
| A11Y-1 näppäimistö | todennettu Chromiumissa; WebKitin sarkainkierto ei testattu | Vertailuskripti ja testit |
| A11Y-2 fokus | todennettu (emulaatio) | Olemassa oleva fokustesti; ei vaakanäkymässä |
| A11Y-3 nimet | todennettu automaattisesti; ruudunlukija ei testattu | Saavutettavuuspuu sama kuin betassa |
| A11Y-4 kontrasti | ei sovellu | Värit eivät muutu |
| A11Y-5 suurennus ja reflow, aiherajaus ja Musapelien reitit | todennettu (CSS-suurennus) 320 / 360 / 390 px; aito laite ei testattu | Testit ja vertailuskripti; kortit ja 400 % ks. kohta 6 |
| A11Y-6 kosketuskohteet | todennettu (emulaatio) | Rajauslinkit ≥ 44 px |
| A11Y-7 asento ja liike | ei testattu (asento), ei sovellu (liike) | |
| AUDIO-1/2, MIC-1/2 | ei sovellu | Ei ääntä eikä mikrofonia muutoksessa |
| DEVICE-1 | ei sovellu mobiiliäänelle; fyysinen laite ei testattu | |
| PED-1–5 | ei sovellu | Sisältö ei muutu |
| Käyttäjäkoe | ei sovellu | Pieni korjaus (§7) |

Katselmoija ja päätös: avoin.

## TEHTÄVÄN LUOVUTUS PÄÄKESKUSTELUUN

- **Tehtävä ja tila:** #142 – **VALMIS** katselmointiin (Draft-PR; ei yhdistetty).
- **Tavoite, lähtö-SHA ja lähteet:** toista, korjaa ja testaa 320 px / 200 %:n vaakavieritys. Alku `9600d05`. Lähteet: #142 kommentteineen, #54, #147, avoimet PR:t, `CLAUDE.md`, katselmointiohje.
- **Tehty:** alkuperäisen virheen toisto ja todennus korjatuksi; sivuvaikutuksen korjaus; testit; dokumentaatio.
- **Ei tehty:** yhdistäminen, julkaisu, #142:n tai #54:n tilamuutokset, muiden issueiden tai haarojen muutokset, fyysiset laitekokeet.
- **GitHub:** issue #142, Draft-PR #220, haara `claude/142-aiherajaus-rivitys`; lopullinen HEAD näkyy PR:ssä.
- **Testit ja puuttuvat kokeet:** kohdat 4 ja 6.
- **Avoimet virheet, riskit ja riippuvuudet:** kohdat 5 ja 6; #218 poistaisi `check`-ajon tunnetun epävakauden.
- **Omistajan päätökset:** (1) hyväksytäänkö korkeampi rajaus 200 %:ssa, vai suljetaanko #220 ja jätetään #147:n tila; (2) suljetaanko #142 ja merkitäänkö se #54:ään.
- **Suositeltu seuraava rajattu tehtävä:** kokeile esikatselu fyysisellä iPhonella suurennetulla tekstillä.
- **Mihin ei vielä saa koskea:** `main`, tuotanto ja muiden toimijoiden haarat; #220:tä ei yhdistetä ilman omistajan hyväksyntää.
