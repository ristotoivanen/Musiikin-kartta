# #225 / L5 – D2-testien kattavuus ennen saumatestiä

Lähtöbeta `334d3a84468e7349adda7a02407e2a59bf7a8408` (puu `e95d155d`). Selvitys perustuu testien lähdekoodiin ja
ajoon tässä puussa (Chromium, macOS). Merkinnät: **K** = katettu oikeassa selaimessa, **Y** = katettu vain
yksikkötestissä väärennetyllä AudioContextilla, **O** = osittain, **–** = ei katettu.

| Ominaisuus | Tila | Mitä nykyiset testit todella todentavat | Mitä puuttui (L5) |
| --- | --- | --- | --- |
| Äänipalojen jatkuvuus | O | `song-d2.spec.ts:21` (B5, #213/#215): 48 kHz, kappaleen alusta soitettaessa sauma 10 s (pool-0 → pool-1) ja kappaleen lopun sauma loopin alkuun. Alun kehys = edellisen palan pysäytyskehys, kaikki raidat samaan kehykseen, palojen PCM bittitarkasti riippumatonta referenssiä vasten. Vitest `chunkPlayer.test.ts:173, 228, 412`: seuraava pala samaan kehykseen ja pysäytys palan loppukehykseen (väärennetty konteksti). | 20 s:n sauma, 44,1 kHz, saumat kelauksen, tauon, myöhästyneen palan ja raitakytkennän jälkeen. Todellinen renderöity ääni saumassa (B5 tarkistaa ajastusparametrit ja puskurin, ei selaimen toteutusta). |
| Näytetarkka ajoitus | O | B5: `when` ja `stop` kokonaisia 48 kHz:n kehyksiä. Vitest `:431`: 44,1 kHz:n ruudukko 160 ja kokonaiset kehysrajat väärennetyllä kontekstilla. | 44,1 kHz oikeassa selaimessa; ajastus kellon edellä (ei menneeseen); renderöinti ajastuksen mukaan. |
| 44,1 ja 48 kHz | O | `song-d2.spec.ts:163`: 44,1 kHz:n konteksti, `naytetaajuus-ero`-tapahtuma ja kohdan nopeus 1 ± 1e-3 välillä noin 0,5–2,5 s. Ei yhtään saumaa. Muut D2-testit 48 kHz. | Kaikki saumaväitteet 44,1 kHz:llä. |
| PCM-kohdistus | K (48 kHz) | B5/B6 (#213, #215): `readRange`, altaan palat ja loopin alku bittitarkasti itsenäisesti leikattuja MP3-referenssejä vasten. Dekooderiviive riippumattomasta ankkurista. Vain 48 kHz (kopio olettaa 48000). | Palan sisältö saumoissa 10 ja 20 s, kelausten ja jatkojen alku sisällöstä mitattuna. Säilytetään ennallaan. |
| Kelaus, tauko ja jatko | O | `song-d2.spec.ts:94, 133`: tauko ja jatko samasta kohdasta (±1e-3 s), kelaus 150 s:iin, loop ja nopeat kelaukset. `song-d2-lukitus`, `-sovellusvaihto`, `-tuotantovalmius`: jatko samasta kohdasta palautusten jälkeen. Vitest: tauko näytetarkka. | Kelaus ja tauko sauman lähellä (9,95 / 10,00 / 10,05 s, 9,98 s). Aloituksen sisältö mitattuna (nykyiset testit lukevat soittimen omaa `position()`-arvoa). |
| Verkkohäiriöt | O | B6 (CDP 150 ms, 190 kB/s): toisto alkaa ennen koko latausta, ei alivuotoa, PCM. `song-d2.spec.ts:237` latausnäyttö (CDP), `:281` katkennut vastaus latauksessa. `song-d2-tuotantovalmius`: sivun ohjaama virta, kelaus lataamattomaan kohtaan ja takaisin, yhteyden katkeaminen 150 s:n kelauksessa → virhe ja jatko. Vitest: odotus ja katkos. | Palan k+1 tavujen myöhästyminen ja verkkovirhe juuri sauman kohdalla. Kohta ei saa edetä hiljaa. Jatko saumasta sisällöltään jatkuvana. Hidas purku ennakon mitoituksen todisteena. |
| Ääniraitojen vaihto | O | `song-d2-kaytto.spec.ts:30`: kitaran ja laulun kytkentä on taso, uusia lähteitä ei käynnistetä, toisto jatkuu. Vitest `:279`. | Kytkentä sauman yli ja kaikkien raitojen jatkuvuus saumassa. |
| Varasoitin (`?soitin=vanha`) | O | `song-start-readiness.spec.ts` (kylmäkäynnistys ja tahdistus kiinnitetyllä `currentTime`-arvolla), `learning-paths`, `song-chords`, `song-download`, `song-volume-scales` käyttävät varasoitinta. `song-d2-tuotantovalmius.spec.ts:327` linkki varasoittimeen. | Toistokohdan eteneminen ajan funktiona. Huom: testipalvelin ei tue Range-pyyntöjä, joten Chromium ei voi kelata `<audio>`-raitaa (ks. README). |

**Selainkattavuus ennen L5:tä:** Chromium (beta-regressio, kaikki `tests/e2e`), macOS-WebKit (`d2-macos-webkit.yml`,
`song-*.spec.ts` paitsi kolme CDP-testiä). Linux-WebKit ei aja D2:ta (GStreamer ei kalibroidu). Firefoxin
beta-regressio ei aja äänitestejä (ei äänilaitetta).

Uusi `song-d2-saumat.spec.ts` ei kopioi näitä testejä. Se lisää puuttuvat saumaväitteet ja jättää B5:n
PCM-referenssit, B1–B6:n ja muut D2-testit muuttamattomiksi.
