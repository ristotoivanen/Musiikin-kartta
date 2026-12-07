# #225 – UUSI-01.4:n riippumaton mallivarmennus · hyväksyntäraportti

**Kohde:** yhteinen tallentajablob `866ce73891c873d99dd9e6cdc08b3e57f3b5fd99` (`shared/storage-writes.ts`). Sama blob on
A:ssa / #243 (`c1bc30cb`), beta-integraatiossa / #244 (`81e67096`) ja B-koe-ehdokkaassa (`4660d8aa`). Blobin
tunniste tarkistettiin komennolla `git hash-object`. Sovelluskerroksena mallinnettiin `harjoittelija/storage.ts`
ja `shared/StorageEvidence.tsx` (`c1bc30cb`).

**Työkalu:** `tools/tarkista-tallennusmalli2.py` ja `tools/tallennusmalli2/` (ohje: `tools/tallennusmalli2/README.md`).
**Tulokset:** `docs/qa/225-uusi014-mallivarmennus/`.

## Tuomiot

| Kohde | Tuomio | Peruste |
| --- | --- | --- |
| UUSI-01.4-tallennusprotokolla | **GO KORJAUKSIN** | Ydin kestää: IDB-vahvistus ei riipu peilistä, kaksivaiheisuus, tuntematon versio, orpo aie sekä rajat 3 ja 16. Kaksi rajattua virhettä korjataan (kohta 5), ja dokumentaatiota tarkennetaan (kohta 6). |
| C3-V1–V3-korjaukset | **GO** | C3-V1, C3-V1b, C3-V2 ja C3-V3 eivät riko L1:tä tai L2:ta missään kokoonpanossa eivätkä lisävioilla. UUSI-01.3 toistaa jokaisen, ja mutaatiot `esto`, `ika` ja `tunniste` havaitaan. |
| Nollauksen ja tietojen poiston eheys | **GO KORJAUKSIN** | E3 pätee: nollattu tai palautuksella korvattu tieto ei palaa vahvistettuun tilaan. Kaksi virhettä on silti korjattava: *Poista eriävät kopiot* poistaa myös näyttämisen jälkeen talletetut kopiot (V-poisto), ja keskeytynyt nollaus voi jättää nollausta edeltävän arvon kopioksi (E3-K!). |
| H-yhteensopivuuden rajoitukset | **GO KORJAUKSIN** | Rajoitukset ovat hyväksyttäviä, mutta H:n säilymistä koskevista väitteistä puuttuu kolme ehtoa: kopioraja on yhteinen, UUSI-01.4:n oma peilikorjaus voi peittää H:n kirjoituksen, ja nollauksen aikana kirjoitettu H-arvo poistuu ilman kopiota. Omistajan E1-HV-hyväksynnän pitää koskea korjattua muotoilua. |
| #243:n yhdistäminen #240:n haaraan | **GO KORJAUKSIN** | Kohdan 5 korjaukset ja kohdan 6 dokumenttikorjaukset tehdään #243:ssa ennen yhdistämistä, jotta korjattu blob kulkee sieltä #244:ään ja B:hen. |
| #244:n yhdistäminen betaan | **GO KORJAUKSIN** | Sama ehto. Lisäksi yhteinen blob tarkistetaan uudelleen A:ssa, #244:ssä ja B:ssä korjausten jälkeen. Codexin menettelylliset ehdot ovat voimassa. |
| A/B-arkkitehtuuri | **GO** | A ja B käyttävät samaa protokollaa, ja malli vahvistaa palautusrajoituksen (U-paluu-U13). Korjaukset eivät muuta tietueen muotoa, joten korjaamaton UUSI-01.4 (`c1bc30cb`) on edelleen yhteensopiva palautuskohde. UUSI-01.3 ei ole. |

Kaikki muutokset koskevat korjausehdotuksia ja dokumentaatiota. Sovelluskoodiin ei koskettu, eikä mitään yhdistetty tai julkaistu.

## 1. Lähtötila ja menetelmä

