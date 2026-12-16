# #225 L4.2 — yhteensopivuusjulkaisu A ja palautus B:stä

## Julkaisujen sisältö

**A:** historiallinen main `68b8a772ac228371744e32b7fbc84c500b073687`, johon on lisätty Ensikeikan yhteinen V1-kirjoittaja #236:sta, Riffikaiun vanhan kirjoittajan tuntemattomien kenttien säilytys sekä lukumerkintöjen tallentaminen sisältökohtaisiin avaimiin, myös poistoille. Ensikeikan vanha viiden kappaleen käyttöliittymä ja Riffikaiun vanhat käyttötavat ovat edelleen käytössä. A säilyttää historiallisen `practice`-kentän B:n migraatiota varten, jos se on vielä pelitallenteessa. Kitaraharjoittelija ja Riffikaiku käyttävät samaa IndexedDB- ja Web Locks -kirjoitusprotokollaa kuin B. A säilyttää B:n erillisen Riffiharjoitus-avaimen ja Riffikaiku-pelin ennätyskentän. Julkaisualueen kokoaja ja HTTP-tarkistin ovat #234:n versiosta `79e39603f6109cd2d391da575807626e838c0c0c`. Sallintalista vastaa historiallisessa mainissa olemassa olevia sivuja ja lisenssejä.

**B:** lopullinen, erikseen hyväksyttävä RC. Sisällytä siihen hyväksytty #236, Riffikaiun erillinen harjoitusavain ja lukumerkintöjen korjaus ja kokoa julkaisu samalla hyväksytyllä #234:n menetelmällä. Tee #237:n ja Riffikaiun tallennushaaran yhdistämisessä uusi bundle lähteistä niiden yhteiseen puuhun. Varmista myös #237:n fyysinen Safari-koe erikseen.

## Todentaminen ennen B:n käyttöönottoa

