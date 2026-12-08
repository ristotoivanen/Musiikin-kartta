# #225 / L5.5 – WebKit-virheraportin luonnos (ei lähetetty)

**Tila:** luonnos. Raporttia ei ole lähetetty WebKit Bugzillaan eikä muuhun ulkoiseen palveluun. Lähettäminen on
ulospäin näkyvä toimi, ja siitä päättää omistaja. Raportissa ei ole henkilö- tai projektitietoja. Liitteet ovat
`toistin.html` (itsenäinen toistin) ja validointiajon JSON-raportit. Toistin on validoitu ennalta kirjatulla
rajalla (validointiajo 2, alla).

**Toistimen validointi (hyväksymisraja kirjattu ennen ajoa):** toistin ajetaan kerran työnkululla
`.github/workflows/qa-225-l55-toistin.yml`. Kuljetin on `aja-toistin.mjs`, ja parametrit ovat `renders=60` haaraa
kohti, `seconds=10`, `sources=24`, `rate=48000` ja `load=alloc`.

| Selain ja alusta | Hyväksymisraja |
| --- | --- |
| WebKit, macOS | `referenced` ≥ 5 pudotusta, `unreferenced` 0, ei muita poikkeamia, itsetesti OK |
| Chromium ja Firefox, Linux | 0 pudotusta, itsetesti OK |
| WebKit, Linux | kuvaileva, ei rajaa |

Validointi koskee vain toistimen toimivuutta liitteenä. Ilmiön ja mekanismin näyttö on E1–E3:ssa
(`../README.md`). Validoinnin tulokset kirjataan tämän tiedoston loppuun ajon jälkeen.

### Validointiajo 1: hyväksymisraja ei täyttynyt (CI 48037263382, commit `7fb7d866`)

Raakatulokset ovat hakemistossa `../tulokset/ci-48037263382/<selain>-<alusta>/` (`raportti.json`, `tuloste.txt`,
`ymparisto.txt`). Solun muoto on: pudotukset / muut poikkeamat / kerätyt kääreet renderöinnin jälkeen.

| Selain ja alusta | Itsetesti | `referenced` | `unreferenced` | `listener` |
| --- | --- | --- | --- | --- |
| WebKit 26.0, macOS 15.7.9 (Intel) | OK | 0 / 0 / 1440 of 1440 | 0 / 0 / 1440 of 1440 | 13 / 0 / 768 of 1440 |
| WebKit 26.0, Linux (Ubuntu 24.04) | OK | 0 / 0 / 1440 of 1440 | 0 / 0 / 1440 of 1440 | 22 / 1 / 720 of 1440 |
| Chromium 141.0.7390.37, Linux | OK | 0 / 0 / 144 of 1440 | 0 / 0 / 744 of 1440 | 0 / 0 / 696 of 1440 |
| Firefox 142.0.1, Linux | OK | 0 / 0 / 0 of 1440 | 0 / 0 / 0 of 1440 | 0 / 0 / 0 of 1440 |

**Tulos ennalta kirjatulla rajalla:** WebKit macOS -ehto `referenced` ≥ 5 ei täyttynyt (0 pudotusta). Toistinta ei
hyväksytty. Chromiumin ja Firefoxin ehdot täyttyivät.

**Syy:** `referenced`-haaran manipulaatio epäonnistui.

- **Todennettu toistimen omasta mittauksesta:** haaran kaikki 1440 käärettä kerättiin molemmilla WebKit-alustoilla.
  Haara ei siis pitänyt kääreitä elossa, vaan vastasi käytännössä `unreferenced`-haaraa.
