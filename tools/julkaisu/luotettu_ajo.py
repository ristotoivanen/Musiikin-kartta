#!/usr/bin/env python3
"""#225 L1.5: omistajan julkaisuajon luottamusketju.

Moduuli kokoaa julkaise-hallitusti.py:n ja valvo-pr.py:n yhteiset tarkistukset. Se ei tuo muita
julkaisuportin moduuleja.

  R1  Wrangler ajetaan omistajan yksityisessä 0700-hakemistossa. Työhakemistossa ja sen ylähakemistoissa
      ei saa olla Wranglerin asetus- tai ohjaustiedostoja, eikä työhakemistossa .env-tiedostoja.
      Wrangler saa vain tämän moduulin kokoaman minimiympäristön.
  R2  Wrangler-asennus varmennetaan luotettuun Git-versioon kiinnitettyä lukkotiedostoa, tiedostotiivisteitä
      ja alustakohtaista asennustiivistettä vasten. Node.js:n polku, versio ja tiiviste kirjataan raporttiin.
  R3  Työkalu käynnistetään eristettynä (python3 -I), ja tavukoodin välimuisti ohjataan väliaikaiseen
      hakemistoon. Käynnistystarkistus on kirjoitettu suoraan omistajan skripteihin, koska tätä moduulia
      ei saa ladata ennen välimuistin siirtoa. Aliprosessit saavat saman välimuistin ja puhdistetun ympäristön.
  R4  Git ajetaan ilman järjestelmän, käyttäjän ja ympäristön asetuksia. Luotetun kloonin paikalliset
      asetukset rajataan sallittuihin avaimiin. Elävä main luetaan Git-protokollalla ja GitHubin
      REST-rajapinnasta, ja molempien on vastattava ehdokasta.

Synteettiset testit korvaavat verkkokutsut prosessin sisällä (urllib-käsittelijä ja elava_viite_git).
Tuotantopolussa ei ole ohitusvalitsinta, ympäristömuuttujaa eikä asetustiedostoa.
"""

import atexit
import base64
import hashlib
import http.client
import json
import os
import platform
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
from pathlib import Path

HEX40 = re.compile(r'^[0-9a-f]{40}$')
HEX64 = re.compile(r'^[0-9a-f]{64}$')
UA = 'musiikin-kartta-julkaisuportti/1'
MIB = 1024 * 1024

# --- ympäristö ---------------------------------------------------------------------------------------

# Git, Python, Node.js ja Wrangler lukevat nämä kirjainkoon mukaan (POSIX). Esimerkiksi GitHub Actionsin
# pythonLocation ei ohjaa Pythonia, joten sitä ei hylätä.
KIELLETYT_ETULIITTEET = ('GIT_', 'PYTHON', 'NODE_', 'COREPACK_', 'WRANGLER_', 'MINIFLARE_', 'CF_', 'CLOUDFLARE_',
                         'DYLD_', 'LD_', 'SSL_CERT_', 'OPENSSL_')
# npm ja välityspalvelinmuuttujat luetaan kirjainkoosta riippumatta.
KIELLETYT_ETULIITTEET_KOOSTA_RIIPPUMATTA = ('NPM_CONFIG_',)
KIELLETYT = {'HTTP_PROXY', 'HTTPS_PROXY', 'ALL_PROXY', 'NO_PROXY', 'REQUESTS_CA_BUNDLE', 'CURL_CA_BUNDLE',
             'BASH_ENV', 'ENV'}
SALLITUT_TUNNISTEET = {'CLOUDFLARE_API_TOKEN', 'JULKAISU_GITHUB_TOKEN'}


class Keskeytys(Exception):
    pass


def kielletyt_muuttujat(environ=None):
    """Palauttaa vain muuttujien nimet. Arvoja ei koskaan tulosteta."""
    environ = os.environ if environ is None else environ
    return sorted(name for name in environ if name not in SALLITUT_TUNNISTEET and (
        name.startswith(KIELLETYT_ETULIITTEET) or name.upper() in KIELLETYT
        or name.upper().startswith(KIELLETYT_ETULIITTEET_KOOSTA_RIIPPUMATTA)))


def tarkista_ymparisto(environ=None):
    names = kielletyt_muuttujat(environ)
    if names:
        raise Keskeytys('ympäristössä on julkaisuajoa ohjaavia muuttujia: ' + ', '.join(names)
                        + '. Poista ne ja käynnistä uudelleen.')


