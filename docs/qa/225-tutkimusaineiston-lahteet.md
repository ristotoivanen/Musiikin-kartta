# #225: tutkimusaineiston lähteet

Mainin koodi, testit ja dokumentit viittaavat tutkimusaineistoon, joka oli aiemmin vain tutkimushaaroissa. Aineisto on
koottu mainiin 22.12.2026, jotta viitteet toimivat haaroista riippumatta.

Aineisto on historiallista: raporttien tila-, rajaus- ja lupamerkinnät kuvaavat kirjoitushetkeä, eivät nykytilaa.
Kansiot on kopioitu alla olevista commiteista kahta poikkeusta lukuun ottamatta muuttamattomina:

- `225-sim/tulokset/sim7/ketju-16pro.jsonl`: viideltä riviltä on korvattu paikallinen hakemistopolku merkinnällä
  `<työpuut>`.
- `scripts/qa/ios-safari/palvelin-tuotanto.py`: tiedostopolun rajaus juureen ja rivinvaihtojen poisto otsakkeista
  (CodeQL). SIM-225.2 ajettiin alkuperäisellä versiolla `cd092a1a`.

| Kohde | Sisältö | Lähde (commit, haara) | PR |
| --- | --- | --- | --- |
| [225-l5-saumat](225-l5-saumat/README.md) | D2-äänipalojen saumojen mittausmenetelmä ja havainnot | `9f9aecd3`, `claude/225-l56-elinkaari` (sama sisältö: `claude/225-l5-d2-saumat`) | #242 |
| [225-l52-saumakorjaus](225-l52-saumakorjaus/README.md) | Saumavikojen V1 ja V2 korjaus | `9f9aecd3`, `claude/225-l56-elinkaari` (sama sisältö: `claude/225-l52-saumakorjaus`) | #245 |
| [225-r1-tutkimus](225-r1-tutkimus/README.md) | Jatkopalan ajastuksen (R1) juurisyy | `a6c80131`, `qa/225-r1-tutkimus` | – |
| [225-l53-r1-ajastus](225-l53-r1-ajastus/README.md) | Mukautuva myöhästymisraja (R1-A) | `9f9aecd3`, `claude/225-l56-elinkaari` (sama sisältö: `claude/225-l53-r1-ajastus`) | #248 |
| [225-l54-a3](225-l54-a3/) | A3-poikkeaman selvitys | `fe3afd32`, `qa/225-l54-a3` | – |
| [225-l54-valjas](225-l54-valjas/README.md) | Mittausvaljaan korjaus, avoimet A1 ja A2 | `9f9aecd3`, `claude/225-l56-elinkaari` | – |
| [225-l54-final](225-l54-final/) ja [225-l5-viimeistely](225-l5-viimeistely/) | L5.4:n ja L5:n viimeistelyn tulokset | `f9957625`, `qa/225-l54-final` | – |
| [225-l55-kiertotapa](225-l55-kiertotapa/) | WebKit-kiertotavan prototyyppi, ei tuotannossa | `5c22d50d`, `qa/225-l55-kiertotapa` | – |
| [225-l55-webkit-a2](225-l55-webkit-a2/) | WebKitin A2-poikkeaman koe | `d1babdd9`, `qa/225-l55-webkit-a2` | – |
| [225-l56-elinkaari](225-l56-elinkaari/README.md) | Äänilähteiden elinkaarikorjaus | `9f9aecd3`, `claude/225-l56-elinkaari` (vain paikallinen haara) | – |
| [225-sim](225-sim/README.md) | Riippumaton äänivarmennus ja iOS-simulaattorikokeet | `cd092a1a`, `qa/225-sim2-uusi016` | #249 |
| [225-sim2](225-sim2/README.md) | Tallennuksen ja palautuksen varmennus iOS-simulaattorissa | `cd092a1a`, `qa/225-sim2-uusi016` | #251 |
| [scripts/qa/ios-safari](../../scripts/qa/ios-safari/) | iOS Safari -simulaattorin testiympäristö | `cd092a1a`, `qa/225-sim2-uusi016` | #251 |
| [225-uusi014-mallivarmennus](225-uusi014-mallivarmennus.md) | Tallennuksen tilakoneen varmennus, UUSI-01.4 | `80449d6c`, `qa/225-uusi015-malli` | – |
| [225-uusi015-mallivarmennus](225-uusi015-mallivarmennus.md) | Tallennuksen tilakoneen varmennus, UUSI-01.5 | `80449d6c`, `qa/225-uusi015-malli` | – |
| [issue9-d2-production](issue9-d2-production/) | D2-soittimen rasituskoe ja laitetestiohje | `bc400ee5`, `codex/issue9-d2-production` | #224 |

Simulaattorikokeet eivät korvaa kokeita fyysisellä laitteella.
