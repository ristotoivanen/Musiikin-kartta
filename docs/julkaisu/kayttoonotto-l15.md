> **H9** · #234:n käskyt ovat historiallisia. Älä suorita niitä. Vain [kirjattu käynnistys](hallittu-julkaisu.md#pakollinen-ennakkotarkistus-ja-johdettu-palautus-225-h9) ja uusi PR kelpaavat.

# Julkaisuportin käyttöönotto ja lopullinen B-koe (#225 L1.5–L1.6)

**Historiallinen L1.5–L1.6-suunnitelma.** H8:ssa tämän tiedoston vanhaa #234:n siirto- tai
yhdistämisketjua ei käytetä. H8:n uusi porttiehdokas sisältää #234:n ja #246:n muutokset.
Noudata [H8:n tarkistuksia](hallittu-julkaisu.md) erikseen hyväksytyllä PR:llä ja ajantasaisella pohjalla.

**Tila: valmisteltu, ei ajettu.** Mikään tämän dokumentin vaihe, joka muuttaa GitHubia, betaa, mainia tai
Cloudflarea, ei ole tehty. Jokainen tällainen vaihe vaatii omistajan erillisen luvan. Komennot olettavat
[luotetun ajoympäristön](hallittu-julkaisu.md#luotettu-ajoympäristö-l15).

## 1. Lähtötila 7.12.2026

| Kohde | Arvo |
| --- | --- |
| Elävä beta | `334d3a84468e7349adda7a02407e2a59bf7a8408`, ei hakemistoa `tools/julkaisu/` |
| Elävä main | `68b8a772ac228371744e32b7fbc84c500b073687` (H:n lähde) |
| #234 HEAD | `79e39603f6109cd2d391da575807626e838c0c0c`. GitHubin `base.sha` on vanhentunut `1400504a…`, ja `refs/pull/234/merge` = `3b9c0fd9…` vanhemmilla `[1400504a, 79e39603]`. |
| beta + #234 | `git merge-tree` → puu `21d2fc05d8657421b647ca5d01afc786b9390afc`, ei ristiriitoja |
| #246 | Pinottu #234:n päälle. L1.5:n ja L1.6:n HEAD ja puu ovat #225:n luovutuksissa. |
| Oikea Pages-projekti | Varmenna kanoninen tuotantojulkaisu omistajan yksityisestä kiinnityksestä ja projektin tuoreesta API-vastauksesta ennen A-lupaa. |

## 2. Miksi portti ei voi hyväksyä omaa käyttöönottoaan

- Beta ei sisällä julkaisualueen asetusta, joten portti keskeyttää jokaisen beta-PR:n (`kohdehaarasta
  puuttuu tools/julkaisu/julkaisualue.json`).
- #234 ja #246 muuttavat suojattuja polkuja. Portti hylkää ne suunnitellusti.
- Käyttöönotto on siksi **omistajan kirjattu huoltopäätös**, ei porttihyväksyntä. Työkaluissa ei ole
  ohitusvalitsinta, labelia, ympäristömuuttujaa eikä asetustiedostoa, jolla tarkistuksen voisi ohittaa.
  Menettely on mahdollinen vain siksi, ettei portti ole vielä voimassa kohteessa, jonne se tuodaan.
  Käyttöönoton jälkeen jokainen suojattu muutos kulkee [huoltomenettelyn](hallittu-julkaisu.md#pr-varmennus-ja-suojattujen-tiedostojen-huolto) kautta.

## 3. Bootstrap: #234 ja #246 yhtenä suojattuna huoltomuutoksena

Suositus on yksi suojattu muutos ja yksi puu. Silloin betaan ei synny välitilaa, josta puuttuvat
1010-korjaus ja L1.5–L1.6. Ennakkoehdot:

- L1.5–L1.6:n delta on katselmoitu riippumattomasti jollakin muulla kuin Claudella. Toteutus on Clauden.
- #234:n L1-koodilla on muu kuin Claude-katselmoija.
- Omistaja on hyväksynyt yhteisen huoltomuutoksen. `HYVAKSYTTY_HEAD` on katselmoitu #246-HEAD.

Jokainen vaihe, joka muuttaa GitHubia, vaatii omistajan erillisen luvan. Pysäytysehdot tarkistetaan
**ennen** yhdistämistä, ei vasta sen jälkeen.

**Git- ja gh-eristys (K1).** Aja vaiheiden 1–9 komennot tuoreessa luotetussa kloonissa ja shellissä,
jonka ympäristössä ei ole Gitiä tai gh:ta ohjaavia muuttujia. Tällaisia ovat `GIT_*`, `GH_*`, `GITHUB_*`,
välityspalvelimet, `SSL_CERT_*`, `CURL_CA_BUNDLE`, `DYLD_*`, `BASH_ENV` ja `ENV`. Git ei lue järjestelmän eikä
käyttäjän asetuksia. Siksi esimerkiksi `url.*.insteadOf`, `include.*` ja käyttäjän `filter.*` eivät vaikuta,
ja Xcoden Gitin oma asetustiedosto ohitetaan. Kloonin omissa asetuksissa saa olla vain luotetun kloonin
perusavaimet. [`varmista-bootstrap.sh`](../../tools/julkaisu/varmista-bootstrap.sh) tarkistaa nämä ehdot,
ja alla olevat komennot käyttävät samaa `g`-funktiota. Vaiheen 2 push tarvitsee tunnistautumisen. Se
annetaan vain komennolle (`-c credential.helper=osxkeychain`), ei käyttäjän asetuksista. gh lukee
tunnisteensa omasta kirjautumisestaan, ei ympäristömuuttujista. Kirjaa gh:n ja Pythonin polut sekä
niiden [luottamusketju](hallittu-julkaisu.md#luotettu-ajoympäristö-l15) ennen vaihetta 2.

**Luotettu käynnistysketju (KOR2).** Tarkistin ei voi yksin suojautua jo vihamieliseltä käynnistysympäristöltä:
bash ajaa `BASH_ENV`-tiedoston, tuo viedyt funktiot (`BASH_FUNC_<nimi>%%`) ja hakee komennot `PATH`ista ennen
skriptin ensimmäistäkään tarkistusta, ja viety funktio voi korvata minkä tahansa komennon, myös sisäisen.
Siksi luottamus perustuu käynnistystapaan, ei skriptin sisäisiin tarkistuksiin:

1. **Luottamuksen juuri** on omistajan juuri avattu Terminal-ikkuna ja sen kirjautumisshell. Sen omat
   käynnistystiedostot (esim. `~/.zshrc`) ja aliakset kuuluvat luotettuun perustaan; ne on tarkistettava ennen
   huoltoikkunaa. Tätä mikään alla oleva ei voi todentaa.
2. Käynnistä tarkistin ja yhdistämislohko **absoluuttisilla poluilla tyhjästä ympäristöstä**:
   `/usr/bin/env -i HOME="$HOME" PATH=/usr/bin:/bin:/usr/sbin:/sbin KMK_GH=<gh> /bin/bash --noprofile --norc …`.
   `env -i` pudottaa `BASH_ENV`:n, `ENV`:n, viedyt funktiot ja kaikki muut muuttujat; `--noprofile --norc` estää
   bashin omat käynnistystiedostot; absoluuttiset polut ohittavat `PATH`-haun. macOS:n SIP poistaa lisäksi
   `DYLD_*`-muuttujat suojatuilta järjestelmäbinääreiltä.
3. `KMK_GH` on gh:n **kanoninen** absoluuttinen polku (ei symbolinen linkki, esim. Homebrew'n
   `…/Cellar/gh/<versio>/bin/gh`), jota ryhmä tai muut eivät voi kirjoittaa. Tarkistin käyttää muita komentoja
   vain kiinteistä järjestelmäpoluista: `/usr/bin/git` (Xcoden `xcrun`-välittäjä, joka valitsee Gitin
   `xcode-select`-linkin mukaan), `/usr/bin/jq`, `/usr/bin/shasum` (Perl-skripti), `/usr/bin/awk`, `grep`, `tr`,
   `sort` ja `stat`.
4. Tarkistin tulostaa rivit `Käynnistysketju: <polku> <SHA-256>` bashille, Gitille, jq:lle, shasumille ja gh:lle.
   Kirjaa ne huoltoraporttiin.

**Syvyyspuolustus, ei luottamuksen perusta.** Tarkistin pysähtyy, jos ketju on ilmeisesti ohitettu:
- ympäristöstä on tuotu bash-funktioita;
- `PATH` ei ole täsmälleen kiinteä arvo;
- ympäristössä on muita muuttujia kuin `HOME`, `PATH`, `PWD`, `OLDPWD`, `SHLVL`, `_` ja `KMK_GH`, esimerkiksi
  `BASH_ENV`, `ENV`, `PERL5OPT`, `GIT_*`, `GH_*` tai välityspalvelin;
- `KMK_GH` puuttuu, on suhteellinen tai symbolinen linkki, tai ryhmä tai muut voivat kirjoittaa sitä.

Nämä havaitsevat vahingossa periytyneen ympäristön. **Ne eivät estä** vihamielistä ympäristöä: `BASH_ENV`
on jo ajettu, kun tarkistin havaitsee sen (negatiivinen kontrolli
`tests/julkaisu-bootstrap-ymparisto-225.py`, `test_bash_env_ilman_ketjua_suoritetaan_ennen_tarkistusta`), ja
riittävän laaja funktiojoukko voisi korvata itse tarkistuskomennot. gh lukee yhä oman asetushakemistonsa
(`~/.config/gh`, K1 P4-3); tarkista sen sisältö ennen huoltoikkunaa.

```bash
compgen -e | grep -E '^(GIT_|GH_|GITHUB_|DYLD_|LD_|SSL_CERT_|OPENSSL_)|^(HTTPS?|ALL|NO)_PROXY$|^(https?|all|no)_proxy$|^(CURL_CA_BUNDLE|REQUESTS_CA_BUNDLE|BASH_ENV|ENV|CDPATH)$' \
  && echo 'Pysäytä: ympäristö ohjaa Gitiä tai gh:ta.'
URL=https://github.com/ristotoivanen/Musiikin-kartta.git
g() {
  GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_TERMINAL_PROMPT=0 git \
    -c core.attributesFile=/dev/null -c core.hooksPath=/dev/null -c core.fsmonitor=false \
    -c protocol.allow=never -c protocol.https.allow=always "$@"
}
```

1. **Jäädytä beta ja kirjaa lähtötila.** Omistaja varaa huoltoikkunan vaiheista 1–10. Pysäytä muut
   beta-pushit, yhdistämiset, auto-merge ja mahdolliset yhdistämisjonotyöt ikkunan ajaksi. Sovi, että
   #234:n ja #246:n haarat ja PR-tila saavat muuttua vain omistajan luvittamissa alla kuvatuissa vaiheissa.
   Kirjaa elävä `BETA`, molemmat nykyiset PR-HEADit ja omistajan hyväksymä lopullinen `HYVAKSYTTY_HEAD`.

   ```sh
   g ls-remote "$URL" refs/heads/beta refs/heads/claude/225-l1-julkaisuprosessi refs/heads/codex/225-julkaisusuojat
   ```

2. **Kelaa #234:n haara katselmoituun HEADiin.** Omistaja luvittaa fast-forward-pushin erikseen. Aseta
   `NYKYINEN_234` vaiheen 1 kirjatusta, katselmoidusta lähtö-HEADista (`79e39603…` lähtötilassa).
   Tee push vain, jos elävä haara on yhä siinä ja hyväksytty HEAD on sen jälkeläinen.

   ```sh
   ref=refs/heads/claude/225-l1-julkaisuprosessi
   nykyinen=$(g ls-remote --exit-code --refs "$URL" "$ref") &&
     test "$nykyinen" = "$(printf '%s\t%s' "$NYKYINEN_234" "$ref")" &&
     g merge-base --is-ancestor "$NYKYINEN_234" "$HYVAKSYTTY_HEAD" &&
     g -c credential.helper=osxkeychain push "$URL" "$HYVAKSYTTY_HEAD:$ref"
   ```

   Omistaja päättää #246:n sulkemisesta erikseen, kun kaikki sen hyväksytyt muutokset on todettu #234:ssä.
3. **Draft → Ready for review** #234:lle omistajan erillisellä luvalla (`gh pr ready 234`). GitHub ei
   yhdistä Draft-PR:ää API:lla. Ready-tila ei ole yhdistämislupa.
4. **Odota GitHubin uudelleenlaskentaa vaiheen 2 pushin ja Ready-siirtymän jälkeen.** Lue PR:n tiedot ja
   GitHubin Git-viitteet. Ensimmäinen PR-API-luku voi käynnistää laskennan, jolloin `mergeable` on hetken
   `null`. Toista vain lukuoperaatiot esimerkiksi kuusi kertaa viiden sekunnin välein.

   ```sh
   gh api --hostname github.com repos/ristotoivanen/Musiikin-kartta/pulls/234 \
     --jq '{state, draft, mergeable, base: .base.sha, head: .head.sha, merge: .merge_commit_sha}'
   g ls-remote --exit-code --refs "$URL" refs/heads/beta refs/pull/234/head refs/pull/234/merge
   g fetch --no-tags "$URL" refs/pull/234/merge && g show -s --format='%H %P %T' FETCH_HEAD
   g merge-tree --write-tree "$BETA" "$HYVAKSYTTY_HEAD"
   ```

   Hyväksy vasta kun PR on `open`, `draft == false`, `mergeable == true`, base on `BETA` ja HEAD on
   `HYVAKSYTTY_HEAD`. Git-viitteiden pitää vastata näitä arvoja ja RESTin testimergen SHA:ta. Kirjaa haettu
   SHA (`TESTIMERGE_SHA`), järjestyksessä `[BETA, HYVAKSYTTY_HEAD]` olevat vanhemmat sekä puu (`TESTIMERGE_PUU`).
   Puun on vastattava paikallista konfliktitonta laskentaa ja omistajan hyväksymää yhdistelmäpuuta. Jos GitHub
   palauttaa yhä vanhan betan, puuttuvan refsin tai eri tiedot, pysäytä. Pidä jäädytys voimassa, kunnes
   omistaja päättää uudesta huoltoikkunasta. Uusi PR-tilan muutos vaatii erillisen luvan. Yhdistämiskutsua ei
   käytetä laskennan päivittämiseen.
5. **Aja portti tuoreesta kloonista** versiossa `HYVAKSYTTY_HEAD`. Aiempaa luotettua versiota ei ole.

   ```sh
   pr_exit=0
   python3 -I -B tools/julkaisu/valvo-pr.py --repo ristotoivanen/Musiikin-kartta --pr 234 \
     --luotettu "$HYVAKSYTTY_HEAD" --odotettu-puu "$TESTIMERGE_PUU" --tulos-json "$T/pr234.json" || pr_exit=$?
   test "$pr_exit" -eq 1 &&
     python3 -I -B tools/julkaisu/julkaisuportti.py --kayttoonotto --kohde beta --perusta "$BETA" \
       --muutos "$HYVAKSYTTY_HEAD" --odotettu-puu "$TESTIMERGE_PUU" --tulos-json "$T/kayttoonotto.json"
   ```

   `T` on tuore omistajan hakemisto kloonin ulkopuolella. `valvo-pr` palauttaa tässä odotetusti exit 1.
   `pr234.json`-raportissa PR, beta, HEAD, testimerge ja puu täsmäävät, L9 hyväksyy ja L6/L11 keskeytyy
   vain kohdehaaralta puuttuvaan `julkaisualue.json`-tiedostoon. Käyttöönottokokeen pitää palauttaa exit 0,
   raportoida `KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ` ja näyttää hyväksytty ehdokas, kokoaja ja L6
   (0 virhettä). Julkaisualue ja vertailukokoaminen keskeytyvät puuttuvaan beta-rajaukseen, ja L11 jää tästä
   syystä ajamatta. Tarkista suojattujen muutosten lista. Eri syy, puuttuva raportti tai poikkeava vaihetulos
   pysäyttää menettelyn myös silloin, kun käyttöönottokokeen exit on 0.
6. **Omistajan huoltopäätös.** Kirjaa #234:ään seuraavat tiedot:
   - PR-numero, `BETA`, aiempi luotettu SHA (*ei ole*), `HYVAKSYTTY_HEAD`, `TESTIMERGE_SHA` ja `TESTIMERGE_PUU`
   - `pr234.json`:n ja `kayttoonotto.json`:n SHA-256
   - L1.5–L1.6:n ja #234:n katselmoijat.
7. **Varmenna omistajan lupa ja jäädytys ennen vaiheita 7–9.** Kopioi `PR_SHA256` ja `KOE_SHA256`
   omistajan hyväksynnästä. Hyväksynnässä omistaja vahvistaa myös, että huoltoikkuna on edelleen voimassa.
   [Ennakkotarkistin](../../tools/julkaisu/varmista-bootstrap.sh) tarkistaa tuoreessa luotetussa kloonissa
   raporttien SHA-256:t ja vaihetulokset, paikallisen yhdistelmäpuun, haetun testimergen vanhemmat ja puun,
   REST-PR:n ja lopuksi elävät Git-viitteet. Tarkistimen voi ajaa yksin harjoittelussa. Varsinaisen
   yhdistämisen lohkossa tarkistin ajetaan aina uudelleen.
8. **Aja seuraava lohko kokonaisena vasta erillisellä yhdistämisluvalla.** `YHDISTAMISLUPA` on paikallinen,
   kirjattu lupa juuri näille arvoille. Vika tai ristiriita pysäyttää lohkon ennen `PUT`-kutsua. `sha` sitoo
   PR:n HEADin. Betan muuttumattomuus nojaa jäädytykseen ja viimeiseen viitevertailuun. Commit-otsikon
   `[CF-Pages-Skip]` estää Pagesin beta-esikatselun tästä pushista.
9. **Varmista yhdistetty beta ennen jäädytyksen vapauttamista.** Lohko tarkistaa API:n `merged: true`
   -tuloksen sekä sen, että tuore Git-haun commit on API:n palauttama SHA odotetuilla vanhemmilla ja puulla.
   Jos kutsun tila jää epäselväksi tai jälkitarkistus poikkeaa, pidä jäädytys, lue elävä tila ja kirjaa poikkeama.
   Uusi yritys tai palautus vaatii uuden omistajan päätöksen.

   ```bash
   /usr/bin/env -i HOME="$HOME" PATH=/usr/bin:/bin:/usr/sbin:/sbin KMK_GH="$KMK_GH" \
     /bin/bash --noprofile --norc -s -- "$BETA" "$HYVAKSYTTY_HEAD" "$TESTIMERGE_SHA" "$TESTIMERGE_PUU" \
     "$T" "$PR_SHA256" "$KOE_SHA256" "$YHDISTAMISLUPA" <<'BOOTSTRAP'
   set -euo pipefail
   beta=$1 head=$2 testimerge=$3 puu=$4 raportit=$5 pr_sha=$6 koe_sha=$7 lupa=$8
   repo=ristotoivanen/Musiikin-kartta
   g() {
     GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_TERMINAL_PROMPT=0 /usr/bin/git \
       -c core.attributesFile=/dev/null -c core.hooksPath=/dev/null -c core.fsmonitor=false \
       -c protocol.allow=never -c protocol.https.allow=always "$@"
   }
   test -s "$lupa" || { printf '%s\n' 'Omistajan kirjallinen yhdistämislupa puuttuu.' >&2; exit 1; }
   /bin/bash --noprofile --norc tools/julkaisu/varmista-bootstrap.sh "$beta" "$head" "$testimerge" "$puu" \
     "$raportit/pr234.json" "$pr_sha" "$raportit/kayttoonotto.json" "$koe_sha" || exit 1
   "$KMK_GH" api --hostname github.com -X PUT "repos/$repo/pulls/234/merge" -f sha="$head" \
     -f merge_method=merge -f commit_title='[CF-Pages-Skip] Merge #234: julkaisuportti (#225 L1–L1.6)' \
     > "$raportit/yhdistaminen.json"
   yhdistetty=$(/usr/bin/jq -er 'select(.merged == true) | .sha | select(type == "string" and test("^[0-9a-f]{40}$"))' \
     "$raportit/yhdistaminen.json")
   g fetch --quiet --no-tags "https://github.com/$repo.git" refs/heads/beta
   tulos=$(g show -s --format='%H %P %T' FETCH_HEAD)
   test "$tulos" = "$yhdistetty $beta $head $puu" || {
     printf '%s\n' 'Yhdistetty beta poikkeaa hyväksynnästä. Pidä jäädytys voimassa.' >&2
     exit 1
   }
   printf '%s\n' "$tulos"
   BOOTSTRAP
   ```
10. **Vapauta jäädytys** ja kiinnitä tuleviin käsiajoihin `TYOKALUT_SHA = HYVAKSYTTY_HEAD`, eli katselmoitu
    PR-HEAD eikä merge-commit.
11. Vasta tämän jälkeen muut beta-PR:t, kuten #235, voivat saada L6/L11-hyväksynnän. Synkronoi ne ensin,
    jos beta on edennyt.
12. **`pull_request_target`-työnkulun todellinen aktivoituminen.** `julkaisusuojat.yml` **ei aktivoidu
    betaan yhdistämällä**. GitHub käyttää 8.12.2025 alkaen tämän tapahtuman työnkulkutiedostona ja checkoutina aina
    repon oletushaaraa (main) ([GitHubin muutosilmoitus](https://github.blog/changelog/2025-11-07-actions-pull_request_target-and-environment-branch-protections-changes/)).
    Työnkulku voi siis käynnistyä vasta, kun se on mainissa, eli A:n main-yhdistämisen jälkeen. Lisäksi GitHub
    estää 2.12.2026 alkaen `pull_request_target`-työnkulut oletuksena osassa julkisia repoja, ellei Actions-tapahtumakäytäntö
    salli niitä ([ilmoitus](https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)).
    Musiikin-kartta on julkinen. Tarkista policy insights, ja sallivasta käytännöstä päätetään erikseen.
    **Automaattista merge-estoa ei ole todennettu.** Se edellyttää nämä kaikki:
    - työnkulku on mainissa
    - tapahtumakäytäntö sallii sen
    - haarasuojaus vaatii tarkistuksen
    - todellinen PR-ajo, jossa hylkäävä tulos estää yhdistämisen.

    Siihen asti L9/L6/L11 on omistajan käsiajo `valvo-pr.py`:llä.
13. **Oikea Cloudflare-projekti** on erillinen päätös:
    - automaattiset tuotantodeploymentit pois ja beta-esikatselu säilytetään
    - build-komento ja `dist`.

    Automaattinen main-julkaisu on kytkettävä pois omistajan erillisellä luvalla **ennen yhtäkään
    A:n main-yhdistämistä**. Tarkista asetus API:sta (`production_deployments_enabled: false`) ennen
    main-pushia.

Vaihtoehto, jota ei suositella: yhdistä ensin #234 ja kohdista #246 betaan. Silloin betaan syntyy
välitila ilman 1010-korjausta ja L1.5–L1.6:ta, ja huoltopäätöksiä tarvitaan kaksi.

## 4. Lopullinen B-tyyppinen testijulkaisu

**Ei ajettu.** Ajo vaatii omistajan erillisen kirjallisen luvan, jossa nimetään seuraavat tiedot:
projekti `musiikin-kartta-julkaisukoe`, testitili, aikaikkuna, A:n deployment-ID, B:n commit ja puu,
T0 ja T_B, raportin SHA-256 sekä kertalupa. Historialliset raportit `d8970404…`, `d2cb2a4c…` ja `b4399028…` eivät ole lupia.

Tee koe erillisellä testiprojektilla. Valmistele [H:n kuusi ehtoa](h-vertailu.md#kuusi-ehtoa-ennen-a-lupaa)
rinnalla oikeaa A:ta varten. Oikealle projektille siirrytään vasta, kun B-koe on hyväksytty ja oikean A:n
H-vertailu, välimuistipäätös ja asetusten erillinen lupa on kirjattu.

### T0 ja T_B

- **T0** on L1.6:n riippumattomasti uusintakatselmoitu työkalu-HEAD. Jos katselmointi vaatii muutoksia,
  T0 on hyväksytty seuraaja.
- **T_B** on T0:n lapsi, ja sen ainoa muutos on `tools/julkaisu/edellinen-tuotanto.json` (A-osoitin
  muodossa `jq 'del(.vaihe,.deployment,.deployment_url,.alias,.functions,.todiste_sha256)' A-vertailu.json`).
  T_B on paikallinen commit luotetussa kloonissa. Sitä ei pushata päärepoon.

```sh
test "$(git rev-parse "$T_B^")" = "$T0"
git diff --name-status "$T0" "$T_B"          # täsmälleen: A	tools/julkaisu/edellinen-tuotanto.json
git diff --quiet "$T0" "$T_B" -- . ':!tools/julkaisu/edellinen-tuotanto.json'
git show -s --format='%H %T' "$T_B"
git rev-parse "$T_B:tools/julkaisu/edellinen-tuotanto.json"
```

Kirjaa T0, T_B, T_B:n puu ja osoitinblobin SHA. B-ajossa `--luotettu` on T_B, ja kloonin HEAD on T_B.

### Ajovaiheet

1. **Ympäristö.** Tee tuore klooni ja aja `git switch --detach "$T_B"`. Hae testirepon commitit
   omaan viitteeseen: `git fetch https://github.com/ristotoivanen/musiikin-kartta-julkaisukoe.git
   refs/heads/main:refs/koe/main`. Älä lisää `url.*`-asetuksia. Varmista nämä ehdot:
   - `git status --porcelain --ignored --untracked-files=all` on tyhjä
   - `install -d -m 700 ~/julkaisu-tyo`
   - komennon `env | cut -d= -f1 | grep -E '^(GIT_|PYTHON|NODE_|NPM_CONFIG_|npm_config_|WRANGLER_|CF_|CLOUDFLARE_)'`
     ainoa tulos on sallittu tunniste.
2. **Wrangler ja ajoympäristö.** Julkaisualusta on rajattu Apple Silicon -Maciin (`darwin-arm64`). Asenna kiinnitys
   [ajokirjan kohdan 6](hallittu-julkaisu.md#luotettu-ajoympäristö-l15) mukaan omistajan omaan hakemistoon,
   jonka ylähakemistot eivät ole muiden kirjoitettavissa. `tarkista`-raportin `wrangler`-kohdassa on oltava seuraavat arvot:
   - versio `4.171.0`
   - asennustiiviste `0ddaaabc5e5ca71c5c207b9b58b412f2a3fc1dd566a3de1c5408811dbc9a927b` (11 135 tiedostoa)
   - `cli.js` `1396203e…` ja `bin/wrangler.js` `d35986bc…`
   - `@esbuild/darwin-arm64` 0.28.2, binääri `10b6243df618d374bb2d5c9cfbe7052e1405f6aa4e53a6164f11a91b9f2e1384`
   - `@cloudflare/workerd-darwin-arm64` 1.20261201.1, binääri `754f670c44bc5170d762921c61acecb73f0a2983578c4d0cf8058b2d2a33718b`.

   Kirjaa Node.js:n kanoninen polku, versio ja SHA-256. Kirjaa samalta Macilta myös työ- ja asennushakemistojen
   sekä Noden ja sen järjestelmän ulkopuolisten kirjastojen omistajuus, POSIX-oikeudet, ACL:t ja periytyvät
   oikeudet [ajoympäristöohjeen](hallittu-julkaisu.md#luotettu-ajoympäristö-l15) mukaisesti. Keskeytä ennen
   kirjoittavan tunnisteen käyttämistä, jos ketju on jaettu tai oikeuksia ei ole todennettu.
3. **Tunnisteet.** Tunnisteita on kolme:
   - testitilin Cloudflare-tunniste: Pages: Edit yhdelle tilille ja lyhyt voimassaolo
   - erillinen *vain luku* -tunniste (Pages: Read) negatiivisia kontrolleja varten
   - `JULKAISU_GITHUB_TOKEN`: vain testirepon Contents: Read.

   Kierrä tunnisteet kokeen jälkeen.
4. **Tuore A-todiste.** Lue kanoninen deployment API:sta. Varmista testitili, projekti, GitHub-kytkentä,
   `main` tuotantohaarana, `production_deployments_enabled: false` ja toimiva beta-esikatseluasetus.
   Historiallinen D4 on `024d06cf…` ja commit `ab738462…`. Jos elävä ID tai commit on eri, keskeytä, kunnes
   omistaja on hyväksynyt uudelleen varmennetun A:n. Varmista `production`, `success`, `main` ja
   `commit_dirty=false` sekä hash-osoitteen ja aliaksen kuuluminen samaan projektiin. Tee sitten nämä:
   - kokoa A
   - tallenna manifestin raaka SHA-256 hash- ja alias-osoitteesta työkalun otsakkeilla ja vertaa koottuun
     manifestiin (D4:n odotettu `dbb82534…`)
   - aja `tarkista-julkaisu.py` ja alla oleva [HTTP-matriisi](#http-näyttö-hash--ja-alias-osoitteesta) molemmille
   - kirjoita vertailu (`vaihe: A`, `asetus_commit: null`), näyttö ja A:n palautus-ID kloonin ulkopuolelle
   - kokoa ja varmista T_B:n ainoa A-osoitinmuutos tämän näytön pohjalta.
5. **B-ehdokas.** Omistajan luvalla testirepon mainiin pushataan yksi A:n lapsicommit, jossa on yksi
   harmiton HTML-merkintä. Varmista, ettei main-push muuta aktiivista deploymentia.
   Pages luo main-pushista ohitetun tietueen (`is_skipped: true`, `github:push`, kaikki vaiheet `idle`) myös,
   kun automaattinen tuotantojulkaisu on pois (H-ARK P4, 8.12.2026). Tarkista tila vain luku -vastauksista:
   `GET .../pages/projects/<p>` ja **jokainen sivu** `GET .../deployments?env=production&page=<n>` (n = 1..N, kunnes
   `result_info.total_count` on katettu) tiedostoihin, sitten
   `python3 -I -B tools/julkaisu/tarkista-pushin-jalkeen.py --projekti-json … --deployments-json <sivu1> … <sivuN>
   --projekti <p> --commit <ehdokas> --vertailu <aktiivinen ID>`. Puuttuva, väärin numeroitu, katkaistu tai
   ristiriitainen sivutus pysäyttää: hyväksyntä perustuu koko tuotantolistaukseen, ei yksittäiseen sivuun. Se hyväksyy vain ohitetut, täysin idle-tilaiset push-tietueet
   ja vaatii, että aktiivinen julkaisu on ennallaan. Todellinen tai käynnissä oleva julkaisu, vaihtunut aktiivinen,
   puuttuva tai ristiriitainen API-tieto pysäyttävät (exit 2).
6. **Negatiiviset kontrollit ilman lupaa** ajetaan `julkaise`-tilassa *vain luku* -tunnisteella (Pages: Read).
   Anna pakollinen `--kertalupa` koetunnisteena ja jätä `--lupa` pois näistä kontrolleista. Jokainen kontrolli
   muuttaa yhden ehdon. Muut ehdot pidetään voimassa,
   ja kontrollin on pysähdyttävä nimenomaan testattavaan virheeseen. Jos tuloste sisältää Wranglerin
   tulostetta, kontrolli on epäonnistunut. Pysäytä koe. *Vain luku* -tunniste estää silloin julkaisun.
   Stub-Wrangleria ei voi käyttää, koska R2 hylkää kiinnityksestä poikkeavan asennuksen. Synteettinen vastine
   on luokassa `BKoeKontrollit` (`tests/julkaisuluottamus-cli-225.py`).

   | Kontrolli | Ainoa muutos | Odotettu pysäytys (ei muuta syytä) |
   | --- | --- | --- |
   | Väärä puu | `--puu`, jossa yksi heksamerkki on vaihdettu | `julkaisucommitin Git-puu ei vastaa` |
   | Puuttuva A-osoitin | `git switch --detach "$T0"` **ja** `--luotettu "$T0"` (HEAD = `--luotettu`) | `B vaatii … A-osoittimen`, ei `työkalujen HEAD` |
   | Muutettu näyttö | näyttötiedostoon lisätty yksi tavu | `varmennusaineiston` |
   | HEAD ≠ `--luotettu` | `--luotettu "$T0"`, kloonin HEAD on T_B | `työkalujen HEAD` |
   | `--commit` ≠ main | paikallinen B:n lapsicommit ja sen oma `--puu` | `main-HEAD ei vastaa ehdokasta` |
   | Muutettu asennus | asennuksen kopio, jossa riippuvuuteen on lisätty yksi tavu | `asennuksen tiiviste` |
   | Asennuspolku symbolisena linkkinä | `--wrangler-asennus` osoittaa linkkiin | `symbolinen linkki` |

7. **`tarkista` kahdesti** kahdessa eri työhakemistossa. Molemmista on tultava sama SHA-256. Tarkasta
   raportista seuraavat kohdat:
   - `vaihe=B`, `ymparisto=koe`, `luotettu=T_B`, commit, puu, vertailu, manifesti ja Functions
   - `suojatut_muutokset == []` ja L6 (myös CSS) sekä L11 HYVÄKSYTTY molempiin suuntiin
   - `wrangler` kuten vaiheessa 2, `ajoymparisto` ja `kertalupa`.

   Omistaja antaa luvan tälle tiivisteelle.
7b. **Lupaa vaativat negatiiviset kontrollit** ajetaan ennen varsinaista julkaisua, edelleen *vain luku*
    -tunnisteella. Raportin muuttava kontrolli saa oman `tarkista`-raporttinsa ja oman koekertalupansa
    (esim. `B-NEG-ID`). Sen tiiviste kirjataan *koeluvaksi*, joka ei ole julkaisulupa. Näin kontrolli ei
    pysähdy pelkkään vanhentuneeseen raporttitiivisteeseen.

    | Kontrolli | Ainoa muutos | Lupa | Odotettu pysäytys |
    | --- | --- | --- | --- |
    | Väärä aktiivinen ID | vertailukopio, jossa `deployment` ja `deployment_url` on vaihdettu | kopion oma `tarkista`-raportti | `aktiivinen Pages-tuotanto ei vastaa`, ei `raportin SHA-256` |
    | Toisen raportin lupa | eri `--kertalupa` | B-raportin lupa | `raportin SHA-256 ei vastaa` |
    | `wrangler.toml` | tiedosto `--tyohakemisto`-hakemistoon | B-raportin lupa | `Wranglerin asetus- tai ohjaustiedosto` |
    | `NODE_OPTIONS` | muuttuja ympäristöön | B-raportin lupa | `ohjaavia muuttujia: NODE_OPTIONS` |

    Lue aktiivinen ID API:sta ennen ja jälkeen. Sen on oltava sama.
8. **`julkaise`** erillisellä kirjallisella luvalla ja vain testitilin kirjoitusoikeuden tunnisteella.
   Tallenna tuloste ja merkitse kertalupa käytetyksi heti yrityksen jälkeen, myös virheessä.
   Viimeinen Pages-tarkistus tehdään työkalussa juuri ennen Wrangleria, Wranglerin uudelleenvarmennuksen ja
   mainin toisen tarkistuksen jälkeen. GitHubin ja Pagesin välinen kilpailuikkuna ei poistu kokonaan, koska
   Wranglerin oma kesto jää. Pidä main ja Pages-projekti jäädytettyinä koko julkaisuvuoron ajan, eli
   dashboardissa ei tehdä rollbackeja eikä asetusmuutoksia. Pidä jäädytys voimassa jälkitarkistuksen loppuun.
9. **Jälkitarkistus.** Tarkista ensin uuden deploymentin tiedot:
   - uusi ID ≠ A, `production`, `success`, commit = B, `main` ja `commit_dirty=false`
   - `commit_message` sisältää kertaluvan ja raportin SHA-256:n
   - edellinen deployment on A.

   Tee uuden B:n [HTTP-matriisi](#http-näyttö-hash--ja-alias-osoitteesta) molemmista osoitteista. Vertaa
   manifestin raakatiivistettä juuri B:n luvitetun raportin `manifesti_sha256`-kenttään. Varmista A:n
   säilyminen palautuskohteena ja talleta API:n, buildin ja HTTP:n näyttö yhdessä.
10. **Valinnainen palautus A:han** K6-menettelyllä. Aja sen jälkeen pelkkä `tarkista` samalla kertaluvalla:
    sama SHA-256 dokumentoi R6:n jäännösriskin. Kertalupa on jo käytetty, joten lupaa ei käytetä
    uudelleen eikä Wrangleria ajeta.

### Hyväksyntä- ja pysäytysehdot

Hyväksyntäehdot:

- T0 ja T_B ovat kuten yllä, eikä T_B:ssä ole muuta muutosta.
- Wranglerin ja Node.js:n tiedot vastaavat kiinnitystä ja raporttia. Julkaisumacin oikeusketjusta on hyväksytty näyttö.
- Kaikki negatiiviset kontrollit päättyvät exit 2:een juuri testattavaan virheeseen, Wrangler-tulostetta ei synny, ja aktiivinen ID pysyy ennallaan.
- Raportin tiiviste toistuu.
- `julkaise` palauttaa 0, Wrangleria kutsutaan kerran ja syntyy uusi ID.
- Uusi kanoninen deployment ja manifestin tavut täsmäävät kummastakin osoitteesta, ja Functions sekä HTTP-matriisi läpäisevät.
- Tunnisteet eivät näy lokeissa.
- Oikea projekti (kanoninen `861a75ac…`), päärepon main `68b8a772…` ja beta `334d3a84…` ovat ennallaan ennen ja jälkeen.

Pysäytys: mikä tahansa poikkeama → ei uusintaa samalla luvalla tai kertaluvalla. Jos uploadin tila jää
epäselväksi, lue API ennen uutta yritystä.

### HTTP-näyttö hash- ja alias-osoitteesta

P3.2 suljetaan toteutuneella näytöllä. Aja matriisi ennen B:tä aktiiviselle testi-A:lle ja B:n jälkeen
uudelle deploymentille. Käytä samaa matriisia oikean A:n ja B:n lopputarkistuksissa, niiden omilla
manifesti-, URL- ja rajausaineistoilla.

1. **Raakamanifesti.** Hae `/julkaisu-manifesti.json` erikseen kummastakin osoitteesta. Käytä User-Agentia
   `musiikin-kartta-julkaisuportti/1`, `Accept-Encoding: identity` -otsaketta ja HTTPS:ää. Vaadi suora HTTP 200
   ilman uudelleenohjausta. Tallenna runko ja SHA-256. Alla `ODOTETTU_MANIFESTI_SHA` luetaan koetusta A:n
   manifestista tai B:n luvitetusta raportista. `HTTP_NAYTTO` on erillinen tyhjä todistushakemisto.

   ```bash
   bash -s -- "$HASH_URL" "$ALIAS_URL" "$ODOTETTU_MANIFESTI_SHA" "$HTTP_NAYTTO" <<'MANIFESTIT'
   set -euo pipefail
   hash_url=$1 alias_url=$2 odotettu=$3 naytto=$4
   [[ $odotettu =~ ^[0-9a-f]{64}$ ]]
   for osoite in hash alias; do
     case "$osoite" in hash) url=$hash_url ;; alias) url=$alias_url ;; esac
     tila=$(curl -q --proto '=https' --fail --silent --show-error --max-time 30 \
       --user-agent 'musiikin-kartta-julkaisuportti/1' --header 'Accept-Encoding: identity' \
       --dump-header "$naytto/$osoite-manifesti.headers" --output "$naytto/$osoite-manifesti.json" \
       --write-out '%{http_code}' "${url%/}/julkaisu-manifesti.json")
     test "$tila" = 200
     digest=$(shasum -a 256 < "$naytto/$osoite-manifesti.json")
     printf '%s %s\n' "${digest%% *}" "$osoite" > "$naytto/$osoite-manifesti.sha256"
     test "${digest%% *}" = "$odotettu"
   done
   MANIFESTIT
   ```

2. **Artefakti ja Functions.** Aja `python3 -I -B tools/julkaisu/tarkista-julkaisu.py "$OSOITE" --manifesti "$MANIFESTI" --kooste "$KOOSTE" --tulos-json "$RAPORTTI"`
   kummallekin osoitteelle ja säilytä exit 0 sekä raportti. `$KOOSTE` on manifestin koonnut julkaisuhakemisto.
   Tämä tarkistaa jäsennetyn manifestin ja jokaisen listatun tiedoston tavut. Poikkeava HTML erotellaan
   koosteen tavuista H4:n tiukalla säännöllä (`tools/julkaisu/cf_html.py`, KOR3): vain tunnetut Cloudflaren
   lohkot (Pages Analytics, haastekoodi, RUM, bottisuojan piilolinkki) tunnetuissa kohdissa hyväksytään, ja
   tunnistetut lohkot kirjataan raportin huomioihin. Tuntematon sisältömuutos hylätään; ilman koostetta
   poikkeava HTML keskeyttää tarkistuksen. Varmista versionhallinnan Function-polut ja
   blobien tiivisteet manifestia sekä luvitettua raporttia vasten. Tallenna build-loki tai deploymentin
   Functions-metatieto ja todenna reitti HTTP-käytöksellä. Kirjaa mahdollinen puuttuva käännösartefaktin
   tiiviste erikseen.
3. **Range ja otsakkeet.** Tee kokeet kummastakin osoitteesta vähintään soittimen MP3-raidalla ja
   ladattavalla `-kokonainen.mp3`-tiedostolla. Kirjaa testi, status, otsakkeet ja tavujen vertailu Git-blobin
   vastaavaan osaan. Vaadi yksöis-, loppu- ja avoimen alueen 206 oikealla `Content-Range`:lla, virheellisen
   alueen 416 ja `bytes */<koko>`, HEAD 200 ilman runkoa ja `Accept-Ranges: bytes`, sekä puuttuvan äänen 404.
   Lähetä sama Range sekä tuoreella vastaavalla ETagilla (`If-Range` → 206) että eri ETagilla (200 ja koko
   tiedosto). Tarkista monialuepyynnön odotettu 200 ja koko tiedosto, `Content-Disposition: attachment`
   vain latausversiolle sekä `Cache-Control` kummastakin osoitteesta. Vertaa tuotannon välimuistia omistajan
   H-päätökseen. Poikkeava vaste jää avoimeksi havaintoon sidottuun päätökseen saakka.
4. **85 vanhaa URLia.** Kiinnitä testirepon URL-lista ja sen SHA-256. Oikean A:n ja B:n vertailulista on
   [`h-vanhat-osoitteet.txt`](h-vanhat-osoitteet.txt) (`ddf39b05…`). Tarkista jokainen osoite molemmista
   osoitteista, mukaan lukien lopullinen samassa originissa pysyvä osoite, odotettu sisältötyyppi ja
   tiedoston vastaavuus manifestiin. Tallenna 85/85 ja URL-kohtainen näyttö. SPA:n HTML-paluu puuttuvan
   media- tai sivutiedoston tilalle hylätään.
5. **Julkaisualueen ulkopuoli.** Lukitse ennen koetta lista H:ssa tarjoilluista ja muista hyväksytyistä
   poistuvista URL-osoitteista. Johda tarvittavat vertailutavut tai SHA-256:t H:n lähdecommitista tai
   historiallisesta HTTP-näytöstä, myös niille poluille joita A:n tai B:n Git-puussa ei enää ole.
   Tarkista lista hash- ja alias-osoitteesta. Tallenna status, sisältötyyppi ja tarvittaessa rungon SHA-256.
   `404` tai varmennettu SPA-paluu kelpaa, kun vaste ei sisällä poistuneen tiedoston sisältöä. Vertaa myös
   `tarkista-julkaisu.py`:n nimettyjen vuotopolkujen tulokset. Tuntematon tai lähdetiedoston palauttava
   vaste pysäyttää hyväksynnän.
