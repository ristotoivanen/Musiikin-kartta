# #225 / L5 – löydökset, havainnot ja selainrajoitteet

Lähtö: muuttamaton beta `334d3a84` (L5-haara ei muuta sovellusta).

## D2-äänentoiston viat

Chromiumissa (macOS ja Linux) ja macOS-WebKitissä kaikki saumaväitteet a–f pitävät molemmilla näytetaajuuksilla (matriisi README:ssä).
Valjaan omat virheet (liukulukuindeksi, nopeuden mittaus ennen palan alkua, Chromiumin `currentFrame`, istunnon raja) korjattiin.
Niiden näyttö on tiedostossa [menetelma.md](menetelma.md). Firefoxissa löytyi kaksi todellista, aiemmin tuntematonta saumavikaa. Molemmat ilmenevät
vain, kun soittoa kelataan tai jatketaan juuri ennen saumaa, ja molemmat ovat muuttamattomassa betassa (L5 ei muuta sovellusta).

### V1 (Firefox): myöhään ajastettu pala menettää jopa 1024 kehystä ilman ilmoitusta

- **Toisto:** `song-d2-saumat.spec.ts` c (kelaus 9,95 s) Firefoxissa Linux-CI:ssä PulseAudiolla.
  - V1-pudotukset täysissä ajoissa: 1/6 (ajo 47590592111), 5/6 (47591726613) ja 3/6 (47593187573), lisäksi kohdennetussa 15 toiston ajossa 24/30 (47593187573). Muut hylkäykset samoissa ajoissa ovat V2-tapauksia.
  - Kohdennettu ajo 47591726613 meni läpi 30/30. Esiintyvyys riippuu runner-koneen purkunopeudesta.
- **Havainto:** renderöidyssä äänessä on täsmälleen 1024 kehyksen hiljaisuus saumassa: 48 kHz:llä palan a loppu, 44,1 kHz:llä palan b alku. Soittimen ajastus on silti jatkuva (aukko 0 kehystä), eikä soitin kirjaa alivuotoa.
- **Juurisyy:** sauman jälkeinen pala b ajastettiin hylätyissä tapauksissa vain 314–321 kehystä (≈ 7 ms; ajo 47591726613) tai 954 kehystä (ajo 47590592111) ennen alkuaan pääsäikeen `currentTime`-kellon mukaan. Hyväksytyissä ajoissa ennakko oli 1850–3009 kehystä. Soitin pitää palaa myöhässä vain, jos ennakko on alle `LATE_FRAMES = 256` kehystä (`chunkPlayer.ts`). Firefoxin pääsäikeen kello jää kuitenkin graafisäikeen renderöinnistä jälkeen.
- **Kontrollikoe ilman soitinta** (`qa225l5/ennakko.spec.ts`, ajo 47593187573): kaksi lähdettä peräkkäin, ja b.start() kutsutaan hallitulla ennakolla.

  | Ennakko (pääsäikeen kello) | Chromium (48 ja 44,1 kHz) | Firefox (48 ja 44,1 kHz) |
  | --- | --- | --- |
  | kutsu vasta sauman jälkeen (negatiivinen) | pudotus 7/7 (31–1024 kehystä) | 18/18 (566–1024) |
  | 0–255 kehystä | 21/29 (32–55) | 40/40 (439–928) |
  | 256–511 | 0/16 | 1/3 (823) |
  | 512–1023 | 0/23 | 17/31 (32–55) |
  | ≥ 1024 | 0/45 | 0/28 |

  Firefoxin pääsäikeen `currentTime` päivittyy 2432–3584 kehyksen harppauksin (Chromium enintään 1920). Raja 256 riittää siis Chromiumille, mutta Firefox tarvitsee vähintään noin 1024 kehyksen ennakon.
- **Vaikutus käyttäjään:** Firefoxin työpöytäselaimessa kuuluu 10–21 ms:n katko saumassa, kun seuraava pala valmistuu alle noin 21 ms ennen saumaa. Jatkuvassa toistossa paloja ajastetaan 6 s etukäteen, joten tilanne syntyy vain kelauksessa tai jatkossa juuri ennen saumaa. Chromium ei menettänyt kehyksiä kontrollikokeessa ≥ 256 kehyksen ennakolla. WebKitiä ei mitattu kontrollikokeella, mutta sen c-osa meni läpi kaikissa ajoissa (paikallisesti ja macOS-CI:ssä). iPhonen Safaria ei ole testattu.

