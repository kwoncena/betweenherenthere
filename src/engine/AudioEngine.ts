/**
 * AUDIO ENGINE — "a hybrid of DJ scratching and ambient mixing".
 *
 * Analogy: imagine three records on three turntables (one per group of chapters).
 * Only the record for the chapter you're in is turned up; moving to a new
 * chapter slowly crossfades to the next record.
 *
 * Your scroll is the DJ's hand:
 *  • still       → the record plays normally, filter fully open
 *  • slow scroll → barely any change
 *  • fast scroll → the record speeds up, the sound gets darker and stutters
 *  • scroll up   → the record plays backwards (a rewind)
 * When you stop, everything eases back to normal.
 *
 * Built with the Web Audio API (no libraries). Browsers only allow sound after
 * a click, which is why the opening screen asks "Enter with sound".
 */
import { tracks, type TrackKey } from '../content/media';
import type { ScrollFrame } from './ScrollEngine';

interface Deck {
  key: TrackKey;
  forward?: AudioBuffer;
  reversed?: AudioBuffer;
  source?: AudioBufferSourceNode;
  playingReversed: boolean;
  /** Our own record of where the "needle" is, in seconds (forward time). */
  position: number;
  gain: GainNode;
  lastSwitch: number;
}

class AudioEngineImpl {
  ctx?: AudioContext;
  private master?: GainNode;
  private filter?: BiquadFilterNode;
  private stutter?: GainNode;
  private stutterDepth?: GainNode;
  private lfo?: OscillatorNode;
  analyser?: AnalyserNode;
  private decks = new Map<TrackKey, Deck>();
  private active: TrackKey = 'emergence';
  private enabled = false;
  private fade = 1;
  private loading?: Promise<void>;
  private analyserData?: Uint8Array;

  get isReady() {
    return !!this.ctx && this.decks.size > 0 && [...this.decks.values()].every((d) => d.forward);
  }

  /** Must be called from a click/tap (browser autoplay rules). */
  async start() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      this.ctx = ctx;

      this.master = ctx.createGain();
      this.master.gain.value = 0;
      this.filter = ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 18000;
      this.filter.Q.value = 0.7;

      // Stutter: a fast wobble in volume that grows with scroll speed ("fragmentation").
      this.stutter = ctx.createGain();
      this.stutter.gain.value = 1;
      this.lfo = ctx.createOscillator();
      this.lfo.type = 'square';
      this.lfo.frequency.value = 11;
      this.stutterDepth = ctx.createGain();
      this.stutterDepth.gain.value = 0;
      this.lfo.connect(this.stutterDepth).connect(this.stutter.gain);
      this.lfo.start();

      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.82;
      this.analyserData = new Uint8Array(this.analyser.fftSize);

      this.filter.connect(this.stutter).connect(this.master).connect(this.analyser).connect(ctx.destination);

