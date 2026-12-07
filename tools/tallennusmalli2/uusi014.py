"""UUSI-01.4 ja UUSI-01.5: ``shared/storage-writes.ts``.

* ``U14`` = UUSI-01.4, blob ``866ce73891c873d99dd9e6cdc08b3e57f3b5fd99`` (A ``c1bc30cb``, #244 ``81e67096``, B ``4660d8aa``).
  Rivinumerot viittaavat tähän blobiin. UUSI-01.5:ssä U14 on negatiivinen kontrolli: sen on toistettava V-poisto ja E3-K!.
* ``U15`` = UUSI-01.5 eli toteutettu korjaus (#243, sama blob #244:ssä ja B:ssä). Erot UUSI-01.4:ään (``korjaukset``):

  - ``poisto``: ``forgetKept(key, storage, shown, …)`` poistaa vain ilmoituksessa näytetyt kopiot (tiivisteet; UI
    jättää tuntemattoman version kopiot pois, ``shownEvidence``) ja epäselvän aikeen vain, jos ``kind``, ``revision``
    ja ``id`` ovat samat kuin näytetyssä.
  - ``nollaus``: nollauksen vahvistus kirjaa ``known``-listaan tietueen ja vahvistuksen ``kept``-listojen eriävät ja
    rikkinäiset arvot (myös juuri talletetun peilin), ei tuntemattomia.
  - ``nollausluku``: nollaus hylätään, jos vahvistuksen LocalStorage-luku epäonnistuu.

Mutaatiot (``U15!…`` tai ``U14!…``) ovat negatiivisia kontrolleja: kukin poistaa yhden suojauksen, ja jonkin
vaatimuksen on rikkouduttava. Uudet UUSI-01.5:n mutaatiot: ``poistokaikki``, ``aie``, ``nollaushistoria`` ja
``nollausluku`` (kukin poistaa yhden yllä olevista korjauksista).

* ``yksivaihe`` – eriävä peili talletetaan ja korvataan samassa transaktiossa (kaksivaiheisuus pois).
* ``ika``       – orpo aie poistetaan näkyvyysrajan jälkeen ilman ``ambiguous``-merkintää.
* ``tuntematon`` – nollaus korvaa myös tuntemattoman peilin.
* ``eirajaa``   – ``kept``-listalla ei ole ylärajaa.
* ``peili``     – julkaisu kirjoittaa operaation oman vahvistuksen arvon, ei transaktion uusinta (P3!peili).
* ``nollaus``   – nollaus ei poista talletettuja kopioita eikä epäselvää aietta (P3!nollaus).
* ``vahvistamaton`` – keskeytynyt vahvistus ilmoitetaan onnistuneeksi (P3!vahvistamaton).
* ``omaksu``    – eriävä peili omaksutaan vahvistuksen pohjaksi.
* ``lukuvirhe`` – LocalStoragen lukuvirhe tulkitaan tyhjäksi, kun vahvistettua sisältöä ei ole.
* ``esto``      – vahvistus vaatii ajantasaisen, puuttuvan tai oman vanhemman peilin (C3:n kaltainen esto).
* ``tunniste``  – vanha aie hyväksytään pelkän revision perusteella (writeId-tarkistus pois, P2-tunniste).
"""

from __future__ import annotations

from .arvot import D, LUKUVIRHE, VARMUUSKOPIO, Conf, Rec, korvattu, laji, leima, tulokset

ODOTA = 'ODOTA'


class Heitto(Exception):
    """Transaktion tai operaation virhe (lähteessä throw)."""


def mutaatio(proto):
    return proto.split('!', 1)[1] if '!' in proto else ''


U15_KORJAUKSET = frozenset({'poisto', 'nollaus', 'nollausluku'})
# UUSI-01.5:n omat mutaatiot: kukin poistaa yhden korjauksen.
U15_MUTAATIO_POISTAA = {'poistokaikki': 'poisto', 'nollaushistoria': 'nollaus', 'nollausluku': 'nollausluku'}


def versio(proto):
    """Protokollaperhe: 'U15' (UUSI-01.5 ja sen mutaatiot) tai 'U14' (UUSI-01.4 ja sen mutaatiot)."""
    return 'U15' if proto.startswith('U15') else 'U14'


def korjaukset(proto):
    """UUSI-01.5:n korjaukset, jotka ovat käytössä protokollassa ``proto``. UUSI-01.4:llä ei ole niitä."""
    if versio(proto) != 'U15':
        return frozenset()
    return U15_KORJAUKSET - {U15_MUTAATIO_POISTAA.get(mutaatio(proto))}


