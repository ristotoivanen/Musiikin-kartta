# Julkaisuportin käyttöönotto ja lopullinen B-koe (#225 L1.5)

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
| #246 | Pinottu #234:n päälle. L1.5:n HEAD ja puu ovat #225:n luovutuksessa. |
| Oikea Pages-projekti | Kanoninen H `861a75ac-f666-4eab-80c3-9b45b42b546d`, ei muutettu |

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
1010-korjaus ja L1.5. Ennakkoehdot:

- L1.5:n delta on katselmoitu riippumattomasti jollakin muulla kuin Claudella. L1.5:n toteutti Claude.
- #234:n L1-koodilla on muu kuin Claude-katselmoija.
- Omistaja on hyväksynyt yhteisen huoltomuutoksen. `HYVAKSYTTY_HEAD` on katselmoitu #246-HEAD.

Vaiheet:

1. **Jäädytä ja kirjaa.**
   `git ls-remote origin refs/heads/beta refs/heads/claude/225-l1-julkaisuprosessi refs/heads/codex/225-julkaisusuojat`.
2. **Kelaa #234:n haara katselmoituun HEADiin** (fast-forward, ei uutta puuta, ei `--force`). Tämä tehdään omistajan luvalla.

   ```sh
   git merge-base --is-ancestor 79e39603f6109cd2d391da575807626e838c0c0c "$HYVAKSYTTY_HEAD"
   git push origin "$HYVAKSYTTY_HEAD:refs/heads/claude/225-l1-julkaisuprosessi"
   ```

   Tämän jälkeen #246:ssa ei ole omia muutoksia. Omistaja sulkee sen #234:ään sisältyvänä.
3. **Tarkista GitHubin uudelleenlaskenta.** `gh api repos/ristotoivanen/Musiikin-kartta/pulls/234 --jq
   '.base.sha,.head.sha,.merge_commit_sha,.mergeable'`. Tarkista nämä ehdot:
   - `base.sha` on elävä beta ja `head.sha` on `HYVAKSYTTY_HEAD`
   - testimergen vanhemmat ovat `[beta, HEAD]`
   - testimergen puu (`TESTIMERGE_PUU`) on sama kuin `git merge-tree --write-tree <beta> <HEAD>`.
4. **Aja portti tuoreesta kloonista** versiossa `HYVAKSYTTY_HEAD`. Aiempaa luotettua versiota ei ole.

   ```sh
   python3 -I -B tools/julkaisu/valvo-pr.py --repo ristotoivanen/Musiikin-kartta --pr 234 \
     --luotettu "$HYVAKSYTTY_HEAD" --tulos-json "$T/pr234.json"
   python3 -I -B tools/julkaisu/julkaisuportti.py --kayttoonotto --kohde beta --perusta "$BETA" \
     --muutos "$HYVAKSYTTY_HEAD" --odotettu-puu "$TESTIMERGE_PUU" --tulos-json "$T/kayttoonotto.json"
   ```

   Odotettu `pr234.json`: `tulos` = `KESKEYTYI`, `tarkistukset.L9.tulos` = `HYVÄKSYTTY`, ja L6/L11:n syynä on
   puuttuva `julkaisualue.json`. Odotettu `kayttoonotto.json`: `KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ`,
   `ehdokas.puu` = `TESTIMERGE_PUU` ja suojattujen muutosten luettelo. Mikä tahansa muu syy pysäyttää menettelyn.
5. **Omistajan huoltopäätös.** Kirjaa #234:ään seuraavat tiedot:
   - PR-numero, elävä beta, aiempi luotettu SHA (*ei ole*), `HYVAKSYTTY_HEAD` ja `TESTIMERGE_PUU`
   - `pr234.json`:n ja `kayttoonotto.json`:n SHA-256
   - L1.5:n ja #234:n katselmoijat.
6. **Yhdistä API:lla odotetulla HEADilla.** Tämä tehdään omistajan luvalla, eikä sitä tehdä automaattisesti.

   ```sh
   gh api -X PUT repos/ristotoivanen/Musiikin-kartta/pulls/234/merge -f sha="$HYVAKSYTTY_HEAD" \
     -f merge_method=merge -f commit_title="[CF-Pages-Skip] Merge #234: julkaisuportti (#225 L1–L1.5)"
   git fetch origin beta && git show -s --format='%P %T' origin/beta
   ```

   Vanhempien on oltava `"$BETA $HYVAKSYTTY_HEAD"` ja puun `TESTIMERGE_PUU`. Jos beta ehti edetä,
   aloita uudelleen vaiheesta 3. `[CF-Pages-Skip]` estää oikean projektin beta-esikatselun tästä pushista.
   Jätä se pois, jos haluat esikatselun.
