"""Tilakone, askeleet, vaatimukset ja tilaavaruuden läpikäynti (#225, tallennusmalli 2).

Maailma on joukko välilehtiä (UUSI-01.4, sen mutaatiot, UUSI-01.3 tai historiallinen H), yksi LocalStorage-arvo
(``ls``) ja sen levylle viety kopio (``disk``), yksi IndexedDB-tietue (``idb``), IDB-transaktion haltija (``tx``),
Web Locks -vuoro (``lock``), vikabudjetti ja haamutiedot.

Atomisuus:

* IDB-transaktio, joka ei kirjoita LocalStorageen, on yksi askel. Saman storen readwrite-transaktiot ovat
  sarjallisia, joten muiden protokollavälilehtien IDB-askeleet odottavat, kun ``tx`` on varattu.
* ``publishVisit`` lukee peilin, kirjoittaa sen ja kuittaa transaktion. LocalStorage ei kuulu IDB-transaktioon,
  ja eri prosesseissa olevat välilehdet näkevät sen viiveellä. Siksi luku, ``setItem`` ja kuittaus ovat erillisiä
  askelia, ja H voi kirjoittaa niiden väliin (``Cfg.ls_atomic=False``). ``ls_atomic=True`` mallintaa saman
  prosessin välilehtiä, joissa luku ja kirjoitus ovat samassa synkronisessa tehtävässä.
* H kirjoittaa koko muistitilansa yhdellä ``setItem``-kutsulla.
* Kaatuminen palauttaa LocalStoragen levylle viedyksi arvoksi. IDB:n vahvistetut transaktiot säilyvät (strict).
"""

from __future__ import annotations

from collections import deque, namedtuple

from . import uusi013 as u13
from .arvot import (LUKUVIRHE, NOLLABUD, TYHJA, VARMUUSKOPIO, Bud, G, Op, Tab, W, korvattu, laji, leima, leimattu, nimi,
                    oma_leima,
                    nimi_rec, tulokset)
from .uusi014 import (KEEPABLE, ODOTA, Heitto, classify, confirm_visit, known_digests, korjaukset, mutaatio,
                      publish_decide)

Step = namedtuple('Step', 'kuvaus w rikkeet luokka tab')

KIRJOITUSOPS = ('rec', 'reset', 'restore', 'reps')
VAIHEET_U14 = ('lukko', 'yhteys', 'vahvista', 'odota', 'julkaise', 'kirjoita', 'kuittaa', 'poista', 'vienti')
VAIHEET_U13 = ('lukko', 'yhteys', 'naytteet', 'u13tx', 'u13pn', 'u13pt')


# ---------------------------------------------------------------- apufunktiot
def set_tab(w, i, t):
    tabs = list(w.tabs)
    tabs[i] = t
    return w._replace(tabs=tuple(tabs))


def uusi_id(w):
    return w.ctr, w._replace(ctr=w.ctr + 1)


def kayta(w, nimi_):
    b = w.bud._replace(**{nimi_: getattr(w.bud, nimi_) - 1})
    return w._replace(bud=b, g=w.g._replace(faults=w.g.faults + 1))


def g_upd(w, **kw):
    return w._replace(g=w.g._replace(**kw))


def rec_of(w):
    return w.idb if w.idb is not None else TYHJA


def proto_kind(proto):
    return 'U13' if proto == 'U13' else ('H' if proto == 'H' else 'U14')


def mid_op(t):
    return t.pc in VAIHEET_U14 or t.pc in VAIHEET_U13


def vuorossa(w, i):
    """Web Locks myöntää saman nimen vuorot pyyntöjärjestyksessä."""
    oma = w.tabs[i].op.jono
    return not any(j != i and t.pc == 'lukko' and t.op is not None and t.op.jono < oma for j, t in enumerate(w.tabs))


def ilmoitus(rec):
    """Ilmoituksen poistettavat kohteet kuten ``shownEvidence``: eriävät ja rikkinäiset kopiot sekä aikeen tunnisteet."""
    return (tuple(raw for raw, syy in rec.kept if syy != 'tuntematon'), rec.amb[:3] if rec.amb is not None else None)


def lopeta_op(w, i, ok, julkaisu=None):
    """Operaatio päättyy. julkaisu = (näytetty raw, tuntematon (raw, missä) tai None, unread).

    Onnistunut julkaisu (ei unread) päivittää välilehden ilmoituksen: muisti = (näytetyt kopiot, tuntematon, näytetty aie).
    Ilmoitus muodostetaan julkaisun tietueesta, kuten ``summary``. Epäonnistunut julkaisu jättää aiemman ilmoituksen.
    """
    t = w.tabs[i]
    op = t.op
    lock = None if w.lock == i else w.lock
    tx = None if w.tx == i else w.tx
    muisti = t.muisti
    if ok and julkaisu is not None and not julkaisu[2]:
        kopiot, aie = ilmoitus(rec_of(w))
        muisti = (kopiot, julkaisu[1], aie)
    g = w.g
    if ok and op.kind == 'rec' and op.val is not None and op.r in tulokset(op.val):
        g = g._replace(ackp=g.ackp | {op.r})
    opi = t.opi + (0 if op.kind == 'recover' else 1)
    pc = 'vapaa' if opi < len(t.ops) else 'valmis'
    t2 = t._replace(pc=pc, opi=opi, op=None, muisti=muisti, tulos=t.tulos + ((op.kind, 'ok' if ok else 'virhe'),))
    return set_tab(w._replace(lock=lock, tx=tx, g=g), i, t2)