_VALIMUISTI = []


def valimuisti():
    """R3: tavukoodin välimuisti. Käynnistys asettaa sys.pycache_prefixin, muuten luodaan tyhjä hakemisto."""
    if sys.pycache_prefix:
        return sys.pycache_prefix
    if not _VALIMUISTI:
        path = tempfile.mkdtemp(prefix='julkaisu-pycache-')
        atexit.register(shutil.rmtree, path, True)
        _VALIMUISTI.append(path)
    return _VALIMUISTI[0]


GIT_PAKOTETUT = (('core.useReplaceRefs', 'false'), ('core.commitGraph', 'false'),
                 ('core.attributesFile', os.devnull), ('core.hooksPath', os.devnull), ('core.fsmonitor', 'false'),
                 ('protocol.allow', 'never'), ('protocol.https.allow', 'always'))


def git_ymparisto(environ=None, lisa=()):
    """R4: Git ilman järjestelmän, käyttäjän ja ympäristön asetuksia."""
    environ = os.environ if environ is None else environ
    # L1.6/P3: Git, kokoaja ja L6/L11 eivät tarvitse Cloudflare- tai GitHub-tunnisteita. Tunniste annetaan
    # tarvittaessa vain asetuksena (http.extraheader) tai Wranglerin omaan ympäristöön.
    env = {key: value for key, value in environ.items()
           if not key.upper().startswith('GIT_') and key.upper() not in SALLITUT_TUNNISTEET}
    asetukset = (*GIT_PAKOTETUT, *lisa)
    env.update(GIT_NO_REPLACE_OBJECTS='1', GIT_CONFIG_NOSYSTEM='1', GIT_CONFIG_GLOBAL=os.devnull, GIT_TERMINAL_PROMPT='0',
               GIT_CONFIG_COUNT=str(len(asetukset)))
    for index, (key, value) in enumerate(asetukset):
        env[f'GIT_CONFIG_KEY_{index}'] = key
        env[f'GIT_CONFIG_VALUE_{index}'] = value
    return env


def python_ymparisto(environ=None, poista=()):
    """R3: aliprosessin ympäristö. PYTHON*-muuttujat korvataan, tunnisteet poistetaan pyydettäessä."""
    env = {key: value for key, value in git_ymparisto(environ).items()
           if not key.upper().startswith('PYTHON') and key not in poista}
    env.update(PYTHONPYCACHEPREFIX=valimuisti(), PYTHONDONTWRITEBYTECODE='1', PYTHONNOUSERSITE='1')
    return env


def python_komento(script, *args):
    """R3: aliprosessi eristettynä. Skriptit, jotka tuovat sisarmoduuleja, lisäävät hakemistonsa itse."""
    return [sys.executable, '-I', '-B', '-X', f'pycache_prefix={valimuisti()}', '-S', str(script), *map(str, args)]


def aja_git(repo, *args, check=True):
    result = subprocess.run(['/usr/bin/git', *args], cwd=repo, capture_output=True, env=git_ymparisto())
    if check and result.returncode:
        raise Keskeytys(f'git {args[0]} epäonnistui (exit {result.returncode})')
    return result


# --- R3/R4: luotettu klooni --------------------------------------------------------------------------

SALLITUT_ASETUKSET = (
    re.compile(r'core\.(repositoryformatversion|filemode|bare|logallrefupdates|ignorecase|precomposeunicode|symlinks)'),
    re.compile(r'remote\.[^\n]+\.(url|fetch)'),
    re.compile(r'branch\.[^\n]+\.(remote|merge)'),
    re.compile(r'user\.(name|email)'),
    re.compile(r'extensions\.(objectformat|worktreeconfig)'),
    re.compile(r'remote\.[^\n]+\.tagopt'),
    re.compile(r'gc\.auto'),  # actions/checkout asettaa gc.auto=0
)