**Alkuperäinen malli ei ollut saatavilla.** Commitia `9fbe547b` ei ole tämän ympäristön kloonissa, eikä GitHub löydä
sitä repositoriosta (`No commit found for SHA`). Yhteydenotto aiempaan istuntoon estettiin. Malli on siksi rakennettu
uudelleen lähdekoodista, ja se on riippumaton toteutus eikä alkuperäisen jatko:

- **UUSI-01.4:** blob `866ce738`. Funktiot `classify`, `keep`, `remember`, `legacyBase`, `confirmVisit` (rivit 308–362) ja `publishVisit` (364–395) on siirretty rivi riviltä.
- **UUSI-01.3:** blob `cc74b183` negatiivisena kontrollina ja palautuskohteena.
- **H:** `main` `68b8a77`. H lataa muistitilan avatessa ja kirjoittaa koko muistitilan ilman leimoja.

Vaatimustunnisteet L1, L2, L3, E1, E3, S ja H/HV säilyvät. E5, E6 ja E9 on määritelty uudelleen alkuperäisten
vastaesimerkkien nimien ja mallipaketin perusteella. Uudet tunnisteet T, V, V-poisto, B, R ja E3-K/E3-K! kattavat
toimeksiannon kohdan 5. Ehtoja ei lievennetty UUSI-01.4:n vuoksi. Löydökset on erotettu niiden *luokittelulla*
(`luokitus.py`), ei muuttamalla vaatimuksia. Määritelmät ovat tiedostossa `luokitus.py` ja JSON-tuloksissa.

**Mallin keskeiset oletukset** (lähteestä, ei mallipaketista):

- **Web Locks** on FIFO (`ordered`).
- **IDB:** transaktiot ovat sarjallisia, atomisia ja `strict`.
- **LocalStorage:** julkaisun `getItem`, `setItem` ja kuittaus ovat erillisiä askeleita eri prosessien välilehdille (kokoonpano `lukot`). Saman prosessin välilehdille ne ovat yksi askel (`sama-prosessi`).
- **Kaatuminen** palauttaa LocalStoragen levyllä olevaan arvoon.
- **Tiiviste** on arvon identiteetti.
- **Sovellus:** `replacedAt` asetetaan napautushetkellä. Nollaus on `freshData` ja `forget`, ja tallennus pudotetaan, jos `at <= replacedAt`.

Kolme kokoonpanoa (`lukot`, `ei-lukkoja`, `sama-prosessi`) ajetaan aina. Perusteellinen tila lisää jokaiseen
skenaarioon yhden välilehden sulkemisen, transaktion keskeytyksen ja lukuvirheen missä tahansa kohdassa (`+viat`).

## 2. Codexin tilakoneen vastaavuus lähteeseen

Tilakone `docs/qa/225-uusi014-tilakone.json` (`c1bc30cb`) vastaa lähdettä luokkien, rajojen ja tavallisten
siirtymien osalta. Poikkeamat:

