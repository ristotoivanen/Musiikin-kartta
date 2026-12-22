# #225 / L5.6 – lähdekoodimuutokset ja katselmointipaketti

**Ehdokas:** `55bcb010` haarassa `claude/225-l56-elinkaari` (vain paikallinen, ei pushattu). Pohja L5 `042f78f5`.
Muut tämän haaran commitit ovat dokumentaatiota ja QA-kokeita hakemistossa `docs/qa/225-l56-elinkaari/`.

```text
git diff 042f78f5 55bcb010 --stat
 assets/harjoittelija/app.js     | (build)
 assets/harjoittelija/app.js.map | (build)
 harjoittelija/chunkPlayer.ts    | ~290 riviä
 kitaraharjoittelija.html        | app.js?v= (build)
 tests/chunkPlayer.test.ts       | ~245 riviä
```

Muita lähdetiedostoja (SongJourney.tsx, bufferPlayer.ts, valjaat, e2e-testit) ei muutettu.

## 1. Mitä muuttui ja miksi

| Kohta (`chunkPlayer.ts`) | L5 | L5.6 | Peruste |
| --- | --- | --- | --- |
| `stopItem()` | `stop()` + välitön `disconnect()`, `slot.users--` heti | `stop()`; lähteet jäävät kytketyiksi; pala siirtyy `retiring`-joukkoon | L56-1: B 0/60 ended, natiivi 101/100 yksikköä pidätetty |
| `discardSources()` (L5.3:n kilpailu) | `stop()` + `disconnect()` kaikille | käynnistetyt: `stop()` + seuranta; käynnistämättömät: `disconnect()` | kuten yllä; käynnistämätöntä konteksti ei pidä |
| `finished()` | irrottaa kaikki kolme raitaa raidan 0 endedistä, `users--` | pala seurantaan; kukin raita irrotetaan omasta endedistään | raidat 1–2 voivat (esim. A1/A2-pudotuksen vuoksi) päättyä jaksoa myöhemmin kuin raita 0 |
| ended-kuuntelija | vain raidalla 0 | jokaisella raidalla (`sourceEnded`) | irrotus vasta lähteen omasta päättymisestä |
| allaspaikan vapautus | heti pysäytyksessä | `renderLeft()`: kaikki päättyneet, kello edennyt `lateLimit() + 128` kehystä palan lopusta, tai konteksti ei renderöi | puskuria ei täytetä uudelleen, ennen kuin renderöinti on varmasti nähnyt pysäytyksen |
| siivouksen ajoitus | synkroninen pysäytyksessä | ended-tapahtumat + oma 50 ms:n ajastin vain seurattavan ollessa + `statechange` | ei riipu soittoistunnon pumpusta; keskeytettynä ei ajastinta |
| puuttuva ended | ei käsittelyä (raidan 0 puuttuva ended pysäyttäisi istunnon etenemisen ja varaisi paikan) | 0,5 s kontekstin kellolla → irrotus + `ended-puuttuu`; soiva pala päätetään pumpussa | hallittu raja, ei seinäkelloa |
| resurssiraja | – | enintään 48 odottavaa lähdettä; ylimenevät → `elinkaari-pakotettu` | rajattu myös toistuvissa kelauksissa keskeytettynä |
| `dispose()` | irrottaa raitojen solmut heti | irrotus, kun seuranta on tyhjä tai konteksti suljettu | muuten graafi ei vetäisi pysäytettyjä lähteitä |
| osittainen alustus | `createSources`/`startSources` heittää → jo käynnistetty raita soi palan loppuun ilman omistajaa | `createSources` irrottaa luodut; `startOrRetire` pysäyttää käynnistetyt ja siirtää ne seurantaan | virhepolku ei jätä orpoa ääntä |
| `pump()`: ei paikkaa | `allas-taynna` | `allas-odottaa`, jos paikkoja pitävät seurannan varaukset (pumppaa uudelleen vapautuessa); muuten `allas-taynna` | erottaa lyhyen odotuksen todellisesta täyttymisestä |
| `lifecycle`-getteri | – | vain luku: odottavat palat, lähteet, varaukset, puutteet, pakotetut | mittaukset ja testit |

