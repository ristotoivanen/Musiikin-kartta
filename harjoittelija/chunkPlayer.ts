/**
 * D2 (issue #9): kappaleen kolme raitaa puretaan 10 s:n paloina ja soitetaan kiinteästä AudioBuffer-altaasta.
 *
 * D1 (bufferPlayer.ts) piti koko version purettuna (244–269 Mt). WebKit ei myöskään vapauta AudioBufferia, joka on
 * ollut soitetun AudioBufferSourceNoden puskurina, ennen AudioContextin sulkemista (mitattu, docs/qa/…/paatosloki.md).
 * Siksi D2 ei luo uusia soitettavia puskureita: enintään POOL_SLOTS paikkaa × 3 raitaa × 10 s varataan kerran, ja
 * jokainen pala kopioidaan vapaaseen paikkaan. Purettu välitulos ei ole koskaan soinut, joten se vapautuu.
 *
 * Pala puretaan decodeAudioDatalla raakakehyksistä (2 kehystä ennen, 1 jälkeen), jolloin tulos on bittitarkasti
 * sama kuin koko tiedoston purku. Palat ajastetaan peräkkäin kokonaisiin näytekehyksiin, kaikille raidoille samaan
 * kehykseen: raidat pysyvät näytetarkasti yhdessä ja sauma on saumaton. Loop on vain seuraava pala kohdasta 0.
 * Raitojen kytkentä ja äänenvoimakkuus ovat GainNode-tasoja kuten D1:ssä.
 */
import { BUFFER_TRACKS, LEVEL_TIME_CONSTANT, START_LEAD_SECONDS, type BufferPlayerEvent, type BufferPlayerState,
  type BufferTrack, type LoadResult, type PlayerContext } from './bufferPlayer';
import { CAL_WINDOWS, findDecoderDelay, hasCalibrationSignal, parseMp3, planSegment, segmentBytes, type Mp3Layout } from './mp3Layout';
import { enoughToStart, headBytesNeeded, predictCbrLayout, ProgressiveTrack } from './progressiveLoad';

export const SEGMENT_SECONDS = 10;
export const POOL_SLOTS = 4;
/** Seuraava pala ajastetaan, kun ajastettua ääntä on jäljellä alle tämän verran. */
export const LOOKAHEAD_SECONDS = 6;
/**
 * #225 / L5.2: jos istunnon ensimmäinen osuus (kelaus tai jatko altaan palan loppuun) soi alle tämän verran eikä
 * seuraava pala ole valmiina, seuraava pala puretaan ennen aloitusta. Muuten purku kilpailee lyhyen osuuden kanssa:
 * pala ajastuu myöhään (Firefox kadottaa ≤ 1024 kehystä, V1) tai ei ehdi saumaan (alivuoto, V2). Peruste ja mitatut
 * purkuajat: docs/qa/225-l52-saumakorjaus/README.md.
 */
export const PREPARE_SECONDS = 1;
const PUMP_INTERVAL_MS = 400;
/** Pala on myöhässä, jos sen alku ei ole vähintään näin monta kehystä renderöinnin edellä. */
const LATE_FRAMES = 256;
/**
 * #225 / L5.2: tuore aloitus odottaa kontekstin kellon seuraavaa päivitystä enintään näin kauan. Firefoxin pääsäikeen
 * kello päivittyy äänigraafin kierroksittain (Linux-CI:ssä 2432–3584 kehystä); kuormitettuna se voi olla kierroksen
 * jäljessä, jolloin 50 ms:n päähän ajastettu aloitus osui jo renderöityyn kierrokseen (288 kehystä myöhässä).
 */
const FRESH_CLOCK_MAX_MS = 100;
/** Web Audion renderöintijakso: solmut käsitellään 128 kehyksen jaksoissa. */
const RENDER_QUANTUM = 128;
/**
 * #225 / L5.3 (R1-A): myöhästymisraja mitoitetaan kontekstin kellon havaitun käyttäytymisen mukaan, ei selaimen nimen
 * perusteella. Kellon laji mitataan kerran soittimen elinaikana ensimmäisessä tuoreessa aloituksessa (probeClock,
 * docs/qa/225-l53-r1-ajastus/):
 * - suora: currentTime muuttuu saman tehtävän aikana, eli se luetaan äänisäikeen renderöinnin edistymisestä. Äänisäie
 *   renderöi kuitenkin purskeittain (Linux-Chromium 4 × 128 kehystä mikrosekuntien välein 10,7 ms:n jaksolla): purske voi
 *   alkaa kesken start()-kutsujen. Raja on mitattu purske + 2 renderöintijaksoa (vähintään LATE_FRAMES), ja jokainen
 *   raita käynnistetään vain, jos kello on yhä rajan päässä palan alusta. Tarkistus voi laueta enintään jakson rajan
 *   alla; kokonaisen purskeen jälkeenkin palan alku on silloin käynnissä olevan jakson ulkopuolella, joten pysäytetty
 *   raita ei ole soinut (iOS-simulaattori: purske 512, raja purske + 128 jätti 97 kehystä).
 * - tilannekuva: currentTime muuttuu vain tehtävien välissä, kun äänigraafi välittää sen pääsäikeelle. Graafi voi olla
 *   renderöinyt tilannekuvan edelle, ja start-viesti saapuu graafille vasta seuraavalla kierroksella. Raja on
 *   LATE_FRAMES + SNAPSHOT_STEPS × havaittu päivitysväli + kellon vanheneminen, ja saumaa lähellä oleva pala päätetään
 *   tuoreella kellolla (freshClock).
 * Lajia ei vielä tunneta: kuten tilannekuva (varovainen).
 *
 * SNAPSHOT_STEPS: tuoreellakin tilannekuvalla graafi oli enintään kolme päivitysväliä edellä (L5.2: 2400 kehyksen
 * ennakko alkoi 288 kehystä myöhässä, 2688 = 3 × 896; R1: virheet ≤ 1829 kehystä = 2 × 896 + 37).
 */
const SNAPSHOT_STEPS = 3;
/** Tilannekuvakellolla jatkopala, jonka ennakko on alle tämän, päätetään tuoreella kellolla. */
const NEAR_SEAM_SECONDS = 0.25;
/** Tuoreen kellon havainto kelpaa samaan päätökseen vain, jos kello ei ole muuttunut ja havainnosta on enintään näin kauan. */
const FRESH_VALID_MS = 5;
/** Kellon lajin koe: synkroninen luku enintään näin kauan (suora kello muuttui Linux-CI:ssä ≤ 21 ms:ssa). */
const CLOCK_PROBE_MS = 40;
/** Suoran kellon purske päättyy, kun kello on pysynyt paikallaan näin kauan (purskeen jaksot ovat mikrosekuntien välein). */
const BURST_GAP_MS = 1;
/** Kokeessa mitattavien purskeiden määrä (suurin otetaan; macOS-WebKitin purske vaihteli mitatusti 128–512). */
const PROBE_BURSTS = 3;
/** Ajastuksen aikana havaittu kellon eteneminen nostaa purskearviota enintään tähän (esim. roskienkeruun tauko). */
const MAX_BURST = 4096;
/** Oletettu päivitysväli, jos kello ei päivittynyt tuoreen kellon odotuksen aikana (pysähdyksissä tai keskeytetty). */
const DEFAULT_STEP_SECONDS = 0.025;
/**
 * #225 / L5.3: kappaleen lopun lyhyen palan perään nollataan näin monta näytettä. Allaspaikassa on muuten edellisen käytön
 * dataa, ja uudelleennäytteistävä selain (Firefox 44,1 kHz:n kontekstissa) lukee sitä pysäytyskohdan yli: palan viimeinen
 * renderöity näyte poikkesi mitatusti (7e-4) hiljaisuuteen päättyvästä. Raja kattaa näytteistimen suodattimen.
 */
const TAIL_ZERO_SAMPLES = 2048;
/** Suurin sallittu kohdistusruudukko (MP3-näytteinä), jos kontekstin taajuus poikkeaa MP3:sta (44,1 kHz → 160). */
const MAX_GRID = 480;
/**
 * #225 / L5.6: lähteiden elinkaari (docs/qa/225-l56-elinkaari/). WebKit 26.0 päättää lähteen (finish(), ended) vain, jos
 * äänigraafi vetää sitä. Irrotettu lähde jää kontekstin viitteeksi ja pitää natiivin solmunsa ja puskurinsa kontekstin
 * sulkemiseen asti: L56-1:ssä stop() + välitön disconnect() jätti 60/60 ilman ended-tapahtumaa. Siksi pysäytetty lähde
 * pysyy kytkettynä ja irrotetaan vasta omasta ended-tapahtumastaan. Kiinteä seinäkelloviive ei riitä: keskeytetyssä
 * kontekstissa pysäytys käsitellään vasta jatkon jälkeen (L56-1: irrotus 100 ms myöhemmin keskeytettynä 0/60).
 *
 * Päättymistä odotetaan kontekstin kellolla enintään näin kauan lähteen lopusta (pysäytys tai ajastettu loppu; ajastettu
 * alku, jos se on myöhemmin). Sen jälkeen lähde irrotetaan hallitusti ja puute kirjataan (ended-puuttuu).
 * Keskeytetyssä kontekstissa kello ei etene, joten odotus jatkuu jatkoon asti.
 */
const ENDED_GRACE_SECONDS = 0.5;
/** Päättymistä odottavien pysäytettyjen lähteiden yläraja; vanhimmat irrotetaan hallitusti (elinkaari-pakotettu). */
const MAX_RETIRING_SOURCES = 48;
/** Elinkaaren tarkistusväli, kun pysäytettyjä lähteitä odottaa päättymistä. Ei riipu soittoistunnon pumpusta. */
const LIFECYCLE_INTERVAL_MS = 50;

