#!/usr/bin/env python3
"""L6: julkaisuartefaktin JavaScript-resurssien versiointisuoja (#225).

    python3 tools/julkaisu/tarkista-js-versiot.py <artefakti> [--vertailu <artefakti|manifesti>] [--molemmat-suunnat]
        [--poikkeukset tools/julkaisu/julkaisusuojat-poikkeukset.json] [--css] [--tulos-json tulos.json]

Selain säilyttää JS-tiedoston URL:n mukaan (Cloudflaren selainvälimuisti on neljä tuntia). Jos uusi HTML
viittaa samaan URL:iin kuin vanha, mutta tiedoston sisältö on muuttunut, lämmin välimuisti voi yhdistää
uuden sivun ja vanhan skriptin. Tarkistin käy läpi artefaktin jokaisen JS-viittauksen:

  * HTML: <script src>, <link rel=modulepreload>, <link rel=preload as=script|worker>, inline-skriptien
    staattiset ja dynaamiset importit sekä inline-skriptien paikalliset .js-merkkijonot, importmap
  * JS: suhteelliset staattiset, dynaamiset ja export-from-importit, new Worker / SharedWorker,
    new URL(..., import.meta.url), importScripts, serviceWorker.register ja ?v=-merkkijonot
  * alihakemistot ja <base href> (vain paikallinen)

Jokaiselle paikalliselle viitteelle:
  * kohteen on oltava artefaktissa (Pagesin SPA-paluu peittäisi puuttuvan tiedoston),
  * ?v=<heksa> -tunnisteen on oltava kohteen SHA-256:n alku (vähintään 8 merkkiä); muu kysely hylätään,
  * versioimaton viite on sallittu vain koontityökalun tiivisteelliselle nimelle tai, kun vertailu
    näyttää saman URL:n sisällön ennallaan (historiallinen muuttumaton resurssi), tai poikkeuksella.
Ulkoiset skriptit hylätään, ellei poikkeustiedosto salli täsmällistä https-osoitetta.

--vertailu on edellinen julkaisu, jonka tiedostot voivat olla käyttäjän välimuistissa (tuotannon manifesti
tai artefakti). Tulos: exit 0 HYVÄKSYTTY, 1 HYLÄTTY, 2 KESKEYTYI. JSON-raportti tulostetaan stdoutiin.
"""

import argparse
import json
import posixpath
import re
import sys
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import parse_qsl, unquote, urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
from suojat_yhteiset import (HYLATTY, HYVAKSYTTY, KESKEYTYI, Artefakti, Keskeytys, Poikkeukset,  # noqa: E402
                             tulosta)

JS_TYPES = {'', 'module', 'text/javascript', 'application/javascript', 'text/ecmascript', 'application/ecmascript'}
VERSION = re.compile(r'^[0-9a-f]{8,64}$')
# Koontityökalun (Vite/Rollup) oletusnimi [name]-[hash]: tasan 8 merkin base64url-tiiviste, jossa on iso
# kirjain tai numero. Pelkät pienet kirjaimet (esim. app-settings.js) eivät ole tiiviste.
HASHED = re.compile(r'^.+-(?=[A-Za-z0-9_-]{0,7}[A-Z0-9])[A-Za-z0-9_-]{8}\.(?:m?js|css)$')
MODULE_KINDS = {'import', 'dynaaminen-import', 'inline-import', 'inline-dynaaminen-import'}
LOCAL_JS = re.compile(r'^(?:\.{1,2}/|/)?(?:[A-Za-z0-9_@~.+-]+/)*[A-Za-z0-9_@~.+-]+\.m?js(?:\?[^#\s"\'`]*)?(?:#\S*)?$')
SKIP_SCHEMES = ('data:', 'blob:', 'javascript:', 'about:')
REGEX_AFTER_PUNCT = set('(,=:[!&|?{};+-*%<>~^') | {'=>', '...'}
REGEX_AFTER_WORD = {'return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do',
                    'else', 'yield', 'await'}
SOURCE_MAP = re.compile(r'//[#@]\s*sourceMappingURL=(\S+)\s*$', re.M)
WAIVABLE = {'versioimaton-muuttunut', 'versioimaton-ei-vertailua'}


# --- JavaScriptin kevyt leksikaalinen analyysi --------------------------------------------------------
# Riittää merkkijonojen, kommenttien, mallipohjien ja säännöllisten lausekkeiden erottamiseen, jotta
# import-, Worker- ja muut viitteet löytyvät myös minifioidusta koodista ilman npm-riippuvuuksia.

