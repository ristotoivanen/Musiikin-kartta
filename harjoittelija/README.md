# Harjoittelijan kehittäjälle

Harjoittelija on React-saareke staattisessa HTML-sivustossa. Selain tarvitsee
ainoastaan `kitaraharjoittelija.html`-sivun, `assets/otelauta.css`:n ja buildatun
`assets/harjoittelija/`-hakemiston. Koodissa ei ole palvelinrajapintoja, tunnuksia,
analytiikkaa, CDN-riippuvuuksia tai service workeriä. Julkaisualusta (Cloudflare Pages)
lisää sivuille oman Web Analytics -skriptinsä; se ei ole tässä repossa.

Ajantasainen tilanne, testitulokset, rajoitukset ja oikealla kitaralla tehtävät
hyväksyntätestit: [`../reviews/kitaraharjoittelija-auditointi.md`](../reviews/kitaraharjoittelija-auditointi.md).

**Seuraavan vaiheen suunnitelma (ei vielä toteutettu):**
[Beta-pilotit: Wayfaring Stranger, Ukko Nooa ja oma siirtymämelodia](suunnitelmat/melodiset-pilotit-2026-11.md) ·
[Melodiapohjaiset oppimispolut pentatonisille ja moodeille](suunnitelmat/melodinen-oppimispolku.md)
sekä [tekijänoikeuksiltaan arvioidut sävelmäehdokkaat ja omien melodioiden vaihtoehto](suunnitelmat/savelmaehdokkaat.md).
Lyhyistä musiikillisista pätkistä rakennetaan pidempi harjoitus **ennen improvisointia**;
improvisaatio pysyy polun viimeisenä vaiheena.

## Skaalat ja moodit: erilliset oppimispolut (kehitysvaihe)

Skaalat ja moodit -kortin jälkeen valitaan **Pentatoniset** tai **Moodit**.
Pentatoniset avaa aiemman A-mollipentatonisen harjoituksen, eikä sen
`musiikin-kartta:skaalapolku:*`-etenemistietoja muuteta.

`ScaleTracks.tsx` tarjoaa polkuvalinnan, `ModeJourney.tsx` moodiharjoitukset
ja `modeData.ts` musiikilliset mallit. Moodien ensimmäinen versio sisältää
**C-joonisen (Ionian)** ja **A-aiolisen (Aeolian)**. Molemmissa opetellaan
ensin vain yksi oktaavi. Harjoitukset ovat: kuuntelu ja kotisävel,
sormitus, muistiharjoitus, C-/A-sävelkeskusten kuunteluvertailu ja
improvisointi yksinkertaisen syntetisoidun duuri-/molli-sointupulssin päälle.
Sointupulssi ei ole oikea MP3-kitaraharjoitustausta. Kuunteluvertailu
testaa, kumpaan toonikaan fraasi päättyy, ei seitsemän moodin tunnistusta.
Sävelkeskus opitaan myös saman seitsemän sävelluokan avulla eri
pohjasävelillä. Lisäksi A-aiolinen avautuu vasta C-joonisen jälkeen.

Moodin kuuntelu-, sormitus- ja muistivaiheessa **Soita asteikko kerran**
soittaa yhden oktaavin ylös ja alas sekä päättyy alimpaan toonikaan.
Toisto ei ala uudestaan automaattisesti. Painikkeella voi pysäyttää
kesken ja käynnistää alusta; otelauta korostaa soivan sävelen
myös kertatoiston aikana. Erillinen mallifraasi on poistettu näistä
kolmesta vaiheesta. Sävelkeskusten vertailuharjoituksen lyhyet
C-/A-päätösfraasit ovat edelleen käytössä omana kuuntelutehtävänään.

Moodi tallentuu omaan `musiikin-kartta:moodipolku:<id>:v1`-avaimeen.
Käyttäjä kuittaa harjoituksen itse; mikrofonia ei käytetä. Seuraava moodi
on suunniteltu A-dooriseksi, jonka F♯ eroaa aiolisen F:stä.
Muut viisi moodia, muut positiot ja oikeat taustanauhoitukset ovat
jatkokehitystä. Älä esittele nykyistä versiota kaikkien seitsemän moodin
valmiina oppimispolkuna.

## Oppimispolut (ensimmäinen toteutus)

Kitaraharjoittelijan etusivu näyttää nykyisin neljä valintaa:
**Sävelkorva ja otelauta**, **Skaalat ja moodit**,
**Soinnut ja musiikin rakenne** sekä **Kappaleharjoittelu**.
Vanha harjoitusvalikko ei näy etusivulla, mutta
oppaan suorat `?tila=...`-linkit avaavat vanhan moottorin kuten ennenkin;
`?vanha=1` avaa vanhan näkymän säilyttäen tallennetun harjoituslajin.

`LearningPaths.tsx` sisältää neljän polun kortit. `ScaleJourney.tsx`
on ohjatun oppimisjärjestelmän ensimmäinen kokonainen käyttöliittymäsiivu:
A-mollipentatonisen ensimmäinen positio, Web Audio -mallisävelet,
sormituskuvio, vihjeiden vähentäminen ja käyttäjän toimittamat kaksi
Am-vamp-ääniraitaa (tausta ilman sähkökitaraa ja erillinen kitararaita).
Äänitiedostot asennetaan erikseen, ks. [audiohakemisto](../assets/audio/harjoittelija/README.md).
Mallifraasi on syntetisoitu, ei äänitetty kitarasoolo.

