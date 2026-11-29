/** D2:n yhteiset toistotyypit ja AudioContextin luonti. */
export type BufferTrack = 'backing' | 'guitar' | 'vocals';
export const BUFFER_TRACKS: readonly BufferTrack[] = ['backing', 'guitar', 'vocals'];
/** Lähteet ajastetaan tämän verran kontekstin kellon edelle, jotta kaikki kolme ehtivät samaan hetkeen. */
export const START_LEAD_SECONDS = 0.05;
/** Tason muutoksen aikavakio (s): ei naksahdusta kytkennässä eikä äänenvoimakkuuden muutoksessa. */
export const LEVEL_TIME_CONSTANT = 0.005;

export type BufferPlayerState = 'tyhja' | 'ladataan' | 'puretaan' | 'valmis' | 'virhe';
export type LoadResult = 'valmis' | 'peruttu' | 'virhe';
export interface BufferPlayerEvent { kind: string; ms: number; [key: string]: unknown }

/** AudioContextin osa, jota soitin käyttää (testattavissa ilman selainta). */
export interface PlayerContext {
  readonly currentTime: number;
  readonly destination: AudioNode;
  readonly outputLatency?: number;
  readonly baseLatency?: number;
  createGain(): GainNode;
  createBufferSource(): AudioBufferSourceNode;
  decodeAudioData(data: ArrayBuffer): Promise<AudioBuffer>;
  getOutputTimestamp?(): AudioTimestamp;
}

/** Toistoon tarkoitettu AudioContext. iOS:n Web Audio noudattaa muuten äänetön-kytkintä (istunto 'ambient'). */
export function createPlaybackContext(options?: AudioContextOptions): AudioContext {
  const session = (globalThis.navigator as { audioSession?: { type: string } } | undefined)?.audioSession;
  if (session && session.type !== 'playback') session.type = 'playback';
  const Context = globalThis.AudioContext ?? (globalThis as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Context) throw new Error('Web Audio API puuttuu');
  if (options) {
    // Pyydetty taajuus (D2) ei ole pakollinen: jos selain ei tue sitä, soitin käyttää laitteen taajuutta.
    try { return new Context(options); } catch { /* oletuskonteksti alla */ }
  }
  return new Context();
}
