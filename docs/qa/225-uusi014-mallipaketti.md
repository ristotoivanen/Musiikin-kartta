# #225 / UUSI-01.4 · Paketti tallennusmallin tekijälle

> **UUSI-01.5 (7.12.2026):** Tämä paketti kuvaa UUSI-01.4:ää, jonka malli varmensi (`docs/qa/225-uusi014-mallivarmennus.md`). UUSI-01.5 muuttaa kolme kohtaa: `forgetKept(key, storage, shown)` poistaa vain näytetyt tiivisteet ja täsmäävän aikeen, nollauksen vahvistus kirjaa tietueen ja vahvistuksen `kept`-listojen eriävät ja rikkinäiset arvot `known`-listaan, ja nollaus hylätään peilin lukuvirheessä. Mallin päivitetty protokolla on `U15` (`tools/tallennusmalli2/uusi014.py`, haara `qa/225-uusi015-malli`). Lisäksi taulukon K4-rivi ”H:n peilikirjoitus talletetaan” ei päde H:n kirjoitukseen, jonka UUSI-01.4:n tai UUSI-01.5:n oma peilikorjaus peittää (225-tallennuseheys.md, Rajoitukset).

Paketti kuvaa UUSI-01.4-protokollan mallin uutta ajoa varten. Alkuperäinen malli (`malli/225-tallennusmalli`, HEAD `9fbe547b050587076c57103679a54a67599530aa`) on muuttamaton. Mallia ei ole sovitettu toteutukseen, eikä mallin tulosta esitetä tässä todennettuna. Selainhavainnot on tehty oikeilla bundleilla, ja ne on kirjattu erikseen.

Tilakone ja sanallinen protokolla ovat tiedostossa [225-tallennuseheys.md](225-tallennuseheys.md). Koneluettava tilakone on tiedostossa [225-uusi014-tilakone.json](225-uusi014-tilakone.json). Lähde on `shared/storage-writes.ts`. Sama blob on A:ssa, #244:ssä ja B:ssä.

## Protokolla pseudokoodina

