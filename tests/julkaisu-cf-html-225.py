#!/usr/bin/env python3
"""#225 H4: Cloudflaren HTML-lisäysten erottelu ja mutaatiotestit (synteettiset tunnisteet, ei verkkoa).

Mutaatiot osoittavat, ettei erottelu peitä sivuston omia HTML- tai JavaScript-muutoksia. Vertailuna on H-ARK P4:n
alkuperäinen, väljä normalisointi (VANHA): testit näyttävät, mitkä mutaatiot se olisi peittänyt.
"""
import re
import sys
import unittest
from pathlib import Path

TOOLS = Path(__file__).resolve().parent.parent / 'tools/julkaisu'
sys.path.insert(0, str(TOOLS))
import cf_html  # noqa: E402

ISANTA = 'rinnepelto.com'
TOK = 'ab' * 16
PA = ("<!-- Cloudflare Pages Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' "
      f"data-cf-beacon='{{\"token\": \"{TOK}\"}}'></script><!-- Cloudflare Pages Analytics -->").encode()
CH = ("<script>(function(){function c(){var b=a.contentDocument||(a.contentWindow&&a.contentWindow.document);"
      "if(b){var d=b.createElement('script');d.innerHTML=\"window.__CF$cv$params={r:'0123456789abcdef',"
      "t:'MTc5NjczNjc0MQ=='};var l=window.parent.location,o;try{o=new URL(l.origin).origin}catch(e)"
      "{try{o=new URL(new URL(l.href).origin).origin}catch(e){o=''}}"
      "var u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=fedcba9876543210',a=document.createElement('script');"
      "a.src=o?new URL(u,o).href:u;document.getElementsByTagName('head')[0].appendChild(a);\";"
      "b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');"
      "a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';"
      "a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();"
      "else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);"
      "else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);"
      "'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script>").encode()
RUM = ('<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js/v' + 'c' * 45 + '" '
       'integrity="sha512-' + 'Q' * 86 + '==" data-cf-beacon=\'{"version":"2024.11.0","token":"' + TOK
       + '","r":1,"spa":2}\' crossorigin="anonymous"></script>\n').encode()
ANKKURI = (f'<a href="https://{ISANTA}/cdn-cgi/content?id=' + 'x' * 120 + '" aria-hidden="true" rel="nofollow noopener" '
           'style="display: none !important; visibility: hidden !important"></a>').encode()
SIVU = (b'<!DOCTYPE html>\n<html lang="fi">\n<head>\n<meta charset="utf-8">\n<title>Musiikin kartta</title>\n'
        b'<script src="assets/a.js?v=0123456789"></script>\n</head>\n<body>\n<h1>Otsikko</h1>\n'
        b'<script type="module" src="assets/app.js?v=abcdef0123"></script>\n<script>const x = 1;</script>\n'
        b'</body>\n</html>\n')


def elava(sivu=SIVU, *, ankkuri=False, lohkot=(PA, CH, RUM)):
    i = sivu.rfind(b'</body>')
    out = sivu[:i] + b''.join(lohkot) + sivu[i:]
    if ankkuri:
        j = re.search(rb'<body[^>]*>', out).end()
        out = out[:j] + ANKKURI + out[j:]
    return out


def vanha(b):
    """H-ARK P4:n ensimmäinen väljä normalisointi (jalkivarmennus.py, 8.12.2026)."""
    for r in [re.compile(rb'<!-- Cloudflare Pages Analytics -->.*?<!-- Cloudflare Pages Analytics -->', re.S),
              re.compile(rb'<a href="https://[^"/]+/cdn-cgi/content\?id=[^"]*"[^>]*></a>'),
              re.compile(rb'<script>\(function\(\)\{function c\(\)\{.*?\}\)\(\);</script>', re.S),
              re.compile(rb'<script[^>]*src="https://static\.cloudflareinsights\.com/beacon\.min\.js[^"]*"[^>]*></script>\n?(?=</body>)')]:
        b = r.sub(b'', b)
    return b


