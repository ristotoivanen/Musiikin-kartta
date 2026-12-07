"""Deterministiset yksikkötestit mallin osille sekä UUSI-01.4:n ja UUSI-01.5:n rajoille (#225, tallennusmalli 2).

Testit ajavat lähdettä vastaavia funktioita suoraan. Ne tarkistavat erikseen kolmen kopion rajan, 16 tiivisteen
historian, kaksivaiheisen talletuksen, nollauksen poistohaaran, tuntemattoman version suojan, orvon aikeen revision,
UUSI-01.3:n tavan pudottaa UUSI-01.4:n kentät sekä UUSI-01.5:n korjaukset (nollauksen historia ja lukuvirhe).
"""

from __future__ import annotations

from . import uusi013 as u13
from .arvot import D, OLETUS_CFG, Conf, Op, Rec
from .skenaariot import AIE, C1, REC_C1, TULEVA, V11, hae
from .tutkija import aja_yksin, tutki
from .uusi014 import ODOTA, Heitto, classify, confirm_visit, korjaukset, publish_decide

CFG = OLETUS_CFG


def _op(kind, r=200, wid=201, el=False, korvaa=None):
    return Op(kind, r, wid, el, 0, 0, None, None, None, korvaa, 0)


def testi_c3v1b_alkuperainen():
    """Alkuperäinen C3-V1b: UUSI-01.3 rikkoo L1:n, UUSI-01.4 ei."""
    sc = hae('C3-V1b')
    r13 = tutki(sc.kaytossa('U13'), CFG)
    r15 = tutki(sc.kaytossa('U15'), CFG)
    ok = 'L1' in r13.rikkeet and 'L1' not in r15.rikkeet and 'L2' not in r15.rikkeet
    return ok, f'UUSI-01.3: {sorted(r13.rikkeet)}; UUSI-01.5: {sorted(r15.rikkeet)}'


def testi_kopioraja():
    """Neljä eriävää peiliä: kept sisältää kolme uusinta. Tuntemattoman version kopio syrjäytyy samalla tavalla."""
    rec = REC_C1._replace(kept=((TULEVA, 'tuntematon'),))
    arvot = [D({50, 70 + k}) for k in range(4)]
    for k, h in enumerate(arvot):
        uusi, _, _ = confirm_visit(rec, h, _op('rec', r=300 + k, wid=310 + k), CFG, '')
        rec = uusi
    kept = [r for r, _ in rec.kept]
    ok = kept == arvot[1:] and TULEVA not in kept
    return ok, f'kept lopuksi {len(kept)}: tuntematon kopio syrjäytyi = {TULEVA not in kept}; vanhin H-arvo syrjäytyi = {arvot[0] not in kept}'


def testi_known16():
    """known pitää 16 viimeisintä tiivistettä. 17 revisiota vanhempi oma peili luokitellaan eriäväksi ja talletetaan."""
    w = aja_yksin(C1, REC_C1, 'U15', ['rec'] * 18, CFG, rajat=4000)
    rec = w.idb
    historia = [C1]
    # Kerää omat aiemmat arvot tulosjoukoista: revisiot 2..19
    vanhat = {}
    for raw in rec.known:
        vanhat[raw[2]] = raw
    luokat = {rev: classify(rec, rec.conf.raw, raw) for rev, raw in sorted(vanhat.items(), key=lambda x: (x[0] is None, x[0] or 0))}
    vanhin_tunnettu = min(r for r in vanhat if r is not None)
    # Revisio 1 (C1) on pudonnut historiasta 18 kirjoituksen jälkeen.
    c1_luokka = classify(rec, rec.conf.raw, C1)
    w2 = aja_yksin(C1, rec, 'U15', ['rec'], CFG)
    talletettu = any(r == C1 for r, _ in w2.idb.kept)
    ok = (len(rec.known) == 16 and all(v == 'vanhempi' for v in luokat.values()) and c1_luokka == 'eriava'
          and talletettu and w2.tabs[0].tulos[-1] == ('rec', 'ok'))
    return ok, (f'known {len(rec.known)} tiivistettä (vanhin revisio {vanhin_tunnettu}); revisio 1 luokitellaan '
                f'"{c1_luokka}", talletetaan kopioksi = {talletettu}, seuraava tallennus {w2.tabs[0].tulos[-1][1]}')


