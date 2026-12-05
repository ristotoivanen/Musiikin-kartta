#!/usr/bin/env python3
"""Laske staattisten selain-JavaScriptien tunnisteet niiden toimitetuista tavuista."""

import argparse
import hashlib
import posixpath
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = re.compile(r'''(<script\b[^>]*?\ssrc\s*=\s*)(["'])([^"'?#]+\.js)(?:\?v=[0-9a-f]+)?\2''')


def versioned_scripts(page, html, outputs=None):
    """Versioi yhteiset JavaScript-viitteet ja harjoittelijan vakioniminen bundle."""
    outputs = outputs or {}

    def replace(match):
        prefix, quote, href = match.groups()
        if href.startswith('//') or ':' in href:
            return match.group()
        script = href.lstrip('/') if href.startswith('/') else posixpath.normpath(
            posixpath.join(posixpath.dirname(page), href)
        )
        if script == 'assets/harjoittelija/app.js':
            digest_length = 12  # Sama tunniste kuin betan koonnissa.
        elif re.fullmatch(r'assets/[a-zA-Z0-9_.-]+\.js', script):
            digest_length = 10
        else:
            return match.group()
        source = outputs[script].encode('utf-8') if script in outputs else (ROOT / script).read_bytes()
        version = hashlib.sha256(source).hexdigest()[:digest_length]
        return f'{prefix}{quote}{href}?v={version}{quote}'

    return SRC.sub(replace, html)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--tarkista', action='store_true')
    check = parser.parse_args().tarkista
    paths = [
        *ROOT.glob('*.html'),
        *(ROOT / 'book').glob('*.html'),
        *(ROOT / 'oppi').rglob('*.html'),
        *(ROOT / 'pelit').rglob('*.html'),
    ]
    stale = False
    for path in sorted(paths):
        page = path.relative_to(ROOT).as_posix()
        source = path.read_text(encoding='utf-8')
        updated = versioned_scripts(page, source)
        if updated == source:
            continue
        if check:
            print(f'Vanhentunut JavaScript-tunniste: {page}')
            stale = True
        else:
            path.write_text(updated, encoding='utf-8')
    return stale


if __name__ == '__main__':
    raise SystemExit(main())