def fail(w, i, kuvaus, fault=None, rikkeet=()):
    if fault:
        w = kayta(w, fault)
    return Step(kuvaus + ' → operaatio epäonnistuu', lopeta_op(w, i, False), tuple(rikkeet),
                'vika' if fault else 'tab', i)


def present(w, r):
    if r in tulokset(w.ls):
        return True
    rec = w.idb
    if rec is None:
        return False
    if rec.conf is not None and r in tulokset(rec.conf.raw):
        return True
    return any(r in tulokset(raw) for raw, _ in rec.kept)


# ---------------------------------------------------------------- vahvistuksen haamupäivitykset
def commit_ghost(w_before, w_after, i, op, info, uusi):
    """Haamutiedot vahvistuksen jälkeen. Palauttaa (w, rikkeet)."""
    g = w_after.g
    rikkeet = []
    old = rec_of(w_before)
    if uusi is not None and uusi.conf is not None and old.conf is None and info is not None:
        g = g._replace(adopt=g.adopt | tulokset(info.get('pohja')))
    if op.kind == 'rec':
        g = g._replace(adopt=g.adopt | {op.r})
    if op.kind == 'restore':
        g = g._replace(adopt=g.adopt | VARMUUSKOPIO)
    if uusi is not None and uusi.conf is not None and old.conf != uusi.conf and op.kind in ('reset', 'restore', 'reps'):
        poistetut = frozenset(x for x in g.made if 0 < x < op.r)
        g = g._replace(erased=g.erased | poistetut, exh=g.exh | frozenset(x for x in g.hmade if x < op.r))
        if op.kind == 'reset':
            esin = frozenset(raw for raw in ((w_before.ls,) + tuple(r for r, _ in old.kept)) if raw is not None)
            g = g._replace(esin=g.esin | esin, nol=g.nol | poistetut)
    # E5: alkuperäisen orvon aikeen ratkaisu
    if g.aie[0] == 'auki' and uusi is not None and old.intent is not None and uusi.intent is None:
        I = old.intent
        if uusi.amb is not None and uusi.amb[0] == 'aie' and uusi.amb[1:3] == I:
            g = g._replace(aie=('epaselva',) + I)
        elif info is not None and leima(info.get('tosi_paikallinen')) == I:
            g = g._replace(aie=('hyvaksytty',) + I)
        else:
            rikkeet.append(('E5', f'orpo aie (rev {I[0]}) poistui ilman epäselvää merkintää tai täsmäävää näkymää'))
    if uusi is not None and uusi.conf is not None and g.aie[0] in ('auki', 'epaselva') and uusi.conf.rev <= g.aie[1]:
        rikkeet.append(('E5', f'uusi revisio {uusi.conf.rev} ei ylitä aikeen revisiota {g.aie[1]}'))
    if uusi is not None and uusi.conf is not None and old.conf != uusi.conf and uusi.conf.rev <= g.lattia:
        rikkeet.append(('E5', f'uusi revisio {uusi.conf.rev} ei ylitä perintötilan revisiota {g.lattia}'))
    if op.kind == 'reset' and uusi is not None and uusi.conf is not None and g.aie[0] == 'epaselva' and uusi.amb is None:
        g = g._replace(aie=('kuitattu',) + g.aie[1:])
    return w_after._replace(g=g), rikkeet


# ---------------------------------------------------------------- UUSI-01.4 (ja mutaatiot)
def julkaisu_epaonnistui(w, i, kuvaus, fault=None):
    t = w.tabs[i]
    if fault:
        w = kayta(w, fault)
    if t.op.kind in KIRJOITUSOPS:
        # writeStored: vahvistus on tehty; julkaisun virhe palauttaa { mirror: 'odottaa', unread: true }.
        return Step(kuvaus + ' → vahvistettu, peili odottaa (unread)', lopeta_op(w, i, True, (t.op.val, None, True)),
                    (), 'vika' if fault else 'tab', i)
    return fail(w, i, kuvaus)


def u14_aloita_vaihe(kind):
    return {'recover': 'julkaise', 'repm': 'julkaise', 'forget': 'poista', 'export': 'vienti'}.get(kind, 'vahvista')