def testi_kaksivaihe():
    """Eriävä peili: ensimmäinen julkaisutransaktio vain tallettaa, toinen korvaa."""
    h = D({50, 77})
    d1 = publish_decide(REC_C1, h, _op('rec'), CFG, '', False)
    d2 = publish_decide(d1[1], h, _op('rec'), CFG, '', False) if d1[0] == 'talleta' else None
    ok = d1[0] == 'talleta' and d2 is not None and d2[0] == 'kirjoita'
    return ok, f'1. transaktio: {d1[0]}; 2. transaktio: {d2[0] if d2 else "-"}'


def testi_nollauksen_poistohaara():
    """Nollauksen julkaisu (forget) korvaa eriävän peilin tallettamatta sitä; tuntematon talletetaan eikä sitä korvata."""
    h = D({50, 78})
    d1 = publish_decide(REC_C1, h, _op('reset'), CFG, '', True)
    d2 = publish_decide(REC_C1, TULEVA, _op('reset'), CFG, '', True)
    d3 = publish_decide(d2[1], TULEVA, _op('reset'), CFG, '', True) if d2[0] == 'talleta' else d2
    ok = d1[0] == 'kirjoita' and d2[0] == 'talleta' and d3[0] == 'tuntematon'
    return ok, f'eriävä peili nollauksessa: {d1[0]} (ei talletusta); tuntematon peili: {d2[0]}, sitten {d3[0]} (ei korvausta)'


def testi_tuntematon_pohja():
    """Tuntematonta pohjaa ei korvata ilman tiivistettä; oikea tiiviste korvaa ja tallettaa alkuperäisen."""
    try:
        confirm_visit(Rec(None, (), (), None, None, None), TULEVA, _op('reset'), CFG, '')
        ilman = 'korvattiin'
    except Heitto:
        ilman = 'hylättiin'
    uusi, _, _ = confirm_visit(Rec(None, (), (), None, None, None), TULEVA, _op('reps', korvaa=TULEVA), CFG, '')
    ok = ilman == 'hylättiin' and any(r == TULEVA for r, _ in uusi.kept)
    return ok, f'ilman tiivistettä: {ilman}; tiivisteellä: korvattu, alkuperäinen kopiona = {any(r == TULEVA for r, _ in uusi.kept)}'


def testi_orpo_aie():
    """Orpo aie: odotus ennen 2 s, sitten epäselvä merkintä ja revisio 4 > 3."""
    a = confirm_visit(AIE, V11, _op('rec'), CFG, '')
    uusi, _, info = confirm_visit(AIE, V11, _op('rec', el=True), CFG, '')
    ok = a == ODOTA and uusi.amb is not None and uusi.amb[:3] == ('aie', 3, 'v12') and uusi.conf.rev == 4 \
        and uusi.intent is None
    return ok, f'ennen rajaa: {a}; rajan jälkeen ambiguous = {uusi.amb[:3]}, revisio {uusi.conf.rev}'


def testi_u13_pudottaa_kentat():
    """UUSI-01.3:n vahvistus UUSI-01.4-tietueen päälle pudottaa kept-, known- ja ambiguous-kentät."""
    rec = REC_C1._replace(kept=((D({50, 79}), 'eriava'),), amb=('aie', 3, 'v12', V11))
    r = u13.write_tx(rec, C1, C1, _op('rec'))
    uusi = r[1]
    ok = r[0] == 'ok' and uusi.kept == () and uusi.known == () and uusi.amb is None
    return ok, f'UUSI-01.3:n put: kept {len(uusi.kept)}, known {len(uusi.known)}, ambiguous {uusi.amb}'


U15 = korjaukset('U15')


