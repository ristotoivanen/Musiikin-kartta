# #225 – UUSI-01.5:n mallivarmennus (toteuttajan ajo)

**Kohde:** UUSI-01.5:n yhteinen tallentajablob `d110bc7b57c0b49712ed0617b3520fbb768069c6` (`shared/storage-writes.ts`).
Sama blob on #243:ssa (A), #244:ssä ja B-ehdokkaassa `claude/225-uusi01-5-b-candidate`. Toteutus ja selainnäyttö:
`docs/qa/225-uusi015-korjaus.md` #243:ssa.

**Tekijä ja rooli:** toteuttaja (Claude, paikallinen Mac). Tämä on toteuttajan oma mallinnus, ei riippumaton katselmointi.
Riippumaton uusintakatselmointi kuuluu pilvi-Claudelle.

**Lähtö:** riippumattoman mallivarmennuksen työkalu ja tulokset `fb390d7a` (`claude/modest-gauss-damikp`). Malliin on
päivitetty **toteutettu** korjaus, ei raportin kohdan 5.3 ehdotusta sellaisenaan.

## 1. Mitä mallissa muuttui

| Tiedosto | Muutos |
| --- | --- |
| `uusi014.py` | Uusi protokolla `U15` (UUSI-01.5). `korjaukset('U15')` = `poisto`, `nollaus`, `nollausluku`. `U14` on ennallaan ja toimii negatiivisena kontrollina. Raportin ehdotusvariantti `U14+korjattu` on poistettu; sen tilalla on toteutus. |
| `malli.py` | Ilmoitus (`muisti`) päivittyy jokaisen onnistuneen julkaisun jälkeen kuten `applyResult` (`shownEvidence`: eriävät ja rikkinäiset kopiot sekä aikeen `kind`, `revision`, `id`). Poisto kaappaa kohteen napautushetkellä (`aloita_steps`). Vienti ei muuta ilmoitusta. |
| `luokitus.py` | `LUOKKA_U15` = UUSI-01.4:n luokat ilman korjattuja löydöksiä (V-poisto, E1-H(kopioiden-poisto), E3-K!). Jos ne toistuvat, ajo ei kelpaa. `U14_KONTROLLI`: UUSI-01.4:n on toistettava ne. V-poisto-vaatimus koskee nyt ilmoituksessa näytettyä kohdetta (aiemmin ”nähnyt ja ladannut”; katso kohta 4). |
| `skenaariot.py` | Uudet skenaariot `U-poisto-aie`, `U-nollaus-lukuvirhe` ja `U-paluu-U14`. Neljä uutta mutaatiota. Testattavat protokollat `U15`, `U14`, `U13`. |
| `testit.py` | Kolme uutta yksikkötestiä (`U15`: nollauksen historia, lukuvirhe, `known`-raja). |
| `tarkista-tallennusmalli2.py` | Testattava protokolla `U15`, kontrollit `U13` (C3) ja `U14` (V-poisto, E3-K!), vertailu `U15` vs. `U14` samassa haussa. Ajo ei kelpaa, jos `U15`:llä on rike, jota `U14`:llä ei ole. |

Toteutuksen ja mallin vastaavuus:

| Lähde (`d110bc7b`) | Malli |
| --- | --- |
| `confirmVisit`: `if (options.forget && local === undefined) throw` | `confirm_visit`: `reset` + `LUKUVIRHE` + `nollausluku` → `Heitto` |
| `confirmVisit`: `erased = [...(state.kept ?? []), ...(kept ?? [])].filter(reason !== 'tuntematon')`; `known = remember(known, …{ revision: 0 })` | `poistettavat = [r for r, syy in rec.kept + kept if syy != 'tuntematon']`; `remember` |
| `forgetKept(key, storage, shown)`: `kept.filter(!shown.digests.has)`; aie poistuu, jos `kind`, `revision`, `id` täsmäävät | `poista`: `nahdyt`, `nahty_aie = op.lisa`; `poista_aie` |
| `StorageEvidence`: `shownEvidence(notice)` napautushetkellä | `ilmoitus(rec)` + `aloita_steps` |

## 2. Tulokset

Ajot 7.12.2026: Python 3.14.6, macOS, 8 rinnakkaista prosessia (10 ydintä).

| Tila | Haut | U15 | U14 | U13 | Mutaatiot | Tiloja | Siirtymiä | Suurin haku | Katkenneet | Kesto | Paluuarvo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nopea | 380 | 121 | 118 | 39 | 102 | 636 261 | 847 991 | 211 757 | 0 | 12 s | 0 |
| perusteellinen | 825 | 246 | 240 | 234 | 105 | 5 086 213 | 8 027 887 | 420 952 | 0 | 34 s | 0 |

Molemmat: ”tarkistus kelpaa: ei odottamattomia rikkeitä, kontrollit toimivat”. Yksikkötestit 11/11.
Luokiteltuja uusia virheitä UUSI-01.5:ssä ei ole. UUSI-01.5:llä ei ole yhtään rikettä, jota UUSI-01.4:llä ei olisi
samassa haussa.

**UUSI-01.5 verrattuna UUSI-01.4:ään** (perusteellinen tila, samat haut):

| Vaatimus | Poistui hauista |
| --- | --- |
| V-poisto | 12 |
| E1-H(kopioiden-poisto) | 6 |
| E3-K!(nollauksen-julkaisu-kesken) | 22, myös kaikki lisävikojen haut (`+viat`) |