**Kuuntele ja tutustu**, **Soita ylös ja alas** ja **Soita muistista**
tarjoavat saman jatkuvan asteikkotoiston. Web Audio ajastaa sävelet
ennakkoon eikä jätä ylimääräistä taukoa kierrosrajalle. Äänentoisto
päättyy pysäytykseen, vaiheenvaihtoon, sivulta poistumiseen tai
välilehden piilottamiseen. Kuuntelu- ja sormitusvaiheessa juuri soiva
sävel korostuu otelaudalla, mutta muistiharjoituksessa mallisävelet
pysyvät piilossa. Mikrofoni- tai verkkoyhteyttä ei tarvita asteikon
mallisoittoon.

**Improvisoi taustan päälle** käyttää uutta BackingTrackMixer-komponenttia:
käyttäjälle näkyy yksi soitin ja huomaamaton Kitara kuuluu -valinta. Sähkökitara
on oletuksena pois päältä ja pysäytettynä. Kitaran voi lisätä tai poistaa
kesken toiston (ks. Raitojen tahdistus). Kesto on
molemmissa 3:59,760 ja aikakohdat pidetään lähellä toisiaan vertaamalla
raitojen toistokohtaa. Tämä on HTMLMediaElement-synkronointi, ei
näytetarkka audiomiksaus. Äänitiedostot ovat hakemistossa
`assets/audio/harjoittelija/`.
Muistivaiheessa otelautamerkinnät ovat aluksi kokonaan piilossa. Käyttäjä voi
näyttää ja piilottaa pelkät A-pohjasävelet; koko kuvio näkyy vain palaamalla
edelliseen sormituksen opetteluvaiheeseen. Vihjeet nollautuvat vaiheenvaihdossa.
Improvisaatioharjoituksessa (4/4) on kolmen vaihtoehdon valinta:
**Vain pohjasävelet** (oletus, A-sävelet), **Koko pentatoninen** (position 1
sävelet A, C, D, E ja G kaikilla kuudella kielellä, A korostettuna) ja
**Ei sävelvihjeitä**. Merkinnät lasketaan samasta `music.fingeringBoxes`-boksista
kuin muissa vaiheissa, eikä valinta vaikuta taustaan tai mallifraasiin. Valinta
palaa oletukseen vaiheenvaihdossa.
Asteikkopolulla ei enää ole linkkiä vanhaan asteikon sävelharjoitukseen. Vanha
moottori, sen asetukset ja tallennetut tulokset säilyvät, ja oppaan
`?tila=scale`-linkit sekä `?vanha=1` avaavat sen edelleen.
Muistiharjoituksessa käyttäjä voi säätää asteikkoloopin tempoa 5 BPM:n askelin
välillä 40–140 BPM (oletus 75 BPM, yksi sävel per isku). Nopeutta voi muuttaa myös
toiston aikana ilman uudelleenkäynnistystä. Äänikelloon jo ajastetut sävelet
soivat ensin loppuun, minkä jälkeen uusi tempo kuuluu. Valinta tallentuu
erilliseen `musiikin-kartta:skaalapolku:tempo:v1`-avaimeen. Temponsäätö ei
muuta mallifraasin eikä oppaan harjoitustaustan nopeutta.


Eteneminen tallentuu omaan avaimensa
`musiikin-kartta:skaalapolku:v1`, eikä muuta vanhaa
`musiikin-kartta:harjoittelu`-tietomallia.
Harjoitusvaiheen suoritus on **käyttäjän itsearvio**, ei mitattu soittotulos.
A-mollipentatonisen positiot 1–3 sekä positioiden 1 ja 2 yhdistäminen
ovat erillisiä ohjattuja harjoituksia. Kolmas positio (nauhat 9–13) avautuu,
kun yhdistämisharjoitus on kirjattu suoritetuksi. Kunkin position eteneminen
tallentuu omaan paikalliseen avaimeensa; yhdistämisharjoitus käyttää
`musiikin-kartta:skaalapolku:bridge-1-2:v1`-avainta. Aiemmat tiedot säilyvät
position vaihdossa. Harjoittelija ei mittaa soittoa automaattisesti.

**Sävelkorva ja otelauta** -polun ensimmäinen harjoitus
(`NoteJourney.tsx`) on **Etsi sävelet otelaudalta**.
Se alkaa C-sävelestä ja käy seitsemän luonnollista sävelnimeä läpi
nauhoilla 0–5. Käyttäjän on löydettävä kaikki kunkin sävelnimen
sijainnit: valitut oikeat kohdat jäävät näkyviin, ja tarvittaessa
voi pyytää yhden vihjepaikan. Äänentoistoa ei käytetä.
`Jatka automaattisesti` on oletuksena pois päältä. Sen ollessa päällä
harjoitus näyttää kaikkien sijaintien löytymisestä palautteen 1,2 sekunnin
ajan ja siirtyy sitten seuraavaan säveleen tai viimeisen jälkeen
yhteenvetoon. Ajastin perutaan, jos valinta otetaan pois tai näkymä suljetaan.
Kun automatiikka on pois, jatketaan erillisellä painikkeella.
Myöhemmät kuuntelu- ja korvakuulotehtävät lisätään erillisinä vaiheina;
vanha `Kuule ja toista` säilyy vanhojen URL-linkkien ja
laajennetun harjoitusvalikon kautta käytettävänä.

