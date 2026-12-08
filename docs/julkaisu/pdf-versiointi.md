# PDF-versiointi ja palautusrajoitus (#225 H5/J3)

## Säännöt

1. **Pysyvä osoite `pdf/musiikin-kartta.pdf` on jäädytetty** marraskuun 2026 tuotantoversion (H, Pages `861a75ac`) tavuihin (SHA-256 `7294a90d…`). Sitä ei muuteta. `rakenna-pdf.py` ei kirjoita sitä, ja `versioi-pdf.py --tarkista` hylkää muutoksen.
2. **Uusi painos saa sisältötiivisteellisen nimen** `pdf/musiikin-kartta-<sha256:10>.pdf`. `python3 tools/pdf/rakenna-pdf.py` (ilman `--out`) kokoaa ja versioi painoksen sekä päivittää linkit (`index.html`, `book/index.html`, `README.md`) ja julkaisualueen.
3. **Aiempia tiiviste-PDF:iä ei poisteta.** Niihin kopioidut linkit toimivat myös myöhemmissä versioissa (L11: ei poistoja).
4. **Koonti on toistettava:**
   - Kansipäivä ja PDF:n `CreationDate`/`ModDate` tulevat `SOURCE_DATE_EPOCH`-muuttujasta tai PDF:n lähteiden viimeisimmästä commitista. Lähteet ovat kootut sivut, `reader.css`, `kooste.css` ja `rakenna-pdf.py`.
   - Sama sisältö tuottaa saman tiedoston ja saman nimen.
   - CI:ssä matala klooni (`fetch-depth: 1`) antaa HEAD-commitin päivän. Anna `SOURCE_DATE_EPOCH`, jos CI:n PDF:n on vastattava paikallista tavulleen.
5. **Puuttuva PDF on 404.** `functions/pdf/[[path]].ts` muuttaa Pagesin SPA-paluun (HTML 200) 404:ksi. HTML-etusivu ei ole koskaan onnistunut PDF-vastaus.

## Palautusrajoitus: alkuperäinen H

- Alkuperäisessä tuotantoversiossa H (Pages `861a75ac`, main `68b8a772`) ei ole PDF-Functionia eikä sisältötiivisteellisiä PDF:iä. Jo julkaistua deploymentia ei voi muuttaa jälkikäteen.
- Jos palataan Cloudflare Rollbackilla H:hon tai julkaistaan H arkistosta H-palautustilalla, jonka kiinnitetyt Functions ovat H:n omat:
  - `pdf/musiikin-kartta.pdf` toimii H:n tavuilla;
  - **mikä tahansa `pdf/musiikin-kartta-<tiiviste>.pdf` saa HTML-etusivun tilakoodilla 200.** Tämä koskee vain uudempien versioiden aikana kopioituja linkkejä. H:n omat sivut eivät viittaa niihin.
- Tätä ei hyväksytä onnistuneeksi PDF-vastaukseksi. Se on **dokumentoitu rajoitus**, joka koskee vain H:hon palaamista.
- Kaikkiin myöhempiin versioihin palattaessa puuttuva PDF on 404, koska Function sisällytetään jo A:han (omistajan hyväksymä periaate 8.12.2026).
- H-palautustilan laajentaminen infrastruktuuri-Functionilla olisi erillinen päätös. Se muuttaisi H:n Functions-kiinnitystä ja koeraporttia.