def _string(src, i):
    quote, j, out = src[i], i + 1, []
    while j < len(src):
        c = src[j]
        if c == '\\' and j + 1 < len(src):
            out.append(src[j + 1])
            j += 2
            continue
        if c == quote:
            return ''.join(out), j + 1
        if c in '\r\n':
            break  # päättymätön merkkijono: lopetetaan rivin vaihtoon
        out.append(c)
        j += 1
    return ''.join(out), j


def _template_part(src, j):
    """Lukee mallipohjan tekstiä. Palauttaa (teksti, uusi indeksi, päättyikö '`' vai '${')."""
    out = []
    while j < len(src):
        c = src[j]
        if c == '\\' and j + 1 < len(src):
            out.append(src[j + 1])
            j += 2
            continue
        if c == '`':
            return ''.join(out), j + 1, '`'
        if c == '$' and src.startswith('${', j):
            return ''.join(out), j + 2, '${'
        out.append(c)
        j += 1
    return ''.join(out), j, '`'


def _regex_end(src, j):
    in_class = False
    while j < len(src):
        c = src[j]
        if c == '\\':
            j += 2
            continue
        if c in '\r\n':
            return j
        if c == '[':
            in_class = True
        elif c == ']':
            in_class = False
        elif c == '/' and not in_class:
            j += 1
            while j < len(src) and (src[j].isalnum() or src[j] == '_'):
                j += 1
            return j
        j += 1
    return j


def tokens(src):
    """Palauttaa listan (laji, arvo, rivi). Lajit: id, punct, str, dyn (mallipohja, jossa ${…})."""
    out, i, n = [], 0, len(src)
    stack = []              # avoimet mallipohjat: [aaltosulkeiden syvyys, alkurivi]
    depth = 0
    line = 1
    prev = None

    def emit(kind, value, at_line):
        nonlocal prev
        out.append((kind, value, at_line))
        prev = (kind, value)

    while i < n:
        c = src[i]
        if c == '\n':
            line += 1
            i += 1
            continue
        if c.isspace() or c == '﻿':
            i += 1
            continue
        if c == '/' and src.startswith('//', i):
            j = src.find('\n', i)
            i = n if j < 0 else j
            continue
        if c == '/' and src.startswith('/*', i):
            j = src.find('*/', i + 2)
            end = n if j < 0 else j + 2
            line += src.count('\n', i, end)
            i = end
            continue
        if c in '"\'':
            value, j = _string(src, i)
            emit('str', value, line)
            line += src.count('\n', i, j)
            i = j
            continue
        if c == '`':
            text, j, ended = _template_part(src, i + 1)
            line += src.count('\n', i, j)
            if ended == '`':
                emit('str', text, line)
            else:
                stack.append([depth, line])
                depth = 0
            i = j
            continue
        if c == '}' and stack and depth == 0:
            text, j, ended = _template_part(src, i + 1)
            line += src.count('\n', i, j)
            i = j
            if ended == '`':
                depth, start = stack.pop()
                emit('dyn', None, start)
            continue
        if c.isalpha() or c in '_$' or ord(c) > 127:
            j = i + 1
            while j < n and (src[j].isalnum() or src[j] in '_$' or ord(src[j]) > 127):
                j += 1
            emit('id', src[i:j], line)
            i = j
            continue
        if c.isdigit() or (c == '.' and i + 1 < n and src[i + 1].isdigit()):
            j = i + 1
            while j < n and (src[j].isalnum() or src[j] in '._'):
                j += 1
            emit('num', src[i:j], line)
            i = j
            continue
        if c == '/':
            regex = (prev is None or (prev[0] == 'punct' and prev[1] in REGEX_AFTER_PUNCT | {'}'})
                     or (prev[0] == 'id' and prev[1] in REGEX_AFTER_WORD))
            if regex:
                j = _regex_end(src, i + 1)
                emit('regex', None, line)
                i = j
                continue
        for op in ('...', '=>', '++', '--'):
            if src.startswith(op, i):
                emit('punct', op, line)
                i += len(op)
                break
        else:
            if c == '{':
                depth += 1
            elif c == '}':
                depth -= 1
            emit('punct', c, line)
            i += 1
    return out


def _is(tok, kind, value=None):
    return tok is not None and tok[0] == kind and (value is None or tok[1] == value)


