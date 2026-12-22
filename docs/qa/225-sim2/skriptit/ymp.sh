# Lähdetään: source ymp.sh
export E=$HOME/src/Musiikin-kartta/git/auditoinnit/sim2-225-uusi016-2026-12-07
export SIM_UDID=$(cat $E/laite.udid) SIM_TILA=$E/.sim-tila
export Q=$HOME/src/Musiikin-kartta/worktrees/225-sim2-uusi016/scripts/qa/ios-safari
export PY=/opt/homebrew/bin/python3.13
s() { $PY -I $Q/sim.py "$@"; }
sk() { $PY -I $Q/sim.py skenaario $Q/skenaariot/tallennus2.js "$@"; }
koukku() { $PY -I $Q/sim.py koukku $Q/sim2-koukku.js "$@"; }
versio() { ln -sfn $E/julkaisut/$1 $E/juuri.uusi && mv -fh $E/juuri.uusi $E/juuri && echo "versio $1 -> $(readlink $E/juuri)"; }
mkdir -p $E/tulokset $E/kuvat
export KETJU=${KETJU:-$E/tulokset/ketju.jsonl}
# askel TUNNISTE POLKU|- 'PARAMS-JSON' [AIKARAJA]: siirtyy (ellei -), ajaa toimen ja kirjaa rivin KETJU-tiedostoon
askel() {
  local lab=$1 kohde=$2 params=${3:-'{"toimi":"kuva"}'} t=${4:-60}
  [[ $kohde == - ]] || s siirry "$kohde" > /dev/null
  /bin/sleep 1
  sk "$params" $t | $PY -I $E/kirjaa.py "$lab" "$(/usr/bin/basename "$(/usr/bin/readlink $E/juuri)")" "$KETJU"
}
kuva() { xcrun simctl io $SIM_UDID screenshot --type=png "$E/kuvat/$1.png" >/dev/null 2>&1 && echo "kuva $1"; }
versio5() { ln -sfn $E/julkaisut/$1 $E/juuri-r5.uusi && mv -fh $E/juuri-r5.uusi $E/juuri-r5 && echo "R5-versio $1"; }
# vanha välilehti: oma silta portissa 8797, sivusuodatin valilehti=vanha
sv() { SIM_TILA=$E/.sim-tila-vanha $PY -I $Q/sim.py "$@"; }
skv() { SIM_TILA=$E/.sim-tila-vanha $PY -I $Q/sim.py skenaario $Q/skenaariot/tallennus2.js "$@"; }
askelv() { local lab=$1 params=${2:-'{"toimi":"kuva"}'}; skv "$params" ${3:-60} | $PY -I $E/kirjaa.py "$lab [vanha]" "$(/usr/bin/basename "$(/usr/bin/readlink $E/juuri-r5)")" "$KETJU"; }
askelu() { local lab=$1 params=${2:-'{"toimi":"kuva"}'}; sk "$params" ${3:-60} | $PY -I $E/kirjaa.py "$lab [uusi]" "$(/usr/bin/basename "$(/usr/bin/readlink $E/juuri-r5)")" "$KETJU"; }
sy() { SIM_TILA=$E/.sim-tila-y $PY -I $Q/sim.py "$@"; }
askely() { local lab=$1 params=${2:-'{"toimi":"kuva"}'}; SIM_TILA=$E/.sim-tila-y $PY -I $Q/sim.py skenaario $Q/skenaariot/tallennus2.js "$params" ${3:-60} | $PY -I $E/kirjaa.py "$lab" "${YV:-?}" "$E/tulokset/y.jsonl"; }
avaay() { xcrun simctl openurl $SIM_UDID "$1"; /bin/sleep 5; SIM_TILA=$E/.sim-tila-y $PY -I $Q/sim.py koukku $Q/sim2-koukku.js --lataa >/dev/null; /bin/sleep 3; SIM_TILA=$E/.sim-tila-y $PY -I $Q/sim.py js 'location.href'; }
