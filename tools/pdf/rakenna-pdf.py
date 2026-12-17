#!/usr/bin/env python3
"""Kokoaa oppaan osat yhdeksi tulostettavaksi PDF:ksi.

Käyttö repon juuresta:

    python3 tools/pdf/rakenna-pdf.py

Ilman --out-valitsinta PDF versioidaan sisältötiivisteelliseen osoitteeseen
pdf/musiikin-kartta-<sha256:10>.pdf ja linkit päivitetään (tools/pdf/versioi-pdf.py,
#225 H5). Pysyvä osoite pdf/musiikin-kartta.pdf on jäädytetty, eikä sitä kirjoiteta.
--out polku kirjoittaa vain annettuun polkuun (CI ja testit). Skripti tarvitsee
Chromen tai Chromiumin. Polun voi antaa CHROME-ympäristömuuttujalla.
Eristetyssä CI-ympäristössä CHROME_NO_SANDBOX=1 sallii tulostuksen ilman
Chromiumin sandboxia, jos käyttöjärjestelmä estää sen käynnistymisen.

Lähteenä ovat book-kansion HTML-sivut sellaisinaan. Skripti
  * kokoaa kannen, sisällysluettelon, osat 1–11 ja liitteet,
  * vaihtaa ääniesimerkkien soittimet linkeiksi verkkoversioon,
  * avaa vastaukset (<details>) näkyviin,
  * muuttaa osien väliset linkit PDF:n sisäisiksi ja muut linkit
    osoittamaan verkkosivustoon,
  * tulostaa PDF:n kahdesti, jotta sisällysluetteloon saadaan sivunumerot.
"""

import argparse
import datetime
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BOOK = ROOT / 'book'
HERE = Path(__file__).resolve().parent
FONT_DIR = HERE / 'fonts'
FONT_STYLES = (('Regular', 400, 'normal'), ('Bold', 700, 'normal'),
               ('Italic', 400, 'italic'), ('BoldItalic', 700, 'italic'))
JAADYTETTY = ROOT / 'pdf' / 'musiikin-kartta.pdf'
SITE = 'https://rinnepelto.com'
PARTS = [f'osa-{n}' for n in range(1, 12)]
APPENDICES = ['sanasto', 'h-savelnimen-alkupera']
DOCS = PARTS + APPENDICES
# PDF:n kansikuvaus kuuluu teoriaoppaaseen, ei vaihtuvaan etusivun HTML-rakenteeseen.
PDF_DESCRIPTION = 'Opi musiikin perusteet, ymmärrä soinnut ja löydä sävelet kitaralta.'


# ---------------------------------------------------------------- HTML

def between(text, start_re, end_re, name):
    m = re.search(start_re + r'(.*?)' + end_re, text, re.S)
    if not m:
        sys.exit(f'{name}: ei löytynyt kohtaa {start_re}')
    return m.group(1)


def plain(fragment):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', fragment)).strip()


def site_url(path):
    """book/osa-1.html -> https://rinnepelto.com/book/osa-1"""
    path = path.replace(os.sep, '/')
    if path == 'index.html':
        return SITE + '/'
    return f'{SITE}/{path[:-5] if path.endswith(".html") else path}'


def rewrite_href(href, slug):
    if href.startswith(('http://', 'https://', 'mailto:')):
        return href
    if href.startswith('#'):
        return f'#{slug}-{href[1:]}' if len(href) > 1 else f'#{slug}'
    m = re.match(r'([^?#]*)(\?[^#]*)?(#.*)?$', href)
    path, query, frag = m.group(1), m.group(2) or '', m.group(3) or ''
    target = os.path.normpath(os.path.join('book', path)) if path else f'book/{slug}.html'
    name = Path(target).stem
    if Path(target).parent == Path('book') and name in DOCS and not query:
        return f'#{name}-{frag[1:]}' if len(frag) > 1 else f'#{name}'
    return site_url(target) + query + frag


