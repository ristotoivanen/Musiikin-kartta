# #225 L5.3 – R1:n mukautuva ajastus ja d-testin deterministinen regressiosuoja

**Draft-PR, ei yhdistetä.** Haara `claude/225-l53-r1-ajastus` on pinottu PR #245:n päälle (`880bf19c`).
- QA-ajot: haara `qa/225-l53-linux`, jota ei yhdistetä.
- Lopullinen HEAD ja tulokset: kohta *Lopullinen varmennus*.

Omistajan päätökset (#225):
- R1:n ehdollinen hyväksyntä on peruttu, ja R1-A toteutetaan.
- d-testi muutetaan menetelmään D, ja alkuperäinen taukopolku säilyy testinä d2.
- R1-testi hyväksytään Firefox-porttiin, kun testisarja ja muuttamattomat kontrollit läpäisevät.
- Yksittäisestä hyvin lyhyestä alivuodosta ilman verkko-odotusta ei näytetä ilmoitusta. Kaikki alivuodot kirjataan
  diagnostiikkaan.
- Merkittävästä tai toistuvasta katkoksesta näytetään hillitty, syytä vastaava tilailmoitus.
- F5 ja muut fyysiset kokeet ovat pakollisia.

| Tiedosto | Sisältö |
| --- | --- |
| [toteutus-ja-raja.md](toteutus-ja-raja.md) | Kellomittaukset, toteutus ja rajojen perustelut |
| `tests/e2e/song-d2-r1.spec.ts` | R1:n pysyvä regressiosuoja (18 testiä × 2 taajuutta) |
| `tests/e2e/song-d2-saumat.spec.ts` | d (menetelmä D) ja d2 (alkuperäinen taukopolku) |
| [skriptit/mutaatiot.mjs](skriptit/mutaatiot.mjs) | Mutaatiotyökalu: L5-, L5.2- ja L5.3-mutantit |
| [skriptit/yhteenveto-l53.py](skriptit/yhteenveto-l53.py) | CI-raporttien yhteenveto |
| [skriptit/simulaattori/](skriptit/simulaattori/) | iOS-simulaattorin skenaariot (Web Inspector, ks. L5.2:n LUEMINUT) |
| [simulaattori-tulokset.json](simulaattori-tulokset.json), [simulaattori-tulokset-2.json](simulaattori-tulokset-2.json) | iOS-simulaattorin tulokset |

## 1. Muutokset

**Soitin** (`harjoittelija/chunkPlayer.ts`):
- **Kellon laji mitataan, ei päätellä selaimesta.**
  - Suora kello muuttuu saman tehtävän aikana. Lisäksi mitataan renderöintipurske.
  - Tilannekuvakello muuttuu vain tehtävien välissä.
- **Suoran kellon raja:** max(256, purske + 2 × 128).
- **Tilannekuvakellon raja:** 256 + 3 × havaittu päivitysväli + kellon vanheneminen. Saumaa lähellä oleva jatkopala
  päätetään tuoreella kellolla.
- **Raitakohtainen tarkistus ennen jokaista `start()`-kutsua:** pala keskeytetään puhtaasti, joten mikään ei toistu
  eikä raitojen välille synny eroa.
- **Kappaleen lopun lyhyen palan perä nollataan.**
- Kaikki alivuodot kirjataan, ja käyttöliittymälle ilmoitetaan syy (`onUnderrun`).

Yksityiskohdat ovat tiedostossa [toteutus-ja-raja.md](toteutus-ja-raja.md).

**Käyttöliittymä** (`harjoittelija/SongJourney.tsx`): hillitty tilailmoitus (`role=status`, 6 s), kun katkos on
merkittävä tai toistuva:

| Tilanne | Ilmoitus |
| --- | --- |
| Laite ei ehtinyt valmistella ääntä: purku ≥ 250 ms myöhässä, tai 3 katkosta 20 s:ssa | "Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa." |
| Verkko: 3 katkosta 20 s:ssa | "Yhteys on hidas: toisto pysähtyy hetkittäin, kun kappaletta ladataan." |

Yksittäinen verkon aiheuttama katkos ei tuota toista ilmoitusta, koska "Ladataan valittua kohtaa…" näkyi jo
odotuksen aikana.

**Testit:**
- 15 uutta yksikkötestiä (Vitest 857 → 872).
- `song-d2-r1.spec.ts`.
- d/d2.
- Valjaan korjaukset (kohta 2).
- R1-testi Firefox-porttiin (`playwright.regressio-d2-firefox.config.ts` ja työnkulun polkurajaus).

**Ennallaan:**
- `LATE_FRAMES` alarajana, `LOOKAHEAD_SECONDS`, `START_LEAD_SECONDS`, `PREPARE_SECONDS`
- allas, esivalmistelu ja L5.2:n tuoreen aloituksen suojat
- varasoitin, H1–H4, tallennuskorjaukset ja julkaisusuojat.

## 2. Ensimmäisen CI-ajon löydökset ja korjaukset (47679219722, regressio 9/19 työtä)

Kaikki hylkäykset käytiin läpi mittausliitteistä. Jokaisen kohdalla on erotettu, onko kyse soittimen virheestä,
selainmoottorin renderöintierosta vai testivaljaan virheestä.

| Ryhmä | Havainto | Luokitus | Näyttö | Korjaus |
| --- | --- | --- | --- | --- |
| Chromium: alivuoto ilman havaittua aukkoa, viimeisen palan NaN, loopin kierto "taaksepäin" | Alivuotoihin liittyi `kilpailu: true`. Ensimmäinen versio pysäytti jo ajallaan alkaneen palan ja aloitti sen alusta, jolloin alku toistui | **Soittimen virhe** (L5.3:n ensimmäinen versio). Lisäksi valjas peitti toiston: keskeytetyn palan lähellä olevia näytteitä ei verrattu, ja ketju katkesi (NaN) | Palan ennakko oli `start()`-kutsussa 280–387 kehystä, mutta tarkistuksessa −17…−228. Toisen yrityksen pala alkoi samasta kohdasta | Raitakohtainen tarkistus ennen `start()`-kutsua, pysäytys ennen soittoa ja raja purskeen mukaan (kohta 3) |
| Sama ryhmä, laukaisija | Kello eteni 384 kehystä (8 ms) kolmen `start()`-kutsun aikana | **Testivaljaan virhe** | Luotain kopioi puskurin näytteet synkronisesti `start()`-kutsussa | Kopiot mikrotehtävään. Altaan paikka ei muutu ennen seuraavaa tehtävää |
| Suoran kellon renderöintipurske | Purske voi alkaa kesken `start()`-kutsujen. Raja 256 ei kata sitä | **Soittimen virhe** (myös #245:ssä) | Kellomittaus: Linux-Chromiumin purske 512. R1-tutkimuksen −160 kehyksen tapaus. Kilpailukoe: purske + 128 jätti iOS-simulaattorissa 97 kehystä | Raja purske + 2 × 128 |
| Firefox 44,1 kHz: kappaleen lopun ja loopin rajan viimeinen näyte (7,4e-4 ja 1,05e-3, sama joka ajossa) | Allaspaikan vanha data palan perässä näkyi uudelleennäytteistimen viimeisessä tulosnäytteessä | **Soittimen virhe** (pieni, olemassa D2:sta lähtien) | Vain viimeinen kehys, vain Firefox 44,1 kHz, vain kun allas oli täytetty muulla datalla, sama arvo kaikissa kuormissa | Palan perän nollaus (2048 näytettä). Mutantti M-L5.3-g tarkistaa |
| Pidätyksen esiehto (WebKit jank, Firefox phone jank, Chromium cpu4, kontrolli jank) | Purku valmistui luonnostaan tavoitehetken jälkeen | **Testivaljaan virhe**: sama koe lyhyemmällä ennakolla | Luotaimen ehto `target <= now` | Esiehto hyväksyy myös myöhästyneet purut. Pidätetyt ja myöhästyneet kirjataan |
| Mutaatio M-L5.3-0 "vihreä" | Käännös epäonnistui (tyyppivirhe), joten testejä ei ajettu | **Työkaluvirhe** | `build 2, 0/0` | Mutantti korjattu. Kaikki mutantit tyyppitarkistettiin |
| Muuttamaton kontrolli 24/32 ja 28/32 (Firefox) | Yllä mainitut Firefox 44,1 kHz:n loppunäyte ja esiehto | Kuten yllä | – | Kontrollit ajettiin uudelleen lopullisella puulla |
| Ennen/jälkeen 9/12 | WebKitissä vanha esiehto. Lisäksi sovelluksen kellovahti pysäytti soiton macOS-runnerilla ("Ääni pysähtyi"), ja mittausvaihe jäi ajamatta | **Valjas ja ympäristö** | Työt 146176092892/910/940 | Esiehto korjattu. Mittaus ajetaan aina |

Renderöidyn äänen hyväksyntävaatimusta (1e-6) ei heikennetty. Ainoa valjaan väljennys on osittain peruttu pala:
- **Ehto:** pala ei ole ajastusvirhe, jos jokainen käynnistetty raita pysäytettiin vähintään 128 kehystä ennen alkuaan.
- **Itsenäinen näyttö:** saumaikkunan renderöity ääni on täsmälleen malli (kohta 3).

Kellon marginaalia ei kasvatettu testien vuoksi. Suoran kellon raja johdetaan mitatusta purskeesta, ja tilannekuvan
kerroin on ennallaan.
