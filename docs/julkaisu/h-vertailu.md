# Historiallisen H:n vertailuaineisto (#225 L1.4–L1.5)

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
python3 -I -B tools/julkaisu/kokoa-vertailuartefakti.py 68b8a772ac228371744e32b7fbc84c500b073687 \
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

L1.4:n riippumaton katselmointi suositteli tilaa **GO KORJAUKSIN**
([raportti](https://github.com/ristotoivanen/Musiikin-kartta/pull/246#issuecomment-7475690933), kohta 4).
Hyväksyntä on omistajan päätös, eikä sitä ole vielä tehty.

### Kiinnitetyt toistosyötteet

L1.4-luovutuskommentista poimitut tiedostot (LF, UTF-8, päättävä rivinvaihto). L1.5 toisti tiivisteet
7.12.2026 samasta kommentista. Kommentti on muokattavissa, joten hyväksyntä kiinnittää tiivisteet eikä kommenttia.

| Tiedosto | SHA-256 |
| --- | --- |
| `H-julkaisualue-rekonstruktio.json` | `a10bc3580373be64c2aaf16c7a2d15fbbc13405b6812437a0fad8678e8703ea7` |
| `K1-vertailu.json` | `93130f74493f483005806c0e37cfd9ea87b3684a530baedf065eb692325fb097` |
| `K1-naytto.json` | `ce3739e8517e08389d81bb1402d7c836e4e14ca775804b878c3a0ee45a8075ba` |
| `D2-vertailu.json` | `f1a89ca16b49153af196e18ee5ed1a9e8479e4114bbe44a90312c58a2622155b` |
| `D2-naytto.json` | `c214ee942bcd66e5ffb285554a5d6315cc1559aa277e772644aad2c4e9e1a7e5` |
| `H-HTTP-havainnot.json` | `3378817d0f64978e849e517ca03db705a59114046547596c9a90a6c0163ec0e6` |
| `l14-elava-manifestikoe.json` | `d5a6bc3b118c5943b1d5668ebddf1367d209207a5a2cc0ec0728894a8128e0b8` |
| [`h-vanhat-osoitteet.txt`](h-vanhat-osoitteet.txt) (85 polkua) | `ddf39b0575edfab81c09fe44793a271a30a086abe071d2ce4e733f8307bc2370` |

Rekonstruktio tuotti L1.5:ssä tavulleen saman manifestin `9c71d6c3…`. Rajaus muodostaa paikallisen
apucommitin `01fc90923f817475e35f0cb23e1e86731fc495a4`, jonka puu on `bdadabb0981e72fa8574b7180a27fe10f62a4c60`
ja vanhempi H. Sen `tools/julkaisu/julkaisualue.json` on tavulleen `a10bc358…`.

Vanhojen osoitteiden lista johdetaan H:n Git-puusta samalla suodattimella kuin testirepon
`julkaisukoe/tarkista-vanhat-osoitteet.py` (koeohjaus `68d69fd03fcd90043dfb81ae8eb052abda099b87`,
tiedoston SHA-256 `d7482bd58aee487ed9e998ebaa36db2235ea6791fd0abcaf2aa9e7a36186baaa`). Suodatin ottaa juuren,
`book/`- ja `pelit/`-hakemistojen HTML-sivut, `assets/audio/`-hakemiston äänitiedostot ja
`pdf/musiikin-kartta.pdf`:n. Listassa on 20 HTML-sivua, 64 äänitiedostoa ja PDF. Toisto:

```sh
git ls-tree -r --name-only 68b8a772ac228371744e32b7fbc84c500b073687 | python3 -c 'import sys
p=[f for f in sys.stdin.read().split() if (f.endswith(".html") and ("/" not in f or f.startswith(("book/","pelit/"))))
   or (f.startswith("assets/audio/") and f.endswith((".mp3",".m4a",".wav",".ogg"))) or f=="pdf/musiikin-kartta.pdf"]
sys.stdout.write("".join(x+"\n" for x in p))' | shasum -a 256
```

### Ehdotettu hyväksyntäkirjaus

> Hyväksyn H:n vertailuaineiston rajattuna vertailuinventaariona: deployment `861a75ac-f666-4eab-80c3-9b45b42b546d`,
> lähdecommit `68b8a772ac228371744e32b7fbc84c500b073687`, puu `d39540c7c5449b4541194a59d82b125136005966`, rajaus
> `a10bc358…`, manifesti `9c71d6c3…`: 112 tiedostoa ja Functions `75b14eac…`. Hyväksyntä ei väitä, että H olisi
> julkaissut vain nämä tiedostot.

### Kuusi ehtoa ennen A-lupaa

| # | Ehto | Valmisteltu L1.5:ssä | Jää omistajalle |
| --- | --- | --- | --- |
| 1 | Rajaus pysyvään committiin, jonka `julkaisualue.json` on tavulleen `a10bc358…`. Commit on vertailutodisteen `asetus_commit`. | Apucommit `01fc9092…` toistui deterministisesti, ja sen rajaustiedoston tavut on tarkistettu. | Päätä arkistoviite ja pushaa erillisellä luvalla, esimerkiksi `git push origin 01fc90923f817475e35f0cb23e1e86731fc495a4:refs/heads/arkisto/225-h-rajaus`. Tarkista sen jälkeen `git ls-remote` ja apucommitin puu `bdadabb0…`. |
| 2 | 85 vanhan URLin lista ja sen SHA-256 todisteeseen. | Lista `h-vanhat-osoitteet.txt`, SHA-256 `ddf39b05…`, ja toistokomento. | Lisää tiiviste H-näyttöön ennen `todiste_sha256`:n laskemista. |
| 3 | A lakkaa palvelemasta H:n rajauksen ulkopuolisia tiedostoja. | Katselmointi luetteli 149 rajauksen ulkopuolista tiedostoa, joista osaa H palveli. | Erillinen omistajan hyväksyntä. |
| 4 | Vyöhykkeen välimuistipäätös: ”Respect Existing Headers” erillisenä asetusmuutoksena tai 4 tunnin TTL:n hyväksyntä ja `--css` käyttöön. | L6 tarkistaa nyt portissa myös CSS:n (R9). L6:n vertailuvirhe korjattiin, ja H ↔ A -koe (release/2026-12 + #246 ilman BETA-sivua) hyväksyi 0 virheellä. | Valitse vaihtoehto. Asetusmuutos tehdään vain erillisellä luvalla. |
| 5 | Juuri ennen A:ta kanoninen deployment on yhä `861a75ac…`. | `julkaise-hallitusti.py` tarkistaa tämän API:sta ennen Wrangleria. | Tarkista käsin ennen luvan antamista. |
| 6 | PDF- ja mediapoikkeukset ratkaistaan lopullisen A:n L11 H ↔ A -ajon perusteella. | Ei tehty, koska lopullista A:ta ei ole. | Aja L11 lopulliselle A:lle ja päätä poikkeuksista. |

Sulje ehdot seuraavassa järjestyksessä. Arkistoi ensin rajaus ja toista rekonstruktio tuoreessa kloonissa
arkiston `asetus_commit`-arvolla. Tallenna arkistoviite, sen commit ja puu, rajaus- ja manifestitiivisteet
sekä 85 URLin listan koko SHA-256. Kirjaa omistajan hyväksymä poistuvien URL-osoitteiden lista. Säilytä
vertailutavut tai SHA-256:t myös poluille, joita ei enää ole lopullisessa A:ssa. Kirjaa omistajan
välimuistivalinta ja odotettu `Cache-Control` alias- ja hash-osoitteille.

Aja lopullisen A:n puulle H ↔ A L6 (`--css`) ja L11 molempiin suuntiin. Kiinnitä A:n commit, puu ja
raporttitiivisteet. Jos sama PDF- tai media-URL muuttaa tavuja, pysäytä. Ratkaise se säilyttämällä
yhteensopivat tavut tai hakemalla erillinen URL-, tiiviste- ja suuntakohtainen hyväksyntä.

Lue kanoninen tuotanto lopuksi Cloudflaren projektin API:sta juuri ennen A-lupaa. Tallenna kellonaika,
projekti, aktiivinen ID, lähdecommit, `production`, `success`, `main`, `commit_dirty=false` ja hash-osoite.
Poikkeava aktiivinen H pysäyttää hyväksynnän. Vertailutodisteen `lahdecommit` on oikean H:n commit ja
`asetus_commit` arkistoitu rajauscommit. Lisää koottu H-näyttö ja URL-listan tiiviste ennen
`todiste_sha256`:n laskemista. Omistaja hyväksyy kaikki kuusi ehtoa ennen erillistä A-julkaisulupaa.
Varmenna julkaistun A:n alias ja hash [HTTP-matriisilla](kayttoonotto-l15.md#http-näyttö-hash--ja-alias-osoitteesta).
[Hallitun julkaisun vertailutodiste](hallittu-julkaisu.md#h--a--b--omistajan-päätökset-ja-komennot).
