"""#225 H4: Cloudflaren reunalla HTML:ään lisäämien lohkojen tiukka erottelu julkaisun omista tavuista.

Elävä HTML hyväksytään vain, jos se on täsmälleen odotettu (julkaisun) HTML, johon on lisätty pelkästään tunnetut
lohkot tunnetuissa kohdissa:

  heti avaavan <body>-tagin jälkeen:   bottisuojan piilolinkki (isäntä = pyydetty isäntä)          enintään 1
  heti viimeisen </body>-tagin edessä:  Pages Analytics -lohko (ensimmäisenä, jos mukana)          enintään 1
                                        haastekoodin skripti (JS Detections)                       enintään 1
                                        Web Analytics (RUM) -automaattilisäys + rivinvaihto        enintään 1

Kaikki muu on tuntematon muutos ja hylätään: julkaisun oman HTML:n tai JavaScriptin muutos, lohko väärässä
kohdassa, toistettu lohko, muutettu lohko, uusi attribuutti tai mikä tahansa muu lisäys. Lohkojen muuttuvat osat
(tunnisteet, ray, parametrit, eheystiiviste, versio) sallitaan vain tarkalla merkistöllä ja pituudella.
Muodot havaittu 8.12.2026 (rinnepelto.com, *.pages.dev). Cloudflaren muutos näkyy hylkäyksenä, ei hyväksyntänä.
"""
import re

PA = re.compile(rb"<!-- Cloudflare Pages Analytics --><script defer src='https://static\.cloudflareinsights\.com/beacon\.min\.js' "
                rb"data-cf-beacon='\{\"token\": \"[0-9a-f]{32}\"\}'></script><!-- Cloudflare Pages Analytics -->")
CH = re.compile(
    rb"<script>\(function\(\)\{function c\(\)\{var b=a\.contentDocument\|\|\(a\.contentWindow&&a\.contentWindow\.document\);"
    rb"if\(b\)\{var d=b\.createElement\('script'\);d\.innerHTML=\"window\.__CF\$cv\$params=\{r:'[0-9a-f]{16}',"
    rb"t:'[A-Za-z0-9+/]{14,64}={0,2}'\};var l=window\.parent\.location,o;try\{o=new URL\(l\.origin\)\.origin\}catch\(e\)"
    rb"\{try\{o=new URL\(new URL\(l\.href\)\.origin\)\.origin\}catch\(e\)\{o=''\}\}"
    rb"var u='/cdn-cgi/challenge-platform/scripts/jsd/main\.js\?ray=[0-9a-f]{16}',a=document\.createElement\('script'\);"
    rb"a\.src=o\?new URL\(u,o\)\.href:u;document\.getElementsByTagName\('head'\)\[0\]\.appendChild\(a\);\";"
    rb"b\.getElementsByTagName\('head'\)\[0\]\.appendChild\(d\)\}\}if\(document\.body\)\{var a=document\.createElement\('iframe'\);"
    rb"a\.height=1;a\.width=1;a\.style\.position='absolute';a\.style\.top=0;a\.style\.left=0;a\.style\.border='none';"
    rb"a\.style\.visibility='hidden';document\.body\.appendChild\(a\);if\('loading'!==document\.readyState\)c\(\);"
    rb"else if\(window\.addEventListener\)document\.addEventListener\('DOMContentLoaded',c\);"
    rb"else\{var e=document\.onreadystatechange\|\|function\(\)\{\};document\.onreadystatechange=function\(b\)\{e\(b\);"
    rb"'loading'!==document\.readyState&&\(document\.onreadystatechange=e,c\(\)\)\}\}\}\}\)\(\);</script>")
RUM = re.compile(rb"<script type=\"module\" src=\"https://static\.cloudflareinsights\.com/beacon\.min\.js/v[0-9a-f]{20,80}\" "
                 rb"integrity=\"sha512-[A-Za-z0-9+/]{86}==\" data-cf-beacon='\{\"version\":\"20[0-9]{2}\.[0-9]{1,2}\.[0-9]{1,3}\","
                 rb"\"token\":\"[0-9a-f]{32}\",\"r\":1,\"spa\":2\}' crossorigin=\"anonymous\"></script>\n")
BODY = re.compile(rb'<body(?:\s[^<>]*)?>', re.IGNORECASE)
LOHKOT = {'pages-analytics': PA, 'haastekoodi': CH, 'rum': RUM}


def ankkuri(isanta):
    if not re.fullmatch(r'[a-z0-9.-]+', isanta or ''):
        raise ValueError('isäntä on virheellinen')
    return re.compile(rb'<a href="https://' + re.escape(isanta.encode()) + rb'/cdn-cgi/content\?id=[A-Za-z0-9._-]{20,400}" '
                      rb'aria-hidden="true" rel="nofollow noopener" '
                      rb'style="display: none !important; visibility: hidden !important"></a>')


class Tuntematon(Exception):
    """Elävä HTML sisältää muutoksen, jota ei voi todentaa tunnetuksi Cloudflaren lisäykseksi."""


def erottele(elava, odotettu, isanta):
    """Palauttaa listan tunnistetuista lohkoista, jos elava = odotettu + vain tunnetut lohkot; muuten Tuntematon."""
    if elava == odotettu:
        return []
    loppu = odotettu.rfind(b'</body>')
    alku = BODY.search(odotettu)
    if loppu < 0 or not alku or alku.end() > loppu or len(BODY.findall(odotettu)) != 1:
        raise Tuntematon('odotetussa HTML:ssä ei ole yksiselitteistä <body>…</body>-rakennetta')
    pre, keski, post = odotettu[:alku.end()], odotettu[alku.end():loppu], odotettu[loppu:]
    if not elava.startswith(pre) or not elava.endswith(post) or len(elava) < len(pre) + len(post):
        raise Tuntematon('muutos <body>-tagin edellä tai </body>-tagin jälkeen')
    valissa = elava[len(pre):len(elava) - len(post)]
    loydetyt = []
    m = ankkuri(isanta).match(valissa)
    if m:
        loydetyt.append('bottisuojan-linkki')
        valissa = valissa[m.end():]
    if not valissa.startswith(keski):
        raise Tuntematon('julkaisun oma HTML on muuttunut')
    lisays = valissa[len(keski):]
    pos = 0
    if PA.match(lisays, pos):
        loydetyt.append('pages-analytics')
        pos = PA.match(lisays, pos).end()
    jaljella = {'haastekoodi': CH, 'rum': RUM}
    while pos < len(lisays):
        for nimi, regex in list(jaljella.items()):
            m = regex.match(lisays, pos)
            if m:
                loydetyt.append(nimi)
                pos = m.end()
                del jaljella[nimi]
                break
        else:
            raise Tuntematon(f'tuntematon lisäys ennen </body>-tagia (tavu {pos}/{len(lisays)})')
    if not loydetyt:
        raise Tuntematon('ero, jota ei tunnisteta')
    return loydetyt


def vertaa(elava, odotettu, isanta, tyyppi):
    """HTML: erottele; muut tyypit tavulleen. Palauttaa (sama, lohkot, syy)."""
    if not (tyyppi or '').lower().startswith('text/html'):
        return elava == odotettu, [], None if elava == odotettu else 'tavut eroavat'
    try:
        return True, erottele(elava, odotettu, isanta), None
    except Tuntematon as e:
        return False, [], str(e)