Mallivarmennuksen jäännös (LocalStoragen lukuvirhe nollauksen vahvistuksessa ja välilehden sulkeminen) on poistunut:
`U-nollaus-keskeytys`, `U-rinnakkain` ja uusi `U-nollaus-lukuvirhe` ovat lisävioilla puhtaita kaikissa kolmessa
kokoonpanossa.

**Korjattujen ja uusien skenaarioiden rikkeet** (perusteellinen tila; HV = E1-HV, havaitsematon =
E1-H(havaitsematon-kirjoitus); lisävikojen tulos on sama, ellei toisin mainita):

| Skenaario | UUSI-01.5 (`lukot`, `ei-lukkoja`) | UUSI-01.5 (`sama-prosessi`) | UUSI-01.4 (`lukot`) |
| --- | --- | --- | --- |
| U-poisto | HV, V, havaitsematon | HV | + **V-poisto, E1-H(kopioiden-poisto)** |
| U-poisto-aie | – | – | **V-poisto** |
| U-nollaus-keskeytys | HV, V, havaitsematon, E3-K, E1-H(nollaus) | HV, E3-K, E1-H(nollaus) | + **E3-K!** |
| U-nollaus-lukuvirhe | HV, V, havaitsematon, E3-K, E1-H(nollaus) | HV, E3-K, E1-H(nollaus) | + **E3-K!** |
| U-rinnakkain | E3-K, V (`ei-lukkoja`: + E1-P/E9(nollausjärjestys)) | E3-K | + **E3-K!** lisävioilla |
| U-paluu-U14 (P = U14) | – | – | + **E3-K!** (palautus korjaamattomaan UUSI-01.4:ään) |

## 3. Negatiiviset kontrollit

| Kontrolli | Tulos |
| --- | --- |
| UUSI-01.3 toistaa C3-V1, C3-V1b, C3-V2, C3-V3 (L1) | toistuu, kaikki neljä |
| UUSI-01.4 toistaa V-poiston: U-poisto, U-poisto-aie | toistuu |
| UUSI-01.4 toistaa E3-K!:n: U-nollaus-keskeytys, U-nollaus-lukuvirhe, U-paluu-U14 | toistuu |
| 11 aiempaa mutaatiota UUSI-01.5:een kohdistettuina | kaikki havaitaan (yksivaihe, ika, tuntematon, eirajaa, peili, nollaus, vahvistamaton, omaksu, lukuvirhe, esto, tunniste) |
| `poistokaikki` (forgetKept poistaa kaiken) | V-poisto: U-poisto, U-poisto-aie, kaikki kokoonpanot |
| `aie` (aie poistuu näyttämättä) | V-poisto: U-poisto-aie, kaikki kokoonpanot |
| `nollaushistoria` (nollaus ei kirjaa poistettuja) | E3-K!: U-nollaus-keskeytys, kaikki kokoonpanot |
| `nollausluku` (nollaus sallitaan lukuvirheessä) | E3-K!: U-nollaus-lukuvirhe, kaikki kokoonpanot |

Mutaatio lasketaan havaituksi vain, jos sen tunniste puuttuu saman kokoonpanon UUSI-01.5-perustasosta.

## 4. Vaatimusmuutos ja rajaukset

- **V-poisto:** aiempi määritelmä oli ”poisto koskee vain kopioita, jotka käyttäjä on nähnyt ja ladannut” (lataus =
  vienti). Toteutuksessa poistettavat kopiot ovat ne, jotka ilmoitus näytti napautushetkellä; käyttöliittymä
  kehottaa lataamaan ne ensin, mutta ei pakota. Uusi määritelmä on mallin skenaarioissa tiukempi: ilmoituksen jälkeen
  ladattu mutta ilmoituksessa näyttämätön kopio on nyt rike. Skenaariossa U-poisto käyttäjä lataa kopiot ennen
  poistoa kuten aiemmin.
- **Tuntemattoman version kopiot** eivät kuulu poiston kohteeseen. Ne poistuvat nollauksessa tai syrjäytyvät
  kopiorajassa. Malli ei vaadi niiden poistoa.
- Malli olettaa SHA-256-tiivisteen arvon identiteetiksi ja Web Locksin FIFO-järjestyksen. Selaimen
  LocalStorage-levylle vientiä mallinnetaan kaatumisena (palautus levyn arvoon).
- Malli ei mallinna käyttöliittymän tekstejä eikä Riffikaiun kahta avainta erikseen (sama tallentaja).

## 5. Toistaminen

```bash
python3 tools/tarkista-tallennusmalli2.py --tila nopea --rinnakkain 8 \
  --tulokset docs/qa/225-uusi015-mallivarmennus/tulokset-nopea.json \
  --vastaesimerkit docs/qa/225-uusi015-mallivarmennus/vastaesimerkit
```

```bash
python3 tools/tarkista-tallennusmalli2.py --tila perusteellinen --rinnakkain 8 \
  --tulokset docs/qa/225-uusi015-mallivarmennus/tulokset-perusteellinen.json \
  --vastaesimerkit docs/qa/225-uusi015-mallivarmennus/vastaesimerkit-perusteellinen
```

Ajotulosteet: `ajo-nopea.txt`, `ajo-perusteellinen.txt`. Vastaesimerkit: UUSI-01.5:n hyväksytyt rajoitukset
(`u15-…`), UUSI-01.4-kontrollin toistamat korjatut löydökset (`u14-…`), UUSI-01.3:n C3 (`u13-…`) ja mutaatiot
(`u15-<mutaatio>-…`). UUSI-01.4:n alkuperäiset tulokset ovat ennallaan hakemistossa `225-uusi014-mallivarmennus/`.