def u14_steps(w, cfg, i, sc):
    t = w.tabs[i]
    op = t.op
    mut = mutaatio(t.proto)
    out = []
    pc = t.pc
    if pc == 'lukko':
        if w.lock in (None, i) and vuorossa(w, i):
            out.append(Step('saa Web Locks -vuoron', set_tab(w._replace(lock=i), i, t._replace(pc='yhteys')),
                            (), 'tab', i))
        elif w.bud.lockto > 0:
            out.append(fail(w, i, 'Web Locks -vuoroa ei saatu 5 s:ssa', 'lockto'))
    elif pc == 'yhteys':
        out.append(Step('avaa IndexedDB-yhteyden (versio 2)', set_tab(w, i, t._replace(pc=u14_aloita_vaihe(op.kind))),
                        (), 'tab', i))
        if w.bud.openfail > 0:
            out.append(fail(w, i, 'IndexedDB ei avautunut 2 s:ssa', 'openfail'))
    elif w.tx not in (None, i):
        return out   # toisen välilehden IDB-transaktio on kesken
    elif pc == 'vahvista':
        out += u14_vahvista(w, cfg, i, t, mut)
    elif pc == 'odota':
        out.append(Step('odottaa 25 ms ja yrittää uudelleen', set_tab(w, i, t._replace(pc='vahvista')), (), 'tab', i))
        if not op.el:
            out.append(Step('aikaa kuluu yli näkyvyysrajan (2 s)',
                            set_tab(g_upd(w, bridge=True), i, t._replace(pc='vahvista', op=op._replace(el=True))),
                            (), 'aika', i))
    elif pc == 'julkaise':
        out += u14_julkaise(w, cfg, i, t, mut)
    elif pc == 'kirjoita':
        out += u14_kirjoita(w, cfg, i, t, mut)
    elif pc == 'kuittaa':
        uusi = op.lisa[1]
        w1 = w._replace(idb=uusi, tx=None)
        out.append(Step('julkaisutransaktio vahvistuu (mirrored = true)', lopeta_op(w1, i, True, (uusi.conf.raw, None, False)),
                        (), 'tab', i))
        if w.bud.txabort > 0:
            out.append(julkaisu_epaonnistui(w._replace(tx=None), i, 'julkaisutransaktio keskeytyy (abort)', 'txabort'))
    elif pc == 'poista':
        # op.lisa = (näytetyt kopiot, näytetty aie) käyttäjän napautushetkellä (aloita_steps).
        rec = rec_of(w)
        nahdyt, nahty_aie = op.lisa
        nahdyt = set(nahdyt)
        sidottu = 'poisto' in korjaukset(t.proto)
        poistetut = tuple(raw for raw, _ in rec.kept if not sidottu or raw in nahdyt)
        aie_sidottu = sidottu and mutaatio(t.proto) != 'aie'
        poista_aie = rec.amb is not None and (not aie_sidottu or rec.amb[:3] == nahty_aie)
        rikkeet = []
        if any(raw not in nahdyt for raw in poistetut):
            rikkeet.append(('V-poisto', 'poisto poisti kopion, jota ei näytetty käyttäjälle poiston vahvistushetkellä'))
        if poista_aie and rec.amb[:3] != nahty_aie:
            rikkeet.append(('V-poisto', 'poisto poisti epäselvän aikeen, jota ei näytetty käyttäjälle'))
        exh = frozenset(x for raw in poistetut if raw in nahdyt for x in tulokset(raw)) & w.g.hmade
        jaavat = tuple((raw, syy) for raw, syy in rec.kept if raw not in poistetut)
        uusi = rec._replace(kept=jaavat, amb=None if poista_aie else rec.amb)
        g = w.g._replace(exh=w.g.exh | exh)
        if w.g.aie[0] == 'epaselva' and poista_aie:
            g = g._replace(aie=('kuitattu',) + w.g.aie[1:])
        w1 = w._replace(idb=uusi if uusi != rec else w.idb, g=g)
        out.append(Step('forgetKept: näytetyt kopiot ja aie poistetaan' if sidottu else 'forgetKept: kopiot ja epäselvä aie poistetaan',
                        set_tab(w1, i, t._replace(pc='julkaise')), tuple(rikkeet), 'tab', i))
        if w.bud.txabort > 0:
            out.append(fail(w, i, 'forgetKept-transaktio keskeytyy', 'txabort'))
    elif pc == 'vienti':
        # Vienti ei muuta ilmoitusta (evidenceExport lukee kopiot, applyResult ei kutsu).
        rec = rec_of(w)
        out.append(Step(f'readKept: käyttäjä lataa {len(rec.kept)} kopiota', lopeta_op(w, i, True), (), 'tab', i))
    return out


def u14_vahvista(w, cfg, i, t, mut):
    out = []
    op = t.op
    lukuja = [(w.ls, None)]
    if w.bud.lsread > 0:
        lukuja.append((LUKUVIRHE, 'lsread'))
    for local, fault in lukuja:
        w0 = kayta(w, fault) if fault else w
        pre = ' (LocalStorage-lukuvirhe)' if fault else ''
        try:
            res = confirm_visit(rec_of(w0), local, op, cfg, mut, korjaukset(t.proto))
        except Heitto as e:
            out.append(Step(f'vahvistustransaktio{pre}: {e} → operaatio epäonnistuu', lopeta_op(w0, i, False), (),
                            'vika' if fault else 'tab', i))
            continue
        if res == ODOTA:
            out.append(Step(f'vahvistustransaktio{pre}: vanha aie tai kuittaus ei vastaa näkymää → odottaa näkyvyysrajaa',
                            set_tab(w0, i, t._replace(pc='odota')), (), 'vika' if fault else 'tab', i))
            continue
        uusi, raw, info = res
        rikkeet = []
        if rec_of(w).conf is None and info['pohja'] != w.ls and not info['auth']:
            rikkeet.append(('S', 'vahvistus tehtiin muun kuin todellisen lähtötilan päälle'))
        w1 = w0._replace(idb=uusi) if uusi is not None else w0
        w1 = set_tab(w1, i, t._replace(pc='julkaise', op=op._replace(val=raw, kierros=0)))
        w1, r2 = commit_ghost(w0, w1, i, op, info, uusi)
        rev = f'rev {info["rev"]}' if uusi is not None and uusi.conf is not None and uusi.conf != rec_of(w).conf else 'ei muutosta'
        out.append(Step(f'vahvistustransaktio{pre}: {op.kind} vahvistuu IndexedDB:hen ({rev})', w1,
                        tuple(rikkeet + r2), 'vika' if fault else 'tab', i))
        if w.bud.txabort > 0 and not fault:
            wa = kayta(w, 'txabort')
            if mut == 'vahvistamaton':
                ta = t._replace(op=op._replace(val=raw))
                out.append(Step('vahvistustransaktio keskeytyy, mutta tulos ilmoitetaan tallennetuksi (mutaatio)',
                                lopeta_op(set_tab(wa, i, ta), i, True, (raw, None, True)), (), 'vika', i))
            else:
                out.append(Step('vahvistustransaktio keskeytyy (abort) → operaatio epäonnistuu', lopeta_op(wa, i, False),
                                (), 'vika', i))
    return out


