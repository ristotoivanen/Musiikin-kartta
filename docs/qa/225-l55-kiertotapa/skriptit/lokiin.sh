#!/bin/bash
# #225 / L5.5 (kopio L5.4-finalista): pakkaa tiedostot CI-lokiin (tar.gz + base64, 1000 merkin rivit) merkkien väliin.
# Artefaktien lataus ei ole mahdollista tutkimusympäristöstä, mutta lokit ovat luettavissa API:n kautta.
# Käyttö: lokiin.sh <tunniste> <tiedosto|hakemisto> ...   Purku: lokista.py <loki> <tunniste> <kohdehakemisto>
set -euo pipefail
TAG=$1; shift
echo "::group::PAKETTI $TAG"
echo "=====ALKU-PAKETTI $TAG====="
tar czf - "$@" | base64 -w 1000
echo "=====LOPPU-PAKETTI $TAG====="
echo "::endgroup::"
