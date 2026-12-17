# Beta-regressio-CI: ajonäyttö, kokeet ja päätösehdotukset (#222)

Päiväys 29.11.2026. PR: [#223](https://github.com/ristotoivanen/Musiikin-kartta/pull/223) (Draft, ei yhdistämislupaa).

## 1. Tarkistuspisteet

| | Arvo |
| --- | --- |
| Lähtö-beta | `268596b8054aad724e837aa8a4c1660856e92bda` (#218 yhdistetty) |
| #218:n beta-koonti | [46243459230](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46243459230) success, 836/836 Vitest, 3 + 110 selaintestiä läpi, 16 ohitettu, ei bundle-committia |
| Main | `68b8a772ac228371744e32b7fbc84c500b073687`, koskematon |
| Tutkimushaara | `qa/222-linux-koe` (ei yhdistetä) |

Sovelluspohja kaikissa ajoissa on sama beta. PR muuttaa vain työnkulun, CI-skriptit, kaksi Playwright-konfiguraatiota,
dokumentaation ja Ensikeikan generoidun bundlen. Sovelluskoodia, testejä ja vanhoja työnkulkuja ei ole muutettu.

## 2. Ensikeikan build-poikkeama: syy

**Kyse ei ole Linux/macOS-erosta, vaan vanhentuneesta committoidusta bundlesta.**

1. Muuttamaton beta tuottaa Linuxissa (Node 22.23.5) ja macOS:llä (Node 22.19.0) tavulleen samat tiedostot: `assets/harjoittelija/*`,
   `assets/riffikaiku/*`, lisenssit, sourcemapit ja Ensikeikka (`index-Cpt4ndEs.js`, SHA-256 `8c7d5ba5c883…`).
   Linux: [46244080089](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46244080089), työ `build`.
2. Committoitu `index-DkcWymn9.js` on commitista `799e3ac5` (19.11.). Sama commit tuottaa macOS:llä edelleen täsmälleen tuon tiedoston,
   joten käännös on toistettava.
3. `ensikeikka/` → `harjoittelija/music.ts` → `assets/otelauta.js`. `301476ee` (#187, 24.11.) muutti `otelauta.js`:ää.
   Yksittäin vaihdettuna `music.ts` ei muuta tiivistettä (vain tyyppejä), `otelauta.js` tuottaa `index-Cpt4ndEs.js`:n.
4. Betan koonti rakentaa Ensikeikan mutta committaa vain `assets/harjoittelija/` ja `kitaraharjoittelija.html`, joten vanha bundle jäi.

**Vaikutus käyttäjälle:** minimoimattomien käännösten ero (84 riviä) on kokonaan otelauta-moduulin sisällä, CSS on sama. Ensikeikka käyttää
moduulista vain musiikkilaskentaa (`noteToMidi`, `CHORDS`, `midiToFreq`, `note`, `pc`, `spell`) eikä kutsu piirtofunktioita.

**Ratkaisu tässä PR:ssä:** erillinen commit `0cce077a`, jossa on vain generoitu bundle. Ilman sitä eheystyö olisi punainen jokaiselle PR:lle.
Poissulkua tai automaattista committia ei lisätty. Kaikki Ensikeikan testit ajetaan uudella bundlella (Chromium ja WebKit).

## 3. WebKit- ja Firefox-rajaus

Kaikki 42 testitiedostoa ajettiin ensin Linuxissa molemmilla selaimilla muuttamattomasta betasta
([46244080089](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46244080089)) ja epäselvät toistettiin 5–10 kertaa yhdellä ja kahdella workerilla
([46245525317](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46245525317)).

**WebKit: 28/42 tiedostoa, 972 testiä.** Mukana ovat kaikki aiemmin WebKitissä ajetut tiedostot ja lisäksi Soinnut, Kitara, Riffikaiku, Ensikeikka, kappaleen
soinnut ja käynnistys sekä oppimispolut. Joukossa ei ole otsikkosuodattimia. Yksi worker, koska kahdella kestot kaksinkertaistuvat ja
`soinnut-kokonaisuudet:1631` ylittää 30 s (yhdellä enintään 22,3 s, 60/60 läpi; kahdella 50/60).

Pois jätetyt 14 tiedostoa ajetaan Chromiumissa kokonaan. Muuttamattoman betan havainto WebKitissä Linuxilla:

| Tiedosto | Havainto | Laji |
| --- | --- | --- |
| `song-d2`, `-kaytto`, `-lukitus`, `-sovellusvaihto` | 40/42 kaatuu: osa testeistä vaatii Chromiumin CDP:n, muissa D2 ei käynnisty ("Soita kappale" jää näkyviin) | ympäristö; ei todiste iOS-viasta. Syytä ei tutkittu |
| `yhteensopivuus-117` | 3/6 kaatuu 30 s:n aikarajaan molemmissa projekteissa; kymmeniä sivulatauksia, äänisivut noin 3 s kukin | aikaraja |
| `aihesivut` | :128 kaksi aihetta aikarajaan, molemmat projektit | aikaraja, sama syy |
| `otelautaopas-beta` | :91 kestää työpöydällä 24–29,5 s yhdellä workerilla, kahdella 0/10 | aikaraja |
| `lukumerkinnat` | läpi, mutta 24 min testiaikaa | kesto |
| `responsive` | :164 4/5 kahdella workerilla, 5/5 yhdellä | ajoitus |
| `navigation` | **:246 phone 0/10**, muut läpi | toistuva selainero, ks. §8 |
| `visualizer` | **:347 toistuvasti punainen** (phone 0/10, desktop 4/10) | toistuva selainero, ks. §8 |
| `ensikeikka-toinen-ilta` | **:294 "Page crashed"** uudelleenlatauksessa, molemmat projektit | mahdollinen WebKit-vika, ks. §8 |
| `song-volume-scales`, `song-download` | :331 molemmat projektit, :75 phone | äänigraafin ajoitus, ei tutkittu |

**Firefox: 7/42 tiedostoa, 53 testiä, vain työpöytä.** Kirjallista Firefox-linjausta ei löytynyt: issuet, kommentit ja dokumentit mainitsevat Firefoxin vain
"ei testattu" -listoissa ja toivottavana lisänäyttönä (#133, PR #141). Siksi kevyt savutesti kattaa reitit, tallennuksen, vanhat osoitteet, vierityksen ja näppäimistön.
Koko sarjassa Firefoxilla kaatui 123/726, lähes kaikki siksi, että Linux-runnerilla ei ole äänilaitetta eikä AudioContextin kello etene.

## 4. Vihreät ajot

Kaikki ubuntu-24.04, Node 22.23.5, Playwright 1.56.1, 0 retryä, ensimmäinen yritys. Beta `268596b8`.

| Ajo | Käynnistin | Commit | Vitest | Chromium | WebKit | Firefox | Seinäkello | Runner-min |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: |
| [46246429513](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46246429513) | `pull_request` | `12ff16e7` (yhdistettynä betaan `de9566b8`) | 836/836 | 1402/0/50 | 881/0/31 | 48/0/5 | 12,3 min | 87,2 |
| [46246465034](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46246465034) | `workflow_dispatch` | `12ff16e7` | 836/836 | 1402/0/50 | 881/0/31 | 48/0/5 | 13,9 min | 85,0 |
| [46252338802](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46252338802) | `pull_request` | `33bc94d0` (yhdistettynä betaan `370a35c2`) | 836/836 | 1402/0/50 | 941/0/31 | 48/0/5 | 13,4 min | 91,8 |
| [46253463399](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46253463399) | `workflow_dispatch`, edellisen jälkeen | `33bc94d0` | 836/836 | 1402/0/50 | 941/0/31 | 48/0/5 | 22,6 min (pakettipeili, §6) | 137,0 |

Luvut: läpi / kaatunut / ohitettu. Kaksi ensimmäistä testasivat puun `57c77c56` (WebKit-luettelo 912), kaksi jälkimmäistä puun `b1811688` (WebKit 972). Chromium 1452 ja Firefox 53
testiä; kaikki täsmäsivät testiluetteloon. `33bc94d0`:n jälkeen on muuttunut vain apt-yhteysraja ja tämä dokumentti. **Lopullisen HEADin ajot on kirjattu PR-kuvaukseen**,
koska ne syntyvät vasta tämän tiedoston commitin jälkeen.

Chromiumin luvut (1402 läpi, 50 ohitettu) ovat samat kuin #219:n varmennetuissa ajoissa. Ohitettujen testien nimilista oli ajoissa identtinen.

## 5. Kokeet

Kokeet tehtiin väliaikaisina committeina tässä haarassa oikealla `pull_request`-käynnistimellä ja palautettiin heti.

| Koe | Commit → palautus | Ajo | Kaatuneet työt | Portti |
| --- | --- | --- | --- | --- |
| N1: generoitua `oppi/rytmi/index.html`:ää muokattu käsin | `9938ca34` → `4805e138` | [46247719505](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46247719505) | generointi, käännetyt tiedostot ja Vitest (`site.test.ts`); selaimet vihreitä | hylätty |
| N2: betan vanhentunut Ensikeikka-bundle takaisin | `84a4a63b` → `b072344e` | [46248806364](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46248806364) | vain käännetyt tiedostot | hylätty |
| N3: `savelverkko.spec.ts`:n odotus rikottu | `6c234eb2` → `84ca4a30` | [46249931197](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46249931197) | Chromium 2/4 ja 4/4, WebKit 3/6 ja 6/6, selainraportti; jäljet (trace) raportissa | hylätty |
| N3, kaatuneet työt uudelleen | – | [46249931197, yritys 2](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46249931197/attempts/2) | samat | hylätty, yhteenvedossa "Uusinta-ajo (yritys 2)" |
| C1: ajo peruutettu uudella pushilla | `428e0a76` | [46251941007](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46251941007) | Chromium, WebKit, Firefox ja raportti `cancelled` | **hylätty**, ei onnistunut |
| D1: vain dokumentaatiota (vertailupohjana edellinen commit) | `e7496ef1`, pohja `428e0a76` | [46252062731](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46252062731) | ei yhtään; bundlet, PDF ja selaimet ohitettu, Vitest, generaattorit ja linkit ajettu | läpi (kevyt polku), 1,3 min |

N2 osoittaa samalla, että muuttamaton beta olisi ollut punainen ilman §2:n generoitua committia. D1:ssä luokittelun pohja vaihdettiin väliaikaisesti
(PR:n oma ero sisältää aina työnkulun); luokitteluskriptiä ei muutettu. Kaikki koemuutokset on palautettu: `git diff 12ff16e7` näyttää vain §5:n korjaukset ja dokumentit.

**Kokeiden löytämät viat omassa CI:ssä, korjattu:** (1) käsin ajettu portti tuotti saman tarkistusnimen kuin PR-ajo; (2) N2:ssa ääniaineistojen eheysvaihe toisti buildin poikkeaman;
(3) N3:n Firefox-ajossa Playwright raportoi `musapelit-142.spec.ts`:n käännetyt rivinumerot, ja rivinumeroon perustuva vertailu hylkäsi ajetut testit. Avain on nyt projekti, tiedosto ja otsikkopolku;
korjattu vertailu antaa samasta aineistosta 53/53; (4) pakettipeilin häiriö venytti yhden ajon 22,6 minuuttiin.

Paikallisesti lisäksi: kooste hylkäsi kadonneen shardin, kesken jääneen ajon, retryn ja puuttuvan raportin. Skriptien yhdeksän mutaatiota kaatavat `ci.test.mjs`:n
(kaksi selvisi ensin, ja niille lisättiin testit).

## 6. Kesto ja kustannus

| | Seinäkello | Runner-minuutit |
| --- | ---: | ---: |
| Täysi ajo, tavallinen (kuusi ajoa) | 12,3–13,9 min | 85–92 |
| Täysi ajo, pakettipeili jumissa ([46253463399](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46253463399)) | 22,6 min | 137 |
| Kevyt dokumentaatiopolku | 1,3 min | 1,9 |
| Vanha #117 + #151 PR:ssä | 1,4 min | 4,8 |
| Vanha aihekohtainen täysi QA (esim. #178 [46147255469](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46147255469), #219 [46163860236](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46163860236)) | 24–29 min | 27–68 |
| Betan koonti | 8,2 min | 8,2 |

Tavoite alle 25 minuuttia täyttyy. Repo on julkinen, joten GitHubin vakiorunnerit eivät maksa. Todellinen raja on rinnakkaisuus: täysi ajo käyttää enimmillään 14 runneria yhtä aikaa,
ja kahden PR:n samanaikaiset ajot jonottavat. Artefaktit noin 14 Mt ajoa kohti, säilytys 14–30 päivää.

**Pakettipeili:** hitaassa ajossa `playwright install --with-deps` kesti kuudessa työssä 4,4–14,3 min, koska apt odotti 30 s jokaista pakettia tavoittamattomalta peililtä.
Testien kesto ei muuttunut. Työnkulku asettaa nyt aptille 5 s:n yhteysrajan ja kolme yritystä, jolloin sama häiriö maksaisi noin 2–3 min. Se on pakettien latauksen raja, ei testien.

**Shardaus:** Chromium 4 × 2 workeria (5,5–9,5 min/osa), WebKit 6 × 1 worker (6,3–12,1 min/osa). Yhdellä runnerilla Chromium veisi noin 26 min, joten jako on ehto tavoitteelle.
Osat eivät ole täysin tasan, koska Playwright jakaa testit määrän eikä keston mukaan.

## 7. Riskit ja rajat

- **Emulaatio ei ole laite.** Fyysinen iPhone, Android, kuuntelu ja oikea kitara ovat erillisiä hyväksyntäportteja. D2:n WebKit-käytöstä ei testata täällä lainkaan.
- **PR:n pitää sisältää käännetyt tiedostot.** Aiemmin riitti, että betan koonti committoi `assets/harjoittelija/`:n yhdistämisen jälkeen. Avoimet vanhat PR:t kaatuvat `bundlet`-työhön, kunnes ne käännetään uudelleen.
- **PR muuttaa omaa työnkulkuaan.** PR-ajo käyttää PR:n versiota työnkulusta ja skripteistä, joten portti ei suojaa tahalliselta heikentämiseltä. Katselmoi `.github/`- ja `tools/ci/`-muutokset käsin.
- **Beta liikkuu.** Ajo testaa PR:n yhdistettynä sen hetkiseen betaan. Betan muuttuessa vanha vihreä ajo ei uusiudu itsestään.
- **Uusinta-ajo on retry.** "Re-run failed jobs" voi vihertää portin. Se näkyy yhteenvedossa, mutta GitHub ei estä sitä.
- **Ulkoinen infrastruktuuri.** Pakettipeilin tai selainten latauspalvelun häiriö voi hidastaa tai kaataa ajon. Se näkyy punaisena, ei vihreänä.
- **Runnerin nopeus.** Tiukin testi on WebKit `soinnut-kokonaisuudet:1631` (phone, 1200 px): enintään 23,8 s / 30 s. Seuraavaksi tiukin 18,5 s. Noin 25 % hitaampi runner voi kaataa sen. Oikea korjaus on testin jakaminen omassa tehtävässään, ei aikarajan nosto.
- **Kohdehaaran vaihto** betaan ei käynnistä ajoa ilman uutta commitia tai PR:n avaamista uudelleen. `edited`-tapahtumaa ei käytetä, koska kuvauksen muokkaus peruuttaisi ajon.
- **Run workflow -painike** näkyy vasta, kun työnkulku on myös `main`-haarassa. `gh workflow run … --ref` toimi tässä PR:ssä ilman sitä.
- **Cloudflare Pages** tekee PR-haarasta esikatselun kuten ennenkin. Se ei kuulu tähän työnkulkuun.

## 8. Sivuhavainnot betasta (ei korjattu, ei piilotettu)

Samat ovat punaisia muuttamattomassa betassa, joten ne eivät johdu tästä PR:stä. Ne eivät ole tuttuja vikailmoituksia, eikä fyysistä laitetta ole kokeiltu.

1. **WebKit, puhelin:** selaimen Takaisin aiheesta etusivulle palauttaa fokuksen korttiin, mutta kortti jää näkymän ulkopuolelle (`navigation.spec.ts:246`).
2. **WebKit:** otelautaoppaan seiskasoinnuissa juurikielen valinta näyttää A-juurisen otteen, kun odotettiin E-juurista (`visualizer.spec.ts:347`, esim. "A♭m7 · A-juurinen ote"). Voi olla testin ajoitus.
3. **WebKit:** Ensikeikan `#harjoitus-3`-osoitteen uudelleenlataus kaatoi sivuprosessin kahdessa projektissa (`ensikeikka-toinen-ilta.spec.ts:294`).
4. **Firefox:** teoriaoppaassa Takaisin, uudelleenlataus ja Eteenpäin ei palaa osaan 1 (`navigation.spec.ts:435`, 0/20).

## 9. Päätösehdotukset omistajalle

1. **Yhdistäminen:** PR #223 betaan. Siitä alkaen jokainen betaan kohdistuva PR saa ajon.
2. **Pakollinen tarkistus:** ensin 1–2 viikkoa ei-pakollisena. Jos portti on sinä aikana vihreä muuttamattomalla sovelluksella, lisää `Beta-regressioportti` (lähde GitHub Actions) beta-sääntöön pakolliseksi. Älä vaadi yksittäisiä töitä: shardien määrä voi muuttua. Älä vaadi `Beta-regressioportti (käsin)` -tarkistusta.
3. **Betan koonti:** pidetään ennallaan. Myöhempi ehdotus: kun portti on pakollinen, koonnin commit- ja push-vaihe käy tarpeettomaksi, ja `contents: write` voidaan poistaa.
4. **Vanhojen työnkulkujen siivous erillisessä PR:ssä**, kun uusi portti on ollut käytössä: ensin kahdeksan, joiden PR on yhdistetty (`intervallimuisti-143`, `issue-116-stacked`, `issue-163`, `kitara-144`, `kitara-perusteet-116`, `musapelit-142`, `otelauta-ydinopinnot`, `ydinopinnot-draft`). Sointupajan kolme vasta, kun #191, #192 ja #194 on suljettu. #117-, #151- ja #164-työnkulut vasta, kun portti on pakollinen. Samalla voi poistaa viisi vanhaa webkit-konfiguraatiota. Poisto betasta ei poista työnkulkuja muilta haaroilta.
5. **§8:n havainnot:** päätä, avataanko niistä erilliset tehtävät.