/** Selaimen MP3-purkua ei voitu kohdistaa aikajanaan: soitinta ei käytetä arvaamalla. */
export class CalibrationError extends Error {}
/** Kontekstin näytetaajuus ei sovi näytetarkkaan paloitukseen. */
export class SampleRateError extends Error {}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Kehysalueen loppu tavuina (segmentBytes viipaloi tähän asti). */
const planEnd = (layout: Mp3Layout, endFrame: number) => (endFrame < layout.frameOffsets.length ? layout.frameOffsets[endFrame] : layout.dataEnd);

export interface ChunkPlayerContext extends PlayerContext {
  readonly sampleRate: number;
  createBuffer(channels: number, length: number, sampleRate: number): AudioBuffer;
}

export interface ChunkPlayerOptions {
  fetch?: (url: string, init?: RequestInit) => Promise<Response>;
  now?: () => number;
  setInterval?: (callback: () => void, ms: number) => unknown;
  clearInterval?: (id: unknown) => void;
  /** Purkuun käytettävä konteksti, jos MP3:n näytetaajuus poikkeaa soittokontekstista. */
  decoderFor?: (sampleRate: number) => Pick<PlayerContext, 'decodeAudioData'>;
  /**
   * Raidat luetaan virtana ja toisto voi alkaa ennen koko tiedoston latausta (progressiveLoad.ts).
   * Oletuksena pois: koko tiedosto ladataan ensin.
   */
  progressive?: boolean;
  /** Odotusväli aloitussäännön tarkistukselle (testit). */
  sleep?: (ms: number) => Promise<void>;
  /** Tehtävänvaihto tuoreen kellon odotuksessa (testit). Oletus setTimeout 1 ms. */
  yieldTask?: () => Promise<void>;
  /** Tuore aloitus odottaa kontekstin kellon päivitystä (oletus päällä; yksikkötestien väärennetty kello ei etene). */
  freshClock?: boolean;
  /**
   * #225 / L5.3: kellon lajin koe ensimmäisessä tuoreessa aloituksessa, kun kellon on todettu käyvän (oletus päällä;
   * false ohittaa kokeen, testit).
   */
  clockProbe?: boolean;
  /** Kellon laji tiedossa (testit): koetta ei tehdä. */
  clockKind?: ClockKind;
  /** Suoran kellon purske tiedossa (testit, oletus yksi renderöintijakso). */
  clockBurst?: number;
}

/** #225 / L5.3: kontekstin kellon havaittu laji (ks. SNAPSHOT_STEPS). */
export type ClockKind = 'suora' | 'tilannekuva';

/** Raidan tavut ja kehysrakenne. Virtalatauksessa ready() odottaa, että tavut [0, end) ovat saapuneet. */
interface TrackData { bytes: Uint8Array; layout: Mp3Layout; ready?: (end: number, signal?: AbortSignal) => Promise<void>; has?: (end: number) => boolean }
interface Slot {
  buffers: Record<BufferTrack, AudioBuffer>;
  gen: number; start: number; length: number;
  ready: boolean; filling: boolean; users: number; used: number;
}
interface Scheduled { slot: Slot; frame: number; timelineStart: number; length: number; sources: AudioBufferSourceNode[]; done: boolean;
  /** #225 / L5.6: kytketyt lähteet, joiden ended ei ole vielä tullut. Lähde irrotetaan vasta omasta ended-tapahtumastaan. */
  live: Set<AudioBufferSourceNode>;
  /** #225 / L5.6: pala pitää allaspaikkaa (slot.users), kunnes lähteet eivät enää voi lukea sitä (renderLeft). */
  lease: boolean;
  /** #225 / L5.6: kontekstin aika, josta lähtien lähteet eivät soi: ajastettu loppu tai pysäytyksen hetki. */
  endTime: number }
interface Session { id: number; items: Scheduled[]; nextFrame: number | null; nextTimeline: number; ending: boolean;
  /** Seuraavan palan tavut eivät ole vielä saapuneet (virtalataus): istuntoa pumpataan uudelleen, kun ne ovat. */
  byteWait?: AbortController;
  /** #225 / L5.3: seuraava ajastus tehdään tavujen odotuksen jälkeen (alivuodon syy ilmoitusta varten). */
  afterByteWait?: boolean }
interface Pending { gen: number; start: number; length: number; promise: Promise<Slot | null> }

export class ChunkSongPlayer {
  state: BufferPlayerState = 'tyhja';
  error = '';
  /** Viimeisimmän virheen laji: kalibrointi ja näytetaajuus eivät korjaannu uudella yrityksellä. */
  errorKind: 'lataus' | 'kalibrointi' | 'naytetaajuus' | 'purku' | null = null;
  readonly events: BufferPlayerEvent[] = [];
  onEnded?: () => void;
  onStateChange?: (state: BufferPlayerState) => void;
  /** Toisto keskeytyi purkuvirheeseen (soitin on tilassa 'virhe'). */
  onError?: (message: string) => void;
  /** Virtalataus: toisto odottaa, että seuraavan palan tavut saapuvat (true) tai jatkuu (false). */
  onWaitingChange?: (waiting: boolean) => void;
  /**
   * #225 / L5.3: alivuoto (pala ajastettiin tuoreena aloituksena, saumaan tuli aukko). myohassa = kuinka paljon pala oli
   * myöhässä päätöshetkellä (ms, negatiivinen = ennakko jäi alle rajan); verkko = sauma odotti tavuja juuri ennen.
   */
  onUnderrun?: (info: { myohassa: number; verkko: boolean; kilpailu: boolean }) => void;
  waiting = false;
  /** #225 / L5.3: kontekstin kellon mitattu laji (null: ei vielä mitattu, käsitellään kuten tilannekuvaa). */
  clockKind: ClockKind | null = null;
  /** #225 / L5.3: suoran kellon mitattu renderöintipurske kehyksinä (kellon suurin eteneminen yhdellä kertaa). */
  clockBurst: number | null = null;
  /** Mittausta varten: raitakohtaiset tulot ennen tasoa (lähteet kytkeytyvät näihin). */
  readonly inputs: Record<BufferTrack, GainNode>;
  private readonly levels: Record<BufferTrack, GainNode>;
  private data: Record<BufferTrack, TrackData> | null = null;
  private length = 0;
  private rate = 0;
  private channels = 2;
  /** Selaimen MP3-dekooderin viive raakakehysten purussa (kalibroidaan kerran: Apple 0, FFmpeg 529). */
  private decoderDelay: number | null = null;
  private slots: Slot[] = [];
  private pending: Pending[] = [];
  private gen = 0;
  private useCounter = 0;
  private session: Session | null = null;
  private sessionId = 0;
  private offset = 0;
  private looping = false;
  private loadToken = 0;
  private controller: AbortController | null = null;
  /** Virtalatauksen keskeytys (jatkuu taustalla 'valmis'-tilan jälkeen; versionvaihto ja poistuminen keskeyttävät). */
  private streamController: AbortController | null = null;
  private streams: ProgressiveTrack[] = [];
  private readonly progressive: boolean;
  private readonly sleep: (ms: number) => Promise<void>;
  private readonly yieldTask: () => Promise<void>;
  private readonly freshClockWait: boolean;
  private readonly clockProbeEnabled: boolean;
  /**
   * #225 / L5.3: viimeisin tuoreen kellon havainto: kellon arvo, seinäkello havaintohetkellä, väli edellisestä
   * muuttumattomasta luvusta (ms; kello on päivittynyt jossain sen aikana) ja kellon harppaus (s).
   */
  private fresh: { clock: number; wall: number; gap: number; step: number } | null = null;
  private pumping = false;
  private pumpQueued = false;
  private timer: unknown = null;
  /**
   * #225 / L5.6: päättyneet tai pysäytetyt palat, joiden lähteet odottavat ended-tapahtumaa tai joiden allaspaikan varaus
   * odottaa renderöinnin vahvistusta. Kuuluu soittimelle, ei istunnolle: uusi istunto ei näe vanhoja lähteitä.
   */
  private readonly retiring = new Set<Scheduled>();
  private lifeTimer: unknown = null;
  /** Kontekstilla on statechange-tapahtuma: keskeytettynä ajastinta ei pyöritetä (kello ei etene). */
  private readonly stateEvents: boolean;
  private readonly onContextState = () => this.sweep();
  private disposed = false;
  private graphDisconnected = false;
  /** Pumppu ei saanut allaspaikkaa: varauksen vapautuminen pumppaa uudelleen. */
  private poolWait = false;
  private missingEnded = 0;
  private forcedRetire = 0;
  private readonly fetchImpl: (url: string, init?: RequestInit) => Promise<Response>;
  private readonly now: () => number;
  private readonly setIntervalImpl: (callback: () => void, ms: number) => unknown;
  private readonly clearIntervalImpl: (id: unknown) => void;
  private readonly decoderFor?: (sampleRate: number) => Pick<PlayerContext, 'decodeAudioData'>;

