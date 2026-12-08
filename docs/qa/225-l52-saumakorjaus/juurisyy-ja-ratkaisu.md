# #225 / L5.2 – V1/V2: juurisyyt ja korjausratkaisu

Lähtö: muuttamaton beta `334d3a84` ja L5:n löydökset (`docs/qa/225-l5-saumat/havainnot.md`, PR #242).
Mittaukset ja matriisi ovat [README:ssä](README.md).

## Juurisyy (yhteinen V1:lle ja V2:lle)

1. Kelaus tai jatko kutsuu `play(at)`. Pumppu hakee kohdan sisältävän palan (`obtain(start)`). Jos altaassa on pala,
   joka kattaa kohdan, ensimmäinen soitettava osuus on sen loppu. Esimerkiksi 9,95 s → pala 0–10 s → osuus 50 ms.
2. `schedule()` ajastaa osuuden heti, 50 ms:n päähän (`START_LEAD_SECONDS`). Pumpun silmukka pyytää seuraavan palan
   (10–20 s) vasta tämän jälkeen, ja sen purku alkaa vasta silloin.
3. Purulla on siis aikaa vain osuuden ja aloitusviiveen verran: 9,95 s:n kelauksessa 50 + 50 = 100 ms.
   - **V2:** jos purku ei valmistu ennen kuin saumaan on alle 256 kehystä (`LATE_FRAMES`), soitin kirjaa alivuodon
     ja ajastaa palan 50 ms:n päähän. Saumaan tulee aukko (L5:ssä Firefox 42–50 ms).
   - **V1:** jos purku valmistuu juuri ennen saumaa, pala ajastetaan saumattomasti mutta alle 1024 kehyksen
     ennakolla. Firefox kadottaa tällöin palan alusta jopa 1024 kehystä ilman ilmoitusta (L5:n kontrollikoe:
     ennakolla 0–1023 pudotus, ≥ 1024 ei koskaan). Chromium ei pudota ≥ 256 kehyksen ennakolla.
4. Sama tilanne syntyy jatkossa tauon jälkeen (tauko juuri ennen saumaa) ja kappaleen lopussa loopin ollessa päällä:
   lopun lyhyt osuus ajastuu heti, ja loopin alku (pala 0–10 s) puretaan vasta sitten, jos se ei ole altaassa.

Juurisyy ei siis ole `LATE_FRAMES`-raja vaan se, että jatkopala ajastetaan "juuri ajoissa". Raja ratkaisee vain,
tuleeko myöhästymisestä ilmoitettu aukko (V2) vai hiljainen pudotus Firefoxissa (V1). Siksi pelkkä rajan nosto (B)
ei poista katkoa. Se muuttaisi V1:n ilmoitetuksi, pidemmäksi aukoksi ja heikentäisi Chromiumia ja WebKitiä.

## Ratkaisuvaihtoehdot

| | A-uusi: uusi pala kelauskohdasta | **A-molemmat: seuraava pala ennen aloitusta (valittu)** |
| --- | --- | --- |
| Toiminta | Jos osuus soisi alle kynnyksen eikä seuraava pala ole valmiina, kelauskohdasta puretaan uusi 10 s:n pala | Jos osuus soisi alle kynnyksen eikä seuraava pala ole valmiina, seuraava pala puretaan ennen aloitusta. Molemmat ajastetaan samalla pumpun kierroksella |
| V2 kelauksessa ja jatkossa | poistuu | poistuu |
| V1 kelauksessa ja jatkossa | poistuu: seuraava sauma 10 s myöhemmin, pala ajastetaan 6 s etukäteen | poistuu: jatkopala ajastetaan samalla kierroksella vähintään 50 ms (≥ 2205 kehystä) etukäteen |
| Loopin raja ja kappaleen loppu | **ei ratkea**: kappaleen lopussa 10 s:n palaa ei voi muodostaa, loopin alku puretaan yhä kilpaa | ratkeaa: loopin alku valmistellaan samalla tavalla |
| Saumojen paikat | siirtyvät kelauskohdan mukaan (9,95 → 19,95 → 29,95 s …) | pysyvät 10 s:n palarajoilla |
| Altaan uudelleenkäyttö | altaan pala 0–10 s ja aiemmin puretut palarajat jäävät käyttämättä, jolloin syntyy lisäpurkuja | ennallaan |
| Aloitusviive | + yhden palan purku (3 raitaa) | + yhden palan purku (3 raitaa) |
| Muisti | allas ennallaan (≤ 4 paikkaa) | allas ennallaan (≤ 4 paikkaa). Ensimmäisen palan paikka varataan odotuksen ajaksi |
| Koodimuutos | uusi purkupolku, joka ohittaa altaan osuman. Lisäksi kappaleen lopun tapaus erikseen | yksi synkroninen ehto ja odotus (`nextToPrepare`, `prepareNext`) sekä tuoreen aloituksen kellosuojat (`freshClock`, päivitysvälin marginaali, `clockLag`) |
| Mitattu (prototyyppi, README) | loopin rajan alivuoto jää (g4), saumat siirtyvät | kaikki osat läpi |

Valittu A-molemmat on vähäriskisin, koska:
- se ratkaisee kaikki kolme tilannetta (kelaus, jatko, loopin raja) yhdellä säännöllä
- saumat ja altaan palat pysyvät ennallaan, joten L5:n ja B1–B6:n oletukset palarajoista säilyvät
- muutos on pieni ja paikallinen.

A-uusi tarvitsisi silti saman esivalmistelun loopin rajalle. Siitä ei saada etua aloitusviiveessä eikä muistissa.

## Poistaako ratkaisu juurisyyt eikä vain siirrä niitä?

- **Tämä sauma:** jatkopala on purettu ennen kuin mitään ajastetaan, joten sen ennakko on `START_LEAD + osuus`
  (≥ 50 ms ≥ 2205 kehystä 44,1 kHz:llä). Purkuajalla ei ole enää merkitystä tämän sauman kannalta.
- **Seuraava sauma:** kahden palan jälkeen ajastettua ääntä on osuus + 10 s. Kolmas pala pyydetään vasta, kun alle
  6 s on jäljellä (`LOOKAHEAD_SECONDS`), eli sillä on 6 s:n purkuaika kuten tavallisessa toistossa. Ongelma ei siirry.
- **Kynnyksen yläpuolella** (osuus ≥ 1 s) jatkopala puretaan rinnakkain kuten ennen. Purulla on aikaa vähintään
  1 s + 50 ms − 21 ms. Mitatut purkuajat ja marginaali ovat README:ssä.
- **Testit:** jokaisen ajastetun palan ennakko tarkistetaan (≥ 1024 kehystä) kaikissa selaimissa, ja saumojen
  renderöity ääni verrataan malliin. V1 ja V2 toistetaan deterministisesti: purku pidätetään 18 ms:ään ennen saumaa
  (V1) tai sitä hidastetaan 300 ms (V2). Alkuperäinen toteutus hylätään molemmissa (mutaatio M-L5.2-0).

## Toinen osa: purun jälkeinen tuore aloitus Firefoxissa

Esivalmistelun jälkeen istunnon ensimmäinen pala ajastetaan heti purun valmistuttua. Firefoxin pääsäikeen kello voi
olla silloin äänigraafia jäljessä kokonaisen kierroksen (Linux-CI:ssä 2688 kehystä). Tällöin 50 ms:n päähän
ajastettu pala alkoi 288 kehystä myöhässä, ja seuraavassa saumassa sisältö hyppäsi 6 ms. Siirros mitattiin
renderöidystä äänestä viidessä tapauksessa (287–288 kehystä).
- Ilmiö on betassa jo verkko-odotuksen jälkeen (e2).
- Ilman tätä osaa korjaus olisi siirtänyt V1:n osittain kelauksen alkuun.

Korjaus on kolmiosainen. Kaikki osat koskevat vain tuoretta aloitusta: istunnon ensimmäistä palaa ja
myöhästynyttä palaa. Näyttö on tiedostossa [menetelma.md](menetelma.md).
- **Tuoreen kellon odotus** (`freshClock`): ennen ajastusta odotetaan kontekstin kellon seuraavaa päivitystä,
  enintään 100 ms. Silloin pääsäikeen kello on mahdollisimman tuore juuri ajastushetkellä. Tämä kattaa myös
  aloitukset ilman purkua kuormitetussa Firefoxissa (f-testi 2/6 ilman tätä osaa). Chromiumissa ja WebKitissä
  kello päivittyy 128 kehyksen välein, joten lisäviive on muutama millisekunti.
- **Päivitysvälin marginaali:** havaittu päivitysväli lisätään ennakkoon (enintään 100 ms), koska äänigraafi voi
  renderöidä enintään yhden välin pääsäikeen kellon edellä. Chromiumissa marginaali on noin 3 ms, Firefoxissa
  Linux-CI:ssä 56 ms. Ilman marginaalia kuormitettu Firefox hylkäsi yhä 1/93.
- **Purun aikaisen viiveen korjaus** (`clockLag`): aloitus siirtyy sen verran, kuin kontekstin kello jäi
  seinäkellosta purun odotuksen aikana. Tämä on toinen suoja tilanteelle, jossa kello ei päivity odotuksen ylärajan
  aikana.

## Rajaukset ja jäännösriski

- **Puuttuvia tavuja ei odoteta esivalmistelussa.** Jos seuraavan palan tavut eivät ole vielä saapuneet (hidas
  yhteys), soitin toimii kuten ennen: osuus soi, sitten "Ladataan valittua kohtaa…" ja jatko saumasta (g7).
  Esivalmistelu ei saa jäädä hiljaa odottamaan verkkoa.
- **R1 (verkko, ei V1/V2-toisto):**
  - Tilanne: hitaalla yhteydellä seuraavan palan tavut saapuvat ja purku valmistuu juuri ennen saumaa. Pala
    ajastuu silloin jatkopalana lyhyellä ennakolla. Firefox voi kadottaa sen alun, jos ennakko on alle 1024 kehystä
    (L5) tai kuormitettuna alle yhden graafin kierroksen (Linux-CI:ssä 2688 kehystä ≈ 56 ms).
  - Tilanteessa on joka tapauksessa verkkokatko. Toistoa ei saatu aikaan deterministisesti, eikä ilmiötä ole
    havaittu.
  - Ongelmaa ei voi poistaa ilman myöhästymisrajan nostoa (pala ajastettaisiin tuoreena, ilmoitettuna aukkona).
    Omistaja hylkäsi pelkän rajan noston ratkaisuna (B).
  - Omistajan päätös: hyväksytäänkö R1 vai rajan nosto vain verkko-odotuksen jälkeiselle ajastukselle.
- `LATE_FRAMES`, `LOOKAHEAD_SECONDS`, altaan koko, varasoitin ja A/A2-korjaukset ovat ennallaan.
