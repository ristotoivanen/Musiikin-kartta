# Julkaisusuojat L6, L9 ja L11 (#225)

Tila: **toteutettu ja testattu, ei vielä CI:ssä.** Codex ottaa tarkistimet käyttöön integraatiovaiheessa
erillisen CI-ehdotuksen mukaan. Haarasuojaukseen, Cloudflareen ja #233:n kohdehaaraan ei ole koskettu.
Viimeistely korjasi pääkoordinaattorin löydökset JS-AUD-01–03 (kohdat 9 ja 10).

| Tarkistin | Tiedosto | Suojaa |
| --- | --- | --- |
| L6 | `tools/julkaisu/tarkista-js-versiot.py` | uusi HTML ei lataa lämpimästä välimuistista vanhaa JavaScriptiä |
| L11 | `tools/julkaisu/vertaa-mediamanifestit.py` | samassa URL:ssä ei julkaista muuttunutta ääntä, kuvaa tai PDF:ää |
| L9 | `tools/julkaisu/tarkista-rc-kohde.py` | julkaisuehdokas ei päädy betaan eikä BETA-sivu poistu betasta |
| portti | `tools/julkaisu/julkaisuportti.py` | L6 ja L11 yhdistetylle puulle; vertailu varmennettuun edelliseen tuotantoon; fail closed |
| apu | `tools/julkaisu/kokoa-vertailuartefakti.py` | vertailuartefakti myös commitista, josta kokoaja puuttuu (H) |
| tieto | `tools/julkaisu/edellinen-tuotanto.json` | edellisen tuotannon osoitin (lisätään omistajan päätöksellä, ks. kohta 9) |