| # | Tilakone | Lähde (blob `866ce738`) | Merkitys |
| --- | --- | --- | --- |
| 1 | Invariantti ”Vierasta tai rikkinäistä arvoa ei korvata ennen kuin se on vahvistettu kept-listaan.” `225-tallennuseheys.md`, kohta Julkaisu 1, ei mainitse poikkeusta. | Rivi 378: nollauksen julkaisu (`forget`) korvaa eriävän ja rikkinäisen peilin tallettamatta sitä. Mallipaketin pseudokoodissa poikkeus on mukana. | Tahallinen. Invariantti ja dokumentti on tarkennettava. Tämä haara on E1-H(nollaus)-ikkunan syy. |
| 2 | Siirtymä `* → nollaus → Ajantasainen tai Tuntematon` | Nollaus voi päättyä myös tilaan `Odottaa` (sulkeminen, kaatuminen, kiintiö tai keskeytys ennen julkaisua). `forget` ei säily, joten seuraava julkaisu on tavallinen. | Tämä on virhe E3-K! (kohta 5.2). Tilakoneesta puuttuu tämä siirtymä. |
| 3 | Invariantti ”Uusi revisio on suurempi kuin mikään havaittu revisio (… peili …)” | Kun `confirmed` on olemassa, revisio on `max(confirmed, ambiguous) + 1`, eikä peilin revisio ole mukana (rivit 317 ja 341). | Ei eheysvaikutusta, koska oma historia tunnistetaan tiivisteistä. Invariantti on korjattava. |
| 4 | `Hylatty`: ”tavallinen tallennus ja nollaus hylätään” | Myös palautus hylätään: jokainen kirjoitus ilman `replace`-valitsinta (rivi 338). | Dokumentin täsmennys. |
| 5 | `Tuntematon`: ”kept-listassa” | Peili päätyy kept-listaan vasta vahvistuksessa tai ensimmäisellä julkaisukierroksella. Erillistä tilaa `Eriava`/`Talletettu` ei tuntemattomalle ole. | Vähäinen. |
| 6 | `forgetKept`: ”kept = ambiguous = ∅” | Vastaa lähdettä (rivi 453), mutta poisto ei ole sidottu käyttäjän näkemiin tiivisteisiin. | Tämä on virhe V-poisto (kohta 5.1). |
| 7 | `Perinto`-siirtymät | `last`-kentän (UUSI-01-kuittaus) käsittely puuttuu. `vanhempi`-luokkaan kuuluu myös `confirmed.predecessor` (rivit 219–220 ja 231), joten siirto- tai nollauspohjaksi päätynyt H-arvo korvataan myöhemmin ilman kopiota. | Täydennettävä. Predecessor-sääntö on K4b:n E1-H(nollaus)-polun mekanismi. |

Mallipaketin ennustetaulukko (C3, K, N ja P) toteutuu muuten. Poikkeus on K4-rivi ”H:n peilikirjoitus talletetaan”:
se ei päde H:n kirjoitukseen, jonka UUSI-01.4:n oma peilikorjaus peittää (kohta 6).

## 3. Tulokset

| Tila | Haut | Tiloja | Siirtymiä | Suurin haku | Katkenneet | Kesto (4 ydintä) |
| --- | --- | --- | --- | --- | --- | --- |
| nopea | 269 (U14 112, U13 37, mutaatiot 87, korjausvariantit 33) | 341 098 | 466 770 | 200 156 | 0 | 32 s |
| perusteellinen | 606 (U14 228, U13 222, mutaatiot 90, korjausvariantit 66) | 3 230 650 | 5 422 815 | 312 182 | 0 | 84 s |

Molemmat tilat päättyivät tulokseen ”tarkistus kelpaa: ei odottamattomia rikkeitä, kontrollit toimivat” (paluuarvo
2: luokiteltuja uusia virheitä on). Yksikkötestit menivät läpi 8/8. Skenaarioita on 39: C3 (4), K (10), N (10),
P (4) ja UUSI-01.4:n omat U-skenaariot (11).

**UUSI-01.4 skenaarioittain** (perusteellinen tila). Lisäviat (`+viat`) eivät tuoneet yhtään uutta havaintoa,
paitsi U-rinnakkain: E3-K! myös lukkojen kanssa.

