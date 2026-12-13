# #225 P5 – Hyväksyntämatriisi: L5, V4, tallennuseheys ja integraatio

**Tila 13.12.2026: päättynyt, historiallinen hyväksyntäaineisto.**
- Matriisi koskee P3:n koe-ehdokasta C1 `e67641e4` ja sen lähteitä 8.12.2026.
- Uudempi H6-integraatio (H6-A `4098d110`, H6-portti `9e4ce602`, H6-B `ed3dc8f0`) korvaa C1:n.
- Tuotantojulkaisun valmistelu jatkuu H6-loppukatselmoinnissa. Suositukset eivät siirry H6:lle sellaisinaan.
- Löydösten jälkitila ja H6-tarkistukset ovat tiedostossa [h6-katselmoijalle.md](h6-katselmoijalle.md).

**Laadittu:** 8.12.2026, täydennetty 13.12.2026 (Claude, pilvi). **Kyse on suosituksesta, ei hyväksynnästä.**
- Mitään ei ole yhdistetty eikä julkaistu.
- L5-paketit, L5.5:n tutkimus, P2b-prototyyppi ja V4:n alkuperäinen toteutus ovat Clauden tekemiä. Tämä matriisi ei siksi ole niiden riippumaton katselmointi.
- Riippumattomaksi katselmoinniksi merkitään vain #225:ssä kirjatut muiden tekemät katselmoinnit.

Tilat: **todennettu / puute / ei testattu / ei sovellu**. Suositukset: **GO / GO KORJAUKSIN / NO-GO**.
Jokaiselle paketille annetaan kaksi suositusta: seuraava askel (riippumaton katselmointi ja integraatio betaan) ja tuotanto.

## 1. Suositukset työpaketeittain

