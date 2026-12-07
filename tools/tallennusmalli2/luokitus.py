"""Vaatimukset ja UUSI-01.4:n havaintojen luokitus (#225, tallennusmalli 2).

Vaatimusten tunnisteet ja määritelmät. Alkuperäisen mallin (``9fbe547b``) tunnisteet L1, L2, L3, E1, E3, S ja H/HV
on säilytetty. E5, E6 ja E9 on määritelty tässä uudelleen alkuperäisten vastaesimerkkien nimien ja mallipaketin
perusteella, koska alkuperäistä määrittelytiedostoa ei ollut saatavilla. Ehtoja ei ole lievennetty UUSI-01.4:n vuoksi.
"""

VAATIMUKSET = {
    'L1': 'Kun viat ovat poistuneet ja aikaa on kulunut, uusi välilehti voi tallentaa tuloksen '
          '(tuntematon tai rikkinäinen tallenne vasta käyttäjän erillisen korvauksen jälkeen).',
    'L1-H': 'Ilman vikoja tallennus ei epäonnistu sen vuoksi, että muita välilehtiä (myös H) on auki.',
    'L2': 'Nollaus, varmuuskopion palautus ja kopioiden vienti onnistuvat vikojen poistuttua.',
    'L3': 'Mikään operaatio ei jää pysyvästi odottamaan (ei umpikujaa).',
    'E1-P': 'Protokollan käyttäjälle tallennetuksi ilmoittama tulos on vahvistetussa tilassa, ellei käyttäjä ole '
            'nollannut tai palauttanut sen päälle.',
    'E9': 'Tulosta ei ilmoiteta tallennetuksi ennen kuin se on vahvistetussa tilassa.',
    'E1-H': 'H:n käyttäjälle tallennetuksi ilmoittama tulos ei katoa pysyvästä tallennuksesta (peili, vahvistettu '
            'tila tai kopio) protokollan askeleessa, ellei käyttäjä poista sitä tietoisesti. Suluissa syy.',
    'E1-HV': 'H:n tallentama tulos päätyy lopulta vahvistettuun tilaan.',
    'H': 'H-välilehti ei kadota toisen H-välilehden tallentamaa tulosta (H:n oma ominaisuus).',
    'LS-kesto': 'H:n tulos ei katoa selainprosessin kaatumisessa ennen LocalStoragen levylle vientiä.',
    'E3': 'Nollattu tai palautuksella korvattu tulos ei palaa vahvistettuun tilaan.',
    'E3-K': 'Nollauksen jälkeen ulkoisen kirjoittajan (H, vanha välilehti) arvo talletetaan kopioksi, '
            'vaikka se sisältää nollausta edeltäviä tuloksia.',
    'E3-K!': 'Protokolla itse ei talleta nollausta edeltävää arvoa kopioksi eikä jätä sellaista nollauksen jälkeen.',
    'E5': 'Orpo aie tai ristiriitainen kuittaus ratkaistaan vain täsmäävällä näkymällä tai epäselvänä merkintänä, '
          'merkintä säilyy käyttäjän toimeen asti, ja uusi revisio ylittää perintötilan revisiot.',
    'E6': 'Peiliin kirjoitetaan vain transaktion uusin vahvistettu arvo.',
    'S': 'Ilman vahvistettua sisältöä vahvistus tehdään todellisen lähtötilan päälle.',
    'T': 'Tuntematon tallennusversio korvataan vain käyttäjän vahvistamalla tiivisteellä.',
    'V': 'Eriävä peili talletetaan ja talletus vahvistetaan ennen peilin korvaamista (kaksivaiheisuus).',
    'V-poisto': 'Kopioiden poisto koskee vain kopioita, jotka käyttäjä on nähnyt ja ladannut.',
    'B': 'kept-listassa on enintään 3 ja known-listassa enintään 16 merkintää.',
    'R': 'H:n tuloksia ei omaksuta vahvistettuun tilaan (paitsi siirtopohjana ennen ensimmäistä vahvistusta).',
}