| Skenaario | `lukot` | `ei-lukkoja` | `sama-prosessi` | UUSI-01.3 (`lukot`) |
| --- | --- | --- | --- | --- |
| C3-V1, C3-V1b, K4 | HV, V, havaitsematon | sama | HV | **L1, L2** |
| C3-V2, C3-V3, K2c, K3, K3b, N2–N5, P2-tunniste, P3-nollaus, U-tuntematon(-tallenne) | – | – | – | **L1, L2** |
| K0, K0b, K2, N1, N6, N8, N8b, P3-peili, P3-vahvistamaton | – | – | – | – |
| K1 | HV, H, V, havaitsematon | sama | HV, H | L1, L2 |
| K2b | HV, E3-K, V, havaitsematon | sama | HV, E3-K | L1, L2 |
| K4b | HV, E3-K, V, havaitsematon, **E1-H(nollaus)** | sama | HV, E3-K, E1-H(nollaus) | L1, L2 |
| N7 | V | V | – | L1, L2 |
| U-kaksivaihe | HV, LS-kesto, V, havaitsematon | sama | HV, LS-kesto | L1, L2 |
| U-kopioraja, U-kopioraja-H | HV, V, havaitsematon, **E1-H(kopioraja)** | sama | HV, E1-H(kopioraja) | L1, L2 |
| U-palautus | HV, V, havaitsematon | sama | HV | L1, L2 |
| U-nollaus-H | HV, V, havaitsematon, E1-H(nollaus) | sama | HV, E1-H(nollaus) | L1, L2 |
| U-poisto | HV, V, havaitsematon, **V-poisto, E1-H(kopioiden-poisto)** | sama | HV, **V-poisto, E1-H(kopioiden-poisto)** | L1, L2 |
| U-nollaus-keskeytys | HV, E3-K, V, havaitsematon, E1-H(nollaus), **E3-K!** | sama | HV, E3-K, E1-H(nollaus), **E3-K!** | L1, L2 |
| U-rinnakkain | E3-K, V (+viat: **E3-K!**) | E3-K, V, **E3-K!**, E1-P/E9(nollausjärjestys) | E3-K (+viat: **E3-K!**) | L1, L2 |
| U-paluu-U13 | HV, V, havaitsematon, E1-H(palautus-UUSI-01.3) | sama | HV, E1-H(palautus-UUSI-01.3) | – |

Lyhenteet: HV = E1-HV, havaitsematon = E1-H(havaitsematon-kirjoitus). Lihavoidut havainnot käsitellään kohdissa 5 ja 6.

UUSI-01.4 ei riko missään haussa vaatimuksia L1, L1-H, L2, L3, E1-P, E3, E5, E6, E9, S, T, B tai R. Poikkeus on E1-P/E9
`(nollausjärjestys)` ilman Web Locksia (kohta 6).

**Negatiiviset kontrollit.** UUSI-01.3 toistaa C3:n (L1) skenaarioissa C3-V1, C3-V1b, C3-V2 ja C3-V3. Kaikki 11
mutaatiota havaitaan. Mutaatio lasketaan havaituksi vain, jos sen tunniste puuttuu saman kokoonpanon UUSI-01.4-perustasosta.

| Mutaatio | Poistettu suoja | Havaittu |
| --- | --- | --- |
| `yksivaihe` | kaksivaiheinen julkaisu | V (vain `sama-prosessi`; muissa sama tunniste on jo perustasossa) |
| `ika` / `tunniste` | aikeen säilytys / writeId-tarkistus | E5 (C3-V3, K3, N2, N7, P2) / E5 (P2-tunniste) |
| `tuntematon` | tuntemattoman suoja nollauksessa | T |
| `eirajaa` | kopioraja 3 | B (U-kopioraja) |
| `peili` | julkaisu käyttää uusinta vahvistettua arvoa (P3!peili) | E6, vain `ei-lukkoja`. Lukko peittää sen, kuten Codexin kokeessa. |
| `nollaus` | nollaus poistaa kopiot (P3!nollaus) | E3-K! |
| `vahvistamaton` | keskeytynyt vahvistus ilmoitetaan onnistuneeksi (P3!vahvistamaton) | E1-P, E9 |
| `omaksu` | eriävää peiliä ei omaksuta | R, E1-P |
| `lukuvirhe` | lukuvirhe ilman vahvistettua sisältöä | S (N5, N8) |
| `esto` | C3:n kaltainen esto | L1-H |

## 4. Erityistarkistukset (toimeksiannon kohta 5)

