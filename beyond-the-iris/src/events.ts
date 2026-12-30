import type { DreamEventId } from './types';

/**
 * Rare Dynamic World Event Scheduler — Beyond the Iris V4
 * Runs 8 atmospheric world events with cooldowns & priority so major events never clash.
 */

export interface ActiveEventSnapshot {
  id: DreamEventId | null;
  progress: number; // 0..1
  label: string;
}

const EVENT_LABELS: Record<DreamEventId, string> = {
  'celestial-migration': 'Celestial Migration',
  'meteor-shower': 'Meteor Shower',
  'gravity-reversal': 'Gravity Reversal',
  'the-eclipse': 'The Eclipse',
  'frozen-time': 'Frozen Time',
  'memory-rain': 'Memory Rain',
  'sleeping-giant': 'The Sleeping Giant Stirs',
  'cosmic-bloom': 'Cosmic Bloom',
};

const EVENT_DURATIONS: Record<DreamEventId, number> = {
  'celestial-migration': 16,
  'meteor-shower': 12,
  'gravity-reversal': 9,
  'the-eclipse': 14,
  'frozen-time': 8,
  'memory-rain': 12,
  'sleeping-giant': 11,
  'cosmic-bloom': 10,
};

const ALL_EVENTS: DreamEventId[] = Object.keys(EVENT_LABELS) as DreamEventId[];

export class DreamEventManager {
  private activeId: DreamEventId | null = null;
  private elapsed = 0;
  private cooldown = 26;
  private lastId: DreamEventId | null = null;
  private reducedMotion: boolean;
  private onAnnounce?: (id: DreamEventId, label: string) => void;

  constructor(reducedMotion: boolean, onAnnounce?: (id: DreamEventId, label: string) => void) {
    this.reducedMotion = reducedMotion;
    this.onAnnounce = onAnnounce;
  }

  public trigger(id: DreamEventId): void {
    this.activeId = id;
    this.elapsed = 0;
    this.lastId = id;
    this.cooldown = 36 + Math.random() * 24;
    this.onAnnounce?.(id, EVENT_LABELS[id]);
  }

  public tick(dt: number): ActiveEventSnapshot {
    if (this.reducedMotion && !this.activeId) {
      return { id: null, progress: 0, label: '' };
    }
    if (this.activeId) {
      const dur = EVENT_DURATIONS[this.activeId];
      this.elapsed += dt;
      if (this.elapsed >= dur) {
        this.activeId = null;
        this.elapsed = 0;
        return { id: null, progress: 0, label: '' };
      }
      return {
        id: this.activeId,
        progress: Math.max(0, Math.min(1, this.elapsed / dur)),
        label: EVENT_LABELS[this.activeId],
      };
    }

    this.cooldown -= dt;
    if (this.cooldown <= 0 && !this.reducedMotion) {
      const pool = ALL_EVENTS.filter((e) => e !== this.lastId);
      const next = pool[Math.floor(Math.random() * pool.length)];
      this.trigger(next);
    }
    return { id: null, progress: 0, label: '' };
  }

  public getCurrent(): ActiveEventSnapshot {
    if (!this.activeId) return { id: null, progress: 0, label: '' };
    return {
      id: this.activeId,
      progress: Math.max(0, Math.min(1, this.elapsed / EVENT_DURATIONS[this.activeId])),
      label: EVENT_LABELS[this.activeId],
    };
  }
}
