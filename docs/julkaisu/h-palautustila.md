# H-palautustila (`--vaihe H`) – prototyyppi (#225 H2, 8.12.2026)

**Tila:** paikallinen prototyyppi haarassa `claude/225-h2-h-palautustila`. Ei käytössä, ei katselmoitu. Ei omistajan hyväksyntää.

## Ongelma

- H-ARK P4 julkaisi arkistoidun H:n testiprojektiin vaiheella B. Ehdokkaan puu oli H:n rajauspuu (`bdadabb0`), joten testi-A:han verrattuna 24 suojattua polkua muuttui: työnkulkuja, julkaisutyökaluja ja testejä.
- Yleinen ehto `suojatut_muutokset == []` ei voi täyttyä, ja poikkeus hyväksyttiin vain kokeelle.
- Tuotannon palautus tarvitsee tilan, joka:
  - ei avaa yleistä poikkeusta suojattuihin muutoksiin;
  - säilyttää nykyiset luotetut työkalut ja työnkulut;
  - sitoo H:n sisällön tarkkoihin tiivisteisiin.

## Ratkaisu

**Ehdokkaan puu lasketaan, sitä ei hyväksytä erikseen.** H-tilassa ehdokkaan Git-puun on oltava täsmälleen:

| Polku | Mistä |
| --- | --- |
| suojaamattomat polut (sisältö, lähdekoodi, muut testit) | H:n rajauspuu (arkistoitu `rajauscommit`) |
| suojatut polut (`.github/workflows`, `.github/actions`, `tools/julkaisu`, `docs/julkaisu`, suojatut testit, `.gitattributes`, `CODEOWNERS`) | **nykyinen tuotanto** (vertailun `lahdecommit`), tavulleen |
| H:n julkaisun sisältöön kuuluvat suojatut polut: `tools/julkaisu/julkaisualue.json` ja `functions/**` | H:n rajauspuu, sidottu kiinnitettyihin tiivisteisiin |

Ehdokkaan suojatut muutokset nykyiseen tuotantoon verrattuna voivat siksi olla vain H:n julkaisualue ja H:n Functions. Työkalu tarkistaa tämän ennen koostamista.

Vastaus kysymykseen "säilyvätkö luotetut työkalut ja työnkulut?" on **kyllä**. Oikealla datalla (H-arkisto testi-A:n päälle, paikallinen koe) tulos oli:
- ainoa suojattu muutos on `tools/julkaisu/julkaisualue.json`;
- testi-A:n 23 muuta suojattua polkua säilyvät tavulleen;
- kooste on 112 tiedostoa, tiedostolistan tiiviste `20c25eae…` on sama kuin arkistossa ja H-ARK P4:ssä;
- Function on `75b14eac…`;
- L6 ja L11 HYVÄKSYTTY.

## Kiinnitys `tools/julkaisu/h-palautus.json`

Luetaan **vain** luotetusta Git-versiosta (`--luotettu`). Työpuun overlayta ei hyväksytä, ja puhtaustarkistus hylkää sen. Kentät ovat täsmälleen nämä:

| Kenttä | Sitoo |
| --- | --- |
| `deployment` | alkuperäinen Pages-deployment (tieto, ei tarkisteta API:sta) |
| `lahdecommit`, `lahdepuu` | H:n lähde ja sen puu |
| `rajauscommit`, `rajauspuu` | rajauscommit on lähteen **suora lapsi**, joka muuttaa vain julkaisualuetta |
| `julkaisualue_sha256` | rajauspuun `julkaisualue.json`:n tavut |
| `tiedostot_sha256`, `tiedostoja` | koosteen manifestin `tiedostot`-kartan kanoninen tiiviste ja määrä (commit-kenttä ei vaikuta) |
| `functions` | rajauspuun ja koosteen Function-tiivisteet |
| `arkisto_sha256` | `--h-arkisto`-tar: tiiviste sekä `*/git/rajauscommit.txt` = rajauscommit ja -puu |
| `koeraportti_sha256` | `--h-koeraportti`: hyväksytyn koejulkaisun raportti, jonka `puu` = rajauspuu ja `functions` = kiinnitys |
| `hyvaksyja`, `hyvaksytty` | omistajan hyväksyntä |

Raportin kenttä `h_palautus` sisältää:
- kiinnityksen SHA-256;
- arkiston ja koeraportin tiivisteet;
- rajauspuun;
- sallitut suojatut muutokset.