| Tarkistus | Tulos | Näyttö |
| --- | --- | --- |
| IDB-vahvistuksen riippumattomuus peilistä | **Pätee.** Peili ei estä vahvistusta. Vain tuntematon pohja ilman tiivistettä ja ensimmäinen lukuvirhe ilman vahvistettua sisältöä hylkäävät. | Ei L1:tä tai L2:ta missään haussa. N8 ja N8b. `esto`-mutaatio havaitaan. |
| Kaksivaiheinen säilytys | **Pätee saman prosessin välilehdillä.** Eri prosesseissa H:n kirjoitus voi osua julkaisun `getItem`- ja `setItem`-kutsun väliin, jolloin oma peilikorjaus peittää sen (V, havaitsematon). | `testi_kaksivaihe`. Vastaesimerkki `u14-e1-h-havaitsematon-kirjoitus-u-nollaus-h.json`, askeleet 7–9. |
| Keskeytys talletuksen ja peilin korvauksen välissä | **Pätee.** Talletus on vahvistettu ennen korvausta. Seuraava julkaisu tunnistaa kopion ja korvaa peilin, eikä mitään katoa (LS-kesto on selaimen ominaisuus). | U-kaksivaihe ja lisäviat. |
| Enintään 3 kopiota | **Pätee (B).** Raja on yhteinen kaikille syille: myös tuntemattoman version ja rikkinäisen arvon kopio syrjäytyy. | `testi_kopioraja`, U-kopioraja, U-kopioraja-H, `eirajaa`. |
| 16 tiivisteen historia | **Pätee.** 17 revisiota vanhempi oma peili talletetaan kopioksi eikä estä tallennusta. | `testi_known16`, C3-V2. |
| Tuntematon versio vain erillisellä vahvistuksella | **Pätee (T).** | U-tuntematon, U-tuntematon-tallenne, `testi_tuntematon_pohja`, `tuntematon`. |
| Orpo aie | **Pätee (E5).** Aie merkitään 2 s jälkeen epäselväksi ja säilyy käyttäjän toimeen asti. Revisio ylittää aikeen. | C3-V3, K3, K3b, N1–N7, P2-tunniste, `testi_orpo_aie`. |
| Nollaus, kopioiden poisto ja palautus | **E3 pätee. V-poisto ja E3-K! rikkoutuvat** (kohta 5). Palautus säilyttää kopiot, kuten dokumentoitu. | U-poisto, U-nollaus-keskeytys, U-palautus, P3-nollaus. |
| Rinnakkaisuus ja myöhäiset peilipäivitykset | **E6 pätee.** Myöhäinen julkaisu kirjoittaa uusimman vahvistetun arvon. Ilman Web Locksia aiemmin napautettu nollaus voi vahvistua myöhemmin napautetun tallennuksen jälkeen ja poistaa sen (E1-P/E9(nollausjärjestys)). | U-rinnakkain, P3-peili, `peili`. |
| H:n kirjoitukset nollauksen jälkeen | **E3 pätee.** Nollauksen jälkeen kirjoitettu H-arvo talletetaan kopioksi (E3-K, hyväksytty). Nollauksen *aikana* (napautuksesta julkaisuun) kirjoitettu H-arvo poistuu ilman kopiota. | K4b, U-nollaus-H. Vastaesimerkki `u14-e1-h-nollaus-k4b.json`. |
| Palautus vain UUSI-01.4-yhteensopivaan A:han | **Vahvistettu.** UUSI-01.3:n ensimmäinen kirjoitus pudottaa kentät `kept`, `known` ja `ambiguous`. | U-paluu-U13, `testi_u13_pudottaa_kentat`. |

## 5. Uudet virheet

### 5.1 *Poista eriävät kopiot* poistaa kopiot, joita käyttäjä ei nähnyt (V-poisto ja E1-H(kopioiden-poisto))

`forgetKept` (rivi 453) tyhjentää koko kept-listan. Käyttöliittymä (`forgetEvidence`, `harjoittelija/storage.ts:165`,
`riffikaiku/store.ts:201`) ei välitä näytettyjä tiivisteitä. Vastaesimerkki `u14-v-poisto-u-poisto.json`
(`lukot`, 21 askelta; sama myös `sama-prosessi`):

1. Välilehti T0 näyttää ilmoituksen ja lataa yhden kopion `{50,63}` (askeleet 1–8).
2. Käyttäjä painaa *Poista eriävät kopiot*, ja T0 jää odottamaan Web Locks -vuoroa (askel 10).
3. H kirjoittaa tuloksen 104. Toinen välilehti T1 tallettaa sen kopioksi ja korjaa peilin (askeleet 14–18).
4. T0:n `forgetKept` poistaa molemmat kopiot (askel 21).