def tarkista_git_asetukset(repo):
    """R4: luotetun kloonin paikallisissa asetuksissa ei saa olla URL-uudelleenkirjoituksia tai suodattimia."""
    raw = aja_git(repo, 'config', '--list', '--show-scope', '--name-only', '-z').stdout.decode('utf-8', 'replace')
    items = raw.split('\0')
    vierat = sorted({name for scope, name in zip(items[::2], items[1::2])
                     if scope != 'command' and not any(rule.fullmatch(name) for rule in SALLITUT_ASETUKSET)})
    if vierat:
        raise Keskeytys('luotetun kloonin Git-asetuksissa on sallimattomia avaimia: ' + ', '.join(vierat)
                        + '. Käytä tuoretta kloonia.')

    common = Path(aja_git(repo, 'rev-parse', '--path-format=absolute', '--git-common-dir').stdout.decode().strip())
    if (aja_git(repo, 'for-each-ref', '--format=%(refname)', 'refs/replace').stdout
            or any(os.path.lexists(common / p) for p in ('objects/info/alternates', 'info/grafts', 'shallow'))):
        raise Keskeytys('luotettu klooni vaatii koko historian ilman korvausviitteitä, graftseja tai alternates-tiedostoja')


def tarkista_tyokalut(repo, luotettu):
    """Vertaa kaikki työkalut suoraan puun blobeihin indeksin tilasta riippumatta."""
    root = Path(repo).resolve()
    flags = aja_git(root, 'ls-files', '-v', '-z').stdout.split(b'\0')
    if any(row and not row.startswith(b'H ') for row in flags):
        raise Keskeytys('luotetun kloonin indeksissä on piilotettuja tai poikkeavia tiedostoja')
    rows = aja_git(root, 'ls-tree', '-r', '-z', luotettu, '--', 'tools/julkaisu/').stdout
    if not rows:
        raise Keskeytys('luotettu työkalupuu puuttuu')
    for row in rows.rstrip(b'\0').split(b'\0'):
        meta, name = row.split(b'\t', 1)
        mode, kind, oid = meta.split()
        path = root / name.decode()
        if (kind != b'blob' or mode not in (b'100644', b'100755') or path.resolve() != path
                or not path.is_file() or path.is_symlink()):
            raise Keskeytys(f'luotetun työkalun polku ei täsmää: {name!r}')
        data = path.read_bytes()
        if hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest().encode() != oid:
            raise Keskeytys(f'luotetun työkalun sisältö poikkeaa Git-puusta: {name!r}')
    # Päätös kiinnittää tämän tiivisteen. Itse päätös varmennetaan erikseen.
    code = [row for row in rows.split(b'\0') if not row.endswith(b'\ttools/julkaisu/julkaisupaatos.json')]
    return hashlib.sha256(b'\0'.join(code)).hexdigest()


def tarkista_puhdas(repo):
    """R3: tuore checkout. Myös ignoroidut tiedostot, kuten __pycache__, hylkäävät ajon."""
    tarkista_tyokalut(repo, 'HEAD')
    status = aja_git(repo, 'status', '--porcelain=v1', '-z', '--ignored', '--untracked-files=all').stdout
    if status:
        maara = status.count(b'\0')
        raise Keskeytys(f'luotetussa työpuussa on {maara} muutettua, seuraamatonta tai ignoroitua tiedostoa')


# --- HTTP --------------------------------------------------------------------------------------------

class EiUudelleenohjausta(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        fp.close()
        raise Keskeytys('varmennusosoite ohjautui uudelleen')


def hae_json(url, headers, raja=8 * MIB):
    return hae_tavut(url, headers, raja, 'application/json')


def hae_tavut(url, headers, raja, mime):
    """R7/R10/R11: ei uudelleenohjauksia eikä välityspalvelimia, JSON-sisältötyyppi ja kokoraja."""
    request = urllib.request.Request(url, headers={**headers, 'Cache-Control': 'no-cache'})
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), EiUudelleenohjausta())
    try:
        with opener.open(request, timeout=30) as reply:
            if reply.geturl() != url:
                raise Keskeytys('varmennusosoite ohjautui uudelleen')
            if reply.headers.get_content_type() != mime:
                raise Keskeytys(f'varmennusvastauksen Content-Type ei ole {mime}')
            data = reply.read(raja + 1)
    except urllib.error.HTTPError as error:
        error.close()
        raise Keskeytys(f'varmennuspyyntö epäonnistui: HTTP Error {error.code}') from None
    except (urllib.error.URLError, http.client.HTTPException, OSError) as error:
        raise Keskeytys(f'varmennuspyyntö epäonnistui: {type(error).__name__}') from None
    if len(data) > raja:
        raise Keskeytys('varmennusvastaus ylittää kokorajan')
    return data