def js_references(src, inline=False):
    """Poimii JS-lähteestä viitteet. Palauttaa listan (laji, merkkijono, rivi, kanta) ja huomiot.

    kanta: 'skripti' = suhteessa skriptin URL:iin, 'dokumentti' = suhteessa sivun URL:iin.
    """
    toks = tokens(src)
    refs, notes = [], []
    seen = set()

    def at(k):
        return toks[k] if 0 <= k < len(toks) else None

    def add(idx, kind, base):
        if idx in seen:
            return
        seen.add(idx)
        refs.append((kind, toks[idx][1], toks[idx][2], base))

    for k, tok in enumerate(toks):
        if tok[0] != 'id':
            continue
        name = tok[1]
        before = at(k - 1)
        if name == 'import' and not _is(before, 'punct', '.'):
            nxt = at(k + 1)
            if _is(nxt, 'str'):
                add(k + 1, 'import', 'skripti')
            elif _is(nxt, 'punct', '('):
                arg = at(k + 2)
                if _is(arg, 'str') and (_is(at(k + 3), 'punct', ')') or _is(at(k + 3), 'punct', ',')):
                    add(k + 2, 'dynaaminen-import', 'skripti')
                else:
                    # Ehdollinen tai laskettu import(): tarkistetaan sulkeiden sisällä olevat .js-merkkijonot.
                    level, j, found = 0, k + 1, False
                    while j < len(toks):
                        t = toks[j]
                        if _is(t, 'punct', '('):
                            level += 1
                        elif _is(t, 'punct', ')'):
                            level -= 1
                            if level == 0:
                                break
                        elif t[0] == 'str' and LOCAL_JS.match(t[1]) and _relative_like(t[1]):
                            add(j, 'dynaaminen-import', 'skripti')
                            found = True
                        j += 1
                    if not found:
                        notes.append(f'rivi {tok[2]}: import() ilman tarkistettavaa merkkijonoa')
        elif name == 'from' and _is(at(k + 1), 'str'):
            add(k + 1, 'import', 'skripti')
        elif name in ('Worker', 'SharedWorker') and _is(before, 'id', 'new') and _is(at(k + 1), 'punct', '('):
            arg = at(k + 2)
            if _is(arg, 'str'):
                add(k + 2, 'worker', 'dokumentti')
            elif not (_is(arg, 'id', 'new') and _is(at(k + 3), 'id', 'URL')):
                notes.append(f'rivi {tok[2]}: new {name}() ilman tarkistettavaa merkkijonoa')
        elif name == 'URL' and _is(before, 'id', 'new') and _is(at(k + 1), 'punct', '(') and _is(at(k + 2), 'str'):
            if (_is(at(k + 3), 'punct', ',') and _is(at(k + 4), 'id', 'import') and _is(at(k + 5), 'punct', '.')
                    and _is(at(k + 6), 'id', 'meta')):
                if LOCAL_JS.match(at(k + 2)[1]):
                    add(k + 2, 'url-import-meta', 'skripti')
        elif name == 'importScripts' and _is(at(k + 1), 'punct', '('):
            j = k + 2
            while j < len(toks) and not _is(toks[j], 'punct', ')'):
                if toks[j][0] == 'str':
                    add(j, 'importScripts', 'skripti')
                j += 1
        elif (name == 'register' and _is(before, 'punct', '.') and _is(at(k - 2), 'id', 'serviceWorker')
              and _is(at(k + 1), 'punct', '(') and _is(at(k + 2), 'str')):
            add(k + 2, 'serviceworker', 'dokumentti')
    for k, tok in enumerate(toks):
        if tok[0] == 'str' and k not in seen and LOCAL_JS.match(tok[1]) and _relative_like(tok[1]):
            if inline or '?v=' in tok[1]:
                add(k, 'merkkijono', 'dokumentti')
    return refs, notes


def _relative_like(value):
    return value.startswith(('./', '../', '/')) or '/' in value.split('?')[0]


# --- HTML -------------------------------------------------------------------------------------------

