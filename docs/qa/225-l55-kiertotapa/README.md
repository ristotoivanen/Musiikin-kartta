# #225 / L5.5 – P2b: sovellustason kiertotavan QA-prototyyppi

**Tila:** kesken. Tämä tiedosto täydentyy vaiheittain, ja jokaisen vaiheen ennakkokirjaus tehdään ennen sen CI-ajoa.

**Rajaus:**

- QA-haara `qa/225-l55-kiertotapa`. Lähtö on L5:n lopullinen ehdokas `042f78f529ec8a850796997f2b95ea9298c647ed`.
- Itse tuotantoehdokasta (haara `qa/225-l5-lopullinen-ehdokas`) ei muuteta.
- Mitään ei yhdistetä eikä julkaista. Prototyyppi ei ole tuotantoehdotus ilman erillistä päätöstä.

## 1. Lähtökohta

- **H-GC** (`docs/qa/225-l55-webkit-a2/README.md`, kohta 6.1, haarassa `qa/225-l55-webkit-a2`): pudotus edellyttää,
  että soivan `AudioBufferSourceNode`n JS-kääre on roskienkeruun kannalta elossa. Kääreen pitää elossa JS-viite tai
  ended-kuuntelija.
- **Ehdokkaan 042f78f5 soitin** (`harjoittelija/chunkPlayer.ts`) pitää jokaisen soivan lähteen viitteen
  (`Scheduled.sources`). Lisäksi raidan 0 lähteellä on ended-kuuntelija (`sources[0].onended → finished()`). Pysäytys
  (`stopItem`, `discardSources`) on `stop()` + `disconnect()`.
- **Kiertotavan ajatus:** soivaan lähteeseen ei jää viitettä eikä kuuntelijaa. Pysäytys ja päättymisen havaitseminen
  hoidetaan muiden solmujen kautta. WebKitin lähdekoodin mukaan vain `AudioBufferSourceNode`lla on
  `JSCustomMarkFunction`, joka ottaa `processLock`in. `GainNode`lla ja `ConstantSourceNode`lla sitä ei ole, eikä
  niiden `process()` lukitse.
- **Toimeksiannon varoitus:** viitteiden ja kuuntelijoiden poistamista ei oleteta turvalliseksi. Ensin mitataan, miten
  lähteet vapautuvat.

## 2. Vaihe 1: lähteiden vapautuminen pysäytystavoittain (kirjattu ennen ajoa)

**Kysymys:** millä pysäytystavalla lähde saavuttaa päättyneen tilan kussakin moottorissa?

WebKit 7624.1.3:

- `AudioScheduledSourceNode::finish()` kutsuu `sourceNodeDidFinishPlayback()`-funktiota ja lähettää ended-tapahtuman.
- `sourceNodeWillBeginPlayback()` lisää soivan lähteen listaan `m_referencedSourceNodes`.
- Lista tyhjennetään päättyneistä (`derefFinishedSourceNodes`). Päättymättömät vapautuvat vasta kontekstin sulkeutuessa
  (`derefUnfinishedSourceNodes`).

Jos ended ei tule, lähde jää siis kontekstin viitteeksi. Lähdekoodin perusteella WebKit 26.0 ei käsittele lähdettä,
joka ei ole kytkettynä vedettyyn graafiin. WebKitin main (2026-12) korjaa tämän. Ennuste on siksi, että irrotettu
lähde ei päädy finish()-kutsuun ennen kontekstin sulkemista.

**Koe:** `vapautuminen/index.html`, kuljetin `vapautuminen/aja.mjs` ja työnkulku
`.github/workflows/qa-225-l55-vapautuminen.yml`.

- Reaaliaikainen `AudioContext` käynnistetään napsautuksesta.
- Kierroksia on 3. Kierroksella on 20 yksikköä kuviota kohti, eli kuviota kohti yksiköitä on yhteensä 60.
- Lähde alkaa hetkellä t0, ja ajastettu `stop()` on t0 + 1,5 s. Toimenpide tehdään soiton aikana hetkellä
  t0 + 0,5 s. Ended-tapahtumia seurataan 2,5 s ajastetun lopun jälkeen.
- Ended-kuuntelija on mittauksen vuoksi kaikissa kuvioissa. Se ei vaikuta siihen, vedetäänkö solmua graafissa.

| Kuvio | Toimenpide |
| --- | --- |
| N | ei toimenpidettä, normaali päättyminen |
| S | `stop()`, kytkentä säilyy |
| B | `stop()` + `disconnect()` (ehdokkaan 042f78f5 tapa) |
| BL | `stop()`, `disconnect()` 100 ms myöhemmin |
| D | `disconnect()`, ajastettu `stop()` säilyy |
| GD | lähde → portti (`GainNode`) → väylä; portti irti |
| GS | kuten GD, mutta portti kytketään hiljaiseen nieluun (vahvistus 0 → kohde) |
| G0 | portin vahvistus 0, kytkentä säilyy |
| CN, CU, CS | `ConstantSourceNode` (offset 0): väylään kytkettynä normaali loppu, kytkemättä, väylään kytkettynä `stop()` |
| CG | lähde ja `ConstantSourceNode` samassa portissa; portti irti |

**Ennuste WebKit 26.0:lle (lähdekoodista):**

- ended tulee kaikille kuvioissa N, S, BL, GS, G0, CN ja CS.
- ended ei tule kuvioissa B, D, GD, CU ja CG.
- Chromium ja Firefox: ei ennustetta. Paikallinen savutesti Chromium 141:llä, 10 × 2 yksikköä: ended tuli kaikille
  kuvioille, myös irrotetuille ja kytkemättömälle.

**Päätössäännöt prototyypille:**

1. Kiertotavan ennenaikainen pysäytys (`stopItem`) valitaan vain kuvioista, joissa ended tuli kaikille 60 yksikölle
   WebKit macOS:ssä, Chromiumissa ja Firefoxissa.
   - Jos GD täyttää ehdon, valitaan GD (ei mykistettyä jälkikäsittelyä).
   - Muuten valitaan G0 tai GS (lähde soi mykistettynä ajastettuun loppuunsa).
2. Päättymisen havaitsija (`ConstantSourceNode`) kytketään niin, että kuvion CN tai CS ehto (ended kaikille) täyttyy.
3. **Ehdokkaan oma tapa:** jos B jää WebKitissä ilman ended-tapahtumaa, se kirjataan ehdokkaan 042f78f5
   todennäköiseksi lähdevuodoksi tauon ja kelauksen yhteydessä.
   - Vuoto on olemassa oleva ominaisuus, ei kiertotavan aiheuttama.
   - Vakavuus arvioidaan erikseen. Kontekstin sulkeminen vapauttaa lähteet, mutta ehdokas säilyttää altaan ja
     kontekstin versionvaihdossa.
   - Jos BL täyttää ehdon, se kirjataan mahdolliseksi korjaukseksi. Toteutusta ei tehdä tässä tehtävässä.