### V2 (kaikki selaimet, havaittu Firefoxissa): kelaus juuri ennen saumaa antaa seuraavan palan purulle vain noin 0,1 s

- **Toisto:** Firefox c (ajo 47591726613: 1/6; ajo 47593187573: 3/6 ja kohdennetussa ajossa 6/30): `sauma 10.0000 s: aukko 2018–2208 kehystä` (≈ 42–50 ms, soitin kirjasi alivuodon).
- **Juurisyy:** kelaus kohtaan 9,95 s käyttää altaan palaa 0–10 s, jolloin ensimmäinen soitettava osuus on vain 50 ms. Seuraava pala (10–20 s) puretaan vasta silloin, joten purulla on aikaa 50 ms:n osuus ja 50 ms:n aloitusviive (`START_LEAD_SECONDS`). Hitaammalla koneella purku ei ehdi, ja saumaan tulee raportoitu aukko. V1 on saman tilanteen toinen seuraus.
- **Vaikutus:** lyhyt katko (enintään purkuajan verran) kelauksen jälkeen, jos kelauskohta on alle noin 0,1–0,2 s ennen palan rajaa (10 s:n välein). Laitteella (iPhone) purku on hitaampi kuin CI:ssä, joten tätä ei saa olettaa harvinaiseksi ilman laitekoetta.

### Korjausvaihtoehdot (omistajan päätös, ei toteutettu tässä)

| Vaihtoehto | Vaikutus | Riski |
| --- | --- | --- |
| A. Kelaus tai jatko alle X s ennen altaan palan loppua purkaa uuden palan kelauskohdasta, jos seuraava pala ei ole valmiina (kuten kaukainen kelaus) | Poistaa V1:n ja V2:n kaikissa selaimissa. Aloitusviive kasvaa purkuajan verran (~50–150 ms) vain näissä kelauksissa. | Saumojen paikat siirtyvät kelauksen jälkeen: L5-testin c-osa on päivitettävä (sauma ei ole enää 10 s:ssa). Laitekoe tarvitaan. |
| B. Myöhästymisraja ajaksi (esim. 30 ms) tai Firefox-kohtaiseksi | V1 muuttuu raportoiduksi alivuodoksi (20–45 ms:n aukko). Kuuluva katko ei lyhene. | Chromium ja WebKit menettävät saumattomuuden ennakkoikkunassa 5–30 ms. Ei suositella. |
| C. Hyväksytään jäännösriskiksi | Ei muutosta | Firefoxia ei voi ottaa saumatestin porttiin (c hylkää ajoittain todellisen vian). |

Koodikorjausta ei valmisteltu. Pelkkä rajan muutos (B) ei paranna kuuntelukokemusta. Vaihtoehto A muuttaa soittimen kelauslogiikkaa ja saumojen sijaintia, joten se on suunnittelupäätös ja vaatii laitekokeen. Kumpikaan ei ole "rajattu korjaus" tehtävän tarkoittamassa mielessä.

## Havainnot (ei estäviä, ei korjattu tässä)

