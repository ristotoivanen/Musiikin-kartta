# Tulostettava PDF

Oppaan verkkosivut ovat ainoa lähde. PDF kootaan niistä, joten tekstiä ei tarvitse ylläpitää kahdessa paikassa.

## Kokoaminen

Aja repon juuresta:

```bash
python3 tools/pdf/rakenna-pdf.py
```

PDF tallentuu sisältötiivisteelliseen osoitteeseen `pdf/musiikin-kartta-<sha256:10>.pdf`, ja `index.html`:n, `book/index.html`:n, README:n ja julkaisualueen linkit päivitetään samalla (`tools/pdf/versioi-pdf.py`). Pysyvä osoite `pdf/musiikin-kartta.pdf` on jäädytetty, eikä sitä kirjoiteta. Aiempia tiiviste-PDF:iä ei poisteta. Tarkista tila komennolla `python3 tools/pdf/versioi-pdf.py --tarkista`. Valitsin `--out polku` kirjoittaa vain annettuun polkuun (CI). Skripti tarvitsee Pythonin (3.9 tai uudempi) ja Chromen tai Chromiumin. Jos Chrome ei löydy automaattisesti, anna sen polku `CHROME`-ympäristömuuttujalla. Valitsimella `--html polku.html` saat talteen myös kootun HTML:n, jos haluat tutkia sitä selaimessa.

## Mitä skripti tekee

- Kokoaa kannen, sisällysluettelon, osat 1–11 ja liitteiksi sanaston ja H-sävelnimen tutkielman.
- Vaihtaa ääniesimerkkien soittimet linkeiksi, jotka avaavat saman esimerkin verkkoversiosta.
- Avaa harjoitusten vastaukset näkyviin.
- Muuttaa osien väliset linkit PDF:n sisäisiksi. Linkit otelauta- ja kitaraharjoittelijaan sekä harjoitustaustoihin osoittavat osoitteeseen rinnepelto.com.
- Tulostaa PDF:n kahdesti, jotta sisällysluetteloon saadaan oikeat sivunumerot.

Sisällysluettelo luetaan sivujen `<section class="chapter">`- ja `<p class="chapter-number">`-merkinnöistä, joten uusi luku tulee mukaan automaattisesti. Uusi osa tai liite lisätään skriptin listoihin `PARTS` ja `APPENDICES`.

## Tyylit

- `book/reader.css` sisältää `@media print` -lohkon. Sen ansiosta myös yksittäinen osa tulostuu selaimesta vaaleana paperiversiona.
- `kooste.css` sisältää vain koosteen omat osat: kannen, sisällysluettelon, sivujen alatunnisteen ja osien sivunvaihdot.

Osien yhteiset kaaviotyylit ovat tiedostossa `book/reader.css`. Jos osalla on oma `<style>`-lohko, se kootaan samaan tiedostoon. Käytä siksi eri osissa eri luokkanimiä, jos tyylit eroavat.