1. Aja A:n koonti lukitulla Git-commitilla ja tuotantoprofiililla. Tallenna Git-puu, SHA-256-manifesti, Pages Functions -tiivisteet ja koonnin asetukset. Tarkista tiedostolista lähtö-mainia vasten. Julkaisualueen ulkopuoliset lähteet ja testit kuuluvat repon puolelle. A:n näkyvien sivujen ja äänten on vastattava mainia lukuun ottamatta tallennuskorjauksia ja niiden resurssiviitteitä.
2. Käytä omistajan luvalla erillistä Pages-testiympäristöä, jossa tuotantoverkkotunnusta ei ole kytketty. Anna sille samat build-, tuloshakemisto-, Functions- ja HTTP-asetukset kuin suunnitellussa tuotantopolussa. Valitse sinne oma Git-kohde ja tuota A ja B. Käynnissä oleva K1–K7-koe käyttää omaa varattua ympäristöään; sovi vuorosta tai käytä muuta erillistä projektia. Vertaa kumpaakin julkaistua deploymentia `tarkista-julkaisu.py`:llä oikeaan Git-manifestiin. Tarkista myös Range, 416, HEAD, uudelleenohjaukset, ulkopuolelle rajatut tiedostot ja HTTPS.
3. Vaihda koko A → B → A → B -koe saman testioriginin aliaksessa ja selaimen samassa testiprofiilissa. Kiinnitetyt eri deployment-osoitteet sopivat sisältövertailuun, mutta niillä on eri LocalStorage. Aja koontien palautustesti, tarkoitukselliset poistot ja usean välilehden kirjoitukset sekä neljän tunnin välimuistiasetus. Varmista lisäksi vanhaan bundletunnisteeseen osuvan lämpimän välimuistin ja historiallisena auki jätetyn sivun jäännösriski erillisellä testiprofiililla.
4. Vasta omistajan erillisillä hyväksynnöillä: julkaise A tuotantoon ensin. Varmista oikealla tuotanto-originilla A:n sisältö, manifesti ja Functions, ja kirjaa kelvollisen tuotantodeploymentin tunniste. Cloudflare Pagesin palautusvalinta edellyttää onnistunutta tuotantodeploymentia. Pelkkä esikatselu ei kelpaa tuotannon palautuskohteeksi. Varmista A:n saatavuus uudelleen ennen B:tä. [Cloudflare Pagesin palautukset](https://developers.cloudflare.com/pages/configuration/rollbacks/) · [Pagesin esikatselut](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
5. Julkaise B vasta, kun hyväksyntä, A:n palautuksen harjoitus ja vanhojen välilehtien riskipäätös ovat kunnossa. Jos B täytyy perua, valitse käyttöön kirjattu A-tuotantodeployment. Tarkista uudelleen manifesti, äänten Range-vasteet ja tallennusten savukoe. Säilytä myös A:n uudelleenjulkaisukelpoinen Git-commit ja manifesti siltä varalta, että Cloudflaren palautusvalinta ei ole käytettävissä. Historiallinen A:ta edeltävä deployment on vaarallinen Ensikeikan V1-kirjoittajille.

Paikallinen koonti ilman Cloudflare-toimia:

```sh
python3 tools/julkaisu/kokoa-julkaisu.py --profiili tuotanto --revision HEAD --tulos /tmp/mk-A
# Kun erilliset testijulkaisut on hyväksytysti luotu, tarkista niiden manifestit.
python3 tools/julkaisu/tarkista-julkaisu.py "$A_PINNED_URL" --manifesti /tmp/mk-A/julkaisu-manifesti.json --revision "$A_COMMIT" --profiili tuotanto
node tools/julkaisu/tarkista-yhteensopivuus.mjs /tmp/mk-A /tmp/mk-B chromium
node tools/julkaisu/tarkista-yhteensopivuus.mjs /tmp/mk-A /tmp/mk-B webkit
```

## Historialliset välilehdet

- **Mitä voidaan tehdä.** Sisältötiivisteinen JS-osoite ja uudelleen validoitu HTML korjaavat seuraavan sivulatauksen. A ja B tallentavat lukumerkinnän sisältökohtaiseen avaimeen. Historiallisen yhdistelmälistan kirjoitus ei voi kumota uuteen avaimeen jo tallennettua merkintää tai poistoa. Ensikeikan A ja B käyttävät samaa Web Locks -lukkoa. B:n erillinen Riffiharjoitus-avain kestää myös historiallisen pelin kirjoituksen. Tarjoa tai viesti sivun päivittäminen, pidä A käytössä ennen toisen Ensikeikan keikan avaavaa B:tä ja valvo siirtymää ennen julkaisupäätöstä.
- **Mitä palvelin ei hallitse.** Jo ladattu historiallinen JavaScript voi käyttää LocalStoragea verkkoa kysymättä. HTTP-välimuistin puhdistus, palvelintyöntekijän aktivointi ja uuden koodin lukot eivät takautuvasti pysäytä tätä kirjoittajaa. Selaindatan tyhjentäminen poistaisi myös käyttäjän saavutuksia. Originin vaihto katkaisisi pääsyn samaan tallenteeseen ja muuttaisi julkaisun toimintaa.
- **Jäännösriski.** Ensikeikan ja teorian vanhoja välilehtiä ei voi tunnistaa kattavasti ulkoa. Teorian historiallinen välilehti voi yhä ylikirjoittaa vain vanhassa listassa olevia merkintöjä ja näyttää vanhentunutta tilaa. Sisältökohtaiseen avaimeen jo tallennettu arvo on ensisijainen, joten historiallisessa sovelluksessa tehty muutos kyseiseen sisältöön ei siirry takaisin A:han tai B:hen. A pienentää riskiä vain välilehdissä, jotka todella lataavat yhteensopivan koodin. Tuotantopäätöksessä tarvitaan omistajan suhtautuminen tähän riskiin ja selkeä ohje käyttäjille. Web Locks puuttuu joistakin selaimista tai ympäristöistä; niissä rinnakkaiset kirjoitukset eivät saa samaa takuuta.

## A:n regressioportti

`.github/workflows/a-julkaisun-regressio.yml` tarkistaa Draft #240:n HEADin Git-puun ja asentaa riippuvuudet `npm ci`:llä. `npm run check` ajaa A:n kaikki yksikkötestit ja A:n rakennusgeneraattorit. Julkaisuportti varmentaa uudelleenkoonnin sekä sen, että A:n oma julkaisualue ja manifesti ovat toistettavia. `audioRange.test.ts` käyttää varsinaista Pages Functionia. Tarkistimen Python-testit mallintavat HTTP-palvelimen ja syöttävät sille virheitä, kuten puuttuvan tiedoston, väärän manifestin sekä Range- ja uudelleenohjausvirheitä.

Playwright-portissa ovat Ensikeikka, historian navigointi ja teoriaosoitteet, Kitaraharjoittelija, vanha Riffikaiku ja natiivin IndexedDB:n tallennusprotokolla. Alkuperäiset työpöytä- ja puhelinprojektit käyttävät Chromiumia. WebKit ajaa lisäksi Ensikeikan ja tallennusprotokollan. Historiallisen Riffikaiun näppäimistötesti odottaa Chromiumin sarkainjärjestystä, joten se ajetaan alkuperäisissä projekteissa. Oppimiskarttaa, Sointuhaastetta, uutta Riffiharjoitus-näkymää ja B:n uusia pelejä koskevat testit kuuluvat B:n porttiin. A/B-versionvaihto käyttää erikseen koottuja A:n ja B:n julkaisualueita samalla originilla. GitHub-työnkulku käyttää lukuoikeuksia ja kokoaa julkaisualueen runnerin väliaikaishakemistossa.

## Git-palautuksen puutarkistus

Tarkista A:n ja B:n Git-puut ennen paikallista palautusharjoitusta. B:n päälle muodostetun palautuscommitin puu on A:n puu, myös silloin kun B:ssä on lisätty tai poistettu tiedostoja. B:hen palattaessa puu on täsmälleen päätöksessä hyväksytyn B:n puu. Uusi commit muuttaa manifestin `commit`-kenttää myös silloin, kun Git-puu on sama. Vertaa silloin manifestien tiedosto- ja Functions-osioita sekä tarkista julkaisu palautuscommitin tunnisteella. Manifestin koko tiedoston SHA-256 kuuluu yhteen tiettyyn committiin.
