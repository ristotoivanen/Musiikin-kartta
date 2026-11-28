# Betan epävakaat Playwright-testit (PR #219)

Päiväys: 28.11.2026. Lähtö-beta `9600d05f13ee20ad2a63863e838cdb5b02f140e9`, testattu koodi `5d2a230fee4116b8a117eb1383703c5fbf9733bb`. Toimeksiannossa oli kolme testiä; `practice:639`, `practice:486` ja `otelauta-ydinopinnot:607` löytyivät täysissä ajoissa ja korjattiin omistajan pyynnöstä.

## Juurisyyt

### 1. `otelauta-ydinopinnot.spec.ts:540` – testin vika

Testin silmukka painaa "Uusi tehtävä", jos arvottu ensimmäinen tehtävä ei ole nimeämistehtävä. Sovellus vierittää silloin sivun pehmeästi (`revealStart`). Testi keskitti nimipainikkeet ja luki `scrollY`:n, kun vieritys saattoi olla kesken. Paikallinen vieritysloki näytti pehmeän vierityksen jatkuvan testin oman `scrollIntoView`-kutsun jälkeen.

Käyttäjälle näkyvää hyppyä ei löytynyt: nimen napautus ei kutsu vieritystä, eikä väliaikaisen kokeen asettuneella sivulla `scrollY` muuttunut (18 läpi; 2 ajoa keskeytyi kokeen omaan virheeseen, kun arvattu nimi oli oikea).

Korjaus: testissä vähennetty liike, jolloin sovelluksen vieritys on välitön. Väitteet ovat ennallaan. Pehmeän vierityksen polkua tämä testi ei enää kulje.

### 2. `practice.spec.ts:209` (WebKit) – sovellusvika

"Aloita harjoitus" vierittää näkymää. Saman kaksoispainalluksen toinen napautus (`detail = 2`) osui juuri ilmestyneeseen otelaudan ruutuun ja kirjautui vastaukseksi. Testi kaatui vasta seuraavaan riviin, koska otelauta oli jo lukittu.

Korjaus: `harjoittelija/main.tsx` ohittaa vastauspainikkeiden napautuksen, jonka `detail > 1`. Näppäimistö (`detail = 0`) ja tavallinen napautus (`detail = 1`) eivät muutu. Muut painikkeet (Tauko, Lopeta, vihjeet) eivät ole suojattuja. Alkuperäistä testiä ei muutettu; lisätty testi `kaksoispainalluksen toinen napautus ei vastaa otelaudalla`.

Käännetyt `assets/harjoittelija/app.js` ja `.map` sekä `kitaraharjoittelija.html`:n `?v=` ovat mukana, koska testipalvelin ja Cloudflare-esikatselu eivät käännä lähdekoodia.

### 3. `otelautaopas-beta.spec.ts:282` – testin vika

Yksi testi kävi läpi 12 pohjasäveltä × 4 kieliryhmää × enintään 9 asemaa. Kesto riippui runnerista ja ylitti hitaammilla 30 s. Korjaus: yksi testi pohjasäveltä kohti. Tarkistukset ja aikaraja ovat ennallaan.

### 4. `practice.spec.ts:639` (betassa 625, WebKit) – testin vika

`äänikortin valinta, kaksikanavainen tulo ja kadonneen laitteen korvaaminen`. Testi kiinnitti `getUserMedia`- ja `enumerateDevices`-korvikkeet `navigator.mediaDevices`-olioon. WebKitissä korvike katosi (väliaikainen koe: sivun uudelleenlatauksen jälkeen 10/10 ajossa korvike puuttui, vaikka alustusskripti oli ajettu). Silloin selaimen oikea `getUserMedia` jäi odottamaan lupaa ja sovellus pysyi tilassa "Pyydetään mikrofonilupaa…". Todennäköinen mekanismi on olion luominen uudelleen; sitä ei ole todennettu WebKitin lähdekoodista.

macOS:llä tämä näkyi myös järjestelmän mikrofonilupaikkunana testiajojen aikana. Korjaus: korvikkeet `MediaDevices.prototype`-olioon. Väitteet ovat ennallaan, sovellus ei muutu.

`tests/e2e/riffikaiku.spec.ts` käyttää samaa vanhaa tapaa. Siinä ei ole nähty tästä johtuvaa virhettä, eikä sitä muutettu.

### 5. `practice.spec.ts:486` (WebKit, Linux) – testin koko

`oppaan harjoituslinkit avaavat oikeat asetukset tallennetuista valinnoista huolimatta`. Testi kävi läpi kahdeksan opaslinkkiä ja paluuketjun. Linux-WebKitissä kesto oli 26–33 s sekä muuttamattomassa betassa että tällä haaralla, myös yhdellä workerilla ([diagnostiikka 46161630960](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46161630960), aikaraja nostettu vain mittausta varten QA-haaralla). Vaiheajat ([46162281332](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46162281332)): äänielementtejä sisältävän `osa-6.html`:n `load` kesti noin 3,1 s, äänettömän `osa-5.html`:n muutaman millisekunnin, eikä yli 500 ms:n verkkopyyntöjä ollut. Syyn arvellaan olevan runnerin WebKitin mediajärjestelmä; sitä ei ole todennettu. macOS:ssä koko testi kesti noin 2 s.

Korjaus: yksi testi linkkiä kohti ja yksi paluuketjulle. Väitteet ja 30 s aikaraja ennallaan.

### 6. `otelauta-ydinopinnot.spec.ts:607` (phone) – testin vika

