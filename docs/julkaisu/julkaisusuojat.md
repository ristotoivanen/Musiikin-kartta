# Julkaisusuojat L6, L9 ja L11 (#225)

Tila: **toteutettu ja testattu, ei vielä CI:ssä.** Codex ottaa tarkistimet käyttöön integraatiovaiheessa
erillisen CI-ehdotuksen mukaan. Haarasuojaukseen, Cloudflareen ja #233:n kohdehaaraan ei ole koskettu.

| Tarkistin | Tiedosto | Suojaa |
| --- | --- | --- |
| L6 | `tools/julkaisu/tarkista-js-versiot.py` | uusi HTML ei lataa lämpimästä välimuistista vanhaa JavaScriptiä |
| L11 | `tools/julkaisu/vertaa-mediamanifestit.py` | samassa URL:ssä ei julkaista muuttunutta ääntä, kuvaa tai PDF:ää |
| L9 | `tools/julkaisu/tarkista-rc-kohde.py` | julkaisuehdokas ei päädy betaan eikä BETA-sivu poistu betasta |
| apu | `tools/julkaisu/kokoa-vertailuartefakti.py` | vertailuartefakti myös commitista, josta kokoaja puuttuu (H) |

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
python3 tools/julkaisu/tarkista-js-versiot.py <artefakti> [--vertailu <edellinen artefakti|manifesti>] \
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
    [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--hylkaa-poistot] [--tulos-json l11.json]
```

Media: mp3, ogg, oga, opus, wav, aac, m4a, flac, svg, png, jpg, jpeg, webp, gif, avif, ico, mp4, webm ja pdf.
Ääni ja PDF ladataan usein Range-pyynnöin, ja selain voi yhdistää välimuistin vanhoja tavualueita uuden version
tavuihin. Siksi jokainen sama polku, jonka SHA-256 muuttuu, on virhe `sama-url-muuttunut`. Koko ei vaikuta:
saman kokoinen muutettu MP3 hylätään. Uudet tiedostot ovat huomioita, ja pelkän kirjainkoon muutos on varoitus.
Poistuneet ovat varoituksia, ja `--hylkaa-poistot` tekee niistä virheitä.

Korjaus on uusi URL (uusi tiedostonimi tai versioitu osoite) tai omistajan poikkeus. **Palautus on oma
suuntansa**: aja myös `--vanha B --uusi A`. Poikkeus kiinnittää vanhan ja uuden tiivisteen, joten se ei kata
vastakkaista suuntaa.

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
- Poikkeus koskee vain täsmälleen kirjattua polkua ja sisältöä. **Käyttämätön poikkeus hylkää (1)**, joten
  vanhentunut poikkeus on poistettava.
- Suositus omistajalle: lisää tiedosto CODEOWNERSiin, jotta poikkeus vaatii omistajan katselmoinnin. Tätä ei
  ole tehty, koska kyse on haarasuojauksen muutoksesta.

## 6. Vertailuartefaktit sekä A- ja B-julkaisut

Vertailun on oltava julkaisu, jonka tiedostot voivat olla käyttäjän välimuistissa: edellinen tuotanto.
Kun A on tuotannossa, sen `julkaisu-manifesti.json` on saatavilla tuotannosta. Ennen sitä H kootaan
A:n rajauksella:

```sh
git show <A-commit>:tools/julkaisu/julkaisualue.json > /tmp/A-julkaisualue.json
python3 tools/julkaisu/kokoa-vertailuartefakti.py <H-commit> --profiili tuotanto --tulos /tmp/mk-H \
    --asetus /tmp/A-julkaisualue.json
python3 tools/julkaisu/kokoa-julkaisu.py --revision <A-commit> --profiili tuotanto --tulos /tmp/mk-A
```

**A (H → A):**

```sh
python3 tools/julkaisu/tarkista-js-versiot.py /tmp/mk-A --vertailu /tmp/mk-H
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-H --uusi /tmp/mk-A
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-A --uusi /tmp/mk-H   # palautus
```

**B (A → B) ja palautus B → A:**

```sh
python3 tools/julkaisu/tarkista-js-versiot.py /tmp/mk-B --vertailu /tmp/mk-A
python3 tools/julkaisu/tarkista-js-versiot.py /tmp/mk-A --vertailu /tmp/mk-B
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-A --uusi /tmp/mk-B --poikkeukset <tiedosto>
python3 tools/julkaisu/vertaa-mediamanifestit.py --vanha /tmp/mk-B --uusi /tmp/mk-A --poikkeukset <tiedosto>
```

`kokoa-vertailuartefakti.py` ei muuta työpuuta, haaroja eikä etärepoa. Sen apucommit jää viittaamattomaksi
Git-objektiksi, ja manifestin `commit`-kenttä on apucommit. Työkalu tulostaa alkuperäisen commitin ja puun.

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

## 8. Rajoitukset

- L6 ei suorita JavaScriptiä. Ajonaikaisesti koottu URL (esim. `'./' + nimi + '.js'`) näkyy huomiona
  eikä tule tarkistetuksi.
- Tiivisteellisen nimen tunnistus olettaa Viten oletusmuodon `[name]-[hash]` (8 merkkiä).
- Versioimattoman resurssin muuttumattomuus todennetaan vain annettua vertailua vastaan. Sitä vanhemmat
  julkaisut ja auki jääneet historialliset välilehdet ovat erillinen jäännösriski.
- L9 tunnistaa tuotantoon rajatun RC:n haaranimestä, tunnisteesta, release-kärjistä ja merge-viesteistä.
  Poistettu release-haara, jonka historia tuodaan ilman merge-viestiä, jää huomaamatta. R4 kattaa silti
  BETA-sivun poiston.