```text
ordered(key, op): Web Locks -jono avaimelle, odotus ≤ 5 s; ilman lukkoja op suoraan.
connect(): indexedDB.open(db, 2), aikaraja 2 s; versionchange sulkee yhteyden.
tx(visit): yksi readwrite-transaktio (strict), määräaika; visit saa tietueen ja voi kirjoittaa sen.

writeStored(key, storage, prepare, options):
  ordered(key):
    id = uuid; since = now
    repeat:
      r = tx(confirmVisit)            # tulos: { raw } tai WAIT
      if r == WAIT: sleep 25 ms       # vain perintötilassa, enintään bridge = 2 s
    try return publish()              # ≤ 3 tx-kierrosta
    except: return { mirror: odottaa, unread: true, raw: r.raw }

confirmVisit(S):
  L = storage.getItem(key)            # virhe -> L = ⊥
  if S.confirmed:
    base = S.confirmed.raw; floor = S.confirmed.revision
    if L ≠ ⊥ and class(L) ∈ {eriava, rikkinainen, tuntematon}: S.kept = keep(S.kept, L)
    S.known += { S.confirmed.revision, digest(base) } (+ predecessor)
  else:
    if L = ⊥: fail                    # lähtötila tuntematon
    (base, floor, ambiguous | WAIT) = legacyBase(S.last, S.intent, L, since)
  pred = digest(base) tai null
  if options.replace defined: require options.replace == pred else fail
  elif content(base) == tuntematon: fail
  rev = max(floor, rev(base), S.ambiguous.revision) + 1
  next = prepare(base, rev, id)       # undefined = ei muutosta
  if next undefined: put(S + uudet kept/ambiguous); return { raw: base }
  require stamp(next) == (rev, id)
  if content(base) ∈ {tuntematon, rikkinainen}: S.kept = keep(S.kept, base)
  if options.forget: S.kept = ∅; S.ambiguous = ∅
                                      # UUSI-01.5: ensin L = ⊥ -> fail; known += (vanha S.kept ∪ uusi kept) \ tuntemattomat
  put({ confirmed: { rev, id, raw: next, predecessor: pred, mirrored: false, digest: digest(next) },
        known, kept, ambiguous })     # last ja intent poistuvat

publishVisit(S):
  L = storage.getItem(key)
  if not S.confirmed: return summary(legacyBase(...))   # vain luku
  if L = ⊥: return lukuvirhe
  c = class(L)
  if c ∈ {eriava, rikkinainen, tuntematon} and digest(L) ∉ S.kept and not (forget and c ≠ tuntematon):
    put(S + keep(L)); return AGAIN    # talletus vahvistuu ennen korvausta
  if c == tuntematon and options.replace ≠ digest(L): return tuntematon
  if c ≠ ajantasainen: storage.setItem(key, S.confirmed.raw)   # virhe -> odottaa
  put(S.confirmed.mirrored = true); return ajantasainen

class(L):
  L == confirmed.raw            -> ajantasainen
  L == null                     -> puuttuu
  digest(L) ∈ known ∪ {predecessor}   -> vanhempi
  digest(L) ∈ kept              -> talletettu (tai tuntematon, jos kopion syy on tuntematon)
  JSON-objekti, versio ∈ versions -> eriava
  JSON-objekti, muu versio      -> tuntematon
  muu                           -> rikkinainen

keep(K, L) = (K ∪ {digest(L), L, syy, aika, rev}) viimeiset 3
known: viimeiset 16

legacyBase(last, intent, L, since):
  floor = max(last.rev, intent.rev, rev(L))
  if intent and stamp(L) == intent: return (L, floor)
  if intent:
    if now - since < 2 s: return WAIT
    ambiguous = { aie, intent.rev, intent.id, digest(L) }
  if not last or stamp(L) == last: return (L, floor, ambiguous)
  if last.raw and stamp(last.raw) == last: return (last.raw, floor, ambiguous; predecessor = last.predecessor)
  if now - since < 2 s: return WAIT
  ambiguous ?= { kuittaus, last.rev, last.id, digest(L) }; return (L, floor, ambiguous)

recoverStored(key)  = ordered(key): publish(versions)
forgetKept(key)     = ordered(key): tx(S.kept = ∅, S.ambiguous = ∅); publish
                      # UUSI-01.5: forgetKept(key, shown): S.kept -= shown.digests; S.ambiguous = ∅ vain, jos sama kuin shown.ambiguous
replaceMirror(key, d) = ordered(key): publish(replace = d)
```

Sovellukset:

- **Kitaraharjoittelija:** `versions = [1, 2, 3]`. Nollaus käyttää `forget: true`. Tuntemattoman tallenteen korvaus käyttää `replace`-arvoa. Jokainen muutos yrittää kirjoitusta uudelleen, eikä sovellus jää pysyvään lukutilaan.
- **Riffikaiku (A):** `versions = [1]`.
- **Riffikaiku-peli ja Riffiharjoitus (#244, B):** kumpikin avain erikseen, `versions = [1]`.

## Ehdotetut mallin oletukset

| Oletus | UUSI-01.4 |
| --- | --- |
| `uusi013_vieras_kirjoitus` | Vieras kirjoitus näkyy vain LocalStoragessa. H ei kirjoita tietokantaan, ja version 1 kirjoittajat on lukittu ulos. |
| Näkyvyysviive | Perintötilassa odotetaan enintään 2 s. Rajaton viive (N7) ei estä. Myöhemmin näkyvä vanha kirjoitus luokitellaan eriäväksi ja talletetaan. |
| Kaatuminen | IDB-transaktio on atominen ja strict. LocalStorage voi menettää kirjoituksia ennen levylle vientiä. |
| H:n tila | H kirjoittaa koko muistitilansa ilman leimoja. |
| Tiiviste | Arvon identiteetti. Törmäyksiä ei mallinneta. |

## Odotettu tulos mallin testitapauksille

Taulukko on ennuste mallin uudelle ajolle. Selainsarake kertoo, mikä on todennettu oikeilla bundleilla.

| Tapausperhe | UUSI-01.4:n odotettu käytös | Selainnäyttö |
| --- | --- | --- |
| C3-V1, C3-V1b (L1, L2) | H:n kirjoitus talletetaan eriävänä kopiona. Peili korjataan, ja tallennus jatkuu. | `koesta-peiliristiriita` v1-jalkeen, v1-ennen ja v1-ennen-peilia (Chromium, WebKit, Firefox); e2e L43-AUD-03 |
| C3-V2 (L1) | Kaatumisen jälkeen vanhempi oma peili tai puuttuva peili korjataan ilman kopiota. | v2-sigkill (Chromium), v2-hallittu-1/2/3 (kaikki selaimet); e2e 1/2/5 revisiota |
| C3-V3 (L1) | Orpo aie merkitään 2 s jälkeen epäselväksi, ja seuraava revisio ylittää aikeen. Avoin vanha välilehti lukitaan ulos. | v3-suljettu ja v3-auki; `koesta-keskeytys` legacy-intent; e2e C3-V3 |
| K3, K3b (L1, L2, E1) | Kuten C3-V3: aie ei estä pysyvästi. | samat |
| K4 (E1-P, E5, E6) | Vahvistettu tulos on tietokannassa. H:n peilikirjoitus talletetaan, eikä se korvaa vahvistettua sisältöä. | v1-skenaariot, H-nollaus |
| K4 (E1-H, E1-HV) | H:n omat tulokset eivät siirry vahvistettuun tilaan. Ne ovat vietävissä kopiona, kunnes uudemmat kopiot syrjäyttävät ne. H on protokollan ulkopuolella. | v1: kopio on täsmälleen H:n kirjoitus |
| K4b (E3) | H:n nollauksen jälkeinen kirjoitus ei palauta vahvistettua tilaa. Kopio sisältää nollausta edeltäviä tietoja, kunnes käyttäjä poistaa sen. | `koesta-peiliristiriita` h-nollaus |
| K1 (H, HV) | H:n keskinäinen tiedonmenetys on H:n ominaisuus. | ei muutosta |
| K0, K0b (L3) | Avauksen ja lukon aikarajat ovat ennallaan. | e2e UUSI-01, L43-AUD-05 |
| K2, K2b, K2c (UUSI-01-perintö) | Itseään vastaava `last.raw` on vahvistettu pohja. Ristiriitainen kuittaus ilman sisältöä merkitään 2 s jälkeen epäselväksi. UUSI-01-välilehti ei voi kirjoittaa versioon 2. | e2e L43-AUD-02 ja UUSI-01.2 |
| N1–N7 (UUSI-01.2-perintö) | Aie hyväksytään vain, jos revisio ja tunniste täsmäävät. Muuten se merkitään epäselväksi. Myöhään näkyvä kirjoitus talletetaan. | e2e C3-V3 |
| N8 (L2, S) | Kun vahvistettu sisältö on olemassa, lukuvirhe ei estä vahvistusta. Ensimmäinen kirjoitus ilman vahvistettua sisältöä hylätään turvallisesti, ja seuraava muutos onnistuu. | e2e N8 |
| P2-aie (E5) | Aietta ei poisteta iän perusteella. | e2e C3-V3 |
| P3-peili (E6) | Julkaisu käyttää transaktion uusinta vahvistettua arvoa. | `koesta-keskeytys` delayed-publication |
| P3-nollaus (E3) | Nollaus on vahvistettu muutos, joka poistaa myös kopiot. | `koesta-keskeytys`, v1 nollaus ja palautus |

## Tunnettu ero vaatimuksiin

E1-HV jää H:n osalta voimaan rajoituksena. H:n käyttäjälle onnistuneeksi ilmoitettu tulos ei siirry automaattisesti vahvistettuun tilaan, koska ristiriitaista sisältöä ei yhdistetä. Tulos säilyy vietävänä kopiona, ja käyttäjä näkee ilmoituksen.
