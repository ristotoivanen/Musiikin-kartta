#!/bin/bash
# #225: tarkistaa kiinnitetyn PR:n ensimmäisen beta-käyttöönoton ennen omistajan yhdistämiskomentoa.
#
# Luotettu käynnistysketju (KOR2, docs/julkaisu/kayttoonotto-l15.md "Luotettu käynnistysketju"):
#   /usr/bin/env -i HOME="$HOME" PATH=/usr/bin:/bin:/usr/sbin:/sbin KMK_GH=<gh:n kanoninen polku> \
#     /bin/bash --noprofile --norc tools/julkaisu/varmista-bootstrap.sh BETA HEAD TESTIMERGE PUU ...
# Tämä tiedosto EI voi yksin suojautua jo vihamieliseltä käynnistysympäristöltä: bash ajaa BASH_ENV-tiedoston,
# tuo viedyt funktiot ja hakee komennot ennen tämän tiedoston ensimmäistä tarkistusta. Suoja syntyy siitä, että
# omistaja käynnistää tiedoston yllä olevalla absoluuttisin polun ketjulla tyhjästä ympäristöstä. Alla olevat
# tarkistukset ovat syvyyspuolustusta: ne havaitsevat ketjun ohittamisen, kun ympäristö ei ole aktiivisesti
# vihamielinen (vahingossa periytyneet muuttujat, funktiot tai PATH), eivätkä ne ole luottamuksen perusta.
set -euo pipefail

# Ennen ensimmäistäkään omaa funktiota: ympäristöstä tuotuja funktioita ei saa olla (BASH_FUNC_<nimi>%%).
if [[ -n $(declare -F) ]]; then
  printf 'BOOTSTRAP KESKEYTYI: %s\n' 'ympäristöstä on tuotu bash-funktioita; käytä luotettua käynnistysketjua' >&2
  exit 1
fi

pysayta() {
  printf 'BOOTSTRAP KESKEYTYI: %s\n' "$1" >&2
  exit 1
}

# KOR2: kiinteä PATH ja sallittu ympäristö. Vain muuttujien nimet tulostetaan, ei arvoja.
readonly KIINTEA_PATH=/usr/bin:/bin:/usr/sbin:/sbin
[[ $PATH == "$KIINTEA_PATH" ]] || pysayta "PATH ei ole kiinteä $KIINTEA_PATH; käytä luotettua käynnistysketjua"
vieraat_nimet=
while IFS= read -r -d '' rivi; do
  case ${rivi%%=*} in
    HOME|PATH|PWD|OLDPWD|SHLVL|_|KMK_GH) ;;
    *) vieraat_nimet+="${rivi%%=*} " ;;
  esac
done < <(/usr/bin/env -0)
[[ -z $vieraat_nimet ]] || pysayta "ympäristössä on sallimattomia muuttujia: $vieraat_nimet(käytä env -i -ketjua)"

# KOR2: komennot absoluuttisista polusta, ei PATH-hausta. gh annetaan kanonisena polkuna (KMK_GH).
readonly GIT=/usr/bin/git JQ=/usr/bin/jq SHASUM=/usr/bin/shasum AWK=/usr/bin/awk GREP=/usr/bin/grep \
  TR=/usr/bin/tr SORT=/usr/bin/sort STAT=/usr/bin/stat
for tyokalu in "$GIT" "$JQ" "$SHASUM" "$AWK" "$GREP" "$TR" "$SORT" "$STAT"; do
  [[ -f $tyokalu && -x $tyokalu && ! -L $tyokalu ]] || pysayta "järjestelmätyökalu puuttuu: $tyokalu"
