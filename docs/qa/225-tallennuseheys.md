# #225 / UUSI-01.5–01.6 · Selaintallennuksen eheys

**UUSI-01.6** korjaa UUSI-01.5:n uusintakatselmoinnin ([PR #243, kommentti 7485739893](https://github.com/ristotoivanen/Musiikin-kartta/pull/243#issuecomment-7485739893)) havainnot Y1–Y5 sovellustasolla ja tässä dokumentissa. Tallentaja `shared/storage-writes.ts` (blob `d110bc7b`) ja tietueen muoto eivät muuttuneet. Muutokset, näyttö ja omistajan riskipäätökset: [225-uusi016-korjaus.md](225-uusi016-korjaus.md).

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
5. Nollaus (`forget`) tyhjentää `kept`- ja `ambiguous`-kentät samassa transaktiossa. Kaikki kopiot poistetaan, myös tuntemattoman tallennusversion kopiot. UUSI-01.5: ennen tyhjennystä tietueen ja tämän vahvistuksen `kept`-listojen eriävät ja rikkinäiset arvot, myös juuri talletettu eriävä peili, kirjataan `known`-listaan (enintään neljä tiivistettä). Tuntemattoman version kopioiden tiivisteitä ei kirjata, joten samaa tuntematonta peiliä ei myöhemmin korvata ilman vahvistusta. Jos peili on nollauksen aikana yhä sama tuntematon versio, nollauksen julkaisu tallettaa sen heti uudelleen kopioksi (SIM-225.2, S2-02; tallentaja ennallaan).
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
| Nollauksen vahvistuksessa LocalStorage-lukuvirhe | Nollaus hylätään ennen yhtään kirjoitusta (UUSI-01.5). UUSI-01.6: sovellus lukee vahvistetun sisällön uudelleen ja kertoo, ettei tuloksia poistettu, aiemmat tiedot ovat ennallaan, nollausta voi yrittää uudelleen ja pysyvässä virheessä kannattaa ladata varmuuskopio ennen sivuston tietojen poistoa. |
| Nollaus vahvistettu, yhteensopivuuskopiota ei voitu päivittää | Käyttäjälle kerrotaan, että tulokset poistettiin selaintietokannasta mutta vanhempi sivuversio voi yhä näyttää ne. Tietojen säilymistä ei väitetä (UUSI-01.6). Kun peili luetaan myöhemmin ajantasaiseksi (*Tarkista selaintallennus uudelleen* tai seuraava tallennus), ilmoitus vaihtuu: ”Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.” (UUSI-01.7, S2-01). |
| Tietokantaa ei saada käyttöön | Käyttäjä näkee epäonnistumisen. Vahvistamattomat vastaukset voi ladata erikseen. |

## Käyttäjälle näkyvä tila ja palautuminen

Kitaraharjoittelija näyttää ilmoituksen edistymisosiossa. Riffikaiku-peli ja Riffiharjoitus näyttävät sen sivun yläosassa omana ilmoituksenaan kummallekin tallenteelle.

- **Eriävä kopio:** ”Selaimessa oli tallennuksesta eriävä kopio … Sitä ei yhdistetty tietoihisi.” Painike *Lataa eriävät kopiot* tuottaa JSON-tiedoston (`type: 'eriavat-selaintallenteet'`), jossa on kaikki talletetut kopiot (myös tuntemattoman tallennusversion kopiot), syy, aika, revisio, tiiviste ja alkuperäinen sisältö (`raw`). *Poista eriävät kopiot* kysyy vahvistuksen, joka kertoo poistettavien kopioiden määrän ja mahdollisen epäselvän aikeen revision. Poisto koskee vain tässä ilmoituksessa näkyviä eriäviä ja rikkinäisiä kopioita (UUSI-01.5). Jos peilin korjaus epäonnistuu poiston jälkeen, sama peilin arvo voi palata kopioksi (Rajoitukset, Y4).
- **Epäselvä aie:** ”Aiemman sivuversion keskeneräinen tallennus (revisio N) jäi epäselväksi.” Revisio ja tunniste ovat vientitiedostossa.
- **Tuntematon versio:** Tuntematonta peiliä tai tallennetta ei korvata. *Korvaa yhteensopivuuskopio* tai *Korvaa tuntematon tallenne* kysyy erillisen vahvistuksen ja korvaa vain sen arvon, jonka tiiviste näytettiin. Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata. Vahvistusikkuna kertoo sovelluksen poistotavan (alla).
- **Tuntemattoman tallennusversion kopio (UUSI-01.6, Y3):** kun tallessa on tällainen kopio, ilmoitus kertoo, että sen on voinut kirjoittaa esimerkiksi uudempi sivuversio, ettei sitä yhdistetty eikä *Poista eriävät kopiot* poista sitä, ja miten se poistuu: Kitaraharjoittelijassa harjoitustulosten poistossa (painike on käytössä myös ilman tuloksia; jos sama tuntematon versio on yhä selaimessa, se korvataan ensin, UUSI-01.7 S2-02), kaikissa sovelluksissa kopiorajassa (kolme uusinta kopiota yhteensä) tai sivuston tietojen poistossa. Riffikaiku-pelissä ja Riffiharjoituksessa ei ole nollausta, joten kopiota ei voi poistaa erikseen.
- **Nollauksen lopputulos (UUSI-01.6, Y1):** *Harjoitustulokset poistettu.*; vahvistettu mutta yhteensopivuuskopio odottaa (”poistettiin selaintietokannasta … vanhempi sivuversio voi näyttää poistetut tulokset”); hylätty ennen kirjoitusta (”Tuloksia ei poistettu … Aiemmat tiedot ovat ennallaan … Voit yrittää nollausta uudelleen … Jos virhe toistuu, lataa … varmuuskopio …”); epävarma, kun tilaa ei epäonnistumisen jälkeen voitu lukea (ei väitetä säilyneen eikä poistuneen). UUSI-01.7: tuntemattoman version kopion poistumisesta kerrotaan vain, kun kopiot on luettu nollauksen jälkeen IndexedDB:stä (`ProgressStore.evidenceRead`). Jos kopio säilyi, ilmoitus kertoo syyn ja reitin (*Korvaa …*, sitten *Poista harjoitustulokset*) ja seuraa kopion tilaa, kunnes se poistuu, joten korvauksen jälkeen syytä ei enää väitetä; jos tilaa ei luettu, poistoa ei väitetä.
- **Odottava peili:** ”Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.”

Palautuminen eriävästä kopiosta tehdään käsin, koska automaattista yhdistämistä ei ole:

1. Lataa nykyinen varmuuskopio.
2. Lataa eriävät kopiot ja tarkista niiden sisältö.
3. Jos haluat käyttää kopiota, tallenna sen `raw`-kenttä omaksi tiedostokseen. Kitaraharjoittelijan tallenne ja varmuuskopio ovat samaa muotoa, joten tiedoston voi tuoda kohdasta *Palauta varmuuskopio*. Tuonti korvaa nykyiset tiedot.
4. Poista eriävät kopiot, kun niitä ei enää tarvita.

## Tietosuoja ja nollaus

Talletetut kopiot ovat samaa käyttäjän omaa harjoitusdataa kuin tallenne: asetukset, vastaukset, harjoituskerrat, tilastot ja mahdollinen äänitulolaitteen selaintunniste. Raakaääntä ei tallenneta, eikä mitään siirretä palvelimelle. Kopioita on enintään kolme avainta kohden. Lisäksi `known`-listassa on enintään 16 tiivistettä ilman sisältöä.

- **Trainerin nollaus** tyhjentää tulokset, säilyttää asetukset ja poistaa samassa vahvistuksessa talletetut kopiot sekä epäselvän aikeen. Poistettujen eriävien ja rikkinäisten arvojen tiivisteet (ei sisältöä) jäävät omaan historiaan, jotta keskeytynyt nollaus ei jätä nollausta edeltävää arvoa ladattavaksi kopioksi. Nollaus edellyttää, että LocalStorage-kopio voidaan lukea. Nollaus poistaa myös tuntemattoman tallennusversion kopiot (UUSI-01.6, omistajan valinta Y2 a). Vahvistusikkuna mainitsee nollaushetken ilmoituksessa näkyvät eriävät kopiot ja epäselvän aikeen sekä erikseen tuntemattoman tallennusversion kopiot, ja se neuvoo lataamaan kopiot ennen vahvistusta nimeämättä selaimen painikkeita (UUSI-01.7, S2-03). Jos sama tuntematon versio on yhä peilissä tai tallenteessa, ikkuna ei lupaa sen kopion poistoa vaan kertoo, että se jää talteen, ja neuvoo korvaamaan ensin (UUSI-01.7, S2-02). Ilman tuloksia *Poista harjoitustulokset* on käytössä, kun poistettavana on tuntemattoman version kopio, jonka lähde ei ole enää selaimessa. Kopio, joka talletetaan vasta ilmoituksen jälkeen, poistuu nollauksessa, vaikka ikkuna ei mainitse sitä (Rajoitukset). Kopio ei voi myöhemmin palauttaa nollattuja tietoja, koska sitä ei koskaan omaksuta.
- **Palautus** korvaa vahvistetun sisällön. Se ei palauta poistettuja kopioita.
- **Poista eriävät kopiot** poistaa ilmoituksessa näytetyt eriävät ja rikkinäiset kopiot sekä näytetyn epäselvän aikeen. Se ei poista vahvistettua sisältöä, tuntemattoman version kopioita eikä ilmoituksen jälkeen talletettuja kopioita.
- **Tuntemattoman version kopio** poistuu vain Kitaraharjoittelijan nollauksessa (kun samaa tuntematonta versiota ei ole enää selaimessa; ensin *Korvaa …*), kopiorajassa tai sivuston tietojen poistossa. Riffikaiku-pelissä ja Riffiharjoituksessa sitä ei voi poistaa erikseen (UUSI-01.6, Y3; erillinen poistotoiminto on omistajan päätös).
- **Sivustotietojen poisto** tyhjentää sekä tietokannan että LocalStoragen.
- Jos avoin H-välilehti kirjoittaa nollauksen julkaisun jälkeen vanhan muistitilansa, kirjoitus talletetaan eriävänä kopiona ja peili palautetaan nollattuun tilaan (E3-K). Käyttäjä näkee ilmoituksen ja voi poistaa kopion. H-arvo, joka on peilissä nollauksen vahvistushetkellä tai kirjoitetaan ennen nollauksen julkaisua, poistuu ilman kopiota, myös silloin, kun se on kirjoitettu ennen napautusta eikä mikään ilmoitus ole näyttänyt sitä (Rajoitukset).

## Rajoitukset

- H ei osallistu protokollaan (E1-HV). Sen kirjoitusta ei voi estää, ja H:n käyttäjälle onnistuneeksi ilmoittama tulos ei siirry vahvistettuun tilaan. Se säilyy ladattavana kopiona, kunnes kolme uudempaa kopiota syrjäyttää sen tai käyttäjä poistaa sen. **Raja on yhteinen kaikille kopioille:** myös saman tai toisen H-välilehden myöhemmät kirjoitukset sekä tuntemattoman version ja rikkinäisen arvon kopiot syrjäyttävät sen. Kopioksi päätyy vain H:n kirjoitus, jonka jokin UUSI-01.5-välilehti lukee peilistä.
- H:n kirjoitusta, joka jää kokonaan uuden kirjoituksen peittoon ennen kuin mikään välilehti lukee peiliä, ei voi havaita. **Peittävä kirjoitus voi olla toinen H-kirjoitus tai UUSI-01.5:n oma peilikorjaus:** eri prosesseissa olevien välilehtien LocalStorage ei ole atominen, joten H:n kirjoitus voi osua julkaisun luvun ja `setItem`-kutsun väliin. Tulos katoaa silloin ilman kopiota ja ilmoitusta.
- **Nollaus poistaa näyttämättömänkin H-arvon:** nollaus poistaa ilman kopiota H-arvon, joka on peilissä nollauksen vahvistushetkellä tai kirjoitetaan ennen nollauksen julkaisua. Tämä koskee myös ennen napautusta kirjoitettua H-arvoa, jota mikään ilmoitus ei ole vielä näyttänyt: vahvistus lukee arvon peilistä ja poistaa sen (UUSI-01.5:n uusintakatselmointi, kohta 5.1 a). Vasta julkaisun jälkeen tuleva H-kirjoitus talletetaan kopioksi. Jos nollauksen julkaisu jää kesken, vahvistuksessa nähty H-arvo korvataan seuraavassa julkaisussa ilman kopiota. Samoin nollaus poistaa kopion, joka talletettiin nollausikkunan näyttämän ilmoituksen jälkeen.
- **Tuntemattoman version kopio:** tuntemattoman tallennusversion alkuperäinen jää ladattavaksi, kunnes kolme uudempaa kopiota syrjäyttää sen, Kitaraharjoittelijan tulokset nollataan sen jälkeen, kun samaa tuntematonta versiota ei ole enää selaimessa (vahvistusikkuna ja ilmoitus kertovat siitä, UUSI-01.7), tai sivuston tiedot poistetaan. Riffikaiku-pelissä ja Riffiharjoituksessa sitä ei voi poistaa erikseen; ilmoitus selittää tämän (UUSI-01.6).
- **Poistettu kopio voi palata (Y4, oli jo UUSI-01.4:ssä):** *Poista eriävät kopiot* poistaa kopion ja julkaisee sitten vahvistetun sisällön. Jos peili on yhä sama eriävä arvo ja sen korjaus epäonnistuu (esimerkiksi `setItem` heittää kiintiövirheen), julkaisu tallettaa saman arvon heti uudelleen kopioksi, ja ilmoitus jää näkyviin. Vaikka tallennus taas toimisi, ensimmäinen poisto voi tallettaa kopion uudelleen ennen kuin se korjaa peilin; vasta seuraava poisto onnistuu. Tietoja ei katoa, mutta vahvistusikkunan lupaama poisto ei toteudu. Protokollaa ei muutettu tämän vuoksi.
- **Ilman Web Locksia vahvistusjärjestys voi poiketa napautusjärjestyksestä:** myöhemmin napautettu tallennus voi vahvistua ennen aiemmin napautettua nollausta, jolloin nollaus poistaa sen (`freshData` ei säilytä `replacedAt`-aikaa uudempia tuloksia). Tämä koskee kahta uuden version välilehteä, kun Web Locks puuttuu (vanhat selaimet, ei-turvallinen konteksti) tai on olemassa mutta `navigator.locks.request` hylkää pyynnön ennen kuin operaatio pääsee lukkoon (selaimen rajoitus tai virhetila; `ordered()` jatkaa silloin ilman lukkoa). Lukon aikakatkaisu sen sijaan hylkää kirjoituksen eikä jatka ilman lukkoa. Kyse on sovelluksen nollaussemantiikasta, ei tallentajan virheestä. Erillinen omistajan riskipäätös: [225-uusi016-korjaus.md](225-uusi016-korjaus.md), R2.
- H:n arvoa, joka on tavuittain sama kuin oma aiempi revisio tai nollauksen poistamaksi kirjattu arvo, ei voi erottaa omasta vanhemmasta peilistä. Se korjataan ilman kopiota, mikä on sisällöltään sama tulos.
- Oman historian tunnistus kattaa 16 viimeisintä tiivistettä. Nollaus voi lisätä enintään neljä poistettavaa tiivistettä, jolloin kattavuus voi hetkellisesti laskea noin 12 revisioon. Tätä vanhempi palautunut peili talletetaan eriävänä kopiona, mutta se ei estä tallennusta.
- A ja B käyttävät samaa protokollaa ja samaa tallentajablobia. A/B-palautuskohteen on oltava UUSI-01.5:n mukainen. Korjaamaton UUSI-01.4 (A `c1bc30cb`, B `4660d8aa`) lukee saman tietueen muodon, mutta sen *Poista eriävät kopiot* poistaa myös näyttämisen jälkeen talletetut kopiot ja sen keskeytynyt nollaus jättää nollausta edeltävän arvon kopioksi (V-poisto ja E3-K!; malli `U-paluu-U14`, selainkoe `koesta-poisto-ja-nollaus.mjs --negatiivinen`). UUSI-01.3-bundle (A `d4b23a57`, B `36a017c5`) lukee `confirmed`-kentän, mutta sen ensimmäinen kirjoitus korvaa tietueen ilman `kept`-, `known`- ja `ambiguous`-kenttiä. Tällöin talletetut kopiot katoavat, ja C3:n esto palaa, jos peili eroaa. UUSI-01.3 on kielletty palautuskohde.
