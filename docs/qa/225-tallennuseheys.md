# #225 / UUSI-01.4 · Selaintallennuksen eheys

**Periaate:** IndexedDB on ensisijainen lähde ja LocalStorage yhteensopivuuskopio. Uusi revisio vahvistetaan aina IndexedDB:n vahvistetun sisällön päälle. Peilin tila ei estä vahvistusta. Vanhojen sivuversioiden (H, UUSI-01, UUSI-01.2) kirjoittamaa ristiriitaista LocalStorage-sisältöä ei omaksuta eikä yhdistetä automaattisesti. Se talletetaan ladattavaksi ennen kuin peili korjataan.

Tietokanta `musiikin-kartta:tallennusjarjestys` on versiossa 2. Siinä on store `writes`, ja kirjoitukset tehdään `durability: 'strict'` -tilassa. Avaimet ja sovellusten tuntemat tallennusversiot:

| Avain | Sovellus | Tunnetut versiot |
| --- | --- | --- |
| `musiikin-kartta:harjoittelu` | Kitaraharjoittelija | 1, 2, 3 |
| `musiikin-kartta:riffikaiku:v1` | Riffikaiku-peli | 1 |
| `musiikin-kartta:riffikaiku:harjoitus:v1` | Riffiharjoitus (B) | 1 |

## Tietue avainta kohden

| Kenttä | Sisältö | Raja |
| --- | --- | --- |
| `confirmed` | Uusin vahvistettu sisältö: `revision`, `id` (UUID), `raw`, edeltäjän SHA-256 `predecessor`, oma `digest` ja tieto `mirrored`. | 1 |
| `known` | Oman historian tiivisteet (`revision`, `digest`). Niiden avulla tunnistetaan oma vanhempi peili. | 16 uusinta |
| `kept` | Talletetut eriävät, rikkinäiset tai tuntemattomat arvot: `digest`, `raw`, `reason`, `at`, `revision`. | 3 uusinta |
| `ambiguous` | Vanhan protokollan aie tai kuittaus, jonka kirjoitusta ei löytynyt: `kind`, `revision`, `id`, peilin tiiviste ja `at`. | 1 |
| `last`, `intent` | UUSI-01:n ja UUSI-01.2:n perintö. Luetaan vain ennen ensimmäistä UUSI-01.4-vahvistusta, joka poistaa ne. | – |

Tiiviste on SHA-256 UTF-8-tavuista. Se lasketaan synkronisesti IDB-transaktion sisällä, ja tulos vastaa `crypto.subtle.digest`-funktiota.

## Peilin luokitus

Peiliä verrataan vahvistettuun sisältöön samassa transaktiossa kuin vahvistusta tai julkaisua.

| Luokka | Tunnistus | Vahvistus | Julkaisu |
| --- | --- | --- | --- |
| ajantasainen | tavuittain sama kuin `confirmed.raw` | jatkuu | `mirrored = true` |
| puuttuu | `null` | jatkuu | peili kirjoitetaan |
| vanhempi | tiiviste on `known`-listassa tai on `confirmed.predecessor` | jatkuu | peili korjataan ilman kopiota |
| talletettu | tiiviste on jo `kept`-listassa | jatkuu | peili korjataan |
| eriävä | kelvollinen, tunnetun version JSON, joka ei ole omaa historiaa (esim. H) | talletetaan `kept`-listaan, jatkuu | talletus ensin, korjaus vasta seuraavassa transaktiossa |
| rikkinäinen | ei JSON-objekti | talletetaan, jatkuu | talletus ensin, sitten korjaus |
| tuntematon | kelvollinen JSON, versio ei ole tunnettu | talletetaan, jatkuu | **ei korvata**, paitsi käyttäjän erikseen vahvistamalla tiivisteellä |
| lukuvirhe | `getItem` heittää | jatkuu, jos `confirmed` on olemassa | ei kirjoitusta, tila `lukuvirhe` |