      for (const key of Object.keys(tracks) as TrackKey[]) {
        const gain = ctx.createGain();
        gain.gain.value = key === this.active ? 1 : 0;
        gain.connect(this.filter);
        this.decks.set(key, { key, gain, playingReversed: false, position: 0, lastSwitch: 0 });
      }
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.loading ??= this.load();
    await this.loading;
  }

  private async load() {
    const ctx = this.ctx!;
    await Promise.all(
      [...this.decks.values()].map(async (deck) => {
        const res = await fetch(tracks[deck.key].src);
        const forward = await ctx.decodeAudioData(await res.arrayBuffer());
        deck.forward = forward;
        deck.reversed = reverseBuffer(ctx, forward);
        this.play(deck, false);
      }),
    );
  }

  private play(deck: Deck, reversed: boolean) {
    const ctx = this.ctx!;
    const buffer = reversed ? deck.reversed : deck.forward;
    if (!buffer) return;
    const old = deck.source;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(deck.gain);
    const offset = reversed ? buffer.duration - deck.position : deck.position;
    src.start(0, Math.max(0, Math.min(buffer.duration - 0.01, offset)));
    deck.source = src;
    deck.playingReversed = reversed;
    deck.lastSwitch = ctx.currentTime;
    if (old) {
      try {
        old.stop(ctx.currentTime + 0.02);
      } catch {
        /* already stopped */
      }
    }
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    if (!this.ctx || !this.master) return;
    if (on && this.ctx.state === 'suspended') void this.ctx.resume();
    this.master.gain.setTargetAtTime(on ? 0.9 * this.fade : 0, this.ctx.currentTime, 0.4);
  }

  /** Crossfade to the record that belongs to the current chapter. */
  setTrack(key: TrackKey) {
    if (key === this.active || !this.ctx) {
      this.active = key;
      return;
    }
    this.active = key;
    const now = this.ctx.currentTime;
    this.decks.forEach((deck) => deck.gain.gain.setTargetAtTime(deck.key === key ? 1 : 0, now, 0.9));
  }

  /** 0–1 master fade, used by the last chapter so the sound slowly departs. */
  setFade(level: number) {
    if (Math.abs(level - this.fade) < 0.005) return;
    this.fade = level;
    if (this.ctx && this.master && this.enabled) {
      this.master.gain.setTargetAtTime(0.9 * level, this.ctx.currentTime, 0.25);
    }
  }

  /** Called every frame with the visitor's movement. */
  update(frame: ScrollFrame, intensity: number) {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || !this.isReady) return;
    const now = ctx.currentTime;
    const energy = frame.energy * intensity;
    const backwards = frame.velocity < -0.35 && intensity > 0.3;

    this.decks.forEach((deck) => {
      if (!deck.forward || !deck.source) return;
      const rate = 1 + energy * 0.85;
      // Keep our own needle position so we can flip direction seamlessly.
      const d = (frame.dt / 1000) * deck.source.playbackRate.value * (deck.playingReversed ? -1 : 1);
      const dur = deck.forward.duration;
      deck.position = (((deck.position + d) % dur) + dur) % dur;

      if (backwards !== deck.playingReversed && now - deck.lastSwitch > 0.18) this.play(deck, backwards);
      deck.source.playbackRate.setTargetAtTime(rate, now, 0.06);
    });

    this.filter!.frequency.setTargetAtTime(18000 - energy * 16500, now, 0.08);
    this.stutterDepth!.gain.setTargetAtTime(energy > 0.25 ? energy * 0.45 : 0, now, 0.05);
    this.lfo!.frequency.setTargetAtTime(8 + energy * 14, now, 0.1);
  }

  /** Current loudness 0–1, for audio-reactive visuals. */
  level() {
    if (!this.analyser || !this.analyserData || !this.enabled) return 0;
    this.analyser.getByteTimeDomainData(this.analyserData);
    let sum = 0;
    for (let i = 0; i < this.analyserData.length; i++) {
      const v = (this.analyserData[i] - 128) / 128;
      sum += v * v;
    }
    return Math.min(1, Math.sqrt(sum / this.analyserData.length) * 3.2);
  }

  /** Raw waveform samples (0–255), or undefined if sound is off. */
  waveform() {
    if (!this.analyser || !this.analyserData || !this.enabled) return undefined;
    this.analyser.getByteTimeDomainData(this.analyserData);
    return this.analyserData;
  }

  /** Needle position of the active record (seconds) and its length. */
  timecode() {
    const deck = this.decks.get(this.active);
    return { position: deck?.position ?? 0, duration: deck?.forward?.duration ?? 0, title: tracks[this.active].title };
  }
}

function reverseBuffer(ctx: BaseAudioContext, buffer: AudioBuffer) {
  const out = ctx.createBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const src = buffer.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0, n = src.length; i < n; i++) dst[i] = src[n - 1 - i];
  }
  return out;
}

export const AudioEngine = new AudioEngineImpl();
