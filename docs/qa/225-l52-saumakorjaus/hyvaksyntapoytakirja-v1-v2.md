# #225 / L5.2 – julkaisuehdokkaan hyväksyntäpöytäkirjan täydennys: V1/V2

Tämä on lisäys RC:n pöytäkirjaan `docs/qa/225-julkaisuehdokas/julkaisupoytakirja.md` (haara `release/2026-12`,
PR #233) ja D2-laitepöytäkirjaan `docs/qa/225-a-aanentoisto/laitetesti.md`. RC:tä ja Codexin haaroja ei muutettu
tässä tehtävässä. Integroija lisää rivit RC:hen, kun L5.2 sovitetaan yhteiseen integraatiopuuhun.

Kokeet tehdään lopullisella integroidulla julkaisuehdokkaalla. Kirjaa testaaja, päiväys, RC-commit ja Git-puu,
esikatseluosoite, laite, käyttöjärjestelmä, selainversio ja äänilaite. Käytä kuulokkeita, jotta lyhytkin katko kuuluu.
Merkitse jokainen rivi PASS, FAIL tai EI TESTATTU.

## Lisäys "Versio ja päätös" -taulukkoon

| Tarkistus | Merkintä |
| --- | --- |
| V1/V2-korjaus (L5.2) mukana testatussa puussa: `harjoittelija/chunkPlayer.ts` sisältää `PREPARE_SECONDS` | |
| L5- ja L5.2-saumatestit vihreinä testatulle puulle: Chromium, macOS-WebKit ja Firefox-portti | |
| V1/V2 iPhone/Safari ja Android/Chrome (rivit A14–A17) | EI TESTATTU |
| V1/V2 Firefox oikealla äänilaitteella (rivi F5) | EI TESTATTU |

## Lisäys D2-laitepöytäkirjan osaan A (iPhone ja Android, kuulokkeet)

Liukusäätimen askel on 0,1 s. Palarajat ovat 10 s:n välein (0:10, 0:20, 0:30 …). Aikanäyttö (`0:09 / 3:32`)
näyttää kokonaiset sekunnit.

| Koe | Tee näin | Hyväksy kun | iPhone | Android |
| --- | --- | --- | --- | --- |
| A14 ★ | Soita normaali versio. Paina Tauko, kun aikanäyttö vaihtuu 0:09:ksi, odota 2 s ja paina Soita. Toista kohdissa 0:19 ja 0:29. | Jatko alkaa samasta kohdasta. Kohdissa 0:10, 0:20 ja 0:30 ei kuulu katkoa, napsahdusta tai tuplaa. Raidat pysyvät tahdissa. Viive painalluksesta ääneen ei ole tavallista jatkoa selvästi pidempi. | | |
| A15 ★ | Kelaa soiton aikana liukusäätimellä mahdollisimman lähelle palarajan alapuolta (0:09, 0:19 tai 0:29), viisi kertaa eri rajoille. | Ääni jatkuu kelauskohdasta. Seuraava palaraja menee läpi ilman katkoa. Ei "Ladataan valittua kohtaa…" -ilmoitusta ladatussa kohdassa. | | |
| A16 ★ | Looppi päälle. Kelaa viimeiselle sekunnille (3:31), soita loopin sauman yli. Tee myös Tauko viimeisellä sekunnilla ja Soita. | Kappaleen alku jatkuu ilman aukkoa tai tuplaa. Jos Soita painetaan aivan lopussa, soitto alkaa alusta (nykyinen toiminta). | | |
| A17 ★ | Toista A14 akustisella versiolla ja kitara pois. | Kuten A14. | | |

## Lisäys osaan F (Firefox työpöydällä, oikea äänilaite)

| Koe | Tee näin | Hyväksy kun | Tulos |
| --- | --- | --- | --- |
| F5 ★ | Kohdista liukusäädin (Tab) ja kelaa nuolinäppäimillä 0,1 s:n askelin kohtaan 9,9 s soiton aikana. Kuuntele sauma 10 s. Toista kohdissa 19,9 ja 29,9 s sekä tauko ja jatko kuten A14. | Ei katkoa eikä napsahdusta saumassa (L5:n V1 kuului 10–21 ms:n katkona, V2 42–50 ms:n katkona). Kirjaa Firefoxin versio ja äänilaite. | |

## Mitä automaattitestit jo kattavat ja mitä eivät

- Kattavat Chromiumissa, macOS-WebKitissä ja Linux-Firefoxissa (PulseAudio):
  - ajastuksen ja palojen sisällön
  - saumojen renderöidyn äänen
  - V1:n ja V2:n deterministiset toistot
  - loopin rajan, kappaleen lopun, sovellusvaihdon, hitaan yhteyden ja verkkovirheen.
- Eivät kata:
  - oikean laitteen äänireittiä (kaiutin, kuulokkeet, Bluetooth)
  - iOS:n äänisessiota
  - Androidin Chromea
  - Firefoxia oikealla äänilaitteella
  - fyysisen puhelimen purkunopeutta.

  Purkunopeus on L5.2:n kynnyksen (1 s) peruste: fyysisellä iPhonella palan purku saa kestää enintään noin
  1 s ilman V2:ta kynnyksen yläpuolella.
- Fyysinen kuuntelukoe ratkaisee, kuuluuko saumassa katkoa. Simulaattorin ja emulaattorin tulos ei riitä.
