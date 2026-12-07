# Historiallisen H:n vertailuaineisto (#225 L1.4)

**Omistajan hyväksyttäväksi.** Aineisto kattaa H:n julkaistut HTTP-vasteet ja Gitistä rekonstruoidun,
rajatun vertailuinventaarion. Käytä H:ta A:n vertailuna vasta, kun omistaja on hyväksynyt rajauksen
ja sen todistetiivisteen. [K2–K7-koepöytäkirja ja H-näyttö](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7473527132).

## Oikeasti julkaistu H

| Kohde | Tunniste |
| --- | --- |
| Pages-deployment | `861a75ac-f666-4eab-80c3-9b45b42b546d` |
| Build-lokin lähdecommit | `68b8a772ac228371744e32b7fbc84c500b073687` |
| Lähteen Git-puu | `d39540c7c5449b4541194a59d82b125136005966` |
| Kiinnitetty hash-osoite | [H:n deployment](https://861a75ac.musiikin-kartta.pages.dev/) |
| Tuotantoalias | [rinnepelto.com](https://rinnepelto.com/) |

- Hash-osoitteesta täsmäsivät rajatun inventaarion 112/112 tiedostoa ja 85/85 vanhaa URLia. Inventaario
  sisältää 112 polun lisäksi niiden koot ja SHA-256-tiivisteet. HTML-tarkistin sallii tunnistetun
  Cloudflare Pages Analytics -lohkon.
- H:n `/julkaisu-manifesti.json` palautti kummastakin osoitteesta HTTP 200:n ja HTML:ää. Julkaisu
  palveli lisäksi joitakin uuden julkaisualueen ulkopuolisia tiedostoja, kuten `README.md`:tä.
- Tuotantoaliaksessa havaittiin dynaamista HTML-lisäystä ja 19 sivun tiiviste-ero myös tunnistetun
  analytics-lohkon sallitulla vertailulla. Käytä hash-osoitetta tiedostotavujen vertailuun. Säilytä
  aliaksen erot havaintoina ja varmista A:n todellinen HTML erikseen.
- MP3, JavaScript ja pysyvä PDF täsmäsivät otoksessa molemmissa osoitteissa. Yksöis-Range 206, virheellinen
  Range 416, HEAD sekä vanhan ja vastaavan ETagin If-Range toimivat. Tuotantoalias palautti kahdelle
  mitatulle monialuepyynnölle 206:n. Hash-osoite palautti sovelluksen koko tiedoston vastauksen 200.
- Tuotantoaliaksen MP3-, JS- ja PDF-otoksen `Cache-Control` sisälsi `max-age=14400`. Hash-osoitteessa
  sama otos sisälsi `max-age=0`. Tarkista tuotantodomainin välimuistiasetus ja A:n julkaisun jälkeinen
  todellinen vaste erikseen.
- Build-loki vahvisti Worker-käännöksen ja Functions-näkymä reitin `/assets/audio/*`.
  Lähdetiedoston `functions/assets/audio/[[path]].ts` SHA-256 on
  `75b14eacc0e61207c6468f7243f311ddb07864c6413ff994f52f454b8c7c808b`.
  Cloudflaren käännösartefaktin tiivistettä ei saatu. Functionin ajon näyttö on build-loki,
  reittimetatieto ja edellä kuvatut HTTP-vasteet.

## Rekonstruoitu manifesti

H:n julkaisualue rekonstruoitiin yhdistämällä lähdecommittiin vertailua varten erillinen
`julkaisualue.json`. Rekonstruktio tuotti apucommitin `01fc90923f817475e35f0cb23e1e86731fc495a4`
ja manifestin SHA-256:n `9c71d6c394f098ab6dbc723c370a564781f111125a5aaef37e06a3f64465ab68`.
Manifestin `commit` on apucommit. Julkaisulähde pysyy yllä olevana H:n lähdecommittina.
Rajaus, rekonstruoitu manifesti ja HTTP-havainnot ovat eri tiedostoina L1.4-todistusaineistossa.

Toista rekonstruktio käyttäen aineiston täsmällistä rajauskopiota.

```sh
python3 -B tools/julkaisu/kokoa-vertailuartefakti.py 68b8a772ac228371744e32b7fbc84c500b073687 \
  --profiili tuotanto --asetus "$TODISTEAINEISTO/H-julkaisualue-rekonstruktio.json" \
  --tulos "$TYOHAKEMISTO/H" --manifesti "$TYOHAKEMISTO/H-manifesti.json"
```

H:n PDF `/pdf/musiikin-kartta.pdf` täsmäsi SHA-256:een
`7294a90d39e2e757da3c77f9fbbd9c59cb1bbe46450acb0e9ec82b27e1b40cc2`. H:n ja K3:n korjatun testipuun
65 yhteistä PDF- ja media-URLia olivat tavuiltaan samat. Testipuussa oli lisäksi 55 media-URLia.
K3:ssa säilytettiin PDF:n vanhat tavut, koska alkuperäinen K3-ehdokas vaihtoi PDF:n samassa URL:ssa.

Kun lopullinen A on tiedossa, aja L11 H ↔ A molempiin suuntiin. Tee omistajalle mahdollisesta
samassa URL:ssa muuttuvasta PDF:stä tai mediasta erillinen esitys, jossa on URL, vanha ja uusi tiiviste,
vaikutus ja suunta. Mahdollinen poikkeus tarvitsee omistajan erillisen päätöksen.

## Omistajan hyväksyntä

1. Varmista ennen A:n julkaisuvuoroa, että kanoninen deployment on edelleen H. Tallenna
   varmennettu ID, commit ja kiinnitetty hash-osoite hyväksyntänäyttöön.
2. Katselmoi rekonstruktion rajaus. Kiinnitä hyväksytty rajaus Git-committiin, josta
   `tools/julkaisu/julkaisualue.json` voidaan lukea, ja varmista siitä toistettu manifesti.
   Kirjaa kyseinen commit `asetus_commit`-kenttään. Käytä `lahdecommit`-kentässä oikean H:n commitia.
3. Kirjaa omistajan hyväksyntä ja ajankohta sekä varmennusaineiston SHA-256
   [hallitun julkaisun vertailutodisteeseen](hallittu-julkaisu.md#h--a--b--omistajan-päätökset-ja-komennot).
   Hyväksy H:n ja lopullisen A-ehdokkaan vertailu ennen erillistä A-julkaisulupaa.
