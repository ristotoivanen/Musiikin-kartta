# Hallittu Pages-julkaisu ja julkaisuportin luottamusraja (#225)

## Valittu käyttöönotto

| Malli | Luottamus ja käyttöönotto |
| --- | --- |
| **A · Omistajan tarkistus kiinnitetyltä Git-versiolta** | Valinta ensimmäiselle A:lle ja B:lle. Omistaja ajaa tarkistuksen puhtaassa, katselmoidussa checkoutissa ja hyväksyy täsmällisen raportin. Ainoa kirjoittava vaihe on erikseen käynnistetty Pages-julkaisu. GitHubin tarkistuksen nimestä tai PR:n omasta koodista ei muodostu julkaisulupaa. |
| **B · `pull_request_target`** | Toimitettu PR-tarkistus käyttää oletushaaran työnkulkua ja sen `github.workflow_sha`-versiota. PR-kärki ja yhdistetty testipuu haetaan Git-datana. Tokenilla on `contents: read` ja `pull-requests: read`. GitHubin julkisen repon tapahtumaesto, samannimisten tarkistusten kohdistus ja vanhojen vihreiden tulosten mitätöinti on ratkaistava ja koestettava ennen pakollisuutta. |
| **C · GitHub App** | Tarkistus voidaan sitoa omaan luotettuun tarkistuslähteeseen ja päivittää kohdehaaran edetessä. Tämä vaatisi sovelluksen, ylläpidon ja erillisen päätöksen. |

