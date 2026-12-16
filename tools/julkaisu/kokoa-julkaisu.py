#!/usr/bin/env python3
"""Kokoaa julkisen sivuston rajatun julkaisualueen ja sen SHA-256-manifestin (#225 L1).

Cloudflare Pages -buildissa (CF_PAGES=1) komento ajetaan ilman argumentteja repon juuresta:

    python3 tools/julkaisu/kokoa-julkaisu.py

Tällöin profiili valitaan haarasta (CF_PAGES_BRANCH == JULKAISU_TUOTANTOHAARA, oletus main ->
tuotanto, muut -> esikatselu), lähteenä on kloonattu työpuu ja tulos kirjoitetaan hakemistoon
dist/. Paikallinen kuivaharjoitus kokoaa nimetyn Git-commitin:

    python3 tools/julkaisu/kokoa-julkaisu.py --revision <commit> --profiili tuotanto --tulos /tmp/julkaisu

Lähteen on aina oltava Gitillä varmennettavissa: julkaistaan vain commitin tiedostoja, ja työpuun
tavujen on vastattava commitia. Kokoaminen epäonnistuu (exit 1) ennen kuin tuloshakemisto ilmestyy,
jos jokin tarkistus ei läpäise. Pagesissa epäonnistunut build ei korvaa voimassa olevaa julkaisua.

Pages Functions käännetään repon juuren functions/-hakemistosta. Kokoaja ei kopioi sitä
julkaisualueelle, mutta varmistaa sen tavut commitia vasten ja kirjaa ne manifestiin.
"""

import argparse
import hashlib
import io
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
sys.path.append(str(Path(__file__).resolve().parent))
from luotettu_ajo import git_ymparisto, yksikasitteinen  # noqa: E402

from urllib.parse import unquote, urlsplit

REPO = Path(__file__).resolve().parents[2]
CONFIG = 'tools/julkaisu/julkaisualue.json'
MANIFEST = 'julkaisu-manifesti.json'
FUNCTIONS = 'functions'
PROFILES = ('tuotanto', 'esikatselu')
ASSET_TYPES = {'.css', '.js', '.svg', '.png', '.jpg', '.webp'}
AUDIO_TYPES = {'.mp3', '.m4a', '.ogg', '.wav'}
IMAGE_TYPES = {'.svg', '.png', '.jpg', '.webp'}
# Julkaisualueella sallitut tiedostotyypit. Tarkistus koskee myös julkaisualue.json:n luetteloita.
PUBLIC_TYPES = ASSET_TYPES | AUDIO_TYPES | {'.html', '.pdf'}
NOTICE_TYPES = {'.md', '.txt'}          # vain lisenssiluettelon kautta ja vain alla olevissa paikoissa
NOTICE_AUDIO = re.compile(r'^(README|LAHTEET|(?:[A-Z]+-)?LISENSSI|LICENSE[A-Za-z0-9.-]*)\.(md|txt)$')
NO_SUFFIX = {'LICENSE'}                 # vain juuressa
FORBIDDEN_TOP = {'docs', 'tests', 'tools', 'auditoinnit', 'reviews', 'functions', 'node_modules', 'harjoittelija',
                 'riffikaiku', 'ensikeikka', 'dist', 'scripts', 'src'}
MAX_FILE_BYTES = 25 * 1024 * 1024   # Pagesin yksittäisen tiedoston raja 25 MiB
MAX_FILES = 19000                   # Ilmaisen tason raja 20 000, jätetään marginaali
SAFE_PART = re.compile(r'^[A-Za-z0-9][A-Za-z0-9._-]*$')
FUNCTION_PART = re.compile(r'^(?:\[\[?[A-Za-z0-9_]+\]?\]|[A-Za-z0-9][A-Za-z0-9._-]*)(?:\.(?:ts|js))?$')


class JulkaisuVirhe(Exception):
    """Tarkistus ei läpäissyt; mitään ei julkaista."""


def git(*args, cwd=REPO):
    return subprocess.run(['/usr/bin/git', *args], env=git_ymparisto(), cwd=cwd, check=True, capture_output=True).stdout


def git_toplevel(root):
    try:
        out = subprocess.run(['/usr/bin/git', 'rev-parse', '--show-toplevel'], env=git_ymparisto(), cwd=root, capture_output=True, text=True)
    except FileNotFoundError:
        return None
    return Path(out.stdout.strip()).resolve() if out.returncode == 0 else None


