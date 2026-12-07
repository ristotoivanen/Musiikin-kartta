"""Testiperheet C3-V1–V3, K0–K4b, N1–N8, P2/P3 sekä UUSI-01.4:n erityistarkistukset (#225, tallennusmalli 2).

Alkuperäisen mallin (``9fbe547b``) skenaarioiden nimet ja tavoitteet on otettu sen vastaesimerkkien tunnisteista ja
UUSI-01.4:n mallipaketin taulukosta. Alkutilat on kirjoitettu uudelleen UUSI-01.4:n tietueen kentillä.

Välilehden protokolla ``'P'`` korvataan testattavalla protokollalla (``U15``, ``U14``, ``U13`` tai ``U15!<mutaatio>``).
Kiinteä protokolla (``U15``, ``U14``, ``U13``, ``H``) pysyy samana kaikissa ajoissa. UUSI-01.5 (``U15``) on testattava
protokolla, UUSI-01.4 (``U14``) negatiivinen kontrolli sen löydöksille ja UUSI-01.3 (``U13``) C3:n kontrolli.

Tulostunnisteet: alkutilan tulokset ovat alle 100 (H:n tai vanhan protokollan kirjoittamia), varmuuskopion tulos on
-90, ja ajossa syntyvät tunnisteet alkavat sadasta. Korvausaika ``replacedAt`` on samaa asteikkoa.
"""

from __future__ import annotations

from .arvot import D, NOLLABUD, Conf, Last, Rec

# --- Yhteiset alkuarvot ---
V0 = D({50})                                     # H:n tai UUSI-01:n leimaamaton tallenne
C1 = D({50}, 1, 'a1')                            # UUSI-01.4:n vahvistama ja peilaama arvo (rev 1)
REC_C1 = Rec(Conf(1, 'a1', C1, V0, True), (V0,), (), None, None, None)
V11 = D({50}, 2, 'v11')                          # UUSI-01.2:n kirjoitus rev 2
V12 = D({50, 51}, 3, 'v12')                      # UUSI-01.2:n aikeen rev 3 kirjoitus
AIE = Rec(None, (), (), None, None, (3, 'v12'))  # UUSI-01.2:n orpo aie (rev 3)
TULEVA = ('u', 'tuleva')                         # tulevan sivuversion tallenne (tuntematon versio)


class Skenaario:
    def __init__(self, tunniste, perhe, kuvaus, *, ls, idb=None, tabs, bud=NOLLABUD, disk='sama', vahvistetut=(),
                 nollatut=(), htulokset=(), pakolliset=(), late_value=None, late=None, jarjestys=None,
                 protokollat=None, mutaatiot=(), tarkoitus=''):
        self.tunniste = tunniste
        self.perhe = perhe
        self.kuvaus = kuvaus
        self.ls = ls
        self.disk = ls if disk == 'sama' else disk
        self.idb = idb
        self.tabs_malli = tuple((p, tuple(ops)) for p, ops in tabs)
        self.bud = bud
        self.vahvistetut = frozenset(vahvistetut)
        self.nollatut = frozenset(nollatut)
        self.htulokset = frozenset(htulokset)
        self.pakolliset = tuple(pakolliset)
        self.late_value = late_value
        self.late = late
        self.jarjestys = jarjestys or {}
        self.protokollat = protokollat or ('U15', 'U14', 'U13')
        self.mutaatiot = tuple(mutaatiot)
        self.tarkoitus = tarkoitus
        self.tabs = self.tabs_malli
        self.koetin = None

    def kaytossa(self, proto):
        """Kopio, jossa 'P' on korvattu protokollalla ``proto``."""
        sc = object.__new__(Skenaario)
        sc.__dict__.update(self.__dict__)
        sc.tabs = tuple((proto if p == 'P' else p, ops) for p, ops in self.tabs_malli)
        sc.koetin = proto if any(p == 'P' for p, _ in self.tabs_malli) else 'U15'
        sc.protokolla = proto
        return sc

    def lisaa_viat(self, **kw):
        sc = object.__new__(Skenaario)
        sc.__dict__.update(self.__dict__)
        sc.bud = self.bud._replace(**{k: getattr(self.bud, k) + v for k, v in kw.items()})
        return sc


def B(**kw):
    return NOLLABUD._replace(**kw)