def u14_julkaise(w, cfg, i, t, mut):
    out = []
    op = t.op
    lukuja = [(w.ls, None)]
    if w.bud.lsread > 0:
        lukuja.append((LUKUVIRHE, 'lsread'))
    forget = op.kind == 'reset'
    for local, fault in lukuja:
        w0 = kayta(w, fault) if fault else w
        pre = ' (lukuvirhe)' if fault else ''
        luokka = 'vika' if fault else 'tab'
        rec = rec_of(w0)
        try:
            d = publish_decide(rec, local, op, cfg, mut, forget)
        except Heitto as e:
            out.append(julkaisu_epaonnistui(w0, i, f'julkaisu{pre}: {e}'))
            continue
        kind = d[0]
        if kind == 'legacy':
            unknown = (d[2], 'tallenne') if d[2] is not None else None
            out.append(Step(f'julkaisu{pre}: ei vahvistettua sisältöä, perintötila luetaan',
                            lopeta_op(w0, i, True, (d[1], unknown, False)), (), luokka, i))
        elif kind == 'lukuvirhe':
            out.append(Step(f'julkaisu{pre}: peiliä ei voitu lukea (tila lukuvirhe)',
                            lopeta_op(w0, i, True, (rec.conf.raw, None, False)), (), luokka, i))
        elif kind == 'talleta':
            uusi = d[1]
            k = op.kierros + 1
            w1 = w0._replace(idb=uusi)
            if k >= 3:
                st = julkaisu_epaonnistui(w1, i, f'julkaisu{pre}: eriävä peili talletettiin, kolmas kierros täynnä')
                out.append(st._replace(kuvaus=st.kuvaus, luokka=luokka))
            else:
                w1 = set_tab(w1, i, t._replace(op=op._replace(kierros=k)))
                out.append(Step(f'julkaisu{pre}: talleta peilin arvo kept-listaan (kierros {k}), korjaus seuraavassa transaktiossa',
                                w1, (), luokka, i))
            if w.bud.txabort > 0 and not fault:
                out.append(julkaisu_epaonnistui(w, i, 'talletustransaktio keskeytyy', 'txabort'))
        elif kind == 'tuntematon':
            out.append(Step(f'julkaisu{pre}: tuntematonta peiliä ei korvata (ilmoitus, korvaus vaatii tiivisteen)',
                            lopeta_op(w0, i, True, (rec.conf.raw, (d[1], 'peili'), False)), (), luokka, i))
        elif kind in ('kirjoita', 'kirjoita_ja_talleta'):
            arvo = d[1]
            uusi = (d[2] if kind == 'kirjoita_ja_talleta' else rec)
            uusi = uusi._replace(conf=uusi.conf._replace(mirrored=True))
            if cfg.ls_atomic:
                out += u14_kirjoita(w0._replace(tx=i), cfg, i, t._replace(pc='kirjoita', op=op._replace(lisa=(arvo, uusi))),
                                    mut, yhdessa=True)
            else:
                w1 = set_tab(w0._replace(tx=i), i, t._replace(pc='kirjoita', op=op._replace(lisa=(arvo, uusi))))
                out.append(Step(f'julkaisu{pre}: peili luokiteltu korjattavaksi, setItem seuraa', w1, (), luokka, i))
        elif kind == 'valmis':
            uusi = d[1]
            w1 = w0._replace(idb=uusi) if uusi is not None else w0
            out.append(Step(f'julkaisu{pre}: peili ajantasainen', lopeta_op(w1, i, True, (rec.conf.raw, None, False)),
                            (), luokka, i))
            if uusi is not None and w.bud.txabort > 0 and not fault:
                out.append(julkaisu_epaonnistui(w, i, 'julkaisutransaktio keskeytyy', 'txabort'))
    return out


def peilin_korvaus_rikkeet(w, t, arvo):
    """E6, T ja V LocalStorage-kirjoituksen hetkellä (w = tila ennen kirjoitusta)."""
    rec = rec_of(w)
    op = t.op
    rikkeet = []
    if rec.conf is None or arvo != rec.conf.raw:
        rikkeet.append(('E6', 'peiliin kirjoitettiin muu kuin transaktion uusin vahvistettu arvo'))
    nyt = w.ls
    # Tuntematon arvo voi olla omassa historiassa vain vahvistetun korvauksen pohjana (replace-tiiviste annettu).
    if laji(nyt) == 'tuntematon' and op.korvaa != nyt and nyt not in known_digests(rec):
        rikkeet.append(('T', 'tuntematon tallennusversio korvattiin ilman käyttäjän vahvistamaa tiivistettä'))
    sallittu = (nyt is None or (rec.conf is not None and nyt == rec.conf.raw) or nyt in known_digests(rec)
                or any(raw == nyt for raw, _ in rec.kept)
                or (laji(nyt) == 'tuntematon' and op.korvaa == nyt))
    if not sallittu and op.kind == 'reset' and laji(nyt) in ('tunnettu', 'rikkinainen'):
        sallittu = True   # nollaus poistaa eriävän peilin talteen ottamatta (vahvistusikkuna kertoo)
    if not sallittu and laji(nyt) != 'tuntematon':
        rikkeet.append(('V', 'peilin eriävä arvo korvattiin ennen kuin se oli talletettu (ei havaittu)'))
    return rikkeet