def yksikasitteinen(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('JSON-kaksoisavain')
        result[key] = value
    return result


def lue_json(data, kuvaus):
    try:
        return json.loads(data, object_pairs_hook=yksikasitteinen)
    except (UnicodeDecodeError, ValueError):
        raise Keskeytys(f'{kuvaus} ei ole kelvollista JSONia') from None


def kentta(data, *polku, tyyppi):
    """R7: API-kenttien tyyppitarkistus. Puuttuva tai väärä kenttä on Keskeytys, ei traceback."""
    value = data
    for key in polku:
        if not isinstance(value, dict) or key not in value:
            raise Keskeytys(f'API-vastauksesta puuttuu {".".join(map(str, polku))}')
        value = value[key]
    if not isinstance(value, tyyppi) or (tyyppi in (int, str) and isinstance(value, bool)):
        raise Keskeytys(f'API-kenttä {".".join(map(str, polku))} on väärää tyyppiä')
    return value


# --- R4: elävä main ----------------------------------------------------------------------------------

def _basic(token):
    return base64.b64encode(f'x-access-token:{token}'.encode()).decode()


def elava_viite_git(repo, ref, token=None):
    """Lukee GitHubin viitteen Git-protokollalla."""
    return ls_remote(f'https://github.com/{repo}.git', ref, token)


def ls_remote(url, ref, token=None):
    """Lukee viitteen tyhjästä Git-hakemistosta ilman käyttäjän ja järjestelmän asetuksia (R4)."""
    lisa = [('http.followRedirects', 'false'), ('credential.helper', '')]
    if token:
        lisa.append(('http.https://github.com/.extraheader', f'AUTHORIZATION: basic {_basic(token)}'))
    with tempfile.TemporaryDirectory(prefix='elava-viite-') as tmp:
        gitdir = Path(tmp) / 'tyhja.git'
        env = git_ymparisto(lisa=lisa)
        init = subprocess.run(['/usr/bin/git', 'init', '-q', '--bare', str(gitdir)], capture_output=True, env=env, cwd=tmp)
        if init.returncode:
            raise Keskeytys('tyhjän Git-hakemiston luonti epäonnistui')
        result = subprocess.run(['/usr/bin/git', '--git-dir', str(gitdir), 'ls-remote', '--exit-code', '--refs', url, ref],
                                capture_output=True, env=env, cwd=tmp, timeout=90)
    if result.returncode:
        raise Keskeytys(f'GitHubin Git-viitteen luku epäonnistui (exit {result.returncode})')
    lines = result.stdout.decode().splitlines()
    if len(lines) != 1 or not lines[0].endswith('\t' + ref) or not HEX40.match(lines[0].split('\t')[0]):
        raise Keskeytys('GitHubin Git-viite ei ole yksiselitteinen')
    return lines[0].split('\t')[0]


def elava_viite_rest(repo, haara, token=None):
    headers = {'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': UA}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    data = lue_json(hae_json(f'https://api.github.com/repos/{repo}/git/ref/heads/{haara}', headers, raja=MIB),
                    'GitHubin REST-viite')
    sha = kentta(data, 'object', 'sha', tyyppi=str)
    if (kentta(data, 'ref', tyyppi=str) != f'refs/heads/{haara}' or kentta(data, 'object', 'type', tyyppi=str) != 'commit'
            or not HEX40.match(sha)):
        raise Keskeytys('GitHubin REST-viite ei ole haaran commit')
    return sha


def varmista_elava_main(repo, odotettu, token=None):
    """R4: kaksi riippumatonta lähdettä. Kumpikin estää julkaisun, jos main ei ole ehdokas."""
    lahteet = {'Git': elava_viite_git(repo, 'refs/heads/main', token), 'REST': elava_viite_rest(repo, 'main', token)}
    vaarat = [name for name, sha in lahteet.items() if sha != odotettu]
    if vaarat:
        raise Keskeytys('todellinen main-HEAD ei vastaa ehdokasta: ' + ', '.join(vaarat))


# --- R1: yksityinen työhakemisto ja Wranglerin asetushaku ---------------------------------------------

WRANGLER_ASETUKSET = ('wrangler.toml', 'wrangler.json', 'wrangler.jsonc', '.wrangler')


def yksityinen_hakemisto(path):
    """Omistajan oma 0700-hakemisto. Ylähakemistot eivät saa olla muiden kirjoitettavissa."""
    path = Path(path)
    if not path.is_absolute():
        raise Keskeytys('työhakemisto vaatii absoluuttisen polun')
    try:
        if stat.S_ISLNK(os.lstat(path).st_mode):
            raise Keskeytys('työhakemisto ei saa olla symbolinen linkki')
        real = Path(os.path.realpath(path))
        info = os.stat(real)
    except FileNotFoundError:
        raise Keskeytys('työhakemistoa ei ole') from None
    uid = os.getuid()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != uid or stat.S_IMODE(info.st_mode) & 0o077:
        raise Keskeytys('työhakemiston on oltava omistajan oma 0700-hakemisto')
    tarkista_ylahakemistot(real, 'työhakemiston')
    return real


def tarkista_ylahakemistot(real, kuvaus):
    """Kanonisen polun ylähakemistot: vain root tai omistaja, eivätkä ryhmä tai muut voi kirjoittaa."""
    uid = os.getuid()
    for parent in real.parents:
        info = os.stat(parent)
        if info.st_uid not in (0, uid) or stat.S_IMODE(info.st_mode) & 0o022:
            raise Keskeytys(f'{kuvaus} ylähakemisto {parent} on muiden kirjoitettavissa tai vieraan omistama')


def tarkista_wrangler_asetukset(cwd):
    """Wrangler 4.171.0 etsii asetuksia juureen asti ja lataa .env-tiedostot työhakemistosta."""
    cwd = Path(os.path.realpath(cwd))
    for directory in (cwd, *cwd.parents):
        for name in WRANGLER_ASETUKSET:
            if os.path.lexists(directory / name):
                raise Keskeytys(f'Wranglerin asetus- tai ohjaustiedosto {directory / name} estää julkaisun')
    paikalliset = sorted(name for name in os.listdir(cwd) if name.startswith(('.env', '.dev.vars')))
    if paikalliset:
        raise Keskeytys('Wranglerin työhakemistossa on ympäristötiedostoja: ' + ', '.join(paikalliset))


def wrangler_ymparisto(token, tili, koti, tmp, katto):
    """R1: Wrangler perii vain nämä muuttujat."""
    return {'PATH': '/usr/bin:/bin', 'HOME': str(koti), 'TMPDIR': str(tmp), 'XDG_CONFIG_HOME': str(koti / '.config'),
            'XDG_CACHE_HOME': str(koti / '.cache'), 'CI': 'true', 'WRANGLER_SEND_METRICS': 'false',
            'WRANGLER_SEND_ERROR_REPORTS': 'false', 'GIT_CEILING_DIRECTORIES': str(katto), 'GIT_CONFIG_NOSYSTEM': '1',
            'GIT_CONFIG_GLOBAL': os.devnull, 'CLOUDFLARE_API_TOKEN': token, 'CLOUDFLARE_ACCOUNT_ID': tili}


# --- R2: Wranglerin kiinnitys ------------------------------------------------------------------------

KIINNITYS = 'tools/julkaisu/wrangler/kiinnitys.json'
PAKETTI = 'tools/julkaisu/wrangler/package.json'
LUKKO = 'tools/julkaisu/wrangler/package-lock.json'
ASENNUKSEN_JUURI = {'package.json', 'package-lock.json', 'node_modules'}
PAKETTIPOLKU = re.compile(r'node_modules/(?:@[^/]+/)?[^/@.][^/]*(?:/node_modules/(?:@[^/]+/)?[^/@.][^/]*)*')
ALUSTAT = {'x86_64': 'x64', 'amd64': 'x64', 'aarch64': 'arm64', 'arm64': 'arm64'}


def alusta():
    machine = platform.machine().lower()
    return f'{sys.platform}-{ALUSTAT.get(machine, machine)}'


def sha256_tiedosto(path):
    digest = hashlib.sha256()
    with open(path, 'rb') as handle:
        for block in iter(lambda: handle.read(MIB), b''):
            digest.update(block)
    return digest.hexdigest()


def asennuksen_tiiviste(root):
    """Koko asennuksen tiiviste: polut, tiedostotyypit, suoritusbitti, koot, sisältö ja linkkien kohteet."""
    root = Path(os.path.realpath(root))
    uid = os.getuid()
    rivit = []
    tiedostoja = 0
    for current, dirs, files in os.walk(root):
        dirs.sort()
        base = Path(current)
        for name in sorted(dirs + files):
            path = base / name
            rel = path.relative_to(root).as_posix()
            info = os.lstat(path)
            # Linkin omat oikeusbitit eivät rajaa mitään (Linuxissa 0777); kohde tarkistetaan erikseen.
            if info.st_uid != uid or (not stat.S_ISLNK(info.st_mode) and stat.S_IMODE(info.st_mode) & 0o022):
                raise Keskeytys(f'Wrangler-asennuksen tiedosto ei ole vain omistajan kirjoitettavissa: {rel}')
            if stat.S_ISLNK(info.st_mode):
                target = os.readlink(path)
                if not Path(os.path.realpath(path)).is_relative_to(root):
                    raise Keskeytys(f'Wrangler-asennuksen linkki osoittaa asennuksen ulkopuolelle: {rel}')
                rivit.append(f'l {target} {rel}')
                if name in dirs:
                    dirs.remove(name)
            elif stat.S_ISDIR(info.st_mode):
                rivit.append(f'd {rel}')
            elif stat.S_ISREG(info.st_mode):
                x = 'x' if info.st_mode & 0o100 else '-'
                rivit.append(f'f {x} {info.st_size} {sha256_tiedosto(path)} {rel}')
                tiedostoja += 1
            else:
                raise Keskeytys(f'Wrangler-asennuksessa on erikoistiedosto: {rel}')
    data = ('\n'.join(rivit) + '\n').encode('utf-8', 'surrogateescape')
    return hashlib.sha256(data).hexdigest(), tiedostoja


def _paketti(path):
    try:
        data = json.loads((path / 'package.json').read_text(encoding='utf-8'))
    except (OSError, UnicodeDecodeError, ValueError):
        raise Keskeytys(f'Wrangler-asennuksen paketti on lukukelvoton: {path.name}') from None
    if not isinstance(data, dict):
        raise Keskeytys(f'Wrangler-asennuksen paketti on lukukelvoton: {path.name}')
    return data


def _versio(text):
    match = re.fullmatch(r'v?(\d+)\.(\d+)\.(\d+)', text.strip())
    if not match:
        raise Keskeytys('Node.js:n versio on tunnistamaton')
    return tuple(map(int, match.groups()))


def varmista_node(node, vahintaan):
    node = Path(node)
    if not node.is_absolute():
        raise Keskeytys('Node.js vaatii absoluuttisen polun')
    real = Path(os.path.realpath(node))
    if not real.is_file() or not os.access(real, os.X_OK):
        raise Keskeytys('Node.js-polku ei ole suoritettava tiedosto')
    try:
        result = subprocess.run([str(real), '--version'], capture_output=True, env={'PATH': '/usr/bin:/bin'}, timeout=30)
    except (OSError, subprocess.SubprocessError):
        raise Keskeytys('Node.js ei käynnistynyt') from None
    if result.returncode:
        raise Keskeytys('Node.js ei käynnistynyt')
    version = result.stdout.decode(errors='replace').strip()
    if _versio(version) < _versio(vahintaan):
        raise Keskeytys(f'Node.js {version} on vanhempi kuin Wranglerin vaatima {vahintaan}')
    return {'polku': str(real), 'versio': version, 'sha256': sha256_tiedosto(real)}


def varmista_wrangler(asennus, node, kiinnitys, paketti, lukko):
    """R2: asennus vastaa luotettuun Git-versioon kiinnitettyä lukkoa ja tiivisteitä.

    kiinnitys, paketti ja lukko luetaan kutsujan luotetusta Git-commitista. Palauttaa raporttiin sidottavat tiedot.
    """
    asennus = Path(asennus)
    if not asennus.is_absolute():
        raise Keskeytys('Wrangler-asennus vaatii absoluuttisen polun')
    try:
        if stat.S_ISLNK(os.lstat(asennus).st_mode):
            raise Keskeytys('Wrangler-asennus ei saa olla symbolinen linkki')
        root = Path(os.path.realpath(asennus))
        # L1.6/P2: asennusjuuri ja sen ylähakemistot ovat vain omistajan muutettavissa. Wrangler käynnistetään
        # tästä kanonisesta polusta, eikä käyttäjän antamaa polkua ratkaista enää varmennuksen jälkeen.
        info = os.stat(root)
        if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or stat.S_IMODE(info.st_mode) & 0o022:
            raise Keskeytys('Wrangler-asennuksen juuri ei ole vain omistajan kirjoitettavissa')
        tarkista_ylahakemistot(root, 'Wrangler-asennuksen')
        if set(os.listdir(root)) != ASENNUKSEN_JUURI:
            raise Keskeytys('Wrangler-asennuksen juuressa saa olla vain package.json, package-lock.json ja node_modules')
        if (root / 'package.json').read_bytes() != paketti or (root / 'package-lock.json').read_bytes() != lukko:
            raise Keskeytys('Wrangler-asennuksen package.json tai package-lock.json ei vastaa luotettua kiinnitystä')
    except FileNotFoundError:
        raise Keskeytys('Wrangler-asennusta ei ole') from None
    if not isinstance(kiinnitys, dict) or kiinnitys.get('versio') != 1:
        raise Keskeytys('Wranglerin kiinnitystiedosto on virheellinen')
    lock = lue_json(lukko, 'Wranglerin lukkotiedosto')
    packages = lock.get('packages') if isinstance(lock, dict) else None
    if lock.get('lockfileVersion') != 3 or not isinstance(packages, dict):
        raise Keskeytys('Wranglerin lukkotiedosto ei ole lockfileVersion 3')
    wrangler_lock = packages.get('node_modules/wrangler') or {}
    if (wrangler_lock.get('version') != kiinnitys.get('wrangler')
            or wrangler_lock.get('integrity') != kiinnitys.get('npm_integrity')):
        raise Keskeytys('lukkotiedoston Wrangler-versio tai npm-eheys ei vastaa kiinnitystä')

    asennetut = set()
    for key, entry in packages.items():
        if not key:
            continue
        if not PAKETTIPOLKU.fullmatch(key) or not isinstance(entry, dict) or entry.get('link'):
            raise Keskeytys(f'lukkotiedoston paketti on odottamaton: {key}')
        path = root / key
        if not (path / 'package.json').is_file():
            if not entry.get('optional'):
                raise Keskeytys(f'lukkotiedoston pakollinen paketti puuttuu: {key}')
            continue
        data = _paketti(path)
        name = entry.get('name') or key.rsplit('node_modules/', 1)[1]
        if data.get('name') != name or data.get('version') != entry.get('version'):
            raise Keskeytys(f'asennettu paketti ei vastaa lukkotiedostoa: {key}')
        asennetut.add(key)
    for current, dirs, files in os.walk(root / 'node_modules'):
        rel = Path(current).relative_to(root).as_posix()
        if 'package.json' in files and PAKETTIPOLKU.fullmatch(rel) and rel not in asennetut:
            raise Keskeytys(f'asennuksessa on lukkotiedostoon kuulumaton paketti: {rel}')

    wrangler = root / 'node_modules/wrangler'
    if _paketti(wrangler).get('version') != kiinnitys.get('wrangler'):
        raise Keskeytys('asennetun Wranglerin versio ei vastaa kiinnitystä')
    tiedostot = {}
    for name, expected in (kiinnitys.get('tiedostot') or {}).items():
        path = wrangler / name
        tiedostot[name] = sha256_tiedosto(path) if path.is_file() else None
        if tiedostot[name] != expected:
            raise Keskeytys(f'Wranglerin tiedoston {name} SHA-256 ei vastaa kiinnitystä')
    if set(tiedostot) != {'bin/wrangler.js', 'wrangler-dist/cli.js'}:
        raise Keskeytys('kiinnitys vaatii tiivisteet tiedostoille bin/wrangler.js ja wrangler-dist/cli.js')
    digest, count = asennuksen_tiiviste(root)
    nimi = alusta()
    pinned = (kiinnitys.get('asennukset') or {}).get(nimi)
    if not isinstance(pinned, dict):
        raise Keskeytys(f'alustalle {nimi} ei ole kiinnitettyä Wrangler-asennusta')
    if pinned.get('asennus_sha256') != digest or pinned.get('tiedostoja') != count:
        raise Keskeytys(f'Wrangler-asennuksen tiiviste ei vastaa alustan {nimi} kiinnitystä')
    natiivit = {}
    for key in sorted(asennetut):
        tail = key.rsplit('node_modules/', 1)[1]
        for binary in ('bin/esbuild', 'bin/workerd'):
            if tail.startswith(('@esbuild/', '@cloudflare/workerd-')) and (root / key / binary).is_file():
                natiivit[tail] = {'versio': packages[key]['version'], 'binaari_sha256': sha256_tiedosto(root / key / binary)}
    return {
        'polku': str(root), 'versio': kiinnitys['wrangler'], 'npm_integrity': kiinnitys['npm_integrity'], 'alusta': nimi,
        'lukko_sha256': hashlib.sha256(lukko).hexdigest(), 'asennus_sha256': digest, 'tiedostoja': count,
        'tiedostot': tiedostot, 'natiivit': natiivit,
        'node': varmista_node(node, kiinnitys.get('node_vahintaan', '0.0.0')),
    }


def ennakkotarkistus(luotettu):
    """Suorita kiinnitetystä blobista ennen kuin työpuusta tuodaan mitään."""
    if not HEX40.fullmatch(luotettu) or not sys.flags.isolated or not sys.flags.no_site or not sys.dont_write_bytecode:
        raise Keskeytys('anna täysi luotettu SHA ja käytä python -I -S -B')
    repo = Path.cwd()
    tarkista_git_asetukset(repo)
    if (aja_git(repo, 'rev-parse', 'HEAD').stdout.decode().strip() != luotettu
            or Path(aja_git(repo, 'rev-parse', '--show-toplevel').stdout.decode().strip()).resolve() != repo):
        raise Keskeytys('luotettu HEAD tai työhakemisto ei täsmää')
    tarkista_puhdas(repo)
    return tarkista_tyokalut(repo, luotettu)


def valvottu(luotettu, odotettu, loki, vaihe, *args):
    """Kirjaa ennakkotarkistus ennen kuin käynnistät yhtäkään työpuun tiedostoa."""
    import datetime
    import runpy
    if vaihe not in ('bootstrap', 'A', 'B', 'P', 'H') or not HEX64.fullmatch(odotettu):
        raise Keskeytys('virheellinen vaihe tai työkalukiinnitys')
    kansio = yksityinen_hakemisto(Path(loki).parent)
    if kansio.is_relative_to(Path.cwd()):
        raise Keskeytys('lokin on oltava kloonin ulkopuolella')
    with (kansio / Path(loki).name).open('x', encoding='utf-8') as out:
        rivi = dict(aika=datetime.datetime.now(datetime.timezone.utc).isoformat(), vaihe=vaihe,
                    commit=luotettu, odotettu=odotettu, ennakko='STOP', pelkka_tarkistus=not args)
        try:
            tarkista_ymparisto()
            rivi['tyokalut_sha256'] = ennakkotarkistus(luotettu)
            if rivi['tyokalut_sha256'] != odotettu:
                raise Keskeytys('työkalutiiviste poikkeaa päätöksestä')
            if args and vaihe == 'bootstrap':
                if len(args) != 10 or args[1] != luotettu:
                    raise Keskeytys('bootstrapin HEAD tai parametrimäärä poikkeaa')
            elif args:
                paatos = aja_git(Path.cwd(), 'show', luotettu + ':tools/julkaisu/julkaisupaatos.json')
                if (args[0] not in ('tarkista', 'julkaise')
                        or json.loads(paatos.stdout)['ajoymparisto']['tyokalut_sha256'] != odotettu):
                    raise Keskeytys('julkaisupäätös ei vastaa työkalukiinnitystä')
            rivi['ennakko'] = 'OK'
        finally:
            print(json.dumps(rivi, sort_keys=True), file=out, flush=True)
            os.fsync(out.fileno())
    print(odotettu, flush=True)
    if not args:
        return
    if vaihe == 'bootstrap':
        koodi = aja_git(Path.cwd(), 'show', luotettu + ':tools/julkaisu/varmista-bootstrap.sh').stdout
        env = dict(PATH='/usr/bin:/bin:/usr/sbin:/sbin', HOME=os.environ['HOME'], KMK_GH=os.environ['KMK_GH'])
        subprocess.run(['/bin/bash', '--noprofile', '--norc', '-c', koodi, 'bootstrap', *args],
                       env=env, check=True)
        return
    sys.argv = ['tools/julkaisu/julkaise-hallitusti.py', *args]
    runpy.run_path(sys.argv[0], run_name='__main__', init_globals={'_ENNAKKO': (luotettu, vaihe)})


if __name__ == '__main__':
    if len(sys.argv) == 2:  # Vain CI:n tarkistus, ei käynnistystä.
        print(ennakkotarkistus(sys.argv[1]))
    else:
        valvottu(*sys.argv[1:])