  constructor(private readonly context: ChunkPlayerContext, options: ChunkPlayerOptions = {}) {
    this.fetchImpl = options.fetch ?? ((url, init) => fetch(url, init));
    this.now = options.now ?? (() => performance.now());
    this.setIntervalImpl = options.setInterval ?? ((callback, ms) => setInterval(callback, ms));
    this.clearIntervalImpl = options.clearInterval ?? (id => clearInterval(id as ReturnType<typeof setInterval>));
    this.decoderFor = options.decoderFor;
    this.progressive = options.progressive ?? false;
    this.sleep = options.sleep ?? (ms => new Promise(resolve => setTimeout(resolve, ms)));
    this.yieldTask = options.yieldTask ?? (() => new Promise<void>(resolve => setTimeout(resolve, 1)));
    this.freshClockWait = options.freshClock ?? true;
    this.clockProbeEnabled = options.clockProbe ?? true;
    this.clockKind = options.clockKind ?? null;
    if (this.clockKind === 'suora') this.clockBurst = options.clockBurst ?? RENDER_QUANTUM;
    const inputs = {} as Record<BufferTrack, GainNode>, levels = {} as Record<BufferTrack, GainNode>;
    for (const track of BUFFER_TRACKS) {
      inputs[track] = context.createGain();
      levels[track] = context.createGain();
      inputs[track].connect(levels[track]);
      levels[track].connect(context.destination);
    }
    this.inputs = inputs;
    this.levels = levels;
    // Sovellus käyttää onstatechange-ominaisuutta itse; elinkaari kuuntelee erikseen.
    const target = context as unknown as Partial<EventTarget>;
    this.stateEvents = typeof target.addEventListener === 'function';
    if (this.stateEvents) target.addEventListener!('statechange', this.onContextState);
  }

  /** #225 / L5.6: lähteiden elinkaaren tila mittauksia ja testejä varten (vain luku). */
  get lifecycle(): { retiring: number; liveSources: number; leases: number; missingEnded: number; forced: number } {
    let liveSources = 0, leases = 0;
    for (const item of this.retiring) { liveSources += item.live.size; if (item.lease) leases++; }
    return { retiring: this.retiring.size, liveSources, leases, missingEnded: this.missingEnded, forced: this.forcedRetire };
  }

  private record(kind: string, details: Record<string, unknown> = {}) {
    this.events.push({ kind, ms: Math.round(this.now()), ...details });
    if (this.events.length > 500) this.events.shift();
  }

  private setState(state: BufferPlayerState) {
    if (this.state === state) return;
    this.state = state;
    this.onStateChange?.(state);
  }

  /** Raitojen yhteinen kelvollinen pituus sekunteina. 0, jos kappaletta ei ole ladattu. */
  get duration(): number { return this.rate > 0 ? this.length / this.rate : 0; }

  get playing(): boolean { return this.session !== null; }

