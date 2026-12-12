# PDF-versiointi ja palautusrajoitus (#225 H5/J3)

## Säännöt

1. **Pysyvä osoite `pdf/musiikin-kartta.pdf` on jäädytetty** marraskuun 2026 tuotantoversion (H, Pages `861a75ac`) tavuihin (SHA-256 `7294a90d…`). Sitä ei muuteta. `rakenna-pdf.py` ei kirjoita sitä, ja `versioi-pdf.py --tarkista` hylkää muutoksen.
2. **Uusi painos saa sisältötiivisteellisen nimen** `pdf/musiikin-kartta-<sha256:10>.pdf`. `python3 tools/pdf/rakenna-pdf.py` (ilman `--out`) kokoaa ja versioi painoksen sekä päivittää linkit (`index.html`, `book/index.html`, `README.md`) ja julkaisualueen.
3. **Julkaistuja tiiviste-PDF:iä ei poisteta.** Niihin kopioidut linkit toimivat myös myöhemmissä versioissa (L11: ei poistoja).
4. **Koonti on toistettava:**
   - Kansipäivä ja PDF:n `CreationDate`/`ModDate` tulevat `SOURCE_DATE_EPOCH`-muuttujasta tai PDF:n lähteiden viimeisimmästä commitista. Lähteet ovat kootut sivut, `reader.css`, `kooste.css` ja `rakenna-pdf.py`.
   - Myös tools/pdf/fonts-hakemiston kiinnitetyt fontit ovat lähteitä. Tee tavuvertailu samassa koontiympäristössä.
   - Matala klooni ilman kiinnitettyä epochia keskeyttää koonnin. Anna `SOURCE_DATE_EPOCH`, jos CI:n PDF:n on vastattava paikallista tavulleen.
5. **Painosluettelo `pdf/painokset.json` (KOR4).**
   - Jokainen painos luetellaan täydellä SHA-256:lla, tavumäärällä, sivumäärällä ja alkuperällä.
   - `versioi-pdf.py --tarkista` vaatii, että jokainen `pdf/musiikin-kartta*.pdf` on luettelossa ja vastaa sitä tavulleen.
   - `--vertaa-ref <edellinen julkaisu>` vaatii, että luettelo on vain kasvanut: rivejä ei ole poistettu, eikä polkua, tiivistettä, tavumäärää tai alkuperää ole muutettu.
   - Julkaisuportin L11 pysäyttää lisäksi julkaistun painoksen poiston tai muutoksen, eikä poikkeus ohita sitä (`tools/julkaisu/vertaa-mediamanifestit.py`, J1-linjan KOR4-muutos).
   - Julkaisematon, hyväksymätön ehdokas voidaan siirtää tilaan `syrjaytetty-ehdokas`. Säilytä rivi ja PDF Gitissä, poista vain sen julkaisualueen merkintä ja vaihda linkit. Varmenna julkaisuhistoria ja vertaa luetteloa hyväksyttyyn viitteeseen ennen siirtoa.
   - Pidä uuden painoksen alkuperä muuttumattomana. Kirjaa omistajan hyväksyntä kenttiin `hyvaksynta.hyvaksyja` ja `hyvaksynta.paiva`. Lisää toteutuneen julkaisun näyttö erilliseen rivin `julkaisu`-kenttään L-1-rekisteriä varten. Älä lisää kokeen tietoja oikeaan luetteloon.
6. **Julkaistava painos on commitoitu tiedosto.**
   - Uudelleenkoonti on vain tarkistus, koska koontiympäristöä ei ole kiinnitetty: macOS-koonti on 69 sivua ja Linux-koonti 71 (`pdf-koontiymparisto.md`).
   - Painoksen epoch kirjataan painosluetteloon, jotta rebase tai myöhempi kokoajan muutos ei vaihda päivää (K3 P3-2).
7. **Puuttuva PDF on 404.** `functions/pdf/[[path]].ts` muuttaa Pagesin SPA-paluun (HTML 200) 404:ksi. HTML-etusivu ei ole koskaan onnistunut PDF-vastaus.

## Palautusrajoitus: alkuperäinen H

- Alkuperäisessä tuotantoversiossa H (Pages `861a75ac`, main `68b8a772`) ei ole PDF-Functionia eikä sisältötiivisteellisiä PDF:iä. Jo julkaistua deploymentia ei voi muuttaa jälkikäteen.
- Jos palataan Cloudflare Rollbackilla H:hon tai julkaistaan H arkistosta H-palautustilalla, jonka kiinnitetyt Functions ovat H:n omat:
  - `pdf/musiikin-kartta.pdf` toimii H:n tavuilla;
  - **mikä tahansa `pdf/musiikin-kartta-<tiiviste>.pdf` saa HTML-etusivun tilakoodilla 200.** Tämä koskee vain uudempien versioiden aikana kopioituja linkkejä. H:n omat sivut eivät viittaa niihin.
- Tätä ei hyväksytä onnistuneeksi PDF-vastaukseksi. Se on **dokumentoitu rajoitus**, joka koskee vain H:hon palaamista.
- Kaikkiin myöhempiin versioihin palattaessa puuttuva PDF on 404, koska Function sisällytetään jo A:han (omistajan hyväksymä periaate 8.12.2026).
- H-palautustilan laajentaminen infrastruktuuri-Functionilla olisi erillinen päätös. Se muuttaisi H:n Functions-kiinnitystä ja koeraporttia.

## Painoksen hyväksyntämenettely (omistaja)

Painos saa tilan `julkaistu` vasta, kun omistaja on hyväksynyt sen erikseen. Hyväksyntä kirjataan luettelon kenttään `hyvaksynta` ja #225:een.

1. **Tunnistus.**
   - Täydellinen SHA-256 ja tavumäärä luettelosta.
   - Alkuperä: koonticommit, koontiaika, tuottaja ja käyttöjärjestelmä.
   - Tieto siitä, voiko painoksen koota uudelleen.
2. **Sisältö.**
   - Lähde-erot koonticommitista ehdokkaaseen: `git diff <koonticommit> <ehdokas> -- book tools/pdf`.
   - Muuttunut sisältö vaatii uuden painoksen.
3. **Rakenne.**
   - Sivumäärä ja sivukoko.
   - Sisällysluettelo.
   - Sisäiset linkit: kaikkien on ratkettava.
   - Sivustolinkkien kohteet ja ankkurit ehdokkaan puussa.
   - Salaus ja lukitus pois.
4. **Luettavuus.**
   - Kansi, sisällys, keskisivu ja viimeinen sivu silmämääräisesti.
   - Tekstin poimittavuus.
5. **Tarkistimet.**
   - `tests/issue-151-pdf.py --pdf <painos>` CI:ssä (PyMuPDF), ei vain tuoreelle koonnille.
   - `versioi-pdf.py --tarkista --vertaa-ref <edellinen julkaisu>`.
   - L11 H→B ja A→B molempiin suuntiin.
6. **Laitteet.** Avaus ja selaus iPhonella ja Androidilla.
7. **Oikeudet.** Upotettujen fonttien käyttöoikeus (`pdf-koontiymparisto.md`). Tämä on omistajan päätös.
