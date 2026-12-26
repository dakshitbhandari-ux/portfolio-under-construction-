/**
 * Optional broadcast sound effects powered by Web Audio API (zero external audio files).
 * Sound remains strictly disabled until explicitly enabled by the user.
 */
class BroadcastSoundEngine {
  private enabled = false;
  private ctx: AudioContext | null = null;

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next && !this.ctx && typeof window !== 'undefined') {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  private tone(freq: number, endFreq: number, duration: number, type: OscillatorType, gainAmt: number) {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    gain.gain.setValueAtTime(gainAmt, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  public playVote(side: 'orange' | 'blue') {
    if (side === 'orange') {
      this.tone(180, 420, 0.16, 'sawtooth', 0.08);
      window.setTimeout(() => this.tone(440, 620, 0.12, 'triangle', 0.07), 60);
    } else {
      this.tone(220, 520, 0.16, 'triangle', 0.08);
      window.setTimeout(() => this.tone(520, 740, 0.12, 'sine', 0.07), 60);
    }
  }

  public playClick() {
    this.tone(360, 220, 0.05, 'square', 0.03);
  }

  public playChampion() {
    [330, 440, 554.37, 659.25].forEach((f, i) => {
      window.setTimeout(() => this.tone(f, f * 1.02, 0.35, 'triangle', 0.07), i * 110);
    });
  }

  public playUnlock() {
    this.tone(523.25, 783.99, 0.18, 'triangle', 0.06);
    window.setTimeout(() => this.tone(783.99, 1046.5, 0.24, 'sine', 0.06), 100);
  }
}

export const soundEngine = new BroadcastSoundEngine();