def u14_kirjoita(w, cfg, i, t, mut, yhdessa=False):
    op = t.op
    arvo, uusi = op.lisa
    rikkeet = peilin_korvaus_rikkeet(w, t, arvo)
    out = []
    w1 = set_tab(w._replace(ls=arvo), i, t._replace(pc='kuittaa'))
    if yhdessa:
        w2 = w1._replace(idb=uusi, tx=None)
        out.append(Step('julkaisu: setItem ja kuittaus samassa tehtävässä', lopeta_op(w2, i, True, (uusi.conf.raw, None, False)),
                        tuple(rikkeet), 'tab', i))
        if w.bud.txabort > 0:
            out.append(julkaisu_epaonnistui(w1._replace(tx=None), i, 'setItem tehty, kuittaus keskeytyy', 'txabort'))
    else:
        out.append(Step('julkaisu: localStorage.setItem(vahvistettu arvo)', w1, tuple(rikkeet), 'tab', i))
    if w.bud.lsfull > 0:
        out.append(Step('julkaisu: setItem epäonnistuu (kiintiö) → peili odottaa',
                        lopeta_op(kayta(w, 'lsfull')._replace(tx=None), i, True, (op.val, None, False)), (), 'vika', i))
    return out


# ---------------------------------------------------------------- UUSI-01.3
def u13_uusinta(w, cfg, i, t, kuvaus):
    op = t.op
    tick = op.tick + 1
    if tick >= cfg.ticks:
        if op.lisa == 'ulko':
            return Step(kuvaus + '; määräaika → vahvistettu, peiliä ei korjattu',
                        lopeta_op(w, i, True, (op.val, None, True)), (), 'tab', i)
        return fail(w, i, kuvaus + '; määräaika (Eriävää kopiota ei korvattu)')
    pc = 'naytteet' if op.lisa == 'sisa' or op.lisa is None else 'u13pn'
    lisa = None if op.lisa == 'sisa' else op.lisa
    return Step(kuvaus + ' → ChangedMirror, uusi kierros', set_tab(w, i, t._replace(pc=pc, op=op._replace(tick=tick, lisa=lisa))),
                (), 'tab', i)


def u13_steps(w, cfg, i, sc):
    t = w.tabs[i]
    op = t.op
    pc = t.pc
    out = []
    if pc == 'lukko':
        if w.lock in (None, i) and vuorossa(w, i):
            out.append(Step('saa Web Locks -vuoron', set_tab(w._replace(lock=i), i, t._replace(pc='yhteys')), (), 'tab', i))
        elif w.bud.lockto > 0:
            out.append(fail(w, i, 'Web Locks -vuoroa ei saatu 5 s:ssa', 'lockto'))
        return out
    if pc == 'yhteys':
        if op.kind in ('export', 'forget', 'repm', 'reps'):
            # UUSI-01.3:ssa ei ole kopiolistaa eikä tiivistekorvausta: vienti ja poisto eivät koske mitään.
            return [Step(f'UUSI-01.3: {op.kind} ei koske kopioita (ei kopiolistaa)', lopeta_op(w, i, True), (), 'tab', i)]
        nxt = 'u13pn' if op.kind == 'recover' else 'naytteet'
        lisa = 'palauta' if op.kind == 'recover' else None
        out.append(Step('avaa IndexedDB-yhteyden (versio 2)', set_tab(w, i, t._replace(pc=nxt, op=op._replace(lisa=lisa))),
                        (), 'tab', i))
        return out
    if w.tx not in (None, i):
        return out
    rec = rec_of(w)
    if pc == 'naytteet':
        out.append(Step('UUSI-01.3: LocalStorage-näyte', set_tab(w, i, t._replace(pc='u13tx', op=op._replace(smp=w.ls))),
                        (), 'tab', i))
    elif pc == 'u13pn':
        out.append(Step('UUSI-01.3: julkaisun näyte', set_tab(w, i, t._replace(pc='u13pt', op=op._replace(smp=w.ls))),
                        (), 'tab', i))
    elif pc == 'u13tx':
        try:
            r = u13.write_tx(rec, w.ls, op.smp, op)
        except u13.ChangedMirror:
            out.append(u13_uusinta(w, cfg, i, t, 'UUSI-01.3: vahvistus'))
            return out
        except Heitto as e:
            out.append(fail(w, i, f'UUSI-01.3: {e}'))
            return out
        if r[0] == 'julkaise_ensin':
            out.append(Step('UUSI-01.3: peili ≠ vahvistettu → julkaistaan ensin', set_tab(w, i, t._replace(pc='u13pn', op=op._replace(lisa='sisa'))),
                            (), 'tab', i))
        else:
            _, uusi, raw = r
            w1 = w._replace(idb=uusi) if uusi is not None else w
            w1 = set_tab(w1, i, t._replace(pc='u13pn', op=op._replace(val=raw, lisa='ulko')))
            w1, rk = commit_ghost(w, w1, i, op, {'pohja': rec.conf.raw if rec.conf else op.smp, 'tosi_paikallinen': w.ls}, uusi)
            out.append(Step('UUSI-01.3: vahvistus { confirmed } (muut kentät poistuvat)', w1, tuple(rk), 'tab', i))
            if w.bud.txabort > 0:
                out.append(fail(w, i, 'UUSI-01.3: vahvistustransaktio keskeytyy', 'txabort'))
    elif pc == 'u13pt':
        try:
            r = u13.publish_tx(rec, w.ls, op.smp)
        except u13.ChangedMirror:
            out.append(u13_uusinta(w, cfg, i, t, 'UUSI-01.3: julkaisu'))
            return out
        except Heitto as e:
            if op.lisa == 'ulko':
                out.append(Step(f'UUSI-01.3: {e} → vahvistettu, peili odottaa', lopeta_op(w, i, True, (op.val, None, True)), (), 'tab', i))
            else:
                out.append(fail(w, i, f'UUSI-01.3: {e}'))
            return out
        kind = r[0]
        w1 = w
        rikkeet = []
        if kind == 'kirjoita':
            rikkeet = peilin_korvaus_rikkeet(w, t, r[1])
            w1 = w._replace(ls=r[1], idb=r[2])
        elif kind == 'valmis' and r[2] is not None:
            w1 = w._replace(idb=r[2])
        if op.lisa == 'sisa' or (kind == 'legacy' and op.lisa != 'palauta'):
            st = u13_uusinta(w1, cfg, i, w1.tabs[i], f'UUSI-01.3: julkaisu ({kind})')
            out.append(st._replace(rikkeet=tuple(rikkeet)))
        else:
            out.append(Step(f'UUSI-01.3: julkaisu ({kind})', lopeta_op(w1, i, True, (r[1], None, False)), tuple(rikkeet), 'tab', i))
    return out