def transform(fragment, slug):
    """Muokkaa yhden sivun sisällön koosteeseen sopivaksi."""

    def audio_link(m):
        label = re.search(r'aria-labelledby="([^"]+)"', m.group(1))
        anchor = f'#{label.group(1).split()[0]}' if label else ''
        url = f'{SITE}/book/{slug}{anchor}'
        shown = url.split('://', 1)[1]
        return f'<p class="listen-link">Kuuntele verkossa: <a href="{url}">{shown}</a></p>'

    s = re.sub(r'<audio\b([^>]*)>.*?</audio>', audio_link, fragment, flags=re.S)
    s = re.sub(r'\s*<a class="primary-link"[^>]*>.*?</a>', '', s, flags=re.S)
    s = re.sub(r'<details(?![^>]*\sopen)', '<details open', s)
    s = re.sub(r'(?<=\s)(id|for)="([^"]+)"', lambda m: f'{m.group(1)}="{slug}-{m.group(2)}"', s)
    s = re.sub(r'(?<=\s)(aria-labelledby|aria-describedby)="([^"]+)"',
               lambda m: f'{m.group(1)}="' + ' '.join(f'{slug}-{t}' for t in m.group(2).split()) + '"', s)
    s = re.sub(r'(?<=\s)href="([^"]*)"', lambda m: f'href="{rewrite_href(m.group(1), slug)}"', s)

    def absolute_src(m):
        src = m.group(1)
        if re.match(r'[a-z]+:', src):
            return m.group(0)
        return f'src="{(BOOK / src).resolve().as_uri()}"'

    return re.sub(r'(?<=\s)src="([^"]*)"', absolute_src, s)


def read_doc(slug):
    text = (BOOK / f'{slug}.html').read_text(encoding='utf-8')
    head = between(text, r'<head>', r'</head>', slug)
    hero = between(text, r'<header class="hero">\s*<div class="frame">', r'</div>\s*</header>', slug)
    article = between(text, r'<article>', r'</article>', slug)
    label = plain(between(hero, r'<p class="part-number">', r'</p>', slug))
    title = plain(between(hero, r'<h1>', r'</h1>', slug))
    chapters = []
    for m in re.finditer(r'<section class="chapter" id="([^"]+)">(.*?)</section>', article, re.S):
        num = re.search(r'<p class="chapter-number">(.*?)</p>', m.group(2), re.S)
        h2 = re.search(r'<h2>(.*?)</h2>', m.group(2), re.S)
        chapters.append({
            'id': f'{slug}-{m.group(1)}',
            'num': plain(num.group(1)).replace('Luku', '').strip() if num else '',
            'title': plain(h2.group(1)) if h2 else m.group(1),
        })
    if slug in APPENDICES:
        hero = re.sub(r'(<p class="part-number">).*?(</p>)', r'\1Liite\2', hero, flags=re.S)
        label = 'Liite'
    return {
        'slug': slug,
        'styles': re.findall(r'<style>(.*?)</style>', head, re.S),
        'label': label.split('·')[0].strip(),
        'title': title,
        'chapters': chapters,
        'body': transform(f'<header class="hero">{hero}</header>\n<article>{article}</article>', slug),
    }


def toc_row(href, inner, page):
    return (f'<div class="toc-row"><a href="#{href}">{inner}</a>'
            f'<span class="dots"></span><span class="toc-page">{page}</span></div>')


