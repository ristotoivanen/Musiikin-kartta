#!/usr/bin/env python3
"""Julkaisuportti: L6 ja L11 lopulliselle yhdistetylle Git-puulle (#225, JS-AUD-01–03).

    python3 tools/julkaisu/julkaisuportti.py --kohde beta|main --perusta <kohdehaaran SHA> --muutos <PR:n SHA>
        [--push] [--odotettu-puu <puu>] [--elava-url https://...] [--kayttoonotto]
        [--tyohakemisto DIR] [--tulos-json portti.json] [--yhteenveto-md $GITHUB_STEP_SUMMARY]

Portti ajetaan kohdehaaran (luotetusta) versiosta. Se lukee muutoksen vain Git-objekteina eikä suorita
muutoksen koodia. Vaiheet:

  1. Ehdokas on muutoksen ja kohdehaaran yhdistetty puu (git merge-tree), ei pelkkä PR:n HEAD. Push-tilassa
     ehdokas on pushattu commit. Ristiriita keskeyttää. --odotettu-puu vaatii täsmälleen hyväksytyn puun.
  2. Julkaisualueen määrittely verrataan kohdehaaraan: vain esikatseluun kuuluvia sivuja ei saa poistaa
     luettelosta. Tuotantoartefaktissa ei saa olla otelautaopas-beta.html:ää riippumatta luettelosta.
     Suojattujen tiedostojen muutokset hylätään. Käyttöönottokoe raportoi ne ilman hyväksyntää.
  3. Ehdokas kootaan luotetulla kokoajalla kohteen profiililla (beta: esikatselu, main: tuotanto).
  4. Vertailu:
       beta: kohdehaaran artefakti (perustan koonti).
       main: varmennettu edellinen tuotanto. Kohdehaaran tools/julkaisu/edellinen-tuotanto.json kertoo
             lähdecommitin, valinnaisen rajauscommitin ja manifestin SHA-256:n. Artefakti kootaan uudelleen,
             ja manifestin tiivisteen on täsmättävä. --elava-url vertaa lisäksi tuotannossa julkaistuun
             julkaisu-manifesti.json:iin.
  5. L6 (myös CSS-viitteet, R9) ja L11 ajetaan molempiin suuntiin (julkaisu ja palautus) ehdokkaan
     poikkeustiedostolla.

Fail closed: jokainen vaadittu vaihe (ehdokas, julkaisualue, kokoaja, vertailu, L6, L11) on ajettava ja
hyväksyttävä. Ajamatta jäänyt vaihe on KESKEYTYI (puuttuva syöte) tai HYLÄTTY (ehdokas jo hylätty), ei koskaan
hyväksyntä. Exit 0 HYVÄKSYTTY, 1 HYLÄTTY, 2 KESKEYTYI; työnkulussa molemmat nollasta poikkeavat estävät.

--kayttoonotto on vain ensimmäisen käyttöönoton koe (erillinen, ei-vaadittu työnkulku). Siinä puuttuva
vertailu ei keskeytä, ja tulos on aina "KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ", ei koskaan HYVÄKSYTTY.
"""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import date
from pathlib import Path

# Sisarmoduuli lisätään polun loppuun, jottei työkaluhakemisto peitä standardikirjastoa (myös python -I).
if str(Path(__file__).resolve().parent) not in sys.path:
    sys.path.append(str(Path(__file__).resolve().parent))
import luotettu_ajo as ajo
from luotettu_ajo import UA, Keskeytys, git_ymparisto, hae_json, python_komento, python_ymparisto  # noqa: E402,F401

