#!/usr/bin/env python3
"""Kokoaa julkisen sivuston rajatun julkaisualueen ja sen SHA-256-manifestin (#225 L1).

Cloudflare Pages -buildissa (CF_PAGES=1) komento ajetaan ilman argumentteja repon juuresta:

    python3 tools/julkaisu/kokoa-julkaisu.py

Tällöin profiili valitaan haarasta (CF_PAGES_BRANCH == JULKAISU_TUOTANTOHAARA, oletus main ->
tuotanto, muut -> esikatselu), lähteenä on kloonattu työpuu ja tulos kirjoitetaan hakemistoon
dist/. Paikallinen kuivaharjoitus kokoaa nimetyn Git-commitin:

    python3 tools/julkaisu/kokoa-julkaisu.py --revision <commit> --profiili tuotanto --tulos /tmp/julkaisu

Kokoaminen epäonnistuu (exit 1) ennen kuin yhtään tiedostoa ilmestyy tulokseen, jos jokin tarkistus
ei läpäise. Pagesissa epäonnistunut build ei korvaa voimassa olevaa julkaisua.

Julkaistaan vain Gitiin committoituja tiedostoja hakemistosääntöjen ja tools/julkaisu/julkaisualue.json:n
mukaan. Pages Functions käännetään repon juuren functions/-hakemistosta, joten sitä ei kopioida
julkaisualueelle. Lisäksi tulokseen kirjoitetaan julkaisu-manifesti.json.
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
from urllib.parse import unquote, urlsplit

REPO = Path(__file__).resolve().parents[2]
CONFIG = 'tools/julkaisu/julkaisualue.json'
MANIFEST = 'julkaisu-manifesti.json'
PROFILES = ('tuotanto', 'esikatselu')
ASSET_TYPES = {'.css', '.js', '.svg', '.png', '.jpg', '.webp'}
AUDIO_TYPES = {'.mp3', '.m4a', '.ogg', '.wav'}
IMAGE_TYPES = {'.svg', '.png', '.jpg', '.webp'}
# Puolustus syvyyssuunnassa: näitä ei julkaista, vaikka jokin sääntö muuttuisi virheellisesti.
FORBIDDEN_SUFFIXES = {'.map', '.ts', '.tsx', '.py', '.mjs', '.cjs', '.json', '.yml', '.yaml', '.sh', '.patch', '.fixture'}
FORBIDDEN_TOP = {'docs', 'tests', 'tools', 'auditoinnit', 'reviews', 'functions', 'node_modules', 'harjoittelija',
                 'riffikaiku', 'ensikeikka', 'dist'}
MAX_FILE_BYTES = 25 * 1024 * 1024   # Pagesin yksittäisen tiedoston raja 25 MiB
MAX_FILES = 19000                   # Ilmaisen tason raja 20 000, jätetään marginaali
SAFE_NAME = re.compile(r'^[A-Za-z0-9._-]+$')


class JulkaisuVirhe(Exception):
    """Tarkistus ei läpäissyt; mitään ei julkaista."""


def git(*args, cwd=REPO, check=True):
    return subprocess.run(['git', *args], cwd=cwd, check=check, capture_output=True).stdout


def git_available(root):
    try:
        out = subprocess.run(['git', 'rev-parse', '--show-toplevel'], cwd=root, capture_output=True, text=True)
    except FileNotFoundError:
        return False
    return out.returncode == 0 and Path(out.stdout.strip()).resolve() == Path(root).resolve()


def blob_sha1(data):
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


# --- Lähteet ----------------------------------------------------------------------------------------

class GitSource:
    """Nimetty commit Gitin objekteista. Työpuuta ei lueta."""

    def __init__(self, revision, root=REPO):
        self.root = root
        self.commit = git('rev-parse', '--verify', '--end-of-options', revision + '^{commit}', cwd=root).decode().strip()
        self.kuvaus = f'git {self.commit}'
        self.entries = {}
        for entry in git('ls-tree', '-r', '-z', '--full-tree', self.commit, cwd=root).split(b'\0'):
            if not entry:
                continue
            meta, raw = entry.split(b'\t', 1)
            mode, kind, sha = meta.decode().split()
            self.entries[raw.decode('utf-8')] = (mode, kind, sha)
        self._data = None

    def read(self, path):
        return git('cat-file', 'blob', f'{self.commit}:{path}', cwd=self.root)

    def read_many(self, paths):
        """Lukee valitut tiedostot yhdellä git archive -ajolla."""
        if not paths:
            return {}
        out = subprocess.run(['git', 'archive', '--format=tar', self.commit, '--', *sorted(paths)],
                             cwd=self.root, check=True, capture_output=True).stdout
        data = {}
        with tarfile.open(fileobj=io.BytesIO(out), mode='r:') as archive:
            for member in archive:
                if member.isfile():
                    data[member.name] = archive.extractfile(member).read()
        return data


class WorktreeSource:
    """Kloonattu työpuu (Pages-build). Julkaistaan vain HEADiin committoituja tiedostoja, ja niiden
    tavujen on vastattava committia. Ilman Gitiä luetaan tiedostojärjestelmä, ellei Gitiä vaadita."""

    def __init__(self, root, output, require_git):
        self.root = Path(root).resolve()
        self.output = Path(output).resolve()
        self.entries = {}
        self.has_git = git_available(self.root)
        expected = os.environ.get('CF_PAGES_COMMIT_SHA')
        if self.has_git:
            self.commit = git('rev-parse', 'HEAD', cwd=self.root).decode().strip()
            if expected and expected != self.commit:
                raise JulkaisuVirhe(f'CF_PAGES_COMMIT_SHA {expected} ei vastaa työpuun HEADia {self.commit}.')
            for entry in git('ls-tree', '-r', '-z', '--full-tree', 'HEAD', cwd=self.root).split(b'\0'):
                if not entry:
                    continue
                meta, raw = entry.split(b'\t', 1)
                mode, kind, sha = meta.decode().split()
                self.entries[raw.decode('utf-8')] = (mode, kind, sha)
            self.kuvaus = f'työpuu, HEAD {self.commit}'
        else:
            if require_git:
                raise JulkaisuVirhe('Gitiä ei löytynyt, mutta JULKAISU_VAADI_GIT=1.')
            if not expected:
                raise JulkaisuVirhe('Ilman Gitiä commit on annettava ympäristömuuttujassa CF_PAGES_COMMIT_SHA.')
            self.commit = expected
            self.kuvaus = f'tiedostojärjestelmä, CF_PAGES_COMMIT_SHA {expected}'
            for path in sorted(self.root.rglob('*')):
                rel = path.relative_to(self.root)
                if rel.parts[0] == '.git' or path == self.output or self.output in path.parents:
                    continue
                if path.is_symlink():
                    self.entries[rel.as_posix()] = ('120000', 'blob', None)
                elif path.is_file():
                    self.entries[rel.as_posix()] = ('100644', 'blob', None)

    def read(self, path):
        data = (self.root / path).read_bytes()
        mode, kind, sha = self.entries[path]
        if sha is not None and blob_sha1(data) != sha:
            raise JulkaisuVirhe(f'{path}: työpuun tavut eivät vastaa commitia {self.commit} (muuttiko build tiedostoa?).')
        return data

    def read_many(self, paths):
        return {path: self.read(path) for path in paths}


# --- Säännöt ------------------------------------------------------------------------------------------

def load_config(source):
    if CONFIG not in source.entries:
        raise JulkaisuVirhe(f'{CONFIG} puuttuu lähteestä.')
    config = json.loads(source.read(CONFIG).decode('utf-8'))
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


def select(source, config, profile):
    listed = set(config['juuritiedostot']) | set(config['lisenssit'])
    preview_only = set(config['vain_esikatselu'])
    errors = []
    selected = []
    for path, (mode, kind, _sha) in sorted(source.entries.items()):
        parts = PurePosixPath(path).parts
        if kind != 'blob':
            continue  # alimoduulit eivät kuulu julkaisuun
        is_root_html = len(parts) == 1 and path.endswith('.html')
        if path in preview_only:
            if profile == 'tuotanto':
                errors.append(f'{path}: merkitty vain esikatseluun, mutta tuotantoprofiilin lähteessä se on mukana.')
                continue
            include = True
        elif path in listed:
            include = True
        elif is_root_html:
            errors.append(f'{path}: juuren HTML-sivu puuttuu {CONFIG}:n luettelosta. Lisää se tai poista sivu.')
            continue
        else:
            include = len(parts) > 1 and directory_rule(path)
        if not include:
            continue
        if mode not in ('100644', '100755'):
            errors.append(f'{path}: ei tavallinen tiedosto (tila {mode}).')
            continue
        if any(part.startswith('.') for part in parts) or not all(SAFE_NAME.match(part) for part in parts):
            errors.append(f'{path}: kielletty tai turvaton polun osa.')
            continue
        suffix = PurePosixPath(path).suffix.lower()
        if path not in listed and path not in preview_only and (suffix in FORBIDDEN_SUFFIXES or parts[0] in FORBIDDEN_TOP):
            errors.append(f'{path}: kielletty tiedostotyyppi tai hakemisto.')
            continue
        if suffix == '.md' and path not in config['lisenssit']:
            errors.append(f'{path}: Markdown julkaistaan vain lisenssiluettelon kautta.')
            continue
        selected.append(path)
    present = set(selected)
    for path in sorted(listed - present):
        if path not in source.entries:
            errors.append(f'{path}: luettelossa, mutta puuttuu lähteestä.')
    if len(selected) > MAX_FILES:
        errors.append(f'Julkaisualueella {len(selected)} tiedostoa, raja {MAX_FILES}.')
    return selected, errors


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


def check_references(data):
    files = set(data)
    missing = {}
    for path, content in data.items():
        suffix = PurePosixPath(path).suffix.lower()
        if suffix not in ('.html', '.css', '.js'):
            continue
        text = content.decode('utf-8', errors='replace')
        refs = []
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
            if target is None or target.startswith('..'):
                if target is not None:
                    missing.setdefault(target, set()).add(path)
                continue
            if not served(target, files):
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


def check_output(output, root, git_ok):
    output = Path(output).resolve()
    root = Path(root).resolve()
    if output == root or output in root.parents:
        raise JulkaisuVirhe(f'Tuloshakemisto {output} ei voi olla repon juuri tai sen yläpuolella.')
    if root in output.parents:
        rel = output.relative_to(root).as_posix()
        if '/' in rel:
            raise JulkaisuVirhe(f'Repon sisäisen tuloshakemiston on oltava suoraan juuressa (esim. dist), ei {rel}.')
        if git_ok:
            tracked = git('ls-files', '--', rel, cwd=root).strip()
            ignored = subprocess.run(['git', 'check-ignore', '-q', rel + '/'], cwd=root).returncode == 0
            if tracked or not ignored:
                raise JulkaisuVirhe(f'Tuloshakemiston {rel}/ on oltava .gitignoressa eikä se saa sisältää Gitin tiedostoja.')
        elif rel != 'dist':
            raise JulkaisuVirhe('Ilman Gitiä repon sisäinen tuloshakemisto voi olla vain dist.')
    if output.exists():
        raise JulkaisuVirhe(f'Tuloshakemisto on jo olemassa: {output}')
    return output


def build(source, profile, output):
    config = load_config(source)
    selected, errors = select(source, config, profile)
    if errors:
        raise JulkaisuVirhe('\n'.join(errors))
    data = source.read_many(selected)
    if set(data) != set(selected):
        raise JulkaisuVirhe('Lähteestä luetut polut eivät vastaa valintaa: '
                            + ', '.join(sorted(set(selected) ^ set(data))))
    too_big = [p for p, b in data.items() if len(b) > MAX_FILE_BYTES]
    if too_big:
        raise JulkaisuVirhe('Yli 25 MiB:n tiedostot: ' + ', '.join(too_big))
    missing = check_references(data)
    if missing:
        lines = [f'{target} <- {", ".join(sorted(pages)[:3])}' for target, pages in sorted(missing.items())]
        raise JulkaisuVirhe('Julkaisualueelta puuttuvat viitatut kohteet:\n' + '\n'.join(lines))
    if profile == 'tuotanto':
        leaks = sorted(p for p, b in data.items() if p.endswith('.html')
                       and any(name.encode() in b for name in config['vain_esikatselu']))
        if leaks:
            raise JulkaisuVirhe('Tuotantosivut viittaavat vain esikatseluun kuuluvaan sivuun: ' + ', '.join(leaks))
    manifest = {
        'versio': 1,
        'profiili': profile,
        'commit': source.commit,
        'tiedostoja': len(data),
        'tavuja': sum(len(b) for b in data.values()),
        'tiedostot': {p: {'sha256': hashlib.sha256(b).hexdigest(), 'git': blob_sha1(b), 'koko': len(b)}
                      for p, b in sorted(data.items())},
    }
    if MANIFEST in data:
        raise JulkaisuVirhe(f'{MANIFEST} on varattu manifestille.')
    text = (json.dumps(manifest, ensure_ascii=False, indent=1, sort_keys=True) + '\n').encode('utf-8')
    output.parent.mkdir(parents=True, exist_ok=True)
    staged = Path(tempfile.mkdtemp(prefix='.julkaisu-', dir=output.parent))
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
        staged.rename(output)
    except BaseException:
        shutil.rmtree(staged, ignore_errors=True)
        raise
    return manifest, text


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--revision', help='Kokoa nimetty commit Gitistä (paikallinen kuivaharjoitus)')
    parser.add_argument('--profiili', choices=PROFILES, help='Pakollinen Pagesin ulkopuolella')
    parser.add_argument('--tulos', help='Uusi tuloshakemisto (Pagesissa oletus dist)')
    parser.add_argument('--manifesti', help='Kirjoita manifestin kopio myös tähän tiedostoon')
    parser.add_argument('--vertaa', help='Epäonnistu, jos tiedostoluettelo eroaa tästä manifestista')
    parser.add_argument('--repo', default=str(REPO), help=argparse.SUPPRESS)
    args = parser.parse_args(argv)
    root = Path(args.repo).resolve()
    try:
        profile = choose_profile(args.profiili)
        on_pages = os.environ.get('CF_PAGES') == '1'
        output_arg = args.tulos or ('dist' if on_pages else None)
        if not output_arg:
            raise JulkaisuVirhe('Anna --tulos (Pagesin ulkopuolella).')
        output_path = Path(output_arg) if Path(output_arg).is_absolute() else root / output_arg
        if args.revision:
            source = GitSource(args.revision, root)
        else:
            source = WorktreeSource(root, output_path, os.environ.get('JULKAISU_VAADI_GIT') == '1')
        output = check_output(output_path, root, git_available(root))
        manifest, text = build(source, profile, output)
        if args.manifesti:
            Path(args.manifesti).write_bytes(text)
        if args.vertaa:
            expected = json.loads(Path(args.vertaa).read_text(encoding='utf-8'))
            if expected.get('tiedostot') != manifest['tiedostot']:
                a, b = set(expected.get('tiedostot', {})), set(manifest['tiedostot'])
                changed = sorted(p for p in a & b if expected['tiedostot'][p] != manifest['tiedostot'][p])
                raise JulkaisuVirhe(f'Manifesti eroaa vertailusta: vain vertailussa {sorted(a - b)[:5]}, '
                                    f'vain uudessa {sorted(b - a)[:5]}, muuttuneet {changed[:5]}')
    except (JulkaisuVirhe, subprocess.CalledProcessError, json.JSONDecodeError) as error:
        print(f'JULKAISUALUE HYLÄTTY: {error}', file=sys.stderr)
        return 1
    digest = hashlib.sha256(text).hexdigest()
    print(f'Julkaisualue: profiili {profile}, lähde {source.kuvaus}')
    print(f'{manifest["tiedostoja"]} tiedostoa, {manifest["tavuja"]} tavua -> {output}')
    print(f'{MANIFEST} sha256 {digest}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