| Työpaketti | Lähde (HEAD) | Seuraava askel | Tuotanto | Perustelu ja ehdot |
| --- | --- | --- | --- | --- |
| **L5** D2-saumojen regressiosuoja | #242 `def87dfc` | **GO KORJAUKSIN** | **NO-GO** | Ehdot: muu kuin Claude katselmoi; L5.5:n K1–K3 (A1/A2-dokumentaatio ja luokittelumenettely porttiin) tehdään; g8 luokitellaan tai omistaja hyväksyy sen avoimeksi. Näyttö: L5-matriisi ([luovutus](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7506706538)) ja C1:n regressiot (kohta 2). |
| **L5.2** saumakorjaus V1/V2 | #245 `880bf19c` | **GO KORJAUKSIN** | **NO-GO** | Kuten L5. Lisäksi fyysiset kokeet A14–A17 ja F5 ennen tuotantoa. |
| **L5.3** R1-A ja d-testi | #248 `bdffcc50` | **GO KORJAUKSIN** | **NO-GO** | Kuten L5. |
| **L5.4** A3-valjas, A4 ja A1/A2-kirjaus | `042f78f5` | **GO KORJAUKSIN** | **NO-GO** | Muutokset ovat vain tiedostoissa `tests/` ja `docs/`. Fyysiset kokeet A18, A18-b, C9, F6, F4 ja kellovahti. |
| **L5.5 / P1** A1/A2:n juurisyy | `qa/225-l55-webkit-a2` `27f336c2` | **GO** (tulos käyttöön) | ei sovellu | Tutkimustulos: H-GC on todennettu ennalta kirjatulla päätössäännöllä (E3a: 43 / 0 tapahtumaa, p = 1,1·10⁻¹³). Lukon kilpailua ei havaittu suoraan, ja E3b on epäselvä. Tuotannon `HTMLAudioElement` ei altistu; beta ja L5 altistuvat WebKitissä. |
| **L5.5 / P2a** WebKit-virheraportin luonnos | `qa/225-l55-webkit-a2` `d1babdd9` | **GO KORJAUKSIN** (lähetys omistajan päätöksellä) | ei sovellu | Toistimen validointi: ajo 1 jäi alle ennalta kirjatun rajan; korjauksen jälkeen ajo 2 täytti sen. Raporttia ei ole lähetetty ulkoiseen virheseurantaan. |
| **L5.5 / P2b** kiertotavan prototyyppi | `qa/225-l55-kiertotapa` `5c22d50d` (testattu koodi `dd4cc86f`/`499f2486`) | **GO KORJAUKSIN** (jatkotutkimukseen, ei integraatioon) | **NO-GO** | Ennakkokirjattujen sääntöjen mukaan toimiva QA-prototyyppi testatussa rajauksessa (kohta 3). Ehdot ennen kuin sitä harkitaan tuotantoon: muu kuin Claude katselmoi sen, ennakkokirjattu A1/A2-otosajo osoittaa pudotusten loppuvan, jälkisoiton kuorma mitataan ja laitekokeet tehdään. |
| **V4** iOS-äänisessio ja mikrofoni | #237 `610de840` | **GO KORJAUKSIN** | **NO-GO** | Riippumaton uusintakatselmointi: lähde GO ja integraatio GO KORJAUKSIN ehdoin (a)–(d) ([päätös](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7447021027)). V4-RE-02 on GO ([katselmointi](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7455621463)). Ehtojen tila on kohdassa 4. Fyysiset kokeet M5, M6, M7, M8, M9, M11, M13 ja laitekoeohjeen vaiheet 1–6 ovat pakollisia. |
| **Tallennuseheys** (UUSI-01.6 B:ssä, #244) | B `90554611`, #244 `04dbbdc6` | **GO KORJAUKSIN** | **NO-GO** | SIM-225.2: tallennusprotokolla GO (simulaattori), UI GO KORJAUKSIN ja tuotanto NO-GO ([yhteenveto](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7505617232)). UUSI-01.7 (S2-01–S2-04) puuttui C1:stä. Se julkaistiin myöhemmin 8.12.2026 (#244 `ecaf14f7`, B `8eca9137`); sen hyväksyntä kuuluu H6-katselmointiin. #244 ei muuta B:n puuta. C1:n tallennuseheyden e2e-testit Chromiumissa ja WebKitissä menivät läpi. |
| **L1** julkaisualue ja **L1.6** julkaisusuojat | #234 `79e39603`, #246 `62ac5980` | **GO KORJAUKSIN** | **NO-GO** | L1.4:n riippumaton katselmointi: GO KORJAUKSIN ([yhteenveto](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7475705448)). L1.6 odottaa muun kuin Clauden kohdennettua uusintakatselmointia. Bootstrap ja B-koe tarvitsevat omistajan luvat. C2:n koeyhdistäminen oli puhdas eikä muuttanut julkaisujoukkoa. |
| **Integraatio** C1 (B + #244 + L5) | `e67641e4` | **päättynyt** (historiallinen kuivaharjoitus, ei RC) | **NO-GO** | Teknisesti johdonmukainen ([P3](README.md)), ja kaikki viisi CI-ajoa onnistuivat. Lähtöversiot eivät olleet hyväksyttyjä, ja UUSI-01.7 puuttui. H6 korvaa C1:n; uutta yhdistelmää ei koota (toimeksianto 13.12.2026). |

**Tuotanto on NO-GO kaikille paketeille.**
- Fyysiset kokeet puuttuvat kaikilta, eikä yhtäkään lähdettä ole hyväksytty yhdistettäväksi.
- SIM-225.2 piti tallennuksen tuotannon NO-GO:na.
- Julkaisuportin käyttöönotto on tekemättä.

## 2. Näyttö luokittain

### Varmennetut korjaukset (todennettu CI:ssä tai katselmoinnissa; fyysisesti ei testattu)

| Korjaus | Näyttö |
| --- | --- |
| L5.2:n saumaviat V1/V2 ja L5.3:n R1-A | L5-matriisi CI 47987931527: Chromium 142/142 ×2, Firefox 142 (69 + 2 perusteltua ohitusta kummallakin kuormalla), WebKit 141/142 (A2-u2) ja 142/142. 21/21 mutanttia havaittu. |
| L5.4:n A3-valjaskorjaus | L5.4:n esiehtohylkäyksiä 0 kaikissa 33 CI-työssä; paikallinen vikakoe 2/2. |
| A4: c-testin kellovahti esiehtona | Paikallinen Chromium 141 8/8, vikakoe 3/3, positiivinen ja negatiivinen kontrolli. |
| V4-RE-02 | Riippumaton katselmointi GO (issuecomment-7455621463). |
| Tallennuseheys UUSI-01.2–01.6 | Riippumattomat katselmoinnit ja SIM-225.2 (protokolla GO simulaattorissa). |
| Yhdistelmä C1 | Beta-regressio [48048069531](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048069531) success: Vitest 942/942, Chromium 1822 läpi / 50 ohitettu / 0 kaatui, WebKit (Linux) 1191 / 31 / 0, Firefox 145 / 5 / 0, bundlet, generoinnit, ääniaineistot ja julkaisualue. Lisäksi D2-saumat Firefox, #117 ja #151 success. macOS-WebKit D2 [48048074118](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048074118) success: 263 läpi, 1 ohitettu, 0 kaatui. |

### Avoimet sovellusvirheet

| Virhe | Taso | Tila |
| --- | --- | --- |
| g8: soiton käynnistymisen esiehto epäonnistui WebKit-kontrollissa (desktop, 48 kHz) | avoin | Juurisyy osoittamatta. Yhteyttä A1/A2:een ei ole. |
| S2-01–S2-04: tallennusilmoitusten käyttöliittymä (SIM-225.2) | P3 | C1:ssä avoin. Korjattu UUSI-01.7:ssä (#244 `ecaf14f7`, B `8eca9137`), jonka CI-näyttö on #225:ssä 8.12.2026. Riippumaton hyväksyntä: ei tiedossa. |
| Ehdokkaan kuvio B (stop + disconnect) jättää WebKitissä lähteet päättymättä | P2 (P4 / L-2) | Sovelluksen kuvio laukaisee moottorin käytöksen (ks. seuraava taulukko). Vahvistui 13.12.2026 sovelluspolussa: 12/12 ja 9/27 päättymättä (kohta 3). Betan soittimessa on sama kuvio (ei mitattu). Mahdolliset korjaukset ovat BL tai P2b (QA). |

### Selainmoottorivirheet (WebKit 26.0; Chromium 141 ja Firefox 142 eivät oireile)

| Virhe | Näyttö | Sovelluksen kannalta |
| --- | --- | --- |
| A1/A2: roskienkeruun merkitsijä ottaa soivan lähteen prosessilukon, ja `tryLock()` epäonnistuu (H-GC) | L5.5 P1, E3a | 2,7 ms hiljaisuutta ja 2,7 ms:n jättämä yhdessä raidassa palan loppuun asti. Esiintyvyys rasitustesteissä 2/820. Kuultavuus ja tavallinen käyttö: ei testattu. |
| Irrotettu, pysäytetty AudioBufferSourceNode ei pääty, vaan jää kontekstiin, kunnes konteksti suljetaan | P2b vaihe 1: Linux 60/60, macOS 54/60 päättymättä | Muisti- ja suoritinvaikutusta ei ole mitattu. |

### Testivaljaan virheet (korjattu tai kirjattu)

| Virhe | Korjaus |
| --- | --- |
| A3: L5-valjaan esiehto (L5.4) | Korjattu `fcc47f0a`:ssa. |
| P2b-vapautumiskoe ajo 1: virhetulos peittyi TypeErroriin | Korjattu `?? {}`:llä ja `virhe`-tulosteella. Uusinta onnistui. |
| P2b-elinkaarikoe: macOS-WebKitin palvelimen URL-valmiustarkistus aikakatkesi 60 s:ssa molemmissa töissä ennen testejä (ajo 48046231577) | **Juurisyy todennettu:** `HTTPServer.server_bind()` tekee `getfqdn()`-käänteishaun ennen `listen()`-kutsua. Haku kesti macOS-Intel-runnerilla 35 s. Korjaus on jo #235:ssä (`416498d0`, riippumaton katselmointi GO KORJAUKSIN). Se on B:ssä ja C1:ssä, mutta ei betassa eikä L5-pinossa, joista P2b-haara lähti. Uusinta 48048588619 meni läpi porttitarkistuksella, joka sietää viiveen. Kirjattu kiertotapa-README:n kohtaan 3.5. |
| E3-kirjaus: lukema 8/16 | Oikea lukema on 7/16 (L5.5 README). Korjaus ei muuta E3:n päätössääntöjä eikä tulosta. |

### Epäonnistuneet esiehdot

- g8 (L5, WebKit-kontrolli): soitto ei käynnistynyt. Tulos on hylkäys, eikä sitä luokiteltu.
- A4: kellovahdin pysäytys raportoidaan epäonnistuneena esiehtona, ei soittimen virheenä (näin suunniteltu).
- P2b-elinkaarikoe: kontrolli ”vapaa ≥ 1 kerätty” on WebKitin esiehto (sääntö 2). Esiehto täyttyi: 3/3 molemmissa WebKit-töissä.

### Infrastruktuurivirheet

- P2b-vapautumiskokeen macOS-ajo 48040839782 aikakatkesi, syy tuntematon. Lievennysten jälkeinen uusinta 48043223478 onnistui.
- Tästä ympäristöstä ei voinut ladata Actions-artefaktien blob-isännältä (g8:n virheteksti, L5-täydennys).
- Firefox tarvitsee Linux-CI:ssä PulseAudion null-sinkin. Se on ympäristön esiehto, ei sovellusvirhe.

### Fyysiset kokeet (kaikki EI TESTATTU)

| Paketti | Kokeet |
| --- | --- |
| L5 / L5.2 / L5.4 / L5.5 | A14–A17, F5, A18, **A18-b** (mittaava koesivu iPhone Safarissa ja Mac Safarissa, vertailuna Android Chrome), C9, F6, F4, kellovahti |
| V4 | M5, M6, M7, M8, M9, M11, M13, laitekoeohjeen vaiheet 1–6 |
| Tallennus | SIM-225.2 tehtiin simulaattorissa. Oikean laitteen palautuskokeet ovat [julkaisupöytäkirjassa](../225-julkaisuehdokas/julkaisupoytakirja.md). |
| Julkaisu | iPhone/Safari, Android/Chrome, Firefox oikealla äänilaitteella, VoiceOver ja TalkBack, oikea kitara ja mikrofoni, Cloudflaren esikatselu ja palautus |

### Omistajan riskipäätökset

1. **A1/A2:** hyväksytäänkö tunnettuna WebKit-virheenä luokittelumenettelyllä (K2) vai odotetaanko A18-b:n laitetulosta?
2. **Lähdevuoto (kuvio B):** hyväksytäänkö ja seurataanko, tehdäänkö BL-korjaus vai jatketaanko P2b-prototyypin riippumattomaan katselmointiin?
3. **g8:** estääkö se integraation?
4. **WebKit-virheraportti:** lähetetäänkö se (P2a) ja missä muodossa?
5. **UUSI-01.7:** odotetaanko sitä ennen integraatiota vai integroidaanko UUSI-01.6 ja korjataan myöhemmin? Tilanne
   13.12.2026: UUSI-01.7 on julkaistu, ja päätös siirtyy H6-katselmointiin.
6. **Julkaisuportti:** L1/L1.6:n uusintakatselmointi (muu kuin Claude), bootstrap, B-koe ja Cloudflaren koontiasetus (P4 / L-1).
7. **npm audit:** erillinen kehitystyökalujen päivitystehtävä (P4 / L-4).
8. **Tietosuoja:** Cloudflare Web Analytics ja paikallistallennus tietosuojaselosteessa (P4 / L-9 ja L-11).
9. **Tuote:** `sointipaja-prototyyppi.html`-osoitteen nimi pysyvänä osoitteena (P4 / L-6).

## 3. P2b-prototyypin tulos

Lähde: [kiertotapa-README 3.5](https://github.com/ristotoivanen/Musiikin-kartta/blob/qa/225-l55-kiertotapa/docs/qa/225-l55-kiertotapa/README.md).

**Ajot.**
- Uusinta [48048588619](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048588619): 6/6 elinkaarityötä
  läpi, WebKit 26.0 macOS 15.7.9 Intel.
- Yksikkö- ja regressioajo [48046231577](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48046231577):
  Vitest 876/876. D2-, L5.2-, L5.3- ja R1-A-regressiot: WebKit macOS 263 läpi / 1 ohitettu / 0 kaatui, Firefox 69 / 2 / 0,
  Chromium desktop 135 / 0 / 0 ja phone 134 / 1 / 0.

| Mittari (WebKit) | Prototyyppi | Ehdokas | Ennakkokirjaus |
| --- | --- | --- | --- |
| Soivien sovelluslähteiden kääreitä kerätty roskienkeruussa | 3/3 | 0/3 | prototyyppi ≥ 1, ehdokas 0 |
| Kontrollit: vapaa / viitattu | 3/3 / 0/3 | 3/3 / 0/3 | vapaa ≥ 1, viitattu 0 |
| Päättymättömät tauon, jatkon ja kelausten jälkeen | 0/12 | 12/12 | prototyyppi 0, ehdokas ≥ 1 |
| Pitkä soitto 60 s loopin sauman yli: alivuodot, poikkeama kellosta ja päättymättömät | 0, 3 ms, 0/27 | 0, 0 ms, 9/27 | 0 alivuotoa, < 50 ms, prototyyppi 0 |

**Tulkinta päätössäännöillä:**
- Sääntö 2 (esiehto) täyttyi.
- Sääntö 1: kaikki tarkistukset läpi, joten kyse on toimivasta QA-prototyypistä testatussa rajauksessa.
- Sääntö 3: A1/A2-tyyppistä pudotusta ei näkynyt WebKitin regressioissa. Harvinaisen ilmiön puuttuminen yhdestä ajosta
  ei kuitenkaan osoita, että pudotukset loppuvat.
- Sääntö 4: tulos ei ole tuotantopäätös.

**Mitä tulos osoittaa:**
- Prototyyppi poistaa WebKitissä H-GC:n edellytyksen: soivan lähteen kääre ei pysy elossa.
- Prototyyppi poistaa kuvion B lähdevuodon.

**Mitä se ei osoita:**
- A1/A2-pudotusten loppumista.
- Mykistetyn jälkisoiton kuormaa.
- Muistin käytöstä laitteilla.

## 4. V4:n integraatioehdot C1:ssä

| Ehto (issuecomment-7447021027) | Tila C1:ssä |
| --- | --- |
| (a) generoidut tiedostot kootaan uudelleen yhdistetyistä lähteistä | **todennettu**: `npm run build` ja `tarkista-bundlet` puhdas. Lähteet eivät kuitenkaan ole vielä hyväksyttyjä. |
| (b) V4-testit yhdistetylle puulle ja V4-RE-02 | **todennettu**: Vitest 942/942 ja Beta-regression WebKit- ja Chromium-sarjat (mikrofonin elinkaari mukana) läpi. V4-RE-02 on GO katselmoinnissa. |
| (c) macOS-WebKit-portti | **todennettu C1:lle**: ajo [48048074118](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/48048074118) success, 263 läpi, 1 ohitettu, 0 kaatui. Näyttö koskee vain `e67641e4`:ää, ei H6:ta. |
| (d) #238:n ja #241:n tallennusratkaisu hyväksytään ensin | **puute**: molemmat ovat yhä luonnoksia. |