REPO = Path(__file__).resolve().parents[2]
TOOLS = Path(__file__).resolve().parent
CONFIG = 'tools/julkaisu/julkaisualue.json'
POIKKEUKSET = 'tools/julkaisu/julkaisusuojat-poikkeukset.json'
TUOTANTO = 'tools/julkaisu/edellinen-tuotanto.json'
MANIFEST = 'julkaisu-manifesti.json'
KOHTEET = {'beta': 'esikatselu', 'main': 'tuotanto'}
OLETUS_SUOJATUT = ('otelautaopas-beta.html',)
SUOJATUT_POLUT = {
    '.gitattributes', 'CODEOWNERS', '.github/CODEOWNERS', 'docs/CODEOWNERS',
    'tests/julkaisusuojat-225.py', 'tests/julkaisusuojat-ci-225.py', 'tests/julkaisualue-225.py',
    'tests/julkaisutarkistus-225.py', 'tests/julkaisuluottamus-225.py', 'tests/julkaisuluottamus-cli-225.py',
    'tests/julkaisuluottamus-mutaatiot-225.py',
}
SUOJATUT_HAKEMISTOT = ('.github/workflows', '.github/actions', 'tools/julkaisu', 'functions', 'docs/julkaisu')
VAIHEET = ('ehdokas', 'julkaisualue', 'kokoaja', 'vertailu', 'L6', 'L11')
HEX40 = re.compile(r'^[0-9a-f]{40}$')
HEX64 = re.compile(r'^[0-9a-f]{64}$')
NOLLA = '0' * 40
KIINTEA = {'GIT_AUTHOR_NAME': 'julkaisuportti', 'GIT_AUTHOR_EMAIL': 'julkaisuportti@invalid',
           'GIT_COMMITTER_NAME': 'julkaisuportti', 'GIT_COMMITTER_EMAIL': 'julkaisuportti@invalid',
           'GIT_AUTHOR_DATE': '2000-01-01T00:00:00Z', 'GIT_COMMITTER_DATE': '2000-01-01T00:00:00Z'}
TULOS = {0: 'HYVÄKSYTTY', 1: 'HYLÄTTY', 2: 'KESKEYTYI'}


def git(*args, check=True, binary=False):
    # R4: ei järjestelmän, käyttäjän eikä ympäristön Git-asetuksia (GIT_DIR, GIT_CONFIG_* ym.).
    result = subprocess.run(['/usr/bin/git', *args], cwd=REPO, capture_output=True, env={**git_ymparisto(), **KIINTEA})
    if check and result.returncode != 0:
        raise Keskeytys(f'git {" ".join(args)}: {result.stderr.decode(errors="replace").strip()[:300]}')
    return result if not check else (result.stdout if binary else result.stdout.decode().strip())


def on_suojattu(path):
    """Suojatun polun ainoa määritelmä: portti ja H-palautus (julkaise-hallitusti.suojattu) käyttävät tätä (K4 KM3)."""
    return (path in SUOJATUT_POLUT or path.endswith('/.gitattributes')
            or any(path == directory or path.startswith(directory + '/') for directory in SUOJATUT_HAKEMISTOT))


def suojatut_muutokset(perusta, ehdokas):
    raw = git('diff', '--name-only', '--no-renames', '-z', perusta, ehdokas, '--', binary=True)
    return sorted(path for path in raw.decode('utf-8').split('\0') if path and on_suojattu(path))

def commit(rev, nimi):
    if not rev or rev == NOLLA:
        raise Keskeytys(f'{nimi} puuttuu')
    result = git('rev-parse', '--verify', '--end-of-options', f'{rev}^{{commit}}', check=False)
    if result.returncode != 0:
        raise Keskeytys(f'{nimi} {rev} ei ole saatavilla (tarvitaan koko historia: fetch-depth: 0)')
    return result.stdout.decode().strip()


def show_json(rev, path):
    result = git('show', f'{rev}:{path}', check=False)
    if result.returncode != 0:
        return None
    try:
        return json.loads(result.stdout.decode('utf-8'), object_pairs_hook=ajo.yksikasitteinen)
    except (UnicodeDecodeError, ValueError):
        raise Keskeytys(f'{rev[:12]}:{path} ei ole kelvollista JSONia')