Julkaisulupa on raportin SHA-256 samoin kuin A:ssa ja B:ssä.

## Palautuscommitin muodostus (`muodosta-h`)

```sh
python3 -I -B tools/julkaisu/julkaise-hallitusti.py muodosta-h --luotettu <T> --perusta <nykyinen tuotanto>
```

- Käyttää samaa `h_odotettu`-laskentaa kuin `--vaihe H`:n tarkistus, joten muodostus ja tarkistus eivät voi erota.
- Vaatimukset ja muodostus:
  - HEAD = `--luotettu` ja puhdas työpuu, kuten tarkistuksessa.
  - Kiinnitys luetaan luotetusta Git-versiosta.
  - `--perusta` on luotetun osoittimen (`edellinen-tuotanto.json`) `lahdecommit`.
  - Puu kirjoitetaan väliaikaisella indeksillä, ei työpuun kautta.
- Commit on deterministinen: tekijä ja aika ovat `KIINTEA`, viestissä on kiinnityksen SHA-256, perusta, rajauspuu ja sallitut muutokset, ja vanhempi on perusta.
- **Ei siirrä haaroja eikä HEADia.** Tulostaa JSONin: `commit`, `puu`, `perusta`, `kiinnitys_sha256`, `sallitut_suojatut`. Omistaja katselmoi tuloksen ja pushaa sen mainiin erikseen (lupa). Sen jälkeen ajetaan `tarkista`/`julkaise --vaihe H` ja H1:n pushin jälkeinen tarkistin.
- Todellinen data (paikallinen koe, H-arkisto testi-A:n `ab738462` päälle): kahdesti sama commit `8620c394…` ja puu `99260c9a…`, joka on sama kuin erikseen laskettu. Sallittu joukko on täsmälleen `[tools/julkaisu/julkaisualue.json]`.

## Tarkka sallittujen muutosten joukko

`sallitut` = suojatut polut, joiden objekti eroaa lasketun puun ja perustan välillä. Rakenteen vuoksi joukko on aina ⊆ {julkaisualue} ∪ `functions/**`, ja tarkistus vaatii, että `suojatut_muutokset(perusta, ehdokas) == sallitut` täsmälleen.

## Ekvivalentit mutantit (HM4, HM4b)

- **HM4** (invariantti `sallitut ⊆ H:n sisältö` poistettu `h_odotettu`:sta) on ekvivalentti. Lasketussa puussa jokainen suojattu polku, joka ei ole H:n sisältöä, saa perustan objektin, tai puuttuu kummastakin, koska `odotettu.update(...)` kopioi juuri ne perustasta ja aiempi suodatus poisti H:n vastaavat. Erot perustaan nähden voivat siis syntyä vain H:n sisältöpoluissa, eikä ehto voi laueta millään syötteellä. Se säilytetään syvyyspuolustuksena tulevia muutoksia varten.
- **HM4b** (tarkka joukkovertailu poistettu `tarkista_h_puu`:sta) on ekvivalentti puuvertailun kanssa. Kun `ehdokas == odotettu`, `suojatut_muutokset(perusta, ehdokas)` on määritelmän mukaan sama kuin `sallitut`, joka lasketaan samasta puusta. Jos puu eroaa, puuvertailu on jo pysäyttänyt. **Edellytys:** `suojattu()` ja portin `suojatut_muutokset` käyttävät samaa predikaattia. KOR5:stä alkaen tämä pätee rakenteellisesti, koska molemmat kutsuvat `julkaisuportti.on_suojattu`-funktiota. Ennen KOR5:tä H-tilalla oli oma kopio, joka olisi voinut eriytyä (K4 KM3).
- **KM2** (koosteen Functions-vertailu kiinnitykseen poistettu, K4) on ekvivalentti samalla tavalla kuin HM4. Koosteen Functions ovat kiinnitetyt neljän muun ehdon kautta:
  - `tarkista_functions_puu`: manifestin joukko on sama kuin puun joukko;
  - manifestin tiiviste on sama kuin blobin tiiviste;
  - puu on `h_odotettu`, jonka `functions/**` tulee rajauspuusta;
  - `lue_h_kiinnitys`: rajauspuun Functions ovat samat kuin kiinnityksessä.

  Ehto säilytetään syvyyspuolustuksena.
