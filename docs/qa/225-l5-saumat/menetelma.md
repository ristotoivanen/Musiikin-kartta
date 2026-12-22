# #225 / L5 – mittausmenetelmä, toleranssit ja poikkeamat auditoinnin ehdotuksesta

## Mitä testi mittaa (ei soittimen omia laskelmia)

| Mittaus | Lähde | Vertailukohta |
| --- | --- | --- |
| Ajastus | Luotain kääri `AudioBufferSourceNode`n `connect`/`start`/`stop` -kutsut: `when`, `offset`, `stop(when)`, välitön `stop()` ja kontekstin kello kutsuhetkellä. Raita tunnistetaan liitännästä `player.inputs`-tuloon. | Kokonaiset kehykset, kaikki kolme raitaa samaan kehykseen, sauma `F[k+1] = E[k]` (0 kehystä), soitettu sisältö kokonaisina MP3-näytteinä, ajastus vähintään 128 kehystä kellon edellä. |
| Palan sisältö | Kopio puskurista palan alusta ja lopusta (2052 näytettä, molemmat kanavat) heti `start`/`stop`-kutsussa, joten altaan uudelleenkäyttö ei vaikuta. | Saman MP3:n koko tiedoston purku erillisessä `OfflineAudioContext(2, 1, 48000)`:ssa. Ei soittimen `readRange`-purkua. Istunnon aloituskohta **haetaan** sisällöstä (lähin osuma ±3 ruudukkoa), saumat johdetaan `T[k+1] = T[k] + L[k]`. |
| Erottelukyky | Sama vertailu siirroksilla −1 ja +1 näytettä | Ainakin yhden raidan virheen on oltava ≥ 10 × toleranssi. Hiljainen ikkuna ei siis voi hyväksyä väärää kohtaa. |
| Renderöity ääni | AudioWorklet-rengasnauhuri (30 s) raitatuloissa (ennen tasoja). Oma kehyslaskuri ja jaksojen järjestysnumerot. | Istunnon alku ja jokaisen sauman ±1024 kehystä. Malli: ajastettujen puskurien lineaarinen interpolointi (`pos = o + (f − F)·48000/rate`), jos selaimen resamplaus kalibroituu lineaariseksi offline-kontekstissa (Chromium, WebKit, kaikki 48 kHz:llä). Muuten malli on saman selaimen `OfflineAudioContext`-renderöinti samoista paloista, samoilla `start`/`stop`-ajoilla ja samalla puskurisisällöllä (Firefox 44,1 kHz). |
| Toistokohta | `{context.currentTime, player.position(t)}` 50 ms:n välein | Monotoninen. Nopeus 1 ± 1e-3 ensimmäisen palan alettua. Soittimen kohta = sisällöstä haettu kohta ±1 kehys. |

## Toleranssit ja niiden mittausnäyttö

| Raja | Arvo | Mitattu ennen rajan asettamista |
| --- | --- | --- |
| Palan sisältö vs. koko purku | 1e-4 | macOS-Chromium ja -WebKit: 0 (bittitarkka) kohdissa 0–5 000 000 (2048 näytteen ikkunat, kaikki raidat). Linux-Chromium ja Firefox: 3,05e-5 = yksi 16-bittinen LSB saumassa 10 s (sama purkuero kuin B5:n tunnettu delta kohdassa 480000). Ensimmäinen raja 1e-5 hylkäsi tämän Linux-CI:ssä, joten raja nostettiin D2:n oman kalibroinnin bittitarkkuusehtoon (`mp3Layout.ts`, 1e-4 ≈ 3 LSB). Siirros ±1 näyte: 1,4e-4 … 1,2e-1; vaatimus ≥ 1e-3 (mitattu CI:ssä istuntojen aluissa ≥ 9,6e-3). |
| Renderöity vs. malli | 1e-6 | Lineaarinen malli: 48 kHz 0 (Chromium), ≤ 1,7e-14 (WebKit); 44,1 kHz ≤ 7,6e-9. Offline-malli (pakotettu kontrollina Chromiumissa ja WebKitissä 44,1 kHz): kaikki ikkunat ≤ 1e-6. Firefox 44,1 kHz: lineaarinen malli poikkeaa 0,004–0,012 (Speex), joten käytetään offline-mallia. |
| Toistokohdan nopeus | 1 ± 1e-3 | Auditoinnin ja `song-d2.spec.ts:163`:n raja. |
| Jatkokohta tauon jälkeen | ±1 ruudukko | Auditoinnin raja (48 kHz: 1 näyte, 44,1 kHz: 160 näytettä = 3,3 ms). |
| Kelauskohta | täsmälleen ruudukkoon pyöristetty kohde | Tiukempi kuin auditointi. Soittimen `play(at)` pyöristää lähimpään ruudukkoon. |

## Poikkeamat auditoinnin ehdotuksesta ja kontrollikokeet

1. **Kaava (a).** Auditoinnin kaava `round(when[k+1]·rate) == round(when[k]·rate) + length[k] − offsetFrames[k]` olettaa puskurin pituuden kontekstin kehyksinä. 44,1 kHz:llä puskuri on 48 kHz:n MP3-näytteitä (`length` 480 000 = 441 000 kehystä), ja kappaleen lopun pala on lyhyempi kuin allaspaikka. Testi mittaa siksi pysäytyksen (`stop`) ja soitetun sisällön kokonaisuutena:
   - `F[k+1] − E[k] = 0` kehystä
   - `L = (E − F)·48000/rate` on kokonaisluku
   - `o + L ≤ buffer.length`
   - sisältö jatkuu saumasta.

   Tiukkuus ei laske: `round()` ei saa piilottaa murto-osaa, koska ei-kokonainen kehys hylätään.
