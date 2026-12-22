# #225 / L5.6 – rajattu äänilähteiden elinkaarikorjaus

**Tila:** valmis (L56-1–L56-5). Jokaisen vaiheen ennakkokirjaus tehtiin tähän tiedostoon ennen vaiheen mittauksia, ja
tulokset on lisätty perään. Ennakkokirjauksia ei muuteta jälkikäteen; korjaukset merkitään erikseen.

**Rajaus:**

- Paikallinen haara `claude/225-l56-elinkaari`, lähtö L5 `042f78f529ec8a850796997f2b95ea9298c647ed`.
- Ei pusheja, PR:iä, yhdistämisiä eikä Cloudflare-toimia. Ei muutoksia jäädytettyihin ehdokkaisiin (A `d62a4e11`,
  #244 `ecaf14f7`, B `8eca9137`, PDF-QA `41114d58`) eikä katselmointipaketteihin.
- Omistajan päätökset: L5.5-prototyyppiä ei integroida RC:hen; vaihtoehto C (rajattu elinkaarikorjaus) hyväksytään
  prototyypiksi ja vertailukokeeseen; tuotantojulkaisu on NO-GO.
- Kaikki mittaukset on tehty paikallisesti tällä koneella (macOS 27.2, arm64) Playwright 1.56.1:n WebKit 26.0:lla
  (revisio 2215) ja tarvittaessa Chromium 141:llä. CI:tä ei ajettu (ei pusheja). Firefox ei käynnisty tässä
  ympäristössä. Safari- ja iOS-laitteilla ei ole testattu mitään.

**Lähtökohdat:**

| Kohde | Commit | Rooli |
| --- | --- | --- |
| L5 | `042f78f5` | muuttamaton vertailukohta, tämän haaran pohja |
| L5.5 | `499f2486` (`qa/225-l55-kiertotapa`) | GS-portti + ConstantSourceNode-havaitsija, vertailuversio 3 |
| P3 | `e67641e4` (`qa/225-p3-yhdistelma`) | kuivaharjoitus, ei muutettu |
| B | `8eca9137` | uusin B, ei muutettu |

## L56-1. Juurisyyn toistaminen

### Ennakkokirjaus (ennen ensimmäistä ajoa)

**Kysymykset:**

1. Puuttuuko ended-tapahtuma WebKit 26.0:ssa neljässä tilanteessa: normaali päättyminen, `stop()` ilman irrotusta,
   `stop()` + välitön `disconnect()` ja `stop()` + myöhempi `disconnect()`?
2. Jääkö natiivi resurssi vapautumatta niissä tapauksissa, joissa ended puuttuu, ja vain niissä?
3. Havaitseeko mittaus virheen (positiivinen kontrolli), ja peittääkö mittausvaljas (ended-kuuntelija) sen?

**Koe 1, päättyminen** (`l56-1/paattyminen.html`). L5.5:n vapautumiskokeen pohjalta. Mittauksen ended-kuuntelija
lisätään `addEventListener`illä. Kuviot:

| Kuvio | Toimenpide (soiton aikana t0 + 0,5 s) |
| --- | --- |
| N | ei toimenpidettä; normaali päättyminen (negatiivinen kontrolli) |
| S | `stop()`, kytkentä säilyy |
| B | `stop()` + välitön `disconnect()` (L5:n `stopItem` ja `discardSources`) |
| BL | `stop()`, `disconnect()` 100 ms myöhemmin seinäkellolla |
| BE | `stop()`, `disconnect()` vasta lähteen omasta ended-tapahtumasta (L5.6:n periaate) |
| E | `stop()` ennen ajastettua alkua (alku t0 + 1,0 s), kytkentä säilyy |
| EB | `stop()` + `disconnect()` ennen ajastettua alkua |
| D | `disconnect()`, ajastettu `stop()` säilyy (positiivinen kontrolli, L5.5: 0/60) |

Jokainen kierros tehdään kahdesti: kontekstin käydessä (`kaynnissa`) ja niin, että konteksti keskeytetään
(`suspend()`) juuri ennen toimenpidettä ja jatketaan 300 ms:n kuluttua (`keskeytetty`). k = 20, 3 kierrosta, eli 60
yksikköä kuviota ja tilaa kohti, 48 kHz.

**Koe 2, natiivi resurssi** (`l56-1/natiivi.html`). Ei mittauskuuntelijoita eikä JS-viitteitä lähteisiin vaiheen
jälkeen. Jokaisella lähteellä on oma 2 s:n stereopuskuri (768 KiB): jos konteksti pitää lähteen natiivisti elossa,
lähde pitää myös puskurinsa, ja vuoto näkyy muistissa vahvistettuna. Kuviot kuten kokeessa 1 ja lisäksi X0 (puskurit
ilman lähteitä). Jokainen kuvio omassa selaimessaan, k = 100. Ajuri mittaa sisältöprosessin muistijalanjäljen
(`footprint`) ennen vaihetta (M0), roskienkeruukuorman jälkeen (M1) ja kontekstin sulkemisen ja uuden kuorman jälkeen
(M2). Kontekstin sulkeminen vapauttaa kontekstin pitämät lähteet, joten M1 − M2 on suoraan kontekstin pitämä muisti.
FinalizationRegistry kirjaa kerättyjen lähde- ja puskurikääreiden määrän (rekisteri ei pidä kääreitä elossa).

**Ennusteet WebKit 26.0:lle** (L5.5:n tuloksista ja WebKitin lähdekoodista):

| Kuvio | ended, käynnissä | ended, keskeytetty | natiivi: M1 − M2 yksikköinä (100:sta) |
| --- | --- | --- | --- |
| N | 60/60 | 60/60 | ≈ 0 |
| S | 60/60 | 60/60 | ≈ 0 |
| B | < 60 (L5.5 macOS 6/60, Linux 0/60) | 0/60 (irrotus ennen kuin renderöinti näkee pysäytyksen) | ≈ ended-puutetta vastaava määrä |
| BL | 60/60 | **0/60** (100 ms:n irrotus osuu keskeytykseen) | ≈ 0 |
| BE | 60/60 | 60/60 | ≈ 0 |
| E | 60/60, ended ajastetun alun kohdalla | 60/60 | ≈ 0 |
| EB | 0/60 | 0/60 | ≈ 100 |
| D | 0/60 | 0/60 | ≈ 100 |
| X0 | – | – | ≈ 0 |

**Päätössäännöt:**

1. **Menetelmän kelpoisuus.** Koe 1 kelpaa, jos N on 60/60 ja D 0/60 kummassakin tilassa. Koe 2 kelpaa, jos X0:n ja
   N:n M1 − M2 vastaa ≤ 10 yksikköä ja D:n ≥ 80 yksikköä, ja jos lähdekääreitä on kerätty ≥ 90 % kaikissa kuvioissa
   paitsi BE:ssä. Jos N:n M1 − M2 on ≥ 80 yksikköä, konteksti pitää myös normaalisti päättyneet lähteet, eikä koe 2
   erottele kuvioita (kirjataan sellaisenaan).
2. **Ended puuttuu** -väite kuviolle todennetaan, jos ended < 60/60 kokeessa 1.
3. **Natiivi resurssi jää vapautumatta** -väite todennetaan kuviolle, jos koe 2 kelpaa ja kuvion M1 − M2 vastaa
   ≥ 20 yksikköä, vaikka lähdekääreet on kerätty. Tällöin vuoto ei johdu JS-viitteestä eikä mittauskuuntelijasta.
4. **Valjas ei peitä virhettä**, jos B, EB ja D jäävät ilman ended-tapahtumaa kokeessa 1 (kuuntelijan kanssa) ja
   pitävät natiivia muistia kokeessa 2 (ilman kuuntelijaa). Jos ended puuttuu mutta natiivi vapautuu (tai päinvastoin),
   ilmiöt kirjataan erillisiksi.
5. **Keskeytetty konteksti.** Jos BL on keskeytetyssä tilassa < 60/60, kiinteä seinäkelloviive ei ole turvallinen
   korjaus, ja L56-2:n siivous ei saa perustua siihen.

### Menetelmämuutos kokeeseen 2 (kirjattu ajon 1 jälkeen, ennen ajoa 2)

Ajo 1 (`tulokset/l56-1/natiivi-webkit-1.json`) ei täyttänyt kelpoisuusehtoa 1: N:n M1 − M2 vastasi 162 yksikköä
(raja ≤ 10). Myös M1 − M0 vaihteli −117…+40 Mt. Todennäköinen syy on mittauksen oma kuorma: roskienkeruukuorma varasi
jokaisella kierroksella 4 MiB:n ArrayBufferin, ja niiden vapautus käyttöjärjestelmälle ajoittui satunnaisesti mittausten
väliin. Ajoa 1 ei tulkita. Muutokset ajoon 2:

- kuorma vain pieniä lyhytikäisiä olioita (ei ArrayBuffereita), 3 s, ja sen jälkeen 1,5 s tasaantumisaika;
- jokainen M on kolmen mittauksen mediaani 500 ms:n välein.

Kuviot, k, ennusteet ja päätössäännöt pysyvät ennallaan. Jos ajo 2 ei täytä kelpoisuusehtoa, koe 2 kirjataan
epäonnistuneeksi menetelmäksi, eikä kolmatta muunnelmaa tehdä tämän tehtävän aikana.

### Tulokset

Raakatulokset: `tulokset/l56-1/`. WebKit 26.0 (Playwright 1.56.1, revisio 2215), macOS 27.2 arm64, 48 kHz, paikallinen
ajo. Konteksti oli toimenpiteen hetkellä `running` tai `suspended` tilan mukaisesti kaikilla kierroksilla.

**Koe 1, ended / 60** (`paattyminen-webkit.json`, vertailu `paattyminen-chromium.json`):

| Kuvio | WebKit käynnissä | WebKit keskeytetty | Chromium 141 käynnissä | Chromium keskeytetty |
| --- | --- | --- | --- | --- |
| N | 60 | 60 | 60 | 60 |
| S | 60 | 60 | 60 | 60 |
| B (L5) | **0** | **0** | 60 | 60 |
| BL (100 ms) | 60 | **0** | 60 | 60 |
| BE (L5.6) | 60 | 60 | 60 | 60 |
| E | 60 | 60 | 60 | 60 |
| EB | **0** | **0** | 60 | 60 |
| D | **0** | **0** | 60 | 60 |

- Ended tuli WebKitissä viimeistään 3 ms ja Chromiumissa 8 ms odotetun päättymisen jälkeen.
- **E:** pysäytys ennen ajastettua alkua päätti lähteen heti (ended ≈ 497 ms ennen ajastettua alkua, eli pysäytyksen
  kohdalla) molemmissa moottoreissa. Ennustettu "ended ajastetun alun kohdalla" ei toteutunut; tulos on suotuisampi.
- **B:** L5.5:n macOS-ajossa 6/60 päättyi; tässä 0/60. Osittainen päättyminen jää satunnaiseksi ajoitusilmiöksi, eikä
  sitä tulkita.

**Koe 2, natiivi resurssi** (ajo 2, `natiivi-webkit-2.json`; ajoa 1 ei tulkita, ks. menetelmämuutos). k = 100,
768 KiB/yksikkö. Kaikissa kuvioissa FinalizationRegistry kirjasi 100/100 lähdekääreen ja 100/100 puskurikääreen
keräytyneen ennen M1-mittausta (X0:ssa ei lähteitä).

| Kuvio | M1 − M0 (Mt) | M1 − M2 (Mt) | M1 − M2 yksikköinä |
| --- | --- | --- | --- |
| X0 | 1,5 | 0,6 | 1 |
| N | −0,1 | 0,3 | 0 |
| S | −0,1 | 0,3 | 0 |
| B (L5) | **73,5** | **73,8** | **101** |
| BL | 1,8 | 0,3 | 0 |
| BE (L5.6) | 0,3 | 0,5 | 1 |
| E | 0,5 | −1,3 | −2 |
| EB | **73,8** | **72,5** | **99** |
| D | **73,9** | **74,0** | **101** |

**Tulkinta ennakkokirjauksen mukaan:**

| Sääntö | Tulos |
| --- | --- |
| 1. Menetelmän kelpoisuus | Koe 1 kelpaa (N 60/60, D 0/60 molemmissa tiloissa). Koe 2 (ajo 2) kelpaa: X0 1 ja N 0 yksikköä (≤ 10), D 101 (≥ 80), lähdekääreet kerätty 100 %. |
| 2. Ended puuttuu | Todennettu WebKitissä: B ja EB (molemmat tilat), BL keskeytetyssä tilassa, D. |
| 3. Natiivi jää vapautumatta | Todennettu WebKitissä: B 101, EB 99 ja D 101 yksikköä vapautui vasta kontekstin sulkemisessa, vaikka JS-kääreet oli kerätty. N, S, BL (käynnissä), BE ja E vapautuivat. |
| 4. Valjas ei peitä virhettä | Todennettu: samat kuviot jäävät ilman ended-tapahtumaa kuuntelijan kanssa (koe 1) ja pitävät natiivin muistin ilman kuuntelijaa (koe 2). Ended-tapahtuman puute ja natiivin resurssin pidätys esiintyivät tässä aineistossa aina yhdessä. |
| 5. Keskeytetty konteksti | BL keskeytettynä 0/60: kiinteä seinäkelloviive ei ole turvallinen korjaus. L56-2:n siivous ei saa perustua siihen. |

**Juurisyy (todennettu WebKit 26.0:ssa Playwrightin macOS-rakennuksessa):** lähde, joka irrotetaan ennen kuin
renderöinti on käsitellyt sen pysäytyksen, ei koskaan päädy päättyneeseen tilaan. Konteksti pitää sen natiivin solmun ja
puskurin kontekstin sulkemiseen asti, vaikka JS-kääre kerätään. L5:n `stopItem()` ja `discardSources()` tekevät juuri
näin (B). Vuodon koko on lähteen puskuri, jos puskuri ei ole muuten käytössä; L5:ssä puskurit ovat altaan omia, joten
vuoto on solmut ja niiden kytkennät, ei puskurimuistia (allas pysyy elossa joka tapauksessa).

**Ei todennettu:** Safari 26 tai iOS Safari laitteella; keskeytetyn tilan natiivivaikutus (koe 2 ajettiin vain
käynnissä olevalla kontekstilla; BL:n keskeytetyn tilan natiivivuoto on päätelty kokeen 1 ja säännön 4 yhteydestä).

## L56-2. Rajattu elinkaarikorjaus

Toteutus: `harjoittelija/chunkPlayer.ts`, commit `55bcb010` (tämä haara). Muutoksen yksityiskohdat ja katselmointi ovat
kohdassa L56-5. Periaatteet:

- **Pysäytys ennen irrotusta.** `stopItem()` ja `discardSources()` kutsuvat `stop()` mutta jättävät lähteen
  kytketyksi. Jokainen lähde irrotetaan vasta omasta ended-tapahtumastaan (kuvio BE, L56-1: 60/60 molemmissa tiloissa,
  natiivi vapautuu). L5:ssä ended-kuuntelija oli vain raidan 0 lähteellä; nyt kaikilla kolmella. Kääreiden elinkaari ei
  muutu soiton aikana, koska pala pitää lähteet taulukossa jo L5:ssä (L56-4).
- **Soittimen oma elinkaariseuranta.** Pysäytetyt ja päättyneet palat siirtyvät joukkoon `retiring`, joka kuuluu
  soittimelle eikä istunnolle. Vanhan istunnon lähteiden ended ei kutsu uuden istunnon `finished()`- eikä
  `pump()`-polkua.
- **Allaspaikka vapautuu vasta vahvistuksella.** Pala pitää paikkaansa (`slot.users`), kunnes sen kaikki lähteet ovat
  päättyneet tai kontekstin kello on edennyt palan lopusta (pysäytys tai ajastettu loppu) yli myöhästymisrajan ja yhden
  renderöintijakson (`lateLimit() + 128`), tai konteksti ei renderöi (keskeytetty, suljettu). Jos paikkoja ei ole,
  pumppu kirjaa `allas-odottaa` ja pumppaa uudelleen, kun varaus vapautuu.
- **Siivous ei riipu pumpusta.** Elinkaaren oma ajastin (50 ms) pyörii vain, kun seurattavaa on ja konteksti käy.
  Keskeytettynä ajastin pysähtyy, ja `statechange`-kuuntelija (`addEventListener`, ei sovelluksen `onstatechange`)
  herättää tarkistuksen.
- **Puuttuva ended.** Jos lähteen ended ei tule 0,5 s:n kuluessa kontekstin kellolla lähteen lopusta (tai ajastetusta
  alusta, jos se on myöhemmin), lähde irrotetaan ja puute kirjataan (`ended-puuttuu`). Keskeytettynä kello ei etene,
  joten keskeytys ei tuota puutteita. Soivan palan raidan 0 puuttuva ended päätetään pumpussa samalla säännöllä.
- **Resurssiraja.** Päättymistä odottavia lähteitä on enintään 48. Ylimenevät vanhimmat irrotetaan ja kirjataan
  (`elinkaari-pakotettu`); allaspaikan varaus vapautuu silti vasta vahvistuksella.
- **dispose().** Raitojen tulo- ja tasosolmut irrotetaan vasta, kun pysäytetyt lähteet ovat päättyneet tai konteksti on
  suljettu. Muuten graafi ei vetäisi lähteitä, eivätkä ne päättyisi.
- **Osittainen alustus.** Jos `createBufferSource()`, `connect()`, `start()` tai `stop()` heittää kesken palan
  ajastuksen, jo käynnistetyt raidat pysäytetään ja siirretään seurantaan, ja muut irrotetaan. L5:ssä jo käynnistetty
  raita jäi soimaan palan loppuun asti ilman omistajaa.
- **Ennallaan:** ajastus, myöhästymisraja, saumat, kellon laji, purku, allas (`POOL_SLOTS`), loop ja kello.

## L56-3. Vertailu ja hyväksyntäkokeet

### Ennakkokirjaus (ennen vertailumittauksia)

**Versiot:** L5 `042f78f5`, L5.6 `55bcb010` ja L5.5 `499f2486`. Kukin palvellaan omasta puustaan omassa portissaan, ja
kokeet ajetaan samalla Playwright-spekillä (`l56-3/vertailu.spec.ts`) WebKitillä (Desktop Safari -profiili), yksi
työntekijä, ei uusintoja.

**Mittaus:** init-skripti kirjaa jokaisen sovelluksen `AudioBufferSourceNode`n luonnin, `start()`- ja `stop()`-kutsut,
ended-tapahtuman (`addEventListener`) ja `disconnect()`-kutsut sekä soittimen luomat muut solmut (`GainNode`,
`ConstantSourceNode`) ja niiden kytkennät. Soittimen tapahtumat, altaan koko ja L5.6:n `lifecycle` luetaan
`window.__kappaleD1`-koukusta. Jokaisen skenaarion lopuksi odotetaan, kunnes kontekstin kello on yli 2 s viimeisen
ajastetun tai pysäytetyn lopun jälkeen (tyhjennys), ja lasketaan:

- **päättymättömät** = käynnistetyt lähteet ilman ended-tapahtumaa tyhjennyksen jälkeen. L56-1:n perusteella
  WebKitissä päättymätön lähde on myös natiivisti vapautumaton (sääntö 4). JS-heapia ei käytetä natiivin vuodon
  päättelyyn.
- **irrotettu ennen endediä** = lähteet, joiden `disconnect()` kutsuttiin ennen ended-tapahtumaa;
- **kytketyt** = tyhjennyksen jälkeen yhä kytketyt lähteet ja muut soittimen luomat solmut (raitojen 6 pysyvää solmua
  poislukien);
- **orvot** = käynnistetyt lähteet, joita ei pysäytetty ennenaikaisesti ja joiden ajastettu loppu on yli 0,5 s
  virhehetken jälkeen (vain S8);
- soittimen tapahtumat: `virhe`, `alivuoto`, `pala-lyhyt`, `allas-taynna`, `allas-odottaa`, `ended-puuttuu`,
  `elinkaari-pakotettu`, `kalibrointi-epaonnistui`;
- altaan paikat ja tavut.

**Skenaariot:**

| # | Skenaario | Kulku |
| --- | --- | --- |
| S1 | tauko ja jatko | soita, 1,5 s, tauko, 0,5 s, soita, +1,5 s, tauko |
| S2 | toistuvat kelaukset | soita, kelaukset 30/60/90/120/150 s (kukin +0,5 s soittoa), tauko |
| S3 | nopeat sarjat | soita, 24 toimintoa (play/pause/seek) 30 ms:n välein, lopuksi soita ja +1 s soittoa |
| S4 | luonnollinen loppu | kelaus 3 s ennen loppua, soitto loppuun (onEnded) |
| S5 | loopin sauma | loop päälle, kelaus 2 s ennen loppua, sauman yli +2 s, tauko |
| S6 | suspend/resume | soita, 1 s, `suspend()` (sovellus pysäyttää soittimen), 0,3 s, `resume()`, soita, +1 s, tauko |
| S7 | dispose | soita, 1 s, `player.dispose()` ilman kontekstin sulkemista, kontekstin kello +2 s |
| S8 | osittainen alustus | soita, 1,5 s, seuraavan palan raidan 1 `start()` heittää (kelaus 50 s), virhetila, uusi soitto |
| S9 | altaan uudelleenkäyttö | 10 kelausta eri kohtiin (kukin +0,3 s soittoa), tauko |
| S10 | pitkä soitto | loop, kelaus 30 s ennen loppua, 60 s soittoa sauman yli, kohta vs. kello 2 s:n välein |
| S11 | mikrofonin vuorottelu | soita, tauko, toinen AudioContext mikrofonin tai sen korvikkeen kanssa 2 s, se suljetaan, soittokonteksti `suspend()`/`resume()`, soita, +1 s, tauko |

**Hyväksyntäehdot L5.6:lle (kaikkien täytyttävä GO-suositukseen):**

| # | Ehto |
| --- | --- |
| H1 | Päättymättömiä 0 jokaisessa skenaariossa S1–S11 (myös S7 ilman kontekstin sulkemista). |
| H2 | Irrotettu ennen endediä 0 kaikissa skenaarioissa (paitsi kirjattu `ended-puuttuu` tai `elinkaari-pakotettu`, joiden pitää myös olla 0). |
| H3 | Tyhjennyksen jälkeen `lifecycle` = 0 odottavaa, 0 lähdettä, 0 varausta, eikä kytkettyjä lähteitä ole. |
| H4 | Ei tapahtumia `virhe` (paitsi S8), `alivuoto`, `pala-lyhyt`, `allas-taynna`, `ended-puuttuu`, `elinkaari-pakotettu`, `kalibrointi-epaonnistui`. `allas-odottaa` sallitaan, mutta määrä raportoidaan; S3:n lopun soiton pitää käynnistyä. |
| H5 | Altaan paikkoja ≤ 4 ja tavut ≤ 4 × 3 × 10 s × 2 × 4 B. |
| H6 | S4: onEnded ja painike palaa tilaan Soita kappale; S5 ja S10: sauma ylitetään, ei alivuotoja; S10: kohta seuraa kelloa < 50 ms. |
| H7 | S8: orpoja 0; soitin virhetilassa; uusi soitto toimii. |
| H8 | WebKit-regressiot (`playwright.regressio-d2-macos.config.ts`, desktop ja phone) L5.6:lle: ei hylkäyksiä, jotka eivät hylkää myös L5:tä samalla koneella. |
| H9 | Lint, typecheck, Vitest, `npm run build` ja `tarkista-bundlet` läpi. |

**Ennusteet vertailuversioille (eivät ole L5.6:n hyväksyntäehtoja):**

- **L5:** päättymättömiä ≥ 1 skenaarioissa S1, S2, S3, S6, S7 ja S9 (kuvio B). S6:ssa pysäytys keskeytettynä. S8:ssa
  orpoja ≥ 1 (raita 0 soi palansa loppuun virheen jälkeen).
- **L5.5:** päättymättömiä 0 skenaarioissa S1–S6 ja S9–S11; S7:ssä ≥ 1 (dispose irrottaa portit ennen mykistettyjen
  lähteiden loppua, README 3.2); S8:ssa orpoja ≥ 1 (virhepolkua ei muutettu). Lisäsolmuja 4 palaa kohti.

**Rajaus:** S11:n mikrofoni on Playwrightin WebKitin `getUserMedia` (jos käytettävissä) tai korvike
(`MediaStreamDestination` toisessa kontekstissa). Se ei todenna iOS:n äänisession vaihtoa eikä oikeaa mikrofonia.
Mikään skenaario ei todenna Safaria, iOS-laitetta eikä kuultavaa ääntä.

## L56-4. A1/A2-renderöintiriski

### Ennakkokirjaus (ennen kokeen ajoa)

**Kysymys:** muuttaako L5.6:n elinkaarikorjaus A1/A2-tapahtumien (yhden renderöintijakson pudotus, L5.5:n H-GC)
esiintymistä? Kysymys on erillinen elinkaaresta: L56-3:n tulos ei vastaa siihen, eikä tämän kokeen tulosta yhdistetä
L56-3:n hyväksyntään.

**Ennuste lähdekoodista:** ei muutosta. H-GC edellyttää soivan lähteen elävää JS-käärettä. L5 pitää jo kaikkien
soivien lähteiden kääreet elossa (`Scheduled.sources`), joten L5.6:n lisäkuuntelijat raidoilla 1 ja 2 eivät muuta
soivien kääreiden elinkaarta. L5.6 pitää lisäksi pysäytettyjen lähteiden kääreet elossa ended-tapahtumaan asti
(L56-1: ≤ 3 ms), mutta pysäytetty lähde ei soi, joten sen jakson pudotus ei ole kuultava. Korjaus ei poista
lukituskilpailua (soivien lähteiden kääreet ovat edelleen elossa).

**Koe** (`l56-4/index.html`, ajuri `l56-4/aja.mjs`, sarjat `l56-4/sarjat.json`):

- OfflineAudioContext 48 kHz, 24 lähdettä omille kanavilleen, 10 s; PCM-ramppisisältö ja analyysi L5.5:n E3a:sta
  muuttamattomina (`analyse`, `stress`, `gcProbe`, `analyysitesti`).
- Kelaukset: renderöinti jaetaan viiteen 2 s:n ryhmään. Jokaisessa kelauksessa (`OfflineAudioContext.suspend(t)`)
  edellinen ryhmä pysäytetään haaran tavalla ja uusi ryhmä ajastetaan 50 ms päähän. Analyysi kattaa ryhmän alusta
  kelausta edeltävään jaksorajaan (yksi jakso marginaalia).
- Haarat (renderöinnit vuorotellen, alkuhaara kiertää sarjoittain): **L5** (viitteet, kuuntelija raidalla 0,
  `stop()` + välitön `disconnect()`), **L5.6** (viitteet, kuuntelija jokaisella lähteellä, irrotus ja viitteen poisto
  vasta lähteen omasta endedistä) ja **ei** (E3a:n 'ei': ei viitteitä eikä kuuntelijoita, loppu ajastettu luonnissa).
  Kuuntelijat ovat haarojen omaa elinkaarta. Mittauksen ended-kuuntelijoita ei ole.
- Kuorma `alloc` koko sarjan ajan (kuten E3a).
- Pilotti (`sarjat-pilotti.json`, 3 renderöintiä) ajetaan ensin vain keston ja toimivuuden tarkistamiseksi; sen
  tapahtumia ei tulkita. Varsinaisen ajon sarjamäärä (12 × 9 renderöintiä, 36 haaraa kohti) kasvatetaan enintään 24
  sarjaan vain, jos pilotin kesto sallii; päätös tehdään keston perusteella ennen varsinaista ajoa.
- WebKit 26.0 (pääkoe) ja Chromium 141 (vertailu, odotus 0 kaikissa haaroissa).

**Päätössäännöt:**

1. **Kelpoisuus:** analyysitesti antaa 3 tapahtumaa ja 1 alkuviiveen; muita poikkeamia (ei ääntä, ei-ramppi) ei ole.
2. **Herkkyys (paikallinen H-GC-toisto):** jos `ei` ≤ L5 / 4 ja yksisuuntainen ehdollinen binomitesti (`ei` vastaan
   L5, altistuksena lähdesekunnit) antaa p < 0,01, koe toistaa H-GC:n tällä koneella. Muuten koe ei ole herkkä
   kääreiden elinkaarelle tällä koneella, ja L5 vs. L5.6 -vertailun nollatulos kirjataan vain tehottomaksi.
3. **Pääkysymys L5.6 vs. L5:** jos L5 + L5.6 < 10 tapahtumaa, tulos on riittämätön. Muuten kaksisuuntainen ehdollinen
   binomitesti: p < 0,05 ja L5.6 > L5 → korjaus lisää A1/A2-tapahtumia; p < 0,05 ja L5.6 < L5 → vähentää; muuten
   eroa ei havaittu (raportoidaan suhteen 95 %:n luottamusväli).
4. Tapahtumat raportoidaan myös kelauksen jälkeisen ajan mukaan (ensimmäiset 200 ms ryhmän alusta vs. myöhemmin),
   jotta mahdollinen pysäytettyjen lähteiden vaikutus kelauksen lähellä näkyisi.
5. Tulos ei ole hyväksyntäperuste L5.6:n elinkaarikorjaukselle eikä tuotantopäätös. A1/A2-riski pysyy erillisenä
   avoimena riskinä riippumatta tuloksesta.

### Valjaan korjaus S3:een (kirjattu ajon 1 jälkeen, ennen S3:n uusintaa)

Ajossa 1 (`tulokset/l56-3/ajo1-*`) S3 kaatui kaikissa kolmessa versiossa samaan kohtaan: lopun soitto painikkeesta ei
käynnistynyt 20 s:ssa. Syy on valjaassa. Toimintosarja ohjasi soitinta suoraan (`player.play/pause/seek`), joten
sovelluksen tila jäi "soi"-tilaan, ja painikkeen ensimmäinen painallus pysäytti. Korjaus: jos painike näyttää Tauko,
painetaan ensin pysäytys, sitten soitto. Sarja, mittaukset ja ehdot ovat ennallaan. Vain S3 ajetaan uudelleen kaikille
kolmelle versiolle (ajo 2); muiden skenaarioiden ajon 1 tuloksia ei ajeta uudelleen.

### Lisäys L56-4:n ennakkokirjaukseen (pilotin jälkeen, ennen varsinaista ajoa)

- Kaksi ensimmäistä pilottiyritystä eivät tuottaneet tulosta koesivun virheen vuoksi (kopioidun E3a-koodin kanssa
  päällekkäiset `const Q`- ja `const say`-määrittelyt). Korjauksen jälkeen pilotti (`tulokset/l56-4/pilotti-webkit.jsonl`):
  analyysitesti 3 tapahtumaa ja 1 alkuviive, 0 poikkeamaa; renderöinti 22–23 ms (10 s × 24 lähdettä) kuormalla
  `alloc`. Pilotin tapahtumia ei tulkita.
- Renderöinti on tällä koneella noin 450 kertaa reaaliaikaa nopeampi. H-GC:n altistus riippuu roskienkeruun ja
  renderöinnin samanaikaisuudesta seinäkelloajassa, joten 24 sarjaa (216 renderöintiä, noin 5 s renderöintiä) olisi
  hyvin pieni altistus. Siksi varsinaisen ajon (24 sarjaa, sääntöjen yläraja) lisäksi ajetaan **laajennus**
  (`sarjat-laajennus.json`, 300 sarjaa × 9 renderöintiä, 900 haaraa kohti). Päätös perustuu vain pilotin kestoon.
- Päätössäännöt 1–5 sovelletaan varsinaisen ajon ja laajennuksen yhdistettyyn aineistoon. Molemmat raportoidaan myös
  erikseen. Chromium-vertailu ajetaan varsinaisella sarjalla.

### L56-3 tulokset

Raakatulokset: `tulokset/l56-3/vertailu.jsonl` (ajo 1: S1, S2 ja S4–S11; ajo 2: S3), tulosteet ja Playwright-raportit
`ajo1-*`, `ajo2-s3-*`, arvio `arviointi.txt`. WebKit 26.0, Desktop Safari -profiili, paikallinen ajo 9.12.2026.

**Päättymättömät / käynnistetyt lähteet tyhjennyksen jälkeen** (WebKitissä päättymätön = natiivisti pidätetty, L56-1):

| Skenaario | L5 | L5.6 | L5.5 |
| --- | --- | --- | --- |
| S1 tauko ja jatko | **6 / 6** | 0 / 6 | 0 / 6 |
| S2 toistuvat kelaukset | **18 / 18** | 0 / 18 | 0 / 18 |
| S3 nopeat sarjat (24 toimintoa 30 ms välein) | **27 / 27** | 0 / 27 | 0 / 30 |
| S4 luonnollinen loppu | **3 / 6** | 0 / 6 | 0 / 6 |
| S5 loopin sauma | **6 / 9** | 0 / 9 | 0 / 9 |
| S6 suspend/resume | **5 / 6** | 0 / 6 | 0 / 6 |
| S7 dispose ilman sulkemista | **3 / 3** | 0 / 3 | **3 / 3** |
| S8 osittainen alustus | **6 / 7**, orpoja 1 | 0 / 7, orpoja 0 | 0 / 7, orpoja 4 (virhehetkellä) |
| S9 altaan uudelleenkäyttö | **33 / 33** | 0 / 33 | 0 / 33 |
| S10 pitkä soitto (60 s, sauma) | **6 / 24** | 0 / 24 | 0 / 24 |
| S11 mikrofonin vuorottelu | **6 / 6** | 0 / 6 | 0 / 6 |

- **Irrotettu ennen endediä:** L5 kaikissa skenaarioissa (yhteensä 136), L5.6 ja L5.5 0.
- **Kytkettyinä tyhjennyksen jälkeen:** L5.6 0 kaikissa; L5 0 (paitsi S8:n orpo 1); L5.5 kaikki lähteet (L5.5 ei irrota
  lähteitä, vaan ne vapautuvat kääreen keräytyessä) ja palakohtaisia portti- ja havaitsijasolmuja 5–45 kappaletta.
- **L5.6:n `lifecycle` tyhjennyksen jälkeen:** 0 odottavaa, 0 lähdettä, 0 varausta, 0 puutetta, 0 pakotettua kaikissa.
- **Tapahtumat:** ei `alivuoto`-, `pala-lyhyt`-, `allas-taynna`-, `ended-puuttuu`-, `elinkaari-pakotettu`- eikä
  kalibrointitapahtumia missään versiossa. `allas-odottaa` 0 kaikissa (myös S3). `virhe` 1 vain S8:ssa (tarkoituksellinen).
- **Allas:** enintään 4 paikkaa ja 46 080 000 tavua kaikissa skenaarioissa.
- **S4:** onEnded, painike "▶ Soita kappale", kohta = kesto. **S5 ja S10:** sauma ylitettiin, ei alivuotoja; S10:ssä
  kohta seurasi kontekstin kelloa 0 ms:n tarkkuudella (2 s:n näytteet), enintään 6 kytkettyä lähdettä kerrallaan.
- **S8:** L5:ssä raidan 0 lähde jäi soimaan palansa loppuun virheen jälkeen (orpo 1). L5.6:ssa käynnistetty raita
  pysäytettiin ja irrotettiin endedistä (orpoja 0). Uusi soitto toimi kaikissa versioissa.
- **S11:** Playwrightin WebKit hylkäsi `getUserMedia`-kutsun kaikissa versioissa ("AudioSession category is not
  compatible with audio capture"), joten mikrofonin tilalla käytettiin korviketta (`MediaStreamDestination` toisessa
  kontekstissa, kenttä `mikrofoni`). Skenaario testaa siis toisen äänikontekstin vuorottelun ja soittokontekstin
  suspend/resume-kierron. Oikeaa mikrofonia ja iOS:n äänisession vaihtoa se ei testaa. Virheilmoituksen
  perusteella syy on todennäköisesti sovelluksen asettama äänisessioluokka (`navigator.audioSession`); tätä ei
  todennettu.

**H-ehdot L5.6:lle:**

| Ehto | Tulos |
| --- | --- |
| H1 päättymättömiä 0 | täyttyy (S1–S11) |
| H2 irrotettu ennen endediä 0 | täyttyy |
| H3 elinkaari tyhjä, ei kytkettyjä | täyttyy |
| H4 ei kiellettyjä tapahtumia; S3:n soitto käynnistyy | täyttyy (S3 jatkoi kohdasta 81 s) |
| H5 allas | täyttyy |
| H6 S4, S5, S10 | täyttyy |
| H7 S8 | täyttyy |
| H8 WebKit-regressiot (`playwright.regressio-d2-macos.config.ts`) | täyttyy: 263 läpi, 1 ohitettu, 0 hylättyä (desktop + phone, 17 min, `tulokset/h8/`). L5-vertailuajoa ei tarvittu. |
| H9 lint, typecheck, Vitest, build, `tarkista-bundlet` | täyttyy: Vitest 51 tiedostoa / 883 testiä; bundle toistettava (commit `55bcb010`) |

**Ennusteet vertailuversioille:** L5:n ennuste (vuoto S1, S2, S3, S6, S7, S9) toteutui. Ennuste oli kuitenkin liian
suppea: L5 jätti lähteitä päättymättä myös S4:ssä, S5:ssä, S8:ssa, S10:ssä ja S11:ssä, koska niissäkin on kelaus tai
tauko. Jokainen L5:n ennenaikainen pysäytys vuotaa. L5.5:n ennusteet (S7 vuotaa, S8:ssa orpoja) toteutuivat.

**Mitä ei testattu:** Safari, iOS-laite, kuultava ääni, oikea mikrofoni ja äänisessio, Firefox (ei käynnisty tässä
ympäristössä), Chromium (vain L56-1:n päättymiskoe), CI.

### L56-4 tulokset

Raakatulokset: `tulokset/l56-4/` (`paa-webkit.jsonl`, `laajennus-webkit.jsonl`, `paa-chromium.jsonl`,
`pilotti-webkit.jsonl`), analyysi `analyysi.txt` (`l56-4/analyysi.py`). WebKit 26.0 ja Chromium 141, paikallinen ajo
9.12.2026. Renderöinti 27 ms (mediaani), enintään 177 ms.

| Aineisto | L5 | L5.6 | ei | Altistus / haara |
| --- | --- | --- | --- | --- |
| Varsinainen ajo (24 × 9) | 30 | 27 | 0 | 16 824 lähdesekuntia |
| Laajennus (300 × 9) | 333 | 258 | 0 | 210 300 |
| **Yhteensä (WebKit)** | **363** | **285** | **0** | 227 124 |
| Chromium (24 × 9) | 0 | 0 | 0 | 16 824 |

**Päätössäännöt:**

1. **Kelpoisuus:** täyttyy. Analyysitesti 3 tapahtumaa ja 1 alkuviive molemmissa WebKit-ajoissa ja Chromiumissa.
   Yksi muu poikkeama (laajennus, L5.6, toisto 254): 128 tarkkaa nollaa analyysi-ikkunan viimeisessä jaksossa
   (95 744–95 871), jonka jälkeen ikkuna päättyy. Tämä on todennäköisesti ikkunan reunaan katkennut pudotus, jonka
   jättämää ei nähdä. Se ei vaikuta tulkintaan, vaikka se laskettaisiin L5.6:n tapahtumaksi (286).
2. **Herkkyys:** täyttyy. `ei` 0 vs. L5 363, p = 5·10⁻¹¹⁰. H-GC toistuu tällä koneella: ilman eläviä kääreitä
   pudotuksia ei synny.
3. **L5.6 vs. L5:** varsinaisessa ajossa eroa ei havaittu (27 vs. 30, p = 0,79). Yhdistetyssä aineistossa (säännön
   mukainen pääanalyysi) L5.6 **vähentää**: taajuussuhde 0,785, 95 %:n luottamusväli 0,67–0,92, kaksisuuntainen
   p = 0,0025.
4. **Kelauksen lähellä** (ensimmäiset 200 ms): L5 13, L5.6 12, `ei` 0. Ei merkkiä siitä, että pysäytettyjen lähteiden
   pidempi elinkaari lisäisi pudotuksia kelauksen lähellä.
5. Erillinen riski, ei hyväksyntäperuste.

**Tulkinta:**

- Korjaus **ei lisää** A1/A2-tapahtumia tässä kokeessa. Pudotuksia syntyy L5.6:lla edelleen, noin 79 % L5:n
  taajuudesta. A1/A2-riski pysyy avoimena.
- Vähenemän syytä ei tunneta, eikä sitä tulkita korjauksen ominaisuudeksi. Haarat eroavat vain kuuntelijoiden määrässä
  ja pysäytettyjen lähteiden elinkaaressa, eikä kumpikaan selitä vähenemää lähdekoodin perusteella (ennuste oli "ei
  muutosta"). Varsinaisen ajon pieni otos ei toistanut eroa. Mahdollisia selityksiä (haarojen erilainen
  roskienkeruukuorma tai ajoitus) ei ole testattu.
- Tulos koskee Playwrightin WebKit 26.0:aa tällä koneella ja sovelluksesta riippumatonta emulaatiota, ei sovellusta,
  Safaria eikä iOS-laitetta. Mittauksessa ei ollut ended-instrumentointia; kuuntelijat olivat haarojen omaa elinkaarta.

## L56-5. Päätösportti

**Ehdokas:** `55bcb010` (paikallinen haara `claude/225-l56-elinkaari`, ei pushattu). Lähdekoodimuutokset ja
katselmointiohjeet: `muutoskuvaus.md`.

**Kohdennetut regressiot (ehdokas `55bcb010`, paikallinen kone):**

| Tarkistus | Tulos |
| --- | --- |
| `npm run lint`, `npm run typecheck` | läpi |
| `npm test` (Vitest) | 51 tiedostoa, 883 testiä läpi (`chunkPlayer.test.ts` 81, joista 11 uutta) |
| `npm run build` + `tools/ci/tarkista-bundlet.mjs` | läpi; bundle toistettava, `app.js?v=f41b3647a8be` |
| WebKit `playwright.regressio-d2-macos.config.ts` (song-*, desktop + iPhone 13) | 263 läpi, 1 ohitettu, 0 hylättyä |
| Chromium `tests/e2e/song-d2*` (desktop + phone) | 212 läpi, 0 hylättyä (`tulokset/h8/song-d2-chromium-l56.json`) |
| L56-3 vertailu (11 skenaariota) | H1–H9 täyttyvät |
| Firefox | **ei testattu** (ei käynnisty tässä ympäristössä) |
| CI | **ei ajettu** (ei pusheja) |
| Safari, iOS-laite, kuultava ääni | **ei testattu** |

**Suositus myöhemmälle integraatiolle: GO KORJAUKSIN (ehdollinen), tuotanto pysyy NO-GO.**

Rajattu ratkaisu toimii. Se poistaa todennetun WebKit-lähdevuodon kaikilla mitatuilla pysäytyspoluilla. Ajastus,
saumat ja synkronointi säilyvät, eikä A1/A2-tapahtumia tullut lisää. Uutta soitinarkkitehtuuria ei tarvittu, eikä vanhan
soittimen väliaikaista oletuskäyttöä tarvitse arvioida tämän tuloksen perusteella. Ehdot ennen integraatiota RC:hen:

1. Riippumaton koodikatselmointi (`muutoskuvaus.md`, kohta 3), ei Claude.
2. CI-ajo, jossa Firefox (D2- ja L5.2/L5.3-regressiot) ja WebKit macOS. Paikallisesti Firefox jäi testaamatta.
3. iPhone-Safari-laitekoe: tauko, kelaus, lukitus ja taustalta paluu, sekä kuuntelu (ei pudotuksia, ei kaikuja, ei
   vanhan palan ääntä kelauksen jälkeen).
4. Omistajan päätös siitä, integroidaanko ehdokas, ja missä järjestyksessä se tulee jäädytettyjen ehdokkaiden kanssa.

**Erilliset, avoimet riskit (eivät tämän korjauksen hyväksyntäperusteita):**

- A1/A2 (H-GC) jatkuu L5.6:lla (L56-4: noin 79 % L5:n taajuudesta emulaatiossa); vähenemän syy tuntematon.
- `ended-puuttuu` voi kirjautua väärin pitkässä pääsäikeen estossa (diagnostiikka, ei vuotoa).
- Pakotettu irrotus ja puuttuva ended jättävät WebKit 26.0:ssa lähteen natiivisti pidätetyksi kuten L5 (rajattu ja
  kirjattu). Paikallisissa kokeissa kumpaakaan ei esiintynyt.
