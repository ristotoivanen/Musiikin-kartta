#!/bin/zsh
# rakenna-valjas.sh ULOS.js 'ASETUKSET-JSON'
# Kokoaa D2-saumavaljaan (tests/e2e/fixtures/d2-saumat.ts) Web Inspectorin bootstrap-skriptiksi: globaali L5,
# navigator.webdriver = true (sovellus avaa testikoukun __kappaleD1 vain automaatiossa) ja installSeamProbe(ASETUKSET).
# Mittaustila: luotain käärii createBufferSourcen ja fetchin (verkkoportti), joten tulokset ovat mittauksia, eivät
# tavallisen käyttäjän istuntoja. Esim. '{"riippumaton":true}' tai '{"gateSeconds":17.5,"songSeconds":212.17,"riippumaton":true}'.
set -e
ROOT=$(cd $(dirname $0)/../../.. && pwd)
OUT=$1; OPTS=${2:-'{}'}
TMP=$(mktemp -d)
"$ROOT/node_modules/.bin/esbuild" "$ROOT/tests/e2e/fixtures/d2-saumat.ts" --bundle --format=iife --global-name=L5 --target=safari16 --outfile="$TMP/valjas.js" --log-level=warning
{ echo "Object.defineProperty(Navigator.prototype, 'webdriver', { configurable: true, get: () => true });"; cat "$TMP/valjas.js"; echo "window.L5 = L5; L5.installSeamProbe($OPTS);"; } > "$OUT"
rm -rf "$TMP"
echo "$OUT $(wc -c < "$OUT") tavua"
