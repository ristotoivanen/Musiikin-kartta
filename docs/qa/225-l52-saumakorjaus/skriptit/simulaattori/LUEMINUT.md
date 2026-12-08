# iOS-simulaattorin toiminnalliset kokeet (#225 L5.2)

Samat mittaukset kuin e2e-testeissä, ajettuna simulaattorin oikeassa Safarissa Web Inspector -yhteydellä.

1. Käännä valjas selaimeen:
   `npx esbuild tests/e2e/fixtures/d2-saumat.ts --bundle --format=iife --global-name=L5 --target=safari15 --outfile=l5-valjas.js`
2. Tee bootstrap-skripti näistä osista:
   - `Object.defineProperty(Navigator.prototype, 'webdriver', { configurable: true, get: () => true });`
     Tämä avaa `__kappaleD1`:n ja `?naytetaajuus=44100`:n.
   - `l5-valjas.js`
   - `window.L5 = L5; L5.installSeamProbe({});`
3. Palvele työpuu paikallisesti (esim. portti 8776). Avaa simulaattorissa
   `http://localhost:8776/kitaraharjoittelija.html?kappale=yksi-sointu-kaksi-askelta-normaali`.
   Lisää 44,1 kHz:n koetta varten `&naytetaajuus=44100`.
4. Yhdistä Web Inspector -protokollalla:
   - Käytä `webinspectord_sim`-sokettia. Työkalu `wird.py` on RC-testin aineistossa
     `auditoinnit/rc-225-ios-simulaattori-2026-12-05/tyokalut/`, joka ei ole versionhallinnassa.
   - Aseta bootstrap (`Page.setBootstrapScript`) ja lataa sivu uudelleen.
5. Napauta Soita simulaattorissa. AudioContext avautuu vain oikealla napautuksella.
6. Aja `skenaario-c.js`, `skenaario-e.js` ja `skenaario-loop.js` (`Runtime.evaluate`, awaitPromise). Jokainen
   palauttaa analyysin JSON-muodossa:
   - `failures` (tyhjä = läpi)
   - aloitusviive
   - ennakot
   - saumojen aukot
   - renderöinnin poikkeama.

Tulokset (`8b8cbc5e`, iPhone 17e, iOS 27.2) ovat README:ssä. Simulaattori ei korvaa fyysistä laitetta: purkuaika,
äänisessio ja kuultava tulos on todennettava fyysisellä iPhonella.
