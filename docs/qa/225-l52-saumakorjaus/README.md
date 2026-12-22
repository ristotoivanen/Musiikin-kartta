# #225 / L5.2 – D2:n saumavikojen V1/V2 korjaus

Pinottu PR #242:n päälle (`claude/225-l5-d2-saumat`, `def87dfc`). Haara `claude/225-l52-saumakorjaus`.
Lähtö: beta `334d3a84`. Omistajan päätökset (#225): vaihtoehto A, M-L5-2b hyväksytty, V1/V2 ei jäännösriskiksi,
pelkkä rajan nosto ei kelpaa, Firefoxille pysyvä portti, fyysiset kokeet pakollisia.

| Tiedosto | Sisältö |
| --- | --- |
| [juurisyy-ja-ratkaisu.md](juurisyy-ja-ratkaisu.md) | Juurisyyt, vaihtoehdot A-uusi ja A-molemmat, valinnan perustelu ja jäännösriski R1 |
| [menetelma.md](menetelma.md) | Mittauksen muutokset L5:een, valjaan rajoitteet ja Firefoxin 288 kehyksen löydös |
| [hyvaksyntapoytakirja-v1-v2.md](hyvaksyntapoytakirja-v1-v2.md) | RC-pöytäkirjan ja D2-laitepöytäkirjan lisärivit (A14–A17, F5) |
| [skriptit/mutaatiot.mjs](skriptit/mutaatiot.mjs) | Mutaatiokokeet erillisessä työpuussa (bundle käännetään lähteestä) |
| [skriptit/yhteenveto.py](skriptit/yhteenveto.py) | Playwrightin JSON-raporttien yhteenveto (tulokset, purkuajat, ennakot, aloitusviive, allas) |

## Muutos

| Commit | Sisältö |
| --- | --- |
| `9ffd5949` | `chunkPlayer.ts`: jos istunnon ensimmäinen osuus soisi alle `PREPARE_SECONDS` (1 s) eikä seuraava pala ole valmiina, seuraava pala (kappaleen lopussa loopin alku) puretaan ennen aloitusta. Lisäksi 6 yksikkötestiä |
| `3b7bdfbb` | Saumatestit: valjaan laajennus ja `song-d2-saumakorjaus.spec.ts` (16 testiä) |
| `63773c0a` | **Firefox-portti erillisenä:** `.github/workflows/d2-saumat-firefox.yml` ja `playwright.regressio-d2-firefox.config.ts` (uudet tiedostot) |
| `a3ab2cbf` | `chunkPlayer.ts`: purun jälkeinen tuore aloitus kompensoi pääsäikeen kellon viiveen (`clockLag`, Firefox). Lisäksi yksikkötesti |
| `6b8558ae`, `e63aed8f`, `651d5bac`, `61f3c6df`, `2e0e12d7` | Valjaskorjaukset: g6:n saumat ja nauhuri, d-testin taukoesiehto ja sen yläraja, f-testin näytteistys (menetelma.md) |
| `8b8cbc5e`, `da1f544a` | `chunkPlayer.ts`: tuore aloitus odottaa kontekstin kellon päivitystä, enintään 100 ms (`freshClock`), ja havaittu päivitysväli lisätään ennakkoon (Firefox kuormitettuna). Lisäksi yksikkötesti |

Sovelluksen muutos on vain `harjoittelija/chunkPlayer.ts` (+109 / −5 riviä: 65 koodia, 39 kommenttia) ja käännetty bundle.
- Ennallaan pysyvät `LATE_FRAMES`, `LOOKAHEAD_SECONDS`, `START_LEAD_SECONDS`, altaan koko (4 paikkaa), varasoitin,
  A/A2-korjaukset, PCM-referenssit ja B1–B6-testit.
- Yhteisiin työnkulkuihin, haarasuojaukseen ja Cloudflareen ei koskettu.
- Kaikki commitit alkavat `[CF-Pages-Skip]`.

## Testit

L5:n 15 testiä ovat ennallaan, myös alkuperäinen 9,95 s:n kelauskoe (c). Valjaan tiukennukset koskevat myös niitä:
ennakko ≥ 1024 kehystä ja pidempi vertailuikkuna tarvittaessa. Uudet testit ajetaan molemmilla taajuuksilla
(48 ja 44,1 kHz):

| Testi | Tilanne | Väite |
| --- | --- | --- |
| g1 V1 | Kelaus 9,95 s. Seuraavan palan purku pidätetään 18 ms:ään ennen saumaa | Kaikkien palojen ennakko ≥ 1024 kehystä. Sauma 10 s jatkuva, sisältö ja renderöity ääni oikein |
| g2 V2 | Kelaus 9,95 s, purku +300 ms, kitara pois odotuksen aikana | Ei alivuotoa eikä aukkoa. Tasot 0,85/0/0,78 ja yksi aloitus |
| g3 | Viisi nopeaa kelausta saumojen lähelle ja kaksi taukoa/jatkoa, lopuksi 9,95 s | Viimeinen istunto saumaton, ei alivuotoa eikä altaan täyttymistä, allas ≤ 4 paikkaa |
| g4 | Looppi, loopin alku poistettu altaasta, kelaus 0,05 s ennen loppua, purku +200 ms | Loopin sauma (loppu → 0) jatkuva, kohta kiertää vain saumassa |
| g5 | Ilman looppia kelaus 0,05 s ennen loppua | Soi loppuun, pysähtyy loppukehykseen (renderöity), tila Soita |
| g6 | Sovellusvaihto 9,97 s:ssa, paluu ja Soita (uusi AudioContext) | Jatko samasta kohdasta ±1 ruudukko, todelliset saumat 10 ja 20 s jatkuvia |
| g7 | Hidas yhteys: kelaus 9,95 s, seuraavan palan tavut puuttuvat | Odotus näkyy, kohta ei etene hiljaa, ei esivalmistelua puuttuvista tavuista. Jatko saumasta |
| g8 | Verkkovirhe kelauksen odotuksessa | Virhe näkyy, kohta säilyy, Soita jatkaa saumattomasti |

## Testimatriisi

- **Lopullinen koodi:** PR-haaran testikoodi `2e0e12d7`, soitin `da1f544a`.
- **Ajot:** QA-haaran commit `b2f3d803` = PR-haara yhdistettynä tutkimustiedostoihin. Matriisi 47649746756 ja
  Firefox-portti 47649746839.
- **Rivit:** `--repeat-each=3` tarkoittaa 3 toistoa, ja jokainen toisto kattaa molemmat taajuudet. Ei uusintoja
  (`retries 0`).

| Selain | Ympäristö | Projektit | Tulos | Kesto (työ) |
| --- | --- | --- | --- | --- |
| Chromium | Linux-CI, 2 workeria | desktop + phone, 3 toistoa | **186/186** | 11 min |
| Chromium, kuorma `cpu4` | Linux-CI | desktop + phone | **62/62** | 6 min |
| Chromium, kuorma `jank` | Linux-CI | desktop + phone | 61/62. Ainoa hylkäys: #242:n d-testin esiehto (tauko 30 ms:n ikkunaan) ei onnistunut kolmella yrityksellä | 5 min |
| WebKit | macOS-CI (macos-15-intel), 1 worker | desktop, 3 toistoa | **93/93** | 14 min |
| WebKit | macOS-CI | phone, 3 toistoa | **93/93** | 15 min |
| WebKit, kuorma `jank` | macOS-CI | desktop / phone | **31/31** / **31/31** | 8 / 6 min |
| Firefox 142.0.1 | Linux-CI + PulseAudio, 1 worker | desktop, 3 toistoa | **93/93** | 17 min |
| Firefox | sama | phone-koko (390 × 664, kosketus; ei isMobile), 3 toistoa | **93/93** | 17 min |
| Firefox, kuorma `jank` | sama | desktop, 3 toistoa | 92/93. Ainoa hylkäys: d-testin esiehto kuten yllä | 15 min |
| **Firefox, kelauskoe c** | sama | 30 toistoa × 48 ja 44,1 kHz | **60/60** (ennen: 60/60 tällä runnerilla, 54/60 ajossa 47635759852) | 11 min |
| **Firefox-portti** (`d2-saumat-firefox.yml` sellaisenaan) | sama | desktop | **31/31** | 6 min (testit 4,7 min) |
| Ennen/jälkeen-saumat (yksi toisto) | Chromium / Firefox / WebKit | desktop | Ennen hylätty: Chromium 7/31, Firefox 13/31, WebKit 9/31 (g1, g2, g4, g6, g7, g8; Firefoxissa myös c). Jälkeen **31/31** kaikissa | 5–12 min |
| Chromium paikallisesti | macOS 27.2.1, Google Chrome | desktop + phone | 62/62 sekä koko `song-*`: 189 läpi, 1 ohitettu | – |
| WebKit paikallisesti | macOS 27.2.1 | desktop + phone | 62/62 | – |
| iOS-simulaattori | iPhone 17e, iOS 27.2 | Safari | kaikki kokeet läpi (alla) | – |
| Vitest, lint, typecheck, build | paikallinen (`2e0e12d7`) | – | 857/857, lint ja tyypit puhtaat, build ei muuta puuta | – |
| Firefox paikallisesti | macOS 27.2.1 | – | ei käynnisty (kuten L5) | – |

Testikohtainen kesto oli 2,8–20,6 s, mediaani 5,5–9,5 s selaimesta riippuen. Uudet testit lisäävät noin 2–4 min
per selainprojekti.

**macOS-runnerin palvelinkäynnistys:** WebKit-töissä testipalvelin ei käynnistynyt kahdesti 60 sekunnissa
(ajot 47644813959 ja 47647524959). Kumpikaan ei ollut testihylkäys, eikä testejä ajettu. Kyse on #235:n
käsittelemästä ongelmasta. Ajot uusittiin koko matriisina, eikä yksittäisiä testejä uusittu.

**Kehityskulku** (kaikki ajot QA-haarassa, vanhemmat kirjattu näyttönä):

| Vaihe | Löydös | Korjaus |
| --- | --- | --- |
| `63773c0a` (esivalmistelu) | Firefox: purun jälkeinen aloitus 288 kehystä myöhässä. desktop 8/93, phone 3/93, portti 2/31, kuorma c 2/2 | `a3ab2cbf` `clockLag` |
| `a3ab2cbf`…`61f3c6df` | Firefox kuormassa: f (aloitus ilman purkua) 2/6 | `8b8cbc5e` `freshClock` |
| `8b8cbc5e` | Firefox kuormassa 1/93 (g3) | `da1f544a` päivitysvälin marginaali |
| WebKit macOS-CI | g6: nauhurin numerointi +128 (valjas); d-esiehto 10,06 s; f-näytteistys myöhässä | valjaskorjaukset (menetelma.md) |
| Firefox-CI | d 44,1 kHz: tauko 9,9983 s pyöristyi jatkossa 10,0 s:iin (valjas) | `2e0e12d7` |

## Mutaatiokokeet

Mutaatiot ajettiin erillisessä työpuussa lopulliselle soittimelle `da1f544a`
(`skriptit/mutaatiot.mjs`, bundle käännetty lähteestä), molemmilla specseillä (31 testiä per projekti).
- Myöhemmät commitit (`2e0e12d7`) muuttavat vain d-testin esiehtoa.
- Kontrolli = sama työpuu ilman muutosta.

| Mutaatio | Muutos | Hylätyt: Chromium (desktop + phone, 62) / WebKit (desktop, 31) | Hylkäys tarkoitetussa väitteessä (esimerkki) |
| --- | --- | --- | --- |
| kontrolli | ei muutosta | 0/62 / 0/31 | – |
| M-L5-1 | ajoitus +1 kehys | 52/62 / 26/31 | "sauma 10.0000 s: aukko 1.000 kehystä" (myös loopin sauma g4) |
| M-L5-2b | palan pituus 1152:n kerrannaisiksi (omistajan hyväksymä M-L5-2:n korvaaja) | 54/62 / 27/31 | 44,1 kHz: "soitettu sisältö 2784.2177 MP3-näytettä ei ole kokonaisluku". 48 kHz: "saumaa 10 s ei soitettu" |
| M-L5-3 | kelauksen offset +1 ruudukko | 60/62 / 30/31 | "pala soittaa puskurin lopun yli (480001.0 > 480000)", "soitto alkoi aikajanan kohdasta 10181929, odotettu 10181928" |
| M-L5-4 | `LOOKAHEAD_SECONDS = 0.2` | 13/62 / 6/31 | e1: "aukko 30 862–36 384 kehystä". a+b ja f: aukko 3 516–5 232 |
| **M-L5.2-0** | V1/V2:n alkuperäinen toteutus: esivalmistelu ja kellosuojat pois | 12/62 / 6/31 | **V1** g1: "ajastettu vain 570–704 kehystä kellon edelle (raja 1024)". **V2** g2: "aukko 11 875–13 728 kehystä", g4: "aukko 7 267–8 480" |
| M-L5.2-a | loopin alkua ei valmistella | 4/62 / 2/31 | vain g4: loopin sauman aukko |
| M-L5.2-b | kynnys 0,04 s | 12/62 / 6/31 | kuten M-L5.2-0 (g1 V1, g2 ja g4 V2) |
| M-L5.2-d | esivalmistelu odottaa myös puuttuvia tavuja | 4/62 / 2/31 | vain g7: soitin ei ilmoita odotusta (`waiting` false), kun esivalmistelu odottaa verkkoa hiljaa |
| M-L5.2-e | `clockLag` pois | 0/62 / 0/31 (ekvivalentti, ennuste) | erottuu vain Firefoxissa (alla) |
| M-L5.2-f | `freshClock` ja päivitysvälin marginaali pois | 0/62 / 0/31 (ekvivalentti, ennuste) | erottuu vain Firefoxissa (alla) |
| A-uusi | vertailuprototyyppi "uusi pala kelauskohdasta" (ei toteutus) | 32/62 / 16/31 | Saumat siirtyvät ("saumaa 10 s ei soitettu"; odotettu suunnitteluero). **Todelliset viat:** g4 loopin raja "aukko 7 070–8 352 kehystä" (V2 jää) ja g7 verkko-odotus ilman ilmoitusta |

**Firefox** (Linux-CI, PulseAudio):

| Kokoonpano | Ajo | Hylätty | Hylkäykset |
| --- | --- | --- | --- |
| M-L5.2-0 eli betan bundle | 47649746756 | 13/31 | V1 g1: ennakko 314 kehystä ja hiljainen pudotus renderöidyssä saumassa. V2 g2, g4 ja g6–g8. Lisäksi alkuperäinen c-kelauskoe molemmilla taajuuksilla |
| Esivalmistelu ilman kellosuojia (`63773c0a`) | 47635759852 | desktop 8/93, phone 3/93 | kaikki purun jälkeisen aloituksen 288 kehyksen myöhästymisiä |
| M-L5.2-e (kuorma, 3 toistoa, `da1f544a`) | 47647524969 | 2/93 | g1 renderöinti ja d-esiehdon reuna |
| M-L5.2-f (kuorma, 3 toistoa) | 47647524969 | 3/93 | g2, f ja d-jatko renderöinti |
| Lopullinen koodi, sama kuorma | 47647524959 / 47649746756 | 1/93 / 1/93 | molemmissa vain d-esiehto (valjas). Ei renderöinti-, sauma- eikä ennakkohylkäyksiä |

## Ennen/jälkeen-mittaukset

Mittausohjelma on `qa225l52/mittaus.spec.ts` QA-haarassa `qa/225-l52-linux`.
- "Ennen" = betan `334d3a84` soitinbundle samoilla testeillä. "Jälkeen" = lopullinen soitin `da1f544a`.
- Ajot: Chromium ja Firefox 47647524959 (Linux-CI), WebKit 47649746756 (macOS-CI).
- Jokaisessa kokeessa kelataan ensin tasarajalle 10·m (pala altaaseen, seuraava ei purettu). Sen jälkeen kelataan
  saman palan loppuun 0,05 / 0,5 / 0,95 / 3 s ennen rajaa ja soitetaan sauman yli.
- 5 koetta per luokka ja taajuus.

**Aloitusviive** kelauksesta ajastettuun ensimmäiseen ääneen, mediaani / suurin ms. Kahden taajuuden vaihteluväli:

| Ennen rajaa | Chromium ennen → jälkeen | Firefox ennen → jälkeen | WebKit ennen → jälkeen |
| --- | --- | --- | --- |
| 3 s (ei esivalmistelua) | 50/50 → 69–70/75 | 50/51 → 87/88–94 | 50/51 → 60–61/61–67 |
| 0,95 s | 50/50 → 107–108/111–116 | 50/51 → 152–155/162–165 | 50–51/51 → 99–107/112–113 |
| 0,5 s | 50/50 → 109–112/117–122 | 50/50–51 → 152–154/156–157 | 50/50–51 → 105–125/116–157 |
| 0,05 s | 50/50 → 107–110/111 | 50/50 → 156–157/158–165 | 50/51–54 → 101–110/112–127 |

Lisäviive koostuu kolmesta osasta:
- **Esivalmistelu** (vain alle 1 s ennen rajaa): yhden palan purku. Chromium 45/50 ms, Firefox 67/75, WebKit 36/75
  (mediaani/suurin).
- **Tuoreen kellon odotus:** kontekstin kellon seuraava päivitys. Linux-CI:ssä Chromiumilla noin 10 ms ja Firefoxilla
  noin 20 ms.
- **Päivitysvälin marginaali:** Chromium noin 8 ms, Firefox 19–56 ms.

Kaksi viimeistä koskevat jokaista tuoretta aloitusta: Soita, kelaus ja jatko. Ne lisäävät Chromiumissa noin 20 ms ja
Firefoxissa noin 40 ms. Ne ovat tarpeen Firefoxin purun jälkeisen ja kuormitetun aloituksen 288 kehyksen
myöhästymisen poistamiseksi (mutaatiot M-L5.2-e ja M-L5.2-f). Selainta ei tunnisteta: sama sääntö pätee kaikissa,
ja marginaali on mitattu kunkin selaimen omasta kellosta.

**Sauma, renderöinti, tahdistus ja muisti:**

| Mittari | Ennen | Jälkeen |
| --- | --- | --- |
| Alivuodot (sauman aukko) | WebKit 0,05 s: 1–2 / 10 (ajot 47639984941, 47649746756) | 0 kaikissa |
| Pienin jatkopalan ennakko | Firefox 1984 kehystä (alle Firefoxin 2688 kehyksen kierroksen), WebKit 827–1723 (V1-alue) | ≥ 2333 kehystä kaikissa |
| Esivalmistelu | – | 30/30 luokissa < 1 s, 0/10 luokassa 3 s |
| Raitojen yhteinen ajastus (sama alku, offset ja pysäytys kaikilla kolmella) | 40/40 per selain | 40/40 per selain |
| Allas | 4 paikkaa, 46 080 000 tavua | 4 paikkaa, 46 080 000 tavua |
| Chromiumin JS-keko kokeen lopussa | 89,6–89,7 Mt | 88,5 Mt |

- **Saumatestit:** kehysjatkuvuus ja renderöity ääni mitataan niillä (matriisi). Kaikissa vihreissä ajoissa sauman
  aukko on 0 kehystä, paitsi sallituissa verkko-odotuksissa e2/g7. Renderöinnin suurin poikkeama mallista on
  ≤ 2,75e-8.
- **Firefoxin luonnollinen V1/V2-toisto:** ennen korjausta kelauskoe hylättiin 54/60 (ajo 47635759852, purku p50
  100 ms). Korjauksen jälkeen hylkäyksiä oli 0/60 kaikissa ajoissa. "Ennen"-osa meni läpi 60/60 ajoissa, joissa
  runner purki nopeammin (p50 73 ms). Siksi V1 ja V2 toistetaan testeissä deterministisesti (g1, g2).

## Kynnys PREPARE_SECONDS = 1 s

Esivalmistelu tapahtuu vain, jos ensimmäinen osuus soi alle kynnyksen eikä seuraava pala ole valmiina. Kynnyksen
yläpuolella seuraava pala puretaan rinnakkain kuten ennen. Purulla on silloin aikaa vähintään kynnys + 50 ms − 21 ms
(1024 kehystä), eli 1,03 s.

| Ympäristö | Palan purku (3 raitaa, ei keinotekoista viivettä) |
| --- | --- |
| macOS paikallinen (Chromium, WebKit) | 11–20 ms |
| iOS-simulaattori (Safari 27.2) | 44–72 ms (D2:n raportissa 25–66 ms) |
| Linux-CI Chromium | 30–49 ms |
| Linux-CI Firefox | 61–98 ms (kelauskokeissa 73–154 ms) |
| macOS-CI WebKit | 36–214 ms (p95 123 ms) |

1 s on suurimpaan mitattuun purkuun (214 ms) nähden lähes viisinkertainen. Pienempi kynnys säästäisi aloitusviivettä
vain kelauksissa palan viimeiseen sekuntiin (enintään 10 % kelauskohdista). Fyysisen iPhonen purkuaikaa ei ole
mitattu. Jos laitekokeessa purku kestää yli 0,3 s, kynnys arvioidaan uudelleen. Purkuaika näkyy tapahtumissa
`pala.kesto` ja `esivalmistelu.kesto`. Mutaatio M-L5.2-b (kynnys 0,04 s) hylätään.

## iOS-simulaattori (toiminnallinen koe, ei kuuntelukoe)

iPhone 17e -simulaattori (iOS 27.2, Safari 27.2), paikallinen palvelin lopullisesta soittimesta (`8b8cbc5e`).
- Valjas käännettiin selaimeen ja ajettiin Web Inspector -yhteydellä. Soita käynnistettiin oikealla napautuksella.
- Analyysi on sama kuin e2e-testeissä: ennakko, kehysjatkuvuus, sisältö ja renderöity ääni AudioWorklet-nauhurilla.
- Sama koe tehtiin myös ennen tuoreen kellon odotusta (`e63aed8f`), ja se meni läpi.

| Koe | 48 kHz | 44,1 kHz |
| --- | --- | --- |
| c: kelaus 9,95 / 10,00 / 10,05 s sekä g1 ja g2 | läpi. Aloitus 52–71 ms, ennakot ≥ 2400, renderöinti ≤ 1,5e-15 | läpi. c-9,95 esivalmistelulla 42 ms, aloitus 57–98 ms, renderöinti ≤ 7,4e-9 |
| Esivalmistelu V1 (pidätys −18 ms, sauma 20 s) | läpi. Esivalmistelu 39 ms, aloitus 101 ms, ennakot 2401/4801 | läpi. Esivalmistelu 52 ms, aloitus 104 ms, ennakot 2239/4444 |
| Esivalmistelu V2 (purku +300 ms, sauma 30 s) | läpi. Esivalmistelu 348 ms, aloitus 401 ms | läpi. Esivalmistelu 354 ms, aloitus 412 ms |
| g4 loopin raja (purku +200 ms) | läpi. Esivalmistelu 248 ms, aloitus 510 ms | läpi. Esivalmistelu 246 ms, aloitus 511 ms |
| Kellon viive (`kellonViive`) | 0 ms | 0 ms |

Simulaattori käyttää Macin suoritinta ja äänilaitetta. Purkuaika, äänisessio ja kuultava tulos fyysisellä
iPhonella ovat todentamatta (hyvaksyntapoytakirja-v1-v2.md).

## Havainnot ja jäännösriskit

- **R1 (verkko, ei V1/V2-toisto):**
  - Tilanne: hitaalla yhteydellä seuraavan palan tavut saapuvat ja purku valmistuu juuri ennen saumaa. Pala
    ajastetaan silloin jatkopalana lyhyellä ennakolla.
  - Firefox voi myöhästyttää tai kadottaa palan alun, jos ennakko on alle 1024 kehystä (L5:n kontrollikoe).
    Kuormitettuna raja voi olla jopa yksi graafin kierros (Linux-CI:ssä 2688 kehystä ≈ 56 ms).
  - Tilanteessa on joka tapauksessa verkkokatko. Ilmiötä ei toistettu eikä havaittu.
  - Poisto vaatisi myöhästymisrajan noston verkko-odotuksen jälkeen, ja se on omistajan päätös
    (juurisyy-ja-ratkaisu.md).
- **Firefoxin kellon tuoreus:**
  - Tuoreen aloituksen 288 kehyksen myöhästyminen korjattiin kolmella suojalla (`freshClock`, päivitysvälin
    marginaali, `clockLag`; menetelma.md).
  - Jos kello ei päivity 100 ms:n kuluessa (esim. pysähtynyt konteksti), aloitus ajastetaan kuten ennen.
- **Aloitusviive (mitattu, mittaustaulukko):**
  - Jokainen tuore aloitus: Chromium noin +20 ms, Firefox noin +40 ms, WebKit noin +10 ms.
  - Kelaus palan viimeiseen sekuntiin, kun seuraava pala ei ole valmiina: lisäksi yhden palan purku (+36–75 ms).
- **Kuormitus:**
  - #242:n d-testin taukoesiehto (osumaikkuna noin 26–30 ms) ei onnistu aina 40 ms:n pääsäikeen varauksessa
    kolmellakaan yrityksellä (1/62 ja 1/93 lopullisessa ajossa). Se on testin esiehto, ei soittimen väite.
  - Kaikki soittimen väitteet pitivät kuormassa kolmella selainmoottorilla.
- **macOS-runnerin palvelinkäynnistys** (#235) aikakatkaistiin kahdesti. Testejä ei ajettu, ja matriisi ajettiin
  uudelleen.
- **H1–H4** ovat ennallaan (eivät kuulu tehtävään).

## Arviot

| Kohde | Arvio | Perustelu ja ehdot |
| --- | --- | --- |
| 1. V1/V2-korjaus | **GO KORJAUKSIN** | Juurisyyt poistettu ja todennettu automaattisesti kolmella selainmoottorilla, molemmilla taajuuksilla ja kuormitettuna. V1 ja V2 toistetaan deterministisesti, alkuperäinen toteutus hylätään ja korjattu menee läpi. **Ehdot:** (a) fyysiset kokeet A14–A17 ja F5 lopullisella integroidulla RC:llä (pakollisia). (b) Omistajan päätös R1:stä. (c) Aloitusviiveen kasvu hyväksytään: tuore aloitus Chromium +20 ms, Firefox +40 ms; kelaus palan viimeiseen sekuntiin +50–100 ms |
| 2. L5-regressiosuoja (L5 + L5.2) | **GO** | Vihreä normaalikuormalla Chromiumissa, macOS-WebKitissä ja Firefoxissa. Hylkää kaikki mutaatiot tarkoitetussa väitteessä, paitsi ekvivalentit M-L5.2-e/f, jotka erottuvat Firefoxissa. Testikohtainen kesto ≤ 21 s, ei uusintoja. Kuormitusajoissa vain d-esiehto voi epäonnistua, eikä kuormitusajo kuulu porttiin |
| 3. Firefox-portin käyttöönotto | **GO KORJAUKSIN** | `d2-saumat-firefox.yml` meni sellaisenaan läpi 31/31 lopullisella koodilla, työn kesto 6 min, ei uusintoja eikä ohituksia. **Ehdot:** sovitus yhteiseen integraatiopuuhun #234:n jälkeen (erillinen commit `63773c0a`). Pakollisuus ja haarasuojaus ovat omistajan päätöksiä. Riippuu PulseAudion näennäisestä äänilaitteesta (Linux) |
| 4. Yhteiseen integraatiopuuhun sovittaminen | **GO KORJAUKSIN** | Pinottu #242:n päälle, joten #242 sovitetaan ensin tai samalla. `git merge-tree`: ei ristiriitoja #233–#236, #238, #239 eikä #242. #237 ja #241 riitelevät vain käännetyssä bundlessa (`app.js`, `.map`, `kitaraharjoittelija.html`), jotka käännetään yhdistetystä lähteestä uudelleen; lähdetiedostoissa ei ole ristiriitoja. #240:n (pohja main) ristiriidat ovat betan ja mainin välillä. Sovituksen jälkeen ajetaan L5- ja L5.2-saumatestit sekä `song-*` uudelleen |
| 5. Tuotantojulkaisu | **NO-GO** | Fyysiset iPhone-, Android- ja Firefox-kuuntelukokeet tekemättä. Fyysisen iPhonen purkuaika mittaamatta (kynnyksen peruste). L5.2 ei ole RC:ssä, ja omistajan päätökset (R1, aloitusviive, portti) ovat auki |

