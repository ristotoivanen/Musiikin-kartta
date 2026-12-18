# #225 — Julkaisuehdokkaan hyväksyntä ja palautus

## Versio ja päätös

Kirjaa ehdokkaan commit, Git-puu, Cloudflaren kiinnitetty esikatselu ja esikatselun julkaisuartefaktin tunniste issueen #225 ennen kokeita. Käytä samaa kiinnitettyä osoitetta kaikissa hyväksyntäkokeissa.

| Tarkistus | Merkintä |
| --- | --- |
| Riippumaton katselmoija, päiväys ja testattu Git-puu | |
| C-korjausten beta-yhdistämispäätös | |
| iPhone/Safari ja Android/Chrome | EI TESTATTU |
| Firefox oikealla äänilaitteella | EI TESTATTU |
| VoiceOver ja TalkBack | EI TESTATTU |
| Oikea kitara ja mikrofoni | EI TESTATTU |
| Omistajan hyväksymä julkaisusisältö ja jäännösriskit | |
| Omistajan tuotantojulkaisupäätös ja ajankohta | |

- Varmista, että julkaistava main-yhdistämispuu täsmää testattuun RC-puuhun komennolla `git merge-tree --write-tree <main-SHA> <RC-SHA>`. Jos beta tai RC muuttuu tai C-korjaukset yhdistetään eri puuhun, sovita RC uudelleen ja aja tarkistukset uudelle puulle.
- Tarkista #225:stä portit, välimuistin päivitys- ja palautustestit, saman originin tallennuskokeet, PDF, artefaktin manifesti ja rajaus. Käy läpi koko main–RC-diffi. Luovuta katselmoijalle samat täsmälliset tunnisteet.
- Varmista Cloudflare-hallinnassa julkaisuhaara, julkaistavan hakemiston rajaus, nykyinen tuotantojulkaisu, palautustoiminto ja selainten välimuisti. RC-esikatselun rajaus on tarkistettava erikseen mahdollisessa tuotantoon viennissä.
- Kuittaa kokeilupelit ja jäännösriskit omistajan päätöksellä. Julkaisu ajoitetaan hetkeen, jolloin omistaja voi seurata ensimmäiset neljä tuntia. Pidä lupa ja julkaisu erillisinä vaiheina.

## Fyysinen hyväksyntäkoe

Kirjaa jokaiseen kokeeseen testaaja, päiväys, RC-commit ja Git-puu, esikatseluosoite, laite, käyttöjärjestelmä, selainversio, verkkotapa ja äänilaite. Merkitse jokainen rivi PASS, FAIL tai EI TESTATTU ja tallenna havaitut viestit ja toistovaiheet. Käytä erillistä testiprofiilia. Säilytä lämpimän välimuistin ja tallennusyhteensopivuuden kokeessa saman profiilin tiedot. Pöytäkirjan kylmäkäynnistyskoe käyttää omaa yksityistä ikkunaa.