H:n tulos 104 katoaa, vaikka käyttäjä ei nähnyt sitä. Tämä on ristiriidassa väitteen ”säilyy ladattavana kopiona,
kunnes … käyttäjä poistaa sen” kanssa. **Vakavuus: kohtalainen** (H:n tulos menetetään, vahvistettu tila ei).

### 5.2 Keskeytynyt nollaus jättää nollausta edeltävän arvon kopioksi (E3-K!)

Nollauksen vahvistus tyhjentää kept-listan (rivi 354). Peilin eriävä arvo poistetaan vasta saman operaation
julkaisussa (rivi 378). `forget` ei kuitenkaan säily tietueessa. Jos julkaisu ei ehdi korvata peiliä (välilehti
suljetaan, selain kaatuu, kiintiö täyttyy tai transaktio keskeytyy; ilman Web Locksia myös toisen välilehden
julkaisu), seuraava julkaisu luokittelee nollausta edeltävän ulkoisen arvon eriäväksi ja tallettaa sen. Arvo voi
olla H:n tai myöhään näkyvän UUSI-01.2-välilehden kirjoitus (U-rinnakkain).
Vastaesimerkki `u14-e3-k-oma-nollauksen-julkaisu-kesken-u-nollaus-keskeytys.json` (`lukot`, 15 askelta):

1. H kirjoittaa tuloksen 101 (askel 6).
2. Käyttäjä nollaa. Nollaus vahvistuu revisioksi 2 (askeleet 7–10).
3. Välilehti suljetaan ennen julkaisua (askel 11).
4. Seuraava välilehti tallettaa arvon `{50,101}` kopioksi (askel 15).

Nollattu tieto ei palaa vahvistettuun tilaan (E3 pätee), mutta se jää ladattavaksi kopioksi ja ilmoitukseksi.
Tämä on ristiriidassa väitteen ”Nollaus poistaa samassa vahvistuksessa sekä kopiot” kanssa. **Vakavuus: vähäinen**
(tietosuoja ja poiston täydellisyys; käyttäjä näkee ilmoituksen ja voi poistaa kopion). Selainkokeissa tätä
yhdistelmää ei ollut: keskeytysmatriisissa ei ollut H:n nollausta edeltävää arvoa peilissä.

### 5.3 Korjausehdotukset (kokeiltu vain mallissa, `U14+korjattu`)

```ts
// 1. forgetKept poistaa vain käyttäjän näkemät kopiot (ilmoituksen StoreResult.kept[].digest).
export function forgetKept(key: string, storage: StorageAccess, locks?: LockManager,
  options: StoreOptions & { digests?: readonly string[]; ambiguous?: { revision: number; id: string } } = {}) {
  // … inTransaction:
  const shown = new Set(options.digests ?? []);
  const kept = state.kept?.filter(entry => !shown.has(entry.digest));
  const ambiguous = state.ambiguous && options.ambiguous?.revision === state.ambiguous.revision
    && options.ambiguous.id === state.ambiguous.id ? undefined : state.ambiguous;
  // put vain, jos jokin muuttui; kept: kept?.length ? kept : undefined
}

// 2. confirmVisit, rivi 354: nollauksen poistamat arvot omaan historiaan, jotta keskeytyneen
//    julkaisun jälkeen seuraava julkaisu korjaa peilin ilman uutta kopiota (luokka 'vanhempi').
if (options.forget) {
  known = remember(known, ...(kept ?? []).filter(entry => entry.reason !== 'tuntematon')
    .map(entry => ({ revision: 0, digest: entry.digest })));
  kept = undefined; ambiguous = undefined;
}
```

Kutsujat `harjoittelija/storage.ts:165` ja `riffikaiku/store.ts:201` välittävät viimeksi näytetyn ilmoituksen
tiivisteet. Tietueen muoto ei muutu.