class Portti:
    def __init__(self, args):
        self.args = args
        self.vaiheet = {}
        self.raportti = {'tarkistin': 'julkaisuportti', 'kohde': args.kohde, 'kayttoonotto': args.kayttoonotto}
        self.work = Path(args.tyohakemisto or tempfile.mkdtemp(prefix='julkaisuportti-'))
        self.work.mkdir(parents=True, exist_ok=True)
        if any(self.work.iterdir()):
            raise SystemExit(f'{self.work}: työhakemiston on oltava tyhjä')

    def vaihe(self, nimi, code, selitys, **lisa):
        self.vaiheet[nimi] = {'exit': code, 'tulos': TULOS.get(code, 'KESKEYTYI'), 'selitys': selitys, **lisa}
        return code

    # --- 1. ehdokas -----------------------------------------------------------------------------------
    def ehdokas(self, perusta, muutos):
        if self.args.push:
            if not git('merge-base', '--is-ancestor', perusta, muutos, check=False).returncode == 0:
                raise Keskeytys(f'push {perusta[:12]}..{muutos[:12]} ei ole eteenpäin kelaus')
            ehdokas = muutos
            kuvaus = 'pushattu commit'
        else:
            result = git('merge-tree', '--write-tree', '--no-messages', perusta, muutos, check=False)
            if result.returncode == 1:
                raise Keskeytys('muutos ei yhdisty kohdehaaraan ilman ristiriitoja')
            if result.returncode != 0:
                raise Keskeytys(f'git merge-tree epäonnistui: {result.stderr.decode(errors="replace")[:200]}')
            tree = result.stdout.decode().split()[0]
            ehdokas = git('commit-tree', tree, '-p', perusta, '-p', muutos, '-m',
                          f'Julkaisuportin ehdokas: {muutos} yhdistettynä {perusta}')
            kuvaus = 'muutos yhdistettynä kohdehaaraan (git merge-tree)'
        tree = git('rev-parse', f'{ehdokas}^{{tree}}')
        self.raportti['ehdokas'] = {'commit': ehdokas, 'puu': tree, 'perusta': perusta, 'muutos': muutos,
                                    'kuvaus': kuvaus}
        if self.args.odotettu_puu and tree != self.args.odotettu_puu:
            return ehdokas, self.vaihe('ehdokas', 1, f'yhdistetty puu {tree} ≠ hyväksytty {self.args.odotettu_puu}')
        self.vaihe('ehdokas', 0, f'{kuvaus}: puu {tree}')
        return ehdokas, 0

    # --- 2. julkaisualue ja suojatut muutokset -------------------------------------------------------
    def julkaisualue(self, perusta, ehdokas):
        suojatut = self.raportti['suojatut_muutokset'] = suojatut_muutokset(perusta, ehdokas)
        base = show_json(perusta, CONFIG)
        cand = show_json(ehdokas, CONFIG)
        if base is None:
            if self.args.kayttoonotto:
                return self.vaihe('julkaisualue', 2, f'käyttöönottokoe: kohdehaarasta puuttuu {CONFIG}')
            raise Keskeytys(f'kohdehaarasta puuttuu {CONFIG}: luotettua julkaisualuetta ei ole')
        if cand is None:
            return self.vaihe('julkaisualue', 1, f'ehdokkaasta puuttuu {CONFIG}')
        base_set = set(base.get('vain_esikatselu') or [])
        cand_set = set(cand.get('vain_esikatselu') or [])
        # Luetteloa ei saa heikentää kohdehaaraan nähden. Tuotantoartefaktin oletussuojat (OLETUS_SUOJATUT)
        # tarkistetaan erikseen artefaktista, koska mainin rajauksessa luettelo voi olla tyhjä.
        heikennys = sorted(base_set - cand_set)
        if suojatut and not self.args.kayttoonotto:
            return self.vaihe('julkaisualue', 1, 'suojattu muutos vaatii erillisen luotetun katselmoinnin')
        base_ex = show_json(perusta, POIKKEUKSET) or {}
        cand_ex = show_json(ehdokas, POIKKEUKSET) or {}
        tunnetut = {json.dumps(p, sort_keys=True) for p in base_ex.get('poikkeukset', []) if isinstance(p, dict)}
        self.raportti['uudet_poikkeukset'] = [p for p in cand_ex.get('poikkeukset', [])
                                              if isinstance(p, dict) and json.dumps(p, sort_keys=True) not in tunnetut]
        if heikennys:
            return self.vaihe('julkaisualue', 1, 'vain esikatseluun kuuluvia sivuja poistettu luettelosta: '
                              + ', '.join(heikennys))
        return self.vaihe('julkaisualue', 0, 'vain esikatselu -luettelo ei heikentynyt')

    # --- 3. kokoaja ----------------------------------------------------------------------------------
    def kokoa(self, ehdokas, profiili):
        out = self.work / 'ehdokas'
        result = subprocess.run(python_komento(TOOLS / 'kokoa-julkaisu.py', '--revision', ehdokas, '--profiili', profiili,
                                               '--tulos', out), cwd=REPO, capture_output=True, text=True,
                                env=python_ymparisto())
        if result.returncode != 0:
            return None, self.vaihe('kokoaja', 1, 'ehdokkaan julkaisualue hylättiin: '
                                    + (result.stderr.strip().splitlines() or ['?'])[-1][:300])
        if profiili == 'tuotanto':
            vuoto = [p for p in OLETUS_SUOJATUT if (out / p).exists()]
            if vuoto:
                return out, self.vaihe('kokoaja', 1, f'tuotantoartefaktissa on vain esikatseluun kuuluva sivu {vuoto}')
        manifest = out / MANIFEST
        self.raportti['ehdokas']['manifesti_sha256'] = hashlib.sha256(manifest.read_bytes()).hexdigest()
        return out, self.vaihe('kokoaja', 0, f'{profiili}: {len(json.loads(manifest.read_text())["tiedostot"])} tiedostoa')

    # --- 4. vertailu ---------------------------------------------------------------------------------
    def vertailu(self, perusta, profiili):
        out = self.work / 'vertailu'
        if profiili == 'tuotanto':
            return self.tuotanto(perusta, out)
        result = self.kokoa_vertailu(perusta, profiili, out)
        if result.returncode != 0:
            raise Keskeytys('kohdehaaran vertailuartefaktia ei voitu koota: '
                            + (result.stderr.strip().splitlines() or ['?'])[-1][:300])
        self.vaihe('vertailu', 0, f'kohdehaaran {perusta[:12]} artefakti ({profiili})')
        return out

    def kokoa_vertailu(self, rev, profiili, out, asetus_commit=None):
        cmd = python_komento(TOOLS / 'kokoa-vertailuartefakti.py', rev, '--profiili', profiili, '--tulos', out)
        if asetus_commit:
            cmd += ['--asetus-commit', asetus_commit]
        return subprocess.run(cmd, cwd=REPO, capture_output=True, text=True, env=python_ymparisto())

    def tuotanto(self, perusta, out):
        osoitin = show_json(perusta, TUOTANTO)
        if osoitin is None:
            raise Keskeytys(f'kohdehaarasta puuttuu {TUOTANTO}: edellistä tuotantoa ei voi varmentaa')
        vika = tarkista_osoitin(osoitin)
        if vika:
            raise Keskeytys(f'{TUOTANTO}: {vika}')
        lahde = commit(osoitin['lahdecommit'], 'edellisen tuotannon lähdecommit')
        asetus = osoitin.get('asetus_commit')
        if asetus:
            commit(asetus, 'edellisen tuotannon rajauscommit')
        result = self.kokoa_vertailu(lahde, 'tuotanto', out, asetus)
        if result.returncode != 0:
            raise Keskeytys('edellistä tuotantoa ei voitu koota: ' + (result.stderr.strip().splitlines() or ['?'])[-1])
        digest = hashlib.sha256((out / MANIFEST).read_bytes()).hexdigest()
        if digest != osoitin['manifesti_sha256']:
            raise Keskeytys(f'edellisen tuotannon manifesti {digest} ≠ osoittimen {osoitin["manifesti_sha256"]}')
        elava = 'ei verrattu'
        if self.args.elava_url:
            url = self.args.elava_url.rstrip('/') + '/' + MANIFEST
            try:
                # R11: sama tunnistettava pyyntö kuin hallitussa julkaisussa (Cloudflare 1010), ei uudelleenohjauksia.
                live = hashlib.sha256(hae_json(url, {'User-Agent': UA, 'Accept-Encoding': 'identity'})).hexdigest()
            except Keskeytys as error:
                raise Keskeytys(f'tuotannon manifestia ei voitu hakea ({url}): {error}') from None
            if live != digest:
                raise Keskeytys(f'tuotannossa julkaistu manifesti {live} ≠ varmennettu {digest}')
            elava = f'täsmää: {url}'
        self.raportti['edellinen_tuotanto'] = {'lahdecommit': lahde, 'asetus_commit': asetus, 'manifesti_sha256': digest,
                                               'hyvaksyja': osoitin['hyvaksyja'], 'elava_tuotanto': elava}
        self.vaihe('vertailu', 0, f'varmennettu edellinen tuotanto {lahde[:12]} (manifesti {digest[:12]}); elävä: {elava}')
        return out

    # --- 5. L6 ja L11 --------------------------------------------------------------------------------
    def tarkistimet(self, ehdokas, uusi, vanha):
        ajo.tarkista_tyokalut(REPO, 'HEAD')
        exceptions = None
        result = git('show', f'{ehdokas}:{POIKKEUKSET}', check=False)
        if result.returncode == 0:
            exceptions = self.work / 'poikkeukset.json'
            exceptions.write_bytes(result.stdout)
        base = ['--poikkeukset', str(exceptions)] if exceptions else []
        runs = {
            # R9: myös <link rel=stylesheet> -viitteet, koska tuotantoaliaksen selainvälimuisti on 4 h.
            'L6': [str(TOOLS / 'tarkista-js-versiot.py'), str(uusi), '--css']
                  + (['--vertailu', str(vanha), '--molemmat-suunnat'] if vanha else []),
            'L11': [str(TOOLS / 'vertaa-mediamanifestit.py'), '--vanha', str(vanha), '--uusi', str(uusi),
                    '--molemmat-suunnat'] if vanha else None,
        }
        for nimi, cmd in runs.items():
            if cmd is None:
                self.vaihe(nimi, 2, 'ei ajettu: vertailuartefakti puuttuu')
                continue
            report_path = self.work / f'{nimi.lower()}.json'
            proc = subprocess.run(python_komento(*cmd, *base, '--tulos-json', report_path), cwd=REPO,
                                  capture_output=True, text=True, env=python_ymparisto())
            try:
                report = json.loads(report_path.read_text(encoding='utf-8'))
            except (OSError, ValueError):
                self.vaihe(nimi, 2, f'raportti puuttuu (exit {proc.returncode})')
                continue
            code = proc.returncode if proc.returncode in (0, 1, 2) else 2
            if (code == 0) != (report.get('tulos') == 'HYVÄKSYTTY'):
                code = 2  # ristiriitainen exit ja raportti ei saa näyttää hyväksynnältä
            self.vaihe(nimi, code, report.get('syy') or f'{len(report.get("virheet", []))} virhettä',
                       suunnat=report.get('suunnat'), virheet=[v.get('selitys') for v in report.get('virheet', [])][:20],
                       poikkeukset_kaytetty=report.get('poikkeukset_kaytetty'))

    # --- ajo -----------------------------------------------------------------------------------------
    def aja(self):
        args = self.args
        ajo.tarkista_git_asetukset(REPO)
        self.raportti['tyokalut_sha256'] = ajo.tarkista_tyokalut(REPO, 'HEAD')
        if args.kohde not in KOHTEET:
            raise Keskeytys(f'tuntematon kohdehaara {args.kohde!r} (sallitut: {", ".join(KOHTEET)})')
        profiili = KOHTEET[args.kohde]
        perusta = commit(args.perusta, 'kohdehaaran perusta')
        muutos = commit(args.muutos, 'muutos')
        ehdokas, code = self.ehdokas(perusta, muutos)
        if code == 0:
            alue = self.julkaisualue(perusta, ehdokas)
        else:
            alue = self.vaihe('julkaisualue', 1, 'ei ajettu: ehdokkaan Git-puu hylättiin')
        if code != 0 or (alue != 0 and not args.kayttoonotto):
            for nimi in ('kokoaja', 'vertailu', 'L6', 'L11'):
                self.vaihe(nimi, 1, 'ei ajettu: ehdokas tai suojattu muutos hylättiin')
            return
        uusi, code = self.kokoa(ehdokas, profiili)
        if code != 0 or uusi is None:
            # Seuraus ehdokkaan hylkäyksestä: merkitään hylätyiksi, ei koskaan hyväksytyiksi.
            for nimi in ('vertailu', 'L6', 'L11'):
                self.vaihe(nimi, 1, 'ei ajettu: ehdokkaan kokoaminen hylättiin')
            return
        try:
            vanha = self.vertailu(perusta, profiili)
        except Keskeytys as error:
            if not args.kayttoonotto:
                raise
            self.vaihe('vertailu', 2, f'käyttöönottokoe: {error}')
            vanha = None
        self.tarkistimet(ehdokas, uusi, vanha)


