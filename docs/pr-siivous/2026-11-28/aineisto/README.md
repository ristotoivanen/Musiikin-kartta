# Aineisto ja toistaminen

| Tiedosto | Sisältö |
| --- | --- |
| `pr-vertailu.tsv` | 84 PR:n tiedostotason vertailu betaan `f8cf3986` |
| `vertaile-prt.py` | Tuottaa vertailun: tiedostoluokat, rivisuhteet, patch-id:t, konfliktit |
| `konfliktit.py` | PR-parien yhteiset tiedostot ja konfliktit, kun molemmat on yhdistetty betaan |
| `mittaa-mobiili.mjs` | [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):n kohtien mittaus nykyisestä betasta (Chromium-emulaatio) |

Aja repositorion juuressa. Skriptit vain lukevat Gitiä; `konfliktit.py` luo irrallisia commit-olioita, joihin mikään haara ei viittaa.

```bash
mkdir -p /tmp/prdata/gh
```

```bash
gh pr list --state all --limit 400 --json number,title,state,isDraft,baseRefName,headRefName,headRefOid > /tmp/prdata/gh/prs-all.json
```

```bash
python3 docs/pr-siivous/2026-11-28/aineisto/vertaile-prt.py /tmp/prdata
```

```bash
python3 docs/pr-siivous/2026-11-28/aineisto/konfliktit.py /tmp/prdata 178,218,220,221
```

Mobiilimittaus: käynnistä staattinen palvelin betan työpuussa porttiin 8901 ja aja `node mittaa-mobiili.mjs` hakemistossa, josta `@playwright/test` löytyy.

## Koeyhdistelmä

Irrallinen työpuu betasta `f8cf3986`, `git merge --no-ff` järjestyksessä `e44f36e3` ([#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218)), `7a2131bc` ([#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220)), `3d4641fc` ([#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221)) ja `34fa0b7a` ([#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178)). Tulospuu `e18b2435de6fc359e4926817c50c73c5789a2998`. Ajot: lint, `tsc`, Vitest, `rakenna.py --tarkista`, `tarkista-linkit.py`, `npx playwright test --workers=4` (paikallinen Chrome) ja kohdennetut WebKit-konfiguraatiot.

## Vertailun merkinnät

SAMA = betan blob on sama kuin PR:ssä. MUUTTUNUT = betan tiedosto eroaa sekä kannasta että PR:stä. BETAN_POHJA = betan tiedosto on PR:n kannan mukainen. PUUTTUU = PR:n uutta tiedostoa ei ole betassa. POISTETTU = tiedosto oli PR:n kannassa mutta ei ole betassa. Lähderiveihin lasketaan vain vähintään kahdeksan kirjainta sisältävät rivit generoitujen tiedostojen ulkopuolelta.
