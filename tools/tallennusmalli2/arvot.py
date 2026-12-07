"""Mallin arvot, IndexedDB-tietue ja maailman tila (#225, tallennusmalli 2).

Tallenteen sisältö on abstrakti monikko. Tiiviste on arvon identiteetti: kaksi arvoa ovat samat
täsmälleen silloin, kun monikot ovat samat (SHA-256-törmäyksiä ei mallinneta).

* ``('d', tulokset, rev, wid, rat)`` – tunnettu tallennusversio. ``tulokset`` on frozenset tulostunnisteita,
  ``rev``/``wid`` ovat ``writeRevision``/``writeId`` (H ja vanha tallenne: ``None``), ``rat`` on ``replacedAt``.
* ``('u', tunnus)`` – kelvollinen JSON, tuntematon tallennusversio (esim. tulevan sivuversion tallenne).
* ``('b', tunnus)`` – rikkinäinen arvo (ei JSON-objekti).
"""

from __future__ import annotations

from collections import namedtuple

LUKUVIRHE = 'LUKUVIRHE'   # localStorage.getItem heitti
VARMUUSKOPIO = frozenset({-90})   # palautettavan varmuuskopion tulokset (negatiiviset tunnisteet)


def D(tulokset=(), rev=None, wid=None, rat=0):
    return ('d', frozenset(tulokset), rev, wid, rat)


def laji(raw):
    if raw is None:
        return 'tyhja'
    return {'d': 'tunnettu', 'u': 'tuntematon', 'b': 'rikkinainen'}[raw[0]]


def leima(raw):
    """(writeRevision, writeId) tai (None, None)."""
    if raw is None or raw == LUKUVIRHE or raw[0] != 'd':
        return (None, None)
    return (raw[2], raw[3])


def tulokset(raw):
    return raw[1] if raw is not None and raw != LUKUVIRHE and raw[0] == 'd' else frozenset()


def korvattu(raw):
    return raw[4] if raw is not None and raw != LUKUVIRHE and raw[0] == 'd' else 0


def leimattu(raw):
    return raw is not None and raw != LUKUVIRHE and raw[0] == 'd' and raw[2] is not None


def oma_leima(raw):
    """UUSI-01.4:n itse kirjoittama arvo (writeId tästä ajosta tai alkutilan UUSI-01.4-arvo 'a…')."""
    if not leimattu(raw):
        return False
    wid = raw[3]
    return isinstance(wid, int) or str(wid).startswith('a')


def nimi(raw):
    """Luettava esitys raporttia ja vastaesimerkkejä varten."""
    if raw is None:
        return None
    if raw == LUKUVIRHE:
        return 'LUKUVIRHE'
    if raw[0] == 'u':
        return {'tyyppi': 'tuntematon', 'tunnus': raw[1]}
    if raw[0] == 'b':
        return {'tyyppi': 'rikkinainen', 'tunnus': raw[1]}
    return {'tyyppi': 'tieto', 'tulokset': sorted(raw[1]), 'writeRevision': raw[2], 'writeId': raw[3],
            'replacedAt': raw[4] or None}


def lyhyt(raw):
    """Tiivis merkintä: {50,100}@2/101 (tulokset, revisio/writeId), R40 = replacedAt, ?tunnus, !tunnus."""
    if raw is None:
        return '∅'
    if raw == LUKUVIRHE:
        return '⊥'
    if raw[0] == 'u':
        return '?' + str(raw[1])
    if raw[0] == 'b':
        return '!' + str(raw[1])
    s = '{' + ','.join(str(x) for x in sorted(raw[1])) + '}'
    if raw[2] is not None:
        s += f'@{raw[2]}/{raw[3]}'
    if raw[4]:
        s += f'R{raw[4]}'
    return s


def lyhyt_rec(rec):
    if rec is None:
        return '∅'
    osat = []
    if rec.conf:
        osat.append(f'conf={lyhyt(rec.conf.raw)}{"" if rec.conf.mirrored else "*"}')
    if rec.kept:
        osat.append('kept=[' + ' '.join(lyhyt(r) for r, _ in rec.kept) + ']')
    if rec.amb:
        osat.append(f'amb={rec.amb[0]}@{rec.amb[1]}')
    if rec.last:
        osat.append(f'last=@{rec.last.rev}/{rec.last.wid}:{lyhyt(rec.last.raw)}')
    if rec.intent:
        osat.append(f'intent=@{rec.intent[0]}/{rec.intent[1]}')
    return ' '.join(osat) or 'tyhjä'


# --- IndexedDB-tietue avainta kohden (UUSI-01.4:n näkymä; UUSI-01.3 kirjoittaa vain confirmed-kentän) ---
Conf = namedtuple('Conf', 'rev wid raw pred mirrored')        # pred = edeltäjän arvo (tiiviste) tai None
Last = namedtuple('Last', 'rev wid raw pred')                 # UUSI-01/UUSI-01.2-kuittaus; raw voi puuttua
Rec = namedtuple('Rec', 'conf known kept amb last intent')    # kept: ((raw, syy), …); amb: (laji, rev, wid, peili)
TYHJA = Rec(None, (), (), None, None, None)