def lahteiden_epoch(salli_matala=False):
    """PDF:n lähteiden viimeisimmän commitin aika (Unix-sekunnit) täydestä Git-historiasta.

    Matalassa kloonissa (esim. actions/checkout oletussyvyys 1) git log antaisi HEAD-commitin ajan, joka riippuu
    kloonin syvyydestä eikä lähteistä. Siksi matala klooni hylätään: julkaisu-CI hakee täyden historian
    (fetch-depth: 0) tai antaa SOURCE_DATE_EPOCH-arvon itse (#225 J9).
    """
    shallow = subprocess.run(['git', 'rev-parse', '--is-shallow-repository'], cwd=HERE, capture_output=True, text=True)
    if shallow.returncode != 0:
        return None
    if shallow.stdout.strip() == 'true' and not salli_matala:
        sys.exit('Matala Git-klooni: koontipäivä riippuisi kloonin syvyydestä. Hae täysi historia (fetch-depth: 0) '
                 'tai anna SOURCE_DATE_EPOCH.')
    # Vain PDF:n lähteet: kootut sivut, niiden tyylit ja kokoaja. Ei book/index.html:ää eikä
    # versioi-pdf.py:tä, joiden linkkimuutokset muuten muuttaisivat päivää (ja nimeä) kehänä.
    # Git ajetaan lähteiden omasta hakemistosta absoluuttisin poluin, ei ROOT:sta: koonti on sama
    # riippumatta työhakemistosta tai siitä, onko ROOT korvattu (esim. #151:n lähdetesti).
    lahteet = [BOOK / f'{d}.html' for d in DOCS] + [BOOK / 'reader.css', HERE / 'kooste.css', HERE / 'rakenna-pdf.py']
    lahteet += sorted(FONT_DIR.glob('*.ttf'))
    r = subprocess.run(['git', 'log', '-1', '--format=%ct', '--', *map(str, lahteet)],
                       cwd=HERE, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 and r.stdout.strip() else None


def koontipaiva(tiukka=True):
    """Toistettava koontipäivä (#225 J3): SOURCE_DATE_EPOCH tai oppaan lähteiden viimeisimmän commitin päivä (UTC).

    Sama sisältö tuottaa näin saman PDF:n ja saman sisältötiivisteellisen nimen koontipäivästä riippumatta.
    tiukka=True (PDF-koonti): matala klooni ilman SOURCE_DATE_EPOCHia pysähtyy. tiukka=False vain pelkkään
    lähde-HTML:ään (lähdetestit, ei julkaista): matalassa kloonissa päivä on silloin HEAD-commitin päivä.
    """
    epoch = os.environ.get('SOURCE_DATE_EPOCH')
    if epoch is None:
        epoch = lahteiden_epoch(salli_matala=not tiukka)
    if epoch is None or not epoch.isdigit():
        sys.exit('Koontipäivää ei voitu päätellä: PDF:n lähteet eivät ole Git-työpuussa. Anna SOURCE_DATE_EPOCH '
                 '(esim. lähteiden viimeisimmän commitin aika); koontihetkeä ei käytetä.')
    return datetime.datetime.fromtimestamp(int(epoch), datetime.timezone.utc).date()


PDF_PAIVAYS = re.compile(rb"/(CreationDate|ModDate) \(D:\d{14}\+00'00'\)")


def vakioi_paivaykset(data, paiva):
    """Korvaa Chromen koontihetken saman pituisella koontipäivällä, jotta xref-siirtymät säilyvät."""
    leima = paiva.strftime('%Y%m%d').encode() + b'000000'
    uusi, maara = PDF_PAIVAYS.subn(lambda m: b'/' + m.group(1) + b" (D:" + leima + b"+00'00')", data)
    if maara != 2 or len(uusi) != len(data):
        sys.exit(f'PDF:n päiväyksiä ei voitu vakioida ({maara} osumaa); Chromen muoto on muuttunut.')
    return uusi


def font_css():
    faces = []
    for family in ('Sans', 'Mono'):
        for name, weight, style in FONT_STYLES:
            path = FONT_DIR / f'Liberation{family}-{name}.ttf'
            if not path.is_file():
                sys.exit(f'Kiinnitetty PDF-fontti puuttuu: {path.name}')
            faces.append(f'@font-face {{ font-family: "Liberation {family} PDF"; font-weight: {weight}; '
                         f'font-style: {style}; src: url("{path.as_uri()}") format("truetype"); }}')
    music = FONT_DIR / 'NotoMusic-Regular.ttf'
    if not music.is_file():
        sys.exit(f'Kiinnitetty PDF-fontti puuttuu: {music.name}')
    faces.append(f'@font-face {{ font-family: "Noto Music PDF"; font-weight: 100 900; '
                 f'src: url("{music.as_uri()}") format("truetype"); unicode-range: U+266D-266F; }}')
    return '\n'.join(faces)


def build_html(docs, pages, paiva=None):
    def page_of(target):
        return pages.get(target, '00')

    # PDF-koonti (main) antaa tiukasti kiinnitetyn päivän; lähdetesteissä päivällä ei ole julkaisuvaikutusta.
    today = paiva or koontipaiva(tiukka=False)

    toc = []
    for d in docs:
        rows = ''
        for c in d['chapters']:
            if c['num']:
                inner = '<span class="toc-num">%s</span>%s' % (c['num'], c['title'])
                rows += '<li>%s</li>' % toc_row(c['id'], inner, page_of(c['id']))
        inner = '<span class="toc-part-label">%s</span> · %s' % (d['label'], d['title'])
        part = toc_row(d['slug'], inner, page_of(d['slug']))
        chapters = '<ol class="toc-chapters">%s</ol>' % rows if rows else ''
        toc.append('<li class="toc-part">%s%s</li>' % (part, chapters))

    styles = [font_css(), (BOOK / 'reader.css').read_text(encoding='utf-8')]
    for d in docs:
        styles += d['styles']
    styles.append((HERE / 'kooste.css').read_text(encoding='utf-8'))

    parts = '\n'.join(f'<section class="part" id="{d["slug"]}">\n{d["body"]}\n</section>' for d in docs)
    return f'''<!DOCTYPE html>
<html lang="fi">
<head>
<meta charset="utf-8">
<title>Musiikin kartta</title>
{''.join(f'<style>{s}</style>' for s in styles)}
</head>
<body class="print-book">
<section class="cover">
  <p class="kicker">Tulostettava versio</p>
  <h1>Musiikin <span>kartta</span></h1>
  <p class="tagline">{PDF_DESCRIPTION}</p>
  <div class="cover-meta">
    <p>Koottu verkko-oppaasta {today.day}.{today.month}.{today.year}.</p>
    <p>Ääniesimerkit, otelautaharjoittelija ja harjoitustaustat: <a href="{SITE}/">rinnepelto.com</a></p>
  </div>
</section>
<nav class="book-toc" aria-labelledby="sisallys">
  <h1 id="sisallys">Sisällys</h1>
  <ol class="toc-parts">{''.join(toc)}</ol>
  <p class="toc-note">Ääniesimerkkien kohdalla on osoite, josta esimerkin voi kuunnella verkossa.
  Harjoitusten vastaukset ovat heti tehtävän alla. Verkkoversiossa ne ovat piilossa, kunnes avaat ne.</p>
</nav>
{parts}
</body>
</html>
'''


def check_links(html):
    ids = set(re.findall(r'(?<=\s)id="([^"]+)"', html))
    missing = sorted({h for h in re.findall(r'href="#([^"]+)"', html) if h not in ids})
    for h in missing:
        print(f'Varoitus: sisäinen linkki #{h} ei osoita mihinkään.', file=sys.stderr)


# ---------------------------------------------------------------- PDF

def find_chrome():
    candidates = [os.environ.get('CHROME'),
                  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
                  '/Applications/Chromium.app/Contents/MacOS/Chromium']
    candidates += [shutil.which(n) for n in
                   ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome')]
    for c in candidates:
        if c and Path(c).exists():
            return c
    sys.exit('Chromea ei löytynyt. Anna polku CHROME-ympäristömuuttujalla.')


def print_pdf(chrome, html_path, pdf_path, profile):
    # Linux-CI voi estää Chromiumin hiekkalaatikon. Poista se vain erillisellä
    # asetuksella luotetussa eristetyssä tulostusympäristössä.
    sandbox_flags = ['--no-sandbox'] if os.environ.get('CHROME_NO_SANDBOX') == '1' else []
    try:
        subprocess.run([chrome, '--headless=new', '--disable-gpu', '--no-first-run',
                        '--no-default-browser-check', f'--user-data-dir={profile}',
                        '--no-pdf-header-footer', '--generate-pdf-document-outline',
                        *sandbox_flags, f'--print-to-pdf={pdf_path}', html_path.as_uri()],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True)
    except subprocess.CalledProcessError as err:
        # Älä piilota tulostimen todellista virhettä CI:ssä.
        sys.exit(f'Chromium PDF-tulostus epäonnistui (exit {err.returncode}):\n'
                 f'{(err.stderr or "")[-4000:]}')


def pdf_objects(data):
    """Lukee PDF:n xref-taulukon ja palauttaa objektien sisällön numeron mukaan."""
    start = int(re.findall(rb'startxref\s+(\d+)', data)[-1])
    m = re.match(rb'xref\s+(\d+)\s+(\d+)\s+', data[start:])
    first, count, pos = int(m.group(1)), int(m.group(2)), start + m.end()
    offsets = {}
    for i in range(count):
        entry = data[pos + 20 * i:pos + 20 * i + 18].split()
        if entry[2] == b'n':
            offsets[first + i] = int(entry[0])

    def obj(n):
        body = data[offsets[n]:]
        return body[:body.index(b'endobj')]
    return obj


def destination_pages(pdf_path):
    """Palauttaa nimettyjen kohteiden sivunumerot ({'osa-1-asteikot': 7, ...})."""
    data = pdf_path.read_bytes()
    obj = pdf_objects(data)
    root = int(re.search(rb'/Root\s+(\d+)\s+0\s+R', data[data.rindex(b'trailer'):]).group(1))
    catalog = obj(root)
    pages_root = int(re.search(rb'/Pages\s+(\d+)\s+0\s+R', catalog).group(1))

    order = []

    def walk(n):
        node = obj(n)
        kids = re.search(rb'/Kids\s*\[(.*?)\]', node, re.S)
        if kids and re.search(rb'/Type\s*/Pages\b', node):
            for k in re.findall(rb'(\d+)\s+0\s+R', kids.group(1)):
                walk(int(k))
        else:
            order.append(n)
    walk(pages_root)
    page_no = {n: i + 1 for i, n in enumerate(order)}

    dests = re.search(rb'/Dests\s+(\d+)\s+0\s+R', catalog)
    if not dests:
        return {}
    result = {}
    for name, page in re.findall(rb'/([^\s/\[\]<>()]+)\s*\[\s*(\d+)\s+0\s+R', obj(int(dests.group(1)))):
        name = re.sub(rb'#([0-9A-Fa-f]{2})', lambda m: bytes([int(m.group(1), 16)]), name)
        result[name.decode('utf-8')] = page_no.get(int(page), '?')
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('-o', '--out', type=Path,
                        help='PDF-tiedoston polku; oletus: versioi tiivisteosoitteeseen ja päivitä linkit')
    parser.add_argument('--html', type=Path, help='tallenna myös koottu HTML tähän tiedostoon')
    parser.add_argument('--lahteiden-epoch', action='store_true',
                        help='tulosta PDF:n lähteiden SOURCE_DATE_EPOCH täydestä historiasta ja lopeta (julkaisu-CI)')
    args = parser.parse_args()
    if args.lahteiden_epoch:
        epoch = lahteiden_epoch()
        if not epoch:
            sys.exit('PDF:n lähteet eivät ole Git-työpuussa: SOURCE_DATE_EPOCH on annettava.')
        print(epoch)
        return
    if args.out is not None and args.out.resolve() == JAADYTETTY.resolve():
        parser.error('pdf/musiikin-kartta.pdf on jäädytetty (#225 H5); jätä --out pois, jolloin PDF versioidaan')
    paiva = koontipaiva()  # tiukka: kiinnitetään ennen Chromea, matala klooni ilman epochia pysähtyy
    versioi = args.out is None
    if versioi:
        koonti = Path(tempfile.mkdtemp(prefix='musiikin-kartta-pdf-'))
        args.out = koonti / 'musiikin-kartta.pdf'

    docs = [read_doc(slug) for slug in DOCS]
    chrome = find_chrome()
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        html_path, pdf_path = tmp / 'musiikin-kartta.html', tmp / 'musiikin-kartta.pdf'
        pages = {}
        for _ in range(3):
            html = build_html(docs, pages, paiva)
            html_path.write_text(html, encoding='utf-8')
            print_pdf(chrome, html_path, pdf_path, tmp / 'profiili')
            found = destination_pages(pdf_path)
            targets = [d['slug'] for d in docs] + [c['id'] for d in docs for c in d['chapters'] if c['num']]
            new_pages = {t: found.get(t, '?') for t in targets}
            if new_pages == pages:
                break
            pages = new_pages
        else:
            print('Varoitus: sivunumerot eivät vakiintuneet.', file=sys.stderr)

        check_links(html)
        if '?' in pages.values():
            print('Varoitus: osan kohteiden sivunumeroa ei löytynyt.', file=sys.stderr)
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_bytes(vakioi_paivaykset(pdf_path.read_bytes(), paiva))
        if args.html:
            args.html.write_text(html, encoding='utf-8')

    total = len(re.findall(rb'/Type\s*/Page[^s]', args.out.read_bytes()))
    if versioi:
        import runpy
        tulos = runpy.run_path(str(HERE / 'versioi-pdf.py'), run_name='versioi_pdf')['versioi'](args.out, ROOT)
        shutil.rmtree(args.out.parent, ignore_errors=True)
        print(f'{tulos}: {total} sivua (linkit päivitetty)')
        return
    print(f'{args.out.relative_to(ROOT) if args.out.is_relative_to(ROOT) else args.out}: {total} sivua')


if __name__ == '__main__':
    main()
