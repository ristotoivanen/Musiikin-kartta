# #225 – P2b–P5:n löydökset H6-katselmoijalle (13.12.2026)

**Tila:**
- Luovutusmuistio. P3/P4/P5 ovat päättyneet historiallisena hyväksyntäaineistona.
- Tuotantojulkaisun valmistelu jatkuu H6-loppukatselmoinnissa.
- Tämä tiedosto ei katselmoi H6:ta. Se kertoo, mitkä aiemmat löydökset H6-katselmoijan on tarkistettava ja millä komennoilla.

**H6:ta ei voitu tarkistaa tästä ympäristöstä.**
- GitHubin commit-rajapinta vastasi kaikkiin kolmeen H6-commitiin (`4098d110bb50…`, `9e4ce602184b…`, `ed3dc8f09c2d…`)
  ”No commit found for SHA”.
- `git fetch origin` ei tuonut niitä, ja #225:n kommenteissa ei ole H6-mainintoja.
- Kansiota `exports/225-h6-20261213/` ei löytynyt pilvityöympäristöstä. Tähän istuntoon ei ole liitetty käyttäjän konetta.
- Siksi alla oleva H6-sarake on **tarkistettava**, ei todennettu. ”GitHubin uusin tila” tarkoittaa 13.12.2026 haettuja
  HEADeja:
  - beta `334d3a84`, main `68b8a772`;
  - B `8eca9137`, #244 `ecaf14f7`, #243/A `d62a4e11`;
  - L5 `042f78f5` ja L5-pinon PR:t #242, #245 ja #248 ennallaan.

## 1. Löydösten luokittelu

