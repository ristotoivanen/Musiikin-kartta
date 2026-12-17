# Tulostettava opas

Koko opas yhtenä tulostettavana tiedostona. PDF kootaan automaattisesti `book`-kansion sivuista, joten älä muokkaa sitä käsin. Ohjeet ovat tiedostossa [`../tools/pdf/README.md`](../tools/pdf/README.md).

- **Uusin painos** on sisältötiivisteellisessä osoitteessa `musiikin-kartta-<sha256:10>.pdf`. Etusivu, oppaan etusivu ja README linkittävät siihen.
- **`musiikin-kartta.pdf` on jäädytetty** marraskuun 2026 tuotantoversion (H) tavuihin. Sitä ei muuteta, jotta vanhat linkit ja palautukset eivät koskaan saa samasta osoitteesta eri sisältöä (#225 H5, L11).
- Aiempia tiiviste-PDF:iä ei poisteta, jotta niihin kopioidut linkit toimivat myöhemmissäkin versioissa.
- `painokset.json` luettelee jokaisen painoksen täydellä SHA-256:lla ja alkuperällä. Luettelo vain kasvaa (#225 KOR4).

Säännöt ja palautusrajoitus: [`../docs/julkaisu/pdf-versiointi.md`](../docs/julkaisu/pdf-versiointi.md).

Kokoa PDF uudelleen aina, kun muutat oppaan sivuja, ja tallenna uusi tiedosto ja linkit samaan muutokseen.