def blob_sha1(data):
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


def tree_entries(commit, root):
    entries = {}
    for entry in git('ls-tree', '-r', '-z', '--full-tree', commit, cwd=root).split(b'\0'):
        if not entry:
            continue
        meta, raw = entry.split(b'\t', 1)
        mode, kind, sha = meta.decode().split()
        entries[raw.decode('utf-8')] = (mode, kind, sha)
    return entries


# --- Lähteet: aina Gitillä varmennettu ------------------------------------------------------------

class GitSource:
    """Nimetty commit Gitin objekteista. Työpuuta ei lueta."""

    def __init__(self, revision, root):
        self.root = root
        self.commit = git('rev-parse', '--verify', '--end-of-options', revision + '^{commit}', cwd=root).decode().strip()
        self.kuvaus = f'git {self.commit}'
        self.entries = tree_entries(self.commit, root)

    def read(self, path):
        data = git('cat-file', 'blob', f'{self.commit}:{path}', cwd=self.root)
        if blob_sha1(data) != self.entries[path][2]:
            raise JulkaisuVirhe(f'{path}: Gitin objekti ei vastaa puuta.')
        return data

    def read_many(self, paths):
        if not paths:
            return {}
        out = subprocess.run(['/usr/bin/git', 'archive', '--format=tar', self.commit, '--', *sorted(paths)],
                             env=git_ymparisto(), cwd=self.root, check=True, capture_output=True).stdout
        data = {}
        with tarfile.open(fileobj=io.BytesIO(out), mode='r:') as archive:
            for member in archive:
                if member.isfile():
                    data[member.name] = archive.extractfile(member).read()
        for path, content in data.items():
            if blob_sha1(content) != self.entries[path][2]:
                raise JulkaisuVirhe(f'{path}: arkistoitu sisältö ei vastaa Gitin puuta.')
        return data

    def untracked_functions(self):
        return []


class WorktreeSource:
    """Kloonattu työpuu (Pages-build). Julkaistaan vain HEADiin committoituja tiedostoja, ja jokaisen
    luetun tiedoston tavujen on vastattava commitin blobia. Ilman Gitiä ei koota mitään."""

    def __init__(self, root):
        self.root = Path(root).resolve()
        top = git_toplevel(self.root)
        if top != self.root:
            raise JulkaisuVirhe('Lähdettä ei voi varmentaa Gitillä: repon juuri ei ole Git-työpuu. '
                                'Julkaisualue kootaan vain Gitillä varmennettavasta lähteestä.')
        self.commit = git('rev-parse', 'HEAD', cwd=self.root).decode().strip()
        expected = os.environ.get('CF_PAGES_COMMIT_SHA')
        if expected and expected != self.commit:
            raise JulkaisuVirhe(f'CF_PAGES_COMMIT_SHA {expected} ei vastaa työpuun HEADia {self.commit}.')
        self.entries = tree_entries('HEAD', self.root)
        self.kuvaus = f'työpuu, HEAD {self.commit}'

    def read(self, path):
        target = self.root / path
        if target.is_symlink() or not target.is_file():
            raise JulkaisuVirhe(f'{path}: työpuussa ei ole tavallista tiedostoa.')
        data = target.read_bytes()
        if blob_sha1(data) != self.entries[path][2]:
            raise JulkaisuVirhe(f'{path}: työpuun tavut eivät vastaa commitia {self.commit} (muuttiko build tiedostoa?).')
        return data

    def read_many(self, paths):
        return {path: self.read(path) for path in paths}

    def untracked_functions(self):
        """Pages kääntää functions/-hakemiston levyltä, joten sinne ei saa olla tullut muita tiedostoja."""
        base = self.root / FUNCTIONS
        if not base.exists():
            return []
        tracked = {p for p in self.entries if p.startswith(FUNCTIONS + '/')}
        return sorted(p.relative_to(self.root).as_posix() for p in base.rglob('*')
                      if (p.is_file() or p.is_symlink()) and p.relative_to(self.root).as_posix() not in tracked)


# --- Säännöt ------------------------------------------------------------------------------------------