`02: paikan valinta laudan alaosasta …`. Paikat arvotaan, ja testi valitsi niistä alimman varmistamatta, että se on laudan alaosassa. 60 arvonnassa laudan alla oleva tulosrivi jäi ruudun ulkopuolelle aina ja vain, kun alin paikka oli enintään 5. nauhalla (4/60). Kaatui kerran Linuxin täydessä Chromium-sarjassa (ajo 46160749076, 1385 läpi, 1 virhe). Sama oire on mainittu #178:n katselmuksessa.

Korjaus: arvotaan uudelleen, kunnes paikka on vähintään 7. nauhalla. Väitteet ennallaan.

Havainto omistajalle (ei muutettu): jos valinta tehdään laudan yläosasta ja ruutu on keskellä näyttöä, sekä ylä- että alapuolen tekstipalaute jäävät näkymän ulkopuolelle. Tulos näkyy silloin vain laudalla: valitussa ruudussa ✓/✗ ja sävel, ja oikea paikka korostettuna (tarkistettu kuvakaappauksesta, nauha 4).

## Linux-CI (ubuntu-24.04, ei retryjä)

Haara `qa/e2e-beta-epavakaat-linux` (ei yhdistetä).

Perustaso vastaan korjaus, ajo [46157941882](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46157941882) (koodi `7c5e4e4`, kaksi runneria varianttia kohti, luvut summia):

| Mittaus | muuttamaton beta | korjaus |
|---|---|---|
| `:540`, desktop + phone | **23 virhettä** / 240 | 0 / 240 |
| `:209` + uusi testi, WebKit (betassa vain `:209`) | **20 virhettä** / 160 | 0 / 320 |
| `:282` / jaetut testit, desktop | **12 virhettä** / 16 | 0 / 192 |

`:639` perustaso, ajo [46159015067](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46159015067): muuttamaton beta **30/40 virhettä**, koodi `7c5e4e4` ilman tätä korjausta 26/40.

Samassa ensimmäisessä ajossa koko Chromium-sarja (`7c5e4e4`) oli 1386 läpi, 50 ohitettu, 0 virhettä.

`:639` korjauksen jälkeen, ajo [46160749076](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46160749076) (`4ae18c4`): **80/80**. Saman ajon täysi WebKit-sarja löysi `:486`:n (6/8 virhettä, 274 läpi).

`:486`-korjauksen jälkeen, ajo [46162619644](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46162619644) (`53c51c3`): koko `practice.spec.ts` WebKitissä kahdella runnerilla, **344/344 ja 344/344**, 0 virhettä.

Lopullinen koodi `5d2a230`, ajo [46163860236](https://github.com/ristotoivanen/Musiikin-kartta/actions/runs/46163860236):

| Sarja | Tulos |
|---|---|
| Koko Chromium-regressio (desktop + phone), runner 1 | 1402 läpi, 50 ohitettu, 0 virhettä |
| Koko Chromium-regressio, runner 2 | 1402 läpi, 50 ohitettu, 0 virhettä |
| `npm run check` (molemmilla runnereilla) | 836/836, lint ja build läpi |
| Koko `practice.spec.ts` WebKitissä ×4 | 344/344 |
| `:607` ×100, desktop + phone | 200/200 |

`:540`-, `:209`-, `:282`- ja `:639`-toistot on ajettu aiemmilla commiteilla yllä; niiden testit ja sovelluskoodi eivät muuttuneet sen jälkeen. Koko WebKit-selainkattavuutta ei ole ajettu: WebKitissä ajettiin vain `practice.spec.ts`.

## Paikalliset tarkistukset (macOS, ei retryjä)

- Koko Chromium-regressio (`7c5e4e4`): 1386 läpi, 50 ohitettu (repon omat ohitukset), 0 virhettä.
- `npm run check`: lint, 836/836 yksikkötestiä ja build läpi.
- WebKit `:209` + uusi testi: 160/160. `:540`: 120/120 (ennen korjausta 5/60 virhettä).
- Mutaatio: betan `app.js`:llä uusi testi kaatuu (2/2).
- Oikea WebKit-kaksoispainallus (väliaikainen koe, 60 ajoa): betassa ruutuun osunut toinen napautus kirjasi vastauksen 21/21, korjauksella 0/23.
- `4ae18c4`: `:639` WebKit 80/80; koko `practice.spec.ts` WebKit 280/280 ja Chromium 70/70.
- `53c51c3`: koko `practice.spec.ts` WebKit 172/172 ja Chromium 86/86; `tsc` ja `eslint` läpi.
- `5d2a230`: `:607` 200/200; koko `otelauta-ydinopinnot.spec.ts` ×3 192/192; `tsc` läpi.

## Omistajan pikakokeilu iPhonella

28.11.2026, PR:n Cloudflare-esikatselu. Omistajan ilmoitus: korjaus "näytti pikaisesti toimivan". Kokeiltuja kohtia, iOS-versiota ja toistomäärää ei eritelty, joten tämä ei ole kattava laitetesti eikä todenna, mitä `detail`-arvoa iOS Safari antaa.

## Ei testattu

- Oikean iPhonen / iOS Safarin kattava testi (vain yllä oleva pikakokeilu). Sovelluskorjaus nojaa `detail > 1` -arvoon, joka todennettiin vain Playwright-WebKitin hiiritapahtumilla. Jos iOS Safari antaa kosketusnapautukselle `detail = 1`, korjaus ei auta siellä.
- Oikea Android-puhelin, VoiceOver ja TalkBack.
- Oikea mikrofoni ja kitara (muutos 4 koskee vain testikorviketta).