# ---------------------------------------------------------------- H (main 68b8a77)
def h_dekoodaa(ls):
    if ls is None:
        return frozenset()
    if ls == LUKUVIRHE or laji(ls) != 'tunnettu':
        return None   # writable = false
    return tulokset(ls)


def h_steps(w, cfg, i, sc):
    t = w.tabs[i]
    out = []
    if t.pc == 'uusi':
        mem = h_dekoodaa(w.ls)
        out.append(Step('H: avaa välilehden ja lataa muistitilan', set_tab(w, i, t._replace(pc='vapaa' if t.ops else 'valmis', muisti=mem)),
                        (), 'user', i))
        return out
    if t.pc != 'vapaa':
        return out
    kind = t.ops[t.opi]
    opi = t.opi + 1
    pc = 'vapaa' if opi < len(t.ops) else 'valmis'
    if kind == 'hrec':
        if t.muisti is None:
            out.append(Step('H: tulos jää muistiin (tallennetta ei voitu lukea, ei kirjoitusta)',
                            set_tab(w, i, t._replace(pc=pc, opi=opi)), (), 'user', i))
            return out
        r, w1 = uusi_id(w)
        mem = t.muisti | {r}
        g = w1.g._replace(ackh=w1.g.ackh | {r}, hmade=w1.g.hmade | {r}, made=w1.g.made | {r})
        w2 = set_tab(w1._replace(ls=('d', mem, None, None, 0), g=g), i, t._replace(pc=pc, opi=opi, muisti=mem))
        out.append(Step(f'H: tallentaa tuloksen {r} koko muistitilan päälle', w2, (), 'user', i))
        if w.bud.lsfull > 0:
            g2 = w1.g._replace(hmade=w1.g.hmade | {r}, made=w1.g.made | {r})
            out.append(Step(f'H: tuloksen {r} tallennus epäonnistuu (kiintiö)',
                            set_tab(kayta(w1._replace(g=g2), 'lsfull'), i, t._replace(pc=pc, opi=opi, muisti=mem)), (), 'vika', i))
    elif kind == 'hreset':
        w2 = set_tab(w._replace(ls=('d', frozenset(), None, None, 0)), i, t._replace(pc=pc, opi=opi, muisti=frozenset()))
        out.append(Step('H: Aloita alusta (kirjoittaa tyhjän muistitilan)', w2, (), 'user', i))
    elif kind == 'hlataa':
        mem = h_dekoodaa(w.ls)
        out.append(Step('H: välilehti ladataan uudelleen (muistitila LocalStoragesta)',
                        set_tab(w, i, t._replace(pc=pc, opi=opi, muisti=mem)), (), 'user', i))
    return out