def testi_u15_nollaus_kirjaa_poistetut():
    """UUSI-01.5: nollaus kirjaa tietueen ja vahvistuksen kopiot sekä eriävän peilin known-listaan, ei tuntematonta."""
    kopiot = tuple((D({50, 80 + k}), 'eriava') for k in range(3))
    rec = REC_C1._replace(kept=kopiot[:2] + ((TULEVA, 'tuntematon'),))
    h = D({50, 90})
    uusi, _, _ = confirm_visit(rec, h, _op('reset', r=400, wid=401), CFG, '', U15)
    vanha, _, _ = confirm_visit(rec, h, _op('reset', r=400, wid=401), CFG, '', korjaukset('U14'))
    kirjatut = [r for r, _ in kopiot[:2]] + [h]
    ok = (uusi.kept == () and all(r in uusi.known for r in kirjatut) and TULEVA not in uusi.known
          and len(uusi.known) <= CFG.maxknown and not any(r in vanha.known for r in kirjatut)
          and classify(uusi, uusi.conf.raw, h) == 'vanhempi' and classify(vanha, vanha.conf.raw, h) == 'eriava')
    return ok, (f'UUSI-01.5: known {len(uusi.known)}, poistetut kirjattu = {all(r in uusi.known for r in kirjatut)}, '
                f'tuntematon kirjattu = {TULEVA in uusi.known}; peili myöhemmin "{classify(uusi, uusi.conf.raw, h)}" '
                f'(UUSI-01.4: "{classify(vanha, vanha.conf.raw, h)}")')


def testi_u15_nollaus_lukuvirhe():
    """UUSI-01.5: nollaus hylätään, jos peiliä ei voida lukea; tavallinen tallennus jatkuu lukuvirheestä huolimatta."""
    from .arvot import LUKUVIRHE
    try:
        confirm_visit(REC_C1, LUKUVIRHE, _op('reset'), CFG, '', U15)
        nollaus = 'vahvistui'
    except Heitto:
        nollaus = 'hylättiin'
    uusi, _, _ = confirm_visit(REC_C1, LUKUVIRHE, _op('rec'), CFG, '', U15)
    vanha, _, _ = confirm_visit(REC_C1, LUKUVIRHE, _op('reset'), CFG, '', korjaukset('U14'))
    ok = nollaus == 'hylättiin' and uusi.conf.rev == 2 and vanha.conf.rev == 2
    return ok, f'UUSI-01.5 nollaus lukuvirheellä: {nollaus}; tallennus: rev {uusi.conf.rev}; UUSI-01.4 nollaus: rev {vanha.conf.rev}'


def testi_u15_known_raja():
    """UUSI-01.5: kolmen kopion ja eriävän peilin nollaus pitää known-listan 16:ssa ja kept-listan tyhjänä."""
    rec = REC_C1._replace(kept=tuple((D({50, 85 + k}), 'eriava') for k in range(3)),
                          known=tuple(D({50}, 100 + k, f'k{k}') for k in range(15)))
    uusi, _, _ = confirm_visit(rec, D({50, 95}), _op('reset', r=500, wid=501), CFG, '', U15)
    ok = len(uusi.known) == CFG.maxknown and uusi.kept == () and D({50, 95}) in uusi.known
    return ok, f'known {len(uusi.known)} (raja {CFG.maxknown}), kept {len(uusi.kept)}'


TESTIT = [testi_c3v1b_alkuperainen, testi_kopioraja, testi_known16, testi_kaksivaihe, testi_nollauksen_poistohaara,
          testi_tuntematon_pohja, testi_orpo_aie, testi_u13_pudottaa_kentat, testi_u15_nollaus_kirjaa_poistetut,
          testi_u15_nollaus_lukuvirhe, testi_u15_known_raja]


def aja():
    tulokset = []
    for f in TESTIT:
        try:
            ok, kuvaus = f()
        except Exception as e:   # noqa: BLE001 – testin kaatuminen raportoidaan epäonnistumisena
            ok, kuvaus = False, f'poikkeus: {e!r}'
        tulokset.append({'testi': f.__name__, 'ok': bool(ok), 'kuvaus': kuvaus, 'tarkoitus': f.__doc__.strip()})
    return tulokset
