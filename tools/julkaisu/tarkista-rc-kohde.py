#!/usr/bin/env python3
"""L9: väärän RC-yhdistämisen suoja (#225).

GitHub Actionsissa (pull_request, pull_request_target tai push):

    python3 tools/julkaisu/tarkista-rc-kohde.py

Paikallisesti tai testeissä simuloidulla tapahtumalla:

    python3 tools/julkaisu/tarkista-rc-kohde.py --tapahtuma event.json --tapahtumalaji pull_request

Hylkää betaan kohdistuvan muutoksen, jos
  R1  PR:n lähdehaara on julkaisuehdokashaara (oletus release/*),
  R2  PR:ssä on julkaisuehdokkaan tunniste (--rc-tunniste, oletuksena ei yhtään),
  R3  muutos tuo betaan kiinnitetyn RC:n tai julkaisuehdokashaaran kärjen, jota betassa ei vielä ole (tuotantoon rajattu RC,
      myös toisella nimellä tai mainin kautta), tai yhdistää release-haaran merge-commitilla,
  R4  muutos poistaa, nimeää uudelleen tai muuttaa tyypiltään vain esikatseluun kuuluvan sivun
      (oletus otelautaopas-beta.html sekä kohdecommitin julkaisualue.json:n vain_esikatselu).
Tunnisteet eivät ohita R3- tai R4-sääntöä. RC-kiinnitykset luetaan luotetun työkaluversion rekisteristä.

Mainiin kohdistuvat julkaisuehdokkaat ja tavalliset beta-PR:t hyväksytään. Push betaan tarkistetaan
jälkikäteen samoilla säännöillä R3–R4 (hälytys, ei estä jo tehtyä pushia).

Git-tarkistukset tarvitsevat koko historian ja release-haarat (actions/checkout: fetch-depth: 0).
Tulos: exit 0 HYVÄKSYTTY, 1 HYLÄTTY, 2 KESKEYTYI. JSON-raportti tulostetaan stdoutiin.
Tarkistin ei muuta haarasuojausta eikä mitään PR:ää; se vain raportoi.
"""

import argparse
import fnmatch
import json
import os
import re
import subprocess
import sys
from pathlib import Path
sys.path.append(str(Path(__file__).resolve().parent))
from luotettu_ajo import git_ymparisto, yksikasitteinen  # noqa: E402


REPO = Path(__file__).resolve().parents[2]
CONFIG = 'tools/julkaisu/julkaisualue.json'
KIINNITYKSET = Path(__file__).with_name('rc-kiinnitykset.json')
NOLLA = '0' * 40
OLETUS_SUOJATUT = ('otelautaopas-beta.html',)
RELEASE_MERGE = re.compile(r"^Merge (?:pull request #\d+ from \S+?/release/|branch '?release/|remote-tracking branch "
                           r"'?[^/' ]+/release/)", re.M)


class Keskeytys(Exception):
    pass


class GitTiedot:
    """Tapahtuman arviointiin tarvittavat Git-tiedot. Testit voivat korvata tämän valeolio."""

    def __init__(self, root):
        self.root = Path(root)

    def _git(self, *args, check=True):
        result = subprocess.run(['/usr/bin/git', *args], env=git_ymparisto(), cwd=self.root, capture_output=True, text=True)
        if check and result.returncode != 0:
            raise Keskeytys(f'git {" ".join(args)} epäonnistui: {result.stderr.strip()[:300]} '
                            '(tarvitaan koko historia ja release-haarat: fetch-depth: 0)')
        return result

    def commit(self, rev):
        return self._git('rev-parse', '--verify', '--end-of-options', rev + '^{commit}').stdout.strip()

    def merge_base(self, a, b):
        return self._git('merge-base', a, b).stdout.strip()

    def esivanhempi(self, a, b):
        result = self._git('merge-base', '--is-ancestor', a, b, check=False)
        if result.returncode not in (0, 1):
            raise Keskeytys(f'git merge-base --is-ancestor {a} {b}: {result.stderr.strip()[:200]}')
        return result.returncode == 0

    def vain_esikatselu(self, commit):
        result = self._git('show', f'{commit}:{CONFIG}', check=False)
        if result.returncode != 0:
            return []
        try:
            listed = json.loads(result.stdout).get('vain_esikatselu', [])
        except (ValueError, AttributeError):
            raise Keskeytys(f'{commit}:{CONFIG} ei ole kelvollista JSONia')
        return [p for p in listed if isinstance(p, str)]

    def poistot(self, base, head, suojatut):
        """Suojatut polut, jotka head poistaa, nimeää uudelleen tai muuttaa tyypiltään base:sta katsoen."""
        out = self._git('diff', '--name-status', '-M', '--no-color', base, head, '--').stdout
        found = []
        for line in out.splitlines():
            parts = line.split('\t')
            status, old = parts[0], parts[1] if len(parts) > 1 else ''
            if old in suojatut and status[0] in 'DRT':
                found.append({'polku': old, 'tila': status, 'uusi': parts[2] if len(parts) > 2 else None})
        return found

    def rc_karjet(self, mallit):
        refs = []
        for malli in mallit:
            for prefix in ('refs/heads/', 'refs/remotes/*/'):
                out = self._git('for-each-ref', '--format=%(refname) %(objectname)', prefix + malli).stdout
                refs.extend(tuple(line.split(' ', 1)) for line in out.splitlines() if line)
        return sorted(set(refs))

    def yhdistysviestit(self, base, head):
        out = self._git('log', '--merges', '--format=%H%x00%B%x1e', f'{base}..{head}').stdout
        found = []
        for record in out.split('\x1e'):
            if '\x00' in record:
                sha, body = record.strip().split('\x00', 1)
                if RELEASE_MERGE.search(body):
                    found.append({'commit': sha, 'viesti': body.strip().splitlines()[0][:200]})
        return found


