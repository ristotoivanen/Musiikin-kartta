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

Omistaja tekee [luotetun ajoympäristön](#luotettu-ajoympäristö-l15) mukaisen tuoreen kloonin
katselmoituun täyteen `TYOKALUT_SHA`:han ja ajaa:

```sh
/opt/homebrew/bin/python3.13 -I -B tools/julkaisu/valvo-pr.py --repo ristotoivanen/Musiikin-kartta --pr "$PR" \
  --luotettu "$TYOKALUT_SHA" --tulos-json "$TARKISTUSHAKEMISTO/pr.json"
```

`TYOKALUT_SHA` kirjoitetaan katselmoinnista kirjaimellisena 40 merkin arvona. Älä käytä muotoa
`--luotettu "$(git rev-parse HEAD)"`, koska se hyväksyisi minkä tahansa checkoutin.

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

Julkaisuportin Wrangler on **4.171.0**, ja se on kiinnitetty hakemistoon `tools/julkaisu/wrangler/`
([luotettu ajoympäristö](#luotettu-ajoympäristö-l15)). Työkalu varmentaa asennuksen ja kirjaa sen tiedot
raporttiin, joten lupa sitoo myös julkaisuohjelman. Työkalu kokoaa julkaistavan Git-commitin artefaktin
omistajan yksityiseen työhakemistoon ja kopioi vain manifestissa listatut, uudelleen SHA-256-varmennetut
Functions-lähteet saman hakemiston `functions/`-kansioon. Tiedostot luetaan Gitistä. Wrangler saa staattisen
hakemiston, täsmällisen commitin, `--branch main` -arvon ja commit-viestin, jossa on kertalupa ja raportin
SHA-256. Näin Wrangler paketoi Functions-lähteet projektin juuresta.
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
   raportin varmistuttua. B:n jälkeen käytä vain jäljempänä kuvattua johdettua palautusta.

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

Omistajan tuoreessa luotetussa kloonissa, tuotantoon yhdistämisen jälkeen ja automaattisen
tuotantodeploymentin ollessa pois käytöstä:

```sh
# Esimerkki testiprojektille. B:ssä VAIHE=B ja vertailutodiste kuvaa A:ta.
# KERTALUPA on omistajan uusi tunniste jokaiselle luvalle, esimerkiksi B-20261208-1.
args=(--vaihe "$VAIHE" --ymparisto koe --repo "$KOEREPO" --tili "$PAGES_TILI"
      --projekti "$PAGES_KOEPROJEKTI" --luotettu "$TYOKALUT_SHA" --commit "$MAIN_SHA"
      --puu "$HYVAKSYTTY_GIT_PUU" --vertailu "$VERTAILUTODISTE" --naytto "$VERTAILUNAYTTO"
      --raportti "$RAPORTTI" --kertalupa "$KERTALUPA" --tyohakemisto "$YKSITYINEN_TYOHAKEMISTO"
      --wrangler-asennus "$WRANGLER_ASENNUS" --node "$NODE")
/opt/homebrew/bin/python3.13 -I -B tools/julkaisu/julkaise-hallitusti.py tarkista "${args[@]}"

# Omistaja tarkastaa raportin, kirjaa erillisen A- tai B-luvan ja syöttää raportin SHA-256:n.
# Cloudflare-tunniste annetaan vain erilliselle julkaisukomennolle.
/opt/homebrew/bin/python3.13 -I -B tools/julkaisu/julkaise-hallitusti.py julkaise "${args[@]}" \
  --lupa "$OMISTAJAN_HYVAKSYMA_RAPORTTI_SHA256"
```

Julkaisukomento kokoaa saman artefaktin uudelleen ja tarkistaa luvan tiivisteen, GitHubin todellisen
main-HEADin sekä Cloudflaren projektin ja kanonisen vertailudeploymentin ennen Wrangler-kutsua.
Järjestys juuri ennen Wrangleria on seuraava:
1. työpuu
2. Wranglerin uudelleenvarmennus
3. elävä main Gitistä ja REST-rajapinnasta
4. Pages-projekti ja aktiivinen deployment
5. Wranglerin asetustiedostot.

Kokoaja, L6/L11 ja Git eivät saa Cloudflare- tai GitHub-tunnisteita ympäristöönsä. Manifestin Functions-joukon
on vastattava Git-puun `functions/`-joukkoa, joten esimerkiksi `export-ignore` ei voi pudottaa Functionia
huomaamatta.
A- ja B-lupa sitoutuvat raportin vaiheeseen, projektiin, työkaluihin, committiin, Git-puuhun, manifestiin,
Functions-tiivisteisiin, vertailutodisteeseen, Wrangler-asennukseen, Node.js:ään, ajoympäristöön ja
kertalupaan. Omistaja syöttää tiivisteen omasta hyväksyntäkirjauksestaan.
Hallittu julkaisuvuoro pidetään yksittäisenä ja main jäädytetään preflight-tarkistuksesta Pages-kutsuun.
GitHubin ja Pagesin välillä ei ole atomista viitelukkoa. Jos uploadin tila jää epäselväksi, tarkista
aktiivinen deployment ja artefakti ennen yrityksen uusimista. Tuotannossa käytetään vasta hyväksytyn
käyttöönoton jälkeen projektia `musiikin-kartta` ja `--ymparisto tuotanto`.

## Luotettu ajoympäristö (L1.5)

Katselmoinnin R1–R4-löydösten korjaukset koskevat `julkaise-hallitusti.py`:tä ja `valvo-pr.py`:tä.
Kumpikin keskeytyy exit-koodilla 2 ennen Wrangler-kutsua, jos jokin alla olevista ehdoista ei täyty.
Toteutus on tiedostossa `tools/julkaisu/luotettu_ajo.py`.

1. **Tuore klooni (R3, R4).** Kloonaa repo omaan hakemistoon ja vaihda katselmoituun SHA:han:
   `git clone https://github.com/ristotoivanen/Musiikin-kartta.git "$KLOONI"`,
   `git -C "$KLOONI" switch --detach "$TYOKALUT_SHA"`. Älä aja testejä, npm-komentoja tai muuta
   kloonissa. Työkalu vaatii, että `git status --porcelain --ignored --untracked-files=all` on tyhjä.
   Myös ignoroitu `__pycache__` tai `node_modules` keskeyttää ajon. Kloonin paikallisissa Git-asetuksissa
   saa olla vain `core`-perusavaimet, `remote.*.url/fetch`, `branch.*.remote/merge`, `user.name/email`
   ja `extensions.objectformat/worktreeconfig`. Esimerkiksi `url.*.insteadOf`, `core.fsmonitor`,
   `core.hooksPath`, `filter.*`, `merge.*`, `http.*` ja `include.*` keskeyttävät ajon.
2. **Eristetty Python (R3).** Käynnistä aina `/opt/homebrew/bin/python3.13 -I -B`. Ilman `-I`:tä työkalu ei käynnisty.
   Ennen omien moduuliensa lataamista se ohjaa tavukoodin välimuistin uuteen väliaikaishakemistoon.
   Työpuuhun istutettua `.pyc`:tä ei siksi lueta. Aliprosessit ajetaan `-I -B -X pycache_prefix=…`-
   lipuilla, ja niiden ympäristöstä poistetaan `PYTHON*`- ja `GIT_*`-muuttujat sekä tunnisteet.
3. **Ympäristö (R1, R3, R4).** Seuraavat muuttujat keskeyttävät ajon, eikä niiden arvoja tulosteta:
   `GIT_*`, `PYTHON*`, `NODE_*`, `NPM_CONFIG_*`, `COREPACK_*`, `WRANGLER_*`, `MINIFLARE_*`, `CF_*`,
   `CLOUDFLARE_*`, `DYLD_*`, `LD_*`, `SSL_CERT_*`, `OPENSSL_*`, välityspalvelinmuuttujat,
   `REQUESTS_CA_BUNDLE`, `CURL_CA_BUNDLE`, `BASH_ENV` ja `ENV`. Sallittuja ovat vain tunnisteet
   `CLOUDFLARE_API_TOKEN`, jota tarvitaan vain julkaisussa, ja `JULKAISU_GITHUB_TOKEN`.
4. **Git ja elävä main (R4).** Kaikki Git-kutsut ajetaan asetuksilla `GIT_CONFIG_NOSYSTEM=1` ja
   `GIT_CONFIG_GLOBAL=/dev/null`. Lisäksi käytetään pakotettuja arvoja `core.hooksPath`,
   `core.fsmonitor`, `core.attributesFile` ja `protocol.allow=never` (https sallittu). Elävä main
   luetaan kahdesti: Git-protokollalla tyhjästä Git-hakemistosta ilman uudelleenohjauksia ja GitHubin
   REST-rajapinnasta (`/git/ref/heads/main`). Molempien on oltava ehdokas sekä ajon alussa että juuri
   ennen Wrangleria. Yksityinen repo, kuten testirepo, vaatii lukuoikeuden `JULKAISU_GITHUB_TOKEN`-
   tunnisteen, jolla on vain tämän repon Contents: Read -oikeus.
5. **Yksityinen työhakemisto (R1).** `--tyohakemisto` on omistajan oma `0700`-hakemisto, esimerkiksi
   `install -d -m 700 ~/julkaisu-tyo`. Ylähakemistot eivät saa olla muiden kirjoitettavissa, joten
   Linuxin `/tmp` ei kelpaa. Ennen Wrangleria työkalu tarkistaa, ettei Wranglerin työhakemistossa tai
   missään sen ylähakemistossa juureen asti ole tiedostoa `wrangler.toml`, `wrangler.json` tai
   `wrangler.jsonc` eikä kansiota `.wrangler` (`.wrangler/deploy/config.json` -ohjaus). Työhakemistossa
   ei myöskään saa olla `.env*`- tai `.dev.vars*`-tiedostoja. Wrangler 4.171.0 etsii asetuksia
   juureen asti ja lataa `.env`- ja `.env.local`-tiedostot työhakemistostaan. Wrangler saa vain
   muuttujat `PATH=/usr/bin:/bin`, yksityisen `HOME`:n ja `TMPDIR`:n, `XDG_*`, `CI`, metriikoiden ja
   virheraporttien eston, Git-rajaukset, `CLOUDFLARE_API_TOKEN` ja `CLOUDFLARE_ACCOUNT_ID`.
6. **Wranglerin kiinnitys (R2).** Asenna kiinnitys omistajan yksityiseen hakemistoon:

   ```sh
   install -d -m 700 "$WRANGLER_ASENNUS"
   git -C "$KLOONI" show "$TYOKALUT_SHA:tools/julkaisu/wrangler/package.json" > "$WRANGLER_ASENNUS/package.json"
   git -C "$KLOONI" show "$TYOKALUT_SHA:tools/julkaisu/wrangler/package-lock.json" > "$WRANGLER_ASENNUS/package-lock.json"
   (cd "$WRANGLER_ASENNUS" && "$NPM" ci --ignore-scripts --no-audit --no-fund)
   ```

   Työkalu lukee `kiinnitys.json`:n, `package.json`:n ja `package-lock.json`:n luotetusta Git-commitista ja
   vaatii seuraavat ehdot:
   - asennuksen juuressa on vain kolme kohdetta ja kumpikin npm-tiedosto vastaa luotettua tavu tavulta
   - jokainen asennettu paketti vastaa lukon nimeä ja versiota, eikä lukon ulkopuolisia paketteja ole
   - Wrangler on `4.171.0` ja sen npm-eheys `sha512-pXilcA3…`
   - `bin/wrangler.js` = `d35986bc…` ja `wrangler-dist/cli.js` = `1396203e…`
   - koko asennuksen tiiviste vastaa alustakohtaista kiinnitystä
   - mikään tiedosto ei ole ryhmän tai muiden kirjoitettavissa, eikä mikään linkki osoita asennuksen ulkopuolelle
   - Node.js on absoluuttinen polku ja vähintään `22.12.0`.

   Asennusjuuri on omistajan oma eikä ryhmän tai muiden kirjoitettavissa. Sama koskee kaikkia sen
   ylähakemistoja, joten Linuxin `/tmp` ei kelpaa (L1.6). Wrangler käynnistetään viimeisen varmennuksen
   palauttamasta kanonisesta polusta `<node> <kanoninen asennus>/node_modules/wrangler/bin/wrangler.js`.
   Käyttäjän antamaa polkua ei ratkaista enää varmennuksen jälkeen. Jos polku osoittaa varmennusten välissä
   toiseen asennukseen, ajo keskeytyy. Raportin `wrangler`-kohtaan kirjataan kanoninen polku, versio,
   npm-eheys, lukon SHA-256, asennustiiviste ja tiedostomäärä,
   tiedostotiivisteet, esbuildin ja workerdin alustapaketit binääritiivisteineen sekä Node.js:n
   todellinen polku, versio ja SHA-256. Julkaisualusta on rajattu Apple Silicon -Maciin (`darwin-arm64`). Sen asennustiiviste
   `0ddaaabc…` (11 135 tiedostoa) toistui kahdessa erillisessä `npm ci` -asennuksessa. Linuxissa ja muilla
   alustoilla ajetaan vain testit. Julkaisukomento keskeytyy niillä, koska kiinnitystä ei ole.

   Ennen kirjoittavaa Pages-ajoa tarkista valitulla Macilla työ- ja Wrangler-hakemistojen kanoniset ketjut
   juureen asti sekä Wrangler-asennuspuu. Tarkista omistaja, POSIX-oikeudet ja macOS:n ACL:t esimerkiksi
   `ls -lde` -tuloksesta. Huomioi ACL:n periytyvät merkinnät ja ryhmien jäsenyydet. Hakemistopolun vaihtoon,
   tiedostojen korvaamiseen tai muuttamiseen oikeuttavia ACL-merkintöjä ei saa jäädä muille käyttäjille.
   Pelkkä omistajan kotihakemiston poistokielto ei myönnä kirjoitusoikeutta. Portin kopiointitarkistus
   tarkastaa POSIX-oikeudet. ACL-tarkistus tehdään julkaisun ennakkovarmennuksessa.

   Tee vastaava tarkistus Noden varsinaiselle binäärille sekä sen käyttämille järjestelmän ulkopuolisille
   dynaamisille kirjastoille. Tarkista kirjastot ja hakupolut `otool -L` ja `otool -l` -tulosteista. Käy
   läpi myös suorituksessa käytettyjen symbolisten linkkien hakemistot ja kohdeketjut. Node-binäärin
   SHA-256 ja Wrangler-asennustiiviste eivät kata näitä kirjastoja. Suosi varmennettua arm64 Node-jakelua
   omistajan erillisessä hakemistossa. Keskeytä ennen kirjoittavan tunnisteen lataamista, jos jokin kuljettu
   hakemisto on jaettu tai periytyvä kirjoitus- tai korvausoikeus jää selvittämättä. Tallenna oikeus- ja
   kirjastonäyttö luvan kanssa. Pidä Node- ja npm-päivitykset tauolla julkaisuvuoron ajan.

   Virallisen Node-paketin SHA-256 verrataan nodejs.org:n `SHASUMS256.txt`:hen ennen purkamista. Jos
   PGP-allekirjoitusta ei voi varmentaa, kirjaa se jäännösriskiksi, koska tarkistussumma ja paketti tulevat
   samasta HTTPS-lähteestä. Tarkista ennen ensimmäistä suoritusta Node-binäärin Apple-koodiallekirjoitus:
   Developer ID ja Team ID `HX7739G8FX` (Node.js Foundation). Node sallii allekirjoituksessaan
   `DYLD_*`-muuttujat ja vieraat kirjastot, joten ympäristötarkistus ja Wranglerin rajattu ympäristö ovat
   välttämättömiä.

   Samat ketjuvaatimukset koskevat työkaluja ajavaa Pythonia (`/opt/homebrew/bin/python3.13 -I -B`) sekä bootstrapin `gh`:ta.
   Bootstrap käynnistetään tyhjästä ympäristöstä absoluuttisin poluin, ja se käyttää Gitiä, jq:ta ja shasumia vain
   järjestelmäpoluista (`/usr/bin/git`, `/usr/bin/jq`, `/usr/bin/shasum`); ketju ja sen rajat:
   [luotettu käynnistysketju](kayttoonotto-l15.md) (KOR2). Bootstrapin tulostamat `Käynnistysketju`-rivit kirjataan.
   Kirjaa niiden kanoninen polku, versio, omistaja, POSIX-oikeudet, ACL:t ja dynaamiset kirjastot. Kirjaa
   Pythonille myös `site-packages`-hakemistot, mahdolliset `.pth`-tiedostot sekä OpenSSL-kirjasto ja
   CA-tiedosto, joilla HTTPS varmennetaan. `-I` ei estä järjestelmän `site-packages`-hakemiston `.pth`-tiedostoja.
   Homebrew'n hakemistot (`Cellar`, `opt`, `lib`, `etc`) ovat oletuksena `admin`-ryhmälle kirjoitettavia.
   Käytä niitä vain omistajan kirjaamalla riskipäätöksellä, jossa ryhmän jäsenet on selvitetty.
7. **Kertalupa (R6).** `--kertalupa` on omistajan uusi tunniste jokaiselle luvalle, ja se kuuluu
   raporttiin. Kirjaa lupa muodossa *kertalupa, raportin SHA-256, aikaikkuna*. Tuotantotyökalu varaa luvan ennen Wrangleria. Epäonnistuminenkin kuluttaa luvan. Uusi julkaisu
   vaatii uuden kertaluvan, uuden raportin ja uuden luvan. Wranglerin commit-viesti sisältää kertaluvan
   ja raportin SHA-256:n, joten deploymentin metatiedoista näkee, mikä lupa sen tuotti.

## Pakollinen ennakkotarkistus ja johdettu palautus (#225 H9)

Ennen jokaista bootstrapia ja vaiheiden A, B, P ja H kumpaakin tuotantokomentoa
(`tarkista` ja `julkaise`) käytä seuraavaa käynnistintä luotettavasta ulkoisesta
kopiosta. Älä lataa komentoa tarkistettavasta työpuusta. Käytä yksityistä puhdasta
kertakloonia, ei muita kirjoittajia, varmennettua Gitiä, tulkkia ja puhdasta
komentotulkkia ilman käynnistystiedostoja. Salli vain vakio-PATH, HOME ja tarvittavat
tunnisteet tai bootstrapin KMK_GH. Tarkista erillisestä omistajan päätöksestä
LUOTETTU (40 heksamerkkiä), BLOBI_SHA256 (luotettu_ajo.py), TYOKALUT_SHA256
(ajoymparisto.tyokalut_sha256, bootstrapissa hyväksytyn portin vastaava arvo)
ja VAIHE (bootstrap/A/B/P/H). LOKI on uusi absoluuttinen polku kloonin ulkopuolella
0700-hakemistossa. Arkistoi myös käynnistimen paluukoodi ja blobin kiinnitys ilman
tunnuksia. Lokin puute, poikkeama tai virhe pysäyttää. OK koskee vain ennakkotarkistusta.

```bash
set -euo pipefail
umask 077
h9_ajo() {
  /usr/bin/env -i PATH=/usr/bin:/bin GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null \
    /usr/bin/git --no-replace-objects cat-file blob "${LUOTETTU}:tools/julkaisu/luotettu_ajo.py" |
    /opt/homebrew/bin/python3.13 -I -S -B -c '
import hashlib, sys
data = sys.stdin.buffer.read()
expected = sys.argv.pop(1)
if not data or hashlib.sha256(data).hexdigest() != expected:
    raise SystemExit("Väärä ennakkotarkistimen SHA-256")
exec(compile(data, "<luotettu Git-blob>", "exec"))
' "$BLOBI_SHA256" "$LUOTETTU" "$TYOKALUT_SHA256" "$LOKI" "$VAIHE" "$@"
}
```

Kutsu `h9_ajo` ilman argumentteja vain tarkistuskokeessa. Varsinaisessa ajossa anna
samassa kutsussa bootstrapin kymmenen argumenttia tai tuotannon toiminto ja kaikki
CLI-argumentit. Älä käynnistä työpuun tiedostoa erikseen. Kokeen loki ei kelpaa ajoon.
Tuotanto, bootstrap ja yhdistäminen vaativat omat erilliset luvat.

Bootstrapin ennakkotarkistin tarvitsee kahdeksan aikaisemman parametrin lisäksi hyväksytyn
PR-numeron ja lähdehaaran `qa/225-h9-portti`. Vanha #234:n tulos ei kelpaa. Varmenna uusi
testimerge, molemmat vanhemmat ja laskettu puu vielä juuri ennen päätöstä. Perustan muutos
mitätöi tuloksen. H1 vaatii koko listauksen ja vähintään yhden ehdokkaan ohitetun pushin.

Ennen tuotantovaihetta kokoa erillisessä luotetussa versiossa `tools/julkaisu/julkaisupaatos.json`.
Kentät ovat raportin vaihe, commit, puu, manifesti_sha256, functions, suojatut_muutokset,
vertailu, kertalupa, ajoymparisto, projekti ja tili sekä aikavyöhykkeelliset ISO-ajat alkaa ja
paattyy ja absoluuttinen lupahakemisto. Hakemiston on oltava pysyvä, yksityinen (0700)
ja sama kaikilla ajoilla. Vain yksi hyväksytty kone. Säilytä myös ulkoinen lupakirjanpito.
Arvioi käytetyt luvat ja aikaisemmat deploymentit ennen uutta tunnistetta.
Päätöksen oma tiedosto muuttaa työkaluhakemistoa. Raportin työkalutiiviste lasketaan
ajettavista tiedostoista, päätöksen tiiviste kirjataan erikseen.
Tarkista myös H-arkiston kiinnitys ja elävän H:n vastaavuus ennen A:ta.
A:n jälkeen päivitä edellinen-tuotanto.json erillisellä hyväksynnällä.

1. Pysäytä julkaisut. Säilytä aktiivinen deployment, vertailunäyttö ja kaikki julkaistut
   painokset. Pages Rollback A:han on kielletty B:n jälkeen. Jos julkaistujen painosten
   tilaa ei voida osoittaa, pysy jäädytyksessä.
2. Muodosta yksityinen rekisteri hyväksytystä painosluettelosta. Liitä jokaisen
   julkaistun osoitteen täsmätavut, alkuperäinen manifesti ja omistajan päätös
   `palautuskooste.py`:n tarkistamassa muodossa. Syrjäytetyt ehdokkaat jäävät Git-puuhun.
   H, A ja A′ ovat historiallisia lähteitä. Paluu H8-A:n tallennussuojattuun sisältöön
   käyttää kohdetta A-R2. Varmista sen julkiset tavut hyväksytyn A:n manifestista.
   Johdettu palautus on aktiivisen commitin lapsi. Jos main vaatii yhdistämiscommitin,
   sen vanhemmat ovat järjestyksessä aktiivinen ja johdettu. Puu on täsmälleen johdettu.
   Kiinnitä yhdistämiscommitin oma manifesti ja hanki sille oma tuotantopäätös.
3. Kiinnitä kohde, aktiivinen versio, reittilähde ja kaikki tarvittavat alkuperät
   commitilla, puulla ja manifestin SHA-256:lla sekä rekisteri sen SHA-256:lla.
   Aja `palautuskooste.py --kiinnitys ... --kiinnitys-sha256 ... --rekisteri ... --tulos ...`.
   Hae päätöksen SHA erillisestä luotetusta kanavasta. Tarkista tulos ja molempien
   suuntien L6 ja L11. Hyväksy johdettu puu, manifesti ja suojatut erot erikseen.
4. Siirrä hyväksytty palautus.json luotettuun työkaluversioon hakemistoon tools/julkaisu.
   Kiinnitä aktiivisen tuotannon osoitin. Vaadi samat PR-, main-, H1- ja Pages-tarkistukset
   kuin julkaisussa. Käytä hallitun ajon vaihetta P ja lisäargumentteja
   `--kiinnitys ... --rekisteri ...`. Työkalu johtaa kohteen uudelleen ja vertaa tuloksia.
   Vain erillinen voimassa oleva palautuksen kertalupa kelpaa. Historiallinen vaihe H vaatii
   lisäksi aidon h-palautus.json-hyväksynnän eikä sovellu painoksia poistavaan palautukseen.
5. Tarkista uuden deploymentin osoite ja alias erikseen komennolla
   `tarkista-julkaisu.py URL --revision COMMIT --profiili tuotanto --tulos-json TULOS`.
   Vaadi molemmissa täsmäävät tavut, PDF- ja äänikokeet sekä tallennuksen savukoe.
   Älä päivitä luotettua osoitinta ennen tulosten hyväksyntää.