class _Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []          # (laji, arvo, rivi)
        self.inline = []        # (tyyppi, teksti, alkurivi)
        self.base = None
        self._script = None

    def handle_starttag(self, tag, attrs):
        a = {k.lower(): (v or '') for k, v in attrs}
        line = self.getpos()[0]
        if tag == 'base' and a.get('href') and self.base is None:
            self.base = a['href']
        if tag == 'script':
            kind = a.get('type', '').strip().lower()
            if 'src' in a:
                if kind in JS_TYPES:
                    self.refs.append(('script-module' if kind == 'module' else 'script', a['src'], line))
                self._script = None
            else:
                self._script = [kind, [], line]
        elif tag == 'link':
            rel = set(a.get('rel', '').lower().split())
            href = a.get('href')
            if href is None:
                return
            if 'modulepreload' in rel:
                self.refs.append(('modulepreload', href, line))
            elif 'preload' in rel and a.get('as', '').lower() in ('script', 'worker', 'sharedworker'):
                self.refs.append(('preload', href, line))
            elif 'stylesheet' in rel:
                self.refs.append(('stylesheet', href, line))

    def handle_endtag(self, tag):
        if tag == 'script' and self._script is not None:
            kind, chunks, line = self._script
            self.inline.append((kind, ''.join(chunks), line))
            self._script = None

    def handle_data(self, data):
        if self._script is not None:
            self._script[1].append(data)


# --- Ratkaisu ja tarkistus ----------------------------------------------------------------------------

def resolve(base_file, raw):
    """Palauttaa ('ulkoinen'|'ohita'|'ulkopuolella'|'paikallinen', polku, kysely)."""
    ref = raw.strip()
    if not ref or ref.startswith('#') or ref.lower().startswith(SKIP_SCHEMES) or '${' in ref or '{{' in ref:
        return 'ohita', None, None
    parts = urlsplit(ref)
    if parts.scheme or ref.startswith('//'):
        return 'ulkoinen', ref, None
    path = unquote(parts.path)
    if path.startswith('/'):
        joined = posixpath.normpath(path.lstrip('/') or '.')
    else:
        joined = posixpath.normpath(posixpath.join(posixpath.dirname(base_file), path))
    if joined == '..' or joined.startswith('../') or joined == '.':
        return 'ulkopuolella', joined, parts.query
    return 'paikallinen', joined, parts.query


def base_file(page, href):
    """<base href> -> kuvitteellinen tiedosto, jonka hakemistoa vasten suhteelliset viitteet ratkaistaan."""
    parts = urlsplit(href.strip())
    if parts.scheme or href.strip().startswith('//'):
        return None
    path = unquote(parts.path)
    if path.startswith('/'):
        joined = posixpath.normpath(path.lstrip('/') or '.')
    else:
        joined = posixpath.normpath(posixpath.join(posixpath.dirname(page), path or '.'))
    if joined == '..' or joined.startswith('../'):
        return None
    if joined == '.':
        return 'index.html'
    return posixpath.join(joined, 'index.html') if path.endswith('/') or not path else joined