| Löydös | Lähde | GitHubin uusin tila | H6:ssa tarkistettava (komennot kohdassa 2) |
| --- | --- | --- | --- |
| **A1/A2 (H-GC):** WebKit 26.0:n roskienkeruu ottaa soivan lähteen prosessilukon, ja yksi raita jää 128 kehystä jälkeen | L5.5 P1, P5 | **ajankohtainen** selainmoottorivirhe. Betan D2-soitin on oletus (`?soitin=vanha` palauttaa vanhan), joten beta ja L5 altistuvat. main (`HTMLAudioElement`) ei altistu. | Onko H6:ssa D2-soitin (`chunkPlayer.ts`) ja onko se oletuksena. Jos on, tuotanto altistuu ensimmäistä kertaa Safarissa ja iOS:ssä. |
| **L-2: kuvion B lähdevuoto WebKitissä** (`stop()` + `disconnect()`) | P4, P2b | **ajankohtainen, vahvistunut.** 13.12.2026 kirjattu uusinta osoitti vuodon sovelluspolussa: 12/12 ja 9/27 lähdettä jäi päättymättä. Betan soittimessa `25d9fc00` on koodin perusteella sama kuvio (ei mitattu). | `chunkPlayer.ts`:n blob: `25d9fc00…` tai `2d7c8378…` → koskee H6:ta sellaisenaan. |
| **g8:** soitto ei käynnistynyt WebKit-kontrollissa (desktop, 48 kHz) | L5, P5 | **ajankohtainen, luokittelematon** | Sisältääkö H6 L5:n testit. Onko g8:n luokittelu tai omistajan hyväksyntä avoimeksi kirjattu. |
| **L-1: julkaisualue** riippuu L1:stä ja L1.6:sta sekä Cloudflaren asetuksesta | P4 | **ajankohtainen.** #234 ja #246 ovat luonnoksia, ja mainissa ei ole julkaisualuetta. | Mitä H6-portti `9e4ce602` sisältää ja onko Cloudflaren koontiasetus todennettu. |
| **L-3 / S2-01–S2-04: UUSI-01.7 puuttuu** | P3, P4, P5 | **vanhentunut.** UUSI-01.7 julkaistiin 8.12.2026 (#244 `ecaf14f7`, B `8eca9137`), ja sen raportti kattaa S2-01–S2-04. | Onko B `8eca9137` (tai #244 `ecaf14f7`) H6:n esivanhempi. |
| **L-4: npm audit** (kehitysaikaiset, tuotannossa 0) | P4 | **ajankohtainen.** Lukitustiedosto on sama kaikissa haaroissa (sha256 `fc67351e77…`). | `package-lock.json`:n sha256. |
| **L-5–L-11** (P4-tiedot: `ensikeikka/index.html`, `sointipaja-prototyyppi.html`, `soinnut-beta.*`, lähdekarttaviite, Cloudflare Web Analytics, mikrofoni, paikallistallennus) | P4 | **ajankohtaisia tietoja.** B:n `julkaisualue.json` on sama kuin C1:ssä (`85c99148`). | Saman blobin tarkistus ja tuotantoprofiilin tiedostolista. |
| **V4-ehto (c)** macOS-WebKit-portti | P5 | **todennettu vain C1:lle** (ajo 48048074118: 263 läpi, 1 ohitettu, 0 kaatui) | H6:n oma macOS-WebKit-ajo. Testimäärä erottaa puut: L5:n kanssa noin 264, pelkällä B:llä noin 122 (B:n ajot 121 läpi, 1 ohitettu). |
| **V4-ehto (d)** #238:n ja #241:n tallennusratkaisu | P5 | **ajankohtainen puute.** Molemmat ovat luonnoksia. | H6-katselmoinnin päätös. |
| **macOS-testipalvelimen 35 s:n käynnistys** | P2b, uusi | **korjattu B:ssä** #235:llä (`416498d0`). Puuttuu betasta ja L5-pinosta. | `tools/playwright-server.py`:n blob: `9cfd4887…` = korjaus mukana, `63ddcd71…` = puuttuu. |
| **P2b-prototyyppi** (portit, havaitsija, ei viitettä soivaan lähteeseen) | P2b | **historiallinen QA-tulos**, ei osa mitään ehdokasta | Ei koske H6:ta, ellei omistaja päätä jatkosta. |
| **C1:n yhdistelmä- ja julkaisujoukkohavainnot** (ristiriidat vain generoiduissa, 307 tiedostoa) | P3 | **historiallinen.** Koskee vain `e67641e4`:ää. | H6:n oma kokoonpanotarkistus. C1:n näyttöä ei siirretä H6:lle. |

## 2. Tarkistuskomennot H6:lle

Aja paikallisessa kloonissa, jossa H6-commitit ovat. Vain lukevia komentoja.

```bash
H6B=ed3dc8f09c2d617efad86789b80b6f5cb16b64d5
# Testipalvelin: 9cfd4887030f9a1bc3cc84414bfbf33a1f7a7e28 = #235 mukana; 63ddcd71454537eef0a07d2dc9180c70df78dd5c = puuttuu
git rev-parse "$H6B:tools/playwright-server.py"
# D2-soitin: 25d9fc007ccdab2afa6767ef4f616fb2d742154c = beta/B, 2d7c8378a0ad135d600e55669dba35a05b91cdcd = L5; kumpikin → A1/A2 ja L-2 ajankohtaisia
git rev-parse "$H6B:harjoittelija/chunkPlayer.ts"
git grep -n "source.disconnect()" "$H6B" -- harjoittelija/chunkPlayer.ts
# D2-soitin oletuksena? (betassa ?soitin=vanha palauttaa vanhan)
git grep -n "soitin') === 'vanha'" "$H6B" -- harjoittelija/SongJourney.tsx
# Lukitustiedosto: fc67351e77… = L-4 ennallaan
git show "$H6B:package-lock.json" | sha256sum
# Julkaisualue: 85c99148f21b380b6a60a46ec2f01c1c00aff67a = B/C1
git rev-parse "$H6B:tools/julkaisu/julkaisualue.json"
# Esivanhemmat
for c in 8eca9137f6c5e1135e2767c65bb0792167dc3a2c ecaf14f757ebad9943ae4c1a44d8d178696758d4 \
         042f78f529ec8a850796997f2b95ea9298c647ed 416498d05176ce7ff5d7a81628ce4ed62901d0bb; do
  git merge-base --is-ancestor "$c" "$H6B" && echo "$c mukana" || echo "$c EI mukana"
done
```

## 3. Testivaljaskorjaus

Uutta korjausta ei valmisteltu, koska tarkistettu korjaus on jo olemassa.

- **Korjaus:** #235 (`416498d0`, L3) muuttaa vain tiedostoa `tools/playwright-server.py` (7 riviä). Se ohittaa
  `HTTPServer.server_bind()`in `getfqdn()`-käänteishaun numero-osoitteeseen sidotulta palvelimelta.
  - [Riippumaton katselmointi](https://github.com/ristotoivanen/Musiikin-kartta/issues/225#issuecomment-7441456711):
    GO KORJAUKSIN, ”35 s Intel-macOS:llä, korjauksen jälkeen 0,4 s”.
  - Rinnakkainen uusi korjaus olisi päällekkäinen.
- **Jos H6:n blob on `63ddcd71…`:** tuo `416498d0` sellaisenaan (`git cherry-pick 416498d0`) H6:n omassa
  katselmointihaarassa. Tätä ei tehty, koska H6-haaroihin ei saa koskea.
- **Näyttö juurisyystä (P2b, 13.12.2026):**
  - Ajon 48048588619 macOS-runnereilla `getfqdn('127.0.0.1')` kesti 35,02 ja 35,04 s, ja palvelin vastasi ensimmäisen
    kerran 35–36 s:n kohdalla. Proxy-muuttujia ei ollut.
  - Samana päivänä samalla runner-kuvalla C1 (korjaus mukana) vastasi 0,37 s:ssa.
  - Paikallinen mekanismikoe: kun `getfqdn` hidastettiin 3 s:lla, vanha palvelin vastasi 3,03 s:ssa ja korjattu
    0,02 s:ssa ilman `getfqdn`-kutsua.
  - Yksityiskohdat: [kiertotapa-README 3.5](https://github.com/ristotoivanen/Musiikin-kartta/blob/qa/225-l55-kiertotapa/docs/qa/225-l55-kiertotapa/README.md).
- **Tulkintaohje:** jos jokin macOS-WebKit-ajo puulla, jossa on `63ddcd71`, pysähtyy virheeseen `Timed out waiting 60000ms
  from config.webServer` ennen testejä, kyse on infrastruktuurivirheestä eikä sovellusregressiosta.

## 4. Uudet merkitykselliset havainnot H6-katselmoinnille

1. **D2-soittimen tuotantoaltistus.** Jos H6 vie betan D2-soittimen tuotantoon oletuksena, A1/A2 (H-GC) ja L-2:n lähdevuoto
   tulevat ensimmäistä kertaa tuotannon Safari- ja iOS-käyttäjille. Nykyinen main ei altistu.
   - A1/A2: 2,7 ms hiljaisuutta ja jättämä yhdessä raidassa palan loppuun asti. Esiintyvyys rasitustesteissä 2/820.
     Kuultavuus ja tavallinen käyttö: ei testattu.
   - L-2: päättymättömät lähteet jäävät kontekstiin, kunnes se suljetaan. Muisti- ja suoritinvaikutusta ei ole mitattu.
2. **Sovellustason kiertotapa on olemassa QA-tasolla.** P2b-prototyyppi poisti WebKitissä H-GC:n edellytyksen: soivien
   kääreiden keräys 3/3, ehdokkaalla 0/3. Se poisti myös lähdevuodon (0/12 ja 0/27).
   - Ei osoitettu: A1/A2-pudotusten loppumista, jälkisoiton kuormaa eikä laitekäytöstä.
   - Prototyyppi on haarassa `qa/225-l55-kiertotapa`, ei missään ehdokkaassa.
3. **macOS-portin näytön kelpoisuus.** H6:n macOS-WebKit-näyttö kelpaa vain puulle, jossa #235 on mukana, tai ajolle,
   jonka palvelin käynnistyi viiveettä (`DEBUG=pw:webserver`). Muuten aikakatkaisu on infrastruktuurivirhe, ja vihreäkin
   ajo voi olla sattumaa 60 s:n rajan alla.

## 5. Julkaisuesteet

- **Uusia todennettuja P0- tai P1-esteitä ei löytynyt.**
- **Ehdotetut julkaisuehdot H6:lle.** Ne ovat omistajan päätöksiä, eivät todennettuja esteitä:
  1. Jos H6 vie D2-soittimen tuotantoon, omistaja päättää A1/A2:sta (K2-luokittelu ja A18-b-laitekoe) ja L-2:sta (hyväksy
     ja seuraa, BL-korjaus tai P2b:n jatko) **ennen tuotantoa**.
     - Peruste: tuotanto altistuu ensimmäistä kertaa.
     - Peruste: vuodon muistivaikutus pitkässä harjoituksessa iPhonessa on mittaamatta.
  2. macOS-WebKit-portin näyttö otetaan puusta, jossa #235 on mukana (kohta 3).
- **Ennallaan olevat tuotannon NO-GO-perusteet** C1:n lähteille: fyysiset kokeet, hyväksymättömät lähteet ja
  julkaisuportin käyttöönotto. Ne ratkaistaan H6-loppukatselmoinnissa.