# --- Sovelluksen prepare (harjoittelija/storage.ts, ProgressStore.edit) ---
def valmistele(base, rev, wid, op, korvaus_annettu):
    """Palauttaa uuden arvon, None (ei muutosta) tai heittää (decode epäonnistui ilman replaceDamaged-lupaa)."""
    kind = op.kind
    if base is None:
        prev = D()
    elif base[0] == 'd':
        prev = base
    else:
        if kind not in ('reset', 'restore', 'reps'):
            raise Heitto('tuntematon tai rikkinäinen tallenne: tavallinen kirjoitus ei korvaa')
        if base[0] == 'u' and not korvaus_annettu:
            raise Heitto('tuntematon versio ilman replace-tiivistettä')
        prev = D()
    if kind == 'rec':
        if op.r <= korvattu(prev) or op.r in tulokset(prev):
            return None
        return D(tulokset(prev) | {op.r}, rev, wid, korvattu(prev))
    if kind in ('reset', 'reps'):
        return D((), rev, wid, op.r)
    if kind == 'restore':
        return D(VARMUUSKOPIO, rev, wid, op.r)
    raise AssertionError(kind)


def matches(mark, seen):
    return mark[0] == seen[0] and mark[1] == seen[1]


# --- Rivit 217–253 ---
def known_digests(rec, legacy_pred=None):
    s = set(rec.known)
    if rec.conf is not None and rec.conf.pred is not None:
        s.add(rec.conf.pred)
    if legacy_pred is not None:
        s.add(legacy_pred)
    return s


def classify(rec, confirmed, local, legacy_pred=None):
    if local == confirmed:
        return 'ajantasainen'
    if local is None:
        return 'puuttuu'
    if local in known_digests(rec, legacy_pred):
        return 'vanhempi'
    for raw, syy in rec.kept:
        if raw == local:
            return 'tuntematon' if syy == 'tuntematon' else 'talletettu'
    k = laji(local)
    return {'tunnettu': 'eriava', 'tyhja': 'puuttuu'}.get(k, k)


KEEPABLE = ('eriava', 'tuntematon', 'rikkinainen')


def keep(kept, raw, syy, cfg, mut):
    if any(r == raw for r, _ in kept):
        return kept
    out = kept + ((raw, syy),)
    return out if mut == 'eirajaa' else out[-cfg.maxkept:]


def remember(known, cfg, *entries):
    for e in entries:
        if e is not None and e not in known:
            known = known + (e,)
    return known[-cfg.maxknown:]


# --- Rivit 280–300 ---
def legacy_base(rec, local, elapsed, mut):
    seen = leima(local)
    intent = rec.intent
    amb = rec.amb
    floor = max(rec.last.rev if rec.last else 0, intent[0] if intent else 0, seen[0] or 0)
    if intent is not None and (matches(intent, seen) or (mut == 'tunniste' and intent[0] == seen[0])):
        return dict(raw=local, floor=floor, amb=amb)
    if intent is not None:
        if not elapsed:
            return dict(raw=local, floor=floor, amb=amb, wait=True)
        if mut != 'ika':
            amb = ('aie', intent[0], intent[1], local)
    last = rec.last
    if last is None or matches((last.rev, last.wid), seen):
        return dict(raw=local, floor=floor, amb=amb)
    if last.raw is not None and matches((last.rev, last.wid), leima(last.raw)):
        return dict(raw=last.raw, floor=floor, amb=amb, pred=last.pred, auth=True)
    if not elapsed:
        return dict(raw=local, floor=floor, amb=amb, wait=True)
    if amb is None:
        amb = ('kuittaus', last.rev, last.wid, local)
    return dict(raw=local, floor=floor, amb=amb)


