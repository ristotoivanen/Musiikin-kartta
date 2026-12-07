# #225 / UUSI-01.6 · Tallennuseheyden käyttöliittymä- ja dokumentaatiokorjaukset

**Tila:** toteutettu ja varmennettu toteuttajan ympäristössä. Odottaa kohdennettua katselmointia ja omistajan
päätöksiä. Ei yhdistetty eikä julkaistu.

**Lähde:** UUSI-01.5:n uusintakatselmointi
([raportti](https://github.com/ristotoivanen/Musiikin-kartta/pull/243#issuecomment-7485739893),
[yhteenveto](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7485751647)): havainnot Y1–Y5 ja
kohta 5. Omistaja valitsi Y2:n vaihtoehdon (a).

**Lähtötila 7.12.2026:** #243 A `5b2431a1`, #244 `50c0eb2f`, B-ehdokas `2b1bf659`, yhteinen tallentajablob `d110bc7b`.

**Rajaus:** tallennusprotokollan ydin ei muuttunut. `shared/storage-writes.ts` on yhä blob
**`d110bc7b57c0b49712ed0617b3520fbb768069c6`** A:ssa, #244:ssä ja B:ssä. Tietueen muoto, `forgetKept`, nollauksen
`known`-kirjaus ja `shownEvidence` ovat ennallaan. Mallintarkistimen tuloksia ei tarvitse uusia.

## 1. Muutokset

### Y1 · Nollauksen epäonnistuminen

`ProgressStore.clearProgress()` palauttaa lopputuloksen (`harjoittelija/storage.ts`, `ClearOutcome`):

| Lopputulos | Milloin | Käyttäjälle |
| --- | --- | --- |
| `poistettu` | Nollaus vahvistettiin ja julkaistiin. | Harjoitustulokset poistettu. |
| `peili-odottaa` | Nollaus vahvistettiin IndexedDB:hen, mutta yhteensopivuuskopion julkaisu epäonnistui (kiintiö, lukuvirhe julkaisussa, keskeytynyt julkaisu). | Tulokset poistettiin selaintietokannasta, mutta yhteensopivuuskopiota ei voitu vielä päivittää; vanhempi sivuversio voi näyttää poistetut tulokset. **Tietojen säilymistä ei väitetä.** |
| `ei-poistettu` | Kirjoitus hylättiin, ja uudelleenluku osoitti, ettei nollaus vahvistunut. | Tuloksia ei poistettu. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot. |
| `epavarma` | Kirjoitus hylättiin, eikä vahvistettua sisältöä voitu sen jälkeen lukea. | Nollausta ei voitu vahvistaa eikä tarkistaa; näkyvät tiedot voivat olla vanhentuneita. Ohje uudelle yritykselle ja pysyvälle virheelle. Ei väitetä säilyneen eikä poistuneen. |

- Hylätyn kirjoituksen jälkeen vahvistettu sisältö luetaan uudelleen (`recoverStored`, sama jono). Nollaus katsotaan
  vahvistuneeksi vain, jos luetun sisällön `replacedAt` on tämän nollauksen. Näin myös harvinainen tapaus, jossa
  IDB-transaktio valmistui mutta odotus päättyi aikakatkaisuun, raportoidaan oikein.
- Ilmoitus näytetään *Varmuuskopio ja tietojen poisto* -osiossa (`data-testid="progress-note"`, virheissä luokka
  `error`). Se ei katoa seuraavan tavallisen tallennuksen mukana, toisin kuin yleinen tallennusvaroitus.
- Ilman järjestettyä tallennusta (Web Locks ja `window` puuttuvat, vain yksikkötestit) epäonnistunut nollaus ei
  kirjoittanut mitään, joten lopputulos on `ei-poistettu`.
- Yleinen varoitus ”Auki olevan kierroksen vahvistamattomat vastaukset…” ei enää jää nollauksen ainoaksi
  ilmoitukseksi: uudelleenluku asettaa peilin tilaa vastaavan varoituksen.

### Y2 · Tuntemattoman tallennusversion kopio nollauksessa (vaihtoehto a)

- Nollaus poistaa edelleen myös tuntemattoman version kopiot (tallentaja ennallaan).
- Kitaraharjoittelijan vahvistusikkuna mainitsee ne erikseen: ”Myös tallessa oleva tuntemattoman tallennusversion
  kopio poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.” Kun kopioita tai epäselvä aie on, ikkuna neuvoo:
  ”Jos haluat säilyttää kopiot, valitse Peruuta ja lataa ne ensin painikkeella Lataa eriävät kopiot.”
- *Lataa eriävät kopiot* näkyy aina, kun kopioita on, ja vientitiedosto sisältää myös tuntemattoman version kopiot
  (`readKept`, ennallaan). Testi tarkistaa ladatun tiedoston sisällön ennen nollausta.
- Korjattu ristiriitainen lupaus: korvausikkuna sanoi ”Alkuperäinen jää ladattavaksi eriävien kopioiden joukkoon”.
  Nyt: ”Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata …” ja sovelluksen
  poistotapa (Kitaraharjoittelija: poistuu tulosten poistossa, kopiorajassa tai sivuston tietojen poistossa).
- Dokumentit: `225-tallennuseheys.md` (Vahvistus 5, Käyttäjälle näkyvä tila, Tietosuoja ja nollaus, Rajoitukset).

### Y3 · Riffikaiku: selitysteksti

`StorageEvidence` saa pakollisen `unknownRemoval`-tekstin ja näyttää tuntemattoman version kopiolle oman kappaleen
(`data-testid="unknown-copies"`): kopion on voinut kirjoittaa esimerkiksi uudempi sivuversio, sitä ei yhdistetty,
*Poista eriävät kopiot* ei poista sitä, ja miten se poistuu. Riffikaiku-pelissä ja B:n Riffiharjoituksessa: ”kopiota
ei voi poistaa erikseen. Se poistuu vasta, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot
poistetaan selaimesta. Sivuston tietojen poisto poistaa myös kaikki muut tämän sivuston tallennetut tiedot.”
Uutta poistoprotokollaa ei toteutettu.

### Y4 · Poistettu kopio voi palata

Dokumentoitu (`225-tallennuseheys.md`, Rajoitukset ja Käyttäjälle näkyvä tila). Protokollaa ei muutettu.

### Y5 · Dokumentaatio

`225-tallennuseheys.md`:

- ”Vahvistusikkuna mainitsee kopioiden poiston, kun niitä on” → tarkka kuvaus: ikkuna mainitsee nollaushetken
  ilmoituksen kopiot ja erikseen tuntemattoman version kopiot; ilmoituksen jälkeen talletettu kopio poistuu
  mainitsematta.
- Tuntemattoman version kopio: ”jää ladattavaksi, kunnes kolme uudempaa kopiota syrjäyttää sen” → kaikki
  poistotavat sovelluksittain.
- Nollaus poistaa myös ennen napautusta kirjoitetun, näyttämättömän H-arvon (katselmoinnin 5.1 a).
- Web Locks: myös tilanne, jossa rajapinta on olemassa mutta `request` hylätään; viittaus päätökseen R2.

`225-uusi015-korjaus.md`: alkuun huomautus, että sen kohdat 6.2 ja 7 korvautuvat tällä dokumentilla.

## 2. Testit

### 2.1 Uudet käyttöliittymäregressiot `tests/e2e/tallennuseheys-ui.spec.ts`

| Testi | Kattaa |
| --- | --- |
| Y1 lukuvirhe | `getItem` heittää nollauksen aikana: ilmoitus ”Tuloksia ei poistettu … ennallaan … uudelleen … Jos virhe toistuu … varmuuskopio … sivuston tiedot”; IDB:ssä yhä 1 tulos; vian poistuttua nollaus onnistuu. |
| Y1 peili odottaa | `setItem` heittää kiintiövirheen: IDB:ssä 0 tulosta, peilissä 1; ilmoitus ei sisällä ”ennallaan” eikä ”ei poistettu”; *Tarkista selaintallennus uudelleen* korjaa peilin. |
| Y1 epävarma | Vanha LocalStorage-tallenne ilman vahvistettua sisältöä ja lukuvirhe: ilmoitus ei väitä säilyneen. |
| Y2 (Firefoxin K1) | Tuntematon peili → *Korvaa yhteensopivuuskopio* → kopio `tuntematon`; korvausikkunan teksti; Y3-kappale; ei *Poista eriävät kopiot* -painiketta; ladattu tiedosto sisältää kopion; peruttu nollaus ei poista; ikkuna mainitsee kopion ja lataamisen; hyväksytty nollaus poistaa kopion. |
| Y3 Riffikaiku | Tuntematon tallenne → korvaus → selitysteksti ja ikkunan teksti; ei poistopainiketta; kopio IDB:ssä. |

Yksikkötesti `tests/storage.test.ts`: epäonnistunut nollaus ilman järjestettyä tallennusta palauttaa `ei-poistettu`
ja jättää tallenteen tavuittain ennalleen; uusi yritys `poistettu`.

`tools/julkaisu/koesta-poisto-ja-nollaus.mjs` (vain A:ssa) `e3-k-lukuvirhe` tarkistaa nyt Y1-ilmoituksen yleisen varoituksen
sijaan ja odottaa uuden yrityksen ilmoitusta *Harjoitustulokset poistettu.*

### 2.2 Ajot

Ympäristö: macOS (Apple Silicon), Node 22.23.5, Playwright 1.56.1 (Chromium 141, WebKit 26.0; #244:n ja B:n
oletuskonfiguraatio käyttää Google Chromea). Tarkat luvut ja CI-ajot ovat #225:n luovutuskommentissa, koska ne
koskevat tämän commitin jälkeisiä HEADeja.

| Ajo | Tulos |
| --- | --- |
| `tallennuseheys-ui.spec.ts`, A: Chromium desktop ja phone, WebKit (phone-webkit) | 15/15 |
| **Negatiivinen kontrolli:** sama spec UUSI-01.5:n A:ta `5b2431a1` vastaan (desktop, phone-webkit) | 10/10 kaatuu: ilmoitus, ikkunateksti tai selitys puuttuu |
| Vitest A | 488/488 (34 tiedostoa) |
| Vitest #244 ja B | 919/919 |
| Lint ja tyypit A, #244, B | puhtaat |
| `storage-writes.spec.ts` | muuttamaton (blob `964ccb72`), mukana A:n ja betan regressioissa |
| Firefox | vain CI (kohta 5) |

## 3. Omistajan päätökset ja riskit

Toteuttaja ei hyväksy riskejä omistajan puolesta. Alla R1 on päivitetty E1-HV-hyväksyntäteksti ja R2 siitä erotettu
nollausjärjestyksen riski.

### R1 · E1-HV-jäännösriskin hyväksyntäteksti (korvaa `225-uusi015-korjaus.md`:n kohdan 7)

> Hyväksyn #225:n E1-HV-jäännösriskin UUSI-01.6:n mukaisille A- ja B-julkaisuille, joiden tallentaja on blob
> `d110bc7b`, seuraavassa muodossa. Historiallinen Kitaraharjoittelija (H, `main` `68b8a77` ja sitä vanhemmat) ei
> osallistu tallennusprotokollaan. Jos H on auki samassa selaimessa kuin uusi versio, H:n käyttäjälle tallennetuksi
> ilmoittamaa tulosta ei siirretä vahvistettuun tilaan eikä yhdistetä automaattisesti. Uusi versio tallettaa sen
> ladattavaksi eriäväksi kopioksi ja näyttää ilmoituksen seuraavin rajoituksin:
>
> 1. **H-välilehdet ylikirjoittavat toisiaan.** Jokainen H-välilehti kirjoittaa koko tallenteen omasta
>    muistitilastaan. Myöhempi H-kirjoitus korvaa aiemman ilman yhdistämistä, joten toisen H-välilehden tulos voi
>    kadota jo H:n sisällä (mallin luokka H).
> 2. **Kopioksi päätyy vain luettu H-kirjoitus.** Vain H:n kirjoitus, jonka jokin uuden version välilehti lukee
>    LocalStoragesta, talletetaan. Jos toinen H-kirjoitus tai uuden version oma peilikorjaus peittää sen ennen lukua
>    (eri prosesseissa olevien välilehtien LocalStorage ei ole atominen), tulos katoaa ilman kopiota ja ilmoitusta.
> 3. **H:n kirjoitus voi kadota ennen levylle tallentumista.** Jos selainprosessi tai laite kaatuu ennen kuin H:n
>    LocalStorage-kirjoitus on levyllä, kirjoitus katoaa. Uusi versio ei voi havaita sitä (mallin luokka LS-kesto).
> 4. **Nollaus poistaa myös näyttämättömän H-arvon.** Nollaus poistaa ilman kopiota H-arvon, joka on peilissä
>    nollauksen vahvistushetkellä tai kirjoitetaan ennen nollauksen julkaisua. Tämä koskee myös ennen nollauksen
>    napautusta kirjoitettua H-arvoa, jota mikään ilmoitus ei ole vielä näyttänyt käyttäjälle, sekä kopiota, joka
>    talletettiin nollausikkunan ilmoituksen jälkeen. Jos nollauksen julkaisu jää kesken, vahvistuksessa nähty
>    H-arvo korvataan seuraavassa julkaisussa ilman kopiota.
> 5. **Nollauksen jälkeiset H-kirjoitukset.** Vasta nollauksen julkaisun jälkeen kirjoitettu H-arvo talletetaan
>    eriäväksi kopioksi, ja käyttäjä näkee ilmoituksen (mallin luokka E3-K). Avoin H-välilehti kirjoittaa vanhan
>    muistitilansa, joten kopio voi sisältää nollattuja tuloksia. Niitä ei palauteta automaattisesti; käyttäjä voi
>    ladata tai poistaa kopion. Kopion säilymistä rajoittavat kohdat 2, 3, 6 ja 8.
> 6. **Kolmen kopion yhteinen raja.** Kopioita on enintään kolme avainta kohden, ja raja on yhteinen kaikille
>    kopioille: myöhemmät H-kirjoitukset sekä tuntemattoman version ja rikkinäisen arvon kopiot syrjäyttävät
>    vanhimman ilman erillistä ilmoitusta (mallin luokka E1-H(kopioraja)).
> 7. **Tuntemattomien tallennusversioiden kopiot.** Tuntemattoman tallennusversion arvo, esimerkiksi uudemman
>    sivuversion tallenne, talletetaan kopioksi, kun uusi versio löytää sen yhteensopivuuskopiosta tai käyttäjä
>    korvaa sen. *Poista eriävät kopiot* ei poista sitä. Kitaraharjoittelijan nollaus poistaa sen, ja vahvistusikkuna
>    kertoo siitä erikseen. Riffikaiku-pelissä ja Riffiharjoituksessa sitä ei voi poistaa erikseen. Se voi syrjäytyä
>    kohdan 6 rajassa, ja se poistuu sivuston tietojen poistossa.
> 8. **Oma historia ja tiivistehistorian lyheneminen.** H:n kirjoitus, joka on tavuittain sama kuin uuden version
>    oma aiempi revisio tai nollauksen poistama arvo, korvataan ilman kopiota. Oman historian tunnistus kattaa 16
>    viimeisintä tiivistettä. Nollaus voi lisätä enintään neljä poistettua tiivistettä, jolloin kattavuus voi laskea
>    noin 12 revisioon. Tätä vanhempi palautunut oma peili talletetaan eriäväksi kopioksi, joka voi kohdan 6 rajassa
>    syrjäyttää vanhemman aidon H-kopion.
>
> Hyväksyntä koskee vain UUSI-01.6:n mukaista A:ta ja B:tä. Se ei koske palautusta UUSI-01.3:een eikä
> korjaamattomaan UUSI-01.4:ään. Uuden version välilehtien nollausjärjestys ilman Web Locksia (R2) on erillinen
> päätös, eikä tämä hyväksyntä kata sitä.

Mallin hyväksytyt luokat ja kohdat: E1-HV (johdanto, 2, 4), H (1), LS-kesto (3), E3-K (5), E1-H(kopioraja) (6).
Kohdat 7 ja 8 ovat katselmoinnin 5.2 ja 5.5.

### R2 · Uuden version välilehtien nollausjärjestys ilman Web Locksia (erillinen päätös)

Kun kahden uuden version välilehden tallennus ja nollaus osuvat millisekuntien päähän toisistaan ilman Web Locks
-järjestystä, vahvistusjärjestys voi poiketa napautusjärjestyksestä. Aiemmin napautettu nollaus voi silloin poistaa
myöhemmin napautetun tuloksen, joka on jo ilmoitettu tallennetuksi (mallin E1-P- ja E9-nollausjärjestys, luokka
”dokumentaatio tarkennettava”). Tulos katoaa ilman kopiota. Riski ei koske H:ta.

Tilanteet:

- **Selain ei tue Web Locksia:** Safari ennen 15.4:ää, Firefox ennen 96:ta, Chromium ennen 69:ää. Lisäksi
  `navigator.locks` puuttuu ei-turvallisessa kontekstissa (tuotanto on HTTPS:llä).
- **Selain tukee Web Locksia, mutta sitä ei voida käyttää:** `navigator.locks.request` hylkää pyynnön ennen kuin
  operaatio pääsee lukkoon. Tallentajan `ordered()` jatkaa silloin ilman lukkoa. Tällaisia tilanteita ei ole
  testattu oikeilla selaimilla; ne tunnetaan vain koodista. Lukon 5 sekunnin aikakatkaisu ei kuulu tähän: se hylkää
  kirjoituksen eikä jatka ilman lukkoa.

Valinnainen sovellustason korjaus: nollauksen `prepare` säilyttää tulokset, joiden `at > replacedAt`. Se muuttaisi
nollaussemantiikkaa ja tilastojen uudelleenlaskentaa, ei tallentajaa. Ei toteutettu.

Omistaja valitsee: (A) hyväksyy jäännösriskinä dokumentoituna tai (B) tilaa korjauksen erillisenä tehtävänä ennen
julkaisua.

### R3 · Pysyvä LocalStorage-lukuvirhe

Nollaus ei onnistu, ennen kuin sivuston tiedot poistetaan. UUSI-01.6:ssa käyttäjä saa siitä selkeän ilmoituksen ja
ohjeen ladata varmuuskopion ensin. Tallennus ja varmuuskopion palautus toimivat. Katselmoinnin suositus: hyväksy
Y1:n ilmoituksella. Omistaja päättää.

### R4 · Tuntemattoman version kopioiden poisto

Y2 (a) on toteutettu. Avoinna: tarvitaanko Riffikaiku-peliin ja Riffiharjoitukseen erillinen, vahvistettu poisto
tuntemattoman version kopioille. Nyt kopio poistuu niissä vain kopiorajassa tai sivuston tietojen poistossa.

### R5 · Poistettu kopio voi palata (Y4)

Dokumentoitu. Tietoja ei katoa, mutta vahvistusikkunan lupaama poisto ei toteudu, jos peilin korjaus epäonnistuu.
Matala; oli jo UUSI-01.4:ssä. Korjaus vaatisi protokollamuutoksen ja uuden mallivarmennuksen.

### R6 · Palautuskohde

Ainoa hyväksyttävä A-palautuskohde on tämän toimituksen lopullinen A (manifesti kohdassa 4). Ehdot katselmoinnin
kohdasta 5.6:

1. Palautusosoitin (`edellinen-tuotanto.json`) päivitetään tähän manifestiin vasta omistajan päätöksellä ja
   julkaisuportin kautta. Tässä tehtävässä elävää tuotanto- tai palautusosoitinta ei muutettu.
2. UUSI-01.3 (A `d4b23a57`, B `36a017c5`) ja korjaamaton UUSI-01.4 (A `c1bc30cb`, B `4660d8aa`) eivät ole sallittuja
   normaalin julkaisun palautuskohteita. Cloudflare Pages Rollback tarjoaa niitä edelleen, jos ne on joskus otettu
   käyttöön.
3. L1.4:n löydös R6 (lupaa voi käyttää uudelleen palautuksen jälkeen) huomioidaan.
4. UUSI-01.5:n A (`5b2431a1`, manifesti `9cdce542…`) ei ole lopullinen palautuskohde: siitä puuttuvat Y1 ja Y2.

### R7 · Riippumattomuus

UUSI-01.5:n toteutus, mallintarkistin, uusintakatselmointi ja tämä toimitus ovat saman Claude-mallin tuottamia.
Omistaja päättää, tarvitaanko muu katselmoija.

## 4. Manifesti ja A/B-yhteensopivuus

- `shared/storage-writes.ts` on blob `d110bc7b` A:ssa, #244:ssä ja B:ssä (`git rev-parse <commit>:shared/storage-writes.ts`).
- Muutetut yhteiset tiedostot (`harjoittelija/Progress.tsx`, `harjoittelija/storage.ts`, `shared/StorageEvidence.tsx`,
  `tests/e2e/tallennuseheys-ui.spec.ts`, `tests/storage.test.ts` ja dokumentit) ovat tavuittain samat kaikissa
  kolmessa. `riffikaiku/main.tsx` eroaa A:n ja B:n välillä kuten ennenkin; kummassakin kaikki
  `StorageEvidence`-ilmoitukset saavat saman Riffikaiun poistotekstin.
- Lopullisen A:n manifesti riippuu commitista (manifestissa on `commit`), joten sen SHA-256 ja tiedostolista on
  kirjattu #225:n luovutuskommenttiin: `python3 tools/julkaisu/kokoa-julkaisu.py --revision <A HEAD> --profiili
  tuotanto --tulos <hakemisto>`. Elävää tuotanto- tai palautusosoitinta ei päivitetty.
- A/B-yhteensopivuus: tallentaja ja tietue ovat ennallaan, joten UUSI-01.5:n A/B-kokeet pätevät protokollan osalta.
  Käyttöliittymän osalta `koesta-poisto-ja-nollaus.mjs` ajettiin A→B ja B→A (tulos luovutuskommentissa).

## 5. Testaamatta

- **Firefox paikallisesti:** Playwrightin Firefox ei käynnisty Claude Coden prosessipuussa
  (`sandbox_extension_issue_file_to_process … Operation not permitted`) edes ilman Claude Coden hiekkalaatikkoa tai
  Terminal-paneelista. Firefox-näyttö tulee #244:n ja B:n CI:stä (Linux-Firefox), jossa uusi
  `tallennuseheys-ui.spec.ts` ajetaan. A:n oma CI ajaa vain Chromiumin ja WebKitin; A:n käyttöliittymätiedostot
  (`Progress.tsx`, `storage.ts`, `StorageEvidence.tsx`) ovat tavuittain samat #244:ssä ja B:ssä.
- Fyysiset iPhone- ja Android-laitteet, WebKitin ja Firefoxin oikea prosessikaatuminen, oikea LocalStorage-vika
  (vain korvattu `Storage`-metodi), ITP, ruudunlukijan ilmoitusten kuuntelu.
- `epavarma`-lopputulos ilman lukuvirhettä (IDB-aikakatkaisu kesken valmistuneen transaktion) on katettu vain
  koodin tasolla.

## 6. Epävakaat testit

- `vakautus-225.spec.ts:117` (Firefox, paluu etusivun aihekorttiin): erillinen seuranta
  [#250](https://github.com/ristotoivanen/Musiikin-kartta/issues/250).
- Aiemmat: ”saman välilehden jonossa, Web Locks päällä” (`storage-writes.spec.ts`), macOS-WebKitin Tab-kulku
  `riffikaiku.spec.ts:185`.