def load_config(source):
    if CONFIG not in source.entries:
        raise JulkaisuVirhe(f'{CONFIG} puuttuu lähteestä.')
    config = json.loads(source.read(CONFIG).decode('utf-8'), object_pairs_hook=yksikasitteinen)
    if config.get('versio') != 1:
        raise JulkaisuVirhe(f'{CONFIG}: tuntematon versio {config.get("versio")!r}.')
    for key in ('juuritiedostot', 'lisenssit', 'vain_esikatselu'):
        if not isinstance(config.get(key), list) or not all(isinstance(x, str) for x in config[key]):
            raise JulkaisuVirhe(f'{CONFIG}: {key} puuttuu tai ei ole merkkijonolista.')
    overlap = set(config['juuritiedostot']) & set(config['vain_esikatselu'])
    if overlap:
        raise JulkaisuVirhe(f'{CONFIG}: sama tiedosto sekä julkisena että vain esikatselussa: {sorted(overlap)}')
    return config


def directory_rule(path):
    """Hakemistosäännöt: palauttaa True, jos polku kuuluu julkaisualueelle."""
    parts = PurePosixPath(path).parts
    suffix = PurePosixPath(path).suffix.lower()
    top = parts[0]
    if top in ('book', 'oppi'):
        return suffix in {'.html', '.css', '.svg'}
    if parts[:2] == ('assets', 'audio'):
        return suffix in AUDIO_TYPES
    if top == 'assets':
        return suffix in ASSET_TYPES
    if path == 'pelit/ensikeikka/index.html':
        return True
    if parts[:3] == ('pelit', 'ensikeikka', 'assets'):
        return suffix in {'.css', '.js'}
    if top == 'images':
        return suffix in IMAGE_TYPES
    return False


def path_violation(path, config):
    """Ehdoton julkaisukelpoisuus. Koskee jokaista valittua polkua riippumatta siitä, miten se valittiin,
    joten virheellisesti muutettu sallintalista ei voi ohittaa kieltoja."""
    pure = PurePosixPath(path)
    parts = pure.parts
    suffix = pure.suffix.lower()
    if not parts or any(not SAFE_PART.match(part) for part in parts):
        return 'kielletty tai turvaton polun osa (piste- tai alaviiva-alkuinen, erikoismerkki)'
    if parts[0].casefold() in FORBIDDEN_TOP:
        return f'hakemisto {parts[0]}/ ei kuulu julkaisuun'
    if len(parts) == 1 and pure.name in NO_SUFFIX:
        return None
    if suffix in NOTICE_TYPES:
        if path not in config['lisenssit']:
            return f'{suffix}-tiedosto julkaistaan vain lisenssiluettelon kautta'
        audio_notice = parts[:2] == ('assets', 'audio') and NOTICE_AUDIO.match(pure.name)
        bundle_notice = pure.name == 'THIRD-PARTY-NOTICES.txt' and len(parts) == 3 and parts[0] in ('assets', 'pelit')
        return None if audio_notice or bundle_notice else 'lisenssiliite ei ole sallitussa paikassa tai nimessä'
    if suffix not in PUBLIC_TYPES:
        return f'tiedostotyyppi {suffix or "(ei päätettä)"} ei kuulu julkaisuun'
    return None


def select(source, config, profile):
    listed = set(config['juuritiedostot']) | set(config['lisenssit'])
    preview_only = set(config['vain_esikatselu'])
    errors = []
    selected = []
    for path in sorted(listed | preview_only):
        problem = path_violation(path, config)
        if problem:
            errors.append(f'{CONFIG}: {path}: {problem}.')
    for path, (mode, kind, _sha) in sorted(source.entries.items()):
        parts = PurePosixPath(path).parts
        if kind != 'blob':
            continue  # alimoduulit eivät kuulu julkaisuun
        if path in preview_only:
            if profile == 'tuotanto':
                errors.append(f'{path}: merkitty vain esikatseluun, mutta tuotantoprofiilin lähteessä se on mukana.')
                continue
        elif path in listed:
            pass
        elif len(parts) == 1 and path.endswith('.html'):
            errors.append(f'{path}: juuren HTML-sivu puuttuu {CONFIG}:n luettelosta. Lisää se tai poista sivu.')
            continue
        elif len(parts) == 1 or not directory_rule(path):
            continue
        if mode not in ('100644', '100755'):
            errors.append(f'{path}: ei tavallinen tiedosto (tila {mode}).')
            continue
        problem = path_violation(path, config)
        if problem:
            errors.append(f'{path}: {problem}.')
            continue
        selected.append(path)
    for path in sorted(listed - set(selected)):
        if path not in source.entries:
            errors.append(f'{path}: luettelossa, mutta puuttuu lähteestä.')
    if len(selected) > MAX_FILES:
        errors.append(f'Julkaisualueella {len(selected)} tiedostoa, raja {MAX_FILES}.')
    return selected, errors


