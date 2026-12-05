# Turvallinen integrointijärjestys 28.11.2026

Suositus. Jokainen yhdistäminen vaatii omistajan oman luvan. Järjestys noudattaa [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54):n linjaa [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) → [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) → [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210) ja lisää siihen muut valmiit työt.

## Vaihe 1: vakauta beta

| # | Toimenpide | Miksi juuri nyt | Portti |
| --- | --- | --- | --- |
| 1 | Yhdistä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) | Poistaa toistuvan CI-epävakauden, joka osui 28.11. kolmeen eri ajoon. Ehdollisen GO:n ehto (betan e2e-virheet) täyttyi [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219):ssä | Omistajan lupa. Beta-koonti vihreä ensimmäisellä yrityksellä. Sulje [#217](https://github.com/ristotoivanen/Musiikin-kartta/issues/217) |
| 2 | Yhdistä [#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131) | Korjaa ohjeen, jota jokainen agentti lukee | Omistajan sisältökatselmointi. Voi tehdä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218):n rinnalla |
| 3 | Yhdistä [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220) | Riippumaton, vihreä CI. Sulkee [#142](https://github.com/ristotoivanen/Musiikin-kartta/issues/142):n | Omistajan päätös 200 %:n asettelusta |
| 4 | Yhdistä [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212) ja [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) | Vain QA-aineistoa | Omistajan lupa |

Yhdistä yksi kerrallaan ja odota `Build beta trainer assets` valmiiksi. Työnkulku voi committaa uuden bundlen betaan, joten tarkista betan kärki ennen seuraavaa.

## Vaihe 2: Sävelkorva

| # | Toimenpide | Portti |
| --- | --- | --- |
| 5 | Sovita [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) vaiheen 1 jälkeiseen betaan (merge-commit betasta, ei rebasea) | Koeyhdistelmä 28.11. läpi, joten odotettavissa ei ole käsin ratkottavia konflikteja |
| 6 | [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n oma Linux-CI: check, generointi, linkit, koko Chromium, WebKit, [#117](https://github.com/ristotoivanen/Musiikin-kartta/issues/117) ja [#151](https://github.com/ristotoivanen/Musiikin-kartta/issues/151) | Kaikki vihreänä ilman retryjä |
| 7 | Omistajan erillinen yhdistämislupa, beta-koonti | 5/8 aihetta betassa |

## Vaihe 3: yhteiset korjaukset [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen

| # | Toimenpide | Huomio |
| --- | --- | --- |
| 8 | [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210) kaksoisnapautuszoom | Rytmi, Soinnut, Otelauta, yhteiset tyylit. Vasta [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen, jotta sääntö tulee kerralla |
| 9 | iOS-äänen kestävyys sivuilla (uusi) | Voi alkaa aiemmin, yhdistetään [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen, jos `melodia-ydinopinnot.js` otetaan mukaan |
| 10 | Kappaleharjoittelijan mobiilikorjaukset ([#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):stä) | Riippumaton |
| 11 | [#43](https://github.com/ristotoivanen/Musiikin-kartta/issues/43)/#46-poiminta | Riippumaton. Ennen mahdollista [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39)-poimintaa |
| 12 | [#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110):n H/B-poiminta | [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n jälkeen: `aihesivut.spec.ts` ja `book/osa-2.html` |

## Vaihe 4: erilliset kokonaisuudet omistajan päätöksellä

- **Riffikaiku:** [#75](https://github.com/ristotoivanen/Musiikin-kartta/pull/75):n ja [#81](https://github.com/ristotoivanen/Musiikin-kartta/pull/81):n delta yhdeksi PR:ksi, sitten [#89](https://github.com/ristotoivanen/Musiikin-kartta/issues/89). Päätös: onko korvakuulo kotitreenien oletus?
- **Ensikeikka:** ensin `305a99d1` omaksi PR:ksi, sitten [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76), [#80](https://github.com/ristotoivanen/Musiikin-kartta/pull/80) ja [#86](https://github.com/ristotoivanen/Musiikin-kartta/pull/86). Päätös: jatketaanko kokonaisuutta, ja pysyykö nimi Bänditreenit?
- **M2/M3-ääni:** kuuntelupäätös B-rockista ([#177](https://github.com/ristotoivanen/Musiikin-kartta/pull/177)), sitten yksi puhdas PR ilman vanhaa B-ääntä. Muut ([#130](https://github.com/ristotoivanen/Musiikin-kartta/pull/130), [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160), [#168](https://github.com/ristotoivanen/Musiikin-kartta/pull/168), [#170](https://github.com/ristotoivanen/Musiikin-kartta/pull/170), [#173](https://github.com/ristotoivanen/Musiikin-kartta/pull/173), [#174](https://github.com/ristotoivanen/Musiikin-kartta/pull/174)) suljetaan korvattuina.
- **Asteikot (07) ja Kappaleet (08):** sisältöpäätös [#115](https://github.com/ristotoivanen/Musiikin-kartta/issues/115):ssä. Lähteet [#138](https://github.com/ristotoivanen/Musiikin-kartta/pull/138), [#146](https://github.com/ristotoivanen/Musiikin-kartta/pull/146), [#38](https://github.com/ristotoivanen/Musiikin-kartta/pull/38) ja [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39) osa B.
- **Arpeggiot [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221):** vasta soittokokeiden jälkeen.

## Mitä ei yhdistetä missään vaiheessa sellaisenaan

[#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37), [#38](https://github.com/ristotoivanen/Musiikin-kartta/pull/38), [#39](https://github.com/ristotoivanen/Musiikin-kartta/pull/39), [#62](https://github.com/ristotoivanen/Musiikin-kartta/pull/62), [#63](https://github.com/ristotoivanen/Musiikin-kartta/pull/63), [#92](https://github.com/ristotoivanen/Musiikin-kartta/pull/92), [#100](https://github.com/ristotoivanen/Musiikin-kartta/pull/100), [#101](https://github.com/ristotoivanen/Musiikin-kartta/pull/101), [#106](https://github.com/ristotoivanen/Musiikin-kartta/pull/106), [#109](https://github.com/ristotoivanen/Musiikin-kartta/pull/109), [#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110), [#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#121](https://github.com/ristotoivanen/Musiikin-kartta/pull/121), [#122](https://github.com/ristotoivanen/Musiikin-kartta/pull/122), [#126](https://github.com/ristotoivanen/Musiikin-kartta/pull/126), [#129](https://github.com/ristotoivanen/Musiikin-kartta/pull/129), [#130](https://github.com/ristotoivanen/Musiikin-kartta/pull/130), [#134](https://github.com/ristotoivanen/Musiikin-kartta/pull/134), [#135](https://github.com/ristotoivanen/Musiikin-kartta/pull/135), [#160](https://github.com/ristotoivanen/Musiikin-kartta/pull/160), [#161](https://github.com/ristotoivanen/Musiikin-kartta/pull/161), [#162](https://github.com/ristotoivanen/Musiikin-kartta/pull/162), [#168](https://github.com/ristotoivanen/Musiikin-kartta/pull/168), [#170](https://github.com/ristotoivanen/Musiikin-kartta/pull/170), [#171](https://github.com/ristotoivanen/Musiikin-kartta/pull/171), [#173](https://github.com/ristotoivanen/Musiikin-kartta/pull/173), [#174](https://github.com/ristotoivanen/Musiikin-kartta/pull/174), [#186](https://github.com/ristotoivanen/Musiikin-kartta/pull/186) ja [#188](https://github.com/ristotoivanen/Musiikin-kartta/pull/188). Näiden arvokkaat osat poimitaan tai aineisto arkistoidaan.

## Siivouksen järjestys

1. Sulje luokan 5 PR:t (18 kpl) ja luokan 7 PR:t (7 kpl) sekä [#111](https://github.com/ristotoivanen/Musiikin-kartta/pull/111), [#34](https://github.com/ristotoivanen/Musiikin-kartta/pull/34) ja [#40](https://github.com/ristotoivanen/Musiikin-kartta/pull/40): yhteensä 28. Kommenttitekstit ovat tiedostossa [07](07-paivitys-ja-sulkemisehdotukset.md).
2. Sulje luokan A issuet (17 kpl).
3. Arkistoi iOS-kokeiden raportit yhteen dokumentaatio-PR:ään ja sulje sitten luokan 8 kokeilut (11 kpl: [#90](https://github.com/ristotoivanen/Musiikin-kartta/pull/90), [#100](https://github.com/ristotoivanen/Musiikin-kartta/pull/100), [#101](https://github.com/ristotoivanen/Musiikin-kartta/pull/101), [#106](https://github.com/ristotoivanen/Musiikin-kartta/pull/106), [#121](https://github.com/ristotoivanen/Musiikin-kartta/pull/121), [#122](https://github.com/ristotoivanen/Musiikin-kartta/pull/122), [#126](https://github.com/ristotoivanen/Musiikin-kartta/pull/126), [#129](https://github.com/ristotoivanen/Musiikin-kartta/pull/129), [#161](https://github.com/ristotoivanen/Musiikin-kartta/pull/161), [#162](https://github.com/ristotoivanen/Musiikin-kartta/pull/162), [#171](https://github.com/ristotoivanen/Musiikin-kartta/pull/171)) ja [#92](https://github.com/ristotoivanen/Musiikin-kartta/pull/92).
4. Poista haaroja vasta, kun yhtään niiden päälle pinottua PR:ää ei ole auki.