Kaikki käyttävät vain Pythonin vakiokirjastoa (Python ≥ 3.10) ja Gitiä. npm-paketteja ei tarvita.
L6 ja L11 lukevat `kokoa-julkaisu.py`:n (#234) tuottaman julkaisualueen ja sen `julkaisu-manifesti.json`:n.

## 1. Yhteiset säännöt

**Tulokoodit** (samat kuin `tarkista-julkaisu.py`:ssä):

| Exit | Tulos | Merkitys |
| --- | --- | --- |
| 0 | HYVÄKSYTTY | ei virheitä (varoituksia ja huomioita voi olla) |
| 1 | HYLÄTTY | vähintään yksi virhe, myös käyttämätön poikkeus |
| 2 | KESKEYTYI | syöte puuttuu, on virheellinen tai epäluotettava; tarkistusta ei voitu tehdä |

Molemmat nollasta poikkeavat ovat hylkäyksiä. KESKEYTYI ei koskaan tarkoita hyväksyntää.

**Tuloste:** JSON-raportti stdoutiin (`--tulos-json` kirjoittaa saman tiedostoon) ja tiivis yhteenveto stderriin.
Raportin kentät: `tarkistin`, `tulos`, `virheet` (laji, tiedosto/polku, selitys), `varoitukset`, `huomiot`,
`tilasto`, `poikkeukset_kaytetty` ja keskeytyksessä `syy`.

**Artefaktit ja manifestit.** Syöte voi olla julkaisualueen hakemisto tai pelkkä manifesti. Jos hakemistossa on
`julkaisu-manifesti.json`, jokaisen tiedoston SHA-256:n on vastattava sitä. Tarkistettavan artefaktin ristiriita
on hylkäys (1). Vertailuaineiston ristiriita keskeyttää (2), koska vertailu ei silloin ole luotettava.
L6 tarvitsee hakemiston, koska se lukee HTML:n ja JS:n. L11 toimii pelkillä manifesteilla.

**Pysäytysehdot.** Julkaisu pysähtyy, jos mikä tahansa tarkistin palauttaa 1 tai 2. Virhettä ei kierretä
muokkaamalla testiä tai artefaktia käsin. Korjaa lähde ja kokoa uudelleen, tai kirjaa omistajan poikkeus (kohta 5).

## 2. L6 – JavaScript-resurssien versiointi

```sh
python3 tools/julkaisu/tarkista-js-versiot.py <artefakti> [--vertailu <edellinen artefakti|manifesti>] [--molemmat-suunnat] \
    [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--css] [--tulos-json l6.json]
```

Tarkistetut viitteet:

- HTML: `<script src>` (myös `type=module`), `<link rel=modulepreload>`, `<link rel=preload as=script|worker>`,
  inline-skriptien staattiset ja dynaamiset importit, inline-skriptien paikalliset `.js`-merkkijonot ja importmap.
  Alihakemistot ja paikallinen `<base href>` ratkaistaan oikein. `--css` lisää `<link rel=stylesheet>`-viitteet.
- JS: suhteelliset `import`/`export … from`/`import()`, `new Worker` ja `new SharedWorker`,
  `new URL(…, import.meta.url)`, `importScripts`, `navigator.serviceWorker.register` sekä `?v=`-merkkijonot.
  Kevyt leksikaalinen analyysi erottaa kommentit, merkkijonot, mallipohjat ja säännölliset lausekkeet, joten
  kommentissa tai tekstissä oleva import ei ole viite. Ehdollisesta `import()`:sta tarkistetaan sen `.js`-vaihtoehdot.

Säännöt jokaiselle viitteelle:

| Laji | Tulos |
| --- | --- |
| kohde puuttuu artefaktista | virhe `puuttuva-resurssi` (Pagesin SPA-paluu antaisi index.html:n 200-tilalla) |
| `?v=` ei ole kohteen SHA-256:n alku | virhe `vanhentunut-versiotunniste` (sivu viittaa vanhaan resurssiversioon) |
| muu kysely tai alle 8 heksamerkin tunniste | virhe `virheellinen-versiotunniste` |
| tiivisteellinen nimi (`nimi-XXXXXXXX.js`, Vite) | hyväksytty; vertailussa saman nimen sisällön muutos on virhe `tiivistenimi-muuttunut` |
| versioimaton, vertailussa sama sisältö | hyväksytty `historiallinen-muuttumaton` |
| versioimaton, vertailussa eri sisältö | virhe `versioimaton-muuttunut`; varoitus, jos vertailuartefakti ei viitannut versioimattomaan URL:iin |
| versioimaton, uusi polku | varoitus `uusi-versioimaton` |
| versioimaton ilman vertailua | virhe `versioimaton-ei-vertailua` |
| ulkoinen skripti | virhe `ulkoinen-resurssi`, ellei poikkeus salli täsmällistä https-osoitetta; `//`-osoite aina virhe |
| paljas moduulimäärite | virhe `paljas-maarite` |

Vain `versioimaton-*`-virheet ja ulkoiset osoitteet voi ohittaa poikkeuksella. Puuttuva resurssi ja väärä
tunniste korjataan aina kokoamalla uudelleen. Julkaisemattomat lähdekartat ja viittaamattomat JS-tiedostot
raportoidaan huomioina.

## 3. L11 – median välimuistieheys

```sh
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha <artefakti|manifesti> --uusi <artefakti|manifesti> \
    [--molemmat-suunnat] [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--hylkaa-poistot] \
    [--tulos-json l11.json]
```

Media: mp3, ogg, oga, opus, wav, aac, m4a, flac, svg, png, jpg, jpeg, webp, gif, avif, ico, mp4, webm ja pdf.
Ääni ja PDF ladataan usein Range-pyynnöin, ja selain voi yhdistää välimuistin vanhoja tavualueita uuden version
tavuihin. Siksi jokainen sama polku, jonka SHA-256 muuttuu, on virhe `sama-url-muuttunut`. Koko ei vaikuta:
saman kokoinen muutettu MP3 hylätään. Uudet tiedostot ovat huomioita, ja pelkän kirjainkoon muutos on varoitus.
Poistuneet ovat varoituksia, ja `--hylkaa-poistot` tekee niistä virheitä.

Korjaus on uusi URL (uusi tiedostonimi tai versioitu osoite) tai omistajan poikkeus. **Palautus on oma
suuntansa.** `--molemmat-suunnat` tarkistaa samalla ajolla julkaisun (vanha → uusi) ja palautuksen
(uusi → vanha); julkaisuportti käyttää aina sitä. Poikkeus kiinnittää vanhan ja uuden tiivisteen, joten
kumpikin suunta tarvitsee oman poikkeuksensa (kohta 5). `--hylkaa-poistot` koskee vain julkaisusuuntaa.

## 4. L9 – väärän RC-yhdistämisen suoja

```sh
# GitHub Actionsissa (GITHUB_EVENT_PATH ja GITHUB_EVENT_NAME tulevat ympäristöstä):
python3 tools/julkaisu/tarkista-rc-kohde.py
# Simuloitu tapahtuma:
python3 tools/julkaisu/tarkista-rc-kohde.py --tapahtuma pr.json --tapahtumalaji pull_request
```

| Sääntö | Hylkää betaan kohdistuvan muutoksen, kun | Ohitus |
| --- | --- | --- |
| R1 | lähdehaara vastaa mallia `release/*` (`--rc-haara`) | ei |
| R2 | PR:ssä on julkaisuehdokkaan tunniste (`--rc-tunniste`, oletuksena ei yhtään) | ei |
| R3 | muutos tuo release-haaran kärjen, jota betassa ei ole, tai release-merge-commitin (myös toisella haaranimellä tai mainin kautta) | `salli-rc-historia` |
| R4 | muutos poistaa, nimeää uudelleen tai muuttaa tyypiltään vain esikatseluun kuuluvan sivun (`otelautaopas-beta.html` ja kohdecommitin `vain_esikatselu`) | `salli-beta-poisto` |

Mainiin kohdistuvat julkaisuehdokkaat, BETA-sivun poisto mainiin menevästä RC:stä, tavalliset beta-PR:t,
muut kohdehaarat ja suljetut PR:t hyväksytään. Push betaan arvioidaan jälkikäteen säännöillä R3–R4.
Tällainen hälytys ei peru jo tehtyä pushia. Ohitustunnisteen asettaa vain omistaja. Tarkistus tarvitsee
koko historian ja release-haarat (`fetch-depth: 0`). Tarkistus estää yhdistämisen vasta, kun omistaja
lisää sen haarasuojauksen pakolliseksi tarkistukseksi.

## 5. Poikkeukset

Tiedosto `tools/julkaisu/julkaisusuojat-poikkeukset.json` on tyhjä. Poikkeus lisätään vain omistajan
päätöksellä erillisessä PR:ssä.

```json
{
 "versio": 1,
 "poikkeukset": [
  {
   "tunniste": "L11-PDF-2026-12",
   "tarkistin": "L11",
   "polku": "pdf/musiikin-kartta.pdf",
   "vanha_sha256": "<A:n tiiviste>",
   "uusi_sha256": "<B:n tiiviste>",
   "syy": "PDF julkaistaan samaan osoitteeseen; Range-riski hyväksytty, koska …",
   "hyvaksyja": "ristotoivanen",
   "hyvaksytty": "2026-12-06",
   "julkaisu": "A -> B"
  }
 ]
}
```

- Pakolliset kentät: `tunniste`, `tarkistin` (L6 tai L11), `polku`, `syy` (vähintään 20 merkkiä),
  `hyvaksyja` ja `hyvaksytty` (VVVV-KK-PP). L11 vaatii `vanha_sha256`:n ja `uusi_sha256`:n. L6 vaatii
  `uusi_sha256`:n ja hyväksyy `vanha_sha256`:n. Ulkoinen L6-osoite: `"ulkoinen": true` ilman tiivisteitä.
- Tuntematon kenttä, puuttuva tieto tai toistuva tunniste keskeyttää (2).
- `vanha_sha256` ja `uusi_sha256` eivät saa olla samat.
- Poikkeus koskee vain täsmälleen kirjattua polkua, suuntaa ja sisältöä (JS-AUD-02):

| Tilanne ajossa | Tulos |
| --- | --- |
| poikkeus hyväksyy havaitun muutoksen | käytetty |
| yhden suunnan ajo, poikkeuksen hyväksymä sisältö on vertailun vanhalla puolella (vastakkainen suunta) | huomio `vastasuunnan-poikkeus`, ei aktiivinen, ei hylkää |
| `--molemmat-suunnat`: poikkeus ei tullut käytetyksi kummassakaan suunnassa | virhe `kayttamaton-poikkeus` |
| väärä tiiviste, polku puuttuu, sisältö ei muuttunut tai ulkoiseen osoitteeseen ei viitata | virhe `kayttamaton-poikkeus` (syy raportissa) |

  Siksi A → B- ja B → A-poikkeus voivat olla samassa tiedostossa. Yksittäinen julkaisu- tai palautusajo
  hyväksyy vain oman suuntansa, ja julkaisuportin yhteinen ajo vaatii molempien tulevan käytetyiksi.
  Väärän suunnan tai väärän tiivisteen poikkeus ei koskaan hyväksy muutosta.
- Poikkeukset luetaan ehdokkaan puusta, koska ne kuuluvat samaan hyväksyttävään muutokseen. Portti listaa
  uudet ja muuttuneet poikkeukset sekä suojattujen tiedostojen muutokset omistajan katselmointia varten.
  Omistajan hyväksynnän varmistaa CODEOWNERS ja haarasuojauksen code owner -katselmointi (kohta 10).

## 6. Vertailuartefaktit sekä A- ja B-julkaisut

Julkaisua verrataan siihen, mikä voi olla käyttäjän välimuistissa, eli **edelliseen tuotantoon**. Pelkkä
beta-haarojen keskinäinen vertailu ei riitä tuotantoportiksi. Julkaisuportti (kohta 9) tekee tämän
automaattisesti `edellinen-tuotanto.json`-osoittimen perusteella. Käsiajossa sama tehdään näin:

```sh
# H = main ennen A:ta, A:n rajauksella (toistettava: sama manifestin SHA-256 joka kerta)
python3 tools/julkaisu/kokoa-vertailuartefakti.py <H-commit> --profiili tuotanto --tulos /tmp/mk-H \
    --asetus-commit <A-commit>
python3 tools/julkaisu/kokoa-julkaisu.py --revision <A-commit> --profiili tuotanto --tulos /tmp/mk-A
# A (H -> A) ja palautus A -> H yhdellä ajolla:
python3 tools/julkaisu/tarkista-js-versiot.py /tmp/mk-A --vertailu /tmp/mk-H --molemmat-suunnat
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-H --uusi /tmp/mk-A --molemmat-suunnat
# B (A -> B) ja palautus B -> A:
python3 tools/julkaisu/tarkista-js-versiot.py /tmp/mk-B --vertailu /tmp/mk-A --molemmat-suunnat --poikkeukset <tiedosto>
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-A --uusi /tmp/mk-B --molemmat-suunnat --poikkeukset <tiedosto>
```

`kokoa-vertailuartefakti.py` ei muuta työpuuta, haaroja eikä etärepoa. Sen apucommit muodostetaan kiinteillä
tekijä- ja aikatiedoilla, joten sama lähde ja rajaus tuottavat aina saman manifestin. Apucommit jää
viittaamattomaksi Git-objektiksi.

## 7. Testit ja negatiiviset kontrollit

```sh
python3 tests/julkaisusuojat-225.py      # L6, L9, L11, apuohjelma ja #234:n HTTP-lisäkontrollit
python3 tests/julkaisualue-225.py        # #234 kokoaja
python3 tests/julkaisutarkistus-225.py   # #234 HTTP-tarkistin
```

Jokaisella hylkäyssäännöllä on testi, joka rikkoo syötteen ja vaatii hylkäyksen:

- L6: vanhentunut ja virheellinen tunniste, puuttuvat kohteet (script, alihakemisto, modulepreload, preload,
  inline, JS-import, Worker, SharedWorker, `new URL`, importScripts, serviceWorker), muuttunut versioimaton
  ja tiivisteellinen tiedosto, ulkoinen osoite, paljas määrite, manifestiristiriita ja virheelliset syötteet.
- L11: jokainen mediatyyppi, saman kokoinen MP3, poistot, kirjainkoko, poikkeuksen suunta ja tiiviste,
  virheelliset poikkeukset ja manifestiristiriita.
- L9: simuloidut `pull_request`- ja `push`-tapahtumat väliaikaisessa Git-repossa, mukaan lukien
  `release/*` → beta, uudelleennimetty RC, main → beta RC:n jälkeen, BETA-sivun uudelleennimeys, ohitukset,
  sallitut tapaukset ja keskeytykset.
- Suuntakohtaiset poikkeukset (JS-AUD-02): molemmat suunnat samassa tiedostossa, vain julkaisusuunta,
  väärä suunta, väärä tiiviste, vanhentunut ja tarpeeton poikkeus sekä L6:n molemmat suunnat.
- Julkaisuportti (JS-AUD-01 ja JS-AUD-03): puuttuva tai epäonnistunut vertailu keskeyttää, käyttöönottokoe
  ei ole hyväksyntä, hylätyn ehdokkaan muut vaiheet eivät näytä hyväksytyiltä, yhdistetty puu eikä PR:n
  HEAD, ristiriita, odotettu puu, push-tila, luettelon heikennys, BETA-sivu tuotannossa, tuotantovertailu
  varmennettuun tuotantoon eikä haaraan, osoitin kohdehaarasta eikä muutoksesta, puuttuva tai väärä osoitin,
  elävän tuotannon manifesti sekä ehdokkaan poikkeukset ja virheellinen poikkeustiedosto.
- CI-työnkulun rakennetarkistus: `tests/julkaisusuojat-ci-225.py` (tulee CI-ehdotuksen mukana).

## 8. Rajoitukset

- L6 ei suorita JavaScriptiä. Ajonaikaisesti koottu URL (esim. `'./' + nimi + '.js'`) näkyy huomiona
  eikä tule tarkistetuksi.
- Tiivisteellisen nimen tunnistus olettaa Viten oletusmuodon `[name]-[hash]` (8 merkkiä).
- Versioimattoman resurssin muuttumattomuus todennetaan vain annettua vertailua vastaan. Sitä vanhemmat
  julkaisut ja auki jääneet historialliset välilehdet ovat erillinen jäännösriski.
- L9 tunnistaa tuotantoon rajatun RC:n haaranimestä, tunnisteesta, release-kärjistä ja merge-viesteistä.
  Poistettu release-haara, jonka historia tuodaan ilman merge-viestiä, jää huomaamatta. R4 kattaa silti
  BETA-sivun poiston.
- Julkaisuportti tarkistaa PR:n ja kohdehaaran yhdistetyn puun tapahtumahetkellä. Jos kohdehaara etenee
  ennen yhdistämistä, lopullinen puu voi poiketa. Push-ajo tarkistaa todellisen yhdistetyn puun jälkikäteen,
  mutta se ei estä Pagesin automaattista julkaisua (kohta 10).

## 9. Julkaisuportti (JS-AUD-01, yhdistetty puu, tuotantovertailu)

```sh
python3 tools/julkaisu/julkaisuportti.py --kohde beta|main --perusta <base.sha> --muutos <head.sha> \
    [--push] [--odotettu-puu <puu>] [--elava-url https://tuotanto] [--tulos-json portti.json] \
    [--yhteenveto-md "$GITHUB_STEP_SUMMARY"]
```

Vaiheet, joista jokaisen on oltava ajettu ja hyväksytty:

| Vaihe | Sisältö | Epäonnistuminen |
| --- | --- | --- |
| `ehdokas` | PR:n ja kohdehaaran yhdistetty puu `git merge-tree --write-tree` (ei PR:n HEAD); push-tilassa pushattu commit; `--odotettu-puu` vaatii täsmälleen hyväksytyn puun | ristiriita tai ei-eteenpäin-kelaus 2; väärä puu 1 |
| `julkaisualue` | ehdokkaan `vain_esikatselu` ei saa heikentyä kohdehaaraan nähden; suojattujen tiedostojen muutokset ja uudet poikkeukset raportoidaan | heikennys 1; kohdehaaran määrittely puuttuu 2 |
| `kokoaja` | ehdokas kootaan luotetulla kokoajalla (beta: esikatselu, main: tuotanto); tuotantoartefaktissa ei saa olla `otelautaopas-beta.html`:ää | 1, ja muut vaiheet merkitään hylätyiksi |
| `vertailu` | beta: kohdehaaran artefakti. main: `edellinen-tuotanto.json` luetaan **kohdehaarasta**, artefakti kootaan uudelleen ja manifestin SHA-256 täsmätään; `--elava-url` vertaa lisäksi tuotannon `julkaisu-manifesti.json`:iin | 2 (ei ohitusta) |
| `L6`, `L11` | molemmat suunnat ehdokkaan poikkeustiedostolla | tarkistimen exit; ristiriitainen tai puuttuva raportti 2 |

Ajamatta jäänyt vaihe ei koskaan näytä hyväksynnältä: puuttuva syöte on KESKEYTYI, hylätyn ehdokkaan
seurauksena ajamatta jäänyt vaihe on HYLÄTTY. Exit 0 vain, kun kaikki kuusi vaihetta ovat HYVÄKSYTTY.

**Ensimmäinen käyttöönotto** erotetaan portista: `--kayttoonotto` on vain erillisen, ei-vaaditun
käyttöönottotyönkulun koe. Siinä puuttuva vertailu tai kohdehaaran määrittely ei keskeytä, mutta tulos on aina
`KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ`. Varsinainen portti ei koskaan siirry tähän tilaan itsestään.

**Edellisen tuotannon osoitin** `tools/julkaisu/edellinen-tuotanto.json` (mainissa, CODEOWNERS):

```json
{
 "versio": 1,
 "kuvaus": "Tuotannossa nyt: main 68b8a772 (H) A:n rajauksella",
 "lahdecommit": "<40 merkin SHA>",
 "asetus_commit": "<40 merkin SHA tai null; rajaus, jos lähdecommitissa ei ole julkaisualue.json:ia>",
 "profiili": "tuotanto",
 "manifesti_sha256": "<kokoa-vertailuartefakti.py:n tuottaman manifestin SHA-256>",
 "hyvaksyja": "<omistaja>",
 "hyvaksytty": "VVVV-KK-PP"
}
```

Osoitin päivitetään omana PR:nään vasta, kun uusi julkaisu on todennetusti tuotannossa. Sen jälkeen
vanhentuneet poikkeukset poistetaan erillisessä PR:ssä, koska ne eivät enää vastaa vertailua. Ilman osoitinta
mainin portti keskeytyy. Tämä on tarkoituksellista, koska edellistä tuotantoa ei silloin voi varmentaa.

## 10. CI:n luotettavuus ja ohitusmahdollisuudet (JS-AUD-03)

| PR muuttaa | Riski `pull_request`-työnkulussa | Suojaus |
| --- | --- | --- |
| julkaisusuojat-työnkulkua | PR:n työnkulkutiedosto ajetaan, joten se voi ohittaa vaiheet ja säilyttää tarkistuksen nimen | portti ajetaan `pull_request_target`-tapahtumassa, jolloin työnkulku tulee kohdehaarasta; CODEOWNERS |
| tarkistimia | PR:n tarkistin voisi hyväksyä kaiken | työkalut ajetaan kohdehaaran checkoutista; PR luetaan vain Git-objekteina |
| poikkeustiedostoa | PR voi hyväksyä oman muutoksensa | poikkeukset kiinnitetty tiivisteisiin ja suuntaan; portti listaa uudet poikkeukset; CODEOWNERS ja code owner -katselmointi |
| julkaisualueen määrittelyä | BETA-sivu tai muu esikatselusisältö tuotantoon | luettelon heikennys hylätään; tuotantoartefaktin BETA-sivu hylätään; L9:n R4; CODEOWNERS |
| edellisen tuotannon osoitinta | vertailu omaan muutokseen | osoitin luetaan aina kohdehaarasta; manifestin tiiviste varmennetaan koonnilla |
| tarkistimia ja tulee pushatuksi | push-ajossa GitHub käyttää pushatun commitin työnkulkua; jos myös tarkistimet otettaisiin pushatusta commitista, korvattu tarkistin hyväksyisi kaiken | push-ajon checkout on `before` eli haaran edellinen kärki; push-ajo on jälkivalvontaa ja varsinainen suoja on PR-portti |

`pull_request_target` on turvallinen vain, koska työnkulku ei suorita PR:n koodia:

- `permissions: contents: read`, ei salaisuuksia, `persist-credentials: false`.
- checkout on kohdehaaran SHA, ja PR:n commit haetaan vain dataksi (`git fetch refs/pull/N/head`).
- kokoaja lukee Git-objekteja eikä suorita niitä.
- hyväksyntä vaatii lisäksi raportin, jonka ylätason tulos on `HYVÄKSYTTY` (`jq -e`); exit 0 ilman raporttia
  ei riitä.
- ei npm-asennuksia, build-skriptejä, testejä eikä PR:n `.github`-tiedostoja.

Rakennetarkistus `tests/julkaisusuojat-ci-225.py` estää näiden ehtojen heikentymisen.

**Jäännösriskit ja omistajan päätökset:**

- CODEOWNERS ehdotetaan erillisenä patchina. Se estää vasta, kun haarasuojauksessa on päällä
  "Require review from Code Owners". Tätä ei muutettu.
- Tarkistukset estävät yhdistämisen vasta, kun ne ovat pakollisia (required status checks).
- `pull_request_target` ajaa kohdehaaran työnkulun, joten ensimmäinen PR, joka tuo portin, ei saa porttiajoa.
  Käyttöönottotyönkulku näyttää kokeen tuloksen, mutta ei hyväksyntää.
- "Require branches to be up to date before merging" tai merge queue takaa, että tarkistettu yhdistetty puu
  on sama kuin lopullinen.
- Push-ajo ei suojaa työnkulun muutokselta: jos yhdistetty PR muuttaa tai poistaa työnkulun, push-ajo käyttää
  muutettua versiota. Suorien pushien esto beta- ja main-haaroihin on omistajan päätös.
- Pages julkaisee pushista. Push-ajon portti on vain hälytys, joten tuotantojulkaisun pysäyttäminen
  portin hylkäykseen on Cloudflare-päätös.