Vahvistus ei siis koskaan odota peilin korjaamista. Peiliristiriita ei estä tallennusta pysyvästi.

## Vahvistus

Vahvistus tehdään yhdessä IDB-transaktiossa `writeStored`-funktion `confirmVisit`-vaiheessa:

1. Pohja on `confirmed.raw`. Jos sitä ei ole, pohja määritetään perinnöstä (alla). Silloin LocalStoragen lukuvirhe hylkää kirjoituksen, koska lähtötilaa ei tunneta.
2. Eriävä, rikkinäinen tai tuntematon peili lisätään `kept`-listaan, jossa säilyy enintään kolme uusinta.
3. Tuntematonta pohjaa ei korvata. Korvaus edellyttää `replace`-arvoa, joka on sama kuin pohjan tiiviste. Väärä tiiviste hylkää kirjoituksen. Korvattu tuntematon tai rikkinäinen pohja talletetaan `kept`-listaan samassa transaktiossa.
4. Revisio on `max(confirmed.revision, perinnön revisiot, ambiguous.revision) + 1`. Valmistelun on leimattava sisältö samalla revisiolla ja tunnisteella.
5. Nollaus (`forget`) tyhjentää `kept`- ja `ambiguous`-kentät samassa transaktiossa.
6. Talletetaan `confirmed`, jonka `mirrored` on `false`. Transaktion valmistuminen on vahvistus.

Vahvistettu sisältö on heti seuraavan lukijan käytössä, vaikka julkaisu keskeytyisi.

## Julkaisu

`publishVisit` lukee transaktiossa uusimman `confirmed`-arvon ja peilin:

1. Jos peili on talletettava eikä sitä ole vielä `kept`-listassa, se talletetaan, ja transaktio päättyy. Peili korjataan seuraavassa transaktiossa, joten talletus on vahvistettu ennen korvausta. Kierroksia on enintään kolme.
2. Tuntematonta peiliä ei korvata ilman vastaavaa `replace`-tiivistettä. Tuloksena on tila `tuntematon`, ja sovellus kertoo siitä käyttäjälle.
3. Muissa tapauksissa `setItem(confirmed.raw)`. Kiintiövirheen jälkeen tila on `odottaa`.
4. `mirrored = true`.

Julkaisu käyttää aina transaktion uusinta vahvistettua arvoa. Viivästynyt julkaisu ei siksi voi palauttaa vanhaa revisiota.

## Lähtötila ennen ensimmäistä UUSI-01.4-vahvistusta

| Perintö | Toiminta |
| --- | --- |
| Ei tietuetta | Näkyvä LocalStorage-arvo on pohja. Ehjä historiallinen arvo kelpaa, ja sen tiiviste kirjataan omaksi edeltäjäksi. |
| `intent` vastaa näkyvää revisiota ja tunnistetta | Aie hyväksytään, ja näkyvä arvo on pohja. |
| `intent` on ristiriidassa näkyvän arvon kanssa | Vanhan kirjoituksen näkyvyysrajaa (2 s) odotetaan. Sen jälkeen aie merkitään `ambiguous`-tilaan (`kind: 'aie'`) ja näkyvä arvo on pohja. Aikeen revisio ohitetaan, joten uusi revisio on suurempi. |
| `last` vastaa näkyvää arvoa | Näkyvä arvo on pohja. |
| `last.raw` on itseään vastaava kuitattu sisältö | `last.raw` on vahvistettu pohja. Näkyvä arvo luokitellaan kuten yllä (`predecessor` lasketaan omaksi). |
| `last` on ristiriitainen ilman sisältöä | Odotetaan 2 s, sitten `ambiguous` (`kind: 'kuittaus'`). |

