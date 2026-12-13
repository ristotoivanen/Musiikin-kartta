#!/usr/bin/env python3
"""Kokoa nimetyn Git-puun rajattu Pages-artefakti paikallisesti."""

import argparse
import sys
import shutil
import subprocess
import tarfile
import tempfile
from pathlib import Path, PurePosixPath

sys.path.append(str(Path(__file__).resolve().parent))
from luotettu_ajo import git_ymparisto  # noqa: E402

REPO = Path(__file__).resolve().parents[2]
ROOT_FILES = {
    'LICENSE', 'index.html', 'harjoitustaustat.html', 'kitaraharjoittelija.html', 'kitaratreeni.html',
    'musapelit.html', 'otelautaharjoittelija.html', 'riffikaiku.html', 'savelverkko.html',
    'sointipaja-prototyyppi.html', 'soittopakki.html', 'pdf/musiikin-kartta.pdf',
    'pdf/musiikin-kartta-771cdc070e.pdf', 'functions/assets/audio/[[path]].ts', 'functions/pdf/[[path]].ts',
}
NOTICES = {
    'assets/audio/AANITTEET-LISENSSI.md',
    'assets/audio/harjoittelija/README.md',
    'assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/README.md',
    'assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/README.md',
    'assets/audio/soinnut/LAHTEET.md',
    'assets/audio/soinnut/LICENSE-CC0-1.0.txt',
    'assets/harjoittelija/THIRD-PARTY-NOTICES.txt',
    'assets/riffikaiku/THIRD-PARTY-NOTICES.txt',
    'pelit/ensikeikka/THIRD-PARTY-NOTICES.txt',
}
ASSET_TYPES = {'.css', '.js', '.svg', '.png', '.jpg', '.webp'}
AUDIO_TYPES = {'.mp3', '.m4a', '.ogg', '.wav'}


def allowed(name):
    if name in ROOT_FILES or name in NOTICES:
        return True
    path = PurePosixPath(name)
    if any(part.startswith('.') for part in path.parts):
        return False
    top = path.parts[0]
    suffix = path.suffix
    if top in ('book', 'oppi'):
        return suffix in {'.html', '.css', '.svg'}
    if path.parts[:2] == ('assets', 'audio'):
        return suffix in AUDIO_TYPES
    if top == 'assets':
        return suffix in ASSET_TYPES
    if name == 'pelit/ensikeikka/index.html' or name.startswith('pelit/ensikeikka/assets/'):
        return suffix in {'.html', '.css', '.js'}
    return top == 'images' and suffix in {'.svg', '.png', '.jpg', '.webp'}


def git(*args):
    return subprocess.check_output(['/usr/bin/git', *args], env=git_ymparisto(), cwd=REPO)


def collect(tree):
    files = set()
    for entry in git('ls-tree', '-r', '-z', tree).split(b'\0'):
        if not entry:
            continue
        metadata, raw_name = entry.split(b'\t', 1)
        name = raw_name.decode()
        if name == 'otelautaopas-beta.html':
            raise SystemExit('BETA-opas on yhä Git-puun sivu. Anna K4:n sisältävä RC-commit.')
        if allowed(name):
            mode, kind, _ = metadata.split()
            if kind != b'blob' or mode not in (b'100644', b'100755'):
                raise SystemExit(f'Julkaistava polku ei ole tavallinen tiedosto: {name}')
            files.add(name)
    missing = (ROOT_FILES | NOTICES) - files
    if missing:
        raise SystemExit('Git-puusta puuttuvat: ' + ', '.join(sorted(missing)))
    return files


def extract(tree, files, output):
    with subprocess.Popen(['/usr/bin/git', 'archive', '--format=tar', tree, '--', *sorted(files)],
                          env=git_ymparisto(), cwd=REPO, stdout=subprocess.PIPE) as archive:
        with tarfile.open(fileobj=archive.stdout, mode='r|') as stream:
            for member in stream:
                if member.isdir():
                    continue
                if not member.isfile() or member.name not in files:
                    raise SystemExit(f'Odottamaton arkistopolku: {member.name}')
                path = output / member.name
                path.parent.mkdir(parents=True, exist_ok=True)
                with stream.extractfile(member) as source, path.open('xb') as target:
                    shutil.copyfileobj(source, target)
        if archive.wait() != 0:
            raise SystemExit('Git-arkisto epäonnistui.')
    written = {str(path.relative_to(output)) for path in output.rglob('*') if path.is_file()}
    if written != files:
        raise SystemExit('Git-arkiston polut eivät vastaa sallittua luetteloa.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('revision', help='RC-commit tai paikallinen viite, esimerkiksi HEAD')
    parser.add_argument('output', type=Path, help='Uusi tyhjästä luotava hakemisto työpuun ulkopuolella')
    args = parser.parse_args()
    commit = git('rev-parse', '--verify', '--end-of-options', args.revision + '^{commit}').decode().strip()
    tree = git('rev-parse', commit + '^{tree}').decode().strip()
    files = collect(tree)
    output = args.output.resolve()
    if output.is_relative_to(REPO):
        raise SystemExit('Tuloshakemiston pitää olla RC-työpuun ulkopuolella.')
    if output.exists():
        raise SystemExit(f'Tuloshakemisto on jo olemassa: {output}')
    with tempfile.TemporaryDirectory(dir=output.parent, prefix='rc-') as staged:
        publish = Path(staged) / 'site'
        publish.mkdir()
        extract(tree, files, publish)
        publish.rename(output)
    print(f'RC {commit} ({tree}), {len(files)} tiedostoa → {output}')


if __name__ == '__main__':
    main()
