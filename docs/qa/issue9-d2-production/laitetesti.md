# D2-kappalesoittimen hyväksyntäkoe

Avaa Draft-PR:ään kirjattu commit-kohtainen esikatselu tavallisella
kappalelinkillä. Kirjaa commit, URL, aika, puhelinmalli, käyttöjärjestelmä,
selainversio, verkko ja äänireitti. Käytä ensin kaiutinta ja sitten
kuulokkeita. Kokeile äänetöntä tilaa erikseen. Käytä uuden version omia
testiasetuksia tai puhdasta selainprofiilia. Ensimmäinen harjoitus on
käynnistää kappale, vaimentaa kitara ja jatkaa tahtiin valitusta kohdasta.

## iPhone ja Safari

| Koe | Tee näin | Hyväksy kun |
| --- | --- | --- |
| A1 | Avaa normaali ja akustinen versio. Tyhjennä esikatselun sivustodata ennen kylmää ajoa. Käynnistä myös hitaalla yhteydellä. | Soitto alkaa ennen koko latausta, prosentti etenee ja oikeat kolme raitaa erottuvat. Akustinen kitara kuuluu jo introssa. |
| A2 | Kytke kitaraa ja laulua vuorotellen pois ja päälle, laske äänenvoimakkuus 50 %:iin ja 0 %:iin sekä nosta takaisin. Tee koe myös latauksen aikana. | Muut raidat jatkavat tahdissa. Mykistetyt raidat hiljenevät ja säädin vaikuttaa kaikkiin. |
| A3 | Tauota, jatka ja kelaa nopeasti kolmeen kohtaan, joista yksi on vielä lataamatta. Hyppää myös sointukartan tahdista. | Jatko ja kelaus säilyttävät kohdan ja kolmen raidan tahdin. Lataamattomasta kohdasta näkyy odotustila ja sointunäyttö seuraa kuuluvaa kohtaa. |
| A4 | Vaihda versiota latauksen ja soiton aikana. Kytke looppi, kelaa loppuun ja toista sauma kolme kertaa. Lataa kummankin version kokonainen MP3. | Uusi versio odottaa Soita-painallusta ja alkaa alusta. Looppi jatkuu alusta ilman kuuluvaa saumavirhettä. Oikea MP3 avautuu Lataukset-kohdasta; toisto jatkuu ennallaan. |
| B1 | Soita noin 30 s, lukitse 10 s, avaa ja paina Soita. | Palatessa soitin on tauolla. Yksi painallus jatkaa lämmenneellä yhteydellä 2 s kuluessa samasta kohdasta kolmella raidalla. |
| B2 | Toista B1 60 s lukituksella. | Sama tulos kuin B1. Kirjaa palautusviesti, jos se ilmestyy. |
| B3 | Tarkkaile, eteneekö näyttö lukituksen jälkeen ilman ääntä. Jos näin käy, odota 2 s ja kirjaa tila. | Kello pysähtyy ja soitin ohjaa jatkamaan samasta kohdasta. Raportoi myös, jos vikatilanne ei toistu. Äänetön etenevä näyttö ilman palautumista pysäyttää hyväksynnän. |
| B4 | Paina Soita kolmesti nopeasti lukituksen jälkeen. | Yksi toisto, ei kaikua tai päällekkäisiä raitoja. |
| B5 | Lukitse 20 s kesken kylmän latauksen, avaa ja paina Soita. | Lataus ja toisto jatkuvat hallitusti, virhettä tai itsestään alkanutta ääntä ei ilmene. |
| B6 | Lukitse kesken soiton 10 s, avaa, vaihda versiota ja käynnistä. | Kuuluu ainoastaan uusi versio alusta. |
| B7 | Siirry toiseen sovellukseen 20 s ja palaa. Toista kolmesti. Tee vielä vaihto kesken latauksen sekä sovellusvaihto ja lukitus peräkkäin. | Yksi painallus palauttaa kohdan, kaikki raidat ja miksausasetukset. Latauksen aikana sovellus näyttää ohjeen, jos uusi ele tarvitaan. |
| C | Katkaise yhteys kesken kylmän latauksen. Palauta yhteys ja käynnistä uudelleen. Käy läpi A1–A4 myös vaakanäkymässä. | Virhe näkyy ymmärrettävästi, uusintayritys toimii ja säätimet pysyvät käytettävissä. |

Kirjaa jokaisesta kohdasta PASS, FAIL tai EI TESTATTU, kelaus-/paluukohta
ennen ja jälkeen, viesti, painallusten määrä, kuuluneet raidat ja poikkeama.
B1–B7 uusitaan tuotantoehdokkaan omalla esikatselulla. Kokeile lisäksi
VoiceOverilla Soita, Tauko, versio, kelaus, mykistykset ja latauksen palaute.
Sulkeutuva välilehti, raitojen katoaminen, tahdistusvirhe tai päälle jäävä
ääni on hylkäys. B3:n vikatilanteen puuttuminen kirjataan havaintona.
[Aiempi hyväksyntä ja laitehavainnot](https://github.com/ristotoivanen/Musiikin-kartta/pull/182#issuecomment-7115817195)

## Android ja Chrome

Tee A1–A4, B1, B2, B5, B6, B7 ja C fyysisellä laitteella. Tarkista lisäksi
lähtö puhelun tai muun ääntä käyttävän sovelluksen jälkeen ja MP3:n avaus
Androidin Lataukset-näkymästä. Tee vähintään yksi kylmä käynnistys
mobiilidatalla. Kokeile TalkBackilla pääohjaimet. Käytä samoja
hyväksymiskriteereitä ja kirjaa niin laitteen kuin output-reitin tiedot.

## Julkaisun jälkeinen savukoe

1. Vahvista julkaistun commitin, JS- ja CSS-viitteiden sekä bundletiedostojen
   tiivisteet. Käytä uutta selainprofiilia ja vanhaa tuotantoprofiilia.
2. Pyydä kaikkien kuuden raidan alue `bytes=100-199`. Vastaus on 206 ja
   täsmälleen 100 oikeaa tavua. Tarkista molemmat MP3-lataukset.
3. Avaa molemmat kappalelinkit. Käynnistä, vaihda versiota, kelaa, loopita,
   mykistä, avaa sointukartta ja varmista pysäytys myös poistuttaessa.
4. Tee lyhyt lukitus- ja sovellusvaihtokoe iPhonella ja Androidilla. Varmista,
   että vanhan profiilin äänenvoimakkuus ja sointuvihjeet säilyivät.

## Palautus

Palauta julkaistun D2-muutoksen commit tai squash yhdellä revert-PR:llä.
Palautus palauttaa myös harjoittelijan versiotunnisteet ja bundlet.
Älä tyhjennä käyttäjien sivustodataa. Toista savukoe ja varmista, että
tuotannon palautettu mediaelementtisoitin lukee samat asetukset.
Kiireellisessä äänihäiriössä sivukohtainen `?soitin=vanha` ohjaa
varasoittimeen siksi aikaa, kun omistaja valmistelee revertin.