1. **D2, iPhone / Safari ja Android / Chrome.** Avaa kiinnitetystä esikatselusta `/kitaraharjoittelija?kappale=yksi-sointu-kaksi-askelta-normaali`. Suorita [näytteen, toiston ja keskeytysten pöytäkirjan A–E](../225-a-aanentoisto/laitetesti.md) ★-rivit molemmilla laitteilla. Käy läpi molemmat versiot, mykistykset, kelaus, looppi, laite- ja sovellusvaihto sekä varasoitin `&soitin=vanha`. Vaimenna kitararaita ja soita mukana. Merkitse kuultu tahdistus ja mahdollinen katkos.
2. **Firefox oikealla äänilaitteella.** Tee [pöytäkirjan osa F](../225-a-aanentoisto/laitetesti.md#f-firefox-työpöydällä-oikea-äänilaite) oikeilla kaiuttimilla tai kuulokkeilla. Kirjaa jokainen `resumeMs` ja `etenee`, selaimen versio, paluun kohdassa näkyvä viesti ja tarvittujen painallusten määrä. Tarkista myös toisto toiselle välilehdelle siirtymisen ja äänilaitteen vaihdon jälkeen.
3. **VoiceOver / TalkBack ja näppäimistö.** iPhonessa VoiceOver ja Safarilla sekä Androidissa TalkBack ja Chromella. Etsi neljä pääosiota, avaa yksi Ydinopinto, käytä Toista ja Merkitse tehdyksi ja palaa aiheeseen. Tarkista, että kohdistus pysyy näkyvissä ja että nimet, painike- ja lataustilat sekä virheet luetaan. Toista D2-pöytäkirjan D5. Työpöydällä käy päävalikko ja tahdit läpi sarkaimella sekä näppäimistön aktivoinnilla.
4. **Kosketus ja suurennus.** Kaksoisnapauta harjoituksen ohjainta Rytmissä ja Soinnuissa. Ohjaus toimii eikä sivu zoomaa. Nipistä samalta alueelta ja Sävelverkon laudalla. Zoomaus ja vieritys toimivat. Suurenna teksti 200 %:iin, käännä puhelin kesken Rytmin harjoituksen ja palaa etusivulle. Tarkista luettavuus, kohdistus ja ohjainten käytettävyys.
5. **Oikea kitara ja mikrofoni.** Avaa Riffiharjoitus ja viritin. Estä lupa ja tarkista selkeä palaute. Anna lupa selaimen sivuasetuksista. Soita matala E ja A, tarkista näkyvä sävel ja viritysmittarin muutos. Aloita harjoitus ja poistu siitä. Kuuntele, että ääni loppuu ja tarkista, että selaimen mikrofonimerkki sammuu. Kirjaa myös käytetty kitara, mikrofoni ja audioreitti.
6. **Ensikeikan Safari-koe.** Avaa `/pelit/ensikeikka/#harjoitus-3`, vaihda keikkalistaan ja palaa selaimen Takaisin-painikkeella. Tarkista, että sama harjoitus näkyy. Lataa uudelleen fyysisessä Safarissa ja varmista, että harjoitus avautuu ilman kaatumista.

Keskeytä arvio ja kirjaa FAIL, jos välilehti kaatuu, toisto alkaa itsestään tai jatkuu poistumisen jälkeen, raita katoaa, raidat erkanevat tai edistymismerkintä häviää.

## Palautuksen valmistelu

- Lähtötilan tuotantolähde on main `68b8a772ac228371744e32b7fbc84c500b073687`, Git-puu `d39540c7c5449b4541194a59d82b125136005966`. [GitHub](https://github.com/ristotoivanen/Musiikin-kartta/commit/68b8a772ac228371744e32b7fbc84c500b073687)
- Vanhan julkaisun kiinnitetystä osoitteesta tarkistettiin saatavuus ja Kitaraharjoittelijan JS-bundlen vastaavuus mainiin. Tarkista vielä hallintapaneelista omistajan käyttöoikeus ja että tuotantopalautus on mahdollinen juuri ennen julkaisua. [Aiempi kiinnitetty julkaisu](https://861a75ac.musiikin-kartta.pages.dev)
- **Välitön palautus:** käytä omistajan tarkistamaa tuotantojulkaisua Cloudflare Pagesin palautusnäkymässä, jos se on saatavilla palautuskohteena. Jos tuotantopalautus puuttuu, tee palautus-PR, joka peruu julkaisun merge-commitin `git revert -m 1 <merge-SHA>`. Varmista PR:n puu suhteessa kirjattuun palautuskohteeseen. Säilytä nykyinen mainin historia.
- **Laukaisijat:** sivun lataus tai navigaatio rikki, ääniraidat eivät kuulu tai pysy tahdissa, ääni jää päälle, edistymistiedot katoavat tai laajat virheet havaitaan selaimissa. Kirjaa havaintoaika, osoite ja vaikutus ennen kuin vaihdat version.
- Palautuksen jälkeen tarkista vanhan version HEAD ja Cloudflare-julkaisu. Aja S1, S2, S4, S5, S6 ja S8. Selainten tallennuksia ja välimuistia ei tyhjennetä. Aiempaan versioon palaava pelaaminen voi tallentaa vähemmän kenttiä Ensikeikassa ja Riffikaiussa. Testaa tämä erillisillä testitallenteilla, jos palautus kestää.
- Harjoittele Git-palautus ja saman originin vaihto eristetyssä työpuussa tai paikallispalvelimella. Tulosta vanhan puun vertailutulos ja kirjaa testiprofiilin säilyneet avaimet issueen #225.

## Tuotannon savutestit

Tee kokeet vain omistajan hyväksymän tuotantojulkaisun jälkeen. Uusi S1–S5 neljän tunnin kuluttua ja tallenna havainnot issueen #225.

| Tunnus | Koe ja odotus |
| --- | --- |
| S1 | Avaa etusivu ja kulje valikon neljän pääosion kautta takaisin. Oikea osio korostuu. |
| S2 | Avaa vanhat kirjan ankkurit, `/harjoitustaustat`, `/#harjoittelija` ja `/otelautaharjoittelija?toonikka=A&asteikko=dorian`. Kohde ja valinta ovat oikein. |
| S3 | Avaa vanhan Otelautaoppaan aiemmin käyttänyt profiili. Käy Sävelverkossa ja Sointupajassa. Otelauta näkyy normaalisti lämpimällä välimuistilla. |
| S4 | Avaa profiili, jossa on vanhoja merkintöjä. Kirjan, Ydinopinnon, Ensikeikan, Riffikaiun ja Kitaraharjoittelijan tiedot säilyvät. |
| S5 | Tarkista HTML:n JS- ja CSS-versiot, MP3:n 206-aluevaste ja tavut sekä tuotannon tiedostojen vastaavuus hyväksyttyyn manifestiin. |
| S6 | D2:n molemmat versiot käynnistyvät. Tauko, kelaus, mykistykset, looppi ja versionvaihto toimivat. Varasoitin avautuu omalla parametrillaan. |
| S7 | iPhone ja Android. Tee D2-pöytäkirjan A1, A3, A5, A8, B1 ja B7 ja kirjaa poikkeamat. |
| S8 | Avaa Rytmi, Sävelnimet, Otelauta ja Soinnut. Kuuntele ja pysäytä. Siirry pois kesken ja tarkista tallennus. |
| S9 | Avaa Sävelkorvan Mikä aste soi, Tunnista sointutyyppi ja Mikä sointu tulee. Kysymys kuuluu ja vastaus tarkistuu. |
| S10 | Avaa fyysisessä Safarissa Ensikeikan ensimmäinen keikka ja suora harjoitusosoite. Selainnavigointi ja uudelleenlataus toimivat. |
| S11 | Avaa Riffikaiku ja viritin. Tarkista mikrofonin salliminen ja estäminen sekä toistosta poistuminen. |
| S12 | Avaa Sointupaja, tasot 1 ja 4, ja Sävelverkon neljä tilaa. Tarkista tallennus ja kokeilumerkinnät. |
| S13 | Soittopakin Otelautaopas avaa vanhan oppaan. BETA-otelautaopasta ei ole julkaisuartefaktissa. |
| S14 | Julkisessa Kappaleharjoittelijassa diagnostiikkaparametrit eivät avaa kehitystoimintoja. Rytmin harjoituksessa näkyvät oppilaan ohjeet. |

## Julkaisutiedoteluonnos

### Musiikin kartta uudistui

Oppimiskartassa on kahdeksan aihetta. Rytmin, Sävelnimien, Otelaudan ja Sointujen Ydinopinnoissa voit kuunnella esimerkin ja kokeilla harjoitusta itse. Tulostettava teoriaopas on päivitetty.

Musapelit löytyvät omasta osiostaan. Ensikeikka sai toisen illan, ja Riffikaiussa voi harjoitella myös oikealla kitaralla. Sävelverkko ja Sointupaja ovat kokeiluja. Soittopakista löydät otelautaoppaan ja virittimen.

Aiemmat osoitteet ja selaimeen tallentamat merkintäsi säilyvät. Palautetta voi antaa sivuston palautekanavassa.