- Molemmat on todettu mutaatioajolla eloon jääviksi (`mutaatiot-h2.py`, 19/21 muut tapettu), eikä niille ole tappavaa syötettä.
- **Testiaukot KM1 ja KM3 (K4) on suljettu KOR5:ssä:**
  - `N-lahdepuu`: kiinnityksen `lahdepuu` sidotaan lähdecommitin puuhun.
  - `test_ehdokkaan_sisakkainen_gitattributes`: testiympäristön A:ssa on `docs/.gitattributes`, joka säilyy perustasta, ja sen poisto tai muutos hylätään.

## Muut ehdot (ennallaan)

Kaikki B:n ehdot ovat voimassa sellaisenaan:
- luotettu HEAD;
- Wrangler-kiinnitys;
- elävä main = ehdokas;
- vertailutodiste;
- trusted pointer = nykyinen tuotanto;
- vertailu on ehdokkaan edeltäjä;
- L6 ja L11;
- Pages-tarkistukset juuri ennen Wrangleria;
- kertalupa.

H:n vertailun on oltava nykyinen tuotanto (`vaihe` A tai B). `--h-arkisto` ja `--h-koeraportti` ovat pakollisia H:ssa ja kiellettyjä muissa vaiheissa.

## Testit (päivitetty J2, 19 testiä)

Lisätty J2:ssa: muodostuksen determinismi ja hyväksyntä, kieltäytymiset (väärä perusta, lyhyt SHA, HEAD, kiinnitys puuttuu), B-raportti tavulleen sama `62ac5980`:n työkaluun nähden (A/B-polku ennallaan), vertailun vaiheet, Functions-kiinnitys ylimääräisellä tai tyhjällä joukolla.


`tests/julkaisu-h-palautus-225.py`, 15 testiä, synteettinen H → rajaus, H → A → R ja stub-Wrangler. Positiiviset:
- hyväksytty raportti ja tiivisteet;
- toistuvuus;
- yksi Wrangler-kutsu.

Negatiiviset:
- ylimääräinen sisältö- tai suojattu muutos;
- muutettu julkaisualue tai Function;
- uusi Function;
- H:n vanha työnkulku palaa;
- kiinnitys puuttuu tai on vain työpuussa;
- 17 kenttävirhettä;
- rajauscommit muuttaa muutakin;
- lähdecommit samalla puulla mutta ei vanhempi;
- väärä tai rikkinäinen arkisto;
- väärä koeraportti;
- argumentit;
- vertailu ei ole nykyinen tuotanto;
- ehdokas ei ole tuotannon lapsi.

Regressiot ennallaan: `julkaisuluottamus-cli-225` 39, `julkaisuluottamus-225` 14, `julkaisusuojat-225` 62, `julkaisuluottamus-mutaatiot-225` 47/47 tapettu. H-tilan omat mutaatiot: 15/16 tapettu. HM4 (sallittujen suojattujen rajaus) on ekvivalentti, koska puuvertailu tekee sen saavuttamattomaksi; se säilytetään syvyyspuolustuksena.

## Avoimet ennen tuotantokäyttöä

1. **Riippumaton katselmointi.** Toteuttaja ja testaaja ovat sama Claude-malli.
2. **Rajauscommitin saatavuus.** `01fc9092` on vain arkiston bundlessa, ja luotetun kloonin on saatava se. Vaihtoehdot:
   - arkistoviitteen push omistajan luvalla (`h-vertailu.md` ehto 1);
   - fetch arkiston bundlesta ajokirjan vaiheena.
3. **Palautuscommitin muodostaminen:** toteutettu `muodosta-h`-komentona (J2). Vaatii riippumattoman katselmoinnin kuten muukin H-tila.
4. **CI mainilla.** Palautuscommitissa suojaamattomat testit ja `package.json` tulevat H:sta, työnkulut A:sta. A:n työnkulut voivat viitata testeihin, joita H:ssa ei ole, joten mainin CI voi punertua. Tämä ei estä hallittua julkaisua, mutta se on kirjattava odotetuksi.
5. **Välimuisti** (H3) ja **PDF samassa URL:ssa** (H5): ratkaistava A:n julkaisussa, ennen kuin H-palautus on tarpeen.
6. **Kiinnityksen hyväksyntä.** `hyvaksyja` ja `hyvaksytty` vahvistaa omistaja. Kiinnitys lisätään luotettuun työkaluversioon vasta katselmoinnin jälkeen.