# UUSI-01.4:n havaintojen luokitus. Avain on vaatimuksen tunniste sellaisena kuin malli sen raportoi.
HYVAKSYTTY = 'hyväksytty suunnittelurajoitus'
TARKENNETTAVA = 'suunnittelurajoitus, dokumentaatio tarkennettava'
LOYDOS = 'uusi virhe'
PALAUTUS = 'dokumentoitu palautusrajoitus'

LUOKKA_U14 = {
    'E1-HV': (HYVAKSYTTY, 'H ei osallistu protokollaan; tulos jää kopioksi (225-tallennuseheys.md, Rajoitukset).'),
    'H': (HYVAKSYTTY, 'H-välilehtien keskinäinen ylikirjoitus on H:n ominaisuus.'),
    'LS-kesto': (HYVAKSYTTY, 'Selain voi menettää LocalStorage-kirjoituksen ennen levylle vientiä.'),
    'E3-K': (HYVAKSYTTY, 'Ulkoisen kirjoittajan nollauksen jälkeinen arvo talletetaan kopioksi; käyttäjä voi poistaa sen '
                         '(225-tallennuseheys.md, Tietosuoja ja nollaus).'),
    'E1-H(kopioraja)': (HYVAKSYTTY, 'Kolme uudempaa eriävää kopiota syrjäyttää vanhimman (dokumentoitu raja).'),
    'E1-H(palautus-UUSI-01.3)': (PALAUTUS, 'UUSI-01.3-palautus kirjoittaa pelkän confirmed-kentän (dokumentoitu: '
                                          'A/B-palautuskohteen on oltava UUSI-01.4:n mukainen).'),
    'V': (TARKENNETTAVA, 'Muu kirjoittaja kirjoittaa julkaisun luvun ja setItem-kutsun väliin; UUSI-01.4 ei näe arvoa.'),
    'E1-H(havaitsematon-kirjoitus)': (TARKENNETTAVA, 'Sama ikkuna: UUSI-01.4:n oma peilikorjaus peittää H:n kirjoituksen, '
                                                     'jota mikään välilehti ei ehtinyt lukea.'),
    'E1-H(nollaus)': (TARKENNETTAVA, 'Nollauksen aikana (napautuksesta julkaisuun) kirjoitettu H-arvo poistetaan '
                                     'ilman kopiota (forget-haara).'),
    'E3-K!(nollauksen-julkaisu-kesken)': (LOYDOS, 'Nollaus vahvistui, mutta sen oma julkaisu ei korvannut peiliä '
                                                  '(sulkeminen, kaatuminen, kiintiö tai keskeytys; ilman Web Locksia myös '
                                                  'toisen välilehden julkaisu). Seuraava julkaisu tallettaa nollausta '
                                                  'edeltäneen peilin kopioksi.'),
    'V-poisto': (LOYDOS, 'forgetKept poistaa koko kept-listan, myös näyttämisen jälkeen talletetut kopiot.'),
    'E1-H(kopioiden-poisto)': (LOYDOS, 'Seuraus: H:n tulos, jota käyttäjä ei nähnyt, poistuu.'),
}


ILMAN_LUKKOJA = {
    'E1-P(nollausjärjestys)': (TARKENNETTAVA, 'Ilman Web Locksia myöhemmin napautettu tulos voi vahvistua ennen aiemmin '
                                              'napautettua nollausta, joka korvaa tulokset (freshData ei suodata '
                                              'replacedAt-aikaa uudempia tuloksia). Sovelluksen nollaussemantiikka.'),
    'E9(nollausjärjestys)': (TARKENNETTAVA, 'Sama järjestys: tulos ilmoitetaan tallennetuksi, vaikka nollaus ehti jo '
                                            'korvata sen.'),
}


def luokittele(proto, vaatimus, kokoonpano='lukot'):
    if proto == 'U14' and kokoonpano == 'ei-lukkoja' and vaatimus in ILMAN_LUKKOJA:
        return ILMAN_LUKKOJA[vaatimus]
    if proto == 'U14':
        return LUOKKA_U14.get(vaatimus, ('odottamaton', f'ei luokiteltu ({kokoonpano}) – analysoitava'))
    return ('kontrolli', '')