7. **Kiinnitä tuleviin käsiajoihin `TYOKALUT_SHA = HYVAKSYTTY_HEAD`**, eli katselmoitu PR-HEAD eikä merge-commit.
8. Vasta tämän jälkeen muut beta-PR:t, kuten #235, voivat saada L6/L11-hyväksynnän. Synkronoi ne ensin,
   jos beta on edennyt.
9. **Oikea Cloudflare-projekti** on erillinen päätös:
   - automaattiset tuotantodeploymentit pois ja beta-esikatselu säilytetään
   - build-komento ja `dist`.

   Automaattinen main-julkaisu on kytkettävä pois omistajan erillisellä luvalla **ennen yhtäkään
   A:n main-yhdistämistä**. Tarkista asetus API:sta (`production_deployments_enabled: false`) ennen
   main-pushia.

Vaihtoehto, jota ei suositella: yhdistä ensin #234 ja kohdista #246 betaan. Silloin betaan syntyy
välitila ilman 1010-korjausta ja L1.5:tä, ja huoltopäätöksiä tarvitaan kaksi.

## 4. Lopullinen B-tyyppinen testijulkaisu

**Ei ajettu.** Ajo vaatii omistajan erillisen kirjallisen luvan, jossa nimetään seuraavat tiedot:
projekti `musiikin-kartta-julkaisukoe`, testitili, aikaikkuna, A:n deployment-ID, B:n commit ja puu,
T0 ja T_B, raportin SHA-256 sekä kertalupa. Historialliset raportit `d8970404…`, `d2cb2a4c…` ja `b4399028…` eivät ole lupia.

### T0 ja T_B