class Hyvaksytaan(unittest.TestCase):
    def test_havaitut_muodot(self):
        tapaukset = {
            'sama': (SIVU, []),
            'pages.dev: vain analytics': (elava(lohkot=(PA,)), ['pages-analytics']),
            'tuotanto: PA, haaste, RUM': (elava(), ['pages-analytics', 'haastekoodi', 'rum']),
            'tuotanto: PA, RUM, haaste': (elava(lohkot=(PA, RUM, CH)), ['pages-analytics', 'rum', 'haastekoodi']),
            'tuotanto + linkki': (elava(ankkuri=True), ['bottisuojan-linkki', 'pages-analytics', 'haastekoodi', 'rum']),
            'vain RUM': (elava(lohkot=(RUM,)), ['rum']),
        }
        for nimi, (live, odotettu) in tapaukset.items():
            with self.subTest(nimi):
                self.assertEqual(cf_html.erottele(live, SIVU, ISANTA), odotettu)

    def test_body_attribuutit(self):
        sivu = SIVU.replace(b'<body>', b'<body class="tumma">')
        self.assertEqual(cf_html.erottele(elava(sivu, ankkuri=True), sivu, ISANTA)[0], 'bottisuojan-linkki')

    def test_ei_html_tavulleen(self):
        self.assertEqual(cf_html.vertaa(b'x', b'x', ISANTA, 'application/javascript'), (True, [], None))
        self.assertFalse(cf_html.vertaa(b'x' + PA, b'x', ISANTA, 'application/javascript')[0])
        self.assertFalse(cf_html.vertaa(elava(), SIVU, ISANTA, 'text/plain')[0])