def function_route(path):
    """functions/assets/audio/[[path]].ts -> /assets/audio/* (Pagesin tiedostoreititys)."""
    parts = list(PurePosixPath(path).with_suffix('').parts[1:])
    route = []
    for part in parts:
        if part.startswith('[[') and part.endswith(']]'):
            route.append('*')
        elif part.startswith('[') and part.endswith(']'):
            route.append(':' + part[1:-1])
        elif part != 'index':
            route.append(part)
    return '/' + '/'.join(route)


def collect_functions(source):
    paths = sorted(p for p, (_m, kind, _s) in source.entries.items() if p.startswith(FUNCTIONS + '/') and kind == 'blob')
    errors = []
    for path in paths:
        mode = source.entries[path][0]
        if mode not in ('100644', '100755'):
            errors.append(f'{path}: Functions-tiedosto ei ole tavallinen tiedosto (tila {mode}).')
        elif not all(FUNCTION_PART.match(part) for part in PurePosixPath(path).parts[1:]):
            errors.append(f'{path}: odottamaton Functions-polku.')
    extra = source.untracked_functions()
    if extra:
        errors.append('functions/-hakemistossa on committoimattomia tiedostoja, jotka Pages kääntäisi: ' + ', '.join(extra))
    if errors:
        raise JulkaisuVirhe('\n'.join(errors))
    data = source.read_many(paths)
    # L1.6/P2: git archive jättää export-ignore-tiedostot pois. Arkistosta luetun joukon on vastattava Git-puuta,
    # jottei manifestista puutu Function-tiedostoa huomaamatta.
    if set(data) != set(paths):
        raise JulkaisuVirhe('Functions-tiedostojen arkisto ei vastaa Git-puuta (esim. export-ignore): '
                            + ', '.join(sorted(set(paths) ^ set(data))))
    return {p: {'sha256': hashlib.sha256(b).hexdigest(), 'git': blob_sha1(b), 'koko': len(b), 'reitti': function_route(p)}
            for p, b in sorted(data.items())}


# --- Viitetarkistus -----------------------------------------------------------------------------------

