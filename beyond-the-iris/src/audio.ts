/**
 * Procedural Spatial Web Audio Engine for Beyond the Iris.
 * Starts ONLY after user interaction. Zero external audio downloads needed.
 * Fully disposes every node & closes AudioContext on Wake Up.
 */

export class DreamAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private waterfallGain: GainNode | null = null;
  private waterfallPanner: PannerNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private oscillators: OscillatorNode[] = [];
  private sources: AudioBufferSourceNode[] = [];
  private muted = false;
  private initialized = false;
  private whisperTimer: number | null = null;
  private pianoTimer: number | null = null;
  private stepAccum = 0;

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

      this.buildDreamPad(ctx, master);
      this.buildWindLayer(ctx, master);
      this.buildWaterfallSpatial(ctx, master);
      this.scheduleWhispers();
      this.schedulePiano();

      this.initialized = true;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
    } catch {
      // Fail gracefully if Web Audio is blocked/unsupported
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, now, 0.14);
    }
  }

  public fadeToSilence(seconds = 2.4): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, Math.max(0.2, seconds * 0.35));
    } catch {}
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private buildDreamPad(ctx: AudioContext, dest: AudioNode): void {
    // Lush ethereal Dmaj9/Bm9 ambient chord drifting slowly
    const freqs = [110.0, 164.81, 220.0, 277.18, 329.63, 415.3];
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 540;
    lp.Q.value = 1.4;

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain).connect(lp.frequency);
    lfo.start();
    this.oscillators.push(lfo);

    const padGain = ctx.createGain();
    padGain.gain.value = 0.14;
    lp.connect(padGain).connect(dest);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 2.5) * 4.5;
      const g = ctx.createGain();
      g.gain.value = idx < 2 ? 0.24 : 0.095;
      osc.connect(g).connect(lp);
      osc.start();
      this.oscillators.push(osc);
      this.ambientNodes.push(g);
    });
    this.ambientNodes.push(lp, padGain, lfoGain);
  }

  private buildWindLayer(ctx: AudioContext, dest: AudioNode): void {
    const src = ctx.createBufferSource();
    src.buffer = this.createPinkNoiseBuffer(ctx, 5);
    src.loop = true;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 340;
    bp.Q.value = 1.8;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 170;
    lfo.connect(lfoG).connect(bp.frequency);
    lfo.start();
    this.oscillators.push(lfo);

    const gain = ctx.createGain();
    gain.gain.value = 0.2;

    src.connect(bp).connect(gain).connect(dest);
    src.start();
    this.sources.push(src);
    this.ambientNodes.push(bp, gain, lfoG);
  }

  private buildWaterfallSpatial(ctx: AudioContext, dest: AudioNode): void {
    const src = ctx.createBufferSource();
    src.buffer = this.createPinkNoiseBuffer(ctx, 4);
    src.loop = true;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1250;

    const gain = ctx.createGain();
    gain.gain.value = 0.42;

    try {
      const panner = ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 9;
      panner.maxDistance = 68;
      panner.rolloffFactor = 1.25;
      panner.positionX.value = -24;
      panner.positionY.value = 1.5;
      panner.positionZ.value = -50;
      src.connect(lp).connect(gain).connect(panner).connect(dest);
      this.waterfallPanner = panner;
    } catch {
      src.connect(lp).connect(gain).connect(dest);
    }

    src.start();
    this.sources.push(src);
    this.waterfallGain = gain;
    this.ambientNodes.push(lp, gain);
  }

  private scheduleWhispers(): void {
    const loop = () => {
      this.whisperTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) {
          loop();
          return;
        }
        try {
          const ctx = this.ctx;
          const now = ctx.currentTime;
          const src = ctx.createBufferSource();
          src.buffer = this.createPinkNoiseBuffer(ctx, 1.8);
          const f1 = ctx.createBiquadFilter();
          f1.type = 'bandpass';
          f1.frequency.setValueAtTime(520 + Math.random() * 480, now);
          f1.frequency.exponentialRampToValueAtTime(1180 + Math.random() * 620, now + 0.9);
          f1.Q.value = 6.5;

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.06, now + 0.5);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

          const pan = ctx.createStereoPanner?.();
          if (pan) {
            pan.pan.value = Math.random() * 1.6 - 0.8;
            src.connect(f1).connect(g).connect(pan).connect(this.masterGain);
          } else {
            src.connect(f1).connect(g).connect(this.masterGain);
          }
          src.start(now);
          src.stop(now + 1.75);
        } catch {
          // ignore
        }
        loop();
      }, 9000 + Math.random() * 12000);
    };
    loop();
  }

  public updateListener(x: number, y: number, z: number, fx: number, fz: number): void {
    if (!this.ctx || !this.initialized) return;
    const listener = this.ctx.listener;
    try {
      if (listener.positionX) {
        listener.positionX.value = x;
        listener.positionY.value = y;
        listener.positionZ.value = z;
        listener.forwardX.value = fx;
        listener.forwardY.value = 0;
        listener.forwardZ.value = fz;
        listener.upX.value = 0;
        listener.upY.value = 1;
        listener.upZ.value = 0;
      }
      if (this.waterfallPanner && this.waterfallGain) {
        const dist = Math.hypot(x + 24, z + 50);
        const proximity = Math.max(0.06, Math.min(0.65, 1 - dist / 64));
        this.waterfallGain.gain.setTargetAtTime(proximity, this.ctx.currentTime, 0.2);
      }
    } catch {
      // ignore unsupported spatial listener props
    }
  }

  public tickFootsteps(dt: number, speed: number, grounded: boolean): void {
    if (!grounded || speed < 0.7 || !this.ctx || !this.masterGain || this.muted) {
      this.stepAccum = 0;
      return;
    }
    const stride = speed > 8 ? 0.34 : 0.48;
    this.stepAccum += dt;
    if (this.stepAccum >= stride) {
      this.stepAccum = 0;
      this.playFootstep();
    }
  }

  private playFootstep(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(105 + Math.random() * 28, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.08);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.045, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch {}
  }

  public playPortalWhoosh(reverse = false): void {
    this.init();
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const dur = reverse ? 1.8 : 3.2;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      if (!reverse) {
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + dur * 0.78);
        osc.frequency.exponentialRampToValueAtTime(88, now + dur);
      } else {
        osc.frequency.setValueAtTime(48, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + dur);
      }
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.32, now + dur * 0.3);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g).connect(this.masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.05);

      const sweep = ctx.createBufferSource();
      sweep.buffer = this.createPinkNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3;
      bp.frequency.setValueAtTime(reverse ? 1800 : 180, now);
      bp.frequency.exponentialRampToValueAtTime(reverse ? 240 : 2100, now + dur * 0.85);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.38, now + dur * 0.45);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      sweep.connect(bp).connect(ng).connect(this.masterGain);
      sweep.start(now);
      sweep.stop(now + dur + 0.05);
    } catch {}
  }

  public playChime(notes: number[] = [523.25, 659.25, 783.99, 1046.5]): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    try {
      const ctx = this.ctx;
      const base = ctx.currentTime;
      notes.forEach((f, idx) => {
        const t = base + idx * 0.085;
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.09, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        osc.connect(g).connect(this.masterGain!);
        osc.start(t);
        osc.stop(t + 0.95);
      });
    } catch {}
  }

  public playFragmentUnlock(): void {
    this.playChime([392.0, 493.88, 587.33, 783.99, 987.77, 1174.66]);
  }

  public playWishRise(): void {
    this.playChime([329.63, 440.0, 554.37, 659.25, 880.0]);
  }

  public playLumiChime(): void {
    this.playChime([783.99, 1046.5, 1318.5]);
  }

  public playEventCue(kind: string): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (kind === 'the-eclipse' || kind === 'sleeping-giant') {
      this.playPortalWhoosh(false);
    } else if (kind === 'meteor-shower' || kind === 'cosmic-bloom') {
      this.playChime([523.25, 659.25, 783.99, 1174.66]);
    } else if (kind === 'frozen-time') {
      this.playChime([659.25, 493.88, 392.0]);
    }
  }

  public setParallelMode(otherSide: boolean): void {
    if (!this.ctx) return;
    const targetDetune = otherSide ? -280 : 0;
    const now = this.ctx.currentTime;
    this.oscillators.forEach((o, i) => {
      try {
        o.detune.setTargetAtTime(targetDetune + (i - 2.5) * (otherSide ? -6 : 4.5), now, 0.65);
      } catch {}
    });
  }

  private rideGain: GainNode | null = null;
  private rideSrc: AudioBufferSourceNode | null = null;

  public setRideActive(active: boolean): void {
    if (!active) {
      if (this.rideGain && this.ctx) {
        try { this.rideGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.45); } catch {}
      }
      return;
    }
    if (!this.ctx || !this.masterGain) return;
    if (!this.rideSrc) {
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = this.createPinkNoiseBuffer(this.ctx, 3);
        src.loop = true;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 820;
        bp.Q.value = 1.1;
        const g = this.ctx.createGain();
        g.gain.value = 0.0001;
        src.connect(bp).connect(g).connect(this.masterGain);
        src.start();
        this.sources.push(src);
        this.ambientNodes.push(bp, g);
        this.rideSrc = src;
        this.rideGain = g;
      } catch {}
    }
    if (this.rideGain && this.ctx && !this.muted) {
      try { this.rideGain.gain.setTargetAtTime(0.11, this.ctx.currentTime, 0.35); } catch {}
    }
  }

  public setUnderwaterFilter(under: boolean): void {
    this.ambientNodes.forEach((n) => {
      if (n instanceof BiquadFilterNode && n.type === 'lowpass' && this.ctx) {
        try {
          n.frequency.setTargetAtTime(under ? 260 : 540, this.ctx.currentTime, 0.35);
        } catch {}
      }
    });
  }

  private schedulePiano(): void {
    // Soft atmospheric felt-piano notes floating gently across Dmaj9 / Bm9 / F#m9
    const scale = [220.0, 277.18, 329.63, 369.99, 440.0, 493.88, 554.37, 659.25];
    const loop = () => {
      this.pianoTimer = window.setTimeout(() => {
        if (!this.ctx || !this.masterGain || this.muted) { loop(); return; }
        try {
          const ctx = this.ctx;
          const now = ctx.currentTime;
          const count = Math.random() < 0.35 ? 2 : 1;
          for (let k = 0; k < count; k++) {
            const f = scale[Math.floor(Math.random() * scale.length)];
            const t0 = now + k * 0.42;
            const osc = ctx.createOscillator();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, t0);
            const sub = ctx.createOscillator();
            sub.type = 'sine';
            sub.frequency.setValueAtTime(f * 0.5, t0);
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1150, t0);
            lp.frequency.exponentialRampToValueAtTime(320, t0 + 3.8);
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(0.055, t0 + 0.04);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.4);
            osc.connect(lp); sub.connect(lp); lp.connect(g).connect(this.masterGain);
            osc.start(t0); sub.start(t0);
            osc.stop(t0 + 4.5); sub.stop(t0 + 4.5);
          }
        } catch {}
        loop();
      }, 4200 + Math.random() * 4800);
    };
    loop();
  }

  public dispose(): void {
    if (this.whisperTimer !== null) {
      window.clearTimeout(this.whisperTimer);
      this.whisperTimer = null;
    }
    if (this.pianoTimer !== null) {
      window.clearTimeout(this.pianoTimer);
      this.pianoTimer = null;
    }
    this.oscillators.forEach((o) => {
      try {
        o.stop();
        o.disconnect();
      } catch {}
    });
    this.sources.forEach((s) => {
      try {
        s.stop();
        s.disconnect();
      } catch {}
    });
    this.ambientNodes.forEach((n) => {
      try {
        n.disconnect();
      } catch {}
    });
    this.oscillators = [];
    this.sources = [];
    this.ambientNodes = [];
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.initialized = false;
  }
}