done
GH=${KMK_GH:-}
[[ $GH == /* && -f $GH && -x $GH && ! -L $GH ]] \
  || pysayta 'KMK_GH:n on oltava gh:n kanoninen absoluuttinen polku (ei symbolinen linkki)'
gh_oikeudet=$("$STAT" -f '%Sp' "$GH" 2>/dev/null || "$STAT" -c '%A' "$GH")
[[ ${gh_oikeudet:5:1} != w && ${gh_oikeudet:8:1} != w ]] \
  || pysayta 'gh on ryhmän tai muiden kirjoitettavissa'
readonly GH
# Kirjataan ajossa käytetyt suoritustiedostot ja niiden tiivisteet (hallittu-julkaisu.md: luotettu ajoympäristö).
for tyokalu in /bin/bash "$GIT" "$JQ" "$SHASUM" "$GH"; do
  printf 'Käynnistysketju: %s %s\n' "$tyokalu" "$("$SHASUM" -a 256 < "$tyokalu" | "$AWK" '{ print $1 }')" >&2
done

# K1: Git ja gh eivät saa ohjautua ympäristöstä eivätkä järjestelmän tai käyttäjän Git-asetuksista.
ohjaavat=$(compgen -e | LC_ALL=C "$GREP" -E \
  '^(GIT_|GH_|GITHUB_|DYLD_|LD_|SSL_CERT_|OPENSSL_)|^(HTTPS?|ALL|NO)_PROXY$|^(https?|all|no)_proxy$|^(CURL_CA_BUNDLE|REQUESTS_CA_BUNDLE|BASH_ENV|ENV|CDPATH)$' \
  || true)
[[ -z $ohjaavat ]] || pysayta "ympäristö ohjaa Gitiä tai gh:ta: $("$TR" '\n' ' ' <<< "$ohjaavat")"
g() {
  GIT_NO_REPLACE_OBJECTS=1 GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_TERMINAL_PROMPT=0 "$GIT" \
    --no-replace-objects -c core.commitGraph=false -c core.attributesFile=/dev/null -c core.hooksPath=/dev/null -c core.fsmonitor=false \
    -c protocol.allow=never -c protocol.https.allow=always "$@"
}

[[ $# == 10 ]] || pysayta 'anna BETA HEAD TESTIMERGE PUU PR_JSON PR_SHA256 KOE_JSON KOE_SHA256 PR LAHDEHAARA'
beta=$1 head=$2 testimerge=$3 puu=$4 pr_json=$5 pr_sha=$6 koe_json=$7 koe_sha=$8 numero=$9 lahde=${10}
[[ $numero =~ ^[1-9][0-9]*$ && $lahde == qa/225-h8-portti ]] || pysayta 'virheellinen PR tai lähdehaara'
repo=ristotoivanen/Musiikin-kartta
url="https://github.com/$repo.git"
for sha in "$beta" "$head" "$testimerge" "$puu"; do
  [[ $sha =~ ^[0-9a-f]{40}$ ]] || pysayta 'Git-tunnisteen tulee olla täysi SHA'
done
for sha in "$pr_sha" "$koe_sha"; do
  [[ $sha =~ ^[0-9a-f]{64}$ ]] || pysayta 'raporttitiivisteen tulee olla täysi SHA-256'
done

# Kloonin omissa asetuksissa sallitaan vain luotetun kloonin perusavaimet (sama lista kuin luotettu_ajo.py:ssä).
asetukset=$(g config --list --show-scope --name-only) || pysayta 'Git-asetuksia ei voitu lukea'
vierat=$("$AWK" -F '\t' '$1 != "command" { sub(/^[^\t]*\t/, ""); print }' <<< "$asetukset" | LC_ALL=C "$GREP" -vxE \
  'core\.(repositoryformatversion|filemode|bare|logallrefupdates|ignorecase|precomposeunicode|symlinks)|remote\..+\.(url|fetch|tagopt)|branch\..+\.(remote|merge)|user\.(name|email)|extensions\.(objectformat|worktreeconfig)|gc\.auto' \
  || true)
[[ -z $vierat ]] || pysayta "kloonin Git-asetuksissa on sallimattomia avaimia: $("$TR" '\n' ' ' <<< "$vierat")"

common=$(g rev-parse --path-format=absolute --git-common-dir)
korvaukset=$(g for-each-ref --format='%(refname)' refs/replace)
[[ -z $korvaukset ]] || pysayta 'kloonissa on korvausviitteitä'
for nimi in info/grafts objects/info/alternates shallow; do
  [[ ! -e $common/$nimi && ! -L $common/$nimi ]] || pysayta 'kloonin historia ei ole itsenäinen'
done
liput=$(g ls-files -v)
[[ -n $liput && -z $("$GREP" -v '^H ' <<< "$liput" || true) ]] || pysayta 'poikkeava indeksilippu'
rivit=$(g ls-tree -r "$head" -- tools/julkaisu/)
[[ -n $rivit && ! -L tools && ! -L tools/julkaisu ]] || pysayta 'työkalupuu puuttuu'
while read -r mode kind oid polku; do
  [[ $kind == blob && $mode =~ ^100(644|755)$ && $polku == tools/julkaisu/* && -f $polku && ! -L $polku ]] \
    || pysayta 'poikkeava työkalupolku'
  blob=$(g hash-object --stdin < "$polku")
  [[ $blob == "$oid" ]] || pysayta 'työkalu ei vastaa puuta'
done <<< "$rivit"
paikallinen_head=$(g rev-parse --verify HEAD)
[[ $paikallinen_head == "$head" ]] || pysayta 'checkout ei vastaa hyväksyttyä HEADia'
puhtaus=$(g status --porcelain --ignored --untracked-files=all)
[[ -z $puhtaus ]] || pysayta 'checkoutissa on muutoksia tai ignoroituja tiedostoja'
# jq purkaa kaksoisavaimet viimeisen arvon mukaan. Tarkista raakadata ensin.
tarkista_json() {
  /opt/homebrew/bin/python3.13 -I -S -B -c '
import json, sys
def unique(items):
    if len(dict(items)) != len(items):
        raise ValueError("JSON-kaksoisavain")
    return dict(items)
json.load(sys.stdin, object_pairs_hook=unique)' || pysayta 'virheellinen JSON'
}
tarkista_json < "$pr_json"
tarkista_json < "$koe_json"
pr_tiiviste=$("$SHASUM" -a 256 < "$pr_json")
koe_tiiviste=$("$SHASUM" -a 256 < "$koe_json")
[[ ${pr_tiiviste%% *} == "$pr_sha" && ${koe_tiiviste%% *} == "$koe_sha" ]] \
  || pysayta 'raporttien tiivisteet eivät vastaa huoltopäätöstä'

"$JQ" -es --argjson numero "$numero" --arg lahde "$lahde" --arg repo "$repo" --arg beta "$beta" --arg head "$head" --arg merge "$testimerge" --arg puu "$puu" '
  length == 1 and (.[0] |
  .repo == $repo and .pr == $numero and .kohde == "beta" and .luotettu == $head
  and .perusta == $beta and .head == $head and .testimerge == $merge and .puu == $puu
  and .tulos == "KESKEYTYI" and .syy == "L6/L11: tarkistus ei hyväksynyt ehdokasta"
  and .tarkistukset.L9.tulos == "HYVÄKSYTTY"
  and .tarkistukset["L6/L11"].tulos == "KESKEYTYI"
  and .tarkistukset["L6/L11"].syy == "kohdehaarasta puuttuu tools/julkaisu/julkaisualue.json: luotettua julkaisualuetta ei ole")
' "$pr_json" >/dev/null || pysayta 'PR-raportin kohde, puu tai tarkistustulos poikkeaa odotetusta'

"$JQ" -es --arg beta "$beta" --arg head "$head" --arg puu "$puu" '
  length == 1 and (.[0] |
  .kayttoonotto == true and .kohde == "beta" and .syy == null
  and .tulos == "KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ"
  and .ehdokas.perusta == $beta and .ehdokas.muutos == $head and .ehdokas.puu == $puu
  and (.suojatut_muutokset | type == "array" and length > 0)
  and (.vaiheet.ehdokas | .exit == 0 and .tulos == "HYVÄKSYTTY")
  and (.vaiheet.kokoaja | .exit == 0 and .tulos == "HYVÄKSYTTY")
  and (.vaiheet.L6 | .exit == 0 and .tulos == "HYVÄKSYTTY" and .selitys == "0 virhettä")
  and (.vaiheet.julkaisualue | .exit == 2 and .tulos == "KESKEYTYI"
       and .selitys == "käyttöönottokoe: kohdehaarasta puuttuu tools/julkaisu/julkaisualue.json")
  and (.vaiheet.vertailu | .exit == 2 and .tulos == "KESKEYTYI"
       and .selitys == ("käyttöönottokoe: kohdehaaran vertailuartefaktia ei voitu koota: " + $beta
                       + ": tools/julkaisu/julkaisualue.json puuttuu; anna --asetus tai --asetus-commit (esim. A:n rajaus)"))
  and (.vaiheet.L11 | .exit == 2 and .tulos == "KESKEYTYI" and .selitys == "ei ajettu: vertailuartefakti puuttuu"))
' "$koe_json" >/dev/null || pysayta 'käyttöönottoraportin puu tai vaihekohtainen tulos poikkeaa odotetusta'

g fetch --quiet --no-tags "$url" refs/pull/$numero/merge || pysayta 'testimergen haku epäonnistui'
haettu=$(g rev-parse --verify FETCH_HEAD)
[[ $haettu == "$testimerge" ]] || pysayta 'haettu testimerge on muuttunut'
testimerge_tiedot=$(g show -s --format='%P %T' "$haettu")
[[ $testimerge_tiedot == "$beta $head $puu" ]] \
  || pysayta 'testimergen vanhemmat tai puu ovat muuttuneet'
paikallinen_puu=$(g merge-tree --write-tree "$beta" "$head") || pysayta 'paikallinen yhdistämispuu epäonnistui'
[[ $paikallinen_puu == "$puu" ]] \
  || pysayta 'paikallinen yhdistämispuu ei vastaa hyväksyttyä puuta'

pr=$("$GH" api --hostname github.com --method GET "repos/$repo/pulls/$numero") \
  || pysayta 'GitHubin PR-tietoja ei saatu'
tarkista_json <<< "$pr"
"$JQ" -es --argjson numero "$numero" --arg lahde "$lahde" --arg repo "$repo" --arg beta "$beta" --arg head "$head" --arg merge "$testimerge" '
  length == 1 and (.[0] |
  .number == $numero and .state == "open" and .merged == false and .draft == false and .mergeable == true
  and .base.repo.full_name == $repo and .base.ref == "beta" and .base.sha == $beta
  and .head.repo.full_name == $repo and .head.ref == $lahde and .head.sha == $head
  and .merge_commit_sha == $merge)
' <<< "$pr" >/dev/null || pysayta 'elävä PR on muuttunut tai GitHubin testimerge ei ole valmis'

viitteet=$(g ls-remote --exit-code --refs "$url" refs/heads/beta refs/pull/$numero/head refs/pull/$numero/merge) \
  || pysayta 'elävien Git-viitteiden haku epäonnistui'
odotetut=$(printf '%s\t%s\n' "$beta" refs/heads/beta "$head" refs/pull/$numero/head "$testimerge" refs/pull/$numero/merge)
viitteet=$(LC_ALL=C "$SORT" <<< "$viitteet")
odotetut=$(LC_ALL=C "$SORT" <<< "$odotetut")
[[ $viitteet == "$odotetut" ]] \
  || pysayta 'elävä beta, PR-HEAD tai testimerge on muuttunut'
printf 'Bootstrapin ennakkotarkistus hyväksytty: %s\n' "$puu"
