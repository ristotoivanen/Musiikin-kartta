# Loppuluovutus 29.11.2026

Pääkeskustelu on vastaanottanut #149:n auditoinnin. Tämä täydentää 28.11. raportteja (commit `49e8f7b8`), joita ei muutettu jälkikäteen. #54 pysyy ainoana tehtävälistana.

## Muutokset raporttien jälkeen

| Asia | Tila, tarkistettu GitHubista 29.11.2026 |
| --- | --- |
| [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) | Yhdistetty betaan pääkeskustelun kautta klo 8.37 UTC, merge-commit `268596b8`. Betan puu `cab4f45d` on sama kuin `f8cf3986` + `e44f36e3`, joten mukana ei tullut muuta |
| beta | `268596b8` (raporttien tarkistuspiste oli `f8cf3986`). main ennallaan `68b8a772` |
| Beta-koonti | [46243459230](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46243459230), **success** ensimmäisellä yrityksellä. Koonti ei tuottanut uutta committia betaan |
| [#217](https://github.com/ristotoivanen/Musiikin-kartta/issues/217) | Yhä auki. Sulkemisehdotuksen ehto (vihreä koonti) on täyttynyt, päätös omistajalla |
| [#222](https://github.com/ristotoivanen/Musiikin-kartta/issues/222) | Uusi erillinen toteutustehtävä: pysyvä beta-regressio-CI ja build-artefaktien eheys. Vastaa raportin 06 työtä 3 ja promptia 2. #222:n oma rajaus on voimassa promptin sijaan |
| Avoinna | 83 PR:ää ja 60 issueta (raporteissa 84 ja 59; erotus on #218 ja #222) |

## Vaikutus suosituksiin

- [04](04-integrointijarjestys.md), vaiheen 1 kohta 1 on tehty. Seuraavana on #178:n sovitus betaan `268596b8` tai uudempaan, oma Linux-CI ja erillinen yhdistämislupa. Raportin 06 ehdollisen promptin edellytys on täyttynyt.
- #178:n koeyhdistelmä 28.11. sisälsi #218:n samasta HEADista `e44f36e3`.
- Työ 3 on siirtynyt #222:een. Älä aloita sitä toisessa keskustelussa.
- Muut ehdotukset (sulkemiset, jatkotyöt 2 ja 4–10) odottavat omistajan päätöstä muuttumattomina.

## Paikallisen aineiston säilyminen

Tarkistettu 29.11. vain lukemalla: kahdeksan vain paikallisesti olevan haaran kärjet ja työpuiden tallentamattomien tiedostojen määrät ovat samat kuin 28.11. Uutena on #222:n oma työpuu, johon ei koskettu. Auditoinnin omat väliaikaiset koetyöpuut purettiin 28.11.; niissä ei ollut muiden työtä. Paikallisia haaroja ei ole pushattu, joten ne ovat edelleen ilman kopiota GitHubissa. Pushaaminen tai poistaminen on omistajan päätös.

## Rajaus

Tässä luovutuksessa ei yhdistetty, suljettu, poistettu eikä aloitettu mitään. Keskustelu voidaan arkistoida. Haara `audit/pr-siivousmatriisi-2026-11-22` ja commit `49e8f7b8` on säilytettävä, koska #222 viittaa niihin.