Yhteisen `Board.tsx`-otelautaruudukon ylin kieli on ohut e
(1. kieli), alin paksu E (6. kieli). Kielten nimet näytetään
riveittäin ja piirretyt kielet paksunevat alaspäin.

**Soinnut ja musiikin rakenne** -polun ensimmäinen harjoitus
(`ChordJourney.tsx`) on **Tunnista avoin sointu**. Oletuksena
tunnistettavina ovat C, G, D ja Em. Käyttäjä voi valita seitsemän soinnun
version, jolloin mukana ovat lisäksi Am, E ja A. Otelautakartta näyttää
yhden tavallisen avoimen sointuotteen kerrallaan, vapaat kielet (○),
painetut nauhat (●) ja mykistetyt kielet (×). Soinnun nimeä ei paljasteta
ennen oikeaa valintaa. Jokaisen kierroksen järjestys arvotaan, jokainen
sointu kysytään kerran, ja lopuksi näytetään yhteenveto. Vaikeustason
vaihtaminen aloittaa kierroksen alusta.

Vanha `Sointusävelet`-harjoitus pysyy edelleen käytettävissä
`?tila=chord`-linkillä ja vanhan harjoitusvalikon kautta.
Vanha harjoituspolku avataan myös `?vanha=1`-parametrilla,
ja `?tila=repeat` avaa edelleen vanhan kuunteluharjoituksen.

## Kappaleharjoittelun mallikappale

Neljäntenä oppimispolkuna on **Kappaleharjoittelu**, jonka ensimmäinen
kappale on **Yksi sointu, kaksi askelta** kahdella eri sovituksella:

- **Normaali versio** (3:32,208), oletus.
- **Akustinen versio** (3:53,376).

`SongJourney.tsx` näyttää yhden soittimen ja pienen **Versio**-valinnan.
Kumpikin sovitus käyttää kolmea itsenäistä MP3-raitaa: säestys, kitara ja
laulu. Kitara ja laulu ovat oletuksena päällä, ja ne voi mykistää
toisistaan riippumatta. Lisäksi on valinnainen looppi ja aikajana.
**Version vaihtaminen pysäyttää toiston ja kelaa alkuun: uusi versio
käynnistyy vain erillisestä Soita kappale -painalluksesta.** Mykistys- ja
looppiasetukset säilyvät vaihdossa.

### Kappaleen soitin: D2 (issue #9)

Oletussoitin on **D2** (`chunkPlayer.ts`). Raidat puretaan 10 s:n paloina
(`mp3Layout.ts`, `decodeAudioData` raakakehyksistä, selaimen dekooderiviive
kalibroidaan latauksessa) kiinteään AudioBuffer-altaaseen (enintään 4 paikkaa ×
3 raitaa, 46 Mt) ja soitetaan yhteisellä Web Audio -kellolla: raidat ovat
näytetarkasti tahdissa, tauko, jatko, kelaus ja looppi ovat saumattomia, ja
kitaran ja laulun kytkentä sekä äänenvoimakkuus ovat GainNode-tasoja.
Raidat luetaan virtana (`progressiveLoad.ts`), joten soitto alkaa ennen koko
latausta; soittimen alla näkyy latauksen eteneminen (`DownloadProgressLine.tsx`,
`downloadProgress.ts`). Kelaus lataamattomaan kohtaan odottaa tavuja. Odotus ei
varaa allaspaikkaa eikä estä kelausta takaisin ladattuun kohtaan. Jos yhteys
katkeaa, ladattu ääni soi niin kauan kuin sitä riittää, virhe näytetään ja
seuraava Soita lataa version uudelleen ja jatkaa samasta kohdasta.