Orpoa aietta ei poisteta iän perusteella, eikä sitä tulkita onnistuneeksi. Sen revisio, tunniste ja peilin tiiviste säilyvät `ambiguous`-kentässä, kunnes käyttäjä poistaa ne tai nollaa tiedot. Seuraavat tallennukset jatkuvat ilman odotusta. Versio 2 lukitsee version 1 kirjoittajat ulos: avoin vanha välilehti saa `versionchange`-tapahtuman, ja uusi avaus päättyy `VersionError`-virheeseen.

## Tilakone

```mermaid
stateDiagram-v2
  [*] --> Perinto: vanha LocalStorage, UUSI-01- tai UUSI-01.2-tietue
  [*] --> Tyhja
  Tyhja --> Odottaa: vahvista
  Perinto --> Odottaa: vahvista (aie hyväksytty tai epäselvä)
  Perinto --> Hylatty: tuntematon pohja ilman korvausta
  Hylatty --> Odottaa: korvaa tiivisteellä (alkuperäinen talteen)
  Odottaa --> Ajantasainen: julkaise
  Ajantasainen --> Odottaa: vahvista seuraava
  Ajantasainen --> Vanhempi: kaatuminen tai vanha peili palautuu
  Ajantasainen --> Eriava: H tai rikkinäinen kirjoitus
  Ajantasainen --> Tuntematon: tuntematon versio peiliin
  Vanhempi --> Ajantasainen: julkaise (ei kopiota)
  Eriava --> Talletettu: talleta kept-listaan
  Talletettu --> Ajantasainen: julkaise
  Tuntematon --> Tuntematon: vahvista (tallennus jatkuu IDB:hen)
  Tuntematon --> Ajantasainen: korvaa tiivisteellä
  Ajantasainen --> Ajantasainen: poista kopiot tai nollaa
```

`Odottaa` kattaa myös kiintiövirheen, lukuvirheen ja keskeytyneen julkaisun. Mikään tila ei estä seuraavaa vahvistusta, paitsi `Hylatty`. Siinä tavallinen tallennus ja nollaus hylätään, koska tuntematonta tallennetta ei korvata ilman käyttäjän erillistä vahvistusta.

## Keskeytykset

| Keskeytyskohta | Seuraus |
| --- | --- |
| Muutos vasta muistissa | Vahvistettu sisältö pysyy ennallaan. Trainerin vastaus voi säilyä muistissa erikseen vietävänä. |
| IDB-transaktio kesken | Abort jättää edellisen sisällön. Sisältö, revisio ja tunniste vahvistuvat yhdessä. |
| Vahvistettu, peili ennallaan | Seuraava lukija käyttää vahvistettua sisältöä. Peili on oma vanhempi kopio, ja se korjataan ilman eriävää kopiota. |
| Peili kirjoitettu, `mirrored` jäi `false` | Seuraava julkaisu toteaa peilin ajantasaiseksi. |
| Selainprosessi kaatuu ennen peilin levylle vientiä | Levyllä on vanhempi oma peili tai ei peiliä. Uudelleenkäynnistys korjaa sen ilman kopioita (C3-V2). |
| Tietokantaa ei saada käyttöön | Käyttäjä näkee epäonnistumisen. Vahvistamattomat vastaukset voi ladata erikseen. |

## Käyttäjälle näkyvä tila ja palautuminen

Kitaraharjoittelija näyttää ilmoituksen edistymisosiossa. Riffikaiku-peli ja Riffiharjoitus näyttävät sen sivun yläosassa omana ilmoituksenaan kummallekin tallenteelle.

- **Eriävä kopio:** ”Selaimessa oli tallennuksesta eriävä kopio … Sitä ei yhdistetty tietoihisi.” Painike *Lataa eriävät kopiot* tuottaa JSON-tiedoston (`type: 'eriavat-selaintallenteet'`), jossa on kopiot, syy, aika, revisio, tiiviste ja alkuperäinen sisältö (`raw`).
- **Epäselvä aie:** ”Aiemman sivuversion keskeneräinen tallennus (revisio N) jäi epäselväksi.” Revisio ja tunniste ovat vientitiedostossa.
- **Tuntematon versio:** Tuntematonta peiliä tai tallennetta ei korvata. *Korvaa yhteensopivuuskopio* tai *Korvaa tuntematon tallenne* kysyy erillisen vahvistuksen ja korvaa vain sen arvon, jonka tiiviste näytettiin. Alkuperäinen jää ladattavaksi.
- **Odottava peili:** ”Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.”