def tarkista_osoitin(osoitin):
    if not isinstance(osoitin, dict) or osoitin.get('versio') != 1:
        return 'odotettiin {"versio": 1, ...}'
    sallitut = {'versio', 'kuvaus', 'lahdecommit', 'asetus_commit', 'profiili', 'manifesti_sha256', 'tuotanto_url',
                'hyvaksyja', 'hyvaksytty'}
    if set(osoitin) - sallitut:
        return f'tuntemattomat avaimet {sorted(set(osoitin) - sallitut)}'
    if not HEX40.match(str(osoitin.get('lahdecommit', ''))):
        return 'lahdecommit ei ole 40 heksamerkin SHA'
    if osoitin.get('asetus_commit') is not None and not HEX40.match(str(osoitin['asetus_commit'])):
        return 'asetus_commit ei ole 40 heksamerkin SHA'
    if osoitin.get('profiili') != 'tuotanto':
        return 'profiili on tuotanto'
    if not HEX64.match(str(osoitin.get('manifesti_sha256', ''))):
        return 'manifesti_sha256 ei ole 64 heksamerkkiä'
    if not str(osoitin.get('hyvaksyja', '')).strip():
        return 'hyvaksyja puuttuu'
    try:
        date.fromisoformat(osoitin.get('hyvaksytty'))
    except (TypeError, ValueError):
        return 'hyvaksytty ei ole päivämäärä VVVV-KK-PP'
    return None


