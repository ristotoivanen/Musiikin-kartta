"""Tilaavaruuden leveyshaku, L1/L2-koetin ja vastaesimerkkien muodostus (#225, tallennusmalli 2)."""

from __future__ import annotations

import time
from collections import deque

from .arvot import G, NOLLABUD, Op, Tab, W, laji, leima, lyhyt, lyhyt_rec, nimi, nimi_rec, tulokset
from .malli import post_checks, proto_kind, rec_of, successors, terminal_checks

TYHJA_G = G(frozenset(), frozenset(), frozenset(), frozenset(), frozenset(), frozenset(), frozenset(), False,
            ('ei',), 0, frozenset(), 0, frozenset())


class _Koe:
    late_value = None
    pakolliset = ()


ALKU_ID = 100   # uudet tulos- ja kirjoitustunnisteet; alkutilan tulokset ja korvausajat ovat pienempiä


def alkutulokset(sc):
    arvot = [sc.ls, sc.disk]
    rec = sc.idb
    if rec is not None:
        if rec.conf is not None:
            arvot += [rec.conf.raw, rec.conf.pred]
        arvot += [raw for raw, _ in rec.kept] + list(rec.known)
        if rec.last is not None:
            arvot += [rec.last.raw, rec.last.pred]
    if sc.late_value is not None:
        arvot.append(sc.late_value)
    out = set()
    for a in arvot:
        out |= tulokset(a)
    return frozenset(x for x in out if x > 0)


def perintolattia(sc):
    rec = sc.idb
    revs = [leima(sc.ls)[0] or 0, leima(sc.disk)[0] or 0]
    if rec is not None:
        if rec.last is not None:
            revs.append(rec.last.rev)
        if rec.intent is not None:
            revs.append(rec.intent[0])
    return max(revs)


def alkutila(sc, cfg):
    tabs = tuple(Tab(p, 'uusi', tuple(ops), 0, None, (None if p == 'H' else (None, None, None)), ()) for p, ops in sc.tabs)
    aie = ('auki',) + tuple(sc.idb.intent) if (sc.idb is not None and sc.idb.intent is not None) else ('ei',)
    g = TYHJA_G._replace(aie=aie, made=alkutulokset(sc) | frozenset(sc.nollatut), ackp=frozenset(sc.vahvistetut),
                         erased=frozenset(sc.nollatut), nol=frozenset(sc.nollatut), hmade=frozenset(sc.htulokset), lattia=perintolattia(sc))
    return W(sc.ls, sc.disk, sc.idb, None, None, tabs, sc.bud, ALKU_ID, g)


# ---------------------------------------------------------------- L1/L2-koetin
def aja_yksin(ls, idb, proto, ops, cfg, rajat=400):
    """Uusi välilehti avautuu ilman muita välilehtiä ja vikoja, aikaa kuluu tarpeen mukaan. Palauttaa lopputilan."""
    tab = Tab(proto, 'uusi', tuple(ops), 0, None, (None, None, None), ())
    w = W(ls, ls, idb, None, None, (tab,), NOLLABUD, 10_000, TYHJA_G)
    koe = _Koe()
    for _ in range(rajat):
        t = w.tabs[0]
        if t.pc in ('valmis', 'kuollut'):
            return w
        steps = [s for s in successors(w, cfg, koe) if s.luokka in ('tab', 'user', 'aika')]
        if not steps:
            return w
        aika = [s for s in steps if s.luokka == 'aika']
        w = (aika or steps)[0].w
    return w


def _ok(w, kind):
    return any(k == kind and tila == 'ok' for k, tila in w.tabs[0].tulos)


def koetin(ls, idb, proto, cfg, valimuisti):
    """L1: uusi välilehti kirjaa tuloksen. L2: nollaus, varmuuskopion palautus ja vienti onnistuvat."""
    avain = (ls, idb, proto)
    if avain in valimuisti:
        return valimuisti[avain]
    rec = rec_of(W(ls, ls, idb, None, None, (), NOLLABUD, 0, TYHJA_G))
    perinto = rec.conf is None and laji(ls) in ('tuntematon', 'rikkinainen')
    korjaus = ['reps'] if laji(ls) == 'tuntematon' else ['reset']
    w = aja_yksin(ls, idb, proto, ['rec'], cfg)
    l1 = _ok(w, 'rec') and bool(w.g.ackp)
    l1_tapa = 'suoraan'
    if not l1 and perinto:
        w = aja_yksin(ls, idb, proto, korjaus + ['rec'], cfg)
        l1 = _ok(w, 'rec') and bool(w.g.ackp)
        l1_tapa = 'erillisen korvauksen jälkeen (suunniteltu)'
    tulos = {'L1': l1, 'L1_tapa': l1_tapa}
    for kind in ('reset', 'restore', 'export'):
        w = aja_yksin(ls, idb, proto, [kind], cfg)
        ok = _ok(w, kind)
        if not ok and perinto and kind != 'export':
            w = aja_yksin(ls, idb, proto, korjaus + [kind], cfg)
            ok = _ok(w, kind)
        tulos[kind] = ok
    tulos['L2'] = tulos['reset'] and tulos['restore'] and tulos['export']
    valimuisti[avain] = tulos
    return tulos


# ---------------------------------------------------------------- leveyshaku
class Tulos:
    def __init__(self):
        self.rikkeet = {}        # vaatimus -> (polku, kuvaus)
        self.tiloja = 0
        self.siirtymia = 0
        self.lopputiloja = 0
        self.katkaistu = False
        self.kesto = 0.0