Palautuminen eriävästä kopiosta tehdään käsin, koska automaattista yhdistämistä ei ole:

1. Lataa nykyinen varmuuskopio.
2. Lataa eriävät kopiot ja tarkista niiden sisältö.
3. Jos haluat käyttää kopiota, tallenna sen `raw`-kenttä omaksi tiedostokseen. Kitaraharjoittelijan tallenne ja varmuuskopio ovat samaa muotoa, joten tiedoston voi tuoda kohdasta *Palauta varmuuskopio*. Tuonti korvaa nykyiset tiedot.
4. Poista eriävät kopiot, kun niitä ei enää tarvita.

## Tietosuoja ja nollaus

Talletetut kopiot ovat samaa käyttäjän omaa harjoitusdataa kuin tallenne: asetukset, vastaukset, harjoituskerrat, tilastot ja mahdollinen äänitulolaitteen selaintunniste. Raakaääntä ei tallenneta, eikä mitään siirretä palvelimelle. Kopioita on enintään kolme avainta kohden. Lisäksi `known`-listassa on enintään 16 tiivistettä ilman sisältöä.

- **Trainerin nollaus** tyhjentää tulokset, säilyttää asetukset ja poistaa samassa vahvistuksessa talletetut kopiot sekä epäselvän aikeen. Vahvistusikkuna mainitsee kopioiden poiston, kun niitä on. Kopio ei voi myöhemmin palauttaa nollattuja tietoja, koska sitä ei koskaan omaksuta.
- **Palautus** korvaa vahvistetun sisällön. Se ei palauta poistettuja kopioita.
- **Poista eriävät kopiot** poistaa kopiot ja epäselvän aikeen mutta ei vahvistettua sisältöä.
- **Sivustotietojen poisto** tyhjentää sekä tietokannan että LocalStoragen.
- Jos avoin H-välilehti kirjoittaa nollauksen jälkeen vanhan muistitilansa, kirjoitus talletetaan eriävänä kopiona ja peili palautetaan nollattuun tilaan. Käyttäjä näkee ilmoituksen ja voi poistaa kopion.

## Rajoitukset

- H ei osallistu protokollaan. Sen kirjoitusta ei voi estää, ja H:n käyttäjälle onnistuneeksi ilmoittama tulos ei siirry vahvistettuun tilaan. Se säilyy ladattavana kopiona, kunnes kolme uudempaa eriävää kopiota syrjäyttää sen tai käyttäjä poistaa sen.
- H:n kirjoitusta, joka jää kokonaan uuden kirjoituksen peittoon ennen kuin mikään välilehti lukee peiliä, ei voi havaita.
- H:n arvoa, joka on tavuittain sama kuin oma aiempi revisio, ei voi erottaa omasta vanhemmasta peilistä. Se korjataan ilman kopiota, mikä on sisällöltään sama tulos.
- Oman historian tunnistus kattaa 16 viimeisintä revisiota. Tätä vanhempi palautunut peili talletetaan eriävänä kopiona, mutta se ei estä tallennusta.
- A ja B käyttävät samaa protokollaa. A/B-palautuskohteen on oltava UUSI-01.4:n mukainen. UUSI-01.3-bundle (A `d4b23a57`, B `36a017c5`) lukee `confirmed`-kentän, mutta sen ensimmäinen kirjoitus korvaa tietueen ilman `kept`-, `known`- ja `ambiguous`-kenttiä. Tällöin talletetut kopiot katoavat, ja C3:n esto palaa, jos peili eroaa. Paluu UUSI-01.3:een edellyttää, että kopiot ladataan ensin.