# ---------------------------------------------------------------- käyttäjä, ympäristö ja viat
def aloita_steps(w, cfg, i):
    t = w.tabs[i]
    if t.pc == 'uusi':
        q, w1 = uusi_id(w)
        op = Op('recover', None, None, False, 0, 0, None, None, None, None, q)
        pc = 'lukko' if cfg.locks else 'yhteys'
        return [Step(f'avaa välilehden ({t.proto})', set_tab(w1, i, t._replace(pc=pc, op=op)), (), 'user', i)]
    if t.pc != 'vapaa':
        return []
    kind = t.ops[t.opi]
    w1 = w
    r = wid = korvaa = None
    if kind == 'rec':
        r, w1 = uusi_id(w1)
        w1 = g_upd(w1, made=w1.g.made | {r})
    elif kind in ('reset', 'restore', 'reps'):
        r, w1 = uusi_id(w1)
    if kind in KIRJOITUSOPS:
        wid, w1 = uusi_id(w1)
    if kind in ('reps', 'repm'):
        u = t.muisti[1]
        missa = 'tallenne' if kind == 'reps' else 'peili'
        if u is None or u[1] != missa:
            t1 = t._replace(opi=t.opi + 1, pc='vapaa' if t.opi + 1 < len(t.ops) else 'valmis',
                            tulos=t.tulos + ((kind, 'ei tarjolla'),))
            return [Step(f'{kind}: ei korvattavaa tuntematonta arvoa', set_tab(w, i, t1), (), 'user', i)]
        korvaa = u[0]
    q, w1 = uusi_id(w1)
    # Poisto kohdistuu käyttäjän näkemään ilmoitukseen (StorageEvidence: shownEvidence(notice) napautushetkellä).
    lisa = (t.muisti[0] or (), t.muisti[2]) if kind == 'forget' else None
    op = Op(kind, r, wid, False, 0, 0, None, None, lisa, korvaa, q)
    pc = 'lukko' if cfg.locks else 'yhteys'
    nimi_op = {'rec': f'kirjaa tuloksen {r}', 'reset': 'nollaa tulokset', 'restore': 'palauttaa varmuuskopion',
               'forget': 'poistaa eriävät kopiot', 'export': 'lataa eriävät kopiot', 'repm': 'korvaa tuntemattoman peilin',
               'reps': 'korvaa tuntemattoman tallenteen'}[kind]
    return [Step(f'käyttäjä {nimi_op}', set_tab(w1, i, t._replace(pc=pc, op=op)), (), 'user', i)]


def saa_avata(w, sc, i):
    """Skenaarion järjestysehto: välilehti j avataan vasta, kun välilehti i on suorittanut n operaatiota."""
    ehto = getattr(sc, 'jarjestys', {}).get(i) if getattr(sc, 'jarjestys', None) else None
    if ehto is None:
        return True
    j, n = ehto
    return len(w.tabs[j].tulos) >= n or w.tabs[j].pc in ('valmis', 'kuollut')


def successors(w, cfg, sc):
    out = []
    for i, t in enumerate(w.tabs):
        if t.pc in ('valmis', 'kuollut'):
            continue
        kind = proto_kind(t.proto)
        if kind == 'H':
            if t.pc == 'uusi' and not saa_avata(w, sc, i):
                continue
            out += h_steps(w, cfg, i, sc)
            continue
        if t.pc in ('uusi', 'vapaa'):
            if t.pc == 'uusi' and not saa_avata(w, sc, i):
                continue
            out += aloita_steps(w, cfg, i)
            continue
        out += (u13_steps if kind == 'U13' else u14_steps)(w, cfg, i, sc)
        if w.bud.close > 0 and mid_op(t):
            w1 = kayta(w, 'close')
            w1 = w1._replace(lock=None if w1.lock == i else w1.lock, tx=None if w1.tx == i else w1.tx)
            out.append(Step('välilehti suljetaan kesken operaation', set_tab(w1, i, t._replace(pc='kuollut', op=None)),
                            (), 'vika', i))
    if w.bud.crash > 0 and w.disk != w.ls:
        out.append(Step('selain vie LocalStoragen levylle', w._replace(disk=w.ls), (), 'ymparisto', None))
    if w.bud.late > 0 and sc.late_value is not None and (cfg.late == 'rajaton' or (cfg.late == 'rajattu' and not w.g.bridge)):
        w1 = w._replace(ls=sc.late_value, bud=w.bud._replace(late=w.bud.late - 1))
        out.append(Step('vanhan UUSI-01.2-välilehden kirjoitus näkyy LocalStoragessa viiveellä', w1, (), 'ymparisto', None))
    if w.bud.crash > 0 and any(t.pc not in ('valmis', 'kuollut', 'uusi') for t in w.tabs):
        w1 = kayta(w, 'crash')
        tabs = tuple(t if t.pc in ('valmis', 'uusi') else t._replace(pc='kuollut', op=None) for t in w1.tabs)
        out.append(Step('selainprosessi kaatuu (LocalStorage palaa levyn arvoon)',
                        w1._replace(tabs=tabs, ls=w1.disk, tx=None, lock=None), (), 'kaatuminen', None))
    return out


# ---------------------------------------------------------------- yleiset vaatimukset askeleen jälkeen
def h_katoamisen_syy(w0, w1, st, r):
    """Luokittelee, miksi H:n tulos katosi protokollan askeleessa (raportointia varten)."""
    t0 = w0.tabs[st.tab] if st.tab is not None else None
    if t0 is not None and proto_kind(t0.proto) == 'U13':
        return 'palautus-UUSI-01.3'
    rec0, rec1 = rec_of(w0), rec_of(w1)
    k0 = any(r in tulokset(raw) for raw, _ in rec0.kept)
    k1 = any(r in tulokset(raw) for raw, _ in rec1.kept)
    op = t0.op if t0 is not None else None
    if k0 and not k1:
        if 'forgetKept' in st.kuvaus:
            return 'kopioiden-poisto'
        if op is not None and op.kind == 'reset':
            return 'nollaus'
        return 'kopioraja'
    if r in tulokset(w0.ls) and r not in tulokset(w1.ls):
        if op is not None and op.kind == 'reset':
            return 'nollaus'
        # Nollauksen napautuksen jälkeen kirjoitettu H-arvo, josta tuli nollauksen pohja (oma historia): korvautuu
        # myöhemmin ilman kopiota, koska nollauksen oma julkaisu ei ehtinyt.
        if rec1.conf is not None and 0 < korvattu(rec1.conf.raw) < r and w0.ls in known_digests(rec0):
            return 'nollaus'
        return 'havaitsematon-kirjoitus'
    return 'muu'


