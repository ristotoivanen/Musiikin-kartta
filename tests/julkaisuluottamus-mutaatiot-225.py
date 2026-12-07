#!/usr/bin/env python3
"""#225 L1.5: luottamusketjun mutaatiokokeet (R1–R11 ja 1010-korjaus).

Ajo repon juuresta:  python3 -B tests/julkaisuluottamus-mutaatiot-225.py [mutaation tunniste ...]

Jokainen mutaatio tehdään erilliseen kopioon (tools/julkaisu ja tests). Ensin ajetaan kopion perusajo, jonka on
läpäistävä. Sen jälkeen jokainen mutaatio poistaa yhden suojan, ja sitä vartioivien testien on epäonnistuttava.
Työpuuhun ei kirjoiteta. Exit 0 = kaikki mutaatiot havaittiin.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLI = 'julkaisuluottamus-cli-225'
YKS = 'julkaisuluottamus-225'
J = 'tools/julkaisu/julkaise-hallitusti.py'
A = 'tools/julkaisu/luotettu_ajo.py'
P = 'tools/julkaisu/julkaisuportti.py'
V = 'tools/julkaisu/valvo-pr.py'
L6 = 'tools/julkaisu/tarkista-js-versiot.py'

# (tunniste, tiedosto, vanha, uusi, [(sarja, testit)])
MUTAATIOT = [
    ('R1a ylähakemistoja ei tarkisteta', A, 'for directory in (cwd, *cwd.parents):', 'for directory in (cwd,):',
     [(CLI, ['R1Asetushaku'])]),
    ('R1b asetustarkistus pois ennen Wrangleria', J, "    ajo.tarkista_wrangler_asetukset(staging)\n    env =", '    env =',
     [(CLI, ['R1Asetushaku'])]),
    ('R1c Wrangler perii koko ympäristön', J, 'env = ajo.wrangler_ymparisto(', 'env = os.environ | ajo.wrangler_ymparisto(',
     [(CLI, ['Positiivinen'])]),
    ('R1d työhakemiston 0700-vaatimus pois', A, "info.st_uid != uid or stat.S_IMODE(info.st_mode) & 0o077:",
     'info.st_uid != uid:', [(CLI, ['R1Asetushaku'])]),
    ('R1e ylähakemiston kirjoitusoikeus sallitaan', A, "if info.st_uid not in (0, uid) or stat.S_IMODE(info.st_mode) & 0o022:",
     'if info.st_uid not in (0, uid):', [(CLI, ['R1Asetushaku'])]),
    ('R1f ympäristötarkistus pois', J, '        ajo.tarkista_ymparisto()\n', '', [(CLI, ['R1Asetushaku'])]),
    ('R2a asennustiivistettä ei verrata', A, "if pinned.get('asennus_sha256') != digest or pinned.get('tiedostoja') != count:",
     'if False:', [(CLI, ['R2Kiinnitys'])]),
    ('R2b tiedostotiivisteitä ei verrata', A, '        if tiedostot[name] != expected:', '        if False:',
     [(CLI, ['R2Kiinnitys'])]),
    ('R2c lukkotiedostoa ei verrata', A,
     "if (root / 'package.json').read_bytes() != paketti or (root / 'package-lock.json').read_bytes() != lukko:",
     'if False:', [(CLI, ['R2Kiinnitys'])]),
    ('R2d ylimääräiset paketit sallitaan', A, "and rel not in asennetut:", 'and False:', [(CLI, ['R2Kiinnitys'])]),
    ('R2e Node-versiota ei verrata', A, '    if _versio(version) < _versio(vahintaan):', '    if False:',
     [(CLI, ['R2Kiinnitys'])]),
    ('R2f asennusta ei varmenneta uudelleen', J, '        if viimeinen != wrangler:', '        if False:',
     [(YKS, ['HallittuJulkaisu'])]),
    ('R2g Wrangler ei kuulu raporttiin', J, 'raportti.update(kertalupa=args.kertalupa, wrangler=wrangler,',
     'raportti.update(kertalupa=args.kertalupa,', [(YKS, ['HallittuJulkaisu']), (CLI, ['Positiivinen'])]),
    ('R3a eristystä ei vaadita', J, '    if not sys.flags.isolated:\n        print(', '    if False:\n        print(',
     [(CLI, ['R3Python'])]),
    ('R3b välimuistia ei siirretä', J, "    sys.pycache_prefix = tempfile.mkdtemp(prefix='julkaisu-pycache-')\n", '',
     [(CLI, ['R3Python'])]),
    ('R3c ignoroituja ei tarkisteta', A, "'-z', '--ignored', '--untracked-files=all'", "'-z', '--untracked-files=all'",
     [(CLI, ['R3Python'])]),
    ('R3d aliprosessit ilman eristystä', A, "return [sys.executable, '-I', '-B', '-X',", "return [sys.executable, '-B', '-X',",
     [(CLI, ['R3Python'])]),
    ('R4a paikallisia Git-asetuksia ei rajata', J, '    ajo.tarkista_git_asetukset(portti.REPO)\n', '',
     [(CLI, ['R4Git'])]),
    ('R4b käyttäjän Git-asetukset luetaan', A, 'GIT_CONFIG_NOSYSTEM=\'1\', GIT_CONFIG_GLOBAL=os.devnull, ',
     "GIT_CONFIG_NOSYSTEM='1', ", [(CLI, ['R4Git'])]),
    ('R4c REST-ristiintarkistus pois', A, ", 'REST': elava_viite_rest(repo, 'main', token)}", '}', [(CLI, ['R4Git'])]),
    ('R4d portin Git perii ympäristön', P, 'env={**git_ymparisto(), **KIINTEA}', 'env={**__import__("os").environ, **KIINTEA}',
     [(CLI, ['R4Git'])]),
    ('R4e GIT_-muuttujat sallitaan', A, "KIELLETYT_ETULIITTEET = ('GIT_', ", 'KIELLETYT_ETULIITTEET = (',
     [(CLI, ['R4Git'])]),
    ('R4f main-tarkistus ennen Wrangleria pois', J, '    varmista_haara(args)\n    print(', '    print(',
     [(CLI, ['KatselmoinninNegatiiviset'])]),
    ('R5 aliasta ei sidota projektiin', J, "if alias not in {subdomain, *(item.lower() for item in domains)} or alias == pinned:",
     'if False:', [(CLI, ['R5R6R7R8']), (YKS, ['PagesPreflight'])]),
    ('R6 kertalupa ei kuulu raporttiin', J, 'raportti.update(kertalupa=args.kertalupa, ', 'raportti.update(',
     [(CLI, ['R5R6R7R8'])]),
    ('R7a kenttien tyyppitarkistus pois', A, "    if not isinstance(value, tyyppi) or (tyyppi in (int, str) and isinstance(value, bool)):",
     '    if False:', [(CLI, ['KatselmoinninNegatiiviset'])]),
    ('R7b HTTPException ohittaa hae_json-käsittelyn', A, 'except (urllib.error.URLError, http.client.HTTPException, OSError)',
     'except (urllib.error.URLError, OSError)', [(CLI, ['KatselmoinninNegatiiviset'])]),
    ('R7c kokorajaa ei tarkisteta', A, '    if len(data) > raja:', '    if False:', [(CLI, ['YksikkoTarkistukset'])]),
    ('R8 API:n Content-Type sallitaan', A, "            if reply.headers.get_content_type() != 'application/json':",
     "            if 'api.' not in url and reply.headers.get_content_type() != 'application/json':",
     [(CLI, ['KatselmoinninNegatiiviset']), (YKS, ['HallittuJulkaisu'])]),
    ('R9a L6 ilman --css', P, "str(uusi), '--css']", 'str(uusi)]', [(CLI, ['R9R10R11'])]),
    ('R9b vertailun CSS-viitteitä ei lueta', L6, "versioimattomat_urlit(self.v, self.css)", 'versioimattomat_urlit(self.v)',
     [(CLI, ['R9R10R11'])]),
    ('R10 valvo-pr seuraa uudelleenohjausta', A, 'build_opener(urllib.request.ProxyHandler({}), EiUudelleenohjausta())',
     'build_opener(urllib.request.ProxyHandler({}))', [(CLI, ['R9R10R11'])]),
    ('R11 elava-url ilman tunnistettavaa pyyntöä', P, "hae_json(url, {'User-Agent': UA, 'Accept-Encoding': 'identity'})",
     'hae_json(url, {})', [(CLI, ['R9R10R11'])]),
    ('1010a manifestipyyntö ilman User-Agentia', J, "headers = {'User-Agent': ajo.UA, 'Accept-Encoding': 'identity'}",
     "headers = {'Accept-Encoding': 'identity'}", [(YKS, ['HallittuJulkaisu']), (CLI, ['Positiivinen'])]),
    ('1010b manifestin tiiviste ohitetaan', J, "if sha256(hae(url, headers)) != vertailu['manifesti_sha256']:",
     'if hae(url, headers) is None:', [(CLI, ['KatselmoinninNegatiiviset'])]),
    ('1010c tunniste manifestipyyntöön', J, "headers = {'User-Agent': ajo.UA, 'Accept-Encoding': 'identity'}",
     "headers = {'User-Agent': ajo.UA, 'Accept-Encoding': 'identity', 'Authorization': 'Bearer ' + os.environ['CLOUDFLARE_API_TOKEN']}",
     [(YKS, ['HallittuJulkaisu']), (CLI, ['Positiivinen'])]),
    ('1010d ensimmäinen Cloudflare-tarkistus pois', J, '        varmista_cloudflare(args, vertailu)\n', '',
     [(CLI, ['KatselmoinninNegatiiviset'])]),
    # L1.6
    ('L16-P1a testiapuri ilman -B:tä', 'tests/julkaisusuojat-225.py', "PYTHON = (sys.executable, '-B')",
     'PYTHON = (sys.executable,)', [('julkaisusuojat-225', ['TestiapurinValimuisti'])]),
    ('L16-P1b git add -A -vartija pois', 'tests/julkaisusuojat-225.py', '    if leaked:\n        raise AssertionError',
     '    if False:\n        raise AssertionError', [('julkaisusuojat-225', ['TestiapurinValimuisti'])]),
    ('L16-P2a Wrangler käyttäjän polusta', J, "launcher = Path(wrangler['polku']) /",
     'launcher = Path(os.path.realpath(args.wrangler_asennus)) /', [(CLI, ['L16Korjaukset'])]),
    ('L16-P2b asennusjuuren oikeuksia ei tarkisteta', A,
     "if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or stat.S_IMODE(info.st_mode) & 0o022:\n            raise Keskeytys('Wrangler-asennuksen juuri",
     "if False:\n            raise Keskeytys('Wrangler-asennuksen juuri", [(CLI, ['L16Korjaukset'])]),
    ('L16-P2c asennuksen ylähakemistoja ei tarkisteta', A, "        tarkista_ylahakemistot(root, 'Wrangler-asennuksen')\n", '',
     [(CLI, ['L16Korjaukset'])]),
    ('L16-P2d kanoninen polku ei kuulu varmennukseen', A, "        'polku': str(root), 'versio'", "        'versio'",
     [(CLI, ['L16Korjaukset'])]),
    ('L16-P2e viimeinen Pages-tarkistus pois', J, '    staging = tyo / \'julkaisu\'\n    varmista_cloudflare(args, vertailu)\n',
     "    staging = tyo / 'julkaisu'\n", [(CLI, ['L16Korjaukset'])]),
    ('L16-P2f Functions-arkiston joukkoa ei verrata', 'tools/julkaisu/kokoa-julkaisu.py', '    if set(data) != set(paths):\n        raise JulkaisuVirhe(\'Functions',
     "    if False:\n        raise JulkaisuVirhe('Functions", [(CLI, ['L16Korjaukset'])]),
    ('L16-P2g Functions-ristiintarkistus pois', J, '    if puussa != set(manifest_functions):', '    if False:',
     [(CLI, ['L16Korjaukset'])]),
    ('L16-P3 tunnisteet periytyvät aliprosesseille', A,
     "if not key.upper().startswith('GIT_') and key.upper() not in SALLITUT_TUNNISTEET}",
     "if not key.upper().startswith('GIT_')}", [(CLI, ['L16Korjaukset'])]),
]


def kopio(target):
    for rel in ('tools/julkaisu', 'tests'):
        shutil.copytree(ROOT / rel, target / rel, ignore=shutil.ignore_patterns('__pycache__', 'e2e', 'fixtures', '*.ts'))


def aja(root, targets):
    for suite, tests in targets:
        result = subprocess.run([sys.executable, '-B', f'tests/{suite}.py', *tests], cwd=root, capture_output=True,
                                text=True, timeout=900)
        if result.returncode:
            return False, suite
    return True, None


def main(names):
    chosen = [m for m in MUTAATIOT if not names or m[0].split()[0] in names]
    elossa = []
    with tempfile.TemporaryDirectory(prefix='l15-mutaatiot-') as tmp:
        root = Path(tmp)
        kopio(root)
        perus = sorted({(suite, tuple(tests)) for *_, targets in chosen for suite, tests in targets})
        ok, suite = aja(root, [(s, list(t)) for s, t in perus])
        if not ok:
            print(f'PERUSAJO EPÄONNISTUI ilman mutaatioita: {suite}')
            return 2
        print(f'perusajo läpi: {len(perus)} testiryhmää', flush=True)
        for name, rel, old, new, targets in chosen:
            path = root / rel
            original = path.read_text(encoding='utf-8')
            if original.count(old) != 1:
                print(f'VIRHE {name}: kohdetta ei löydy yksiselitteisesti', flush=True)
                elossa.append(name)
                continue
            path.write_text(original.replace(old, new), encoding='utf-8')
            try:
                ok, suite = aja(root, targets)
            finally:
                path.write_text(original, encoding='utf-8')
            print(f'{"ELOSSA" if ok else "TAPETTU"} {name}' + ('' if ok else f' ({suite})'), flush=True)
            if ok:
                elossa.append(name)
    print(f'{len(chosen) - len(elossa)}/{len(chosen)} käsitelty, elossa: {elossa or "ei yhtään"}')
    return 1 if elossa else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