def yhteenveto(raportti):
    rivit = [f'## Julkaisuportti ({raportti.get("kohde")}): {raportti["tulos"]}', '']
    e = raportti.get('ehdokas') or {}
    if e:
        rivit.append(f'Ehdokaspuu `{e.get("puu")}` ({e.get("kuvaus")}), perusta `{e.get("perusta", "")[:12]}`, '
                     f'muutos `{e.get("muutos", "")[:12]}`.')
    if raportti.get('syy'):
        rivit.append(f'**Syy:** {raportti["syy"]}')
    rivit += ['', '| Vaihe | Tulos | Selitys |', '| --- | --- | --- |']
    for nimi in VAIHEET:
        v = raportti.get('vaiheet', {}).get(nimi)
        if v:
            rivit.append(f'| {nimi} | {v["tulos"]} | {str(v["selitys"])[:200]} |')
    if raportti.get('suojatut_muutokset'):
        rivit += ['', '**Suojatut tiedostot muuttuvat (vaatii omistajan katselmoinnin):** '
                  + ', '.join(f'`{p}`' for p in raportti['suojatut_muutokset'])]
    if raportti.get('uudet_poikkeukset'):
        rivit += ['', '**Uudet tai muuttuneet poikkeukset (vaatii omistajan hyväksynnän):** '
                  + ', '.join(f'`{p.get("tunniste")}` ({p.get("hyvaksyja")})' for p in raportti['uudet_poikkeukset'])]
    return '\n'.join(rivit) + '\n'


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--kohde', required=True, help='beta tai main')
    parser.add_argument('--perusta', required=True, help='kohdehaaran commit (PR:n base.sha tai pushin before)')
    parser.add_argument('--muutos', required=True, help='PR:n head.sha tai pushin after')
    parser.add_argument('--push', action='store_true', help='ehdokas on --muutos sellaisenaan (push-tapahtuma)')
    parser.add_argument('--odotettu-puu', help='vaadi täsmälleen tämä yhdistetty Git-puu')
    parser.add_argument('--elava-url', help='tuotannon osoite; vertaa sen julkaisu-manifesti.json:iin')
    parser.add_argument('--kayttoonotto', action='store_true', help='ensimmäisen käyttöönoton koe, ei hyväksyntä')
    parser.add_argument('--tyohakemisto')
    parser.add_argument('--tulos-json')
    parser.add_argument('--yhteenveto-md', help='liitä Markdown-yhteenveto tähän tiedostoon')
    args = parser.parse_args(argv)
    portti = Portti(args)
    raportti = portti.raportti
    try:
        portti.aja()
        code = None
    except Keskeytys as error:
        raportti['syy'] = str(error)
        code = 2
    except Exception as error:  # odottamaton virhe ei saa näyttää hyväksynnältä
        raportti['syy'] = f'odottamaton {type(error).__name__}: {error}'
        code = 2
    vaaditut = VAIHEET
    for nimi in vaaditut:
        portti.vaiheet.setdefault(nimi, {'exit': 2, 'tulos': 'KESKEYTYI', 'selitys': 'ei ajettu'})
    codes = [portti.vaiheet[n]['exit'] for n in vaaditut]
    keskeytyi = code is not None
    if code is None:
        code = 2 if 2 in codes else (1 if 1 in codes else 0)
    raportti['vaiheet'] = portti.vaiheet
    if args.kayttoonotto:
        # Käyttöönottokoe ei koskaan ole hyväksyntä. Exit 0 kertoo vain, ettei ajetuissa vaiheissa ollut hylkäyksiä.
        raportti['tulos'] = 'KÄYTTÖÖNOTTOKOE – EI JULKAISUHYVÄKSYNTÄ'
        ajetut = [v['exit'] for v in portti.vaiheet.values()
                  if not str(v['selitys']).startswith(('ei ajettu', 'käyttöönottokoe'))]
        code = 2 if keskeytyi else (1 if 1 in ajetut else 0)
    else:
        raportti['tulos'] = TULOS[code]
    text = json.dumps(raportti, ensure_ascii=False, indent=1)
    print(text)
    if args.tulos_json:
        Path(args.tulos_json).write_text(text + '\n', encoding='utf-8')
    summary = yhteenveto(raportti)
    if args.yhteenveto_md:
        with open(args.yhteenveto_md, 'a', encoding='utf-8') as handle:
            handle.write(summary)
    print(summary, file=sys.stderr)
    if not args.tyohakemisto:
        shutil.rmtree(portti.work, ignore_errors=True)
    return code


if __name__ == '__main__':
    raise SystemExit(main())
