import { THREE_NOTE_MOTIF_HZ } from './constants';

/**
 * Nostalgic Woodland Web Audio Synthesizer for Beyond the Iris — The Forgotten Garden.
 * Starts ONLY after user gesture. Releases every node & closes AudioContext cleanly on exit.
 *
 * Signature soundscape:
 * - Soft warm woodland breeze filtering through oak/deodar canopy
 * - Distant morning birdsong (sparrow/cuckoo-soft tonal chirps)
 * - Recurring three-note melody (D5 -> F#5 -> A5): bicycle bell, cottage vinyl record,
 *   forest wind shimmer, and distant final-ridge bell!
 * - Tyre-on-packed-soil roll during the cycling intro fading gently into birds & leaves
 * - Cottage clock tick-tock & vinyl warmth when standing inside
 * - Gentle lake shore lap + water ripple plink
 * - Soft footsteps matching surface (soil / wood inside cottage / rocky ridge)
 */
export class GardenAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private rideRollGain: GainNode | null = null;
  private lakeGain: GainNode | null = null;
  private muted: boolean;
  private initialized = false;
  private birdTimer: number | null = null;
  private tickTimer: number | null = null;
  private recordTimer: number | null = null;
  private nodes: AudioNode[] = [];
  private sources: AudioBufferSourceNode[] = [];
  private oscs: OscillatorNode[] = [];
  private stepAccum = 0;
  private inCottage = false;
  private onRidge = 0;
  private recordPlaying = false;

  constructor(initialMuted = false) {
    this.muted = initialMuted;
  }

  public init(): void {
    if (this.initialized) {
      if (this.ctx?.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AC = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.72;
      master.connect(ctx.destination);
      this.masterGain = master;

      const pinkBuf = this.makePinkNoise(ctx, 5);

      // Gentle canopy breeze
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = pinkBuf;
      windSrc.loop = true;
      const windBp = ctx.createBiquadFilter();
      windBp.type = 'bandpass';
      windBp.frequency.value = 320;
      windBp.Q.value = 1.4;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.09;
      const lfoG = ctx.createGain();
      lfoG.gain.value = 160;
      lfo.connect(lfoG).connect(windBp.frequency);
      lfo.start();
      const windGain = ctx.createGain();
      windGain.gain.value = 0.16;
      windSrc.connect(windBp).connect(windGain).connect(master);
      windSrc.start();
      this.windGain = windGain;
      this.sources.push(windSrc);
      this.oscs.push(lfo);
      this.nodes.push(windBp, windGain, lfoG);

      // Subtle tyre gravel roll (active strictly during opening cycling sequence)
      const rollSrc = ctx.createBufferSource();
      rollSrc.buffer = pinkBuf;
      rollSrc.loop = true;
      const rollBp = ctx.createBiquadFilter();
      rollBp.type = 'bandpass';
      rollBp.frequency.value = 640;
      rollBp.Q.value = 0.9;
      const rollG = ctx.createGain();
      rollG.gain.value = 0.0001;
      rollSrc.connect(rollBp).connect(rollG).connect(master);
      rollSrc.start();
      this.rideRollGain = rollG;
      this.sources.push(rollSrc);
      this.nodes.push(rollBp, rollG);

      // Soft lake shore lapping sound modulated by distance
      const lakeSrc = ctx.createBufferSource();
      lakeSrc.buffer = pinkBuf;
      lakeSrc.loop = true;
      const lakeLp = ctx.createBiquadFilter();
      lakeLp.type = 'lowpass';
      lakeLp.frequency.value = 520;
      const lakeLfo = ctx.createOscillator();
      lakeLfo.frequency.value = 0.24;
      const lakeLfoG = ctx.createGain();
      lakeLfoG.gain.value = 0.07;
      const lakeG = ctx.createGain();
      lakeG.gain.value = 0.0001;
      lakeLfo.connect(lakeLfoG).connect(lakeG.gain);
      lakeLfo.start();
      lakeSrc.connect(lakeLp).connect(lakeG).connect(master);
      lakeSrc.start();
      this.lakeGain = lakeG;
      this.sources.push(lakeSrc);
      this.oscs.push(lakeLfo);
      this.nodes.push(lakeLp, lakeLfoG, lakeG);

      this.scheduleBirdsong();
      this.scheduleClockTick();
      this.initialized = true;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
    } catch {
      // Fail gracefully
    }
  }

  private makePinkNoise(ctx: AudioContext, seconds = 4): AudioBuffer {
    const len = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0; let b1 = 0; let b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      d[i] = (b0 + b1 + b2 + w * 0.025) * 0.5;
    }
    return buf;
  }

  private scheduleBirdsong(): void {
    const chirp = () => {
      this.birdTimer = window.setTimeout(() => {
        if (this.ctx && this.masterGain && !this.muted && !this.inCottage) {
          try {
            const ctx = this.ctx;
            const now = ctx.currentTime;
            const base = 1850 + Math.random() * 1400;
            const notes = Math.random() < 0.45 ? 2 : 1;
            for (let i = 0; i < notes; i++) {
              const t0 = now + i * 0.16;
              const o = ctx.createOscillator();
              o.type = 'sine';
              o.frequency.setValueAtTime(base, t0);
              o.frequency.exponentialRampToValueAtTime(base * (1.18 + Math.random() * 0.15), t0 + 0.08);
              o.frequency.exponentialRampToValueAtTime(base * 0.92, t0 + 0.18);
              const g = ctx.createGain();
              g.gain.setValueAtTime(0.0001, t0);
              g.gain.linearRampToValueAtTime(0.026, t0 + 0.025);
              g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.21);
              o.connect(g).connect(this.masterGain);
              o.start(t0);
              o.stop(t0 + 0.23);
            }
          } catch {}
        }
        chirp();
      }, 3400 + Math.random() * 5200);
    };
    chirp();
  }

  private scheduleClockTick(): void {
    let high = true;
    const loop = () => {
      this.tickTimer = window.setTimeout(() => {
        if (this.ctx && this.masterGain && !this.muted && this.inCottage) {
          try {
            const ctx = this.ctx;
            const now = ctx.currentTime;
            const o = ctx.createOscillator();
            o.type = 'triangle';
            o.frequency.setValueAtTime(high ? 1120 : 880, now);
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(0.04, now + 0.004);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
            o.connect(g).connect(this.masterGain);
            o.start(now);
            o.stop(now + 0.05);
            high = !high;
          } catch {}
        }
        loop();
      }, 1000);
    };
    loop();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.14);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setRideActive(active: boolean): void {
    if (this.ctx && this.rideRollGain) {
      this.rideRollGain.gain.setTargetAtTime(active ? 0.11 : 0.0001, this.ctx.currentTime, active ? 0.25 : 0.7);
    }
  }

  public updateAmbience(inCottage: boolean, nearLake: number, onRidge: number): void {
    this.inCottage = inCottage;
    this.onRidge = onRidge;
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.windGain) {
      const targetWind = inCottage ? 0.045 : 0.14 + onRidge * 0.18;
      this.windGain.gain.setTargetAtTime(targetWind, now, 0.35);
    }
    if (this.lakeGain) {
      this.lakeGain.gain.setTargetAtTime(inCottage ? 0.0001 : 0.0001 + nearLake * 0.12, now, 0.35);
    }
  }

  public tickFootsteps(dt: number, speed: number): void {
    if (speed < 0.35 || !this.ctx || !this.masterGain || this.muted) {
      this.stepAccum = 0;
      return;
    }
    this.stepAccum += dt;
    const stride = speed > 6.5 ? 0.30 : 0.42;
    if (this.stepAccum >= stride) {
      this.stepAccum = 0;
      try {
        const ctx = this.ctx;
        const now = ctx.currentTime;
        const o = ctx.createOscillator();
        o.type = 'sine';
        const base = this.inCottage ? 160 : this.onRidge > 0.5 ? 128 : 96;
        o.frequency.setValueAtTime(base + Math.random() * 24, now);
        o.frequency.exponentialRampToValueAtTime(42, now + 0.07);
        const g = ctx.createGain();
        g.gain.setValueAtTime(this.inCottage ? 0.055 : 0.032, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        o.connect(g).connect(this.masterGain);
        o.start(now);
        o.stop(now + 0.09);
      } catch {}
    }
  }

  /**
   * Recurring three-note motif voiced appropriately per location:
   * - 'bell': sparkling brass bicycle bell overtones
   * - 'record': warm felt-piano/vinyl reprise
   * - 'distant': airy softened ridge bell
   * - 'celesta': quiet crystalline dream chime
   */
  public playThreeNoteMotif(voice: 'bell' | 'record' | 'distant' | 'celesta' = 'celesta'): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.muted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const scale = voice === 'bell' ? 2.0 : voice === 'record' ? 0.5 : 1.0;
    const spacing = voice === 'distant' ? 0.68 : voice === 'record' ? 0.56 : 0.34;
    const peak = voice === 'distant' ? 0.055 : voice === 'bell' ? 0.11 : 0.085;
    const decay = voice === 'distant' ? 2.4 : voice === 'bell' ? 1.55 : 1.85;

    THREE_NOTE_MOTIF_HZ.forEach((f, idx) => {
      try {
        const t0 = now + idx * spacing;
        const o1 = ctx.createOscillator();
        o1.type = voice === 'bell' ? 'sine' : 'triangle';
        o1.frequency.setValueAtTime(f * scale, t0);
        const o2 = ctx.createOscillator();
        o2.type = 'sine';
        o2.frequency.setValueAtTime(f * scale * (voice === 'bell' ? 2.02 : 2.0), t0);

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(voice === 'distant' ? 920 : voice === 'record' ? 1150 : 3200, t0);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

        const g2 = ctx.createGain();
        g2.gain.value = voice === 'bell' ? 0.4 : 0.22;

        o1.connect(lp);
        o2.connect(g2).connect(lp);
        lp.connect(g).connect(this.masterGain!);
        o1.start(t0); o2.start(t0);
        o1.stop(t0 + decay + 0.05); o2.stop(t0 + decay + 0.05);
      } catch {}
    });
  }

  public toggleRecordPlayer(playing: boolean): void {
    this.recordPlaying = playing;
    if (this.recordTimer !== null) {
      window.clearTimeout(this.recordTimer);
      this.recordTimer = null;
    }
    if (!playing) return;
    const playPhrase = () => {
      if (!this.recordPlaying) return;
      this.playThreeNoteMotif('record');
      this.recordTimer = window.setTimeout(playPhrase, 4200);
    };
    playPhrase();
  }

  public playWaterRipple(): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'sine';
      const f = 440 + Math.random() * 140;
      o.frequency.setValueAtTime(f, now);
      o.frequency.exponentialRampToValueAtTime(f * 1.48, now + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.065, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      o.connect(g).connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.4);
    } catch {}
  }

  public playDoorCreak(): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(118, now);
      o.frequency.linearRampToValueAtTime(164, now + 0.32);
      o.frequency.linearRampToValueAtTime(132, now + 0.65);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 340;
      bp.Q.value = 6.0;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.055, now + 0.1);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
      o.connect(bp).connect(g).connect(this.masterGain);
      o.start(now);
      o.stop(now + 0.7);
    } catch {}
  }

  public dispose(): void {
    if (this.birdTimer !== null) window.clearTimeout(this.birdTimer);
    if (this.tickTimer !== null) window.clearTimeout(this.tickTimer);
    if (this.recordTimer !== null) window.clearTimeout(this.recordTimer);
    this.oscs.forEach((o) => { try { o.stop(); o.disconnect(); } catch {} });
    this.sources.forEach((s) => { try { s.stop(); s.disconnect(); } catch {} });
    this.nodes.forEach((n) => { try { n.disconnect(); } catch {} });
    this.oscs = [];
    this.sources = [];
    this.nodes = [];
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.initialized = false;
  }
}