**Ennallaan:** ajastus (`schedule` laskee samat kehykset), myöhästymisraja ja kellon laji (L5.3), saumat, purku,
altaan koko (`POOL_SLOTS` 4), loop, `position()`, `audiblePosition()`, virtalataus ja kalibrointi.

## 2. Testimuutokset (`tests/chunkPlayer.test.ts`)

- **Testivaljas:** ajastimet ovat kartassa (pumppu ja elinkaari), `advance()` simuloi renderöinnin pysäytykset WebKitin
  tavalla (vain kytketty pysäytetty lähde päättyy), `settleStops()` siirtää kelloa 50 ms. Valinnainen `stateEvents`
  antaa kontekstille tilan ja statechange-tapahtuman.
- **Muutetut odotukset (tarkoituksellinen käytösmuutos):**
  - 5 testiä: peräkkäisten `play()`-kutsujen väliin `settleStops()` (käyttäjän toimintojen välissä kello etenee).
  - 3 testiä: "paikat vapautuvat" tarkistetaan vasta `settleStops()`-kutsun jälkeen; lisäksi tarkistetaan, että paikka
    on varattuna ennen sitä.
  - L5.3:n kilpailutesti: käynnistetty raita on pysäytetty ja yhä kytketty kuuntelijoineen; käynnistämättömät irti;
    renderöinnin jälkeen kaikki irti.
- **Uudet testit (11):** tauko ja irrotus endedistä; pumpusta riippumaton siivous; keskeytetty konteksti; puuttuva
  ended (seuranta ja soiva pala); vanhat lähteet eivät vaikuta uuteen istuntoon; dispose (avoin ja suljettu
  konteksti); osittainen alustus (`start()` ja `createBufferSource()`); `allas-odottaa` ja uudelleenpumppaus;
  resurssiraja.

## 3. Katselmointiohjeet riippumattomalle katselmoijalle

Tarkistettavat kysymykset:

1. Voiko jokin polku irrottaa käynnistetyn lähteen ennen sen ended-tapahtumaa muuten kuin `ended-puuttuu`- tai
   `elinkaari-pakotettu`-säännöllä? (`dropLive`, `sourceEnded`, `createSources`, `discardSources`)
2. Voiko allaspaikka täyttyä uudelleen (`fill` → `copyToChannel`), kun jokin sen puskuria lukeva lähde voi vielä
   renderöityä? (`renderLeft`, `releaseLease`, `freeSlot`)
3. Voiko vanhan istunnon lähteen ended muuttaa uuden istunnon tilaa? (`sourceEnded`: `item.done`, `session`)
4. Pysähtyykö elinkaaren ajastin aina, kun seurattavaa ei ole, ja käynnistyykö se uudelleen jatkossa?
   (`updateLifecycleTimer`, `onContextState`)
5. Onko `dispose()` turvallinen, jos konteksti suljetaan heti perään (sovelluksen `teardownD2`)?
6. Muuttaako mikään ajastuksen kehyksiä tai saumoja? (`schedule`: `spanUsed` = aiempi lauseke)

Tunnetut rajaukset ja jäännösriskit (ks. README, L56-5):

- `ended-puuttuu` voi kirjautua väärin, jos pääsäie on estynyt yli 0,5 s ja ajastin ehtii ennen jonossa olevia
  ended-tapahtumia (lähde on silloin jo päättynyt; irrotus ei vuoda). Vain diagnostiikkaan vaikuttava.
- Jos `onUnderrun`-takaisinkutsu heittäisi `schedule()`-metodissa luonnin ja käynnistyksen välissä, luodut
  käynnistämättömät lähteet jäisivät kytketyiksi (ennallaan L5:stä; sovelluksen takaisinkutsu ei heitä).
- Pakotettu irrotus (`elinkaari-pakotettu`) ja `ended-puuttuu` jättävät WebKit 26.0:ssa lähteen natiivisti pidätetyksi
  kuten L5; molemmat kirjataan ja ovat rajattuja.
- A1/A2 (H-GC) ei poistu (L56-4).