class Tarkistus:
    def __init__(self, artefakti, vertailu, poikkeukset, css=False, suunta='julkaisu'):
        self.suunta = suunta
        self.a = artefakti
        self.v = vertailu
        self.p = poikkeukset
        self.css = css
        self.virheet, self.varoitukset, self.huomiot = [], [], []
        self.tilasto = Counter()
        self.lataajat = defaultdict(set)    # JS-tiedosto -> sivut, jotka lataavat sen (suoraan tai importilla)
        self.viitatut = set()
        self.vertailun_versioimattomat = None

    def lisaa(self, lista, laji, tiedosto, viite, kohde, selitys):
        if self.suunta != 'julkaisu':
            selitys = f'{self.suunta}: {selitys}'
        lista.append({'laji': laji, 'suunta': self.suunta, 'tiedosto': tiedosto, 'viite': viite, 'kohde': kohde,
                      'selitys': selitys})

    def aja(self):
        pages = sorted(p for p in self.a.tiedostot if p.endswith('.html'))
        scripts = sorted(p for p in self.a.tiedostot if p.endswith(('.js', '.mjs')))
        if self.v is not None and self.v.hakemisto is not None:
            self.vertailun_versioimattomat = versioimattomat_urlit(self.v, self.css)
        for page in pages:
            self.html(page)
        # JS-tiedostojen dokumenttikanta riippuu lataavista sivuista: levitä lataajat import-ketjuja pitkin.
        js_refs = {s: js_references(self.a.bytes(s).decode('utf-8', errors='replace')) for s in scripts}
        for script, (refs, notes) in js_refs.items():
            for note in notes:
                self.huomiot.append(f'{script}: {note}')
            maps = SOURCE_MAP.findall(self.a.bytes(script).decode('utf-8', errors='replace'))
            for target in maps:
                state, path, _q = resolve(script, target)
                if state == 'paikallinen' and path not in self.a.tiedostot:
                    self.tilasto['lahdekartta-ei-julkaistu'] += 1
        changed = True
        while changed:
            changed = False
            for script, (refs, _notes) in js_refs.items():
                for kind, raw, _line, base in refs:
                    if base != 'skripti':
                        continue
                    state, path, _q = resolve(script, raw)
                    if state == 'paikallinen' and path in js_refs:
                        before = len(self.lataajat[path])
                        self.lataajat[path] |= self.lataajat[script] or set()
                        changed |= len(self.lataajat[path]) != before
        for script, (refs, _notes) in js_refs.items():
            for kind, raw, line, base in refs:
                if base == 'skripti':
                    self.viite(script, kind, raw, line, script)
                else:
                    bases = sorted(self.lataajat[script]) or [script]
                    self.viite_dokumentti(script, kind, raw, line, bases)
        for script in scripts:
            if script not in self.viitatut:
                self.huomiot.append(f'{script}: yksikään tarkistettu viite ei lataa tiedostoa')

    def html(self, page):
        parser = _Page()
        parser.feed(self.a.bytes(page).decode('utf-8', errors='replace'))
        parser.close()
        base = page
        if parser.base:
            base = base_file(page, parser.base)
            if base is None:
                self.lisaa(self.virheet, 'base-ulkoinen', page, parser.base, None,
                           f'{page}: <base href> ei ole julkaisualueen paikallinen osoite, joten viitteitä ei voi tarkistaa')
                return
        importmap = {}
        for kind, text, line in parser.inline:
            if kind == 'importmap':
                try:
                    importmap = json.loads(text).get('imports', {}) or {}
                except (ValueError, AttributeError):
                    self.lisaa(self.virheet, 'importmap-virheellinen', page, None, None, f'{page}: importmap ei ole JSONia')
                for key, value in importmap.items():
                    self.viite(page, 'importmap', value, line, base, sivu=page)
        for kind, raw, line in parser.refs:
            if kind == 'stylesheet' and not self.css:
                continue
            self.viite(page, kind, raw, line, base, sivu=page)
        for kind, text, line in parser.inline:
            if kind not in JS_TYPES:
                continue
            refs, notes = js_references(text, inline=True)
            for note in notes:
                self.huomiot.append(f'{page}: inline-skripti alkaen rivi {line}: {note}')
            for rkind, raw, rline, _base in refs:
                mapped = importmap.get(raw, raw)
                self.viite(page, 'inline-' + rkind, mapped, line + rline - 1, base, sivu=page)

    def viite_dokumentti(self, script, kind, raw, line, bases):
        """Dokumenttikantainen viite JS-tiedostossa: kelpaa, jos se löytyy jonkin lataavan sivun kannalta."""
        candidates = []
        for base in bases:
            state, path, _q = resolve(base, raw)
            candidates.append((state, path))
            if state == 'paikallinen' and path in self.a.tiedostot:
                return self.viite(script, kind, raw, line, base)
        state, path, _q = resolve(script, raw)
        if state == 'paikallinen' and path in self.a.tiedostot:
            return self.viite(script, kind, raw, line, script)
        return self.viite(script, kind, raw, line, bases[0])

    def viite(self, tiedosto, kind, raw, line, base, sivu=None):
        self.tilasto['viitteita'] += 1
        where = f'{tiedosto}:{line}'
        state, path, query = resolve(base, raw)
        if state == 'ohita':
            self.tilasto['ohitettu'] += 1
            return
        if state == 'ulkoinen':
            if raw.startswith('//'):
                self.lisaa(self.virheet, 'ulkoinen-resurssi', where, raw, None,
                           f'{where}: protokollasidonnainen ulkoinen osoite {raw} ({kind})')
            elif self.p.hae(raw, ulkoinen=True):
                self.tilasto['ulkoinen-poikkeus'] += 1
            else:
                self.lisaa(self.virheet, 'ulkoinen-resurssi', where, raw, None,
                           f'{where}: ulkoinen {kind} {raw} ilman poikkeusta')
            return
        if kind in MODULE_KINDS and not raw.strip().startswith(('./', '../', '/')):
            self.lisaa(self.virheet, 'paljas-maarite', where, raw, None,
                       f'{where}: paljas moduulimäärite {raw!r} ei toimi selaimessa ilman importmapia')
            return
        if state == 'ulkopuolella':
            self.lisaa(self.virheet, 'polku-ulkopuolella', where, raw, path, f'{where}: {raw} osoittaa julkaisualueen ulkopuolelle')
            return
        if kind == 'stylesheet' and not path.endswith('.css'):
            return
        if kind != 'stylesheet' and not path.endswith(('.js', '.mjs')):
            self.tilasto['ei-js-kohde'] += 1
            self.huomiot.append(f'{where}: {kind} {raw} ei ole .js-tiedosto')
        if path not in self.a.tiedostot:
            self.lisaa(self.virheet, 'puuttuva-resurssi', where, raw, path,
                       f'{where}: {raw} -> {path} puuttuu artefaktista (Pagesin SPA-paluu antaisi index.html:n)')
            return
        self.viitatut.add(path)
        if sivu and path.endswith(('.js', '.mjs')):
            self.lataajat[path].add(sivu)
        self.versio(where, kind, raw, path, query or '')

    def versio(self, where, kind, raw, path, query):
        actual = self.a.sha(path)
        if query:
            pairs = parse_qsl(query, keep_blank_values=True)
            if len(pairs) != 1 or pairs[0][0] != 'v' or not VERSION.match(pairs[0][1]):
                self.lisaa(self.virheet, 'virheellinen-versiotunniste', where, raw, path,
                           f'{where}: kysely {query!r} ei ole muotoa v=<8–64 heksamerkkiä>')
                return
            if not actual.startswith(pairs[0][1]):
                self.lisaa(self.virheet, 'vanhentunut-versiotunniste', where, raw, path,
                           f'{where}: {raw}: tunniste {pairs[0][1]} ei vastaa sisältöä (sha256 alkaa {actual[:len(pairs[0][1])]})')
                return
            self.tilasto['versioitu'] += 1
            return
        old = self.v.tiedostot.get(path) if self.v is not None else None
        if old is None and self.v is not None and path in self.v.tiedostot:
            old = self.v.sha(path)
        if HASHED.match(PurePosixPath(path).name):
            if old is not None and old != actual:
                self.lisaa(self.virheet, 'tiivistenimi-muuttunut', where, raw, path,
                           f'{where}: tiivisteellisen nimen {path} sisältö eroaa vertailusta')
            elif self.v is None:
                self.tilasto['tiivistenimi-ei-vertailua'] += 1
            else:
                self.tilasto['tiivistenimi'] += 1
            return
        if self.v is not None and old == actual:
            self.tilasto['historiallinen-muuttumaton'] += 1
            return
        if self.v is not None and old is None:
            self.lisaa(self.varoitukset, 'uusi-versioimaton', where, raw, path,
                       f'{where}: uusi versioimaton {path}; seuraava sisältömuutos vaatii ?v=-tunnisteen')
            return
        laji = 'versioimaton-muuttunut' if self.v is not None else 'versioimaton-ei-vertailua'
        if self.p.hae(path, uusi_sha=actual, vanha_sha=old):
            self.tilasto['poikkeus-' + laji] += 1
            return
        if (laji == 'versioimaton-muuttunut' and self.vertailun_versioimattomat is not None
                and path not in self.vertailun_versioimattomat):
            self.lisaa(self.varoitukset, 'versioimaton-muuttunut-ei-viitattu', where, raw, path,
                       f'{where}: {path} muuttui, mutta vertailujulkaisu ei viitannut versioimattomaan URL:iin')
            return
        selitys = (f'{where}: versioimaton {raw} -> {path} muuttui vertailusta (sama URL, eri sisältö)'
                   if laji == 'versioimaton-muuttunut' else
                   f'{where}: versioimaton {raw} -> {path}; ilman vertailua muuttumattomuutta ei voi todentaa')
        self.lisaa(self.virheet, laji, where, raw, path, selitys)


