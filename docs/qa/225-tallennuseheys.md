# #225 / UUSI-01.5 · Selaintallennuksen eheys

**Versio:** UUSI-01.5 korjaa UUSI-01.4:n riippumattoman mallivarmennuksen löydökset V-poisto ja E3-K! ([225-uusi014-mallivarmennus.md](https://github.com/ristotoivanen/Musiikin-kartta/blob/fb390d7ab284268bbcb0a0746917358d17741e3c/docs/qa/225-uusi014-mallivarmennus.md), kohta 5) ja tämän dokumentin seitsemän tilakone-epätarkkuutta (sama raportti, kohta 2). Tietueen muoto ei muuttunut. Korjaus, näyttö ja jäljelle jäävät riskit: [225-uusi015-korjaus.md](225-uusi015-korjaus.md). Koneluettava tilakone: [225-uusi015-tilakone.json](225-uusi015-tilakone.json).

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
| `known` | Oman historian tiivisteet (`revision`, `digest`). Niiden avulla tunnistetaan oma vanhempi peili. Mukana ovat myös nollauksen poistamien eriävien ja rikkinäisten arvojen tiivisteet (`revision: 0`, UUSI-01.5). | 16 uusinta |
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
| vanhempi | tiiviste on `known`-listassa tai on `confirmed.predecessor` (myös siirto- tai nollauspohjaksi päätynyt H-arvo ja nollauksen poistama arvo) | jatkuu | peili korjataan ilman kopiota |
| talletettu | tiiviste on jo `kept`-listassa | jatkuu | peili korjataan |
| eriävä | kelvollinen, tunnetun version JSON, joka ei ole omaa historiaa (esim. H) | talletetaan `kept`-listaan, jatkuu | talletus ensin, korjaus vasta seuraavassa transaktiossa |
| rikkinäinen | ei JSON-objekti | talletetaan, jatkuu | talletus ensin, sitten korjaus |
| tuntematon | kelvollinen JSON, versio ei ole tunnettu | talletetaan, jatkuu | talletetaan, jos ei vielä talletettu (ei erillistä Eriävä/Talletettu-vaihetta); **ei korvata**, paitsi käyttäjän erikseen vahvistamalla tiivisteellä |
| lukuvirhe | `getItem` heittää | jatkuu, jos `confirmed` on olemassa; **nollaus hylätään** (UUSI-01.5) | ei kirjoitusta, tila `lukuvirhe` |

Vahvistus ei siis koskaan odota peilin korjaamista. Peiliristiriita ei estä tallennusta pysyvästi.

## Vahvistus

Vahvistus tehdään yhdessä IDB-transaktiossa `writeStored`-funktion `confirmVisit`-vaiheessa:

1. Pohja on `confirmed.raw`. Jos sitä ei ole, pohja määritetään perinnöstä (alla). Silloin LocalStoragen lukuvirhe hylkää kirjoituksen, koska lähtötilaa ei tunneta. Nollauksessa (`forget`) lukuvirhe hylkää kirjoituksen aina (UUSI-01.5), koska nollaus korvaa eriävän peilin tallettamatta sitä ja poistettava arvo on nähtävä.
2. Eriävä, rikkinäinen tai tuntematon peili lisätään `kept`-listaan, jossa säilyy enintään kolme uusinta.
3. Tuntematonta pohjaa ei korvata. Ilman `replace`-arvoa hylätään jokainen kirjoitus: tavallinen tallennus, nollaus ja varmuuskopion palautus. Korvaus edellyttää `replace`-arvoa, joka on sama kuin pohjan tiiviste. Väärä tiiviste hylkää kirjoituksen. Korvattu tuntematon tai rikkinäinen pohja talletetaan `kept`-listaan samassa transaktiossa.
4. Revisio: jos `confirmed` on olemassa, `max(confirmed.revision, ambiguous.revision) + 1`. Peilin revisiota ei käytetä, koska oma historia tunnistetaan tiivisteistä. Ilman `confirmed`-arvoa `max(last.revision, intent.revision, peilin revisio, ambiguous.revision) + 1`. Valmistelun on leimattava sisältö samalla revisiolla ja tunnisteella.
5. Nollaus (`forget`) tyhjentää `kept`- ja `ambiguous`-kentät samassa transaktiossa. UUSI-01.5: ennen tyhjennystä tietueen ja tämän vahvistuksen `kept`-listojen eriävät ja rikkinäiset arvot, myös juuri talletettu eriävä peili, kirjataan `known`-listaan (enintään neljä tiivistettä). Tuntemattoman version kopioita ei kirjata.
6. Talletetaan `confirmed`, jonka `mirrored` on `false`. Transaktion valmistuminen on vahvistus.

Vahvistettu sisältö on heti seuraavan lukijan käytössä, vaikka julkaisu keskeytyisi.

## Julkaisu

`publishVisit` lukee transaktiossa uusimman `confirmed`-arvon ja peilin:

1. Jos peili on talletettava eikä sitä ole vielä `kept`-listassa, se talletetaan, ja transaktio päättyy. Peili korjataan seuraavassa transaktiossa, joten talletus on vahvistettu ennen korvausta. Kierroksia on enintään kolme. **Poikkeus:** nollauksen oma julkaisu (`forget`) korvaa eriävän tai rikkinäisen peilin tallettamatta sitä. UUSI-01.5:ssä nollauksen vahvistuksessa nähty peili on jo kirjattu omaan historiaan, joten se luokitellaan vanhemmaksi. Peili, joka kirjoitettiin vahvistuksen jälkeen mutta ennen julkaisun lukua, korvataan ilman kopiota (Rajoitukset).
2. Tuntematonta peiliä ei korvata ilman vastaavaa `replace`-tiivistettä. Tuloksena on tila `tuntematon`, ja sovellus kertoo siitä käyttäjälle.
3. Muissa tapauksissa `setItem(confirmed.raw)`. Kiintiövirheen jälkeen tila on `odottaa`.
4. `mirrored = true`.

Julkaisu käyttää aina transaktion uusinta vahvistettua arvoa. Viivästynyt julkaisu ei siksi voi palauttaa vanhaa revisiota. `forget` ei tallennu tietueeseen: jos nollauksen julkaisu ei valmistu, seuraava julkaisu on tavallinen.

## Kopioiden poisto (UUSI-01.5)

`forgetKept(key, storage, shown)` poistaa vain kohteen `shown` kopiot ja aikeen:

- `shown.digests`: ilmoituksessa näytettyjen eriävien ja rikkinäisten kopioiden tiivisteet (`shownEvidence(notice)`). Tuntemattoman version kopiot eivät kuulu niihin.
- `shown.ambiguous`: näytetyn epäselvän aikeen `kind`, `revision` ja `id`. Tietueen aie poistuu vain, jos ne ovat samat.

Kohde muodostetaan siitä ilmoituksesta, jonka käyttäjä näki napauttaessaan. Ilmoituksen jälkeen talletetut kopiot, syrjäytyneen kopion tilalle tulleet kopiot ja vaihtunut aie säilyvät, ja ne näkyvät poiston jälkeisessä ilmoituksessa. Tiiviste, jota ei enää ole tietueessa, ei poista mitään. Poiston jälkeen julkaisu tallettaa uuden eriävän peilin tavalliseen tapaan.

## Lähtötila ennen ensimmäistä UUSI-01.4-vahvistusta

| Perintö | Toiminta |
| --- | --- |
| Ei tietuetta | Näkyvä LocalStorage-arvo on pohja. Ehjä historiallinen arvo kelpaa, ja sen tiiviste kirjataan omaksi edeltäjäksi. |
| `intent` vastaa näkyvää revisiota ja tunnistetta | Aie hyväksytään, ja näkyvä arvo on pohja. Ilman `intent`-kenttää käsitellään `last` (alla). |
| `intent` on ristiriidassa näkyvän arvon kanssa | Vanhan kirjoituksen näkyvyysrajaa (2 s) odotetaan. Sen jälkeen aie merkitään `ambiguous`-tilaan (`kind: 'aie'`) ja näkyvä arvo on pohja. Aikeen revisio ohitetaan, joten uusi revisio on suurempi. |
| `last` vastaa näkyvää arvoa | Näkyvä arvo on pohja. |
| `last.raw` on itseään vastaava kuitattu sisältö | `last.raw` on vahvistettu pohja. Näkyvä arvo luokitellaan kuten yllä (`last.predecessor` lasketaan omaksi). |
| `last` on ristiriitainen ilman sisältöä | Odotetaan 2 s, sitten `ambiguous` (`kind: 'kuittaus'`). |

Kun pohja on perinnön näkyvä arvo (esimerkiksi H:n tallenne), sen tiiviste tulee `confirmed.predecessor`-kenttään ja `known`-listaan. Sama arvo luokitellaan myöhemmin omaksi vanhemmaksi peiliksi ja korvataan ilman kopiota. Orpoa aietta ei poisteta iän perusteella, eikä sitä tulkita onnistuneeksi. Sen revisio, tunniste ja peilin tiiviste säilyvät `ambiguous`-kentässä, kunnes käyttäjä poistaa sen näytetyn aikeen tai nollaa tiedot. Seuraavat tallennukset jatkuvat ilman odotusta. Versio 2 lukitsee version 1 kirjoittajat ulos: avoin vanha välilehti saa `versionchange`-tapahtuman, ja uusi avaus päättyy `VersionError`-virheeseen.

## Tilakone

```mermaid
stateDiagram-v2
  [*] --> Perinto: vanha LocalStorage, UUSI-01- tai UUSI-01.2-tietue
  [*] --> Tyhja
  Tyhja --> Odottaa: vahvista
  Perinto --> Odottaa: vahvista (intent täsmää, last täsmää, last.raw kuitattu tai epäselvä 2 s jälkeen)
  Perinto --> Hylatty: tuntematon pohja ilman korvausta (tallennus, nollaus tai palautus)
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
  Ajantasainen --> Ajantasainen: poista näytetyt kopiot
  Ajantasainen --> Nollattu: nollaa (kept = ∅, poistetut known-listaan; peilin lukuvirhe hylkää)
  Eriava --> Nollattu: nollaa (eriävä peili kirjataan known-listaan)
  Nollattu --> Ajantasainen: julkaise (eriävä peili korvataan ilman kopiota)
  Nollattu --> Tuntematon: julkaise (tuntematon peili talletetaan, ei korvata)
  Nollattu --> Vanhempi: julkaisu jää kesken (sulkeminen, kaatuminen, kiintiö, keskeytys)
```

`Odottaa` kattaa myös kiintiövirheen, lukuvirheen ja keskeytyneen julkaisun. `Nollattu` on vahvistettu nollaus, jonka julkaisu ei ole vielä korvannut peiliä. Jos julkaisu jää kesken, peilissä voi olla nollausta edeltävä arvo, mutta se on kirjattu omaan historiaan, joten seuraava julkaisu korvaa sen ilman kopiota (UUSI-01.5). Mikään tila ei estä seuraavaa vahvistusta, paitsi `Hylatty`. Siinä jokainen kirjoitus ilman `replace`-tiivistettä hylätään, koska tuntematonta tallennetta ei korvata ilman käyttäjän erillistä vahvistusta.

## Keskeytykset

| Keskeytyskohta | Seuraus |
| --- | --- |
| Muutos vasta muistissa | Vahvistettu sisältö pysyy ennallaan. Trainerin vastaus voi säilyä muistissa erikseen vietävänä. |
| IDB-transaktio kesken | Abort jättää edellisen sisällön. Sisältö, revisio ja tunniste vahvistuvat yhdessä. |
| Vahvistettu, peili ennallaan | Seuraava lukija käyttää vahvistettua sisältöä. Peili on oma vanhempi kopio, ja se korjataan ilman eriävää kopiota. |
| Peili kirjoitettu, `mirrored` jäi `false` | Seuraava julkaisu toteaa peilin ajantasaiseksi. |
| Selainprosessi kaatuu ennen peilin levylle vientiä | Levyllä on vanhempi oma peili tai ei peiliä. Uudelleenkäynnistys korjaa sen ilman kopioita (C3-V2). |
| Nollaus vahvistettu, julkaisu kesken (sulkeminen, kaatuminen, kiintiö, keskeytys) | Nollaus on voimassa. Peilissä voi olla nollausta edeltävä arvo. Se kirjattiin nollauksen vahvistuksessa omaan historiaan, joten seuraava julkaisu korvaa sen ilman kopiota (UUSI-01.5, E3-K!). Tuntematon versio talletetaan eikä sitä korvata. |
| Nollauksen vahvistuksessa LocalStorage-lukuvirhe | Nollaus hylätään, ja käyttäjä näkee varoituksen. Tiedot säilyvät ennallaan, ja nollauksen voi tehdä uudelleen (UUSI-01.5). |
| Tietokantaa ei saada käyttöön | Käyttäjä näkee epäonnistumisen. Vahvistamattomat vastaukset voi ladata erikseen. |

## Käyttäjälle näkyvä tila ja palautuminen

Kitaraharjoittelija näyttää ilmoituksen edistymisosiossa. Riffikaiku-peli ja Riffiharjoitus näyttävät sen sivun yläosassa omana ilmoituksenaan kummallekin tallenteelle.

- **Eriävä kopio:** ”Selaimessa oli tallennuksesta eriävä kopio … Sitä ei yhdistetty tietoihisi.” Painike *Lataa eriävät kopiot* tuottaa JSON-tiedoston (`type: 'eriavat-selaintallenteet'`), jossa on kopiot, syy, aika, revisio, tiiviste ja alkuperäinen sisältö (`raw`). *Poista eriävät kopiot* kysyy vahvistuksen, joka kertoo poistettavien kopioiden määrän ja mahdollisen epäselvän aikeen revision. Poisto koskee vain tässä ilmoituksessa näkyviä kopioita (UUSI-01.5).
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

- **Trainerin nollaus** tyhjentää tulokset, säilyttää asetukset ja poistaa samassa vahvistuksessa talletetut kopiot sekä epäselvän aikeen. Poistettujen eriävien ja rikkinäisten arvojen tiivisteet (ei sisältöä) jäävät omaan historiaan, jotta keskeytynyt nollaus ei jätä nollausta edeltävää arvoa ladattavaksi kopioksi. Nollaus edellyttää, että LocalStorage-kopio voidaan lukea. Vahvistusikkuna mainitsee kopioiden poiston, kun niitä on. Kopio ei voi myöhemmin palauttaa nollattuja tietoja, koska sitä ei koskaan omaksuta.
- **Palautus** korvaa vahvistetun sisällön. Se ei palauta poistettuja kopioita.
- **Poista eriävät kopiot** poistaa ilmoituksessa näytetyt eriävät ja rikkinäiset kopiot sekä näytetyn epäselvän aikeen. Se ei poista vahvistettua sisältöä, tuntemattoman version kopioita eikä ilmoituksen jälkeen talletettuja kopioita.
- **Sivustotietojen poisto** tyhjentää sekä tietokannan että LocalStoragen.
- Jos avoin H-välilehti kirjoittaa nollauksen julkaisun jälkeen vanhan muistitilansa, kirjoitus talletetaan eriävänä kopiona ja peili palautetaan nollattuun tilaan (E3-K). Käyttäjä näkee ilmoituksen ja voi poistaa kopion. Nollauksen napautuksen ja julkaisun välissä kirjoitettu H-arvo poistuu ilman kopiota (Rajoitukset).

## Rajoitukset

- H ei osallistu protokollaan (E1-HV). Sen kirjoitusta ei voi estää, ja H:n käyttäjälle onnistuneeksi ilmoittama tulos ei siirry vahvistettuun tilaan. Se säilyy ladattavana kopiona, kunnes kolme uudempaa kopiota syrjäyttää sen tai käyttäjä poistaa sen. **Raja on yhteinen kaikille kopioille:** myös saman tai toisen H-välilehden myöhemmät kirjoitukset sekä tuntemattoman version ja rikkinäisen arvon kopiot syrjäyttävät sen. Kopioksi päätyy vain H:n kirjoitus, jonka jokin UUSI-01.5-välilehti lukee peilistä.
- H:n kirjoitusta, joka jää kokonaan uuden kirjoituksen peittoon ennen kuin mikään välilehti lukee peiliä, ei voi havaita. **Peittävä kirjoitus voi olla toinen H-kirjoitus tai UUSI-01.5:n oma peilikorjaus:** eri prosesseissa olevien välilehtien LocalStorage ei ole atominen, joten H:n kirjoitus voi osua julkaisun luvun ja `setItem`-kutsun väliin. Tulos katoaa silloin ilman kopiota ja ilmoitusta.
- **Nollauksen aikana kirjoitettu H-arvo voi kadota:** nollauksen napautuksen ja nollauksen julkaisun välillä kirjoitettu H-arvo poistetaan ilman kopiota. Vasta julkaisun jälkeen tuleva H-kirjoitus talletetaan kopioksi. Jos nollauksen julkaisu jää kesken, vahvistuksessa nähty H-arvo korvataan seuraavassa julkaisussa ilman kopiota.
- **Tuntemattoman version kopio voi syrjäytyä:** tuntemattoman tallennusversion alkuperäinen jää ladattavaksi, kunnes kolme uudempaa kopiota syrjäyttää sen.
- **Ilman Web Locksia vahvistusjärjestys voi poiketa napautusjärjestyksestä:** myöhemmin napautettu tallennus voi vahvistua ennen aiemmin napautettua nollausta, jolloin nollaus poistaa sen (`freshData` ei säilytä `replacedAt`-aikaa uudempia tuloksia). Kyse on sovelluksen nollaussemantiikasta, ei tallentajan virheestä.
- H:n arvoa, joka on tavuittain sama kuin oma aiempi revisio tai nollauksen poistamaksi kirjattu arvo, ei voi erottaa omasta vanhemmasta peilistä. Se korjataan ilman kopiota, mikä on sisällöltään sama tulos.
- Oman historian tunnistus kattaa 16 viimeisintä tiivistettä. Nollaus voi lisätä enintään neljä poistettavaa tiivistettä, jolloin kattavuus voi hetkellisesti laskea noin 12 revisioon. Tätä vanhempi palautunut peili talletetaan eriävänä kopiona, mutta se ei estä tallennusta.
- A ja B käyttävät samaa protokollaa ja samaa tallentajablobia. A/B-palautuskohteen on oltava UUSI-01.5:n mukainen. Korjaamaton UUSI-01.4 (A `c1bc30cb`, B `4660d8aa`) lukee saman tietueen muodon, mutta sen *Poista eriävät kopiot* poistaa myös näyttämisen jälkeen talletetut kopiot ja sen keskeytynyt nollaus jättää nollausta edeltävän arvon kopioksi (V-poisto ja E3-K!; malli `U-paluu-U14`, selainkoe `koesta-poisto-ja-nollaus.mjs --negatiivinen`). UUSI-01.3-bundle (A `d4b23a57`, B `36a017c5`) lukee `confirmed`-kentän, mutta sen ensimmäinen kirjoitus korvaa tietueen ilman `kept`-, `known`- ja `ambiguous`-kenttiä. Tällöin talletetut kopiot katoavat, ja C3:n esto palaa, jos peili eroaa. UUSI-01.3 on kielletty palautuskohde.