class Mutaatiot(unittest.TestCase):
    """Jokainen mutaatio on sivuston oma muutos tai väärennetty lohko: uusi erottelu hylkää kaikki."""

    def mutaatiot(self):
        live = elava(ankkuri=True)
        return {
            # Sivuston oma HTML tai JS muuttuu.
            'tekstin tavu': (live.replace(b'Otsikko', b'Otsikk0'), False),
            'oma inline-JS': (live.replace(b'const x = 1;', b'const x = 2;'), False),
            'skriptin versio': (live.replace(b'abcdef0123', b'abcdef0124'), False),
            'head-meta': (live.replace(b'<meta charset="utf-8">', b'<meta charset="utf-8"><meta name="x">'), False),
            'oma skripti ennen </body>': (live.replace(b'</body>', b'<script>alert(1)</script></body>'), False),
            'oma skripti lohkojen väliin': (live.replace(CH, b'<script>alert(1)</script>' + CH), False),
            'rivinvaihto lopussa': (live + b'\n', False),
            'muutos </body>:n jälkeen': (live.replace(b'</html>', b'<p>x</p></html>'), False),
            # Väärennetyt tai muutetut lohkot.
            'PA: vieras skripti kommenttien välissä': (live.replace(PA, b'<!-- Cloudflare Pages Analytics --><script src="https://evil.example/x.js"></script><!-- Cloudflare Pages Analytics -->'), True),
            'PA: lyhyt tunniste': (live.replace(PA, PA.replace(TOK.encode(), b'ab' * 15)), True),
            'PA: lisäattribuutti': (live.replace(PA, PA.replace(b'<script defer', b'<script defer onload="x()"')), True),
            'haaste: oma koodi samassa kuoressa': (live.replace(CH, b'<script>(function(){function c(){fetch("/x")}c()})();</script>'), True),
            'haaste: muutettu main.js-polku': (live.replace(CH, CH.replace(b'/jsd/main.js', b'/jsd/evil.js')), True),
            'haaste: lisälause': (live.replace(CH, CH.replace(b'c();else', b'c();alert(1);else')), True),
            'RUM: vieras isäntä': (live.replace(RUM, RUM.replace(b'static.cloudflareinsights.com', b'static.cloudflareinsights.com.evil.example')), False),
            'RUM: onload-attribuutti': (live.replace(RUM, RUM.replace(b'crossorigin="anonymous"', b'crossorigin="anonymous" onload="x()"')), True),
            'RUM: ei eheystiivistettä': (live.replace(RUM, re.sub(rb'integrity="[^"]+" ', b'', RUM)), True),
            'RUM: oma skripti samalta CDN:ltä': (live.replace(b'<script src="assets/a.js?v=0123456789">', b'<script src="https://static.cloudflareinsights.com/beacon.min.js/vx">'), False),
            'linkki: vieras isäntä': (live.replace(ANKKURI, ANKKURI.replace(b'rinnepelto.com', b'evil.example')), True),
            'linkki: näkyvä': (live.replace(ANKKURI, ANKKURI.replace(b'display: none !important; ', b'')), True),
            'linkki: väärä paikka': (live.replace(ANKKURI, b'').replace(b'</body>', ANKKURI + b'</body>'), True),
            'PA kahdesti': (live.replace(PA, PA + PA), True),
            'haaste kahdesti': (live.replace(CH, CH + CH), True),
            'PA <head>:ssa': (live.replace(PA, b'').replace(b'</head>', PA + b'</head>'), True),
            'haaste </body>:n jälkeen': (live.replace(CH, b'').replace(b'</html>', CH + b'</html>'), True),
            'head: saman pituinen muutos': (live.replace(b'Musiikin kartta</title>', b'Musiikin karttX</title>'), False),
            'loppu: saman pituinen muutos': (live.replace(b'</html>', b'</htmX>'), False),
            'haaste: t-parametrissa koodia': (live.replace(b'MTc5NjczNjc0MQ==', b'x;fetch(1)//aaaa'), True),
            'RUM: tyhjä eheystiiviste': (live.replace(b'sha512-' + b'Q' * 86 + b'==', b''), True),
            'sivun oma PA-kopio poistuu': None,
        }

    def test_uusi_erottelu_hylkaa_kaikki(self):
        for nimi, arvo in self.mutaatiot().items():
            if arvo is None:
                continue
            with self.subTest(nimi):
                with self.assertRaises(cf_html.Tuntematon):
                    cf_html.erottele(arvo[0], SIVU, ISANTA)

    def test_vanha_normalisointi_olisi_peittanyt(self):
        """Kirjaa, mitkä mutaatiot vanha väljä normalisointi hyväksyi. Merkintä True = vanha peitti."""
        peitetyt = []
        for nimi, arvo in self.mutaatiot().items():
            if arvo is None:
                continue
            live, odotettu_peitto = arvo
            peitti = vanha(live) == vanha(SIVU) == SIVU or vanha(live) == SIVU
            with self.subTest(nimi):
                self.assertEqual(peitti, odotettu_peitto, nimi)
            if peitti:
                peitetyt.append(nimi)
        self.assertGreaterEqual(len(peitetyt), 10)

    def test_sivun_oma_lohkokopio(self):
        """Jos julkaisu itse sisältää PA-lohkon muotoisen tekstin, sen katoaminen tai muuttuminen havaitaan."""
        sivu = SIVU.replace(b'<h1>', PA + b'<h1>')
        with self.assertRaises(cf_html.Tuntematon):
            cf_html.erottele(elava(SIVU), sivu, ISANTA)
        self.assertEqual(cf_html.erottele(elava(sivu), sivu, ISANTA), ['pages-analytics', 'haastekoodi', 'rum'])

    def test_kaksi_body_tagia(self):
        """Odotetussa HTML:ssä toinen <body>-tagi: rakenne ei ole yksiselitteinen, joten lisäykset hylätään."""
        sivu = SIVU.replace(b'<h1>', b'<body hidden><h1>')
        with self.assertRaises(cf_html.Tuntematon):
            cf_html.erottele(elava(sivu), sivu, ISANTA)
        self.assertEqual(cf_html.erottele(sivu, sivu, ISANTA), [])

    def test_rakenteettomat_sivut(self):
        for sivu in (b'<p>ei bodya</p>', b'<body><body></body>', b'</body><body>'):
            with self.subTest(sivu=sivu):
                with self.assertRaises(cf_html.Tuntematon):
                    cf_html.erottele(sivu + PA, sivu, ISANTA)
                self.assertEqual(cf_html.erottele(sivu, sivu, ISANTA), [])

    def test_virheellinen_isanta(self):
        for isanta in ('', 'Rinnepelto.com', 'rinnepelto.com/x', None):
            with self.subTest(isanta=isanta):
                with self.assertRaises(ValueError):
                    cf_html.erottele(elava(ankkuri=True), SIVU, isanta)


if __name__ == '__main__':
    unittest.main()
