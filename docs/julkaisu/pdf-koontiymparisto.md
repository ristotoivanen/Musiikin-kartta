# Kiinnitetty PDF-koontiympäristö – määrittely (#225 KOR4)

**Tila: määrittely, ei käyttöönotettu eikä todennettu.**
- Tässä kuvataan, mitä uuden PDF-painoksen koontiympäristöstä on kiinnitettävä, ennen kuin painosta voi kutsua toistettavaksi.
- Toistettavuudesta eri ympäristöjen välillä **ei ole näyttöä**:
  - samalla `SOURCE_DATE_EPOCH`-arvolla macOS-koonti oli 69 sivua (`f9903fdf…`) ja GitHubin Ubuntu-koonti 71 sivua (#151-ajo 48142197913);
  - toistettavuus on todennettu vain saman koneen sisällä (J3, J9).

## Miksi sivumäärä vaihtelee

- Oppaan tyylit käyttävät fonttipinoa `system-ui, -apple-system, "Segoe UI", sans-serif` (`book/reader.css`, `tools/pdf/kooste.css`).
- Fontti, jolla teksti taitetaan, riippuu siis käyttöjärjestelmästä:
  - macOS käyttää järjestelmäfonttia (SF);
  - Linux käyttää fontconfigin valitsemaa fonttia (esim. DejaVu tai Noto).
- Eri fontin metriikat muuttavat rivitystä, sivutusta ja sisällysluettelon sivunumeroita.
- Kiinnitys ilman fonttia ei siksi riitä.

Havainto painoksista `musiikin-kartta.pdf` (H) ja `musiikin-kartta-771cdc070e.pdf`:
- leipäteksti on upotettu **Type3-fontteina** (Skia muuntaa macOS:n järjestelmäfontin glyyfiproseduureiksi);
- ainoa tavallinen upotettu fontti on Menlo;
- teksti on poimittavissa (PDFKit: noin 115 000 merkkiä).

Järjestelmäfontin upotuslippu (OS/2 `fsType`) on tällä koneella `0x0000`. Käyttöoikeuden määräävät kuitenkin käyttöjärjestelmän lisenssiehdot, joten **oikeudellinen arvio on omistajan**. Tämä määrittely ei ota siihen kantaa.

## Kiinnitettävät osat

| Osa | Kiinnitys | Kirjataan painosluetteloon (`alkupera.koontiymparisto`) |
| --- | --- | --- |
| Käyttöjärjestelmä | Linux-kontti, jonka image on kiinnitetty digestillä (`…@sha256:<64 hex>`), ei tunnisteella | image-digest, arkkitehtuuri |
| Chromium | Chrome for Testingin tai Playwright-Chromiumin täsmällinen versio. Ladatun paketin SHA-256 tarkistetaan julkaisijan tarkistussummaa vasten ennen käyttöä. | versio, binäärin SHA-256, käynnistysliput (`rakenna-pdf.py:print_pdf`) |
| Fontit | **Vaihtoehto 1 (suositus):** repoon lisätään avoimesti lisensoitu fontti (esim. OFL) ja sen `@font-face`, jolloin taitto ei riipu käyttöjärjestelmästä. Tämä on ulkoasumuutos ja vaatii omistajan päätöksen. **Vaihtoehto 2:** kontin fonttipaketit kiinnitetään versioineen, ja `fc-match system-ui` sekä `fc-list`-tulosteen SHA-256 kirjataan. | fonttitiedostojen SHA-256 tai pakettiversiot ja `fc-list`-tiiviste |
| Python | Täsmällinen versio. Koonti käyttää vain standardikirjastoa. Tarkistus (#151) käyttää PyMuPDF:ää (`PyMuPDF==1.26.6`), joka asennetaan tiivisteellä kiinnitetystä vaatimustiedostosta (`--require-hashes`). | `python3 --version`, PyMuPDF-versio |
| Lähteet ja päivä | Täysi Git-historia (`fetch-depth: 0`) ja `SOURCE_DATE_EPOCH` (J9 `--lahteiden-epoch`) **tai** painosluetteloon kirjattu epoch. Päivä ei saa riippua kloonin syvyydestä eikä myöhemmästä rebasesta (K3 P3-2). | epoch, lähdecommit |
| Ympäristömuuttujat | `TZ=UTC`, `LANG=C.UTF-8`, `CHROME_NO_SANDBOX` vain kontissa | arvot |

## Hyväksymiskoe ennen kuin painos merkitään toistettavaksi

1. Kokoa sama lähdecommit samalla epochilla kahdesti samassa kontissa → tavulleen sama PDF.
2. Kokoa sama kahdella eri isäntäkoneella samasta image-digestistä → tavulleen sama PDF.
3. Aja `tests/issue-151-pdf.py --pdf <painos>` sekä `versioi-pdf.py --tarkista --vertaa-ref <edellinen julkaisu>`.
4. Kirjaa ympäristö, tiivisteet ja tulokset painosluetteloon. Vasta sitten `alkupera.toistettava` saa olla `true`.

Ennen tätä koettä jokainen uusi painos on **commitoitu tiedosto**, jonka omistaja hyväksyy tiivisteellä. Uudelleenkoonti on vain sisällön tarkistus (#151), ei julkaistavan tiedoston lähde.

## #151:n Linux-varmennusehdokas (J9)

Tuoreen PDF:n varmennustyö käyttää digestillä kiinnitettyä virallista Playwright 1.56.1 Noble -kuvaa
(linux/amd64). Kuvan tiedostot kiinnittävät fontit, fontconfigin, Chromiumin ja sen kirjastot.
Työnkulku kirjaa todelliset fonttivalinnat, fonttitiedostojen SHA-256:t ja Chromium-binaarin SHA-256:n.
PDF:n toistettavuustesti ja varsinainen koonti käyttävät saman kuvan Chromium headless shelliä
(revisio 1194). Testi tarvitsee kiinnitetyn epochin ja koko sarjan ilman ohituksia GitHub Actionsissa.
PyMuPDF-asennuksessa varmennetaan Linux-pyörän SHA-256. Ensimmäinen Actions-ajo ja sen ympäristöloki
on katselmoitava ennen hyväksyntää. Tämä varmennusehdokas ei muuta jäädytettyjä painoksia.

## Alkuperäisen KOR4-määrittelyn rajaus

- Ei lisää konttia, työnkulkua, fonttia eikä riippuvuutta. Ne ovat erillisiä, katselmoitavia muutoksia omistajan päätöksen jälkeen.
- Ei muuta jo julkaistuja tai julkaistaviksi esitettyjä painoksia. Niiden alkuperä on kirjattu luetteloon `toistettava: false`.
