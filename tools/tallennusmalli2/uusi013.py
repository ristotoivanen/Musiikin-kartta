"""UUSI-01.3 (Codexin toteutus): ``shared/storage-writes.ts`` blob ``cc74b183c2fef09885a360b2eefcafc71231fa6e``
(A ``d4b23a57``, B ``36a017c5``). Negatiivinen kontrolli ja A/B-palautuskohteen malli.

Olennaista mallille (rivit lähteestä):

* ``writeStored``: näyte → transaktio. Jos ``confirmed`` on olemassa ja peili ≠ ``confirmed.raw``, transaktio ei
  vahvista mitään, vaan julkaisu yritetään ja ``ChangedMirror`` uusii kierroksen määräaikaan asti.
* ``publish``: peili korjataan vain, jos se on ``confirmed.raw``, ``null`` tai täsmälleen edeltäjä
  (``isKnownMirror``). Muuten mitään ei kirjoiteta.
* ``protectedBase``: ristiriitainen aie tai kuittaus heittää ``ChangedMirror``.
* Jokainen ``store.put`` kirjoittaa pelkän ``{ confirmed }``-tietueen: ``known``, ``kept``, ``ambiguous``, ``last`` ja
  ``intent`` katoavat.
"""

from __future__ import annotations

from .arvot import LUKUVIRHE, Conf, Rec, leima
from .uusi014 import Heitto, matches, valmistele

MUUTTUI = 'MUUTTUI'   # ChangedMirror


def protected_base(rec, local):
    seen = leima(local)
    if rec.intent is not None:
        if matches(rec.intent, seen):
            return local
        raise ChangedMirror()
    last = rec.last
    if last is None or matches((last.rev, last.wid), seen):
        return local
    if last.raw is not None and matches((last.rev, last.wid), leima(last.raw)) and local == last.pred:
        return last.raw
    raise ChangedMirror()


class ChangedMirror(Exception):
    pass


def is_known_mirror(conf, local, smp):
    return local == conf.raw or local is None or smp == conf.pred


def write_tx(rec, local, smp, op):
    """Transaktio writeStoredissa. Palauttaa ('julkaise_ensin',) | ('ok', uusi_rec_tai_None, raw)."""
    if local != smp:
        raise ChangedMirror()
    value = rec.conf
    if value is not None and local != value.raw:
        return ('julkaise_ensin',)
    previous = value.raw if value is not None else protected_base(rec, local)
    revision = max(value.rev if value else 0, rec.last.rev if rec.last else 0, leima(previous)[0] or 0) + 1
    nxt = valmistele(previous, revision, op.wid, op, False)
    if nxt is None:
        return ('ok', None, previous)
    return ('ok', Rec(Conf(revision, op.wid, nxt, smp, False), (), (), None, None, None), nxt)


def publish_tx(rec, local, smp):
    """('legacy', raw) | ('ei_korjata', raw) | ('kirjoita', raw, uusi_rec) | ('valmis', raw, uusi_rec_tai_None)."""
    value = rec.conf
    if value is None:
        if smp == LUKUVIRHE:
            raise Heitto('julkaisu: näyte epäonnistui')
        return ('legacy', protected_base(rec, local))
    if smp == LUKUVIRHE:
        return ('ei_korjata', value.raw)
    if local != value.raw:
        if local != smp:
            raise ChangedMirror()
        if not is_known_mirror(value, local, smp):
            return ('ei_korjata', value.raw)
        return ('kirjoita', value.raw, Rec(value._replace(mirrored=True), (), (), None, None, None))
    new = None if value.mirrored else Rec(value._replace(mirrored=True), (), (), None, None, None)
    return ('valmis', value.raw, new)