- **T0** on L1.5:n riippumattomasti katselmoitu työkalu-HEAD. Jos katselmointi vaatii muutoksia,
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
2. **Wrangler.** Asenna kiinnitys [ajokirjan kohdan 6](hallittu-julkaisu.md#luotettu-ajoympäristö-l15)
   mukaan. `tarkista`-raportin `wrangler`-kohdassa on oltava seuraavat arvot:
   - versio `4.171.0`
   - asennustiiviste `0ddaaabc5e5ca71c5c207b9b58b412f2a3fc1dd566a3de1c5408811dbc9a927b` (11 135 tiedostoa)
   - `cli.js` `1396203e…` ja `bin/wrangler.js` `d35986bc…`
   - `@esbuild/darwin-arm64` 0.28.2, binääri `10b6243df618d374bb2d5c9cfbe7052e1405f6aa4e53a6164f11a91b9f2e1384`
   - `@cloudflare/workerd-darwin-arm64` 1.20261201.1, binääri `754f670c44bc5170d762921c61acecb73f0a2983578c4d0cf8058b2d2a33718b`.

   Kirjaa Node.js:n polku, versio ja SHA-256.
3. **Tunnisteet.** Tunnisteita on kolme:
   - testitilin Cloudflare-tunniste: Pages: Edit yhdelle tilille ja lyhyt voimassaolo
   - erillinen *vain luku* -tunniste (Pages: Read) negatiivisia kontrolleja varten
   - `JULKAISU_GITHUB_TOKEN`: vain testirepon Contents: Read.

   Kierrä tunnisteet kokeen jälkeen.
4. **Tuore A-todiste.** Lue kanoninen deployment API:sta. Odotettu D4 on `024d06cf…` ja commit `ab738462…`.
   Tila tarkistetaan, ei oleteta. Tee sitten nämä:
   - kokoa A
   - vertaa manifestia hash- ja alias-osoitteesta työkalun otsakkeilla (odotettu `dbb82534…`)
   - aja `tarkista-julkaisu.py` molemmille
   - kirjoita vertailu (`vaihe: A`, `asetus_commit: null`) ja näyttö kloonin ulkopuolelle.
5. **B-ehdokas.** Omistajan luvalla testirepon mainiin pushataan yksi A:n lapsicommit, jossa on yksi
   harmiton HTML-merkintä. Varmista, ettei main-push muuta aktiivista deploymentia.
6. **Negatiiviset kontrollit** ajetaan `julkaise`-tilassa *vain luku* -tunnisteella. Jos kontrolli läpäisisi
   virheellisesti, Wrangler ei voisi julkaista. Stub-Wrangleria ei voi käyttää, koska R2 hylkää kiinnityksestä
   poikkeavan asennuksen. Synteettinen stub-kattavuus on sarjassa `tests/julkaisuluottamus-cli-225.py`.
   Tapaukset:
   - väärä `--puu`, toisen raportin lupa, T0 `--luotettu`-arvona (osoitin puuttuu) ja väärä aktiivinen ID vertailussa
   - muutettu näyttö, kloonin HEAD ≠ `--luotettu` ja `--commit` ≠ main
   - `wrangler.toml` työhakemistossa, `NODE_OPTIONS` ympäristössä ja asennuksen kopio, jossa yksi tavu on muutettu
   - eri `--kertalupa`.

   Jokaisen on palautettava exit 2 ilman Wrangler-tulostetta, ja aktiivisen ID:n on oltava API:ssa sama
   ennen ja jälkeen. Tee lisäksi lukukoe: oletus-UA → 403/1010, työkalun UA → 200 ja odotettu tiiviste.
7. **`tarkista` kahdesti** kahdessa eri työhakemistossa. Molemmista on tultava sama SHA-256. Tarkasta
   raportista seuraavat kohdat:
   - `vaihe=B`, `ymparisto=koe`, `luotettu=T_B`, commit, puu, vertailu, manifesti ja Functions
   - `suojatut_muutokset == []` ja L6 (myös CSS) sekä L11 HYVÄKSYTTY molempiin suuntiin
   - `wrangler` kuten vaiheessa 2, `ajoymparisto` ja `kertalupa`.

   Omistaja antaa luvan tälle tiivisteelle.
8. **`julkaise`** luvalla ja kirjoitusoikeuden tunnisteella. Tallenna tuloste ja merkitse kertalupa käytetyksi.
9. **Jälkitarkistus.** Tarkista ensin uuden deploymentin tiedot:
   - uusi ID ≠ A, `production`, `success`, commit = B, `main` ja `commit_dirty=false`
   - `commit_message` sisältää kertaluvan ja raportin SHA-256:n
   - edellinen deployment on A.

   Tarkista sitten, että manifesti hash- ja alias-osoitteesta vastaa raporttia. Aja lopuksi nämä:
   - `tarkista-julkaisu.py`
   - Functionsin 206, 416, HEAD, If-Range ja 404
   - testirepon vanhojen URLien tarkistin.
10. **Valinnainen palautus A:han** K6-menettelyllä. Aja sen jälkeen pelkkä `tarkista` samalla kertaluvalla:
    sama SHA-256 dokumentoi R6:n jäännösriskin. Kertalupa on jo käytetty, joten lupaa ei käytetä
    uudelleen eikä Wrangleria ajeta.

### Hyväksyntä- ja pysäytysehdot

Hyväksyntäehdot:

- T0 ja T_B ovat kuten yllä, eikä T_B:ssä ole muuta muutosta.
- Wranglerin ja Node.js:n tiedot vastaavat kiinnitystä ja raporttia.
- Kaikki negatiiviset kontrollit päättyvät exit 2:een, Wrangler-tulostetta ei synny, ja aktiivinen ID pysyy ennallaan.
- Raportin tiiviste toistuu.
- `julkaise` palauttaa 0, Wrangleria kutsutaan kerran ja syntyy uusi ID.
- Uusi kanoninen deployment ja manifestin tavut täsmäävät kummastakin osoitteesta, ja Functions sekä HTTP-matriisi läpäisevät.
- Tunnisteet eivät näy lokeissa.
- Oikea projekti (kanoninen `861a75ac…`), päärepon main `68b8a772…` ja beta `334d3a84…` ovat ennallaan ennen ja jälkeen.

Pysäytys: mikä tahansa poikkeama → ei uusintaa samalla luvalla tai kertaluvalla. Jos uploadin tila jää
epäselväksi, lue API ennen uutta yritystä.