def _polku(idx, parent, label, states):
    out = []
    while idx is not None:
        p, lab = parent[idx]
        out.append((lab, states[idx]))
        idx = p
    return list(reversed(out))


def nimea(st):
    return (f'T{st.tab}: ' if st.tab is not None else '') + st.kuvaus


def tutki(sc, cfg, koetin_proto=None, maxtiloja=400_000):
    """Käy läpi kaikki tilat. Palauttaa Tulos-olion, jossa jokaisesta vaatimuksesta lyhin vastaesimerkki."""
    t0 = time.time()
    res = Tulos()
    w0 = alkutila(sc, cfg)
    states = [w0]
    index = {w0: 0}
    parent = [(None, 'alkutila')]
    queue = deque([0])
    valimuisti = {}
    proto = koetin_proto or sc.koetin
    kaatumiskoe = sc.bud.crash > 0

    def kirjaa(vaatimus, kuvaus, idx, extra=None):
        if vaatimus not in res.rikkeet:
            res.rikkeet[vaatimus] = (_polku(idx, parent, None, states), kuvaus, extra)

    while queue:
        idx = queue.popleft()
        w = states[idx]
        if proto is not None:
            for muunnos, ls in (('sulje', w.ls),) + ((('kaatuminen', w.disk),) if kaatumiskoe else ()):
                k = koetin(ls, w.idb, proto, cfg, valimuisti)
                if not k['L1']:
                    kirjaa('L1', f'koetin ({muunnos}): uusi välilehti ei voi tallentaa vikojen poistuttua ja ajan kuluttua', idx,
                           {'koetin': muunnos, 'tulos': k})
                if not k['L2']:
                    puuttuu = [n for n in ('reset', 'restore', 'export') if not k[n]]
                    kirjaa('L2', f'koetin ({muunnos}): käyttäjän palautumistoimet epäonnistuvat: {", ".join(puuttuu)}', idx,
                           {'koetin': muunnos, 'tulos': k})
        steps = successors(w, cfg, sc)
        etenevat = [s for s in steps if s.luokka not in ('ymparisto', 'vika', 'kaatuminen')]
        if not etenevat and any(t.pc not in ('valmis', 'kuollut') for t in w.tabs):
            if any(t.pc not in ('valmis', 'kuollut', 'uusi', 'vapaa') for t in w.tabs):
                kirjaa('L3', 'umpikuja: operaatio ei voi edetä eikä päättyä', idx)
        if not etenevat:
            res.lopputiloja += 1
            for v, kuvaus in terminal_checks(w, sc):
                kirjaa(v, kuvaus, idx)
        for st in steps:
            res.siirtymia += 1
            rikkeet = list(st.rikkeet) + post_checks(w, st.w, st, cfg)
            j = index.get(st.w)
            if j is None:
                if len(states) >= maxtiloja:
                    res.katkaistu = True
                    continue
                j = len(states)
                states.append(st.w)
                index[st.w] = j
                parent.append((idx, nimea(st)))
                queue.append(j)
            for v, kuvaus in rikkeet:
                if v not in res.rikkeet:
                    polku = _polku(idx, parent, None, states) + [(nimea(st), st.w)]
                    res.rikkeet[v] = (polku, kuvaus, None)
    res.tiloja = len(states)
    res.kesto = time.time() - t0
    return res


# ---------------------------------------------------------------- vastaesimerkki JSON-muotoon
def vastaesimerkki(sc, cfg, vaatimus, rike, protokolla, tila):
    polku, kuvaus, extra = rike
    askeleet = []
    for n, (lab, w) in enumerate(polku):
        if lab is None or lab == 'alkutila':
            continue
        askeleet.append({'n': len(askeleet) + 1, 'kuvaus': lab, 'tiivis': f'LS {lyhyt(w.ls)} | IDB {lyhyt_rec(w.idb)}',
                         'localStorage': nimi(w.ls), 'indexedDB': nimi_rec(w.idb)})
    out = {
        'versio': 2,
        'tunniste': f'{sc.tunniste}-{protokolla.lower().replace("!", "-")}-{vaatimus.lower().replace("!", "")}',
        'lahde': 'tools/tallennusmalli2 (#225, riippumaton tilakonemalli, versio 2)',
        'perhe': sc.perhe,
        'skenaario': sc.kuvaus,
        'protokolla': protokolla,
        'tila': tila,
        'vaatimus': vaatimus,
        'havainto': kuvaus,
        'oletukset': {'web_locks': cfg.locks, 'localstorage_luku_ja_kirjoitus_samassa_tehtavassa': cfg.ls_atomic,
                      'viivastynyt_vanha_kirjoitus': cfg.late, 'kept_raja': cfg.maxkept, 'known_raja': cfg.maxknown},
        'alkutila': {'localStorage': nimi(sc.ls), 'indexedDB': nimi_rec(sc.idb)},
        'merkinnat': 'tiivis: {tulokset}@revisio/writeId, R = replacedAt, * = mirrored false, ?x = tuntematon versio, '
                     '∅ = puuttuu; T<n> = välilehden indeksi valilehdet-listassa',
        'valilehdet': [{'tunnus': f'T{n}', 'protokolla': p, 'operaatiot': list(ops)} for n, (p, ops) in enumerate(sc.tabs)],
        'vikabudjetti': {k: v for k, v in sc.bud._asdict().items() if v},
        'polku': askeleet,
    }
    if extra:
        out['koetin'] = extra
    return out