- **Mekanismi lähdekoodista, ei erikseen todennettu:**
  - Toistin piti taulukon async-funktion paikallisessa muuttujassa, jota ei lueta `await`:n jälkeen.
  - JavaScriptCore tallentaa `await`-kohdassa vain elävät paikalliset muuttujat. Lähde on
    `Source/JavaScriptCore/bytecode/BytecodeGeneratorification.cpp` (main `68ac3970`, rivit 150–177: "which variables
    should be saved and resumed").
  - Taulukko ei siksi ollut saavutettavissa renderöinnin aikana.
  - E3a:n koesivulla (`../koe/index.html`) sama taulukko oli sulkeuman sieppaama ja pysyi elossa (kerätty 0 / 2880).
  - Chromiumissakin `referenced`-haarasta kerättiin 144 / 1440.

**Kuvailevat havainnot.** Nämä eivät ole hyväksymisnäyttöä, ja ne on tehty jälkikäteen.

- **`listener`-haara:** ended-kuuntelija piti osan kääreistä elossa, ja WebKit tuotti A-allekirjoituksen mukaisia
  pudotuksia:
  - macOS: 13 pudotusta, joista 12 × 128 ja 1 × 640 kehystä
  - Linux: 22 pudotusta, kaikki 128 kehystä
  - Jokainen pudotus alkoi jaksorajalta, ja viive kasvoi täsmälleen pudotuksen pituudella.
- **WebKit Linuxin muu poikkeama:** "initial lag" (lähde 11, renderöinti 56).
  - Lähteen aloituskehys oli 919. Ääni alkoi kehyksessä 1024 ja oli 105 kehystä myöhässä.
  - Tämä vastaa tilannetta, jossa aloituskvantti (kehykset 896–1023) jää käsittelemättä ja `updateSchedulingInfo()`
    aloittaa seuraavasta kvantista puskurin alusta.
  - Havainto on mekanismin kanssa yhdenmukainen, mutta se on yksittäinen.
- **Kerätyt kääreet:** kun kääreet kerättiin (WebKitin `referenced`- ja `unreferenced`-haarat), pudotuksia oli 0.
  Tämä on H-GC:n kanssa yhdenmukaista. Sitä ei käytetä lisänäyttönä, koska vertailu syntyi virheestä eikä ennalta
  kirjatusta asetelmasta.

### Validointiajo 2: korjattu toistin (kirjattu ennen ajoa)

**Poikkeama suunnitelmasta:** suunnitelmassa oli yksi ajo. Toinen ajo tehdään, koska ensimmäinen ei mitannut
`referenced`-haaraa lainkaan: manipulaatio epäonnistui. Raja ja parametrit pysyvät samoina.

**Korjaus:**

- `referenced`-haaran taulukko ja `GainNode`-vertailukääreiden taulukko ovat skriptitason oliossa `retained`. E3a:ssa
  vastaavat taulukot olivat sulkeuman sieppaamia.
- Toistin raportoi säilytystarkistuksen (`retentionCheck`): `referenced`-haarasta ei saa kerätä yhtään käärettä.
  Kuljetin tulostaa tarkistuksen CI-lokiin.
- **Paikallinen savutesti** Chromium 141:llä, 4 renderöintiä haaraa kohti: itsetesti OK ja säilytystarkistus OK
  (0 / 96). Chromium ei kuitenkaan erota virhettä luotettavasti, joten korjauksen vaikutus WebKitissä nähdään vasta
  ajossa.

**Säännöt:**

- **Hyväksymisraja on muuttumaton:** yllä oleva taulukko ja samat parametrit. "Ei muita poikkeamia" luetaan
  tiukimmin: ei yhtään muuta poikkeamaa missään WebKit macOS -haarassa.
- **Kelpoisuusehto:** WebKit macOS -ajon säilytystarkistus on OK (`referenced`: kerätty 0 / 1440). Jos tarkistus
  epäonnistuu, ajo on kelvoton. Kelvotonta ajoa ei tulkita toistimen hylkäämiseksi eikä hyväksymiseksi.
- **Ajoja on enintään yksi.** Jos ajo on kelvoton tai raja ei täyty:
  - toistinta ei hyväksytä liitteeksi
  - uusia ajoja ei tehdä tässä tehtävässä
  - raporttiluonnos nojaa E3a:n koesivuun (`../koe/index.html`, esiasetus `e3a`)
  - asia kirjataan avoimeksi.

**Tulos (lisätty ajon jälkeen; CI 48039195109, commit `1fd03db7`):** kelpoisuusehto ja hyväksymisraja täyttyivät.
Toistin hyväksytään raporttiluonnoksen liitteeksi. Raakatulokset ovat hakemistossa
`../tulokset/ci-48039195109/<selain>-<alusta>/`. Solun muoto on sama kuin ajossa 1.

| Selain ja alusta | Itsetesti | Säilytystarkistus | `referenced` | `unreferenced` | `listener` |
| --- | --- | --- | --- | --- | --- |
| WebKit 26.0, macOS 15.7.9 (Intel) | OK | OK (0 / 1440) | 16 / 0 / 0 of 1440 | 0 / 0 / 1440 of 1440 | 13 / 0 / 768 of 1440 |
| WebKit 26.0, Linux (Ubuntu 24.04) | OK | OK (0 / 1440) | 23 / 1 / 0 of 1440 | 0 / 0 / 1440 of 1440 | 9 / 0 / 720 of 1440 |
| Chromium 141.0.7390.37, Linux | OK | OK (0 / 1440) | 0 / 0 / 0 of 1440 | 0 / 0 / 744 of 1440 | 0 / 0 / 696 of 1440 |
| Firefox 142.0.1, Linux | OK | OK (0 / 1440) | 0 / 0 / 0 of 1440 | 0 / 0 / 0 of 1440 | 0 / 0 / 0 of 1440 |

- **Rajan kohdat (WebKit macOS):**
  - `referenced` 16 ≥ 5
  - `unreferenced` 0
  - muita poikkeamia 0 kaikissa haaroissa
  - itsetesti OK
  - Chromium ja Firefox 0 pudotusta.
- **Kuvaileva:**
  - Kaikki 61 WebKit-pudotusta alkoivat jaksorajalta, ja viive kasvoi täsmälleen pudotuksen pituudella.
  - Pudotuksista 60 oli 128 kehyksen mittaisia. Yksi (macOS, `referenced`, renderöinti 117, lähde 23) oli 32 128
    kehystä eli 251 kvanttia.
  - WebKit Linuxin muu poikkeama oli taas "initial lag": lähde 5, renderöinti 126, aloitus 697, ääni alkoi kehyksessä
    768 ja oli 71 kehystä myöhässä. Selitys on sama kuin ajon 1 tapauksessa.
- **Vertailu, vain viitteeksi, ei ennalta kirjattu testi:** `unreferenced` 0 ja `referenced` 16 samalla
  altistuksella. Yksisuuntainen ehdollinen binomitesti antaa p = 0,5^16 ≈ 1,5·10⁻⁵.

---

## Report draft (English)

**Title:** [Web Audio] AudioBufferSourceNode outputs one render quantum of silence and stays 128 frames late when the
GC marks its JS wrapper (processLock contention)

**Component:** Web Audio (WebCore). The GC part is in WebCore JS bindings.

**Observed in:** WebKit 26.0 (Playwright 1.56.1 WebKit build 2215) on macOS 15.7.9 (24G830, Intel Core i7-8700B).
Also reproduced in Playwright's Linux build of WebKit 26.0. See "Validation run" for the other platforms. Not yet
verified in Safari itself or on iOS.

### Summary

While an `AudioBufferSourceNode` is playing, it occasionally outputs exactly 128·m frames (m = 1 in almost all cases)
of digital silence, starting at a render quantum boundary. After that it continues its buffer exactly 128·m frames
late, so it no longer advanced its read position during the silent quanta. The lag lasts until the source ends. With
a scheduled `stop(when)`, the last 128·m frames of the source are cut off.

The drops happen only while garbage collections are running and only for sources whose JS wrapper is alive: it is
referenced from JS, or it has an `ended` listener. Sources without any reference or listener never dropped a quantum
in our tests (0 vs 43 events with the same exposure).

The source code explains the mechanism. `JSAudioBufferSourceNode::visitAdditionalChildren` takes the node's
`processLock()` with a blocking `Locker`. The DOM output constraint re-runs it for every marked
`AudioBufferSourceNode` wrapper on every collection, concurrently with the mutator. If the audio thread renders that
node at the same moment, `m_processLock.tryLock()` in `AudioBufferSourceNode::process()` fails. The node then zeroes
its output and returns before `updateSchedulingInfo()` and `renderFromBuffer()`, so its playback position does not
advance.

### Steps to reproduce

1. Open the attached `toistin.html`, either over http(s) or as a local file. It is self-contained: no network
   access, no AudioWorklet and no ScriptProcessorNode.
2. Click **Run**. The defaults are 30 renders per arm, 24 sources, 10 s per render, 48 kHz and allocation load on.
   URL parameters can change them, for example `?renders=60`.
3. Read the table. It lists drop events per arm.

What the page does:

- Each render is an `OfflineAudioContext` (48 kHz, 24 channels, 10 s) with 24 `AudioBufferSourceNode`s. Each node
  plays the same 1-channel buffer into its own input of a `ChannelMerger`.
- The buffer holds an exact ramp: sample i is (i + 1) / 2^21, which is exactly representable in Float32. Each node
  starts at its own frame, not on a quantum boundary.
- While `startRendering()` runs, the main thread allocates short-lived objects in 2 ms slices to cause collections.
- Afterwards every frame of every channel is classified: exact zero, or ramp value with a frame offset (lag).
- A *drop event* is a run of exact zeros of length 128·m that starts at a quantum boundary and after which the lag
  has grown by exactly 128·m. A built-in self-test on synthetic channels checks the detector at page load.
- Renders rotate between three arms. The `GainNode`s are created only so that every arm allocates the same.

| Arm | Wrapper kept alive by |
| --- | --- |
| `referenced` | a JS array that holds the source nodes during rendering |
| `unreferenced` | nothing: no JS reference and no event listener after `start()`, so the wrapper can be collected |
| `listener` | an `onended` listener (`AudioScheduledSourceNode::virtualHasPendingActivity`), no JS reference |

- A `WeakRef` per source shows whether the wrapper was collected. A `WeakRef` does not keep the wrapper alive.

### Expected result

No drop events. Every source outputs its ramp with a constant lag of 0 from its start frame to the end of the
render, whatever the GC does.

### Actual result

Drop events occur in the `referenced` and `listener` arms, but not in the `unreferenced` arm. The attached page itself
gave 16 / 0 / 13 events on WebKit/macOS (see "Validation run"). Results of our pre-registered experiment with the same
page logic (our experiment E3a, OfflineAudioContext 48 kHz, 120 renders per arm, arms interleaved):

| Arm | Source-seconds | Drop events | Other anomalies | Wrappers collected after render |
| --- | --- | --- | --- | --- |
| referenced | 28 760 | 43 | 0 | 0 / 2 880 |
| unreferenced | 28 760 | 0 | 0 | 2 880 / 2 880 |
| listener | 28 760 | 15 | 0 | 1 440 / 2 880 |

- One-sided conditional binomial test, unreferenced vs referenced: p = 1.1·10⁻¹³. The decision rule was registered
  before the run.
- All 58 events start on a quantum boundary, and the lag after each equals its length. 56 are 128 frames long, one is
  256 and one is 384.
- The same experiment in Chromium 141.0.7390.37 and Firefox 142.0.1 on Linux gave 0 events in every arm.

Raw sample excerpt of a drop (ramp index per frame, 0 = exact zero; format of the page's `excerpt` field):

```text
frame:  …  F-3   F-2   F-1 | F    F+1  …  F+126 F+127 | F+128  F+129  F+130
value:  …  n-2   n-1   n   | 0    0    …  0     0     | n+1    n+2    n+3
```

The source plays sample n at frame F−1 and outputs exact zeros for the whole quantum starting at frame F (F mod 128
= 0). It then resumes with sample n+1, which is 128 frames late. The validation run below records real excerpts for
every event.

### Earlier experiments (same method)

- **Realtime AudioContext (48 kHz).** We used a null-pair method: a positive and a negated ramp source per track,
  summed, observed with an `AnalyserNode` and with control pieces that carry a known offset. It showed the same
  signature: one source of a pair silent for one quantum, then the pair residual stays at ±128 until the end of the
  piece. Five events in 15.5 minutes of continuous allocation, with all controls detected.
- **Without allocation load.** Events were rare: 1 of 16 events in 25 % of the source-seconds of an earlier offline
  series.
- **Multi-track player.** In our application (four stems scheduled sample-accurately), each event left one stem
  128 frames behind the others until the piece's scheduled `stop()`, which then cut its last 128 frames.

### Source analysis (WebKit tags 7623.1.5 and 7624.1.3; main as of 2026-12)

The relevant files are identical in both tags.

1. `Source/WebCore/Modules/webaudio/AudioBufferSourceNode.cpp`, `AudioBufferSourceNode::process()` (7624.1.3,
   lines 100–150):

   ```cpp
   // The audio thread can't block on this lock, so we use tryLock() instead.
   if (!m_processLock.tryLock()) {
       // Too bad - tryLock() failed. We must be in the middle of changing buffers and were already outputting silence anyway.
       outputBus.zero();
       return;
   }
   ```

   This is at line 110 (main: line 139). It returns before `updateSchedulingInfo()` (line 133) and
   `renderFromBuffer()` (line 144). So the quantum is silent, and the read position does not advance.
2. `Source/WebCore/bindings/js/JSAudioBufferSourceNodeCustom.cpp` (7624.1.3, lines 37–45):

   ```cpp
   template<typename Visitor>
   void JSAudioBufferSourceNode::visitAdditionalChildren(Visitor& visitor)
   {
       Locker locker { wrapped().processLock() };
       // ...
       addWebCoreOpaqueRoot(visitor, wrapped().buffer());
   }
   ```

   On main the function is `visitAdditionalChildrenInGCThread` with the same blocking `Locker`.
3. `Source/WebCore/bindings/scripts/CodeGeneratorJS.pm` (7624.1.3, around line 3368) generates
   `visitOutputConstraints` for `JSCustomMarkFunction` interfaces. Its comment says: "after any increment of mutator
   resumption in a concurrent GC and at least once during any eden GC we need to re-execute visitAdditionalChildren on
   any objects that we had executed it on before".
4. `Source/WebCore/bindings/js/DOMGCOutputConstraint.cpp` (7624.1.3, lines 46 and 57–76):
   - The constraint is `ConstraintConcurrency::Concurrent` and `ConstraintParallelism::Parallel`.
   - It runs `visitOutputConstraints` on every marked cell of the output-constraint subspaces through
     `forEachMarkedCellInParallel`.
5. Other holders of `processLock` are the `buffer`, `loop`, `loopStart` and `loopEnd` setters and `start()` on an
   unscheduled node. Our pages and our application do not call them on a playing node. The GC mark function is the
   only holder that does not depend on a JS call.

**Race:**

- A GC marker thread holds `processLock` while it runs `visitAdditionalChildren` for a live wrapper.
- If the audio thread enters `process()` for that node during that time, `tryLock()` fails.
- The node then renders one quantum of silence without advancing. If the marker holds the lock across consecutive
  quanta, the drop is 128·m frames.
- The comment in `process()` assumes that only a buffer change can hold the lock. GC marking breaks that assumption.

**What we did not do:** we did not observe the failed `tryLock()` directly (no debug build, no tracing). The
mechanism follows from the experiment, in which the wrapper being alive was necessary, together with the source code.

### Impact

- Any page that plays long `AudioBufferSourceNode`s while JS allocates can lose 2.7 ms of one source at 48 kHz.
  Such pages include music players, DAWs and games.
- Multi-track players that schedule several sources on the same timeline lose sample-accurate alignment: one track
  stays 128 frames late until it stops.
- With `stop(when)`, the end of the source is cut.
- Rendering with `OfflineAudioContext` is affected too, so offline mixdowns are not bit-exact under GC pressure.

### Suggested fix

Either change alone would avoid the audible symptom. The first removes the contention.

1. **Do not take `processLock` in the GC mark function.** The marker only needs the current buffer pointer to add it
   as an opaque root, and it needs no synchronization with the audio thread. It could read the buffer pointer
   atomically, or use a separate lock that is shared by the buffer setter (main thread) and the marker but never by
   `process()`.
2. **Let `process()` advance even when `tryLock()` fails.** It could update its scheduling and read position while
   it outputs silence. The result would then be a 128-frame gap without a permanent lag.

**Possible web-developer workaround (not verified as safe in general):** keep no JS references to playing source
nodes and register no `ended` listeners. This changes how pages stop sources and how they detect the end of
playback.

### Validation run

The attached page was run once per browser in GitHub Actions with
`?renders=60&seconds=10&sources=24&rate=48000&load=alloc` (Playwright 1.56.1). The raw JSON reports are attached. An
acceptance rule was registered before the run:

- On WebKit/macOS: ≥ 5 drop events in `referenced`, 0 in `unreferenced`, no other anomalies in any arm, detector
  self-test OK, and every wrapper of the `referenced` arm kept alive.
- On Chromium and Firefox: 0 drop events.

The rule was met.

| Browser and platform | Arm | Source-seconds | Drop events | Other anomalies | Wrappers collected after render |
| --- | --- | --- | --- | --- | --- |
| WebKit 26.0 (Playwright build 2215), macOS 15.7.9 (24G830), Intel x86_64 | referenced | 14 372 | 16 | 0 | 0 / 1 440 |
| | unreferenced | 14 372 | 0 | 0 | 1 440 / 1 440 |
| | listener | 14 372 | 13 | 0 | 768 / 1 440 |
| WebKit 26.0 (Playwright's Linux build), Ubuntu 24.04 x86_64 | referenced | 14 372 | 23 | 1 (initial lag, below) | 0 / 1 440 |
| | unreferenced | 14 372 | 0 | 0 | 1 440 / 1 440 |
| | listener | 14 372 | 9 | 0 | 720 / 1 440 |
| Chromium 141.0.7390.37, Ubuntu 24.04 | each arm | 14 372 | 0 | 0 | 0, 744 and 696 / 1 440 |
| Firefox 142.0.1, Ubuntu 24.04 | each arm | 14 372 | 0 | 0 | 0 / 1 440 |

**Drop events:**

- All 61 WebKit drop events start on a quantum boundary, and the lag after each equals its length.
- 60 events are 128 frames long.
- One event (macOS, `referenced`, render 117, source 23) is 32 128 frames, or 251 quanta, long. Offline rendering runs
  faster than real time, so these 251 quanta took much less wall-clock time than 0.67 s.

**Initial lag (Linux):** source 5 of render 126 was scheduled to start at frame 697. It started at frame 768 with the
first sample of its buffer, 71 frames late. The race predicts this when the failed `tryLock()` falls in the quantum
that contains the start frame (frames 640–767):

- `updateSchedulingInfo()` is skipped in that quantum.
- In the next quantum the start time is in the past, so playback starts at the quantum's first frame from buffer
  offset 0.

**Comparison of arms:** with equal exposure, `unreferenced` had 0 events and `referenced` had 16. A one-sided
conditional binomial test gives p = 0.5^16 ≈ 1.5·10⁻⁵. This is for reference only: the registered rule was the
threshold above.

Real excerpt (WebKit/macOS, `referenced`, render 0, source 19; ramp index per frame, 0 = exact zero):

```text
frame:  472445  472446  472447 | 472448  472449  …  472574  472575 | 472576  472577  472578
value:  471231  471232  471233 | 0       0       …  0       0      | 471234  471235  471236
```

The source played ramp sample 471233 at frame 472447. It then output exact zeros for the quantum 472448–472575
(472448 = 3691 × 128) and resumed with sample 471234, 128 frames late.

**Incidental observation (not part of the registered rule):**

- A first version of the page kept the `referenced` array in a local variable of the async `run()` function. That
  variable was not read after `await ctx.startRendering()`.
- JavaScriptCore does not keep such dead locals across `await`. So every wrapper of that arm was collected
  (1 440 / 1 440), and the arm showed 0 drop events on both WebKit platforms, like `unreferenced`.
- The attached page keeps the arrays in a script-level object and reports a retention check.