def versioimattomat_urlit(artefakti, css=False):
    """Vertailuartefaktin versioimattomat paikalliset JS-viitteet (polut), --css:llä myös tyylitiedostot.

    L1.5/R9: ilman css-lippua muuttunut versioimaton CSS jäi varoitukseksi, koska vertailun CSS-viitteitä ei luettu.
    """
    probe = Tarkistus(artefakti, None, Poikkeukset(None, 'L6'), css)
    probe.aja()
    return {v['kohde'] for v in probe.virheet if v['laji'] == 'versioimaton-ei-vertailua'}


def _lookup(artefakti):
    return lambda path: artefakti.sha(path) if artefakti is not None and path in artefakti.tiedostot else None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('artefakti', help='kokoajan tuottama julkaisuhakemisto')
    parser.add_argument('--manifesti', help='artefaktin manifesti (oletus: hakemiston julkaisu-manifesti.json)')
    parser.add_argument('--vertailu', help='edellisen julkaisun artefakti tai manifesti')
    parser.add_argument('--molemmat-suunnat', action='store_true',
                        help='tarkista myös palautus: vertailuartefakti uutta julkaisua vasten (vaatii hakemiston)')
    parser.add_argument('--poikkeukset', help='julkaisusuojat-poikkeukset.json')
    parser.add_argument('--css', action='store_true', help='tarkista myös <link rel=stylesheet> -viitteet')
    parser.add_argument('--tulos-json', help='kirjoita raportti myös tiedostoon')
    args = parser.parse_args(argv)
    raportti = {'tarkistin': 'L6', 'artefakti': args.artefakti, 'vertailu': args.vertailu}
    try:
        artefakti = Artefakti(args.artefakti, args.manifesti)
        if artefakti.hakemisto is None:
            raise Keskeytys('L6 tarvitsee artefaktihakemiston, ei pelkkää manifestia')
        vertailu = Artefakti(args.vertailu) if args.vertailu else None
        if vertailu is not None and vertailu.varmista_manifesti():
            raise Keskeytys('vertailuartefakti ei vastaa omaa manifestiaan: ' + '; '.join(vertailu.varmista_manifesti()[:3]))
        if args.molemmat_suunnat and (vertailu is None or vertailu.hakemisto is None):
            raise Keskeytys('--molemmat-suunnat vaatii --vertailu-hakemiston')
        poikkeukset = Poikkeukset(args.poikkeukset, 'L6')
        tarkistus = Tarkistus(artefakti, vertailu, poikkeukset, args.css)
        eheys = artefakti.varmista_manifesti()
        if eheys and args.molemmat_suunnat:
            raise Keskeytys('artefakti ei vastaa omaa manifestiaan, joten palautussuuntaa ei voi verrata: '
                            + '; '.join(eheys[:3]))
        for ongelma in eheys:
            tarkistus.lisaa(tarkistus.virheet, 'artefakti-ei-vastaa-manifestia', None, None, None, ongelma)
        tarkistus.aja()
        ajot = [tarkistus]
        suunnat = [(_lookup(vertailu), _lookup(artefakti))]
        if args.molemmat_suunnat:
            palautus = Tarkistus(vertailu, artefakti, poikkeukset, args.css, suunta='palautus')
            palautus.aja()
            ajot.append(palautus)
            suunnat.append((_lookup(artefakti), _lookup(vertailu)))
        virheet = [v for ajo in ajot for v in ajo.virheet]
        p_virheet, p_huomiot = poikkeukset.luokittele(suunnat)
        virheet += [{**v, 'tiedosto': None, 'viite': None, 'kohde': v['polku']} for v in p_virheet]
        raportti.update(
            tulos='HYLÄTTY' if virheet else 'HYVÄKSYTTY',
            suunnat=[ajo.suunta for ajo in ajot],
            commit=(artefakti.manifesti or {}).get('commit'),
            vertailun_commit=(vertailu.manifesti or {}).get('commit') if vertailu else None,
            tilasto=dict(sorted(tarkistus.tilasto.items())),
            tilastot={ajo.suunta: dict(sorted(ajo.tilasto.items())) for ajo in ajot},
            virheet=virheet, varoitukset=[v for ajo in ajot for v in ajo.varoitukset],
            huomiot=[h['selitys'] for h in p_huomiot] + [h for ajo in ajot for h in ajo.huomiot][:200],
            poikkeukset_kaytetty=sorted(poikkeukset.kaytetyt))
        code = HYLATTY if virheet else HYVAKSYTTY
    except Keskeytys as error:
        raportti.update(tulos='KESKEYTYI', syy=str(error))
        code = KESKEYTYI
    except Exception as error:  # odottamaton virhe ei saa näyttää hyväksynnältä
        raportti.update(tulos='KESKEYTYI', syy=f'odottamaton {type(error).__name__}: {error}')
        code = KESKEYTYI
    tulosta(raportti, args.tulos_json)
    return code


if __name__ == '__main__':
    raise SystemExit(main())