# --- Rivit 308–360 ---
def confirm_visit(rec, local, op, cfg, mut, korj=frozenset()):
    """Palauttaa ODOTA tai (uusi_tietue_tai_None, palautettu_raw, tiedot). Heittää Heitto-poikkeuksen."""
    value = rec.conf
    kept, known, amb = rec.kept, rec.known, rec.amb
    info = {'pohja_paikallinen': False, 'auth': False, 'tosi_paikallinen': local}
    if op.kind == 'reset' and local == LUKUVIRHE and 'nollausluku' in korj:
        # UUSI-01.5: nollaus korvaa eriävän peilin tallettamatta sitä, joten peili on voitava lukea.
        raise Heitto('nollaus: peiliä ei voitu lukea (UUSI-01.5)')
    if mut == 'lukuvirhe' and local == LUKUVIRHE and value is None:
        local = None
    if value is not None:
        base = value.raw
        floor = value.rev
        if local != LUKUVIRHE:
            seen = classify(rec, value.raw, local)
            if seen in KEEPABLE:
                kept = keep(kept, local, seen, cfg, mut)
            if mut == 'esto' and seen not in ('ajantasainen', 'puuttuu', 'vanhempi', 'talletettu'):
                raise Heitto('peili ei ole oma (mutaatio esto)')
            if mut == 'omaksu' and seen == 'eriava':
                base = local
                info['pohja_paikallinen'] = True
        known = remember(known, cfg, value.raw, value.pred)
    else:
        if local == LUKUVIRHE:
            raise Heitto('lähtötila tuntematon (lukuvirhe ilman vahvistettua sisältöä)')
        lb = legacy_base(rec, local, op.el, mut)
        if lb.get('wait'):
            return ODOTA
        base, floor, amb = lb['raw'], lb['floor'], lb['amb']
        info['pohja_paikallinen'] = base == local
        if lb.get('auth'):
            info['auth'] = True
            seen = classify(rec, base, local, lb.get('pred'))
            if seen in KEEPABLE:
                kept = keep(kept, local, seen, cfg, mut)
    pred = None if base is None else (value.raw if value is not None else base)
    if value is None and pred is not None:
        known = remember(known, cfg, pred)
    kind = laji(base)
    if op.korvaa is not None:
        if op.korvaa != pred:
            raise Heitto('replace-tiiviste ei vastaa pohjaa')
    elif kind == 'tuntematon':
        raise Heitto('tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta')
    rev = max(floor, leima(base)[0] or 0, amb[1] if amb else 0) + 1
    nxt = valmistele(base, rev, op.wid, op, op.korvaa is not None)
    info['pohja'] = base
    info['rev'] = rev
    if nxt is None:
        if value is not None:
            unchanged = rec._replace(kept=kept)
        else:
            unchanged = rec._replace(intent=None if (amb is not None and rec.intent is not None) else rec.intent,
                                     amb=amb, kept=kept)
        return (unchanged if unchanged != rec else None), base, info
    if base is not None and kind in ('tuntematon', 'rikkinainen'):
        kept = keep(kept, base, kind, cfg, mut)
    if op.kind == 'reset' and mut != 'nollaus':
        if 'nollaus' in korj:
            # UUSI-01.5: [...state.kept, ...kept].filter(reason !== 'tuntematon') → known (revision 0).
            poistettavat = [r for r, syy in rec.kept + kept if syy != 'tuntematon']
            known = remember(known, cfg, *poistettavat)
        kept, amb = (), None
    new = Rec(Conf(rev, op.wid, nxt, pred, False), known, kept, amb, None, None)
    return new, nxt, info


# --- Rivit 364–393: publishVisit. Palauttaa päätöksen; LocalStorage-kirjoitus on erillinen askel. ---
def publish_decide(rec, local, op, cfg, mut, forget):
    """('legacy', raw, unknown) | ('lukuvirhe',) | ('talleta', uusi_rec) | ('tuntematon', digest)
       | ('kirjoita', arvo) | ('valmis', uusi_rec_tai_None). Heittää Heitto-poikkeuksen."""
    value = rec.conf
    if value is None:
        if local == LUKUVIRHE:
            raise Heitto('julkaisu: lukuvirhe ilman vahvistettua sisältöä')
        lb = legacy_base(rec, local, False, mut)
        unknown = lb['raw'] if laji(lb['raw']) == 'tuntematon' else None
        return ('legacy', lb['raw'], unknown)
    if local == LUKUVIRHE:
        return ('lukuvirhe',)
    seen = classify(rec, value.raw, local)
    erase = forget and (seen in ('eriava', 'rikkinainen') or (mut == 'tuntematon' and seen == 'tuntematon'))
    if seen in KEEPABLE and not erase and not any(r == local for r, _ in rec.kept):
        new = rec._replace(kept=keep(rec.kept, local, seen, cfg, mut))
        if mut == 'yksivaihe' and seen != 'tuntematon':
            return ('kirjoita_ja_talleta', value.raw, new)
        return ('talleta', new)
    if seen == 'tuntematon' and op.korvaa != local and not (mut == 'tuntematon' and forget):
        return ('tuntematon', local)
    if seen != 'ajantasainen':
        arvo = op.val if (mut == 'peili' and op.val is not None) else value.raw
        return ('kirjoita', arvo)
    return ('valmis', None if value.mirrored else rec._replace(conf=value._replace(mirrored=True)))
