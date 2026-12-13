#!/usr/bin/env python3
"""#225 H1: main-pushin jälkeinen Pages-tarkistus tallennetuista API-vastauksista (vain luku, ei verkkoa).

    python3 -I -B tools/julkaisu/tarkista-pushin-jalkeen.py --projekti-json P.json \\
        --deployments-json D1.json [D2.json ...] --projekti <nimi> --commit <ehdokas-SHA> --vertailu <aktiivinen ID>

D<n>.json on vastaus pyyntöön GET .../pages/projects/<nimi>/deployments?env=production&page=<n> (uusin ensin).
Anna **kaikki** sivut järjestyksessä 1..N: sivutustieto (`result_info`) tarkistetaan, ja puuttuva, katkaistu tai
ristiriitainen sivu pysäyttää.
Tulostaa HYVÄKSYTTY ja ohitetut tietueet tai PYSÄYTETTY: <syy> (exit 2). Säännöt: pushin_jalkeen.py.
"""
import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from luotettu_ajo import yksikasitteinen
import pushin_jalkeen  # noqa: E402


def lue(path, kuvaus):
    try:
        return json.loads(Path(path).read_bytes(), object_pairs_hook=yksikasitteinen)
    except (OSError, UnicodeDecodeError, ValueError):
        raise pushin_jalkeen.Hylatty(f'{kuvaus} ei ole luettavaa JSONia') from None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('--projekti-json', required=True)
    parser.add_argument('--deployments-json', required=True, nargs='+', metavar='SIVU_JSON')
    parser.add_argument('--projekti', required=True)
    parser.add_argument('--commit', required=True)
    parser.add_argument('--vertailu', required=True)
    args = parser.parse_args(argv)
    try:
        tulos = pushin_jalkeen.tarkista(lue(args.projekti_json, 'projektin vastaus'),
                                        [lue(d, f'deployment-listauksen sivu {i}')
                                         for i, d in enumerate(args.deployments_json, start=1)],
                                        commit=args.commit, vertailu_id=args.vertailu, projektinimi=args.projekti)
    except pushin_jalkeen.Hylatty as e:
        print(f'PYSÄYTETTY: {e}', file=sys.stderr)
        return 2
    print(json.dumps(tulos, ensure_ascii=False))
    return 0


if __name__ == '__main__':
    sys.exit(main())
