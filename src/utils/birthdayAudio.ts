import { MUSIC_FILE } from '../config/birthdayConfig';

/**
 * Dual-mode audio controller:
 * - If MUSIC_FILE in birthdayConfig.ts is set, plays that MP3 seamlessly in a loop.
 * - Otherwise, plays a gentle, dreamy music-box rendition of "Happy Birthday"
 *   synthesized live via Web Audio API (no external URLs, zero broken audio).
 */

type NoteEvent = {
  freq: number;
  bass?: number;
  beats: number;
};

// Gentle C-major / F-major lullaby arrangement of "Happy Birthday"
const N = {
  REST: 0,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

const MELODY: NoteEvent[] = [
  // Happy birthday to you
  { freq: N.C4, beats: 0.75 },
  { freq: N.C4, beats: 0.25 },
  { freq: N.D4, bass: N.F4 * 0.5, beats: 1 },
  { freq: N.C4, beats: 1 },
  { freq: N.F4, bass: N.A3, beats: 1 },
  { freq: N.E4, bass: N.C4 * 0.5, beats: 2 },
  // Happy birthday to you
  { freq: N.C4, beats: 0.75 },
  { freq: N.C4, beats: 0.25 },
  { freq: N.D4, bass: N.G3, beats: 1 },
  { freq: N.C4, beats: 1 },
  { freq: N.G4, bass: N.Bb3, beats: 1 },
  { freq: N.F4, bass: N.A3, beats: 2 },
  // Happy birthday dear Anushka
  { freq: N.C4, beats: 0.75 },
  { freq: N.C4, beats: 0.25 },
  { freq: N.C5, bass: N.F4 * 0.5, beats: 1 },
  { freq: N.A4, beats: 1 },
  { freq: N.F4, bass: N.Bb3, beats: 1 },
  { freq: N.E4, beats: 1 },
  { freq: N.D4, bass: N.Bb3, beats: 1.5 },
  { freq: N.REST, beats: 0.5 },
  // Happy birthday to you
  { freq: N.Bb4, beats: 0.75 },
  { freq: N.Bb4, beats: 0.25 },
  { freq: N.A4, bass: N.F4 * 0.5, beats: 1 },
  { freq: N.F4, beats: 1 },
  { freq: N.G4, bass: N.C4 * 0.5, beats: 1 },
  { freq: N.F4, bass: N.F4 * 0.5, beats: 2.5 },
  { freq: N.REST, beats: 1.5 },
];

const BEAT_SECONDS = 0.48; // calm, dreamy tempo

class BirthdayAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private noteIndex = 0;
  private isPlaying = false;
  private htmlAudio: HTMLAudioElement | null = null;
  private useCustomFile = Boolean(MUSIC_FILE.trim());

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playChime(freq: number, duration: number, volume = 0.35, isBass = false) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || freq <= 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = isBass ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box bell shimmer one octave up
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value = isBass ? 0.04 : 0.14;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + (isBass ? 0.05 : 0.018));
    env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(env);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(env);
    env.connect(master);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return;
    const note = MELODY[this.noteIndex];
    const duration = note.beats * BEAT_SECONDS;

    if (note.freq > 0) {
      this.playChime(note.freq, Math.max(duration * 1.45, 0.75), 0.34, false);
    }
    if (note.bass && note.bass > 0) {
      this.playChime(note.bass, duration * 2.1, 0.18, true);
    }

    this.noteIndex = (this.noteIndex + 1) % MELODY.length;
    this.timerId = window.setTimeout(() => this.scheduleNextNote(), duration * 1000);
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying) return true;

    if (this.useCustomFile && MUSIC_FILE.trim()) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(MUSIC_FILE.trim());
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.55;
        }
        await this.htmlAudio.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Gracefully fall back to built-in music box if custom file is missing or blocked
        this.useCustomFile = false;
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  // Soft celebratory sparkle chord when opening gift or blowing out all candles
  public playSparkleChord(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [N.F4, N.A4, N.C5, N.F5, N.A4 * 2];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playChime(freq, 1.4, 0.16, false);
      }, idx * 75);
    });
  }

  // Soft airy puff sound when blowing out a candle
  public playBlowPuff(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.22);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.22);
    filter.Q.value = 1.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.28, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.23);
  }
}

export const birthdayAudio = new BirthdayAudioManager();