def haara_osuu(haara, mallit):
    return any(fnmatch.fnmatchcase(haara, malli) for malli in mallit)


def arvioi(laji, tapahtuma, git, asetukset):
    """Palauttaa (virheet, huomiot, kuvaus). Virheet ovat sääntöjen hylkäyksiä."""
    virheet, huomiot = [], []
    beta, main = asetukset['beta'], asetukset['main']
    mallit = asetukset['rc_haarat']

    def rule(sääntö, selitys, **lisa):
        virheet.append({'sääntö': sääntö, 'selitys': selitys, **lisa})

    if laji in ('pull_request', 'pull_request_target'):
        pr = tapahtuma.get('pull_request') or {}
        try:
            base_ref, head_ref = pr['base']['ref'], pr['head']['ref']
            base_sha, head_sha = pr['base']['sha'], pr['head']['sha']
        except (KeyError, TypeError):
            raise Keskeytys('pull_request-tapahtumasta puuttuu base/head ref tai sha')
        tunnisteet = {item.get('name') for item in pr.get('labels') or [] if isinstance(item, dict)}
        kuvaus = f'PR #{pr.get("number", "?")} {head_ref} -> {base_ref} ({tapahtuma.get("action", "?")})'
        if tapahtuma.get('action') == 'closed':
            huomiot.append('suljettu PR: ei arvioida')
            return virheet, huomiot, kuvaus
        if base_ref == main:
            huomiot.append('mainiin kohdistuva PR: julkaisuehdokas on sallittu, BETA-sivun poisto kuuluu RC:hen')
            return virheet, huomiot, kuvaus
        if base_ref != beta:
            huomiot.append(f'kohdehaara {base_ref} ei kuulu L9:n piiriin')
            return virheet, huomiot, kuvaus
        if haara_osuu(head_ref, mallit):
            rule('R1', f'julkaisuehdokashaara {head_ref} ei saa kohdistua betaan; julkaisuehdokas viedään mainiin')
        rc_tunnisteet = sorted(tunnisteet & set(asetukset['rc_tunnisteet']))
        if rc_tunnisteet:
            rule('R2', f'PR:ssä on julkaisuehdokkaan tunniste {rc_tunnisteet}, mutta kohde on beta')
        alku = git.merge_base(base_sha, head_sha)
        muutos_alku, muutos_loppu = alku, head_sha
    elif laji == 'push':
        ref = tapahtuma.get('ref')
        before, after = tapahtuma.get('before'), tapahtuma.get('after')
        kuvaus = f'push {ref} {str(before)[:8]}..{str(after)[:8]}'
        tunnisteet = set()
        if ref != f'refs/heads/{beta}':
            huomiot.append(f'{ref} ei ole beta: ei arvioida')
            return virheet, huomiot, kuvaus
        if not after or after == NOLLA:
            huomiot.append('haaran poisto: ei arvioida')
            return virheet, huomiot, kuvaus
        if not before or before == NOLLA:
            huomiot.append('uusi haara: vertailukohtaa ei ole, R3–R4 ohitetaan')
            return virheet, huomiot, kuvaus
        base_sha = muutos_alku = before
        muutos_loppu = after
    else:
        raise Keskeytys(f'tapahtumalaji {laji!r} ei ole tuettu (pull_request, pull_request_target, push)')

    # R3: tuotantoon rajatun RC:n historia tai release-haaran yhdistys.
    karjet = []
    kiinnitetyt = [('kiinnitetty RC', sha) for sha in asetukset.get('rc_kiinnitykset', ())]
    for ref, sha in [*git.rc_karjet(mallit), *kiinnitetyt]:
        if git.esivanhempi(sha, muutos_loppu) and not git.esivanhempi(sha, base_sha):
            karjet.append({'ref': ref, 'commit': sha})
    viestit = git.yhdistysviestit(muutos_alku, muutos_loppu)
    if karjet or viestit:
        rule('R3', 'muutos tuo betaan julkaisuehdokkaan historian, jota betassa ei ole', karjet=karjet,
             yhdistykset=viestit)
    # R4: vain esikatseluun kuuluvan sivun poisto betasta.
    suojatut = sorted(set(asetukset['suojatut']) | set(git.vain_esikatselu(base_sha)))
    poistot = git.poistot(muutos_alku, muutos_loppu, suojatut)
    if poistot:
        rule('R4', 'muutos poistaa betasta vain esikatseluun kuuluvan sivun', poistot=poistot)
    huomiot.append(f'suojatut polut: {suojatut}')
    return virheet, huomiot, kuvaus