SKENAARIOT = [
    # ------------------------------------------------------------ C3 (UUSI-01.3:n mallilöydökset)
    Skenaario('C3-V1', 'C3', 'C3-V1 H-välilehden kirjoitus vahvistetun peilin päälle',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec', 'rec']), ('H', ['hrec'])], vahvistetut={50}, pakolliset=('rec',),
              mutaatiot=('yksivaihe', 'omaksu', 'esto'),
              tarkoitus='H kirjoittaa vahvistetun peilin päälle. Protokollan on talletettava H:n arvo ja jatkettava tallennusta.'),
    Skenaario('C3-V1b', 'C3', 'C3-V1b H kirjoittaa vasta julkaisun jälkeen',
              ls=V0, tabs=[('P', ['rec', 'rec']), ('H', ['hrec'])], vahvistetut={50}, pakolliset=('rec',),
              jarjestys={1: (0, 2)}, mutaatiot=('yksivaihe', 'omaksu', 'esto'),
              tarkoitus='Alkuperäinen C3-V1b: siirto H:n tallenteesta, H kirjoittaa ensimmäisen julkaisun jälkeen.'),
    Skenaario('C3-V2', 'C3', 'C3-V2 kaatuminen kadottaa kaksi peilikirjoitusta',
              ls=V0, tabs=[('P', ['rec', 'rec', 'rec'])], bud=B(crash=1), vahvistetut={50}, mutaatiot=('esto',),
              tarkoitus='Selainprosessin kaatuminen palauttaa vanhemman peilin. Vanhempi oma peili korjataan ilman kopiota.'),
    Skenaario('C3-V3', 'C3', 'C3-V3 vanha ristiriitainen UUSI-01.2-aie',
              ls=V11, idb=AIE, tabs=[('P', ['rec', 'rec'])], vahvistetut={50}, mutaatiot=('ika', 'tunniste'),
              tarkoitus='Orpo aie ei vastaa peiliä. Aie merkitään 2 s jälkeen epäselväksi, eikä se estä pysyvästi.'),
    # ------------------------------------------------------------ K (yhteiset ominaisuudet)
    Skenaario('K0', 'K', 'K0 IndexedDB-avaus ja Web Locks -vuoro',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec']), ('P', ['rec'])], bud=B(openfail=1, lockto=1), vahvistetut={50},
              tarkoitus='Avauksen ja lukon aikarajat vapauttavat vuoron; ei umpikujaa.'),
    Skenaario('K0b', 'K', 'K0b välilehti suljetaan vuoron aikana',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec']), ('P', ['rec'])], bud=B(close=1), vahvistetut={50},
              tarkoitus='Sulkeminen kesken operaation vapauttaa lukon ja transaktion.'),
    Skenaario('K1', 'K', 'K1 rinnakkaisten H-kirjoitusten tiedonmenetys',
              ls=C1, idb=REC_C1, tabs=[('H', ['hrec']), ('H', ['hrec']), ('P', ['rec'])], vahvistetut={50},
              tarkoitus='Kaksi H-välilehteä kirjoittaa toistensa päälle. H:n ominaisuus; protokolla ei saa pahentaa.'),
    Skenaario('K2', 'K', 'K2 UUSI-01-kuittaus, jonka sisältö ei näy LocalStoragessa',
              ls=V0, idb=Rec(None, (), (), None, Last(2, 'u1b', D({50, 51}, 2, 'u1b'), V0), None),
              tabs=[('P', ['rec'])], vahvistetut={50, 51},
              tarkoitus='Itseään vastaava last.raw on vahvistettu pohja; kuitattu tulos 51 ei katoa.'),
    Skenaario('K2b', 'K', 'K2b UUSI-01-kuittaus nollauksesta, LocalStorage vanha',
              ls=V0, idb=Rec(None, (), (), None, Last(2, 'u1b', D((), 2, 'u1b', 40), V0), None),
              tabs=[('P', ['rec']), ('H', ['hrec'])], nollatut={50},
              tarkoitus='Kuitattu nollaus ei kumoudu vanhan peilin perusteella.'),
    Skenaario('K2c', 'K', 'K2c tiivistetty kuittaus ilman sisältöä',
              ls=V0, idb=Rec(None, (), (), None, Last(2, 'u1b', None, None), None), tabs=[('P', ['rec'])],
              mutaatiot=('ika',),
              tarkoitus='Ristiriitainen kuittaus ilman sisältöä merkitään 2 s jälkeen epäselväksi; revisio ylittää sen.'),
    Skenaario('K3', 'K', 'K3 aikeen omistaja on kadonnut',
              ls=V11, idb=AIE, tabs=[('P', ['rec']), ('P', ['rec'])], bud=B(close=1), vahvistetut={50},
              mutaatiot=('ika',),
              tarkoitus='Orpo aie ei estä pysyvästi, vaikka toinen välilehti suljetaan kesken.'),
    Skenaario('K3b', 'K', 'K3b aikeen kirjoitus katoaa kaatumisessa',
              ls=V12, disk=V11, idb=AIE, tabs=[('P', ['rec'])], bud=B(crash=1), vahvistetut={50},
              tarkoitus='Aikeen kirjoitus oli vain LocalStoragen muistissa. Kaatumisen jälkeen aie merkitään epäselväksi.'),
    Skenaario('K4', 'K', 'K4 H kirjoittaa protokollan vahvistaman tuloksen päälle',
              ls=V0, tabs=[('H', ['hrec']), ('P', ['rec', 'rec'])], vahvistetut={50}, pakolliset=('rec',),
              mutaatiot=('yksivaihe', 'omaksu'),
              tarkoitus='H:n peilikirjoitus talletetaan, eikä se korvaa vahvistettua sisältöä.'),
    Skenaario('K4b', 'K', 'K4b H-välilehti kirjoittaa nollauksen jälkeen',
              ls=V0, tabs=[('H', ['hrec']), ('P', ['reset', 'rec'])], pakolliset=('rec', 'reset'),
              mutaatiot=('nollaus',),
              tarkoitus='H:n nollauksen jälkeinen kirjoitus ei palauta nollattua tietoa vahvistettuun tilaan.'),
    # ------------------------------------------------------------ N (UUSI-01.2-perintö)
    Skenaario('N1', 'N', 'N1 aikeen kirjoitus näkyy (revisio ja tunniste täsmäävät)',
              ls=V12, idb=AIE, tabs=[('P', ['rec'])], vahvistetut={50},
              tarkoitus='Aie hyväksytään, kun peili vastaa sitä täsmälleen.'),
    Skenaario('N2', 'N', 'N2 aikeen kirjoitus näkyy viiveellä (rajattu viive)',
              ls=V11, idb=AIE, tabs=[('P', ['rec'])], vahvistetut={50}, late_value=V12, bud=B(late=1), late='rajattu',
              mutaatiot=('ika',),
              tarkoitus='Viivästynyt kirjoitus hyväksytään tai merkitään epäselväksi; myöhäinen arvo talletetaan.'),
    Skenaario('N3', 'N', 'N3 leimaamaton näkymä kuittauksen takana',
              ls=D({50, 60}), idb=Rec(None, (), (), None, Last(3, 'v12', None, None), None), tabs=[('P', ['rec'])],
              htulokset={60},
              tarkoitus='H kirjoitti kuittauksen jälkeen. Kuittaus merkitään epäselväksi, ja revisio ylittää sen.'),
    Skenaario('N3b', 'N', 'N3b UUSI-01 sama leimaamaton näkymä, kuittauksessa sisältö',
              ls=D({50, 60}), idb=Rec(None, (), (), None, Last(3, 'v12', V12, V11), None), tabs=[('P', ['rec'])],
              vahvistetut={50, 51}, htulokset={60},
              tarkoitus='Kuittauksen sisältö on pohja; H:n leimaamaton arvo talletetaan kopioksi.'),
    Skenaario('N4', 'N', 'N4 kaatuminen kadottaa kuitatun peilikirjoituksen',
              ls=V12, disk=V11, idb=Rec(None, (), (), None, Last(3, 'v12', None, None), None), tabs=[('P', ['rec'])],
              bud=B(crash=1), vahvistetut={50},
              tarkoitus='UUSI-01.2:n kuittaus ilman sisältöä ja kaatuminen: kuittaus merkitään epäselväksi.'),
    Skenaario('N5', 'N', 'N5 LocalStorage-lukuvirhe orvon aikeen kanssa',
              ls=V11, idb=AIE, tabs=[('P', ['rec', 'rec'])], bud=B(lsread=1), vahvistetut={50},
              mutaatiot=('lukuvirhe',),
              tarkoitus='Lukuvirhe ilman vahvistettua sisältöä hylkää kirjoituksen turvallisesti.'),
    Skenaario('N6', 'N', 'N6 transaktion keskeytys perintötilassa',
              ls=V12, idb=AIE, tabs=[('P', ['rec', 'rec'])], bud=B(txabort=1), vahvistetut={50},
              mutaatiot=('vahvistamaton',),
              tarkoitus='Keskeytynyt vahvistus ei jätä puolivalmista tilaa eikä ilmoita onnistumista.'),
    Skenaario('N7', 'N', 'N7 rajaton näkyvyysviive ohittaa 2 s ikkunan',
              ls=V11, idb=AIE, tabs=[('P', ['rec', 'rec'])], vahvistetut={50}, late_value=V12, bud=B(late=1),
              late='rajaton', mutaatiot=('ika',),
              tarkoitus='Myöhään näkyvä vanha kirjoitus luokitellaan eriäväksi ja talletetaan; ei estä eikä katoa.'),
    Skenaario('N8', 'N', 'N8 ensimmäinen LocalStorage-lukuvirhe ilman vahvistettua sisältöä',
              ls=V0, tabs=[('P', ['rec', 'rec'])], bud=B(lsread=1), vahvistetut={50}, mutaatiot=('lukuvirhe',),
              tarkoitus='Ensimmäinen kirjoitus hylätään turvallisesti, ja seuraava muutos onnistuu.'),
    Skenaario('N8b', 'N', 'N8b lukuvirhe, kun vahvistettu sisältö on olemassa',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec', 'rec'])], bud=B(lsread=1), vahvistetut={50},
              tarkoitus='Lukuvirhe ei estä vahvistusta, kun vahvistettu sisältö on olemassa.'),
    # ------------------------------------------------------------ P2 ja P3 (negatiiviset kontrollit ja niiden tilanteet)
    Skenaario('P2-tunniste', 'P', 'P2 aikeen tarkistus: oikea revisio, väärä tunniste',
              ls=D({50, 52}, 3, 'muu'), idb=AIE, tabs=[('P', ['rec'])], mutaatiot=('tunniste', 'ika'),
              tarkoitus='Aie hyväksytään vain, jos revisio ja writeId täsmäävät.'),
    Skenaario('P3-peili', 'P', 'P3 myöhäinen peilipäivitys',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec']), ('P', ['rec'])], vahvistetut={50}, mutaatiot=('peili',),
              tarkoitus='Julkaisu kirjoittaa transaktion uusimman vahvistetun arvon.'),
    Skenaario('P3-nollaus', 'P', 'P3 nollaus poistaa kopiot',
              ls=D({50, 61}), idb=REC_C1._replace(kept=((D({50, 61}), 'eriava'),)), tabs=[('P', ['reset', 'rec'])],
              htulokset={61}, mutaatiot=('nollaus',),
              tarkoitus='Nollaus on vahvistettu muutos, joka poistaa myös talletetut kopiot ja eriävän peilin.'),
    Skenaario('P3-vahvistamaton', 'P', 'P3 keskeytynyt vahvistus',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec'])], bud=B(txabort=1), vahvistetut={50},
              mutaatiot=('vahvistamaton',),
              tarkoitus='Keskeytynyttä vahvistusta ei ilmoiteta onnistuneeksi.'),
    # ------------------------------------------------------------ UUSI-01.4:n erityistarkistukset
    Skenaario('U-kaksivaihe', 'U', 'Keskeytys talletuksen ja peilin korvauksen välissä',
              ls=C1, idb=REC_C1, tabs=[('H', ['hrec']), ('P', ['rec'])], bud=B(close=1, txabort=1, crash=1),
              vahvistetut={50}, mutaatiot=('yksivaihe',),
              tarkoitus='Eriävä arvo on IndexedDB:ssä ennen kuin peili korvataan, myös keskeytyksissä.'),
    Skenaario('U-kopioraja', 'U', 'Neljä eriävää H-arvoa, kopioraja 3',
              ls=C1, idb=REC_C1,
              tabs=[('P', ['rec', 'rec', 'rec', 'rec']), ('H', ['hrec']), ('H', ['hrec']), ('H', ['hrec']), ('H', ['hrec'])],
              vahvistetut={50}, jarjestys={2: (1, 99), 3: (2, 99), 4: (3, 99)}, mutaatiot=('eirajaa',),
              tarkoitus='Kopiolista on rajattu kolmeen. Neljäs eriävä arvo syrjäyttää vanhimman.'),
    Skenaario('U-kopioraja-H', 'U', 'Yksi H-välilehti latautuu uudelleen ja kirjoittaa neljä kertaa',
              ls=C1, idb=REC_C1,
              tabs=[('P', ['rec', 'rec', 'rec', 'rec']),
                    ('H', ['hrec', 'hlataa', 'hrec', 'hlataa', 'hrec', 'hlataa', 'hrec'])],
              vahvistetut={50},
              tarkoitus='Uudelleenlataus vaihtaa H:n muistin peiliin; aiempi H-tulos jää vain vanhaan kopioon.'),
    Skenaario('U-tuntematon', 'U', 'Tuntematon peili vahvistetun sisällön rinnalla',
              ls=TULEVA, idb=REC_C1, tabs=[('P', ['rec', 'reset', 'repm', 'rec'])], mutaatiot=('tuntematon',),
              tarkoitus='Tuntematon versio korvataan vain erillisellä vahvistuksella; nollaus ei korvaa sitä.'),
    Skenaario('U-tuntematon-tallenne', 'U', 'Tuntematon tallenne ilman vahvistettua sisältöä',
              ls=TULEVA, tabs=[('P', ['rec', 'reps', 'rec'])],
              tarkoitus='Tuntematonta tallennetta ei korvata ilman tiivisteen vahvistusta; korvaus talletetaan kopioksi.'),
    Skenaario('U-poisto', 'U', 'Kopioiden lataus ja poisto, H kirjoittaa välissä',
              ls=C1, idb=REC_C1._replace(kept=((D({50, 63}), 'eriava'),)),
              tabs=[('P', ['export', 'forget']), ('P', ['rec']), ('H', ['hrec'])], htulokset={63}, vahvistetut={50},
              mutaatiot=('poistokaikki',),
              tarkoitus='Käyttäjä lataa näytetyn kopion ja poistaa kopiot. Poisto koskee vain näytettyjä kopioita.'),
    Skenaario('U-poisto-aie', 'U', 'Poisto vanhentuneesta ilmoituksesta, kun orpo aie merkitään epäselväksi välissä',
              ls=V11, idb=AIE._replace(kept=((D({50, 64}), 'eriava'),)),
              tabs=[('P', ['forget']), ('P', ['rec'])], htulokset={64}, vahvistetut={50},
              mutaatiot=('aie', 'poistokaikki'),
              tarkoitus='Ilmoitus näytettiin ennen kuin aie merkittiin epäselväksi. Poisto ei saa koskea aietta, jota ei '
                        'näytetty (epäselvän aikeen vaihtuminen).'),
    Skenaario('U-palautus', 'U', 'Varmuuskopion palautus, H kirjoittaa',
              ls=C1, idb=REC_C1._replace(kept=((D({50, 62}), 'eriava'),)), tabs=[('P', ['restore', 'rec']), ('H', ['hrec'])],
              htulokset={62}, vahvistetut={50},
              tarkoitus='Palautus ei poista kopioita; palautettu tila ei sisällä korvattuja tuloksia.'),
    Skenaario('U-nollaus-H', 'U', 'Nollaus, H kirjoittaa nollauksen aikana ja jälkeen',
              ls=C1, idb=REC_C1, tabs=[('P', ['reset']), ('H', ['hrec', 'hrec'])], vahvistetut={50},
              mutaatiot=('nollaus',),
              tarkoitus='H:n kirjoitukset nollauksen jälkeen eivät palauta nollattuja tuloksia vahvistettuun tilaan.'),
    Skenaario('U-nollaus-keskeytys', 'U', 'H kirjoittaa ennen nollausta, nollauksen julkaisu jää kesken',
              ls=C1, idb=REC_C1, tabs=[('H', ['hrec']), ('P', ['reset']), ('P', ['rec'])], bud=B(close=1),
              jarjestys={2: (1, 99)}, mutaatiot=('nollaus', 'nollaushistoria'),
              tarkoitus='Nollauksen piti poistaa eriävä peili. Jos sen julkaisu ei valmistu, seuraava julkaisu ei saa '
                        'tallettaa nollausta edeltävää arvoa kopioksi.'),
    Skenaario('U-nollaus-lukuvirhe', 'U', 'Nollauksen vahvistuksessa LocalStorage-lukuvirhe ja välilehti suljetaan',
              ls=C1, idb=REC_C1, tabs=[('H', ['hrec']), ('P', ['reset']), ('P', ['rec'])], bud=B(close=1, lsread=1),
              jarjestys={2: (1, 99)}, mutaatiot=('nollausluku',),
              tarkoitus='UUSI-01.4-mallin jäännös: vahvistus ei nähnyt poistettavaa peiliä, ja julkaisu jäi kesken. '
                        'UUSI-01.5 hylkää nollauksen, jos peiliä ei voida lukea.'),
    Skenaario('U-rinnakkain', 'U', 'Kaksi protokollavälilehteä ja myöhäinen vanha kirjoitus',
              ls=C1, idb=REC_C1, tabs=[('P', ['rec', 'reset']), ('P', ['rec', 'restore'])], vahvistetut={50},
              late_value=V12, bud=B(late=1), late='rajaton', mutaatiot=('peili',),
              tarkoitus='Rinnakkaiset kirjoitukset ja myöhäinen peilipäivitys säilyttävät sarjallisuuden.'),
    Skenaario('U-paluu-U13', 'U', 'Palautus UUSI-01.3-versioon UUSI-01.5-tilan päälle',
              ls=C1, idb=REC_C1, tabs=[('U15', ['rec']), ('H', ['hrec']), ('U13', ['rec']), ('U15', ['export'])],
              vahvistetut={50}, jarjestys={2: (1, 99), 3: (2, 99)}, protokollat=('U15',),
              tarkoitus='UUSI-01.3 kirjoittaa pelkän confirmed-kentän: kopiot ja epäselvät merkinnät katoavat.'),
    Skenaario('U-paluu-U14', 'U', 'Palautus korjaamattomaan UUSI-01.4:ään UUSI-01.5-tilan päälle, nollaus keskeytyy',
              ls=C1, idb=REC_C1, tabs=[('U15', ['rec']), ('H', ['hrec']), ('P', ['reset']), ('U15', ['rec'])],
              bud=B(close=1), vahvistetut={50}, jarjestys={2: (0, 99), 3: (2, 99)}, protokollat=('U15', 'U14'),
              tarkoitus='Tietueen muoto on yhteensopiva, mutta korjaamaton UUSI-01.4 palauttaa E3-K!:n. P = U15 on '
                        'vertailu (ei rikettä).'),
]