def nimi_rec(rec):
    if rec is None:
        return None
    out = {}
    if rec.conf:
        c = rec.conf
        out['confirmed'] = {'revision': c.rev, 'id': c.wid, 'raw': nimi(c.raw), 'predecessor': nimi(c.pred),
                            'mirrored': c.mirrored}
    if rec.known:
        out['known'] = [nimi(k) for k in rec.known]
    if rec.kept:
        out['kept'] = [{'raw': nimi(r), 'reason': s} for r, s in rec.kept]
    if rec.amb:
        out['ambiguous'] = {'kind': rec.amb[0], 'revision': rec.amb[1], 'id': rec.amb[2], 'mirror': nimi(rec.amb[3])}
    if rec.last:
        out['last'] = {'revision': rec.last.rev, 'id': rec.last.wid, 'raw': nimi(rec.last.raw),
                       'predecessor': nimi(rec.last.pred)}
    if rec.intent:
        out['intent'] = {'revision': rec.intent[0], 'id': rec.intent[1]}
    return out


# --- Välilehti, operaatio ja maailma ---
# proto: 'U15', 'U15!<mutaatio>', 'U14', 'U14!<mutaatio>', 'U13' tai 'H'.
# pc: 'uusi' (ei vielä avattu), 'vapaa' (seuraava operaatio odottaa käyttäjää), operaation vaihe, 'valmis', 'kuollut'.
# ops: operaatioiden nimet; opi: seuraavan operaation indeksi.
# op: käynnissä olevan operaation tila (Op) tai None.
# muisti: H: muistissa olevat tulokset (frozenset) tai None, jos H ei ole kirjoitettavissa.
#         protokolla: (näytetyt kopiot, tuntematon (raw, missä) tai None, näytetty aie) eli viimeisin ilmoitus.
# tulos: valmistuneiden operaatioiden tulokset ('ok'/'virhe', operaatio).
Tab = namedtuple('Tab', 'proto pc ops opi op muisti tulos')
# kind: operaatio; r: tulostunniste (rec) tai korvausaika (reset/restore/reps); wid: kirjoitustunniste;
# el: näkyvyysraja (2 s) ohitettu; tick: UUSI-01.3:n uusintakierrokset; kierros: julkaisukierros;
# val: vahvistettu arvo (writeStored) tai julkaistava arvo; smp: UUSI-01.3:n näyte; lisa: mutaatioiden lisätila;
# korvaa: käyttäjän vahvistama tiiviste (replace) tai None; virhe_julkaisu: julkaisu epäonnistui (unread).
# jono: Web Locks -pyynnön järjestysnumero (vuorot myönnetään pyyntöjärjestyksessä).
Op = namedtuple('Op', 'kind r wid el tick kierros val smp lisa korvaa jono')
Bud = namedtuple('Bud', 'close crash lsread lsfull txabort openfail lockto late')
NOLLABUD = Bud(0, 0, 0, 0, 0, 0, 0, 0)
# Haamutiedot ominaisuuksia varten (eivät vaikuta protokollan päätöksiin).
# ackp: protokollan käyttäjälle vahvistamat tulokset; ackh: H:n käyttäjälle tallentamat tulokset;
# made: kaikki luodut tulokset; hmade: H:n luomat; erased: käyttäjän nollauksella/palautuksella poistamat;
# exh: H-tulokset, jotka käyttäjä poisti tietoisesti (nollaus ennen tulosta, ladattujen kopioiden poisto);
# adopt: tulokset, joiden pääsy vahvistettuun tilaan on sallittu (protokollan omat, siirtopohja, varmuuskopio);
# bridge: jokin näkyvyysraja on ohitettu; aie: alkuperäisen orvon aikeen tila (E5); faults: käytetyt viat.
# esin: nollaushetkellä LocalStoragessa tai kept-listassa olleet arvot (nollausta edeltävät arvot).
# lattia: perintötilan suurin revisio (LocalStorage, last, intent); uuden revision on ylitettävä se.
# nol: nollauksella (ei palautuksella) poistetut tulokset; kopioiden E3-K-tarkistus koskee vain niitä.
G = namedtuple('G', 'ackp ackh made hmade erased exh adopt bridge aie faults esin lattia nol')
W = namedtuple('W', 'ls disk idb tx lock tabs bud ctr g')

Cfg = namedtuple('Cfg', 'locks ls_atomic late maxkept maxknown ticks')
OLETUS_CFG = Cfg(locks=True, ls_atomic=False, late=None, maxkept=3, maxknown=16, ticks=2)
