# Työpaketti A (#225): kappalesoittimen ja äänentoiston tuotantovalmius

30.11.2026. Haara `claude/225-a-aanentoisto`, Draft-PR [#227](https://github.com/ristotoivanen/Musiikin-kartta/pull/227) betaan.
Commit- ja puutunnisteet sekä lopulliset CI-ajot ovat PR-kuvauksessa, koska ne syntyvät tämän tiedoston commitin jälkeen.

**Päätösehdotus:** tekninen GO betaan yhdistämisen katselmointiin ja fyysiseen hyväksyntäkokeeseen. **NO-GO tuotantoon**, kunnes omistaja on
ajanut [laitekokeen](laitetesti.md) julkaisuehdokkaalla. Fyysisiä kokeita, kuuntelua tai soittokoetta ei ole tehty.

## 1. Lähtötila

| | Tunniste |
| --- | --- |
| Beta | `2668ebe4bba7ce486eba7dbcbf34025d1e688d8f`, puu `3918a47f5b1ba2c813f19cb237f6f98cf5acf752` |
| Main | `68b8a772ac228371744e32b7fbc84c500b073687`, puu `d39540c7c5449b4541194a59d82b125136005966` |
| #224 | `bc400ee5832b64d41fab41c7089f100f5b73ed84` (main-pohjainen, Draft) |

Muuttumattomassa betassa ennen työtä: lint ja tyypit puhtaat, Vitest 836/836, build ei muuttanut tiedostoja, 10/10 MP3.

## 2. Korjatut viat

Jokainen toistettiin ensin testillä. **Beta** = vika `2668ebe4`:ssä, **#224** = vika `bc400ee5`:ssä.

| # | Vika ja vaikutus | Beta | #224 | Vakavuus |
| --- | --- | :-: | :-: | --- |
| 1 | Latauksen valmistuminen palautti aloitushetken mykistykset, voimakkuuden ja loopin | ● | – | vakava |
| 2 | Hylätyn kelauksen myöhäinen purkuvirhe pysäytti uuden toiston | ● | – | vakava |
| 3 | Suljetun kontekstin myöhäinen keskeytys merkitsi uuden kontekstin uusittavaksi | ● | – | vähäinen |
| 4 | Kelaus lataamattomaan kohtaan ja takaisin ladattuun jäi **äänettömäksi**, kunnes lataus ehti hylättyyn kohtaan. Sama tauon jälkeen | ● | ● | vakava |
| 5 | Odotustila "Ladataan valittua kohtaa…" katosi, kun hylätyn kohdan tavut saapuivat | ● | ● | vähäinen |
| 6 | Loop pois aivan lopussa (tai loopin alun purun aikana): soitin jäi pysyvästi tilaan "Tauko" ilman ääntä | ● | ● | vakava |
| 7 | Yhteys- tai purkuvirhe hukkasi kohdan: uusi Soita alkoi alusta | ● | ● | vakava |
| 8 | Latauksen aikana tehty kelaus ohitti myöhemmän kelauksen, kun soitto aloitettiin vasta taustakäynnin tai virheen jälkeen | ● | ● | vakava |
| 9 | Epäonnistunut äänen palautus ensimmäisen soiton alla hukkasi valitun kohdan | ● | ● | vakava |
| 10 | Sivun piiloutuminen äänen palautuksen aikana: **toisto alkoi itsestään piilotetulla sivulla** (AUDIO-1) | ● | ● | vakava |
| 11 | "Peruuta lataus" taustakäynnin jälkeen aloitti latauksen alusta | ● | ● | vakava |
| 12 | Ratkeamaton `resume()` jätti Soita-painalluksen ilman mitään palautetta | ● | ● | vakava |
| 13 | Versionvaihto jätti edellisen version taustakäyntiohjeen näkyviin | ● | ● | vähäinen |

1–3 ja diagnostiikan rajaus on poimittu #224:stä ilman sen bundlea tai muuta haaraa. Muut löytyivät tässä työssä.
**#224:n mahdollista erillistä main-julkaisua ei pidä tehdä ennen kuin 4–13 on arvioitu siihen.** Main ei sisällä D2:ta, joten viat eivät ole tuotannossa.

### Toteutus

- `chunkPlayer.ts`: puuttuvia tavuja odotetaan pumpun ja puskurialtaan ulkopuolella (`awaitBytes`), joten odotus ei estä uutta kelausta eikä varaa paikkoja.
  Vain odottanut istunto jatkaa tai kaatuu. Kappaleen loppu tarkistetaan myös silloin, kun lopetus päätetään (`endIfFinished`). Virhe säilyttää kohdan.
  Ajastus, palarajat, purku, allas ja tasot eivät muuttuneet.
- `SongJourney.tsx`: kohdan, peruutuksen ja piiloutumisen käsittely. `contextClock.ts`: `resumeContext` (4 s:n aikaraja).
- Bundle on käännetty betan lähteistä (`npm run build`). `app.js?v=fd8313c07280`.

## 3. Julkinen diagnostiikka ja testimekanismit

| Mekanismi | Ennen | Nyt |
| --- | --- | --- |
| `?diag=1` (paneeli: konteksti, verkko, tapahtumat) | kaikille | poistettu |
| `?valjas` → `window.__kappaleD1` | kaikille | poistettu. Koukku vain selainautomaatiossa (`navigator.webdriver`) |
| `?naytetaajuus=N` | kaikille, mikä tahansa luku | vain automaatiossa ja vain 44100 |
| Elinkaariloki (`lifecycle`) | aina muistissa | poistettu |
| `?soitin=vanha` | hyväksytty palautusvaihtoehto | säilyy, uusi testi virhepolusta varasoittimeen |
| `?lataus=koko` | palautusvaihtoehto | säilyy, uusi testi |
| `BufferSongPlayer` (D1) | ei bundlessa (puunravistus) | ennallaan |

Simulaattorin mittausvaljas (#185) tarvitsee jatkossa `navigator.webdriver = true` ennen sovelluksen latausta.

## 4. Linux-WebKit (#224:n epäonnistunut ajo 46276342411)

56 läpi, 39 kaatui. Juurisyyt eristettiin ilman sovellusta skripteillä [purku.mjs](purku.mjs), [vanha.mjs](vanha.mjs) ja [mykistys.mjs](mykistys.mjs)
(ajot [46491556594](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46491556594) ja [46492533138](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46492533138)).
**Yksikään 39:stä ei ole sovellusvika.**

| Kaatuneet | Juurisyy | Laji |
| --- | --- | --- |
| 36 D2-testiä | GStreamerin `decodeAudioData` ei poista kooderiviivettä ja täytettä: koko tiedosto 10 185 984 näytettä (8842 × 1152), muissa selaimissa 10 184 328. Raakakehysten purku on virheetön (ero Chromiumiin 0–1 LSB, sama 529 näytteen viive). Raaka- ja tiedostopurun ero on siksi −576 eikä kalibroinnilla ole kiintopistettä. D2 kieltäytyy arvaamasta ja tarjoaa varasoittimen, kuten on suunniteltu. Sama sekä mpg123- että FFmpeg-purkimella | ympäristö |
| `song-volume-scales:335` × 2 | Kelauksen jälkeen audioelementti jää tilaan `readyState` 2 ja `play()` ei ratkea 5 s:ssa, myös Range-palvelimella ja ilman Web Audiota | ympäristö |
| `song-download:75` phone | `createMediaElementSource` asettaa `element.muted = true` kaikille elementeille, myös ilman sovellusta | ympäristö |

Vertailu samasta MP3:sta: Chromium 529, Firefox 142 (Linux ja macOS) 529, macOS-WebKit 0, kaikki bittitarkkoja toleranssissa 1e-4.
Uusi Chromium-testi jäljittelee kohdistumatonta purkua ja varmistaa virheen ja varasoittimen linkin. WebKitGTK-selaimet (esim. GNOME Web) saavat varasoittimen.

Pysyvään Linux-WebKit-joukkoon ei lisätty D2-testejä, eikä yhteisiä konfiguraatioita muutettu. D2 ajetaan WebKitissä vain macOS:llä (tutkimushaara `qa/225-a-linux-webkit`).

## 5. Säilyneet korjaukset ja referenssit

| Kohde | Tarkistus |
| --- | --- |
| #219 (`52977c0b`, kaksoispainallus) | `harjoittelija/main.tsx` tavulleen betan mukainen, `practice.spec.ts` läpi |
| B5–B6 ja PCM-referenssi (#215) | `song-d2.spec.ts`, `fixtures/`, `docs/qa/d2-b5-b6-213/` muuttumatta. `reference.mjs` tuotti tavulleen saman JSONin. 16 mutaatiota, 32/32 hylättiin odotettuun väitteeseen |
| B1–B4 (#213, #216), #218 | tiedostoihin ei koskettu. Todennettu koko regressioajolla |
| #223 | työnkulkuja, CI-skriptejä, Playwright-konfiguraatioita ja `package.json`ia ei muutettu |
| Uusien korjausten mutaatiot | [mutaatiot.mjs](mutaatiot.mjs): 23 mutaatiota, kaikki 23 hylätään |

Ainoa muutettu vanha testi on `song-volume-scales.spec.ts`: testin valeraidat asetetaan valmiiksi ladatuiksi (poiminta #224:stä). WebKitissä kylmäkäynnistyksen
`play()`-kutsu laskettiin muuten mukaan (3/3 kaatui). Väitteet ovat ennallaan, ja kylmäkäynnistyksellä on oma testinsä.

## 6. Äänitiedostot, lataus, muisti ja tallennukset

- **Äänet:** kymmenen MP3:a ja Range-funktio ovat identtiset mainissa, betassa ja tässä haarassa (puutiiviste `eb9b4534950a`). Käyttöehdot: `assets/audio/AANITTEET-LISENSSI.md`.
- **Cloudflare-esikatselu:** [cloudflare.mjs](cloudflare.mjs) vertasi bundlen ja kaikki kymmenen MP3:a tavu tavulta. `Content-Length`, Range 206, If-None-Match 304, 416, vanhentunut If-Range 200 ja puuttuva tiedosto 404: kaikki oikein. 22 selainkoetta läpi oikeaa esikatselua vasten.
- **Rasitus** ([rasitus.mjs](rasitus.mjs), Chromium): 180 s yhtäjaksoista toistoa ilman alivuotoja, 6 loopin saumaa, 15 tauko–jatkoa, 10 versionvaihtoa, 20 nopeaa kelausta, 10 taustakäyntiä.
  Allas enintään 46 080 000 tavua, JS-keko 3,6–4,3 Mt, poistuttaessa 0 elävää lähdettä ja 11/11 kontekstia suljettu. Ei kerro iPhonen muistista.
- **Tallennukset:** main → ehdokas → main samalla profiililla: äänenvoimakkuus ja sointuvihjeet säilyivät molempiin suuntiin. Avaimet ennallaan.

## 7. Havainnot, joita ei korjattu

1. **Koko repo on julkisesti ladattavissa Cloudflaresta** (todennettu betasta 30.11.: `docs/`, `tests/`, `auditoinnit/`, `.github/`, `harjoittelija/*.tsx`, `AGENTS.md`, sourcemap: kaikki HTTP 200). Ei kuulu työpakettiin A (R2, julkaisuartefakti). Repo on julkinen, joten sisältö ei paljasta uutta, mutta se ei kuulu tuotantoon.
2. **Skaalojen mallisoitto** käyttää sivun yhteistä kontekstia, jota ei uusita sovellusvaihdon jälkeen. Kappalesoittimessa iPhone jäi samassa tilanteessa äänettömäksi (#182 B7). Ei todennettu laitteella: laitekokeen rivi D1.
3. **Mikrofoni ja äänisessio:** `audioSession.type = 'playback'` jää voimaan sivulataukseksi, ja WebKit hylkää silloin `getUserMedia`n (todennettu macOS-WebKitissä). Ei saavutettavissa nyt, koska mikrofoni avautuu vain `?tila=`-linkeistä. Kirjattu `harjoittelija/README.md`:hen.
4. **Kellovahti ja hitaasti käynnistyvä äänilaite** (Bluetooth): jos kello ei etene 250 ms:iin kontekstin käynnistyttyä, soitin yrittää palautusta. Ei todennettu: laitekokeen rivi C3.
5. `song-d2-sovellusvaihto.spec.ts:58` vertaa seinäkelloon sidottua kohtaa (raja 1,5 s) ja voi ylittyä hitaalla macOS-runnerilla, vaikka toisto alkaa täsmälleen oikeasta kohdasta (ks. §8). Rajaa ei muutettu.

## 8. Tarkistukset

| Tarkistus | Tulos |
| --- | --- |
| ESLint, TypeScript, build muuttamatta tiedostoja, MP3-tarkistus | läpi |
| Vitest | 846/846 (beta 836) |
| Chromium paikallisesti, soitin ja Kitaratreeni (desktop ja phone) | 271 läpi, 1 ennestään ohitettu |
| Uudet selainkokeet betalla ja #224:llä | vikakokeista kaatuu betassa 11/11 ja #224:ssä 8/11; ehdokkaassa kaikki läpi. Yksikkötason vikakokeista betassa 8/8 ja #224:ssä 6/8 |
| macOS-WebKit, CI | 118 läpi, 1 ohitettu, 1 aikaraja (havainto 5), ajo 46492533138. Sovellusvaihdon aloituskohta mitattiin erikseen: ero 0,000 s 9/9 betalla ja 9/9 ehdokkaalla |
| A + B (PR #226 `336f8fe4`) yhdistettynä | ei ristiriitoja, 846/846, build ei muuta tiedostoja, soittimen 91 selainkoetta läpi (1 ohitettu) |
| Pysyvä beta-regressio-CI | PR-kuvaus |
| iOS-simulaattori | **ei testattu**: laitelupa puuttui |
| Fyysinen iPhone, Android, kuuntelu, oikea kitara | **ei testattu**: [laitetesti.md](laitetesti.md) |

## 9. Jäännösriskit

- iOS:n todellinen lukitus, keskeytys, äänireitit, muistiraja ja kuuluva ääni tiedetään vasta laitekokeesta.
- Uusi konteksti taustakäynnin jälkeen hakee raidat selaimen välimuistista. Jos selain on poistanut ne, ladataan noin 15 Mt uudelleen, eikä offline-tilassa voi jatkaa.
- Jumittunut (ei katkennut) yhteys jää tilaan "Ladataan valittua kohtaa…". Tauko, kelaus ladattuun kohtaan ja versionvaihto toimivat, automaattista uusintayritystä ei ole.
- Yhteyden katketessa toisto pysähtyy, kun seuraavan palan tavuja tarvitaan (enintään 6 s ennen ladatun äänen loppua). Kohta säilyy.
- `?soitin=vanha` on vain varareitti: sen tunnetut tahdistusrajat iPhonella ovat ennallaan.

## 10. Omistajan päätökset

1. PR #227:n yhdistäminen betaan katselmoinnin jälkeen (yhdistettävissä #226:n kanssa kummassa järjestyksessä tahansa).
2. #224: suljetaanko julkaisuehdokkaan tieltä vai täydennetäänkö vioilla 4–13. Suositus: ei erillistä main-julkaisua.
3. Otetaanko D2:n macOS-WebKit-ajo pysyväksi työksi (#222). Nyt se on vain tutkimushaarassa. macOS-runnerin saatavuus vaihteli (ajo 46494309146 ei saanut runneria).
4. Fyysinen hyväksyntäkoe lopullisella julkaisuehdokkaalla.