def post_checks(w0, w1, st, cfg):
    rikkeet = []
    g = w1.g
    rec = rec_of(w1)
    conf = rec.conf
    if conf is not None:
        puuttuu = (g.ackp - g.erased) - tulokset(conf.raw)
        if puuttuu:
            # Syy: nollaus tai palautus, jonka napautus (replacedAt) edelsi tulosta, vahvistui tuloksen jälkeen.
            syy = '(nollausjärjestys)' if 0 < korvattu(conf.raw) < min(puuttuu) else ''
            rikkeet.append((f'E1-P{syy}', f'vahvistetut tulokset {sorted(puuttuu)} puuttuvat vahvistetusta tilasta'))
        if tulokset(conf.raw) & g.erased:
            rikkeet.append(('E3', f'nollatut tulokset {sorted(tulokset(conf.raw) & g.erased)} palasivat vahvistettuun tilaan'))
        omaksuttu = (tulokset(conf.raw) & g.hmade) - g.adopt
        if omaksuttu:
            rikkeet.append(('R', f'H:n tulokset {sorted(omaksuttu)} omaksuttiin vahvistettuun tilaan'))
    for r in sorted(g.ackh - g.exh - g.erased):
        if present(w0, r) and not present(w1, r):
            if st.kuvaus.startswith('H:'):
                rikkeet.append(('H', f'H:n tulos {r} katosi toisen H-välilehden kirjoitukseen'))
            elif st.luokka == 'kaatuminen':
                rikkeet.append(('LS-kesto', f'H:n tulos {r} katosi kaatumisessa ennen levylle vientiä'))
            else:
                syy = h_katoamisen_syy(w0, w1, st, r)
                rikkeet.append((f'E1-H({syy})', f'H:n tallentama tulos {r} katosi pysyvästä tallennuksesta: {st.kuvaus}'))
    uudet = (w1.g.ackp - w0.g.ackp) - g.erased
    if uudet and (conf is None or uudet - tulokset(conf.raw)):
        syy = '(nollausjärjestys)' if conf is not None and 0 < korvattu(conf.raw) < min(uudet - tulokset(conf.raw)) else ''
        rikkeet.append((f'E9{syy}', f'tulos {sorted(uudet)} ilmoitettiin tallennetuksi, vaikka se ei ole vahvistetussa tilassa'))
    rec0 = rec_of(w0)
    for raw, syy in rec.kept:
        if (raw, syy) in rec0.kept:
            continue
        if tulokset(raw) & g.nol:
            if oma_leima(raw) or raw in g.esin:
                op = w0.tabs[st.tab].op if st.tab is not None else None
                syy = '' if (op is not None and op.kind == 'reset') else '(nollauksen-julkaisu-kesken)'
                rikkeet.append((f'E3-K!{syy}', 'nollausta edeltänyt arvo talletettiin kopioksi nollauksen jälkeen'))
            else:
                rikkeet.append(('E3-K', 'H:n nollauksen jälkeinen kirjoitus sisältää nollausta edeltäviä tuloksia (kopio)'))
    if conf is not None and (rec0.conf is None or rec0.conf.rev != conf.rev) and conf.raw[0] == 'd' and conf.raw[4] \
            and rec.kept:
        jaaneet = [raw for raw, syy in rec.kept if (raw, syy) in rec0.kept or raw == w0.ls]
        if any(tulokset(raw) & g.nol for raw in jaaneet) and st.tab is not None \
                and w0.tabs[st.tab].op is not None and w0.tabs[st.tab].op.kind == 'reset':
            rikkeet.append(('E3-K!', 'nollaus jätti nollausta edeltäviä tuloksia sisältävän kopion'))
    if len(rec.kept) > cfg.maxkept or len(rec.known) > cfg.maxknown:
        rikkeet.append(('B', f'kept {len(rec.kept)} > {cfg.maxkept} tai known {len(rec.known)} > {cfg.maxknown}'))
    if g.aie[0] == 'epaselva' and not (rec.amb is not None and rec.amb[0] == 'aie' and rec.amb[1:3] == g.aie[1:3]):
        rikkeet.append(('E5', 'epäselvän aikeen näyttö katosi ilman käyttäjän toimea'))
    return rikkeet


def terminal_checks(w, sc):
    rikkeet = []
    g = w.g
    conf = rec_of(w).conf
    if g.faults == 0:
        for t in w.tabs:
            if proto_kind(t.proto) == 'H':
                continue
            for kind, tila in t.tulos:
                if tila == 'virhe' and kind in sc.pakolliset:
                    rikkeet.append(('L1-H', f'{t.proto}: {kind} epäonnistui ilman vikoja muiden välilehtien ollessa auki'))
    hv = (g.ackh - g.exh - g.erased) - (tulokset(conf.raw) if conf else frozenset())
    if hv:
        rikkeet.append(('E1-HV', f'H:n tulokset {sorted(hv)} eivät siirtyneet vahvistettuun tilaan'))
    return rikkeet