def lue_kiinnitykset(path):
    try:
        data = json.loads(path.read_text(encoding='utf-8'))
    except (OSError, ValueError) as error:
        raise Keskeytys(f'RC-kiinnityksiä ei voitu lukea: {error}') from error
    if not isinstance(data, dict) or set(data) != {'versio', 'rc'} or data['versio'] != 1:
        raise Keskeytys('RC-kiinnitysten skeema on virheellinen')
    commits = data['rc']
    if (not isinstance(commits, list)
            or any(not isinstance(sha, str) or not re.fullmatch('[0-9a-f]{40}', sha) or sha == NOLLA
                   for sha in commits) or len(set(commits)) != len(commits)):
        raise Keskeytys('RC-kiinnitykset vaativat yksilölliset, täydet commit-SHA:t')
    return commits


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--tapahtuma', default=os.environ.get('GITHUB_EVENT_PATH'), help='tapahtuman JSON')
    parser.add_argument('--tapahtumalaji', default=os.environ.get('GITHUB_EVENT_NAME'))
    parser.add_argument('--repo', default=str(REPO), help='Git-työpuu (oletus tämä repo)')
    parser.add_argument('--beta', default='beta')
    parser.add_argument('--main', default='main')
    parser.add_argument('--rc-haara', action='append', help='julkaisuehdokashaaran malli (oletus release/*)')
    parser.add_argument('--rc-tunniste', action='append', default=[], help='julkaisuehdokkaan tunniste (label)')
    parser.add_argument('--suojattu', action='append', help='lisää vain esikatseluun kuuluva polku')
    parser.add_argument('--rc-kiinnitykset', type=Path, default=KIINNITYKSET)
    parser.add_argument('--tulos-json')
    args = parser.parse_args(argv)
    asetukset = {'beta': args.beta, 'main': args.main, 'rc_haarat': args.rc_haara or ['release/*'],
                 'rc_tunnisteet': args.rc_tunniste, 'suojatut': list(OLETUS_SUOJATUT) + (args.suojattu or [])}
    raportti = {'tarkistin': 'L9', 'tapahtumalaji': args.tapahtumalaji}
    try:
        if not args.tapahtuma or not args.tapahtumalaji:
            raise Keskeytys('anna --tapahtuma ja --tapahtumalaji (tai GITHUB_EVENT_PATH ja GITHUB_EVENT_NAME)')
        try:
            tapahtuma = json.loads(Path(args.tapahtuma).read_text(encoding='utf-8'))
        except (OSError, UnicodeDecodeError, ValueError) as error:
            raise Keskeytys(f'tapahtumaa ei voi lukea: {error}')
        asetukset['rc_kiinnitykset'] = lue_kiinnitykset(args.rc_kiinnitykset)
        virheet, huomiot, kuvaus = arvioi(args.tapahtumalaji, tapahtuma, GitTiedot(args.repo), asetukset)
        raportti.update(tulos='HYLÄTTY' if virheet else 'HYVÄKSYTTY', kuvaus=kuvaus, virheet=virheet, huomiot=huomiot)
        code = 1 if virheet else 0
    except Keskeytys as error:
        raportti.update(tulos='KESKEYTYI', syy=str(error))
        code = 2
    except Exception as error:  # odottamaton virhe ei saa näyttää hyväksynnältä
        raportti.update(tulos='KESKEYTYI', syy=f'odottamaton {type(error).__name__}: {error}')
        code = 2
    text = json.dumps(raportti, ensure_ascii=False, indent=1)
    print(text)
    if args.tulos_json:
        Path(args.tulos_json).write_text(text + '\n', encoding='utf-8')
    print(f'L9: {raportti["tulos"]}' + (f' – {raportti.get("syy")}' if raportti.get('syy') else ''), file=sys.stderr)
    for virhe in raportti.get('virheet', []):
        print(f'  {virhe["sääntö"]}: {virhe["selitys"]}', file=sys.stderr)
    return code


if __name__ == '__main__':
    raise SystemExit(main())