Omistaja käyttää käsin ajettavaa porttia yhdistämispäätökseen ja antaa erillisen luvan tuotantojulkaisulle.
Automaattinen GitHubin merge-esto puuttuu ja sen käyttöönotto jää myöhempään kehitykseen. GitHubin `workflow_dispatch` kelpaa omistajan käynnistystavaksi vain,
jos työnkulun lähde ja ajetun version valinta ovat luotettuja. Tässä käytetään paikallista luotettua
checkoutia, jotta erillistä dispatch-työnkulkua tai GitHubiin tallennettua Cloudflare-tunnistetta ei tarvita.
[GitHubin tapahtumakäytäntö](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target#default-policy-for-pull_request_target)
ja [vaaditut tarkistukset](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks).

## PR:n varmennus ja suojattujen tiedostojen huolto

Omistaja avaa erillisen puhtaan työpuun katselmoituun täyteen `TYOKALUT_SHA`:han, hakee tarvittavat
Git-objektit ja ajaa:

```sh
python3 -B tools/julkaisu/valvo-pr.py --repo ristotoivanen/Musiikin-kartta --pr "$PR" \
  --luotettu "$TYOKALUT_SHA" --tulos-json "$TARKISTUSHAKEMISTO/pr.json"
```

GitHub Actions käyttää lisäksi tapahtumatiedostoa tarkistuksen PR-numeron, kohdehaaran ja HEADin
sitomiseen. Tarkistus vertailee REST-PR:n tietoja GitHubin elävään kohdeviitteeseen, PR-HEADiin ja
`refs/pull/N/merge`-viitteeseen. Testimergecommitin vanhempien on vastattava basea ja HEADia. Portti
vertaa omaa `git merge-tree`-puutaan testiyhdistelyn puuhun `--odotettu-puu`-argumentilla. Lopuksi
samat elävät tiedot tarkistetaan uudelleen. Ristiriita tai vielä valmistumaton testiyhdistelmä pysäyttää
ajon. Uusi ajo käynnistetään, kun GitHubin PR-tiedot ja viitteet ovat yhdenmukaisia.

Vertaa hyväksynnän `repo`-, `pr`-, `kohde`-, `perusta`-, `head`- ja `puu`-arvoja elävään PR:ään juuri
ennen omistajan erikseen hyväksymää yhdistämistä. Tarkista myös, että raportin `luotettu` vastaa
omistajan kiinnittämää työkalukommittia. Kohdehaaran eteneminen mitätöi tämän käyttäjän hyväksynnän, vaikka GitHubissa näkyisi
vanha vihreä tarkistus samalla HEADilla. Aja uudelleen ja hyväksy uusi puu. Tarkista yhdistetyn commitin
puu ennen erillistä Pages-lupaa. Tarkistus ei lukitse GitHub-viitteitä ajon jälkeen.

Kaikki työnkulut, paikalliset GitHub Actions -toiminnot, CODEOWNERS, julkaisualueen asetukset, tarkistimet,
RC-kiinnitykset, poikkeukset, tuotanto-osoitin, julkaisun testit ja Functions kuuluvat suojaukseen.
Tavallisella portilla suojattu lisäys, poisto, uudelleennimeäminen ja muutos hylkäävät ehdokkaan.
Tämä kattaa myös työnkulun, joka lisää samannimisen tarkistuksen. GitHubin check-nimi tai yleinen
GitHub Actions -lähde ei yksin ole itsenäinen hyväksyntätodiste. Käyttöönottokoe on erillinen.

Huolto tehdään omassa PR:ssä ilman julkaistavan sisällön sivumuutoksia. Tarkista suojattujen polkujen
diff luotetusta Git-versiosta, aja ehdotettu portti eristetyssä QA:ssa ja kirjaa omistajan päätös
PR-numeroon, vanhaan luotettuun SHA:han, uuteen SHA:han ja uuteen Git-puuhun. Tämä suoritus ei saa käyttää
Cloudflare-tunnistetta. Tarkista täsmällinen GitHub-testiyhdistelmä ennen huolto-PR:n harkittua yhdistämistä.
Vasta erillisen hyväksynnän jälkeen omistaja kiinnittää uuden työkaluversion tuleviin käsiajoihin.
Jos pakollinen automaattinen sääntö joskus lisätään, huoltopolku on koestettava myös sen kanssa. Älä rakenna
yleistä ohitusta saman PR:n sisältämästä labelista tai hyväksyjäkentästä. Ainoa Code Owner ei voi hyväksyä
omaa PR:äänsä GitHubissa. Pakollinen Code Owner -katselmointi tarvitsee toisen valtuutetun henkilön tai
eri tekijän PR:n. [GitHub CODEOWNERS](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners).

### RC:n kiinnittäminen

Omistaja hyväksyy täydet RC-commitit tiedostoon `tools/julkaisu/rc-kiinnitykset.json` edellä kuvatulla
huoltomenettelyllä ja ottaa rekisterin sisältävän version luotettuihin työkaluihin ennen kuin RC:tä
siirretään tai sen release-haara poistetaan. Säilytä Git-objektit kiinteällä arkistoviitteellä ja hae
ne ennen tarkistusta. Jokainen kiinnitys on commit-tunniste. R3 torjuu sen tuomisen betaan myös toisella
haaranimellä ja mainin kautta. Vanha hyväksymätön `salli-rc-historia` tai `salli-beta-poisto` ei ohita
R3:a tai R4:ää. Squash, cherry-pick tai uudelleenkirjoitettu historia voi muuttaa SHA:t ja yhteisen
esivanhemmuuden. Pidä RC:n historia yhdistettäessä ja rekisteröi erikseen tietoisesti tuotetut uudet
commitit. RC-kiinnitys ei päättele sisällöllistä vastaavuutta. Lopulliset A/B-ehdokkaat kiinnitetään
vasta niiden valmistuttua.

## Cloudflare-koe ennen oikean projektin käyttöönottoa

Git-integroidussa **testiprojektissa** säilytä `beta`-esikatselu ja kytke ainoastaan automaattiset
tuotantodeploymentit pois Branch control -asetuksella. Pidä tuotantohaaraksi määritettynä `main`.
Varmista käytännössä, että beta-push tuottaa esikatselun ja main-push jättää aktiivisen tuotantodeploymentin
ennalleen. Pages tukee Wrangler-uploadia myös Git-integroidussa projektissa. Yhdistelmä, jossa automaattinen
tuotantojulkaisu on poissa ja beta-esikatselu jää päälle, varmistetaan koejulkaisulla ennen käyttöönottoa.
[Pages Git -integraatio](https://developers.cloudflare.com/pages/configuration/git-integration/) ja
[haara-asetukset](https://developers.cloudflare.com/pages/configuration/branch-build-controls/).

Kokeessa varmennettu Wrangler-versio on **4.171.0**. Kiinnitä luotetun asennuksen absoluuttinen
Wrangler-polku ja varmista ennen julkaisuvuoroa, että sen `--version` tulostaa täsmälleen `4.171.0`.
Kirjaa versio ja katselmoidun työkalukommitin täydet SHA:t hyväksyntäaineiston yhteyteen. Työkalu kokoaa
julkaistavan Git-commitin artefaktin
väliaikaiseen kansioon ja kopioi vain manifestissa listatut, uudelleen SHA-256-varmennetut Functions-lähteet
saman työhakemiston `functions/`-kansioon. Tiedostot luetaan Gitistä. Wrangler saa staattisen hakemiston,
täsmällisen commitin ja `--branch main` -arvon. Näin Wrangler paketoi Functions-lähteet projektin juuresta.
Koekäytössä vahvista projektin runtime-asetukset, reititys ja `206`, `416`, `HEAD`, `If-Range`, välimuisti,
vanhat osoitteet sekä `/pdf/musiikin-kartta.pdf`. [Wrangler-komento](https://developers.cloudflare.com/workers/wrangler/commands/pages/)
ja [Pages Functions Wrangler-uploadissa](https://developers.cloudflare.com/pages/get-started/direct-upload/#functions).

Koetapa:

1. Tallenna luotetun testiprojektin aktiivisen tuotannon tiedot vertailutodisteeseen ja koosta hyväksyttävä
   testiehdokas. Käytä alla molemmissa komennoissa samoja parametreja `--ymparisto koe --repo <koerepo>`
   ja `--projekti <koeprojekti>`. Käytä vain koetilin tunnistetta.
2. Anna väärä puu, väärän ehdokkaan raporttitiiviste, vanhentunut JS-versio, samassa URL:ssa muuttunut MP3,
   virheellinen vertailutodiste ja väärä aktiivinen deployment. Tarkista, ettei Wrangler-kutsua tapahdu
   eikä aktiivinen deployment muutu.
3. Julkaise luvallisella raportilla, tarkasta uusi deployment-ID, hash-osoite, commit, manifesti ja Functions.
   Toista kontrolloidulla palautuksella ja varmista A:n palautus. [K2–K7-koeajokirja](https://github.com/ristotoivanen/musiikin-kartta-julkaisukoe/blob/koeohjaus/KOEAJOKIRJA.md).
   K2 varmistaa betaesikatselun, K3 toimivan tuotantoprofiilin, K4/K5a epäonnistumisen säilyttämän deploymentin,
   K5b hallitun Git-palautuksen, K6 Pages Rollbackin ja K7 uuden onnistuneen julkaisun. K4/K5a:n pysäytysehto
   on tässä mallissa epäonnistunut tarkistus **ennen** Wrangler-kutsua.
   Aiemman Git-buildin erillinen näyttö ja hallitun Wrangler-kokeen näyttö ovat
   [K2–K7-koepöytäkirjassa](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7473527132).

K5b:n ensimmäinen manifestivarmennus sai 403/1010:n. Portti lähettää manifestilukuun tunnistettavan
`User-Agent`-otsakkeen ja `Accept-Encoding: identity`. API:n tai manifestin väärä sisältötyyppi,
HTTP-virhe, uudelleenohjaus tai väärä manifestitiiviste pysäyttää julkaisun ennen Wrangleria.
[Cloudflare 1010 -ohje](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1010/).

Kun luotettu työkaluversio vaihtuu, tee uudet raportit sen tarkalla commitilla. Uusi kohdennetusti
B:n API- ja manifestitarkistus, HTTP-hylkäykset, aktiivisen ID:n kontrolli, vanhan raportin kontrolli
ja yksi hyväksytty Wrangler-ajo testiprojektissa erillisellä julkaisuluvalla. Varmenna uuden deploymentin
alias, hash, commit, manifesti ja Functions. Aiempi autenttinen K6-rollback ja K2:n haarasäätönäyttö
säilyvät näyttönä samalle projektille ja asetuksille. Uusi ne, jos rollback-menettely tai haarasäädöt muuttuvat.

## H → A → B · omistajan päätökset ja komennot

1. **Varmenna H.** Lue Pagesin kanonisen tuotantodeploymentin UUID, hash-osoite, projekti ja lähdecommit
   Cloudflaren metadatasta. Tarkista lähdecommit Gitissä sekä elävien JS- ja media-URLien sisältö,
   Functions-lähteen tiivisteet, deploymentin build-näyttö ja todellinen Range-käyttäytyminen. Kirjaa
   aukot. Jos H julkaistiin ennen manifestia, rakenna rajattu toistettava vertailu esimerkiksi
   `kokoa-vertailuartefakti.py <H> --profiili tuotanto --asetus-commit <katselmoitu rajaus> --tulos <hakemisto>`
   ja kiinnitä tiiviste erilliseen näyttöön. H:n overlay kuvaa vertailuinventaariota. Oikea H-deployment
   ja sen luotettava vertailu on silti varmennettava. [H:n vertailuaineisto](h-vertailu.md) ·
   [Pages-projektin API](https://developers.cloudflare.com/api/resources/pages/subresources/projects/methods/get/).
2. **Ensimmäinen A.** Katselmoi A:n puu, johon kuuluvat #234 ja yhteensopivuuskorjaukset. Työkalujen oma
   käyttöönottokoe ei anna hyväksyntää. Omistajan käsitarkistus käyttää kohdassa 1 varmennettua H-aineistoa
   repon ulkopuolelta, joten A:n julkaisu ei tarvitse tulevaa A-osoitinta. Hyväksy H ↔ A:n L6/L11,
   H-varmennus, testattu A-puu ja Change/RC-katselmointi ennen A:n erillisen julkaisuluvan antamista.
   Omistaja hyväksyy asetusten muutoksen erikseen. Oikean projektin automaattisen main-julkaisun pitää
   olla pois käytöstä ennen A:n mahdollista yhdistämistä, ja betaesikatselu säilytetään.
3. **Varmenna A ennen B:tä.** Tallenna A:n deployment-ID, hash-osoite, Git-commit ja puu sekä elävän
   manifestin SHA-256 alias- ja hash-osoitteesta. Varmenna Function-lähteiden tiivisteet ja reititys,
   Range sekä vanhat URLit. Päivitä sen jälkeen `edellinen-tuotanto.json` erillisellä suojatulla huolto-PR:llä
   varmennettuun A:han, `asetus_commit: null`. Omistaja kiinnittää osoittimen sisältävän katselmoidun version
   luotettuihin työkaluihin. B vaatii saman A:n osoittimessa, vertailutodisteessa ja Cloudflaren aktiivisena
   tuotantona. Noudata [korjatun julkaisuajokirjan](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7442959108)
   A/B-saumoja ja vähintään 24 tunnin siirtymää.
4. **B.** Lukitse lopullinen B:n puu, suorita L9 ja A ↔ B:n L6/L11 molempiin suuntiin sekä julkaisuajokirjan
   muut testit. Sido erillinen B-lupa B-raporttiin vasta uudelleen kootun yhdistetyn Git-puun ja paikallisen
   raportin varmistuttua. B:n epäonnistuessa valitse Pages Rollbackissa nimenomaan varmennettu A:n
   deployment-ID. Varmista A uudelleen commitista, manifestista, alias- ja hash-osoitteesta sekä R3-savukokeella.
   Säilytä A:n deployment ja palautustiedot ennen B:tä. Git-puun palauttaminen vaatii uuden varmennuksen
   ja erikseen luvitetun Wrangler-julkaisun, jos palautettu puu halutaan Pagesiin.
   [Pages Rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/).

Vertailutodiste on omistajan hallussa työpuun ulkopuolella. Tallenna alla olevat kentät varmennetusta H:sta
A:ta varten ja varmennetusta A:sta B:tä varten. Tallenna raa'an varmennusaineiston tiiviste
`todiste_sha256`:een. Tarkistus käyttää vertailutodisteen ja aineiston tiedostoja erikseen.

```json
{
  "versio": 1,
  "vaihe": "H",
  "deployment": "<Cloudflare UUID>",
  "deployment_url": "https://<deployment>.<projekti>.pages.dev",
  "alias": "https://<tuotantoalias>",
  "lahdecommit": "<40 heksamerkkiä>",
  "asetus_commit": null,
  "profiili": "tuotanto",
  "manifesti_sha256": "<64 heksamerkkiä>",
  "hyvaksyja": "<omistaja>",
  "hyvaksytty": "VVVV-KK-PP",
  "functions": {"functions/assets/audio/[[path]].ts": "<64 heksamerkkiä>"},
  "todiste_sha256": "<64 heksamerkkiä>"
}
```

Omistajan erillisessä työpuussa, tuotantoon yhdistämisen jälkeen ja automaattisen
tuotantodeploymentin ollessa pois käytöstä:

```sh
# Esimerkki testiprojektille. B:ssä VAIHE=B ja vertailutodiste kuvaa A:ta.
args=(--vaihe "$VAIHE" --ymparisto koe --repo "$KOEREPO" --tili "$PAGES_TILI"
      --projekti "$PAGES_KOEPROJEKTI" --luotettu "$TYOKALUT_SHA" --commit "$MAIN_SHA"
      --puu "$HYVAKSYTTY_GIT_PUU" --vertailu "$VERTAILUTODISTE" --naytto "$VERTAILUNAYTTO"
      --raportti "$RAPORTTI")
python3 -B tools/julkaisu/julkaise-hallitusti.py tarkista "${args[@]}"

# Omistaja tarkastaa raportin, kirjaa erillisen A- tai B-luvan ja syöttää raportin SHA-256:n.
# Cloudflare-tunniste annetaan vain erilliselle julkaisukomennolle.
python3 -B tools/julkaisu/julkaise-hallitusti.py julkaise "${args[@]}" \
  --lupa "$OMISTAJAN_HYVAKSYMA_RAPORTTI_SHA256" --wrangler "$LUOTETTU_WRANGLER"
```

Julkaisukomento kokoaa saman artefaktin uudelleen ja tarkistaa luvan tiivisteen, GitHubin todellisen
main-HEADin sekä Cloudflaren projektin ja kanonisen vertailudeploymentin ennen Wrangler-kutsua.
A- ja B-lupa sitoutuvat raportin vaiheeseen, projektiin, työkaluihin, committiin, Git-puuhun, manifestiin,
Functions-tiivisteisiin ja vertailutodisteeseen. Omistaja syöttää tiivisteen omasta hyväksyntäkirjauksestaan.
Hallittu julkaisuvuoro pidetään yksittäisenä ja main jäädytetään preflight-tarkistuksesta Pages-kutsuun.
GitHubin ja Pagesin välillä ei ole atomista viitelukkoa. Jos uploadin tila jää epäselväksi, tarkista
aktiivinen deployment ja artefakti ennen yrityksen uusimista. Tuotannossa käytetään vasta hyväksytyn
käyttöönoton jälkeen projektia `musiikin-kartta` ja `--ymparisto tuotanto`.