**Tulos mallissa.** V-poisto ja E1-H(kopioiden-poisto) poistuivat kaikista hauista, joissa ne esiintyivät, myös
lisävioilla. E3-K! poistui kaikista hauista, joissa ei ole lisävikoja. Yhteensä poistui nopeassa tilassa 7 ja
perusteellisessa 10 hakua, eikä uusia tunnisteita syntynyt. **Jäännös:** jos nollauksen vahvistuksessa on
LocalStoragen lukuvirhe *ja* välilehti suljetaan ennen julkaisua, poistettavaa arvoa ei nähty eikä sitä voi kirjata.
E3-K! jää kuuteen `+viat`-hakuun (U-nollaus-keskeytys ja U-rinnakkain; vastaesimerkki
`vastaesimerkit-perusteellinen/u14-korjattu-e3-k-oma-nollauksen-julkaisu-kesken-u-nollaus-keskeytys.json`).
Jäännöksen sulkeminen edellyttäisi pysyvää ”poista ennen peilausta” -merkintää vahvistukseen, mikä muuttaisi
tietuetta. Ehdotan sen dokumentointia jäännösriskinä. Muutos 2 lisää historiaan enintään kolme tiivistettä nollausta
kohden, jolloin oman historian kattavuus voi hetkellisesti laskea 13 revisioon.

## 6. Suunnittelurajoitukset ja H-väitteiden korjaukset (kohta 6)

**Hyväksytyt, dokumentoidut:**

- **E1-HV:** H ei osallistu protokollaan.
- **H:** H-välilehtien keskinäinen ylikirjoitus.
- **LS-kesto:** selain voi menettää LocalStorage-kirjoituksen ennen levylle vientiä.
- **E3-K:** nollauksen jälkeinen H-kirjoitus talletetaan kopioksi.
- **E1-H(kopioraja):** uudemmat kopiot syrjäyttävät vanhimman.
- **E1-H(palautus-UUSI-01.3):** palautus UUSI-01.3:een pudottaa kopiot.

**Rajoitukset, joiden dokumentaatio on tarkennettava** (`225-tallennuseheys.md` ja luovutuksen kohdat 2 ja 7):

| Nykyinen väite | Ehdotettu tarkennus |
| --- | --- |
| ”H:n tulos … säilyy ladattavana kopiona, kunnes kolme uudempaa eriävää kopiota syrjäyttää sen tai käyttäjä poistaa sen.” (Rajoitukset 1, luovutus 7.1) | Lisää: ”Raja on yhteinen kaikille kopioille: myös saman tai toisen H-välilehden myöhemmät kirjoitukset sekä tuntemattoman version ja rikkinäisen arvon kopiot syrjäyttävät sen. Kopioksi päätyy vain H:n kirjoitus, jonka jokin UUSI-01.4-välilehti lukee peilistä.” |
| ”H:n kirjoitusta, joka jää kokonaan uuden kirjoituksen peittoon ennen kuin mikään välilehti lukee peiliä, ei voi havaita.” (Rajoitukset 2) | ”… Peittävä kirjoitus voi olla toinen H-kirjoitus tai UUSI-01.4:n oma peilikorjaus: eri prosesseissa olevien välilehtien LocalStorage ei ole atominen, joten H:n kirjoitus voi osua julkaisun luvun ja `setItem`-kutsun väliin. Tulos katoaa silloin ilman kopiota ja ilmoitusta.” |
| (puuttuu) | ”Nollauksen napautuksen ja nollauksen julkaisun välillä kirjoitettu H-arvo poistetaan ilman kopiota. Vasta tämän jälkeen tuleva H-kirjoitus talletetaan kopioksi.” |
| ”Alkuperäinen jää ladattavaksi.” (tuntematon versio) | ”… kunnes kolme uudempaa eriävää kopiota syrjäyttää sen.” |
| Luovutus: ”H:n sisältö: se talletetaan ladattavaksi ennen korvausta.” | ”UUSI-01.4:n näkemä H:n sisältö talletetaan … Poikkeukset: havaitsematon kirjoitus, nollausikkuna ja kopioraja.” |
| Luovutus: ”Tallentajasta ei löytynyt avoimia vikoja.” | Kumoutuu kohdan 5 virheillä. Jos korjauksia ei tehdä, Tietosuoja ja nollaus -kohtaan lisätään kohdan 5.1 ja 5.2 käytös. |
| Rinnakkaisuus ilman Web Locksia | ”Ilman Web Locksia myöhemmin napautettu tallennus voi vahvistua ennen aiemmin napautettua nollausta, jolloin nollaus poistaa sen (`freshData` ei säilytä `replacedAt`-aikaa uudempia tuloksia).” Kyse on sovelluksen nollaussemantiikasta, ei tallentajan virheestä. |