Näytön lukituksen jälkeen iPhonen AudioContextin kello voi jäädä paikalleen
tilassa `running` (PR #92, D6). `contextClock.ts` seuraa kelloa näkyvältä
sivulta: soiton aikana pysähdys pysäyttää toiston kuuluvaan kohtaan ja pyytää
painamaan Soita; painallus tekee `suspend()` → `resume()` -palautuksen,
varmistaa kellon etenemisen ja jatkaa samasta kohdasta. Jos palautus ei
onnistu, soitin ja konteksti luodaan seuraavasta painalluksesta uudelleen
samaan kohtaan. Sivun piilotus pysäyttää toiston kuten ennenkin.

Sivun piiloutuminen tai äänisession keskeytys merkitsee kontekstin
uusittavaksi: iOS voi palauttaa vanhan kontekstin tilaan, jossa kello etenee
mutta ääntä ei kuulu. Seuraava Soita luo uuden kontekstin ja jatkaa samasta
kohdasta samoilla asetuksilla. Jos sivu on piilossa latauksen tai palautuksen
aikana, toisto ei ala itsestään vaan odottaa uutta painallusta. Soita-
painalluksen `resume()` on rajattu neljään sekuntiin, jonka jälkeen käyttäjä
saa ohjeen.

Osoiteparametrit (palautus- ja testikäyttöön, eivät tavalliselle käyttäjälle):

- `?soitin=vanha`: aiempi mediaelementtisoitin (`songAudio.ts`, `StemAligner`,
  PR #155:n kylmäkäynnistys). Tarjotaan myös virheilmoituksessa, jos selain ei
  voi purkaa ääntä D2:lle.
- `?lataus=koko`: D2 lataa koko version ennen soittoa (ei virtalatausta).

Mittauskoukku `window.__kappaleD1` ja `?naytetaajuus=44100` ovat käytössä vain
selainautomaatiossa (`navigator.webdriver`). Simulaattorin mittausvaljaan on
asetettava `navigator.webdriver` todeksi ennen sovelluksen latausta.
Parametreja `?diag` ja `?valjas` ei enää ole.

D1-kokeilu (`bufferPlayer.ts`, koko version purku) ei ole käytössä: sen muisti
kasvoi jokaisessa versionvaihdossa. Tiedostosta käytetään yhteisiä tyyppejä ja
`createPlaybackContext()`-funktiota. Mittaukset: `docs/qa/ios-d2-*-2026-11-23/`.
Testit: `tests/chunkPlayer.test.ts`, `tests/progressiveLoad.test.ts`,
`tests/downloadProgress.test.ts`, `tests/contextClock.test.ts` ja
`tests/e2e/song-d2*.spec.ts` (tuotantovalmiuden toistokokeet:
`song-d2-tuotantovalmius.spec.ts`). Vanhan soittimen testit käyttävät `?soitin=vanha`.

Soittimen alla oleva **Lataa MP3** -linkki lataa valitun version valmiin
kokonaisen MP3:n (`…-normaali-kokonainen.mp3` tai `…-akustinen-kokonainen.mp3`)
tavallisena saman originin linkkinä `download`-attribuutilla. Tiedosto on
alkuperäinen sellaisenaan, ei soittimen raitojen miksaus, eikä lataus koske
toistoon, mykistyksiin tai äänenvoimakkuuteen. Testit:
`tests/e2e/song-download.spec.ts` (työpöytä ja puhelin) ja liiteotsakkeen osalta
`tests/audioRange.test.ts`.

Suorat osoitteet: `kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta`
(oletusversio), `…-normaali` ja `…-akustinen`. Linkissä nimetty versio
ohittaa oletuksen. Käyttäjän valitsema versio säilyy sivulla, vaikka hän
käy välillä oppimispoluissa; kappalelinkillä avatussa sivussa linkki
päivittyy valinnan mukaiseksi.

MP3-tiedostot ovat hakemistossa `assets/audio/kappaleet/`. Tarkista asennus komennolla `npm run check:song-audio`, joka edellyttää
kaikkien kymmenen MP3-tiedoston löytymistä (kappaleen kuusi raitaa, kaksi
ladattavaa kokonaista kappaletta ja Am-vamp-taustan kaksi raitaa). Äänitteet on tehty maksullisella Suno-
tilauksella, ks. [käyttöehdot](../assets/audio/AANITTEET-LISENSSI.md).
Katso erilliset [akustisen version tiedot](../assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/README.md)
ja [normaalin version tiedot](../assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/README.md).

`songChart.ts` sisältää kummankin version oman sointukulun ja osioiden
aikaleimat. `SongChordChart.tsx` näyttää senhetkisen tahdin ja soinnun
sekä tarjoaa siirtymisen osioon tai yksittäiseen tahtiin.

**Soinnut ja sanat** -osiossa soinnut voi piilottaa kokonaan tai neljällä
kumulatiivisesti vaikeutuvalla muistiharjoitustasolla. Soitinkohtaisen
vaikeuden takia kunkin soinnun piilotusjärjestystä voi muuttaa
(`songHints.ts`); asetukset tallennetaan paikallisesti. Yhden soinnun
voi myös paljastaa hetkelliseksi vihjeeksi.

**Sointumerkinnät**-valinta (Täydet soinnut / Power-soinnut) vaihtaa vain
näytettävän merkinnän: tahtikartan, soivan soinnun ja seuraavan osan ennakon.
Muunnos on `chordLabel.ts`:n esitysfunktio (Gm → G5, B♭ → B♭5, Dm? → D5?);
kappaleen sointutiedot, piilotustasot, ajoitus ja ääniraidat eivät muutu.
Power-sointu on juuri ja kvintti ilman terssiä, ei duuri eikä molli.

**Näytä koko sanoitus** avaa molemmissa sovituksissa kaikki sanoitetut
osiot yhdellä kertaa. Oletuksena näytetään vain parhaillaan valitun
osion sanat. Koko sanoituksen ollessa auki osion erillistä sananäyttöä
ei toisteta. Instrumentaaliosiin ei lisätä keksittyjä sanoja.
Molemmissa versioissa Gm–Dm–F–C–Gm–Dm–E♭–F-jakso on **Kitarasoolo**
(akustinen 2:02, normaali 1:51) ilman sanoja. Sen jälkeen alkaa
**Väliosa (laulu)**, jossa lauletaan `Pidän tauon, annan soida…`
(akustinen 2:31, normaali 2:19).
Normaalissa versiossa basso on tauolla noin 2:23–2:44, ja väliosan laulu
sijoittuu tämän kitaravetoisen jakson päälle. Tieto on vain tässä
dokumentaatiossa ja `songChart.ts`:n kommentissa, ei käyttäjälle näkyvänä
huomautuksena.

**Soinnut ja sanat** on avattava osio, joka on aluksi suljettu. Sen voi
avata ja sulkea kesken kappaleen ilman, että ääni pysähtyy tai
harjoitusasetukset nollautuvat. Erillinen harjoitteluohje on poistettu;
kappaleen nimen alla on yksi lyhyt ohje.

Kappaleenosan viimeisen tahdin ajan sointukartta näyttää **Seuraava
sointu** -ennakon: seuraavan osan ensimmäisen soinnun. Ennakko laskee
saman tahtirajan kuin korostus (`lookAhead` tiedostossa `songChart.ts`),
joten soiva sointu ja aktiivinen tahti vaihtuvat vasta oikealla hetkellä.
Viimeisessä osassa ennakko näkyy vain loopissa (intron sointu).
Harjoitustason piilottama sointu näkyy ennakossa kysymysmerkkinä.

**Äänenvoimakkuus** (`songAudio.ts`): soittimen alareunassa on yksi
säädin (0–100 %), joka kertoo kaikkien kolmen raidan aiemmat tasot
(säestys 0,85, kitara ja laulu 0,78) samalla prosentilla. Oletus 100 %
vastaa aiempaa toistovoimakkuutta. Arvo tallennetaan selaimeen ja säilyy
versionvaihdossa. Mykistys hoidetaan edelleen `muted`-ominaisuudella.

- Työpöytäselaimissa taso asetetaan `HTMLMediaElement.volume`-arvolla, joten
  toisto, kelaus ja synkronointi toimivat kuten ennen.
- iOS:llä `volume` ei vaikuta ääneen. Nykyinen iOS kuitenkin tallentaa
  asetetun arvon ja palauttaa sen luettaessa, joten pelkkä lukutesti ei
  tunnista iPhonea. Siksi säädin ei toiminut fyysisellä iPhonella
  13.11.2026 (issue #9). iOS-laitteella (iPhone, iPod, iPad ja iPadOS:n
  työpöytätila) raidat ohjataan siksi aina ensimmäisestä Soita-painalluksesta
  alkaen Web Audio API:n GainNodeihin (`songVolumeMode`). AudioContext luodaan
  ja käynnistetään painalluksen aikana, ja jokainen audioelementti kytketään
  vain kerran, jolloin ääni kulkee vain GainNoden kautta eikä kuulu kahteen
  kertaan. Mykistetyn raidan GainNode asetetaan lisäksi nollaan.
- iOS:n Web Audio noudattaa oletuksena äänetön-kytkintä. Siksi reitityksen
  yhteydessä asetetaan `navigator.audioSession.type = 'playback'` (iOS 17+),
  jotta kappale soi äänettömässäkin tilassa kuten ennen. Asetus koskee koko
  sivua, joten myös skaalojen mallisoitto soi sen jälkeen äänettömässä tilassa.
- WebKit pitää asetuksen myös koko välilehden prosessissa: seuraavat sivut ja
  uudelleenlataus lukevat tyypiksi `auto`, mutta `getUserMedia` hylätään yhä
  (`InvalidStateError`) ilman lupakyselyä (#225 V4, todennettu iOS 27.2
  -simulaattorin Safarissa 5.12.2026). Siksi `vendor/micInput.ts` asettaa
  tyypin ennen mikrofonia ehdoitta arvoon `auto` (tarvittaessa toisella
  yrityksellä `play-and-record`) ja palauttaa sivun oman aiemman tyypin
  mikrofonin mukana (`audioSession.ts`). Vertailu luettuun arvoon ei riitä.
- Jos reititys epäonnistuu, säätimen alla kerrotaan, ettei äänenvoimakkuutta
  voi säätää, ja syy. Jos Web Audio ei käynnisty, näytetään virhe.
- **Vahvistettu fyysisellä iPhonella** (iOS 18.7, Safari, 13.11.2026):
  säätö toimii korvakuulolta, tila `webaudio`, AudioContext `running`,
  ääni-istunto `playback`, kaikki kolme raitaa kytketty ja raitojen aikaero
  alle 0,1 s. Mittaus tehtiin tilapäisellä diagnostiikkapaneelilla, joka
  poistettiin sen jälkeen. Playwright-testi (Chromium) mittaa todellisen
  signaalin ennen GainNodea ja sen jälkeen.
- `initialSeekLatency` tunnistaa iPhonen yhä lukutestillä, joten tahdistimen
  aloitusviive on iPhonella todennäköisesti 0 eikä 0,4 s. Tahdistin oppii viiveen, eikä sitä muutettu ilman mittausta.
  Jos iOS keskeyttää AudioContextin (esim. puhelu tai taustalle
  siirtyminen), seuraava Soita-painallus käynnistää sen uudelleen.

**Skaalat ja moodit** on Soinnut ja sanat -osion alla oleva, aluksi
suljettu osio (`SongScales.tsx`, `songScaleData.ts`). Siinä on vain
kappaleen harmoniaan perustellut asteikot: G-mollipentatoninen,
G-bluesasteikko ja G-luonnollinen molli. Otelauta piirretään Otelautakartan
`renderBoard`-funktiolla, ja boksit tulevat `fingeringBoxes`-funktiolta.
Otelaudan alla on aluksi suljettu alivalikko **Sormitusboksit ja
näyttöasetukset**: viisi pentatonista boksia (mollipentatoninen ja blues) tai
seitsemän 3NPS-sormitusta (luonnollinen molli) monivalintana sekä
**Näytä vain valittujen boksien sävelet**. Kummallakin järjestelmällä on omat
valintansa, kuten Otelautakartassa. Bluesasteikon boksi on pentatoninen boksi,
jota `songBoxes` leventää kielellä yhden nauhan ylöspäin vain silloin, kun D♭ on
heti boksin ylimmän sävelen vieressä, jotta lisäsävel ei katoa rajauksessa. Tulos vastaa vakiintuneita viittä
bluesboksia. Boksin alareunan alapuolinen D♭ kuuluu edelliseen boksiin; sama
sävelluokka voi esiintyä boksissa usealla kielellä eri oktaaveissa.
Bluesasteikon D♭ näytetään lisäsävelenä. Kappaleen soinnut ovat Gm, F, B♭,
E♭, Dm ja C. Luonnollisen mollin sävelistä vain E♭ hankaa kitarasoolon
C-soinnun E:tä vastaan. G-doorista ei tarjota, koska sen E on ristiriidassa
toistuvan E♭-soinnun kanssa.

Aikaleimat ja yksittäisten iskujen ajoitukset ovat vielä
likimääräisiä. Kolmen erillisen HTMLMediaElementin ajoitus ei ole
näytetarkka; testaa todellinen synkronointi sekä tietokoneella
että mobiililaitteella.

### Raitojen tahdistus (`StemAligner`, `songAudio.ts`)

Kappaleharjoittelu ja Am-vamp-tausta käyttävät samaa tahdistinta. Säännöt
perustuvat iPhonen Safarilla 12.11.2026 tehtyihin mittauksiin (iOS 18.7):

- **Pois kytketty raita pysäytetään, ei mykistetä soimaan.** iPhone ei vie
  mykistettyä audioelementtiä eteenpäin: aika pysyi nollassa, eikä raita
  alkanut kuulua, kun mykistys poistettiin.
- **Driftiä korjataan harvoin.** Jos raita on yli 0,12 s sivussa taustasta,
  se kelataan, mutta ei kesken edellisen kelauksen, ei ennen kuin raidalla
  on dataa, ja enintään kerran kahdessa sekunnissa. Toistuvat kelaukset
  latauksen aikana mykistivät iPhonella raidan kokonaan.
- **Kelausviive kompensoidaan.** iPhonella soiva raita alkaa soida vasta
  noin 0,3–0,8 s kelauksen jälkeen. Tahdistin kelaa raidan kohtaan
  taustan aika + viive ja oppii viiveen jäännöserosta (puolet erosta
  kerrallaan). iPhonella aloitusarvo on 0,4 s, muualla 0.
- **Äänitiedostot tarvitsevat HTTP Range -tuen.** Ilman 206-vastauksia
  selain ei voi kelata lainkaan. Cloudflare Pagesissa sen hoitaa
  `functions/assets/audio/[[path]].ts`.
- **Toiston aloitus (issue #9, korjausehdokas 22.11.2026).** Soita-painallus
  ei kelaa raitaa, joka on jo kohdassa tai alle 0,12 s:n päässä säestyksestä.
  Lataus käynnistetään kaikille raidoille samasta painalluksesta, ja toisto
  alkaa vasta, kun jokaisella raidalla on dataa eikä kelaus ole kesken
  (enintään 4 s). Korjauskelaukset pidätetään 1,5 s toiston alusta.
  Mittaukset ja jäljellä olevat riskit:
  `docs/qa/ios-kaynnistys-issue9-2026-11-22/raportti.md`.

**Tunnettu rajoitus (simulaattori 22.11.2026, ei vielä todennettu laitteella):**
tauon jälkeinen jatko ja kelaus kesken soiton voivat jättää raidan kuulumaan
0,1–1 s väärästä kohdasta. Sama tapahtuu betassa, eikä aloituksen korjaus
poista sitä.

**Tunnettu rajoitus:** kun raita kytketään iPhonella takaisin päälle kesken
soiton, se voi nykäistä hetken ja asettua tahtiin vasta yhden korjauksen
jälkeen. Jatkuva soitto ja tauolla tehty kytkentä toimivat. Rajoituksen
poistaisi vain raitojen miksaaminen Web Audiossa puretuista puskureista,
mikä vaatisi kaikkien raitojen lataamisen muistiin ennen soittoa.

## Moduulit

- `music.ts`: sovitin nykyiseen `assets/otelauta.js`:ään. Viritys, asteikot, asteiden
  kirjoitusasu ja sormitusboksit lasketaan yhteisellä kirjastolla. Omaa ovat vain
  kolmen sointutyypin asteet, intervallien nimet ja CAGED-muodot. Testi varmistaa,
  että CAGED-muodot ovat samat avosoinnut kuin kirjaston `chordGrip`.
- `settings.ts`: asetusten validointi, URL-parametrit ja vastaustavan päättely.
- `engine.ts`: selaimesta ja Reactista riippumaton kysymys- ja tilamoottori.
  Satunnaisluku ja kello voidaan injektoida testeihin.
- `feedback.ts`: tehtäväohjeet, palautetekstit ja tilastokohteiden kuvaukset.
- `storage.ts`: versioitu tietomalli, migraatiot ja virheenkestävä selaintallennus.
- `audio.ts`: mikrofonin elinkaari, sivun yhteinen äänikonteksti, esimerkkisävelet.
- `vendor/`: MIT-lisensoidut FretEcho-sovitukset. `notes.ts` on alkuperäinen.
  `micInput.ts` ja `pitchDetector.ts` on sovitettu; muutokset on lueteltu tiedostojen alussa.
- `Controls.tsx`, `MicPanel.tsx`, `Board.tsx`, `Progress.tsx`, `main.tsx`: käyttöliittymä.

## Harjoittelutavat ja vihjeet

Asetus `hints` valitsee tavan. Arvot ovat samat kuin vanhassa vihjeasetuksessa,
joten URL-parametri `vihjeet` toimii ennallaan.

| Arvo | Nimi | Toiminta |
| --- | --- | --- |
| `off` | Testaa osaamistasi (oletus) | Vastaus ei näy. Vihje avataan pyynnöstä. |
| `always` | Opettele | Vastaus näkyy heti. Kaikki vastaukset kirjataan vihjeellisiksi. |
| `fade` | Vähennä vihjeitä | Kysymykset 1–3 vastaus näkyvissä, 4–6 apupiste, loput ilman. |

Vihjeellä on kaksi tasoa (`hintFor`): taso 1 on apupiste, josta vastauksen voi
päätellä, ja taso 2 näyttää vastauksen. Moottori pitää kysymyksen korkeimman
käytetyn tason (`hintLevel`), eikä se laske, vaikka käyttöliittymä piilottaa vihjeen.
`Result.hint` on tosi, kun taso on yli nollan.

| Harjoitus | Taso 1 | Taso 2 |
| --- | --- | --- |
| Otelaudan sävelet | kielen alin näkyvä sävel nimettynä | kysytty kohta |
| Kuule ja toista | kieli, jolta sävel löytyy | kaikki kelpaavat kohdat |
| Intervalli | alkusävelen kohdat | alkusävel, vastaus ja intervallin nimi |
| Asteikko ja sointusävelet | perussävelet ja puoliaskelmäärä | asteen kohdat |
| CAGED | muodon sävelet pisteinä | muoto asteineen |
| Kuultu sävel (nimeäminen) | kohta otelaudalla ilman nimeä | sävelen nimi |
| Asteen tunnistus | perussävelet ja kysytty sävel | aste |

## Moottori

Tilat: idle → active → feedback → active/done, active/feedback → paused → aiempi
tila, mistä tahansa done. `validate` palauttaa syyn, jos valinnoilla ei voi
muodostaa vastattavaa tehtävää; käyttöliittymä estää silloin aloituksen.

- `practiceArea`: alue, jolta kysytään. Sormitusboksi ja CAGED-muoto määräävät
  alueensa itse, joten tallennettu nauha-alue ei voi tehdä niistä mahdottomia.
  `boardArea` lisää näytettävään otelautaan yhden nauhan kummallekin puolelle.
- Otelaudan sävelet kysyy kohtaa (kieli ja nauha). Asteikko, sointusävelet ja CAGED
  kysyvät astetta: mikä tahansa asteen kohta harjoitusalueella kelpaa.
- Järjestyksessä soitettava asteikko käydään kerran läpi (`roundLength`), ja sen
  oktaavi tarkistetaan aina (`answerCheck` palauttaa `pitch`).
- Intervallitehtävässä valitaan ensin intervalli ja suunta, sitten sävelpari, jotta
  pienet intervallit eivät yleisty vain siksi, että niitä mahtuu alueelle enemmän.
- Mikrofonin vakaa mutta tehtävästä eriävä sävel palauttaa `candidate`. Se
  kirjataan virheeksi vain, jos käyttäjä vahvistaa sen (`confirmWrong`).
- `ms` mittaa ajan kysymyksen alusta oikeaan vastaukseen ilman taukoja, esimerkin
  toistoa, mikrofonin avaamista ja sävelen vakaantumisaikaa (`heldMs`).

## Mikrofoniketju

`getUserMedia` → `MediaStreamAudioSourceNode` → (kanavajako) → `AnalyserNode` →
Pitchy (McLeod) → analyysikehys → `NoteGate` → vastaus.

- Äänitulo avataan ilman selaimen puheenkäsittelyä ja enintään kahdella kanavalla.
  Kaksikanavaisesta äänikortista analysoidaan voimakkaampi kanava.
- Analyysi-ikkuna on noin 170 ms näytteenottotaajuudesta riippumatta (8192 näytettä
  44,1–48 kHz:llä, 16384 näytettä 96 kHz:llä, 32768 näytettä 192 kHz:llä).
- Jokainen kehys raportoidaan (`AnalysisFrame`): lyhyen 50 ms ikkunan RMS ja huippu
  sekä tila `silent`, `unclear`, `out-of-range`, `off-pitch` tai `pitch`. Tasomittari
  toimii siis myös silloin, kun säveltä ei hyväksytä.
- Oletusrajat: RMS ≥ 0,01 (−40 dBFS), selkeys ≥ 0,94, vire ±35 senttiä, taajuus
  70–1450 Hz ja sama sävel vakaana 240 ms. Enintään 80 ms:n katkos ei nollaa vakausaikaa.
- `NoteGate` päästää läpi yhden vastauksen näppäystä kohti. Uusi vastaus vaatii
  120 ms hiljaisuutta tai uuden alukkeen (`OnsetDetector`: lyhyt taso vähintään
  kaksinkertaistuu 300 ms:n pienimpään arvoon nähden). Soimaan jäänyt sävel tai
  ylä-ääneksi kääntyvä havainto ei vastaa toista kertaa. Legato ilman uutta
  näppäystä ei siis rekisteröidy.
- Mikrofoni on auki koko kierroksen ajan. Se suljetaan tauolla, kierroksen lopussa,
  testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa.
  Esimerkkiäänen ajaksi analyysi keskeytetään.
- Sivulla on yksi yhteinen `AudioContext` (`audioContext()`), joka luodaan
  ensimmäisellä käyttökerralla ja suljetaan sivulta poistuttaessa. Kontekstin
  toistuva sulkeminen ja luominen voi jumittaa selaimen USB-äänikortilla.
- Mikrofonitesti (`MicPanel`) käyttää samaa ketjua. Se ei koske moottoriin eikä
  tallennukseen. Taustakohinan mittaus asettaa äänikynnyksen kolminkertaiseksi
  kohinan 95. prosenttipisteeseen nähden, rajoissa 0,003–0,15.

Arvot ovat perusteltuja lähtöasetuksia. Niitä ei ole validoitu oikealla kitaralla.

## Tallennussopimus

Vahvistettu sisältö säilytetään selaimen IndexedDB-tietokannassa ja julkaistaan samannimiseen
LocalStorage-yhteensopivuuskopioon. Nollaus korvaa tulokset molemmissa ja poistaa talletetut kopiot, myös
tuntemattoman tallennusversion kopiot (vahvistusikkuna kertoo niistä). Epäonnistuneen nollauksen jälkeen sivu lukee
vahvistetun sisällön uudelleen ja kertoo, poistettiinko tulokset. Vahvistamattomat vastaukset voi
ladata erikseen sivun ollessa auki. Valitun äänitulon selaintunniste voi kuulua asetuksiin.
[Kirjoitusjärjestys, keskeytykset ja tietosuoja](../docs/qa/225-tallennuseheys.md).

Avain `musiikin-kartta:harjoittelu`, nykyinen `version: 3`:

```text
settings: validoidut harjoitusasetukset
stats: avain → attempts, correct, errors, totalMs, lastSeen, ema, emaMs
recent: enintään 500 ratkaistua tehtävää (hint, hintLevel, mismatches, first, errors, ms …)
sessions: enintään 200 harjoituskertaa (count, first, solo, soloFirst, hints, complete …)
notice: kertaluonteinen ilmoitus, esimerkiksi "hints-default"
```

Tilastoavain on `vastaustapa:tarkistus:solo|guided:kohde`. Kohteet:

```text
notes:kieli:nauha                 ear-note:sävelluokka[:ref]      repeat:midi
scale:toonika:asteikko:aste:tehtävä   chord:perussävel:tyyppi:aste:tehtävä
caged:perussävel:muoto:aste           interval:puoliaskeleet:up|down
```

Versio 2 tallensi asteikon, CAGEDin ja toiston kohteet kielen ja nauhan mukaan.
Vanhat avaimet säilyvät tallenteessa ja `describeItem` osaa lukea ne, mutta uudet
vastaukset kertyvät asteittain, jolloin kohteita on vähän ja painotus alkaa toimia.

Migraatio versioista 1–2: vanha vihjeoletus `fade` vaihtuu arvoon `off`, koska sitä
ei voi erottaa käyttäjän omasta valinnasta, ja käyttäjälle näytetään kerran ilmoitus.
Arvot `always` ja `off`, muut asetukset, tilastot, tulokset ja kierrokset säilyvät.
Pelkkä lukeminen ei kirjoita mitään. Korruptoitunutta tai tulevan version aineistoa
ei kirjoiteta päälle; tämän käynnin tulokset jäävät muistiin. Etusivun
`assets/edistyminen.js` lukee versiot 2 ja 3. Oppaan lukumerkinnät ovat eri avaimissa.

Osaamisarvio: 65 % heti oikein -osuutta ja 35 % nopeutta (≤ 2,5 s = täysi
nopeuspiste, ≥ 8 s = nolla). Molemmat ovat liukuvia keskiarvoja (α = 0,3), joten
arvio seuraa viimeisimpiä vastauksia. Alle kolme vastausta näytetään alustavina.
Painotus: 3 vähän harjoitelluille, muuten `0,25 + (1 − osaaminen) × 3`.

## Harjoituksen teorialinkki ja taustaraidan looppi

Jokaisen harjoituksen alussa on suora linkki sitä käsittelevään oppaan teoriaan.
Vanhassa harjoitusvalikossa linkki päivittyy valitun harjoitustilan mukaan,
uusissa sävelten etsinnän ja pentatonisen oppimispoluissa on omat teorialinkit.
Alareunan kaksoiskappale poistettiin.

Improvisointiharjoituksen Am-taustassa on oletuksena pois käytöstä oleva
**Soita looppina** -valinta Kitara kuuluu -valinnan vieressä. Valinta asettaa
samanaikaisesti molempien ääniraitojen loop-tilan eikä katkaise soivaa raitaa.
Malliäänen mykistys toimii siitä riippumatta. HTMLMediaElement-pohjainen
kaksiraitainen looppi ei ole näytetarkka: kierrosrajalla voi esiintyä pientä
toistoviivettä.

## Build ja testit

Repon juuresta: `npm ci`, `npm run check`, `npm run test:e2e`,
`PRACTICE_TEST_DEV=1 npm run test:e2e` ja `npm run coverage`.
`npm run dev` palvelee portissa 5173 TypeScript-lähteitä. Tavallinen HTTP-palvelin
palvelee commitoitua bundlea. `npm run build` päivittää bundlen ja MIT-ilmoitukset
`tools/trainer-notices.mjs`:llä. Muuttuneesta musiikkikirjastosta tarvitaan aina
uusi build, sillä harjoittelijan bundle sisältää sen oman kopion.

Selaintestit käynnistävät Chromen ilman äänilähtöä (`--disable-audio-output`).
Mikrofonitestit käyttävät simuloitua äänivirtaa, joka kulkee oikean
äänenkäsittelyn ja Pitchyn läpi (`tests/fakeMic.ts` ja `mockedMic`). Ne eivät ole
oikealla kitaralla tehtyjä testejä. Kuvakaappaukset syntyvät `test-results/`-hakemistoon.
