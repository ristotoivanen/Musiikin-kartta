# Äänentoiston fyysinen hyväksyntäkoe: iPhone ja Android (#225 A)

Tämä pöytäkirja korvaa julkaisuehdokkaan osalta #181:n ja #224:n erilliset laitetestit. Kokeet tekee omistaja oikeilla laitteilla.
Emulaatio, simulaattori tai vihreä CI ei täytä yhtään riviä. Rivi, jota ei ole tehty, on **EI TESTATTU**.

**Testattava versio:** julkaisuehdokkaan (RC) kiinnitetty Cloudflare-esikatselu, ei haaran liikkuva osoite.
Jos ehdokas muuttuu `harjoittelija/`-koodin, `functions/`-koodin tai äänitiedostojen osalta, osat A–D uusitaan.
Tämän PR:n esikatselussa voi tehdä esikokeen, mutta se ei korvaa RC:n koetta.

## Ennen kokeita

1. Avaa RC:n osoite Safarissa tai Chromessa: `/kitaraharjoittelija?kappale=yksi-sointu-kaksi-askelta-normaali`. Älä lisää muita parametreja.
2. Kylmät kokeet (merkitty ❄): poista sivuston tiedot tai käytä yksityistä ikkunaa.
3. Yksi koe kerrallaan. Kirjaa aika soittimesta ennen ja jälkeen, näkynyt viesti ja painallusten määrä.
4. Keskeytä ja kirjaa heti, jos välilehti latautuu itsestään, ääni särkyy, raita katoaa, raidat erkanevat tai ääni jää päälle poistuttua.
5. **Kellovahti (#225, SIM-225:n havainto A4):** jos viesti "Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen) …" näkyy missä
   tahansa kokeessa ilman lukitusta, sovellusvaihtoa, puhelua tai muuta keskeytystä, merkitse rivi FAIL. Kirjaa aika, edeltävä
   toimenpide (kelaus, tauko, lataus tai laitteen vaihto), äänireitti ja selain. CI:ssä vahti laukesi macOS-WebKitissä kuormitetulla
   virtuaalikoneella, kun äänikello pysähtyi aidosti vähintään 0,5 s. Oikealla laitteella sitä ei ole havaittu. Omistaja päättää,
   onko kyse laitteen aidosta pysähdyksestä vai vahdin liiasta herkkyydestä.

| Kirjaa | iPhone | Android |
| --- | --- | --- |
| Päiväys ja testaaja | | |
| RC commit / tree / esikatselun osoite | | |
| Malli ja käyttöjärjestelmä | | |
| Selain ja versio | | |
| Verkko (Wi-Fi / mobiilidata) | | |
| Ääni: kaiutin / langalliset / Bluetooth (malli) | | |

Merkitse jokaiselle riville **PASS / FAIL / EI TESTATTU**. ★ = pakollinen julkaisua varten molemmilla laitteilla.

## A. Toisto, miksaus, kelaus ja loop (kaiutin)

| Koe | Tee näin | Hyväksy kun | iPhone | Android |
| --- | --- | --- | --- | --- |
| A1 ★ ❄ | Soita normaali versio alusta. | Soitto alkaa ennen koko latausta, "Ladattu XX %" etenee, säestys, kitara ja laulu kuuluvat ja ovat tahdissa. | | |
| A2 ★ ❄ | Soita akustinen versio alusta. | Kitara kuuluu introssa, kolme raitaa tahdissa. | | |
| A3 ★ | Kitara pois/päälle ja laulu pois/päälle kolme kertaa soiton aikana. Äänenvoimakkuus 50 %, 0 %, 100 %. | Muut raidat eivät katkea tai nykäise. Säädin vaikuttaa kaikkiin. | | |
| A4 ★ ❄ | Paina Soita ja ota **latauksen aikana** kitara pois, voimakkuus 50 % ja looppi päälle. | Soitto alkaa näillä asetuksilla. | | |
| A5 ★ | Tauko ja jatko viisi kertaa. | Jatkuu samasta kohdasta, kaikki raidat yhtä aikaa, ei napsahdusta tai kaikua. | | |
| A6 ★ | Kelaa nopeasti kymmeneen eri kohtaan ja jää kuuntelemaan. | Soi vain viimeinen kohta, tahdissa. Sointunäyttö seuraa kuultua. | | |
| A7 ★ ❄ | Heti soiton alettua kelaa loppuun (lataamaton), odota "Ladataan valittua kohtaa…", kelaa takaisin alkuun. | Alku soi heti (noin 1 s). Ei jää hiljaiseksi. | | |
| A8 ★ | Looppi päälle, kelaa noin 5 s ennen loppua, kuuntele sauma kolme kertaa. Ota looppi pois juuri ennen loppua. | Sauma ilman aukkoa tai tuplaa. Looppi pois: kappale päättyy ja painike palaa muotoon Soita. | | |
| A9 ★ | Hyppää sointukartan osaan ja tahtiin soiton aikana. | Ääni ja korostus ovat samassa kohdassa. | | |
| A10 ★ | Vaihda versiota soiton ja latauksen aikana. | Vanha loppuu heti. Uusi odottaa Soita-painallusta ja alkaa alusta. | | |
| A11 | Lataa MP3 soiton aikana. | Tiedosto tallentuu, toisto jatkuu ennallaan. | | |
| A12 ★ | Soita koko kappale alusta loppuun kuunnellen. | Ei katkoja, hidastumista, särötystä tai raitojen eriytymistä. | | |
| A13 ★ | Poistu soittimesta ← Oppimispolut -painikkeella soiton aikana. | Ääni loppuu heti. | | |

## B. Lukitus, sovellusvaihto ja keskeytykset (kaiutin)

| Koe | Tee näin | Hyväksy kun | iPhone | Android |
| --- | --- | --- | --- | --- |
| B1 ★ | Soita 30 s, lukitse 10 s, avaa, paina Soita kerran. | Palatessa tauolla. Kaikki raidat jatkuvat samasta kohdasta noin 2 s:ssa. | | |
| B2 ★ | Sama 60 s lukituksella. | Kuten B1. Kirjaa palautusviesti. | | |
| B3 ★ | Seuraa B1–B2:ssa, eteneekö näyttö ilman ääntä. | Ei koskaan. Jos etenee: odota 2 s, kirjaa viesti ja paina Soita. Äänetön eteneminen ilman palautumista on FAIL. | | |
| B4 ★ | Lukituksen jälkeen kolme nopeaa Soita-painallusta. | Yksi toisto, ei kaikua. | | |
| B5 ★ ❄ | Lukitse 20 s, kun painikkeessa lukee **Peruuta lataus**. Avaa. | Toisto ei ala itsestään. Jos lataus on kesken, Peruuta lataus peruu sen. Seuraava Soita soittaa. | | |
| B6 ★ | Soita, lukitse 10 s, avaa, vaihda versio, Soita. | Vain uusi versio alusta. | | |
| B7 ★ | Siirry toiseen sovellukseen 20 s ja palaa, paina Soita. Toista kolmesti. | Yksi painallus palauttaa kohdan, raidat, mykistykset, voimakkuuden ja loopin. | | |
| B8 ★ | Kuten B7, mutta soita toisessa sovelluksessa ääntä (musiikki tai video). | Kuten B7. Päällekkäistä ääntä ei jää. | | |
| B9 ★ | Vastaanota puhelu (tai Siri / Assistant) soiton aikana, lopeta se, paina Soita. | Toisto pysähtyi. Yksi painallus palauttaa. | | |
| B10 | Aloita B7:n paluu ja lukitse heti uudelleen, kun Soita on painettu (viesti "Palautetaan ääntä…", jos näkyy). | Mitään ei ala soida lukittuna. | | |
| B11 ★ | Anna sivun olla taustalla 10 min, palaa, paina Soita. | Jatkuu tai lataa uudelleen samasta kohdasta, ei kaadu. | | |

## C. Äänireitit, äänetön tila ja verkko

| Koe | Tee näin | Hyväksy kun | iPhone | Android |
| --- | --- | --- | --- | --- |
| C1 ★ | Äänetön-kytkin päälle (iPhone) / media 0 % ja takaisin (Android). Soita. | iPhone: kappale kuuluu äänettömässä tilassa. Android: median voimakkuus toimii. | | |
| C2 ★ | Langalliset tai Bluetooth-kuulokkeet: toista A1, A5, A6. | Kuten kaiuttimella. Kirjaa, kuuluuko ensimmäinen sekunti. | | |
| C3 ★ ❄ | **Bluetooth, kylmä käynnistys:** yhdistä kuulokkeet, avaa sivu, paina Soita. Toista kolmesti. | Soitto alkaa. Viestit "Ääni pysähtyi", "Palautetaan ääntä…" tai "Ääntä ei saatu palautettua" ovat FAIL (kellovahti). | | |
| C4 ★ | Irrota kuulokkeet kesken soiton, paina Soita / Tauko. | Ei katoa pysyvästi. Yksi painallus palauttaa tai ääni siirtyy kaiuttimeen. | | |
| C5 ★ ❄ | Lentotila päälle, kun noin 30 % on ladattu. Odota. Lentotila pois, paina Soita. | Ladattu ääni soi, virhe on ymmärrettävä, jatko samasta kohdasta. | | |
| C6 ★ ❄ | Ensimmäinen käynnistys mobiilidatalla. | Alkaa kohtuullisessa ajassa, ei katkoja. Kirjaa aika Soita-painalluksesta ääneen. | | |
| C7 | Vaihda Wi-Fi → mobiilidata kesken latauksen. | Kuten C5. | | |
| C8 ★ | Avaa sama osoite parametrilla `&soitin=vanha`. Soita, tauko, kelaa, mykistä. | Varasoitin toimii (pienet tahdistuserot sallitaan). Ilman parametria palataan D2:een. | | |

## D. Muu äänentoisto ja käytettävyys

| Koe | Tee näin | Hyväksy kun | iPhone | Android |
| --- | --- | --- | --- | --- |
| D1 ★ | Skaalat: "Toista asteikkoa jatkuvasti". Siirry toiseen sovellukseen 20 s, palaa, käynnistä uudelleen. | Mallisoitto kuuluu. **Uusi koe:** kontekstin uusintaa ei ole toteutettu tähän osaan, joten kirjaa tulos tarkasti. | | |
| D2 ★ | Am-harjoitustausta: soita, kitara päälle/pois, kelaa, looppi. Sovellusvaihto ja uusi Soita. | Raidat soivat yhdessä, ääni palautuu. | | |
| D3 ★ | Kappaleesta suoraan skaaloihin ja takaisin. | Vain yksi asia soi kerrallaan. | | |
| D4 ★ | Vaakanäkymä: A1, A3, A6. | Säätimet käytettävissä, ei vaakavieritystä. | | |
| D5 ★ | VoiceOver / TalkBack: Soita, Tauko, versio, kelaus, mykistykset, latauksen ilmoitus, virheviesti. | Nimet ja tilat kuuluvat, toiminnot onnistuvat. | | |
| D6 | Teksti 200 % ja 320 px:n leveys. | Ei katkeavia säätimiä. | | |

## Oikea kitara

| Koe | Tee näin | Hyväksy kun | Tulos |
| --- | --- | --- | --- |
| E1 ★ | Vaimenna kitara ja soita mukana säkeistö ja kertosäe molemmista versioista. | Tempo, soinnut ja sointunäyttö vastaavat kuultua. Näyttö ei häiritsevästi jäljessä tai edellä. | |
| E2 | Sama Bluetooth-kuulokkeilla. | Kirjaa, kuinka paljon näyttö poikkeaa kuullusta. | |

## F. Firefox työpöydällä, oikea äänilaite

Tausta (#225 A2, 3.12.2026): Linux-CI:n näennäisellä äänilaitteella (PulseAudio null-sink) Firefox 142:n `resume()` kesti 2 064–2 066 ms,
kun D2:n palautus sallii 2 000 ms. Oikealla äänilaitteella viivettä ei ole mitattu. Tee koe Firefoxin uusimmalla versiolla macOS:llä ja
mahdollisuuksien mukaan Windowsilla tai Linuxilla. Kirjaa käyttöjärjestelmä, Firefoxin versio ja äänilaite.

| Koe | Tee näin | Hyväksy kun | Tulos |
| --- | --- | --- | --- |
| F1 ★ ❄ | Avaa kappalelinkki ja paina Soita. | Ääni alkaa ennen koko latausta, eikä viestiä "Ääni ei käynnistynyt" näy. | |
| F2 ★ | Mittaa samalla välilehdellä kehittäjätyökalujen konsolissa (Cmd/Ctrl+Alt+K) liitteen koodilla. | Jokainen `resumeMs` < 2 000 ja `etenee` vähintään 150. Kirjaa luvut. | |
| F3 ★ | Soita, tauko, kelaa, looppi, mykistykset (A3, A5, A6, A8). | Kuten A-osassa. | |
| F4 ★ | Soita, siirry toiseen välilehteen 20 s, palaa ja paina Soita. Vaihda sitten äänilaite (esim. kuulokkeet) kesken soiton, kuuntele painamatta mitään kaksi seuraavaa palarajaa (L5.4, ks. F6) ja paina Tauko ja Soita. | Toisto ei ala itsestään. Yksi painallus jatkaa samasta kohdasta. Jos näkyy "Ääntä ei saatu palautettua", seuraava painallus soittaa samasta kohdasta. Laitteen vaihdon jälkeisissä palarajoissa ei kuulu hyppyä, napsahdusta tai lyhyttä katkoa. Kirjaa viesti. | |

Liite F2 (ei ääntä: vahvistus 0):

```js
const c = new AudioContext(); await c.resume(); const g = c.createGain(); g.gain.value = 0;
const o = c.createOscillator(); o.connect(g); g.connect(c.destination); o.start();
const odota = ms => new Promise(r => setTimeout(r, ms)); const tulos = [];
for (let i = 0; i < 5; i++) { await odota(500); await c.suspend(); const t = performance.now(); await c.resume();
  const resumeMs = Math.round(performance.now() - t), k = c.currentTime; await odota(300);
  tulos.push({ resumeMs, etenee: Math.round((c.currentTime - k) * 1000) }); }
console.table(tulos); c.close();
```

## L5.4-lisäkokeet (#225)

Lisätty L5.4:n lopullisen regressiovarmennuksen perusteella (issuecomment-7500860642). Rivit A14–A17 ja F5 ovat L5.2:n
lisäpöytäkirjassa `docs/qa/225-l52-saumakorjaus/hyvaksyntapoytakirja-v1-v2.md`. Tunnisteet A1, A2 ja A4 viittaavat tässä osassa
SIM-225:n havaintoihin, eivät tämän pöytäkirjan riveihin. Käytä kuulokkeita. Palarajat ovat 10 s:n välein (0:10, 0:20 …).
Automaattinen näyttö ja tulkinta: `docs/qa/225-l54-valjas/README.md`.

| Koe | Laite ja selain | Tee näin | Hyväksy kun | Tulos |
| --- | --- | --- | --- | --- |
| A18 ★ | iPhone Safari. Android Chrome vertailuna. | **Renderöintipoikkeama A1/A2 (WebKit).** Looppi päälle, kelaa 3:25:een ja kuuntele loopin sauma ja kappaleen ensimmäiset 30 s kolmesti: kaikki raidat, laulu pois ja kitara pois. Kuuntele sitten palarajat 0:10–0:40 kylmällä avauksella mobiilidatalla. | Mikään raita ei katkea hetkeksi (noin 3 ms:n napsahdus tai aukko) eikä erkane muista palan loppuun asti. Kirjaa jokainen havainto: aika, versio, mykistykset, raita ja toistuuko. Ilmiö on harvinainen, joten PASS ei todista sen puuttumista. FAIL kirjataan issueen #225, eikä sitä ohiteta uusinnalla. | |
| C9 ★ | iPhone Safari ja Android Chrome. | **Äänilaitteen vaihto kesken soiton.** Soita kohdasta 0:05, kytke tai irrota kuulokkeet (langalliset tai Bluetooth) noin 0:12:ssa painamatta mitään ja kuuntele palarajat 0:20, 0:30 ja 0:40. Toista kolmesti. | Ääni jatkuu uudessa laitteessa tai pysähtyy hallitusti viestin kanssa, ja yksi painallus jatkaa samasta kohdasta. Palarajoissa ei kuulu hyppyä, napsahdusta tai lyhyttä katkoa (noin 3–8 ms). Kirjaa viesti. | |
| F6 ★ | Chrome tai Edge työpöydällä (macOS tai Windows). | **Kuten C9:** vaihda käyttöjärjestelmän äänilähtö (esim. kaiuttimista kuulokkeisiin) kesken soiton painamatta mitään, kuuntele kolme seuraavaa palarajaa ja paina sitten Tauko ja Soita. | Kuten C9. Kirjaa selaimen versio, käyttöjärjestelmä ja laitteet. | |

Miksi:
- **A18:** WebKit pudotti CI:ssä harvoin yhden raidan yhden 128 näytteen jakson (2,9 ms) kesken soiton, ja raita jäi saman verran
  jälkeen palan loppuun asti (A1, A2, A2-u1, A2-u2 ja A2-u3, noin 0,2 % WebKit-testeistä). Kaikki tapaukset syntyivät, kun seuraava
  pala valmistui lähellä saumaa (R1 tai hidas purku loopin rajalla); kaksi luupin alkupalassa ja yksi juuri ennen loopin saumaa.
  Neljä tapausta oli 44,1 kHz:n kontekstissa ja yksi (A2-u2) 48 kHz:n kontekstissa, jota tuotanto käyttää. Tuotannossa ilmiötä ei
  ole todennettu eikä poissuljettu.
- **C9 ja F6:** Chromiumissa renderöinnin keskeytys soiton aikana (`suspend()` ja `resume()`) jätti soivat palat N × 128 näytettä
  jälkeen ja leikkasi palan lopun (L5.4:n minimikoe). Sovellus ei keskeytä renderöintiä soiton aikana. Äänilaitteen vaihto voi
  aiheuttaa selaimen oman keskeytyksen; tätä ei ole todennettu laitteella.
- **Kellovahti:** ks. Ennen kokeita, kohta 5.

## Päätös

| | iPhone | Android |
| --- | --- | --- |
| Kaikki ★-rivit PASS | | |
| Kellovahdin viesti ilman keskeytystä (Ennen kokeita, kohta 5): ei havaittu / havaittu (rivi, aika) | | |
| Poikkeamat (rivi, havainto, aika) | | |
| Omistajan päätös ja päiväys | | |

**Hylkää heti (NO-GO):** raita katoaa, raidat erkanevat, ääni jää päälle, ääni ei palaudu, toisto alkaa itsestään, välilehti kaatuu tai latautuu uudelleen.
B3:n ja C3:n vian puuttuminen kirjataan havaintona. Yksi laite ei kata kaikkia iOS- ja Android-versioita.

## Julkaisun jälkeinen savukoe ja palautus

1. Tarkista, että tuotannon `kitaraharjoittelija.html` viittaa RC:n `app.js?v=`- ja `app.css?v=`-tunnisteisiin ja että tiedostojen tiiviste vastaa niitä.
2. Pyydä kaikista kuudesta raidasta `Range: bytes=100-199`: vastaus 206 ja täsmälleen 100 oikeaa tavua. Lataa molemmat kokonaiset MP3:t.
3. A1, A3, A5, A8, B1, B7 molemmilla laitteilla. Vanhan profiilin äänenvoimakkuus ja sointuvihjeet säilyvät.
4. Äänihäiriössä ohjaa väliaikaisesti osoitteeseen `?soitin=vanha` ja palauta julkaisu yhdellä revert-PR:llä. Selaintallennuksia ei tyhjennetä:
   avaimet ovat samat molemmissa soittimissa.