Omistajan E1-HV-hyväksynnän pitää koskea tätä tarkennettua muotoilua.

## 7. Vertailu Codexin selainhavaintoihin

Mallin ja selainten välillä ei ole ristiriitaa. Jokainen selainhavainto on mallissa sallittua käytöstä. Mallin
lisälöydökset ovat ajoitusikkunoissa, joita selainkokeet eivät käyneet läpi.

| Selainkoe (Codex) | Malli | Mallin lisähavainto, jota ei kokeiltu |
| --- | --- | --- |
| C3-V1, C3-V1b: ei estoa, H:n arvo kopioksi, nollaus, palautus ja vienti toimivat | L1 ja L2 pätevät, kopio talletetaan (E1-HV) | H:n kirjoitus julkaisun luvun ja `setItem`-kutsun välissä katoaa (havaitsematon) |
| C3-V2: SIGKILL ja hallittu 1/2/3, e2e 1/2/5 | Ei rikkeitä. Yli 16 revisiota vanha peili kopioksi | – |
| C3-V3, legacy-intent, perintöaie täsmää / ei täsmää | E5 pätee | – |
| K4b h-nollaus: kopio sisältää nollausta edeltäviä tietoja, poisto toimii | E3-K (hyväksytty) | H:n kirjoitus nollauksen aikana poistuu ilman kopiota (E1-H(nollaus)) |
| Keskeytysmatriisi 18/18 | K3, K3b, N6, P3 ja lisäviat ilman rikkeitä | Keskeytys nollauksen vahvistuksen ja julkaisun välissä, kun peilissä on H:n arvo (E3-K!) |
| Rinnakkaisuus 12/12, lukot päällä/pois; viivästynyt julkaisu (P3!peili) | E6 pätee. `peili`-mutaatio näkyy vain ilman lukkoja, kuten selaimessa | Ilman lukkoja nollauksen ja tallennuksen järjestys (E1-P/E9(nollausjärjestys)) |
| K2/K2b-matriisi 36/36 | K2, K2b ja K2c ilman eheysrikkeitä | – |
| E2e kopioraja 3, poisto ja nollaus | B pätee | Poisto ilmoituksen jälkeen talletetusta kopiosta (V-poisto) |
| Tuntematon versio (L43-AUD-06, versio 99) | T pätee | Korvatun tuntemattoman alkuperäinen voi syrjäytyä kopiorajassa |
| A/B-vaihdot (H → A → B, A → B → A → B) | Sama blob, ei rikkeitä | UUSI-01.3-palautus pudottaa kopiot (dokumentoitu) |

## 8. Toimitetut tiedostot

| Polku | Sisältö |
| --- | --- |
| `tools/tarkista-tallennusmalli2.py`, `tools/tallennusmalli2/` | Mallintarkistin, ohje `README.md` |
| `docs/qa/225-uusi014-mallivarmennus/ajo-nopea.txt`, `ajo-perusteellinen.txt` | Ajotulosteet |
| `docs/qa/225-uusi014-mallivarmennus/tulokset-*.json` | Konekelpoiset tulokset (haut, luokitus, mutaatiot, yksikkötestit, korjausvertailu) |
| `docs/qa/225-uusi014-mallivarmennus/vastaesimerkit/` (34) ja `vastaesimerkit-perusteellinen/` (36) | Lyhimmät vastaesimerkit JSON-muodossa: alkutila, välilehdet, askeleet ja niiden tila |

Alkuperäistä mallia (`9fbe547b`) ei ollut saatavilla, joten siihen ei koskettu. Vanhat protokollat ja negatiiviset
kontrollit ovat mukana uudessa mallissa: UUSI-01.3 ja 11 mutaatiota.