2. **(e) CDP-rajoitus ei myöhästytä palaa.** Kontrollikoe Chromiumissa (`latency 400 ms`, `190 kB/s`, välimuisti pois):

   | Rajoitus | Lataus saumassa | Odotus | Alivuoto |
   | --- | --- | --- | --- |
   | Juuri ennen saumaa (9,5 s) | 15 282 465 / 15 282 465 tavua jo ladattu ennen rajoitusta | ei | ei |
   | Alusta asti | toisto alkoi 6,9 s:ssa; saumassa 20,8 % (noin 44 s / raita) | ei | ei |

   D2 lataa raidat yhtenä virtana eikä tee palakohtaisia pyyntöjä. Paikallisesti virta on ladattu ennen saumaa, ja 190 kB/s on noin 2,6 × toistonopeus. Siksi testi käyttää sivun virtaporttia (`gateSeconds = 17,5`):
   - aloitussääntö (16 s) täyttyy
   - palan 10–20 s tavut (~20,1 s:iin asti) puuttuvat, kunnes portti avataan.

   Menettely toimii kaikissa selaimissa, ja CDP:tä ei tarvita.
3. **M-L5-4 ja (e).** Hidas purku (`decodeAudioData` valmistuu 0,7 s myöhässä) osoittaa ennakon mitoituksen deterministisesti. Lyhyt ennakko yksin ei verkossa tuota myöhästymistä, koska tavut ovat jo perillä (kohta 2).
4. **Kelaukset 9,95 ja 10,05 s** tehdään `player.seek()`-kutsulla, koska liukusäätimen askel on 0,1 s (selain pyöristää arvon). Muut kelaukset, tauot, jatkot ja raitakytkennät tehdään käyttöliittymästä. Kelaus ja ensimmäinen kohtanäyte tehdään samassa sivukutsussa, koska 9,95 s:n sauma tulee 0,1 s kelauksen jälkeen. Playwrightin edestakainen viive ohitti sen kerran 20 toistosta.
5. **Varasoitin ja Range.** `tools/playwright-server.py` (`SimpleHTTPRequestHandler`) ei tue Range-pyyntöjä. Chromium ei siksi voi kelata `<audio>`-raitaa: taustaraita jäi kohtaan 0, ja tahdistin kelasi muita raitoja takaisin noin 2 s:n välein. Tuotannon Pages Function tukee yhtä aluetta (206). Varasoitintesti palvelee siksi MP3:t `page.route`-reitillä Range-vastauksin. Sovellusta ja testipalvelinta ei muutettu.
6. **Chromiumin `currentFrame`.** AudioWorkletin `currentFrame` jäi mitatusti kerran edellisen jakson arvoon (c-9,95, 44,1 kHz, noin 1/5 toistoista). Jakso 24320 tallentui kohtaan 24192, ja kohta 24320 jäi tyhjäksi. Näyttö:
   - Virheellinen alue oli täsmälleen 2 × 128 kehystä.
   - Jakso vastasi mallia siirroksella +128.
   - Muu ikkuna oli bittitarkka.

   Ensin näkyi poikkeama 0,05–0,22, mutta se ei ollut soittimen vika. Nauhuri laskee nyt kehyksen itse (yksi `process()` = 128 kehystä). Se merkitsee jokaisen jakson järjestysnumerolla ja hylkää välin, josta jakso puuttuu. Korjauksen jälkeen 20/20 renderöintitarkistusta meni läpi.
7. **M-L5-2 (auditoinnin sanamuoto) on ekvivalentti mutantti.**
   - `segmentLength = floor(round(10·48000)/160)·160`: `480000/160 = 3000` tasan, joten `Math.round` = `Math.floor`.
   - Kappaleen pituus `10184328/160 = 63652,05` → sama tulos molemmilla.
   - Kontrolli: mutantin bundle oli eri (`1bc538aa…` vs. `6356e246…`), mutta kaikkien täysien palojen `L` ja kehyskesto olivat identtiset (480 000 näytettä; 44,1 kHz: 441 000 kehystä), ja 15/15 testiä meni läpi.

   Toimiva vastine on **M-L5-2b**: pyöristys kokonaisiin MP3-kehyksiin (1152) ruudukon (160) sijaan. Se on 48 kHz:llä harmiton, mutta 44,1 kHz:llä pala 480 384 näytettä = 441 352,8 kehystä.
8. **Jatko ja istunnon raja.** Jatkon painallus ja ensimmäinen kohtanäyte tehdään samassa sivukutsussa (sauma on vain noin 20 ms jatkokohdan jälkeen). Linux- ja macOS-CI:ssä Playwrightin viive ohitti sauman 7/90 ja 6/90 kertaa. Ennen istunnon ensimmäistä ajastusta soitin raportoi tauon pyöristämättömän kohdan. Jatko pyöristää sen ruudukkoon (esim. 9,98406 → 9,98333 s, ±1 ruudukko). Siksi monotonisuus ja kohtamalli tarkistetaan vasta näytteistä, jotka on otettu ajastuksen jälkeen. Sauman ylitys tunnistetaan kaikista näytteistä.
