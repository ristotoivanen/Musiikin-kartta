# #225 / L5.5 – A1/A2: korjausehdotus ja vaikutusarvio

**Tila:** ehdotus. Mitään ei ole toteutettu, eikä tuotantokoodia ole muutettu. Ylävirran WebKit-raporttia ei ole
lähetetty: lähettäminen on ulospäin näkyvä toimi, ja siitä päättää omistaja. Raportin luonnos on tiedostossa
`webkit-raportti/README.md`. Juurisyyn näyttö on tiedostossa `README.md` (kohdat 5 ja 6.1).

## 1. Juurisyy lyhyesti

**Mekanismi:**

1. WebKitin roskienkeruu merkitsee jokaisen elävän AudioBufferSourceNode-kääreen.
2. Merkintä ajetaan vähintään kerran jokaisessa keruussa (`DOMGCOutputConstraint`), samanaikaisesti mutaattorin kanssa.
3. Merkitsijä ottaa lähteen prosessilukon (`JSAudioBufferSourceNode::visitAdditionalChildren`, mainissa
   `visitAdditionalChildrenInGCThread`).
4. Jos äänisäie renderöi lähdettä samalla hetkellä, sen `tryLock()` epäonnistuu
   (`AudioBufferSourceNode::process`, WebKit-7624.1.3 r. 110, main r. 139).
5. Lähde antaa yhden 128 kehyksen jakson nollaa, eikä sen lukukohta etene. Jos lukko on varattuna useamman jakson
   ajan, lähde menettää 128·m kehystä.

**Seuraukset:**

- Lähde jää yhtä paljon jälkeen, kunnes absoluuttinen `stop()` leikkaa sen lopusta saman määrän.
- Virhe on WebKitissä. Se syntyy ilman sovellusta (kokeet E1, E2 ja E3).
- Tapahtuma edellyttää, että lähteen kääre on roskienkeruun kannalta elossa. Kääreen pitää elossa JS-viite tai
  `ended`-kuuntelija. E3a:ssa tapahtumia oli 43, kun viite oli, 15 pelkällä kuuntelijalla ja 0 ilman kumpaakaan
  (p = 1,1·10⁻¹³ ennalta kirjatulla säännöllä).
- Lukon kilpailua ei havaittu suoraan. Mekanismi päätellään kokeesta ja lähdekoodista yhdessä.

## 2. Varsinainen korjaus: WebKit (ylävirta)

Sovellus ei voi korjata mekanismia. Ehdotetut WebKit-muutokset, joista mikä tahansa riittäisi:

1. **Merkitsijä ei ota prosessilukkoa.** `visitAdditionalChildren` tarvitsee vain puskurin osoittimen läpinäkymättömäksi
   juureksi. Osoitteen voi lukea lukotta: atominen viite tai erillinen pääsäikeen ja roskienkeruun lukko, jota
   äänisäie ei käytä.
2. **`process()` etenee myös kilpailutilanteessa.** Jos `tryLock()` epäonnistuu, lähde voisi silti päivittää
   ajastuksensa ja lukukohtansa (renderöidä hiljaisuutta etenemällä). Silloin pudotus olisi 128 kehyksen aukko ilman
   pysyvää jättämää.
   - Nykyinen kommentti ("We must be in the middle of changing buffers and were already outputting silence anyway")
     olettaa, että lukkoa pitää vain puskurin vaihto. Roskienkeruu rikkoo tämän oletuksen.

Bugiraportin luonnos on englanniksi tiedostossa `webkit-raportti/README.md`. Se on tarkoitettu WebKit Bugzillaan, ja
sen liitteenä on itsenäinen toistin `webkit-raportti/toistin.html`.

## 3. Sovelluksen lieventämisvaihtoehdot

| # | Vaihtoehto | Vaikutus riskiin | Kustannus ja regressioriski | Suositus |
| --- | --- | --- | --- | --- |
| S0 | Ei muutosta. Ilmiö dokumentoidaan tunnetuksi WebKit-virheeksi, ja portti pysyy ilman automaattista hyväksyntää. | Ei muutu: harvinainen, noin 3 ms:n pudotus ja 3 ms:n jättämä yhdessä raidassa palan loppuun asti. Tila, eteneminen ja tallennus eivät muutu. | Ei koodimuutoksia. | **Nyt** |
| S1 | Allokoinnin vähentäminen soiton aikana (soitin, käyttöliittymä). | Vähentää keruita ja siten tapahtumia. Ei poista ilmiötä. Suuruutta ei ole mitattu sovelluksessa. | Pieni tai keskisuuri, kohdekohtainen. | Valinnainen hygienia, ei L5:n ehto |
| S2 | Soivien lähteiden kääreitä ei pidetä saavutettavina. Ei JS-viitteitä `start()`-kutsun jälkeen, ei `ended`-kuuntelijoita. Pysäytys palakohtaisella GainNodella (`disconnect`). Palan loppu ajastimella tai muulla kuin AudioBufferSourceNode-solmulla. | E3a:n perusteella poistaisi mekanismin niiltä lähteiltä, joiden kääre ei ole elossa. Sovelluksessa tätä ei ole mitattu. | **Soittimen rakennemuutos:** ajastus, pysäytys, kelaus ja palan loppu. Koko D2-saumasarja, fyysiset kokeet ja tauon jälkeen hiljaa soivien lähteiden CPU-kustannus. Tämä on ääniarkkitehtuurin kehityskierros, eikä se kuulu tähän tehtävään. | Vain, jos fyysiset kokeet osoittavat kuuluvan haitan. Turvallisuus arvioidaan erillisessä QA-prototyypissä, joka raportoidaan erikseen. |
| S3 | Muu soitintekniikka WebKitissä (esim. AudioWorklet tai mediaelementti). | Poistaa tämän mekanismin, mutta tuo omat riskinsä. | Suuri. | Ei suositella |

## 4. Vaikutusarvio L5-integraatiolle

- A1/A2 ei ole L5:n regressio. Sama mekanismi koskee jokaista AudioBufferSourceNode-soitinta, jonka lähteiden kääreet
  ovat elossa soiton aikana (JS-viite tai `ended`-kuuntelija). Tämä koskee myös betan nykyistä `ChunkSongPlayer`ia.
- L5-ehdokkaan koodiin ei tarvita muutosta tämän ilmiön vuoksi.
- Tarvittavat korjaukset ovat dokumentaatio- ja menettelykorjauksia, ks. `README.md`, kohta 9.