class _Refs(HTMLParser):
    ATTRS = {'src', 'href', 'poster', 'data-src', 'action'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []
        self.inline = []
        self._in_script = False

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if value is None:
                continue
            if name in self.ATTRS:
                self.refs.append(value)
            elif name == 'srcset':
                self.refs.extend(item.strip().split()[0] for item in value.split(',') if item.strip())
            elif name == 'style':
                self.refs.extend(CSS_URL.findall(value))
        self._in_script = tag == 'script'

    def handle_endtag(self, tag):
        if tag == 'script':
            self._in_script = False

    def handle_data(self, data):
        if self._in_script:
            self.inline.append(data)


CSS_URL = re.compile(r'''url\(\s*["']?([^"')]+)["']?\s*\)''')
JS_IMPORT = re.compile(r'''(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["']([^"'`]+)["']''')
# Inline-skriptien merkkijonoviittaukset sivuston omiin varoihin (esim. dynaaminen import kommentin jälkeen).
ASSET_STRING = re.compile(r'''["']((?:\.{1,2}/|/)?assets/[A-Za-z0-9_./-]+\.(?:js|css))(?:\?[^"']*)?["']''')


def resolve(page, ref):
    ref = ref.strip()
    if not ref or ref.startswith(('#', 'data:', 'mailto:', 'tel:', 'javascript:', 'blob:')) or '${' in ref or '{{' in ref:
        return None
    parts = urlsplit(ref)
    if parts.scheme or parts.netloc:
        return None
    path = unquote(parts.path)
    if not path:
        return None
    if path.startswith('/'):
        joined = posixpath.normpath(path.lstrip('/') or '.')
    else:
        joined = posixpath.normpath(posixpath.join(posixpath.dirname(page), path))
    if joined == '.':
        return ''
    return joined + ('/' if path.endswith('/') else '')


def served(target, files):
    """Pagesin reitityksen mukainen löytyminen (ks. Serving Pages: .html- ja index.html-reitit)."""
    if target in ('', '.', '/'):
        return 'index.html' in files
    if target.endswith('/'):
        return target + 'index.html' in files
    return target in files or target + '.html' in files or target + '/index.html' in files


def check_references(data, routes):
    files = set(data)
    missing = {}
    for path, content in data.items():
        suffix = PurePosixPath(path).suffix.lower()
        if suffix not in ('.html', '.css', '.js'):
            continue
        text = content.decode('utf-8', errors='replace')
        if suffix == '.html':
            parser = _Refs()
            parser.feed(text)
            refs = parser.refs + [m for chunk in parser.inline
                                  for m in JS_IMPORT.findall(chunk) + ASSET_STRING.findall(chunk)
                                  if m.startswith(('./', '../', '/', 'assets/'))]
        elif suffix == '.css':
            refs = CSS_URL.findall(text)
        else:
            refs = [m for m in JS_IMPORT.findall(text) if m.startswith(('./', '../', '/'))]
        for ref in refs:
            target = resolve(path, ref)
            if target is None:
                continue
            if target.startswith('..') or not served(target, files):
                missing.setdefault(target, set()).add(path)
    return missing


# --- Kokoaminen ---------------------------------------------------------------------------------------

def choose_profile(arg):
    if arg:
        return arg
    if os.environ.get('CF_PAGES') == '1':
        branch = os.environ.get('CF_PAGES_BRANCH')
        if not branch:
            raise JulkaisuVirhe('CF_PAGES=1, mutta CF_PAGES_BRANCH puuttuu: profiilia ei voi päätellä.')
        production = os.environ.get('JULKAISU_TUOTANTOHAARA', 'main')
        return 'tuotanto' if branch == production else 'esikatselu'
    raise JulkaisuVirhe('Anna --profiili tuotanto tai --profiili esikatselu (CF_PAGES ei ole asetettu).')


def check_output(output, root):
    output = Path(output).resolve()
    root = Path(root).resolve()
    if output == root or output in root.parents:
        raise JulkaisuVirhe(f'Tuloshakemisto {output} ei voi olla repon juuri tai sen yläpuolella.')
    if root in output.parents:
        rel = output.relative_to(root).as_posix()
        if '/' in rel:
            raise JulkaisuVirhe(f'Repon sisäisen tuloshakemiston on oltava suoraan juuressa (esim. dist), ei {rel}.')
        tracked = git('ls-files', '--', rel, cwd=root).strip()
        ignored = subprocess.run(['/usr/bin/git', 'check-ignore', '-q', rel + '/'], env=git_ymparisto(), cwd=root).returncode == 0
        if tracked or not ignored:
            raise JulkaisuVirhe(f'Tuloshakemiston {rel}/ on oltava .gitignoressa eikä se saa sisältää Gitin tiedostoja.')
    if output.exists() or output.is_symlink():
        raise JulkaisuVirhe(f'Tuloshakemisto on jo olemassa: {output}')
    return output


def compare_manifest(expected, manifest):
    """Vertailu ennen kuin tulos julkaistaan hakemistoksi."""
    for key in ('tiedostot', 'functions'):
        if expected.get(key) != manifest[key]:
            a, b = set(expected.get(key) or {}), set(manifest[key])
            changed = sorted(p for p in a & b if expected[key][p] != manifest[key][p])
            raise JulkaisuVirhe(f'Manifestin {key} eroaa vertailusta: vain vertailussa {sorted(a - b)[:5]}, '
                                f'vain uudessa {sorted(b - a)[:5]}, muuttuneet {changed[:5]}')


def build(source, profile, output, expected=None, manifest_copy=None):
    config = load_config(source)
    selected, errors = select(source, config, profile)
    if errors:
        raise JulkaisuVirhe('\n'.join(errors))
    functions = collect_functions(source)
    data = source.read_many(selected)
    if set(data) != set(selected):
        raise JulkaisuVirhe('Lähteestä luetut polut eivät vastaa valintaa: '
                            + ', '.join(sorted(set(selected) ^ set(data))))
    too_big = [p for p, b in data.items() if len(b) > MAX_FILE_BYTES]
    if too_big:
        raise JulkaisuVirhe('Yli 25 MiB:n tiedostot: ' + ', '.join(too_big))
    missing = check_references(data, functions)
    if missing:
        lines = [f'{target} <- {", ".join(sorted(pages)[:3])}' for target, pages in sorted(missing.items())]
        raise JulkaisuVirhe('Julkaisualueelta puuttuvat viitatut kohteet:\n' + '\n'.join(lines))
    if profile == 'tuotanto':
        leaks = sorted(p for p, b in data.items() if p.endswith('.html')
                       and any(name.encode() in b for name in config['vain_esikatselu']))
        if leaks:
            raise JulkaisuVirhe('Tuotantosivut viittaavat vain esikatseluun kuuluvaan sivuun: ' + ', '.join(leaks))
    if MANIFEST in data:
        raise JulkaisuVirhe(f'{MANIFEST} on varattu manifestille.')
    manifest = {
        'versio': 2,
        'profiili': profile,
        'commit': source.commit,
        'tiedostoja': len(data),
        'tavuja': sum(len(b) for b in data.values()),
        'tiedostot': {p: {'sha256': hashlib.sha256(b).hexdigest(), 'git': blob_sha1(b), 'koko': len(b)}
                      for p, b in sorted(data.items())},
        'functions': functions,
    }
    if expected is not None:
        compare_manifest(expected, manifest)
    text = (json.dumps(manifest, ensure_ascii=False, indent=1, sort_keys=True) + '\n').encode('utf-8')
    output.parent.mkdir(parents=True, exist_ok=True)
    staged = Path(tempfile.mkdtemp(prefix='.julkaisu-', dir=output.parent))
    copy_tmp = None
    try:
        for path, content in data.items():
            target = staged / path
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open('xb') as handle:
                handle.write(content)
        (staged / MANIFEST).write_bytes(text)
        written = {p.relative_to(staged).as_posix() for p in staged.rglob('*') if p.is_file()}
        if written != set(data) | {MANIFEST}:
            raise JulkaisuVirhe('Kirjoitetut tiedostot eivät vastaa manifestia.')
        if manifest_copy:
            copy_tmp = Path(str(manifest_copy) + '.kesken')
            copy_tmp.write_bytes(text)
        # Viimeinen askel: hyväksytty tulos ilmestyy vasta tässä, kokonaisena.
        staged.rename(output)
    except BaseException:
        shutil.rmtree(staged, ignore_errors=True)
        if copy_tmp:
            copy_tmp.unlink(missing_ok=True)
        raise
    if copy_tmp:
        try:
            os.replace(copy_tmp, manifest_copy)
        except BaseException:
            shutil.rmtree(output, ignore_errors=True)
            raise
    return manifest, text


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--revision', help='Kokoa nimetty commit Gitistä (paikallinen kuivaharjoitus)')
    parser.add_argument('--profiili', choices=PROFILES, help='Pakollinen Pagesin ulkopuolella')
    parser.add_argument('--tulos', help='Uusi tuloshakemisto (Pagesissa oletus dist)')
    parser.add_argument('--manifesti', help='Kirjoita manifestin kopio myös tähän tiedostoon')
    parser.add_argument('--vertaa', help='Hylkää, jos tiedostot tai Functions eroavat tästä manifestista')
    args = parser.parse_args(argv)
    root = REPO
    try:
        profile = choose_profile(args.profiili)
        on_pages = os.environ.get('CF_PAGES') == '1'
        output_arg = args.tulos or ('dist' if on_pages else None)
        if not output_arg:
            raise JulkaisuVirhe('Anna --tulos (Pagesin ulkopuolella).')
        output_path = Path(output_arg) if Path(output_arg).is_absolute() else root / output_arg
        expected = json.loads(Path(args.vertaa).read_text(encoding='utf-8')) if args.vertaa else None
        source = GitSource(args.revision, root) if args.revision else WorktreeSource(root)
        output = check_output(output_path, root)
        manifest, text = build(source, profile, output, expected, args.manifesti)
    except (JulkaisuVirhe, subprocess.CalledProcessError, json.JSONDecodeError, OSError) as error:
        print(f'JULKAISUALUE HYLÄTTY: {error}', file=sys.stderr)
        return 1
    digest = hashlib.sha256(text).hexdigest()
    print(f'Julkaisualue: profiili {profile}, lähde {source.kuvaus}')
    print(f'{manifest["tiedostoja"]} tiedostoa, {manifest["tavuja"]} tavua -> {output}')
    for path, meta in manifest['functions'].items():
        print(f'Function {meta["reitti"]}: {path} sha256 {meta["sha256"]}')
    print(f'{MANIFEST} sha256 {digest}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