  /** Puretun äänen allas tavuina (paikat × raidat × näytteet × kanavat × 4). */
  get bufferBytes(): number {
    return this.slots.reduce((sum, slot) => sum + BUFFER_TRACKS.reduce((s, track) => {
      const buffer = slot.buffers[track];
      return s + buffer.length * buffer.numberOfChannels * 4;
    }, 0), 0);
  }

  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes(): number {
    return this.data ? BUFFER_TRACKS.reduce((sum, track) => sum + this.data![track].bytes.byteLength, 0) : 0;
  }

  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(urls: Record<BufferTrack, string>): Promise<LoadResult> {
    this.release();
    const token = ++this.loadToken;
    const controller = new AbortController();
    this.controller = controller;
    const current = () => token === this.loadToken;
    this.error = '';
    this.errorKind = null;
    this.setState('ladataan');
    const started = this.now();
    this.record('lataus-alku');
    try {
      const data = {} as Record<BufferTrack, TrackData>;
      if (this.progressive) {
        const loaded = await this.loadProgressive(urls, controller, started);
        if (!current()) return 'peruttu';
        Object.assign(data, loaded);
      } else {
        const fetched = await Promise.all(BUFFER_TRACKS.map(async track => {
          const response = await this.fetchImpl(urls[track], { signal: controller.signal });
          if (!response.ok) throw new Error(`${track}: HTTP ${response.status}`);
          const bytes = new Uint8Array(await response.arrayBuffer());
          this.record('ladattu', { track, bytes: bytes.byteLength, kesto: Math.round(this.now() - started) });
          return bytes;
        }));
        if (!current()) return 'peruttu';
        BUFFER_TRACKS.forEach((track, index) => { data[track] = { bytes: fetched[index], layout: parseMp3(fetched[index]) }; });
        this.setState('puretaan');
      }
      const rates = new Set(BUFFER_TRACKS.map(track => data[track].layout.sampleRate));
      if (rates.size !== 1) throw new Error('Raitojen näytetaajuudet eroavat');
      const rate = data.backing.layout.sampleRate;
      const channels = Math.max(...BUFFER_TRACKS.map(track => data[track].layout.channels));
      // Allas säilyy versionvaihdon yli; uusi varataan vain, jos muoto muuttuu.
      if (rate !== this.rate || channels !== this.channels) this.slots = [];
      this.rate = rate;
      this.channels = channels;
      const grid = this.grid;
      if (grid > MAX_GRID) throw new SampleRateError(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${rate} Hz:n raitojen näytetarkkaan paloitukseen`);
      // Eri taajuuksilla palojen rajat ja alut ovat ruudukossa, jolloin jokainen raja on kokonainen kontekstin kehys.
      this.length = Math.floor(Math.min(...BUFFER_TRACKS.map(track => data[track].layout.length)) / grid) * grid;
      this.data = data;
      this.gen++;
      if (rate !== this.context.sampleRate) this.record('naytetaajuus-ero', { mp3: rate, konteksti: this.context.sampleRate, ruudukko: grid });
      if (this.decoderDelay === null) await this.calibrate(data, current);
      if (!current()) return 'peruttu';
      const first = await this.obtain(0);
      if (!current()) return 'peruttu';
      if (!first) throw new Error('Puskurialtaassa ei ole tilaa');
      if (this.streams.length) {
        // Aloitussääntö: ensimmäinen pala ja ennakko ladattu, eikä toisto ennusteen mukaan ohita latausta.
        while (!this.streams.every(stream => enoughToStart(stream, this.duration))) {
          const failed = this.streams.find(stream => stream.error);
          if (failed) throw failed.error;
          await this.sleep(100);
          if (!current()) return 'peruttu';
        }
        this.record('alku-valmis', { tavut: this.streams.map(stream => stream.received), kesto: Math.round(this.now() - started) });
      }
      this.controller = null;
      this.record('valmis', { kesto: Math.round(this.now() - started), bytes: this.bufferBytes, compressed: this.compressedBytes,
        duration: this.duration, sampleRate: rate });
      this.setState('valmis');
      return 'valmis';
    } catch (error) {
      if (!current()) return 'peruttu';
      this.controller = null;
      this.abortStreams();
      this.data = null;
      this.length = 0;
      this.error = error instanceof Error ? error.message : String(error);
      this.errorKind = error instanceof CalibrationError ? 'kalibrointi' : error instanceof SampleRateError ? 'naytetaajuus' : 'lataus';
      this.record('virhe', { message: this.error, laji: this.errorKind });
      this.setState('virhe');
      return 'virhe';
    }
  }

  /** Peruu kesken olevan latauksen tai ensimmäisen palan purun. */
  cancel() {
    if (this.state !== 'ladataan' && this.state !== 'puretaan') return;
    this.release();
  }

  /** Pysäyttää toiston ja unohtaa version (versionvaihto). Allas säilyy uudelleenkäyttöä varten. */
  release() {
    if (this.controller) {
      this.loadToken++;
      this.controller.abort();
      this.controller = null;
      this.record('peruttu');
    }
    this.stopSession();
    this.abortStreams();
    this.setWaiting(false);
    const hadData = this.data !== null;
    this.data = null;
    this.length = 0;
    this.offset = 0;
    this.gen++;
    for (const slot of this.slots) { slot.ready = false; slot.gen = -1; }
    if (hadData) this.record('vapautettu');
    if (this.state !== 'tyhja') this.setState('tyhja');
  }

  /**
   * Vapauttaa kaiken, myös altaan ja raitojen tasosolmut. AudioContextin sulkee omistaja.
   * #225 / L5.6: pysäytetyt lähteet ovat kytkettyinä raitojen tuloihin, kunnes ne päättyvät. Tasosolmut irrotetaan vasta
   * sen jälkeen (tai kun konteksti on suljettu): muuten graafi ei vetäisi lähteitä, eivätkä ne päättyisi WebKitissä.
   */
  dispose() {
    this.release();
    this.slots = [];
    this.disposed = true;
    this.sweep();
  }

  /** #225 / L5.6: raitojen solmut irti ja tilakuuntelija pois (kun päättymistä odottavia lähteitä ei ole). */
  private disconnectGraph() {
    if (this.graphDisconnected) return;
    this.graphDisconnected = true;
    for (const track of BUFFER_TRACKS) {
      this.inputs[track].disconnect();
      this.levels[track].disconnect();
    }
    if (this.stateEvents) (this.context as unknown as EventTarget).removeEventListener('statechange', this.onContextState);
  }

  /**
   * Soittaa kaikki raidat kohdasta at. Jos kohdan pala on valmiina, ääni alkaa START_LEAD_SECONDS:n päästä,
   * muuten heti kun pala on purettu. Palauttaa false, jos kappaletta ei ole ladattu.
   */
  play(at: number = this.offset): boolean {
    if (this.state !== 'valmis' || this.length <= 0) return false;
    this.stopSession();
    const grid = this.grid;
    const start = Math.max(0, Math.min(Math.round(at * this.rate / grid) * grid, this.length - grid));
    this.session = { id: ++this.sessionId, items: [], nextFrame: null, nextTimeline: start, ending: false };
    this.offset = start / this.rate;
    this.timer = this.setIntervalImpl(() => { void this.pump(); }, PUMP_INTERVAL_MS);
    void this.pump();
    return true;
  }

  /** Pysäyttää ja palauttaa kohdan, josta jatko alkaa. */
  pause(): number {
    const position = this.position();
    if (this.session) this.record('tauko', { at: position });
    this.stopSession();
    this.offset = position;
    return position;
  }

  /** Kelaa kohtaan at. Soiva kappale jatkuu uudesta kohdasta, pysäytetty aloittaa siitä. */
  seek(at: number) {
    if (this.session) this.play(at);
    else this.offset = Math.max(0, Math.min(at, Math.max(0, this.duration - 1 / Math.max(1, this.rate))));
    this.record('kelaus', { at });
  }

  /** Loop koko kappaleelle: lopun jälkeen seuraava pala alkaa kohdasta 0 samaan näytekehykseen. */
  setLoop(on: boolean) {
    if (this.looping === on) return;
    this.looping = on;
    const session = this.session;
    if (!session) return;
    if (on) {
      session.ending = false;
      void this.pump();
      return;
    }
    // Pois: alkamattomat loopin alun palat perutaan, jolloin kappale soi loppuun ja pysähtyy.
    const nowFrame = this.context.currentTime * this.context.sampleRate;
    const index = session.items.findIndex((item, i) => i > 0 && item.timelineStart === 0 && item.frame > nowFrame);
    if (index > 0) {
      const cancelled = session.items.splice(index);
      for (const item of cancelled) this.stopItem(item);
      session.nextFrame = cancelled[0].frame;
      session.nextTimeline = this.length;
    }
  }

  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(track: BufferTrack, value: number) {
    const gain = this.levels[track].gain;
    if (typeof gain.setTargetAtTime === 'function') gain.setTargetAtTime(value, this.context.currentTime, LEVEL_TIME_CONSTANT);
    else gain.value = value;
  }

  level(track: BufferTrack): number { return this.levels[track].gain.value; }

  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(contextTime: number = this.context.currentTime): number {
    const session = this.session;
    if (!session || !session.items.length) return this.offset;
    const frame = contextTime * this.context.sampleRate;
    let item = session.items[0];
    for (const candidate of session.items) {
      if (candidate.frame <= frame) item = candidate;
      else break;
    }
    if (frame <= item.frame) return item.timelineStart / this.rate;
    const into = Math.min((frame - item.frame) * this.rate / this.context.sampleRate, item.length);
    return Math.min(item.timelineStart + into, this.length) / this.rate;
  }

  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(performanceNow: number = this.now()): number {
    const stamp = this.context.getOutputTimestamp?.();
    let contextTime: number;
    if (stamp && typeof stamp.contextTime === 'number' && typeof stamp.performanceTime === 'number' && stamp.contextTime > 0)
      contextTime = stamp.contextTime + (performanceNow - stamp.performanceTime) / 1000;
    else contextTime = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0);
    return this.position(Math.min(contextTime, this.context.currentTime));
  }

  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(track: BufferTrack, start: number, length: number): Promise<Float32Array[]> {
    const data = this.data?.[track];
    if (!data) throw new Error('Kappaletta ei ole ladattu');
    const plan = planSegment(data.layout, start, length, this.decoderDelay ?? 0);
    await data.ready?.(planEnd(data.layout, plan.endFrame));
    const buffer = await this.decoder().decodeAudioData(segmentBytes(data.bytes, data.layout, plan).buffer as ArrayBuffer);
    return Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c).slice(plan.skip, plan.skip + length));
  }

  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  private async loadProgressive(urls: Record<BufferTrack, string>, controller: AbortController, started: number): Promise<Record<BufferTrack, TrackData>> {
    const stream = new AbortController();
    this.streamController = stream;
    controller.signal.addEventListener('abort', () => stream.abort(), { once: true });
    const streams: ProgressiveTrack[] = [];
    this.streams = streams;
    const entries = await Promise.all(BUFFER_TRACKS.map(async track => {
      const response = await this.fetchImpl(urls[track], { signal: stream.signal });
      if (!response.ok) throw new Error(`${track}: HTTP ${response.status}`);
      const total = Number(response.headers.get('Content-Length'));
      if (!response.body || !Number.isSafeInteger(total) || total <= 0) {
        const bytes = new Uint8Array(await response.arrayBuffer());
        this.record('ladattu', { track, bytes: bytes.byteLength, kesto: Math.round(this.now() - started), virta: false });
        return [track, { bytes, layout: parseMp3(bytes) }] as const;
      }
      const progressive = new ProgressiveTrack(total, this.now);
      streams.push(progressive);
      void progressive.run(response.body).then(() => {
        if (progressive.done) this.record('ladattu', { track, bytes: total, kesto: Math.round((progressive.doneAt ?? this.now()) - started), virta: true });
      });
      await progressive.waitForBytes(10);
      const need = Math.min(total, headBytesNeeded(progressive.bytes.subarray(0, progressive.received)) ?? total);
      await progressive.waitForBytes(need);
      this.record('ensitavut', { track, kesto: Math.round((progressive.firstByteAt ?? this.now()) - started) });
      let layout = predictCbrLayout(progressive.bytes.subarray(0, Math.max(need, progressive.received)), total);
      if (!layout) {
        // Ei varmaa ennustetta: koko raita ensin (sama kuin ilman virtaa).
        this.record('virta-ei-ennustetta', { track });
        await progressive.waitForBytes(total);
        layout = parseMp3(progressive.bytes);
      }
      progressive.useLayout(layout);
      if (progressive.error) throw progressive.error;
      return [track, { bytes: progressive.bytes, layout, ready: (end: number, signal?: AbortSignal) => progressive.waitForBytes(end, signal), has: (end: number) => progressive.has(end) }] as const;
    }));
    return Object.fromEntries(entries) as Record<BufferTrack, TrackData>;
  }

  private abortStreams() {
    this.streamController?.abort();
    this.streamController = null;
    this.streams = [];
  }

  private setWaiting(waiting: boolean) {
    if (this.waiting === waiting) return;
    this.waiting = waiting;
    this.record(waiting ? 'odottaa-latausta' : 'lataus-ehti');
    this.onWaitingChange?.(waiting);
  }

  /**
   * Käyttöliittymälle (vain luku, ei vaikuta lataukseen tai soittoon): taustalatauksen saapuneet ja kokonaistavut.
   * total = null, jos kaikkien raitojen kokoa ei tunneta; ilman virtaa ja ilman dataa { 0, null, false }.
   */
  get downloadStatus(): { received: number; total: number | null; complete: boolean } {
    if (!this.streams.length) {
      return this.data ? { received: this.compressedBytes, total: this.compressedBytes, complete: true } : { received: 0, total: null, complete: false };
    }
    const known = this.streams.length === BUFFER_TRACKS.length;
    return {
      received: this.streams.reduce((sum, stream) => sum + stream.received, 0),
      total: known ? this.streams.reduce((sum, stream) => sum + stream.total, 0) : null,
      complete: this.streams.every(stream => stream.done) && (known || this.data !== null),
    };
  }

  /** Ladattu osuus (0…1) virtalatauksessa; 1, kun kaikki on ladattu tai virtaa ei käytetä. */
  get downloadProgress(): number {
    if (!this.streams.length) return this.data ? 1 : 0;
    const total = this.streams.reduce((sum, stream) => sum + stream.total, 0);
    return this.streams.reduce((sum, stream) => sum + stream.received, 0) / total;
  }

  /**
   * Mittaa kerran, miten selaimen dekooderi kohdistaa raakakehysten purun aikajanaan (Apple 0, Chromiumin FFmpeg 529
   * näytettä). Kokeillaan ikkunoita ja raitoja, kunnes löytyy ääntä ja bittitarkka vastaavuus. Jos ei löydy, lataus
   * päättyy hallittuun virheeseen eikä viivettä arvata (väärä arvo siirtäisi koko kappaleen).
   */
  private async calibrate(data: Record<BufferTrack, TrackData>, current: () => boolean) {
    const decoder = this.decoder();
    const tried: string[] = [];
    // Ehdokkaat halvimmasta (lyhin alkuosa) kalleimpaan. Lyhyelle raidalle ikkuna kolmanneksen kohdalta.
    const candidates: [BufferTrack, number, number][] = [];
    for (const track of BUFFER_TRACKS) {
      const frames = data[track].layout.frameOffsets.length;
      const windows = CAL_WINDOWS.filter(([, end]) => frames > end + 2);
      if (!windows.length && frames >= 16) { const from = Math.max(4, Math.floor(frames / 3)); windows.push([from, Math.min(frames - 2, from + 60)]); }
      for (const [from, end] of windows) candidates.push([track, from, end]);
    }
    candidates.sort((a, b) => a[2] - b[2]);
    for (const [track, from, end] of candidates) {
      const { bytes, layout } = data[track];
      await data[track].ready?.(layout.frameOffsets[end]);
      if (!current()) return;
      const raw = await decoder.decodeAudioData(segmentBytes(bytes, layout, { firstFrame: from, endFrame: end, skip: 0 }).buffer as ArrayBuffer);
      if (!current()) return;
      if (!hasCalibrationSignal(raw.getChannelData(0))) { tried.push(`${track}@${from}: hiljainen`); continue; }
      const prefix = await decoder.decodeAudioData(bytes.slice(0, layout.frameOffsets[end]).buffer as ArrayBuffer);
      if (!current()) return;
      const delay = findDecoderDelay(prefix.getChannelData(0), raw.getChannelData(0), layout, from);
      if (delay !== null) {
        this.decoderDelay = delay;
        this.record('kalibroitu', { track, kehys: from, dekooderiviive: delay });
        return;
      }
      tried.push(`${track}@${from}: ei bittitarkkaa vastaavuutta`);
    }
    this.record('kalibrointi-epaonnistui', { yritykset: tried });
    throw new CalibrationError('Selaimen MP3-purkua ei voitu kohdistaa aikajanaan');
  }

  private decoder(): Pick<PlayerContext, 'decodeAudioData'> {
    if (this.rate === this.context.sampleRate) return this.context;
    if (this.decoderFor) return this.decoderFor(this.rate);
    return new OfflineAudioContext(1, 1, this.rate);
  }

  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  private get grid(): number {
    const context = Math.round(this.context.sampleRate);
    return this.rate && context !== this.rate ? this.rate / gcd(this.rate, context) : 1;
  }

  private get segmentLength(): number { const grid = this.grid; return Math.floor(Math.round(SEGMENT_SECONDS * this.rate) / grid) * grid; }

  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  private freeSlot(): Slot | null {
    const free = this.slots.filter(slot => slot.users === 0 && !slot.filling);
    const stale = free.find(slot => !slot.ready || slot.gen !== this.gen);
    if (stale) return stale;
    if (free.length && this.slots.length >= POOL_SLOTS) return free.reduce((a, b) => (a.used <= b.used ? a : b));
    if (this.slots.length < POOL_SLOTS) {
      const buffers = {} as Record<BufferTrack, AudioBuffer>;
      for (const track of BUFFER_TRACKS) buffers[track] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
      const slot: Slot = { buffers, gen: -1, start: 0, length: 0, ready: false, filling: false, users: 0, used: 0 };
      this.slots.push(slot);
      this.record('allas', { paikat: this.slots.length, bytes: this.bufferBytes });
      return slot;
    }
    return free.length ? free.reduce((a, b) => (a.used <= b.used ? a : b)) : null;
  }

  /**
   * Pala, joka sisältää aikajanan näytteen start: valmis paikka altaasta, kesken oleva purku samalle kohdalle
   * (ei kahta purkua samasta palasta) tai uusi purku alkaen kohdasta start.
   */
  private obtain(start: number): Promise<Slot | null> {
    const gen = this.gen;
    const hit = this.slots.find(slot => slot.ready && slot.gen === gen && start >= slot.start && start < slot.start + slot.length);
    if (hit) { hit.used = ++this.useCounter; return Promise.resolve(hit); }
    const pending = this.pending.find(p => p.gen === gen && start >= p.start && start < p.start + p.length);
    if (pending) return pending.promise;
    const data = this.data;
    const slot = this.freeSlot();
    if (!slot || !data) return Promise.resolve(null);
    const length = Math.min(this.segmentLength, this.length - start);
    const entry: Pending = { gen, start, length, promise: Promise.resolve(null) };
    entry.promise = this.fill(slot, data, gen, start, length).finally(() => { this.pending = this.pending.filter(p => p !== entry); });
    this.pending.push(entry);
    return entry.promise;
  }

  private async fill(slot: Slot, data: Record<BufferTrack, TrackData>, gen: number, start: number, length: number): Promise<Slot | null> {
    Object.assign(slot, { gen, start, length, ready: false, filling: true });
    const started = this.now();
    try {
      const decoder = this.decoder();
      // Latauksen ensimmäinen pala odottaa tavujaan tässä. Soiva istunto odottaa ne jo ennen paikan varaamista (awaitBytes).
      const missing = this.missingBytes(data, start, length);
      if (missing) {
        try { await missing(); }
        catch (error) { if (gen !== this.gen) { slot.filling = false; slot.gen = -1; return null; } throw error; }
      }
      const decoded = await Promise.all(BUFFER_TRACKS.map(async track => {
        const { bytes, layout } = data[track];
        const plan = planSegment(layout, start, length, this.decoderDelay ?? 0);
        const buffer = await decoder.decodeAudioData(segmentBytes(bytes, layout, plan).buffer as ArrayBuffer);
        return { track, buffer, plan };
      }));
      slot.filling = false;
      if (gen !== this.gen) { slot.gen = -1; return null; }
      for (const { track, buffer, plan } of decoded) {
        const target = slot.buffers[track];
        for (let c = 0; c < target.numberOfChannels; c++) {
          const part = buffer.getChannelData(Math.min(c, buffer.numberOfChannels - 1)).subarray(plan.skip, plan.skip + length);
          target.copyToChannel(part, c, 0);
          if (part.length < length) {
            target.copyToChannel(new Float32Array(length - part.length), c, part.length);
            this.record('pala-lyhyt', { track, start, puuttuu: length - part.length });
          }
          if (length < target.length) target.copyToChannel(new Float32Array(Math.min(TAIL_ZERO_SAMPLES, target.length - length)), c, length);
        }
      }
      slot.ready = true;
      slot.used = ++this.useCounter;
      this.record('pala', { start: start / this.rate, length: length / this.rate, kesto: Math.round(this.now() - started) });
      return slot;
    } catch (error) {
      slot.filling = false;
      slot.gen = -1;
      throw error;
    }
  }

  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  private missingBytes(data: Record<BufferTrack, TrackData>, start: number, length: number): ((signal?: AbortSignal) => Promise<unknown>) | null {
    const ends = BUFFER_TRACKS.map(track =>
      planEnd(data[track].layout, planSegment(data[track].layout, start, length, this.decoderDelay ?? 0).endFrame));
    if (BUFFER_TRACKS.every((track, i) => data[track].has?.(ends[i]) ?? true)) return null;
    return signal => Promise.all(BUFFER_TRACKS.map((track, i) => data[track].ready?.(ends[i], signal)));
  }

  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  private awaitBytes(session: Session, start: number): boolean {
    const data = this.data, gen = this.gen;
    const covers = (p: { gen: number; start: number; length: number }) => p.gen === gen && start >= p.start && start < p.start + p.length;
    if (!data || this.slots.some(slot => slot.ready && covers(slot)) || this.pending.some(covers)) return false;
    const missing = this.missingBytes(data, start, Math.min(this.segmentLength, this.length - start));
    if (!missing) return false;
    const wait = new AbortController();
    session.byteWait = wait;
    this.setWaiting(true);
    missing(wait.signal).then(() => {
      if (this.session !== session) return;
      session.byteWait = undefined;
      session.afterByteWait = true;
      this.setWaiting(false);
      void this.pump();
    }, error => { if (this.session === session) this.fail(error); });
    return true;
  }

  /**
   * Ajastaa istunnon paloja, kunnes ääntä on LOOKAHEAD_SECONDS valmiina. Vain yksi kierros kerrallaan. Hylätyn istunnon
   * (kelaus, tauko, versionvaihto) kesken jäänyt purku ei ajasta mitään, eikä sen virhe pysäytä uutta toistoa.
   */
  private async pump() {
    if (this.pumping) { this.pumpQueued = true; return; }
    const session = this.session;
    if (!session) return;
    // #225 / L5.6: soivan palan ended puuttuu: pala päätetään hallitusti (finished pumppaa tai päättää istunnon).
    if (this.expireMissingEnded(session)) return;
    this.pumping = true;
    try {
      while (!session.ending && !session.byteWait) {
        // Kellon lähtökohta purun odotukselle (clockLag): kontekstin kello ja seinäkello ennen mahdollista purkua.
        const clock0 = this.context.currentTime, wall0 = this.now();
        if (session.nextFrame !== null && session.nextFrame / this.context.sampleRate - this.context.currentTime >= LOOKAHEAD_SECONDS) return;
        let start = session.nextTimeline;
        if (start >= this.length) {
          if (!this.looping) {
            session.ending = true;
            // Loopin alku valmiiksi, jotta loopin kytkeminen aivan lopussa ei jätä purkuaikaista taukoa.
            this.obtain(0).catch(() => this.record('alku-esipurku-virhe'));
            this.endIfFinished(session);
            return;
          }
          start = 0;
        }
        if (this.awaitBytes(session, start)) return;
        const slot = await this.obtain(start);
        if (this.session !== session) return;
        if (!slot) {
          // #225 / L5.6: paikat odottavat pysäytettyjen lähteiden vahvistusta (lyhyt odotus): vapautuminen pumppaa uudelleen.
          const held = [...this.retiring].some(item => item.lease);
          this.record(held ? 'allas-odottaa' : 'allas-taynna');
          this.poolWait = held;
          return;
        }
        // Loop kytkettiin pois purun aikana: loopin alkua ei enää ajasteta.
        if (start === 0 && session.nextTimeline >= this.length && !this.looping) {
          session.ending = true;
          this.endIfFinished(session);
          return;
        }
        if (session.nextFrame === null) {
          const next = this.nextToPrepare(slot, start);
          if (next !== null && !(await this.prepareNext(session, slot, start, next))) return;
        }
        let step = 0;
        if (this.freshClockWait && this.needsFreshClock(session)) {
          const observed = await this.freshClock(session);
          if (observed === null) return;
          step = observed;
        } else if (this.freshClockWait && this.freshNow()) {
          // Tilannekuvakello: havainto on yhä tuore (sama tehtävä), joten myöhästynyt pala saa saman marginaalin.
          step = Math.min(FRESH_CLOCK_MAX_MS / 1000, this.fresh!.step);
        }
        this.schedule(session, slot, start, this.clockLag(clock0, wall0), step);
      }
    } catch (error) {
      if (this.session === session) this.fail(error);
    } finally {
      this.pumping = false;
      if (this.pumpQueued) { this.pumpQueued = false; void this.pump(); }
    }
  }

  /**
   * #225 / L5.2: istunnon ensimmäinen osuus on altaan palan loppu (slot kattaa kohdan start). Jos osuus soi alle
   * PREPARE_SECONDS eikä seuraava pala (kappaleen lopussa loopin alku) ole valmiina, palauttaa sen aikajanakohdan,
   * muuten null. Puuttuvia tavuja ei odoteta: verkko-odotus kulkee awaitBytesin kautta ja näkyy käyttäjälle.
   * Synkroninen, jotta tavallinen aloitus ajastuu samalla kierroksella kuin ennen korjausta.
   */
  private nextToPrepare(slot: Slot, start: number): number | null {
    const end = slot.start + slot.length;
    if ((end - start) / this.rate >= PREPARE_SECONDS) return null;
    let next = end;
    if (next >= this.length) {
      if (!this.looping) return null;
      next = 0;
    }
    const data = this.data, gen = this.gen;
    if (!data) return null;
    const covers = (p: { gen: number; start: number; length: number }) => p.gen === gen && next >= p.start && next < p.start + p.length;
    if (this.slots.some(s => s.ready && covers(s))) return null;
    if (!this.pending.some(covers) && this.missingBytes(data, next, Math.min(this.segmentLength, this.length - next))) return null;
    return next;
  }

  /**
   * Purkaa seuraavan palan ennen istunnon aloitusta, jolloin molemmat ajastetaan samalla kierroksella ja saumat
   * pysyvät palarajoilla. Ensimmäisen palan paikka varataan odotuksen ajaksi, jottei seuraavan palan purku käytä
   * sitä. Palauttaa false, jos istunto vaihtui odotuksen aikana.
   */
  private async prepareNext(session: Session, slot: Slot, start: number, next: number): Promise<boolean> {
    const started = this.now();
    slot.users++;
    try {
      await this.obtain(next);
    } finally {
      slot.users = Math.max(0, slot.users - 1);
    }
    this.record('esivalmistelu', { kohta: start / this.rate, seuraava: next / this.rate, kesto: Math.round(this.now() - started) });
    return this.session === session;
  }

  /**
   * Tarvitaanko tuore kello ennen ajastusta: istunnon ensimmäinen pala (tuore aloitus, L5.2), suoran kellon myöhästynyt
   * pala (L5.2) tai #225 / L5.3: muun kellon jatkopala lähellä saumaa, jos tuoretta havaintoa ei ole. Silloin päätös
   * myöhästymisestä tehdään vasta, kun kello on juuri päivittynyt (vanhentunut tilannekuva näyttäisi ennakkoa, jota ei ole).
   */
  private needsFreshClock(session: Session): boolean {
    if (session.nextFrame === null) return true;
    const rate = this.context.sampleRate;
    const lead = session.nextFrame - Math.ceil(this.context.currentTime * rate);
    if (this.clockKind === 'suora') return lead < this.lateLimit();
    if (lead >= Math.max(NEAR_SEAM_SECONDS * rate, 2 * this.lateLimit())) return false;
    return !this.freshNow();
  }

  /** Onko viimeisin tuoreen kellon havainto yhä voimassa (kello ei ole muuttunut, havainnosta ≤ FRESH_VALID_MS). */
  private freshNow(): boolean {
    const fresh = this.fresh;
    return fresh !== null && this.context.currentTime === fresh.clock && this.now() - fresh.wall <= FRESH_VALID_MS;
  }

  /**
   * #225 / L5.3: kuinka monta kehystä renderöinti voi olla kontekstin kellon lukeman edellä. Pala, jonka ennakko on
   * tätä pienempi, ajastetaan tuoreena aloituksena (ilmoitettu alivuoto). Ks. SNAPSHOT_STEPS.
   */
  private lateLimit(): number {
    if (this.clockKind === 'suora') return Math.max(LATE_FRAMES, (this.clockBurst ?? RENDER_QUANTUM) + 2 * RENDER_QUANTUM);
    const rate = this.context.sampleRate, fresh = this.fresh;
    const valid = fresh !== null && this.context.currentTime === fresh.clock;
    const step = valid && fresh.step > 0 ? fresh.step : DEFAULT_STEP_SECONDS;
    // Vanheneminen: kello päivittyi jossain edellisen luvun ja havainnon välissä, ja graafi on edennyt havainnon jälkeen.
    // Ilman voimassa olevaa havaintoa oletetaan tuoreen kellon odotuksen yläraja.
    const stale = valid ? (fresh.gap + Math.max(0, this.now() - fresh.wall)) / 1000 : FRESH_CLOCK_MAX_MS / 1000;
    return LATE_FRAMES + Math.ceil((SNAPSHOT_STEPS * step + stale) * rate);
  }

  private setClockKind(kind: ClockKind, ms: number, burst: number | null) {
    this.clockKind = kind;
    this.clockBurst = burst;
    this.record('kello', { laji: kind, ms: Math.round(ms * 10) / 10, ...(burst !== null ? { purske: burst } : {}) });
  }

  /**
   * #225 / L5.3: mittaa kerran soittimen elinaikana, muuttuuko kontekstin kello saman tehtävän aikana (suora) vai vain
   * tehtävien välissä (tilannekuva). Ajetaan ensimmäisessä tuoreessa aloituksessa heti, kun kellon on todettu etenevän
   * tehtävien välissä (freshClock), ennen ensimmäistäkään ajastusta: lajia ei tarvitse arvata ensimmäisille saumoille
   * (sovellusvaihdon tai versionvaihdon uusi soitin). Kesto: suora kello noin kaksi purskeväliä (Linux-Chromium
   * ≤ 25 ms), tilannekuva CLOCK_PROBE_MS. Keskeytetyssä kontekstissa koetta ei tehdä (laji jää tuntemattomaksi).
   */
  private probeClock() {
    const state = (this.context as { state?: string }).state;
    if (state !== undefined && state !== 'running') return;
    const rate = this.context.sampleRate, wall = this.now();
    const clock = this.context.currentTime;
    if (this.spinUntilChange(clock, wall, CLOCK_PROBE_MS) !== null) {
      // Purske: ensin käynnissä olevan purskeen loppu (kello paikallaan BURST_GAP_MS), sitten seuraava purske kokonaan.
      // Kahdesta havaitusta suurempi; yksittäinen jakso (128) on alaraja.
      let burst = Math.round((this.settle(wall) - clock) * rate);
      for (let i = 1; i < PROBE_BURSTS; i++) {
        const before = this.context.currentTime;
        if (this.spinUntilChange(before, wall, 3 * CLOCK_PROBE_MS) === null) break;
        burst = Math.max(burst, Math.round((this.settle(wall) - before) * rate));
      }
      this.setClockKind('suora', this.now() - wall, Math.min(MAX_BURST, Math.max(RENDER_QUANTUM, burst)));
      return;
    }
    // Kello eteni juuri tehtävien välissä (kutsuja varmisti), mutta ei saman tehtävän aikana: tilannekuva.
    this.setClockKind('tilannekuva', this.now() - wall, null);
  }

  /** Lukee kelloa synkronisesti, kunnes se poikkeaa arvosta clock (palauttaa uuden arvon) tai aika (ms kokeen alusta) loppuu. */
  private spinUntilChange(clock: number, wall: number, limitMs: number): number | null {
    for (let i = 0; i < 1e7 && this.now() - wall < limitMs; i++) {
      const value = this.context.currentTime;
      if (value !== clock) return value;
    }
    return null;
  }

  /** Lukee kelloa, kunnes se on pysynyt paikallaan BURST_GAP_MS (purske päättyi); palauttaa arvon. */
  private settle(wall: number): number {
    let value = this.context.currentTime, since = this.now();
    for (let i = 0; i < 1e7; i++) {
      const next = this.context.currentTime, now = this.now();
      if (next !== value) { value = next; since = now; }
      else if (now - since >= BURST_GAP_MS) break;
      if (now - wall >= 4 * CLOCK_PROBE_MS) break;
    }
    return value;
  }

  /**
   * #225 / L5.2: odottaa, kunnes kontekstin kello päivittyy (enintään FRESH_CLOCK_MAX_MS), jolloin pääsäikeen kello on
   * tuore juuri ajastushetkellä. Palauttaa havaitun päivitysvälin sekunteina (0, jos kello ei päivittynyt; enintään
   * FRESH_CLOCK_MAX_MS) tai null, jos istunto vaihtui. Väli lisätään aloituksen ennakkoon: äänigraafi voi renderöidä
   * enintään yhden päivitysvälin pääsäikeen kellon edellä (Chromium 128 kehystä ≈ 3 ms, Firefox Linux-CI:ssä 2688).
   */
  private async freshClock(session: Session): Promise<number | null> {
    const step = await this.waitClockChange(session);
    if (step === null) return null;
    if (step > 0 && this.clockKind === null && this.clockProbeEnabled) {
      this.probeClock();
      // Synkroninen koe vanhensi tilannekuvan: odotetaan seuraava päivitys, jotta aloitus tehdään tuoreella kellolla.
      if (this.clockKind === 'tilannekuva') return this.waitClockChange(session).then(next => next === null ? null : Math.min(FRESH_CLOCK_MAX_MS / 1000, next));
    }
    return Math.min(FRESH_CLOCK_MAX_MS / 1000, step);
  }

  /** Odottaa kontekstin kellon päivitystä (enintään FRESH_CLOCK_MAX_MS) ja kirjaa havainnon; palauttaa harppauksen (s). */
  private async waitClockChange(session: Session): Promise<number | null> {
    const clock = this.context.currentTime, wall = this.now();
    let read = wall;
    for (let i = 0; i < 100 && this.context.currentTime === clock && this.now() - wall < FRESH_CLOCK_MAX_MS; i++) {
      read = this.now();
      await this.yieldTask();
      if (this.session !== session) return null;
    }
    if (this.session !== session) return null;
    // #225 / L5.3: havainto myöhästymisrajaa varten (lateLimit). Väli edellisestä muuttumattomasta luvusta on kellon
    // vanhenemisen yläraja: pääsäikeen varaus (kuorma) kasvattaa sitä.
    const now = this.now(), step = Math.max(0, this.context.currentTime - clock);
    this.fresh = { clock: this.context.currentTime, wall: now, gap: step > 0 ? now - read : now - wall, step };
    return step;
  }

  /**
   * #225 / L5.2: kuinka paljon kontekstin kello (pääsäikeen currentTime) jäi seinäkellosta jälkeen purun odotuksen
   * aikana. Firefoxin pääsäikeen kello voi purun jälkeen olla äänigraafia jäljessä kokonaisen kierroksen (Linux-CI:ssä
   * 2688 kehystä): 50 ms:n päähän ajastettu aloitus osui jo renderöityyn kierrokseen ja alkoi 288 kehystä myöhässä
   * (docs/qa/225-l52-saumakorjaus/). Tuore aloitus siirretään tämän verran myöhemmäksi. Chromiumissa ja WebKitissä
   * kello etenee odotuksen ajan, jolloin viive on noin 0.
   */
  private clockLag(clock0: number, wall0: number): number {
    return Math.max(0, (this.now() - wall0) / 1000 - (this.context.currentTime - clock0));
  }

  /**
   * Ajastaa palan kaikki raidat samaan kehykseen. lag on purun aikainen kellon jälki (clockLag) ja step tuoreen kellon
   * havaittu päivitysväli (L5.2); ne siirtävät tuoretta aloitusta myöhemmäksi.
   */
  private schedule(session: Session, slot: Slot, start: number, lag = 0, step = 0) {
    const rate = this.context.sampleRate;
    const offsetInSlot = start - slot.start;
    const length = slot.length - offsetInSlot;
    // Palan kesto kontekstin kehyksinä: kokonaisluku, koska pituus on ruudukossa.
    const span = Math.round(length * rate / this.rate);
    // Lähteet luodaan ennen kellon lukua: myöhästymistarkistuksen ja start()-kutsujen väli on mahdollisimman lyhyt.
    let sources = this.createSources(slot);
    const clock = this.context.currentTime;
    const limit = this.lateLimit(), burstUsed = this.clockKind === 'suora' ? { purske: this.clockBurst } : {};
    // Tuore aloitus: vähintään START_LEAD_SECONDS + päivitysväli (L5.2) ja vähintään myöhästymisraja (L5.3).
    const earliest = (at: number) => Math.ceil((at + lag + Math.max(START_LEAD_SECONDS + step, limit / rate)) * rate);
    let frame = session.nextFrame ?? earliest(clock);
    let fresh = session.nextFrame === null;
    const network = session.afterByteWait === true;
    session.afterByteWait = false;
    if (session.nextFrame !== null && session.nextFrame < Math.ceil(clock * rate) + limit) {
      // Purku tai lataus ei ehtinyt ajoissa: jatketaan tuoreena aloituksena. Aikajana pysyy oikeana (kohta pysähtyy
      // aukon ajaksi). #225 / L5.3: raja on kellon lajin mukainen (lateLimit).
      this.underrun(session.nextFrame, clock, limit, lag + step, { verkko: network, ...burstUsed });
      frame = earliest(clock);
      fresh = true;
    }
    // #225 / L5.3: jatkopalan jokainen raita käynnistetään vain, jos kello on yhä rajan päässä palan alusta (suoran
    // kellon purske voi alkaa kesken start()-kutsujen). Muuten pala ajastetaan tuoreena aloituksena: jo käynnistetyt
    // raidat pysäytetään, ja koska raja kattaa kokonaisen purskeen, ne eivät ole ehtineet soida. Mitään ei toistu, ja
    // raidat pysyvät samassa kehyksessä.
    let skip = 0;
    const stopped = this.startOrRetire(slot, sources, frame, span, offsetInSlot, fresh ? 0 : limit);
    this.learnBurst(clock);
    if (stopped !== null) {
      const guardLead = frame - Math.ceil(this.context.currentTime * rate);
      this.discardSources(slot, sources, stopped);
      // Pysäytyksen jälkeen luettu kello: käynnistetyt raidat ovat voineet soida vain, jos palan alku oli jo käynnissä
      // olevassa renderöintijaksossa (kello edennyt kesken tarkistuksen yli rajan, esim. kaksi pursketa). Silloin uusi
      // aloitus ohittaa sen osuuden, ettei mitään toistu; ohitus ilmoitetaan.
      const after = this.context.currentTime;
      const sounded = stopped > 0 ? Math.max(0, Math.ceil(after * rate) + RENDER_QUANTUM - frame) : 0;
      skip = Math.min(length - this.grid, Math.ceil(sounded * this.rate / rate / this.grid) * this.grid);
      this.underrun(frame, after, limit, lag + step, { verkko: network, ...burstUsed, kilpailu: true, raita: stopped, tarkistusEnnakko: guardLead, ohitettu: skip });
      frame = earliest(this.context.currentTime);
      sources = this.createSources(slot);
      this.startOrRetire(slot, sources, frame, Math.round((length - skip) * rate / this.rate), offsetInSlot + skip, 0);
    }
    const when = frame / rate;
    const spanUsed = Math.round((length - skip) * rate / this.rate);
    const item: Scheduled = { slot, frame, timelineStart: start + skip, length: length - skip, sources, done: false,
      live: new Set(sources), lease: true, endTime: (frame + spanUsed) / rate };
    slot.users++;
    // #225 / L5.6: jokainen lähde irrotetaan vasta omasta ended-tapahtumastaan. Raidan 0 päättyminen päättää palan kuten
    // L5:ssä. Kuuntelijat eivät muuta kääreiden elinkaarta: pala pitää lähteet taulukossa joka tapauksessa (H-GC, L56-4).
    for (const source of sources) source.onended = () => this.sourceEnded(session, item, source);
    session.items.push(item);
    if (session.items.length === 1) {
      this.record('soitto', { when, offset: start / this.rate, contextTime: this.context.currentTime, kellonViive: Math.round((lag + step) * 1000) });
    } else this.record('pala-ajastettu', { when, offset: start / this.rate, pituus: length / this.rate });
    session.nextFrame = frame + spanUsed;
    session.nextTimeline = start + length;
  }

  /**
   * #225 / L5.3: suora kello eteni ajastuksen aikana (kellon luvusta start()-kutsujen jälkeen) enemmän kuin mitattu
   * purske: arvio nostetaan havaittuun (renderöintijaksoon pyöristettynä, enintään MAX_BURST). Raja pysyy mitattuna,
   * vaikka kokeen purskeet olisivat olleet tavallista pienempiä.
   */
  private learnBurst(clock: number) {
    if (this.clockKind !== 'suora' || this.clockBurst === null) return;
    const advance = Math.ceil(Math.round((this.context.currentTime - clock) * this.context.sampleRate) / RENDER_QUANTUM) * RENDER_QUANTUM;
    if (advance <= this.clockBurst) return;
    this.clockBurst = Math.min(MAX_BURST, advance);
    this.record('purske', { purske: this.clockBurst });
  }

  /** Kirjaa alivuodon diagnostiikkaan (kaikki alivuodot) ja ilmoittaa käyttöliittymälle (onUnderrun). */
  private underrun(frame: number, clock: number, limit: number, lag: number, details: Record<string, unknown> & { verkko: boolean }) {
    const rate = this.context.sampleRate;
    const myohassa = Math.round((clock * rate - frame) / rate * 1000);
    this.record('alivuoto', { myohassa, kellonViive: Math.round(lag * 1000),
      ennakko: frame - Math.ceil(clock * rate), kello: this.clockKind ?? 'tuntematon', ...details, raja: limit });
    this.onUnderrun?.({ myohassa, verkko: details.verkko, kilpailu: details.kilpailu === true });
  }

  private createSources(slot: Slot): AudioBufferSourceNode[] {
    const sources: AudioBufferSourceNode[] = [];
    try {
      for (const track of BUFFER_TRACKS) {
        const source = this.context.createBufferSource();
        sources.push(source);
        source.buffer = slot.buffers[track];
        source.connect(this.inputs[track]);
      }
      return sources;
    } catch (error) {
      // #225 / L5.6: osittainen luonti. Yhtään lähdettä ei ole käynnistetty, joten konteksti ei pidä niitä: irrotus riittää.
      for (const source of sources) { try { source.disconnect(); } catch { /* ei kytketty */ } }
      throw error;
    }
  }

  /**
   * #225 / L5.6: startSources, mutta jos start() tai stop() heittää kesken (osittainen alustus), jo käynnistetyt raidat
   * pysäytetään ja jäävät odottamaan päättymistään, ja käynnistämättömät irrotetaan. Virhe välitetään eteenpäin.
   */
  private startOrRetire(slot: Slot, sources: AudioBufferSourceNode[], frame: number, span: number, offsetInSlot: number, guard: number): number | null {
    const started = { count: 0 };
    try {
      return this.startSources(sources, frame, span, offsetInSlot, guard, started);
    } catch (error) {
      this.discardSources(slot, sources, started.count);
      throw error;
    }
  }

  /**
   * Käynnistää raidat kehyksestä frame. guard > 0: ennen jokaista start()-kutsua tarkistetaan, että kello on yhä
   * vähintään guard kehystä palan alun edellä; muuten palautetaan raidan indeksi, jota ei käynnistetty (null: kaikki).
   */
  private startSources(sources: AudioBufferSourceNode[], frame: number, span: number, offsetInSlot: number, guard: number,
    started: { count: number } = { count: 0 }): number | null {
    const rate = this.context.sampleRate;
    for (const [i, source] of sources.entries()) {
      if (guard > 0 && frame - Math.ceil(this.context.currentTime * rate) < guard) return i;
      source.start(frame / rate, offsetInSlot / this.rate);
      started.count = i + 1;
      // Pysäytys täsmälleen palan loppukehykseen: allaspaikka on aina 10 s, joten lyhyemmän palan (kappaleen loppu)
      // perässä olisi edellisen käytön dataa; eri taajuuksilla lähde soittaisi muuten yhden kehyksen yli saumasta.
      source.stop((frame + span) / rate);
    }
    return null;
  }

  /**
   * Hylkää palan lähteet ennen kuin pala on ajastettu (L5.3:n kilpailu tai osittainen alustus). started = käynnistettyjen
   * raitojen määrä (alusta lukien). #225 / L5.6: käynnistetyt pysäytetään ja jäävät kytkettyinä odottamaan ended-tapahtumaa
   * (konteksti pitää käynnistetyn lähteen, kunnes se päättyy); käynnistämättömät irrotetaan heti. Käynnistetyt pitävät
   * allaspaikkaa, kunnes pysäytys on varmasti renderöity.
   */
  private discardSources(slot: Slot, sources: AudioBufferSourceNode[], started: number) {
    const live = sources.slice(0, started);
    for (const source of sources.slice(started)) {
      source.onended = null;
      try { source.disconnect(); } catch { /* ei kytketty */ }
    }
    if (!live.length) return;
    const item: Scheduled = { slot, frame: 0, timelineStart: 0, length: 0, sources: live, done: true, live: new Set(live), lease: true,
      endTime: this.context.currentTime };
    slot.users++;
    for (const source of live) {
      source.onended = () => this.sourceEnded(null, item, source);
      try { source.stop(); } catch { /* jo pysäytetty */ }
    }
    this.retire(item);
  }

  /**
   * #225 / L5.6: pysäyttää palan (tauko, kelaus, loopin poisto, versionvaihto, dispose). Lähteet jäävät kytkettyinä
   * odottamaan omaa ended-tapahtumaansa (WebKit 26.0 ei päätä irrotettua lähdettä), ja allaspaikka pysyy varattuna,
   * kunnes pysäytys on varmasti renderöity. Pala ei enää kuulu istunnolle.
   */
  private stopItem(item: Scheduled) {
    if (item.done) return;
    item.done = true;
    item.endTime = Math.min(item.endTime, this.context.currentTime);
    for (const source of item.live) {
      try { source.stop(); } catch { /* jo pysähtynyt */ }
    }
    this.retire(item);
  }

  /** Raidan 0 ended: pala on soinut loppuun. #225 / L5.6: muut raidat päättyvät samaan kehykseen ja irrotetaan omista ended-tapahtumistaan. */
  private finished(session: Session, item: Scheduled) {
    if (item.done) return;
    item.done = true;
    this.retire(item);
    if (this.session !== session) return;
    // Viimeksi soinut pala jää aikajanan laskentaa varten, vanhemmat poistetaan.
    const index = session.items.indexOf(item);
    if (index > 0) session.items.splice(0, index);
    if (!this.endIfFinished(session)) void this.pump();
  }

  /** #225 / L5.6: lähteen oma ended: irrotus nyt (lähde on päättynyt). Raidan 0 ended päättää soivan palan. */
  private sourceEnded(session: Session | null, item: Scheduled, source: AudioBufferSourceNode) {
    if (!item.live.delete(source)) return;
    source.onended = null;
    try { source.disconnect(); } catch { /* jo irti */ }
    if (!item.live.size) this.releaseLease(item);
    if (!item.done && session && source === item.sources[0]) { this.finished(session, item); return; }
    this.forgetRetired(item);
    this.updateLifecycleTimer();
  }

  /** #225 / L5.6: päättynyt tai pysäytetty pala siirtyy soittimen elinkaaren seurantaan. */
  private retire(item: Scheduled) {
    this.retiring.add(item);
    this.enforceRetireCap();
    this.sweep();
  }

  private contextState(): string {
    return (this.context as { state?: string }).state ?? 'running';
  }

  /**
   * #225 / L5.6: voivatko palan lähteet vielä lukea allaspaikkaa. Ei, jos konteksti ei renderöi (keskeytetty tai
   * suljettu: pysäytys käsitellään ennen seuraavaa renderöintijaksoa) tai jos kontekstin kello on edennyt palan lopusta
   * yli myöhästymisrajan ja yhden jakson (renderöinti on varmasti nähnyt pysäytyksen, ks. lateLimit).
   */
  private renderLeft(item: Scheduled, state: string, now: number): boolean {
    return state !== 'running' || (now - item.endTime) * this.context.sampleRate >= this.lateLimit() + RENDER_QUANTUM;
  }

  private releaseLease(item: Scheduled) {
    if (!item.lease) return;
    item.lease = false;
    item.slot.users = Math.max(0, item.slot.users - 1);
    if (this.poolWait) {
      this.poolWait = false;
      if (this.session) void this.pump();
    }
  }

  /** Valmis pala poistuu seurannasta, kun sekä lähteet että allaspaikan varaus on vapautettu. */
  private forgetRetired(item: Scheduled) {
    if (!item.live.size && !item.lease) this.retiring.delete(item);
  }

  private dropLive(item: Scheduled) {
    for (const source of item.live) {
      source.onended = null;
      try { source.disconnect(); } catch { /* jo irti */ }
    }
    item.live.clear();
  }

  /**
   * #225 / L5.6: elinkaaren tarkistus (oma ajastin, kontekstin tilamuutos, pysäytys). Ei riipu soittoistunnosta.
   * - Allaspaikan varaus vapautuu, kun lähteet eivät enää voi lukea sitä (renderLeft) tai kaikki ovat päättyneet.
   * - Lähde, jonka ended ei tule ENDED_GRACE_SECONDS:n kuluessa kontekstin kellolla, irrotetaan ja puute kirjataan.
   * - Suljettu konteksti on vapauttanut natiivit solmut: seuranta tyhjennetään.
   */
  private sweep() {
    const state = this.contextState(), now = this.context.currentTime, rate = this.context.sampleRate;
    let missing = 0;
    for (const item of [...this.retiring]) {
      if (state === 'closed') { this.dropLive(item); this.releaseLease(item); }
      else {
        if (item.lease && this.renderLeft(item, state, now)) this.releaseLease(item);
        if (item.live.size && state === 'running' && now >= Math.max(item.endTime, item.frame / rate) + ENDED_GRACE_SECONDS) {
          missing += item.live.size;
          this.dropLive(item);
        }
      }
      this.forgetRetired(item);
    }
    if (missing) {
      this.missingEnded += missing;
      this.record('ended-puuttuu', { lahteita: missing });
    }
    this.updateLifecycleTimer();
  }

  /** Ajastin pyörii vain, kun seurattavaa on ja kello voi edetä (keskeytettynä tilamuutos herättää). */
  private updateLifecycleTimer() {
    const want = this.retiring.size > 0 && (!this.stateEvents || this.contextState() === 'running');
    if (want && this.lifeTimer === null) this.lifeTimer = this.setIntervalImpl(() => this.sweep(), LIFECYCLE_INTERVAL_MS);
    else if (!want && this.lifeTimer !== null) { this.clearIntervalImpl(this.lifeTimer); this.lifeTimer = null; }
    if (this.disposed && !this.retiring.size) this.disconnectGraph();
  }

  /**
   * #225 / L5.6: resurssien yläraja. Jos päättymistä odottavia lähteitä on yli MAX_RETIRING_SOURCES (esim. toistuvat
   * kelaukset keskeytetyssä kontekstissa), vanhimmat irrotetaan hallitusti ja kirjataan. Allaspaikan varaus vapautuu silti
   * vasta renderLeftin mukaan.
   */
  private enforceRetireCap() {
    let live = 0;
    for (const item of this.retiring) live += item.live.size;
    for (const item of this.retiring) {
      if (live <= MAX_RETIRING_SOURCES) break;
      if (!item.live.size) continue;
      live -= item.live.size;
      this.forcedRetire += item.live.size;
      this.record('elinkaari-pakotettu', { lahteita: item.live.size });
      this.dropLive(item);
      this.forgetRetired(item);
    }
  }

  /** #225 / L5.6: soivan palan raidan 0 ended ei tullut ajoissa (kontekstin kellolla): pala päätetään hallitusti. */
  private expireMissingEnded(session: Session): boolean {
    if (this.contextState() !== 'running') return false;
    const now = this.context.currentTime;
    const late = session.items.find(item => !item.done && now >= item.endTime + ENDED_GRACE_SECONDS);
    if (!late) return false;
    this.missingEnded++;
    this.record('ended-puuttuu', { lahteita: 1, soiva: true });
    this.finished(session, late);
    return true;
  }

  /**
   * Kappale päättyy, kun viimeinen ajastettu pala on soinut eikä uutta ajasteta. Viimeinen pala voi soida loppuun jo
   * ennen kuin lopetus on päätetty (loop pois aivan lopussa), joten tämä tarkistetaan myös lopetusta päätettäessä.
   */
  private endIfFinished(session: Session): boolean {
    if (this.session !== session || !session.ending || !session.items[session.items.length - 1]?.done) return false;
    this.stopSession();
    this.offset = this.duration;
    this.record('loppu');
    this.onEnded?.();
    return true;
  }

  private stopSession() {
    const session = this.session;
    this.session = null;
    session?.byteWait?.abort();
    this.setWaiting(false);
    if (this.timer !== null) { this.clearIntervalImpl(this.timer); this.timer = null; }
    for (const item of session?.items ?? []) this.stopItem(item);
  }

  private fail(error: unknown) {
    // Kohta säilyy, jotta uusi yritys jatkaa siitä, missä ääni katkesi.
    const at = this.position();
    this.stopSession();
    this.abortStreams();
    this.offset = at;
    this.error = error instanceof Error ? error.message : String(error);
    this.record('virhe', { message: this.error });
    this.setState('virhe');
    this.onError?.(this.error);
  }
}