| # | Havainto | Vaikutus käyttäjään | Näyttö | Ehdotus |
| --- | --- | --- | --- | --- |
| H1 | Verkkovirhe palan k+1 odotuksen aikana pysäyttää toiston heti, vaikka ladattua ääntä olisi vielä jäljellä (enintään ennakon verran, 6 s). Pala k+1 pyydetään jo 6 s ennen saumaa, ja ProgressiveTrack hylkää odottajat virheessä. | Toisto katkeaa enintään 6 s aiemmin kuin pakollista. Virhe näkyy, kohta säilyy ja Soita jatkaa samasta kohdasta (e3). | e3: virhe 8,3 s:n kohdalla, ladattua ääntä 10,0 s:iin asti. `chunkPlayer.ts` `awaitBytes` → `fail`. | Tuotepäätös. Rajattu korjaus olisi soittaa ajastettu ääni loppuun ja näyttää virhe saumassa. Ei toteutettu (laajentaisi tehtävää ja vaatisi laitekokeen). |
| H2 | "Ladataan valittua kohtaa…" näkyy heti toiston alussa, jos palan k+1 tavut puuttuvat, vaikka ladattu ääni soi vielä. | Lyhyt, mahdollisesti harhaanjohtava ilmoitus pysähtyneellä tai hyvin hitaalla yhteydellä. Normaalilla hitaalla yhteydellä (190 kB/s) ilmoitusta ei tule, koska lataus ehtii edelle (CDP-kontrolli: ei odotusta). | e2 (portti 17,5 s): tila näkyy jo 8 s:n kohdalla ennen saumaa. | Sanamuoto tai ilmoituksen viive. Omistajan päätös. |
| H3 | Varasoittimen (`?soitin=vanha`) kitara ja laulu poikkeavat macOS-WebKitissä kelauksen jälkeen taustasta jopa 0,65 s useiden sekuntien ajan, ja korjauskelaukset ylittävät. Chromiumissa ero on 0,000 s. | Varasoittimessa (vain, jos D2 ei toimi selaimessa) raidat voivat kuulua eri tahdissa kelauksen jälkeen. | Mittaus Playwright-WebKit 26 (macOS): `<audio>`-kelaus kestää noin 0,5 s, ja tahdistin oppii viiveen vasta korjauksista (`StemAligner`, `MAX_DRIFT_SECONDS` 0,12 s). Liite `l5-varasoitin.json`. | Tunnettu mediaelementtisoittimen rajoite (issue #9, syy D2:lle). Ei L5:n saumaregressio. Testi kirjaa erot, mutta ei hyväksy niitä. Fyysinen Safari-koe on tekemättä. |
| H4 | macOS-CI:n (macos-15-intel) WebKitissä soittimen kellovahti pysäytti toiston kerran 90 ajosta: hälytys "Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen)", kohta 9,8 s, testi f 48 kHz. | CI-koneessa toisto pysähtyi ja vaati uuden painalluksen. Oikealla laitteella vahti on tarkoitettu lukituksen jälkeisiin pysähdyksiin. | Kellovahdin ehto: äänikello etenee alle 50 % seinäkellosta vähintään 1 s:n ikkunassa (`contextClock.ts`). Paikallisesti 0/120. Ei voida erottaa, oliko kyse virtuaalikoneen äänisäikeen viiveestä vai nauhurin (AudioWorklet) lisäkuormasta. | Seurataan pysyvässä portissa. Testi raportoi nyt syyn (hälytysteksti ja soittimen tila) aikakatkaisun sijaan. Uusintaa ei lisätä. |

## Selain- ja ympäristörajoitteet

| Rajoite | Vaikutus | Käsittely |
| --- | --- | --- |
| Playwright-Firefox ei käynnisty kehityskoneella (macOS 27.2.1: `sandbox_extension_issue_file_to_process … Operation not permitted`, `RenderCompositorSWGL failed`), ei myöskään hiekkalaatikon ulkopuolella | Paikallinen Firefox-ajo puuttuu | Rajattu Linux-CI-koe PulseAudion null-sinkillä (`qa/225-l5-linux`, kuten A2) |
| Linux-WebKitin GStreamer ei poista MP3:n kooderiviivettä → D2 ei kalibroidu | D2-osat hylätään tunnetusti; vain varasoitin | Ajettu tiedoksi QA-kokeessa, ei hyväksyntäehto (A:n raportti) |
| Firefoxin PCM-oraakkeli (B5) tuntee vain Chromiumin ja Applen purkujäljet | B5 ei sovellu Firefoxiin | Saumatesti ei käytä B5:n SHA-viitteitä vaan koko tiedoston purkua toleranssilla → toimii Firefoxissa |
| CDP vain Chromiumissa | Verkon rajoitus ei siirry WebKitiin/Firefoxiin | Sivun virtaportti (fetch + ReadableStream) kaikissa selaimissa |
| `tools/playwright-server.py` ilman Range-tukea | `<audio>`-kelaus ei toimi Chromiumissa testipalvelimella | Varasoitintesti palvelee MP3:t Range-vastauksin reitillä |
| Chromiumin AudioWorklet `currentFrame` voi jäädä edelliseen arvoon | Nauhurin jakso väärään kohtaan | Oma kehyslaskuri ja jaksonumerot (menetelma.md, kohta 6) |
| Firefoxin `AudioContext.currentTime` päivittyy pääsäikeen tehtävinä | Kiertävä odotus (busy-wait) jumittaisi | Tauko tehdään MessageChannel-kierroksin, ei pyörivällä silmukalla |