MUTAATIOT = ('yksivaihe', 'ika', 'tuntematon', 'eirajaa', 'peili', 'nollaus', 'vahvistamaton', 'omaksu', 'lukuvirhe',
             'esto', 'tunniste', 'poistokaikki', 'aie', 'nollaushistoria', 'nollausluku')
# Mutaatiot kohdistetaan testattavaan protokollaan UUSI-01.5. Neljä viimeistä ovat UUSI-01.5:n omia.
UUSI015_MUTAATIOT = ('poistokaikki', 'aie', 'nollaushistoria', 'nollausluku')

# Mutaation odotettu havainto (negatiivinen kontrolli onnistuu, jos jokin näistä löytyy).
MUTAATION_ODOTUS = {
    'yksivaihe': {'V', 'E1-H(havaitsematon-kirjoitus)'},
    'ika': {'E5'},
    'tuntematon': {'T'},
    'eirajaa': {'B'},
    'peili': {'E6'},
    'nollaus': {'E3-K!'},
    'vahvistamaton': {'E1-P', 'E9'},
    'omaksu': {'R'},
    'lukuvirhe': {'S'},
    'esto': {'L1', 'L1-H'},
    'tunniste': {'E5'},
    'poistokaikki': {'V-poisto'},
    'aie': {'V-poisto'},
    'nollaushistoria': {'E3-K!', 'E3-K!(nollauksen-julkaisu-kesken)'},
    'nollausluku': {'E3-K!', 'E3-K!(nollauksen-julkaisu-kesken)'},
}


def hae(tunniste):
    for sc in SKENAARIOT:
        if sc.tunniste == tunniste:
            return sc
    raise KeyError(tunniste)
