# Tallennusmalli 2 (#225): UUSI-01.5:n ja UUSI-01.4:n mallintarkistin

**UUSI-01.5 (7.12.2026):** testattava protokolla on `U15` eli toteutettu korjaus (blob `d110bc7b`). UUSI-01.4 (`U14`)
on negatiivinen kontrolli, jonka on toistettava V-poisto ja E3-K!, ja UUSI-01.3 (`U13`) toistaa C3:n. Raportti:
`docs/qa/225-uusi015-mallivarmennus.md`. UUSI-01.4:n alkuperäinen raportti ja tulokset ovat ennallaan.

Tämä on eksplisiittisen tilan mallintarkistin (leveyshaku) selaintallennuksen kirjoitusprotokollalle. Työkalu on
rakennettu uudelleen lähdekoodista, koska alkuperäisen mallin commit `9fbe547b` ei ollut tässä ympäristössä
saatavilla (katso raportti `docs/qa/225-uusi014-mallivarmennus.md`, kohta 1).

Malli ei muuta sovelluskoodia. Se toistaa lähteen päätöslogiikan Pythonina ja käy läpi kaikki välilehtien,
vikojen ja ajoitusten lomitukset annetuissa skenaarioissa.

## Ajo

Python 3.10 tai uudempi riittää, eikä riippuvuuksia tarvita.

```bash
python3 tools/tarkista-tallennusmalli2.py --tila nopea
```

```bash
python3 tools/tarkista-tallennusmalli2.py --tila perusteellinen --rinnakkain 4 \
  --tulokset docs/qa/225-uusi014-mallivarmennus/tulokset-perusteellinen.json \
  --vastaesimerkit docs/qa/225-uusi014-mallivarmennus/vastaesimerkit-perusteellinen
```

Yksittäisen skenaarion voi ajaa valitsimella `--skenaario U-poisto`.

Paluuarvot:

- **1:** UUSI-01.5:llä on luokittelematon rike tai rike, jota UUSI-01.4:llä ei samassa haussa ole, haku katkesi,
  yksikkötesti epäonnistui, UUSI-01.3 ei toista C3:a, UUSI-01.4 ei toista V-poistoa tai E3-K!:ta tai jokin mutaatio
  ei rikkonut odotettua vaatimusta. Malli on silloin rikki tai löysi jotain uutta.
- **2:** Tarkistus kelpaa, mutta UUSI-01.5:ssä on luokiteltuja uusia virheitä.
- **0:** Tarkistus kelpaa, eikä uusia virheitä ole.

Ajoajat (UUSI-01.5, 8 prosessia): nopea tila noin 12 s (636 261 tilaa), perusteellinen noin 34 s (5 086 213 tilaa).

## Rakenne

| Tiedosto | Sisältö |
| --- | --- |
| `uusi014.py` | UUSI-01.4 (`shared/storage-writes.ts`, blob `866ce738`): `classify`, `keep`, `remember`, `legacyBase`, `confirmVisit`, `publishVisit`. UUSI-01.5 (`U15`, blob `d110bc7b`) samoilla funktioilla ja `korjaukset('U15')`. Mutaatiot (`U15!…`, `U14!…`). |
| `uusi013.py` | UUSI-01.3 (blob `cc74b183`) negatiivisena kontrollina ja palautuskohteena. |
| `malli.py` | Välilehtien askeleet (Web Locks FIFO, IDB-yhteys, vahvistus, julkaisu kolmella kierroksella, vienti, poisto, H) sekä jokaisen askeleen vaatimustarkistukset. |
| `tutkija.py` | Leveyshaku, lyhimmät vastaesimerkit ja niiden JSON-muoto. |
| `arvot.py` | Arvot, tietueet ja tiivis merkintätapa. |
| `skenaariot.py` | Skenaariot C3-V1–V3, K0–K4b, N1–N8, P2/P3 sekä U-skenaariot (myös `U-poisto-aie`, `U-nollaus-lukuvirhe`, `U-paluu-U14`), 15 mutaatiota ja niiden odotetut havainnot. |
| `luokitus.py` | Vaatimusten määritelmät, UUSI-01.5:n ja UUSI-01.4:n havaintojen luokitus sekä `U14_KONTROLLI`. |
| `testit.py` | 11 deterministista yksikkötestiä: kopioraja, 16 tiivisteen historia, kaksivaiheisuus, nollauksen poistohaara, tuntematon pohja, orpo aie, UUSI-01.3:n kenttien pudotus ja UUSI-01.5:n nollaus (historia, lukuvirhe, raja). |

## Kokoonpanot

| Nimi | Web Locks | LocalStorage | Mitä mallintaa |
| --- | --- | --- | --- |
| `lukot` (oletus) | FIFO, `ordered` | ei atominen | Välilehdet eri prosesseissa. H voi kirjoittaa julkaisun luvun ja `setItem`-kutsun väliin. |
| `ei-lukkoja` | ei | ei atominen | Selain ilman Web Locksia. |
| `sama-prosessi` | FIFO | atominen | Saman prosessin välilehdet. Luku ja kirjoitus ovat samassa synkronisessa tehtävässä. |

Perusteellinen tila ajaa lisäksi jokaisen skenaarion lisävioilla (`+viat`): yksi välilehden sulkeminen, yksi
IDB-transaktion keskeytys ja yksi LocalStoragen lukuvirhe missä tahansa kohdassa. UUSI-01.3 ajetaan kaikissa
kokoonpanoissa.

## Oletukset

- **IDB:** Transaktio on atominen ja `strict`. Saman storen readwrite-transaktiot ovat sarjallisia.
- **LocalStorage:** Kaatuminen palauttaa levylle viedyn arvon.
- **H:** H on historiallinen sivuversio `68b8a77`. Se lataa muistitilan avatessa ja kirjoittaa koko muistitilansa
  ilman leimoja. Se ei koske tietokantaan.
- **Tiiviste:** Tiiviste on arvon identiteetti, eikä törmäyksiä mallinneta.
- **Ajat:** Näkyvyysraja (2 s) ja aikarajat ovat epädeterministisiä valintoja. Askel `el` tarkoittaa, että raja on
  ylittynyt.
- **Sovellus:** Mallinnettu sovelluskerros on Kitaraharjoittelijan `storage.ts` (`c1bc30cb`). `replacedAt` on
  napautushetki, nollaus on `freshData` ja `forget`, palautus ei käytä `forget`-valitsinta, ja tallennus pudotetaan,
  jos `at <= replacedAt`.

## Tiivis merkintätapa

Vastaesimerkkien `tiivis`-kenttä käyttää seuraavaa merkintää: `{50,100}@2/101` tarkoittaa tuloksia 50 ja 100,
revisiota 2 ja writeId-arvoa 101. Lisäksi `R102` = replacedAt, `*` = `mirrored: false`, `?x` = tuntematon versio ja
`∅` = puuttuu. `T<n>` on välilehden indeksi `valilehdet`-listassa.

## Vaatimukset

Määritelmät ovat tiedostossa `luokitus.py`, ja ne tulostuvat myös JSON-tuloksiin. Alkuperäisen mallin tunnisteet
L1, L2, L3, E1, E3, S ja H/HV säilyvät. E5, E6 ja E9 on määritelty uudelleen alkuperäisten vastaesimerkkien nimien
perusteella. Ehtoja ei ole lievennetty UUSI-01.4:n vuoksi. Uudet tunnisteet T, V, V-poisto, B, R ja E3-K/E3-K!
kattavat toimeksiannon kohdan 5 erityistarkistukset.
