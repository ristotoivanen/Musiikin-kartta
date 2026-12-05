# GitHub-tilanne ja PR-siivouksen valmistelu: yhteenveto 28.11.2026

Pisteauditointi [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54):n tueksi. Ei tehtävälista, ei hyväksyntä eikä julkaisulupa. Yhtään PR:ää, issueta, haaraa tai sovellustiedostoa ei muutettu.

## Tarkistuspisteet

| Hetki | beta | main | Avoimet PR:t | Avoimet issuet |
| --- | --- | --- | --- | --- |
| Alku 28.11. klo 22.45 (EET) | `f8cf3986` | `68b8a772` | 84 | 59 |
| Loppu 28.11. klo 23.47 (EET) | `f8cf3986` | `68b8a772` | 84 | 59 |

**Muutokset työn aikana:** ei yhtään. 84 PR:n HEADit ja muokkausajat sekä 59 issuen muokkausajat ovat samat alussa ja lopussa, eikä uusia PR:iä, issueita tai Actions-ajoja syntynyt (lukuun ottamatta tätä PR:ää).

## Tulos lyhyesti

- **84 avointa PR:ää** tarkastettu tiedosto- ja sisältötasolla, **59 avointa issueta** koodia vasten.
- **28 PR:ää voi sulkea turvallisesti:** 18 on jo kokonaan betassa, 7 on korvattu ja 3 vanhentunut. Lisäksi 17 voi sulkea ehdolla.
- **17 issueta on toteutettu** ja odottaa vain kuittausta.
- **13 hyödyllistä muutosta** puuttuu betasta. Niistä kahdeksan kannattaa siirtää, kolme tarvitsee ensin omistajan päätöksen ja kaksi PR:ää voi yhdistää sellaisenaan ([08](08-puuttuvat-hyodylliset-muutokset.md)).
- **[#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n tunnetut tekniset esteet poistuvat, kun [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) yhdistetään.** Neljän aktiivisen PR:n koeyhdistelmä ([#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218), [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220), [#221](https://github.com/ristotoivanen/Musiikin-kartta/pull/221), [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178)) on läpi: Vitest 927/927, Chromium 1551 läpi, 53 ohitettu, 0 virhettä (macOS). Oma Linux-CI puuttuu vielä.
- **Koko beta ei ole julkaisuvalmis.** D2-soitin irtoaa mainin päälle omana osanaan (9 lähdetiedostoa, Vitest 527/527, D2:n selaintestit 48/48, vanhan soittimen testit betan sovituksilla 95/0/1) ja korjaa tuotannon vakavimman tunnetun vian.

## Viisi merkittävintä riskiä

1. **Tuotannossa on yhä soitin, jossa iPhonella todettiin raitojen katoaminen ja lukituksen mykistys.** Vikaa ei toistettu uudelleen tässä auditoinnissa. Korjaus on ollut betassa 24.11. alkaen. Vanha poimintahaara ei sisällä viimeistä korjausta ([#182](https://github.com/ristotoivanen/Musiikin-kartta/pull/182)).
2. **Sama iOS-äänivika voi koskea muita sivuja.** Pysähtyneen äänikellon tunnistaa vain D2, ja kuudelta soittimelta puuttuu `audioSession`-asetus, myös juuri betaan tulleelta Otelaudalta. Toistettu synteettisesti neljällä sivulla, laitteella testaamatta.
3. **Pysyvää täyttä regressiota ei ole.** 11/15 työnkulkua on sidottu vanhoihin haaroihin, ja betan koonti ajaa vain osan testeistä. [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) ja [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220) saivat PR:ään vain Cloudflare-tarkistuksen.
4. **Julkaisun peruminen ei ole häviötön eikä virheellinen osoite näy.** Mainin koodi poistaa betan Riffikaiun ja Ensikeikan uusia merkintöjä ensimmäisessä tallennuksessa (todennettu kokeella). Puuttuva sivu tai skripti palauttaa 200 ja etusivun sekä betassa että tuotannossa.
5. **Vanhentuneet tilatiedot ohjaavat työtä väärin.** [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54) pitää [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):aa esteellisenä korjattujen vikojen takia, [#9](https://github.com/ristotoivanen/Musiikin-kartta/issues/9) on 12.11. tilassa, betan suunnitteluohje väittää olevansa käyttöönottamatta ([#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131)) ja 21.11. raportti listaa valmiita issueita tekemättömiksi. Lisäksi [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46) näyttää yhdistettävältä, mutta rikkoisi betan buildin.

## Suositeltu integrointijärjestys

**[#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) → ([#131](https://github.com/ristotoivanen/Musiikin-kartta/pull/131), [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220), [#212](https://github.com/ristotoivanen/Musiikin-kartta/pull/212), [#185](https://github.com/ristotoivanen/Musiikin-kartta/pull/185) omina päätöksinään) → [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n sovitus ja CI → [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) → [#210](https://github.com/ristotoivanen/Musiikin-kartta/issues/210).** Riippumattomana rinnalla D2:n tuotanto-PR mainiin. Perustelut: [04](04-integrointijarjestys.md).

## Viisi tärkeintä jatkotyötä

1. [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) betaan ja [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):n sovitus (omistajan kaksi lupaa).
2. D2 ja kaksoispainallus rajattuna Draft-PR:nä mainiin (prompti 1).
3. Pysyvä beta-regressio-CI ja bundlejen eheys (prompti 2).
4. iOS-äänen kestävyys kaikilla sivuilla (prompti 3).
5. Kappaleharjoittelijan mobiilikorjaukset [#37](https://github.com/ristotoivanen/Musiikin-kartta/pull/37):stä (prompti 4).

Kaikki kymmenen ja valmiit promptit: [06](06-jatkotehtavat-ja-promptit.md).

## Löydetyt ristiriidat

| Väite | Missä | Todellisuus |
| --- | --- | --- |
| [#6](https://github.com/ristotoivanen/Musiikin-kartta/issues/6), [#7](https://github.com/ristotoivanen/Musiikin-kartta/issues/7) ja [#10](https://github.com/ristotoivanen/Musiikin-kartta/issues/10) toteuttamatta | PR [#88](https://github.com/ristotoivanen/Musiikin-kartta/pull/88), 21.11. | Mainissa 12.11. alkaen (PR [#3](https://github.com/ristotoivanen/Musiikin-kartta/pull/3)) |
| [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178) NO-GO neljän e2e-tapauksen takia | [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54), [#116](https://github.com/ristotoivanen/Musiikin-kartta/issues/116), [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178), [#217](https://github.com/ristotoivanen/Musiikin-kartta/issues/217), [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) | [#219](https://github.com/ristotoivanen/Musiikin-kartta/pull/219) korjasi ne; jäljellä [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218) |
| "Ohje ei ole beta-haarassa" | Betan suunnitteluohje | On ollut 18.11. alkaen |
| [#62](https://github.com/ristotoivanen/Musiikin-kartta/pull/62)/#63 vaatii reittiselvityksen | [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54), 22.11. matriisi | Reittejä ei ole koskaan julkaistu; 85/85 ankkuria betassa |
| [#76](https://github.com/ristotoivanen/Musiikin-kartta/pull/76) rakentuu betan päälle | PR-kuvaus | Välissä kaksi committia ilman PR:ää |
| [#46](https://github.com/ristotoivanen/Musiikin-kartta/pull/46) on yhdistettävissä | GitHub "MERGEABLE" | `tsc` epäonnistuu, build kaatuisi |
| Juurisyy avoin | [#9](https://github.com/ristotoivanen/Musiikin-kartta/issues/9), [#54](https://github.com/ristotoivanen/Musiikin-kartta/issues/54) | Ratkaistu betassa, tuotanto avoin |
| PDF on korjattu | [#151](https://github.com/ristotoivanen/Musiikin-kartta/issues/151) | Rakentaja on korjattu, julkaistu tiedosto on 10.11. versio |
| HEADit `d15c244a`, `ce0cf17c` ja `51ef160c` | 22.11. matriisi | [#126](https://github.com/ristotoivanen/Musiikin-kartta/pull/126), [#130](https://github.com/ristotoivanen/Musiikin-kartta/pull/130) ja [#136](https://github.com/ristotoivanen/Musiikin-kartta/pull/136) ovat edenneet |

## Avoimet omistajan päätökset

1. Yhdistämislupa [#218](https://github.com/ristotoivanen/Musiikin-kartta/pull/218):lle, sitten [#178](https://github.com/ristotoivanen/Musiikin-kartta/pull/178):lle.
2. [#220](https://github.com/ristotoivanen/Musiikin-kartta/pull/220):n korkeampi asettelu 200 %:n tekstillä.
3. Sulkemiset: 28 PR:ää ja 17 issueta.
4. D2:n tuotantoehdokkaan aloitus ja myöhempi GO.
5. Uusi CI-portti.
6. Riffikaiku: onko korvakuulo oletus? Ensikeikka: jatketaanko?
7. H/B-linjaus teoriaoppaassa ([#110](https://github.com/ristotoivanen/Musiikin-kartta/pull/110)).
8. [#193](https://github.com/ristotoivanen/Musiikin-kartta/issues/193): jälkikäteinen hyväksyntä [#197](https://github.com/ristotoivanen/Musiikin-kartta/pull/197):lle, [#199](https://github.com/ristotoivanen/Musiikin-kartta/pull/199):lle ja [#200](https://github.com/ristotoivanen/Musiikin-kartta/pull/200):lle.
9. B-rock-tausta ja M2-pinon kohtalo.
10. Cloudflaren julkaisuhakemisto, `404.html` ja Sointupajan lopullinen osoite.
11. 07- ja 08-aiheiden sisältö ([#115](https://github.com/ristotoivanen/Musiikin-kartta/issues/115)).

## Näyttörajat

- Selainajot tehtiin macOS:ssä paikallisella Chromella ja Playwright-WebKitillä. Linux-CI:tä, fyysisiä laitteita, ruudunlukijaa, kuuntelua tai kitaraa ei käytetty.
- Cloudflaren asetuksia ei luettu. Julkaistuista sivuista luettiin vain vastauskoodit, koot ja versiotunnisteet.
- Rivisuhde mittaa tekstiä, ei toimintaa. Tulkinta perustuu luettuihin eroihin.
- Vanhojen PR:ien testitulokset ovat niiden omia ilmoituksia, ellei toisin sanota.
- Koeyhdistelmät tehtiin väliaikaisissa työpuissa, joita ei pushattu.

## Raportit

| Tiedosto | Sisältö |
| --- | --- |
| [01](01-pr-siivousmatriisi.md) | PR-siivousmatriisi, 84 PR:ää, 10 luokkaa |
| [02](02-issueiden-tilannekartoitus.md) | 59 issueta |
| [03](03-riippuvuus-ja-konfliktikartta.md) | Riippuvuudet, konfliktit, koeyhdistelmät, rinnakkaisuus |
| [04](04-integrointijarjestys.md) | Integrointijärjestys |
| [05](05-tuotantojulkaisun-valmius.md) | Tuotantojulkaisun valmius ja vaiheistus |
| [06](06-jatkotehtavat-ja-promptit.md) | 10 jatkotyötä, 5 + 1 toteutuspromptia |
| [07](07-paivitys-ja-sulkemisehdotukset.md) | Valmiit päivitys- ja sulkemistekstit |
| [08](08-puuttuvat-hyodylliset-muutokset.md) | Puuttuvat hyödylliset muutokset |
| [aineisto/](aineisto/) | Vertailuluvut ja toistettavat skriptit |
| [Edellinen auditointi 22.11.](../siivousmatriisi-2026-11-22.md) | Historia, ei muutettu |
