# Ensikeikan palautuskoe (#225 L4)

## Tallenne ja toistettu vika

Ensikeikka käyttää saman originin LocalStorage-avainta `musiikin-kartta:ensikeikka`. Main `68b8a772ac228371744e32b7fbc84c500b073687` ja alkuperäinen RC `60861de64717436f382e4f7da6b72d1243290dfc` kirjoittavat molemmat muodon `{ version: 1, completed: number[] }`. Main näyttää kappaleet 1–5 ja tallentaa vain niiden tunnisteet. RC tuntee kappaleet 1–9, lukee jokaisen keikan yhtenäisen alun ja säilyttää kirjoittaessaan kokonaislukutunnisteet myös oman luettelonsa ulkopuolelta. Korjaus lukee aiemman tallenteen suoraan, joten avaimen siirtoa tai muunnosta ei tarvita.

Alkuperäinen toisto käyttää samassa selainprofiilissa saman originin koonteja. Mainissa oleva `[1,2]` muuttuu RC:ssä muotoon `[1,2,6]`. Mainin avaaminen säilyttää sen. Kappaleen 3 suorittaminen mainissa korvaa tallenteen arvolla `[1,2,3]`, jonka RC lukee seuraavan kerran.

Main kirjoittaa saman `[1,2,3]`-arvon myös silloin, kun käyttäjä ensin valitsee **Aloita alusta** ja tekee sitten kappaleet 1–3. Suljettu RC-välilehti ei näe välivaihetta, sillä mainin nollaus poistaa avaimen. Erillinen kopio, toinen LocalStorage-avain tai IndexedDB suojaisi kappaleen 6 ylikirjoitukselta, mutta main ei voisi tyhjentää kopiota. Automaattinen yhdistäminen palauttaisi tarkoituksella poistettuja suorituksia. Pelkän puuttuvan avaimen tarkistus ei riitä, jos käyttäjä ehtii tehdä uuden tallenteen.

### Muut selaintallennukset

| Tieto | Mainin ja RC:n vertailu |
| --- | --- |
| Riffikaiun harjoituskuittaukset | Mainin kirjoittaja korvaa avaimen `musiikin-kartta:riffikaiku:v1` ilman RC:n `practice`-kenttää. Chromiumissa ja WebKitissä RC:ssä tehty kuittaus säilyi mainin avaamisessa ja katosi, kun mainissa valittiin Virtuaalikitara. Kenttään kuuluvat myös viimeksi harjoiteltu vaihe ja mikrofonin kuulemat kerrat. Palautukseen tarvitaan Riffikaiulle oma suojaus. |
| Teorian lukumerkinnät | Molemmat versiot käyttävät `musiikin-kartta:luvut`-avaimen tunnistelistaa. Tuore main-sivu lukee koko listan, myös sille tuntemattomat tunnisteet. Auki jäänyt vanha lukusivu voi sen sijaan kirjoittaa lataushetkellä lukemansa listan ja kadottaa toisen välilehden myöhemmän muutoksen. |
| Kitaraharjoittelijan tulokset ja asetukset | V1–V3-migraatio, V3-kirjoittaja, skaala- ja moodipolkujen avaimet, sointuvihjeet ja kappaleen äänenvoimakkuuden tallennusmuoto ovat samat tarkistetuissa versioissa. Lähdevertailussa ei löytynyt Ensikeikan vikaa vastaavaa formaattieroa. |
| Uuden aihelistan näkymä ja sointuhaasteen ennätykset | Uuden version avaimet ovat erillisiä, eikä main kirjoita niihin. |

## Valmisteltu palautuskohde

Käytä ensimmäisenä palautuskohteena main-pohjaista koontia, johon on vaihdettu Ensikeikan kirjoituslogiikka. Vanha käyttöliittymä ja sen kappaleet 1–5 säilyvät. Vanha jo julkaistu Cloudflare-deployment voi edelleen tuhota uudempia suorituksia. Myös selaimen auki jäänyt, korjaamaton main-välilehti voi kirjoittaa vanhalla tavalla. Ensimmäisen käyttöönoton suunnitelmassa pitää huomioida nämä vanhat välilehdet ja testata sama origin sekä lämmin välimuisti ennen hyväksyntää.

