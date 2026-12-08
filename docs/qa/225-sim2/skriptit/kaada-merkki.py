# kaada-merkki.py LOKI VIIVE_MS PIDIT...: odottaa palvelinlokiin uutta /__merkki-riviä ja tappaa PIDIT viiveen jälkeen.
# Koska vain oikean kielen klikkaus tallentaa, tapetaan jokaisen merkin jälkeen? Ei: tapetaan vasta, kun merkkiä
# seuraa 25 ms ilman uutta merkkiä (viimeinen klikkaus = oikea), tai heti jos VIIVE alkaa ensimmäisestä merkistä.
import os, sys, time, signal, json
log, delay, pids = sys.argv[1], float(sys.argv[2]) / 1000, [int(p) for p in sys.argv[3:]]
f = open(log); f.seek(0, 2)
deadline = time.time() + 30
marks = []
while time.time() < deadline:
    line = f.readline()
    if not line:
        if marks:
            break
        time.sleep(0.001); continue
    if '/__merkki' in line:
        marks.append(time.time())
if not marks:
    print(json.dumps({'virhe': 'ei merkkiä'})); sys.exit(1)
# ensimmäinen merkki (kieli 5 = ainoa sallittu kieli kielet=6) = oikea vastaus; tapetaan viive sen jälkeen
target = marks[0] + delay
while time.time() < target:
    time.sleep(0.0005)
t = time.time()
for p in pids:
    try: os.kill(p, signal.SIGKILL)
    except ProcessLookupError: pass
print(json.dumps({'merkkeja': len(marks), 'viimeinen_merkki': round(marks[0], 4), 'tappo': round(t, 4), 'tappo_ms_merkin_jalkeen': round((t - marks[0]) * 1000, 1), 'pideja': len(pids)}))