Jos julkaisuvirhe voidaan rajata muualle sivustoon, korjaa se uudella julkaisulla, joka säilyttää yhteensopivan Ensikeikan koonnin. Varhaisessa käyttöönotossa yhteensopivan vanhan version voi julkaista ennen toisen keikan käyttöönottoa, jolloin valmistellusta koonnista tulee palautuskohde. Jo ladatun historiallisen välilehden JavaScriptiä kumpikaan menettely ei vaihda kesken istunnon.

Sekä uudempi Ensikeikka että valmisteltu palautuskoonti käyttävät samaa tallennusmoduulia. Kirjoitus lukee tuoreen tallenteen, lisää käyttäjän juuri suorittaman käytettävissä olevan kappaleen ja säilyttää muut tunnisteet. **Aloita alusta** poistaa saman avaimen ja kaikki keikkojen suoritukset kummassakin versiossa. Mukana olevat Chromium, WebKit ja Firefox sarjallistavat operaatiot originin Web Locks -lukolla. Selaimet ilman Web Locks -tukea voivat tallentaa normaalisti yksittäisestä välilehdestä, ja yhtäaikaisten kirjoitusten sarjallistaminen jää tällöin takaamatta. Estetyssä tai täydessä tallennustilassa peli etenee välilehden muistissa ja kertoo, ettei tallennus onnistunut. Epäonnistuneen nollauksen jälkeen levylle jäänyt arvo voi näkyä uudelleen latauksessa.

### Koonti ja koe erillisissä työpuissa

Aja komennot L4-haaran juuresta. Valitse uudet hakemistot ja käytä riippuvuuksille kunkin version lukitustiedostoa.

```sh
l4_root="$PWD"
historical=68b8a772ac228371744e32b7fbc84c500b073687
original_rc=60861de64717436f382e4f7da6b72d1243290dfc
git worktree add --detach ../225-l4-historical "$historical"
git worktree add --detach ../225-l4-original-rc "$original_rc"
git worktree add --detach ../225-l4-rollback "$historical"
git -C ../225-l4-rollback apply --index --unidiff-zero \
  "$l4_root/tools/julkaisu/ensikeikka-palautus-main.patch"
cp "$l4_root/ensikeikka/progress.ts" ../225-l4-rollback/ensikeikka/progress.ts
(cd ../225-l4-rollback && npm ci && npm run build:ensikeikka)
npm run build:ensikeikka
for browser in chromium webkit firefox; do
  node tools/julkaisu/tarkista-ensikeikka-palautus.mjs \
    ../225-l4-historical ../225-l4-original-rc ../225-l4-rollback "$browser"
done
npx vitest run tests/ensikeikka-progress.test.ts
```

Selainmatriisi palvelee koonnit samasta paikallisesta HTTP-originista. HTML tarkistetaan jokaisella versiovaihdolla ja JS sekä CSS saavat neljän tunnin välimuistiajan. Testi laskee JS-bundlejen HTTP-vastaukset ja tarkistaa, että paluu samalle versiolle käyttää jo välimuistissa olevaa bundlea. Säilymisvaatimuksen negatiivisen kontrollin saa ajamalla saman komennon kolmantena argumenttina `../225-l4-historical` valmistellun palautuskoonnin sijaan. Tällöin säilymisväitteen pitää hylätä vanhan kirjoittajan tuottama `[1,2,3]`-tallenne.

Tarkista, että palautuskoonnin diffi mainiin rajautuu yhteiseen tallennusmoduuliin, vanhan pelin kytkentään ja Ensikeikan generoituun hakemistoon. Kiinnitä koonnin lähdecommit, Git-puu ja artefaktin manifesti. Aja julkaisukanavan samat rajaus- ja eheystarkistukset sekä hyväksyntäkokeet kuin lopulliselle RC:lle. Valmistele omistajan hyväksymä tapa julkaista tämä artefakti uudelleen tuotannon samaan originiin, jos julkaisu täytyy perua. Varmista ennen mahdollista tuotantojulkaisua, että valmistellun artefaktin käyttöönotto onnistuu käytettävillä Cloudflare-oikeuksilla. Kytke tämä pöytäkirja lopullisen RC:n palautusohjeeseen. #234:n julkaisualueen kokoajan ja Pages Functionsin yhteensopivuus täytyy varmistaa myös palautuskoonnilla ennen käyttöönottoa.
