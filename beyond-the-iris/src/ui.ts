import { FRAGMENT_CLUES, FRAGMENT_IDS } from './storage';
import type {
  Interactable,
  IslandDef,
  PortfolioConfig,
  PortfolioProject,
  QualityPreset,
} from './types';

function esc(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SVG_VOL_ON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
const SVG_VOL_OFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
const SVG_MAP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`;
const SVG_SLIDERS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#080F21"/><circle cx="15" cy="17" r="2.2" fill="#080F21"/></svg>`;
const SVG_WAKE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`;

function renderIrisRingSvg(count: number): string {
  const segs = 5;
  const r = 8.5;
  const circ = 2 * Math.PI * r;
  const segLen = circ / segs;
  const gap = 2.6;
  const arcs = Array.from({ length: segs }, (_, i) => {
    const active = i < count;
    const offset = -i * segLen;
    return `<circle cx="12" cy="12" r="${r}" fill="none" stroke="${active ? '#78DCE8' : 'rgba(228,245,255,0.22)'}" stroke-width="${active ? '2.2' : '1.4'}" stroke-dasharray="${(segLen - gap).toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" stroke-linecap="round"/>`;
  }).join('');
  return `<svg class="bti-iris-ring" viewBox="0 0 24 24" aria-hidden="true">${arcs}<circle cx="12" cy="12" r="2.2" fill="${count >= segs ? '#FFE6A3' : '#E4F5FF'}"/></svg>`;
}

export interface DreamUICallbacks {
  onWakeUp: () => void;
  onToggleMute: () => void;
  onSetQuality: (q: QualityPreset) => void;
  onResetProgress: () => void;
  onInteract: () => void;
  onWishAction: (mode: 'mailto' | 'copy', name: string, msg: string) => void;
  onModalToggle: (open: boolean) => void;
  onRequestLook: () => void;
}

export class DreamUI {
  public el: HTMLDivElement;
  public canvas: HTMLCanvasElement;
  public curtain: HTMLDivElement;
  public lookHint: HTMLButtonElement;
  public touchLayer: HTMLDivElement;
  public joystick: HTMLDivElement;
  public joystickKnob: HTMLDivElement;

  private hudTop: HTMLDivElement;
  private reticle: HTMLDivElement;
  private promptBtn: HTMLButtonElement;
  private promptText: HTMLSpanElement;
  private controlsHint: HTMLDivElement;
  private zoneLabel: HTMLDivElement;
  private zoneTitle: HTMLDivElement;
  private zoneSub: HTMLDivElement;
  private toastEl: HTMLDivElement;
  private muteBtn: HTMLButtonElement;
  private fragBtn: HTMLButtonElement;
  private settingsEl: HTMLDivElement;
  private mapEl: HTMLDivElement;
  private mapPlayer: SVGCircleElement;
  private mapCone: SVGPathElement;
  private mapFragsGroup: SVGGElement;
  private modalWrap: HTMLDivElement;
  private modalBody: HTMLDivElement;
  private arrivalLayer: HTMLDivElement;
  private arrivalText: HTMLDivElement;
  private arrivalCanvas: HTMLCanvasElement;

  private toastTimer: number | null = null;
  private zoneTimer: number | null = null;
  private arrivalRaf = 0;
  private lastZoneId = '';
  private modalOpen = false;
  private isTouch = false;
  private assetBase: string;
  private currentQuality: QualityPreset;
  private currentMuted: boolean;
  private callbacks: DreamUICallbacks;

  constructor(
    container: HTMLElement,
    islands: IslandDef[],
    quality: QualityPreset,
    muted: boolean,
    fragmentCount: number,
    assetBase: string,
    callbacks: DreamUICallbacks
  ) {
    this.callbacks = callbacks;
    this.assetBase = assetBase;
    this.currentQuality = quality;
    this.currentMuted = muted;
    this.isTouch = (window.matchMedia?.('(pointer: coarse)').matches ?? false) || window.innerWidth <= 768;

    const el = document.createElement('div');
    el.className = 'bti-root';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Beyond the Iris — 3D Dream World');

    const mapNodes = islands.filter((isl) => ['origin', 'archive', 'workshop', 'wishing-well', 'unknown', 'hidden-grotto'].includes(isl.id));

    el.innerHTML = `
      <canvas class="bti-canvas"></canvas>
      <div class="bti-grain" aria-hidden="true"></div>
      <div class="bti-vignette" aria-hidden="true"></div>
      <div class="bti-top-scrim" aria-hidden="true"></div>

      <div class="bti-arrival" aria-hidden="true" hidden>
        <div class="bti-arrival__text"></div>
        <canvas class="bti-arrival__canvas"></canvas>
      </div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--icon" data-act="mute" title="${muted ? 'Unmute Audio' : 'Mute Audio'}" aria-label="${muted ? 'Unmute audio' : 'Mute audio'}">${muted ? SVG_VOL_OFF : SVG_VOL_ON}</button>
          <button type="button" class="bti-pill bti-pill--iris" data-act="fragments" title="Iris Fragments" aria-label="Iris fragments collected (${fragmentCount} of ${FRAGMENT_IDS.length})">
            ${renderIrisRingSvg(fragmentCount)}
            <span class="bti-frag-count">${fragmentCount}/${FRAGMENT_IDS.length}</span>
          </button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map (M)" aria-label="Toggle celestial constellation map">${SVG_MAP}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="settings" title="Atmosphere Settings" aria-label="Open dream world settings">${SVG_SLIDERS}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">
            <span>Wake Up</span>
            ${SVG_WAKE}
          </button>
        </div>
      </div>

      <div class="bti-settings" hidden>
        <div class="bti-settings__title">Atmosphere</div>
        <div class="bti-settings__row">
          <span>Graphics</span>
          <div class="bti-seg">
            <button type="button" data-q="low" class="${quality === 'low' ? 'is-on' : ''}">Low</button>
            <button type="button" data-q="medium" class="${quality === 'medium' ? 'is-on' : ''}">Med</button>
            <button type="button" data-q="high" class="${quality === 'high' ? 'is-on' : ''}">High</button>
          </div>
        </div>
        <div class="bti-settings__row">
          <span>Sound</span>
          <button type="button" class="bti-settings__toggle" data-act="mute-mirror">${muted ? 'Muted' : 'Enabled'}</button>
        </div>
        <button type="button" class="bti-settings__reset" data-act="reset-prog">Reset Fragment Progress</button>
      </div>

      <div class="bti-zone-label">
        <div class="bti-zone-label__title"></div>
        <div class="bti-zone-label__sub"></div>
      </div>

      <div class="bti-reticle"></div>
      <button type="button" class="bti-prompt" hidden>
        <kbd>E</kbd><span class="bti-prompt__text"></span>
      </button>

      <div class="bti-controls-hint">
        <span><strong>WASD</strong> Move</span>
        <span><strong>Drag</strong> Look</span>
        <span><strong>Space</strong> Jump</span>
        <span><strong>Shift</strong> Run</span>
        <span><strong>E</strong> Interact</span>
        <span><strong>M</strong> Map</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Celestial Chart</span><span>N</span></div>
        <svg viewBox="-68 -132 142 162" width="100%" height="202">
          <g stroke="rgba(228,245,255,0.22)" stroke-width="0.9" stroke-dasharray="1.8 2.4">
            <line x1="0" y1="0" x2="-42" y2="-24"/>
            <line x1="0" y1="0" x2="40" y2="-22"/>
            <line x1="0" y1="0" x2="0" y2="-56"/>
            <line x1="0" y1="-56" x2="0" y2="-108"/>
            <line x1="0" y1="0" x2="-24" y2="-57.5"/>
          </g>
          ${mapNodes
            .map(
              (isl) => `
            <circle cx="${isl.x}" cy="${isl.z}" r="${isl.id === 'hidden-grotto' ? 2.4 : 4.2}" fill="#080F21" stroke="${isl.color}" stroke-width="1.2"/>
            <circle cx="${isl.x}" cy="${isl.z}" r="1.4" fill="#E4F5FF"/>
            ${isl.id !== 'hidden-grotto' ? `<text x="${isl.x}" y="${isl.z + 11.5}" fill="rgba(228,245,255,0.78)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${esc(isl.label.replace('The ', ''))}</text>` : ''}
          `
            )
            .join('')}
          <g class="bti-map-frags"></g>
          <path class="bti-map-cone" fill="rgba(120,220,232,0.34)" d=""/>
          <circle class="bti-map-player" cx="0" cy="16" r="3.1" fill="#FFE6A3" stroke="#E4F5FF" stroke-width="1.1"/>
        </svg>
      </div>

      <div class="bti-touch" ${this.isTouch ? '' : 'hidden'}>
        <div class="bti-joystick"><div class="bti-joystick__knob"></div></div>
        <div class="bti-touch-actions">
          <button type="button" class="bti-touch-btn bti-touch-btn--act" data-touch="interact">Use</button>
          <button type="button" class="bti-touch-btn" data-touch="jump">Jump</button>
          <button type="button" class="bti-touch-btn" data-touch="sprint">Run</button>
        </div>
      </div>

      <div class="bti-modal-wrap" hidden role="dialog" aria-modal="true">
        <div class="bti-modal">
          <button type="button" class="bti-modal__close" aria-label="Close overlay">${SVG_WAKE}</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `;

    container.appendChild(el);
    this.el = el;
    this.canvas = el.querySelector('.bti-canvas')!;
    this.curtain = el.querySelector('.bti-curtain')!;
    this.hudTop = el.querySelector('.bti-hud-top')!;
    this.reticle = el.querySelector('.bti-reticle')!;
    this.promptBtn = el.querySelector('.bti-prompt')!;
    this.promptText = el.querySelector('.bti-prompt__text')!;
    this.controlsHint = el.querySelector('.bti-controls-hint')!;
    this.lookHint = document.createElement('button'); // retained dummy ref for compat
    this.lookHint.hidden = true;
    this.zoneLabel = el.querySelector('.bti-zone-label')!;
    this.zoneTitle = el.querySelector('.bti-zone-label__title')!;
    this.zoneSub = el.querySelector('.bti-zone-label__sub')!;
    this.toastEl = el.querySelector('.bti-toast')!;
    this.muteBtn = el.querySelector('[data-act="mute"]')!;
    this.fragBtn = el.querySelector('[data-act="fragments"]')!;
    this.settingsEl = el.querySelector('.bti-settings')!;
    this.mapEl = el.querySelector('.bti-map')!;
    this.mapPlayer = el.querySelector('.bti-map-player')!;
    this.mapCone = el.querySelector('.bti-map-cone')!;
    this.mapFragsGroup = el.querySelector('.bti-map-frags')!;
    this.touchLayer = el.querySelector('.bti-touch')!;
    this.joystick = el.querySelector('.bti-joystick')!;
    this.joystickKnob = el.querySelector('.bti-joystick__knob')!;
    this.modalWrap = el.querySelector('.bti-modal-wrap')!;
    this.modalBody = el.querySelector('.bti-modal__body')!;
    this.arrivalLayer = el.querySelector('.bti-arrival')!;
    this.arrivalText = el.querySelector('.bti-arrival__text')!;
    this.arrivalCanvas = el.querySelector('.bti-arrival__canvas')!;

    el.querySelector('[data-act="wake"]')!.addEventListener('click', () => this.callbacks.onWakeUp());
    this.muteBtn.addEventListener('click', () => this.callbacks.onToggleMute());
    el.querySelector('[data-act="mute-mirror"]')?.addEventListener('click', () => this.callbacks.onToggleMute());
    el.querySelector('[data-act="map"]')!.addEventListener('click', () => this.toggleMap());
    el.querySelector('[data-act="settings"]')!.addEventListener('click', () => this.toggleSettings());
    el.querySelectorAll('[data-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-q') as QualityPreset;
        this.callbacks.onSetQuality(q);
      });
    });

    let resetArmed = false;
    const resetBtn = el.querySelector('[data-act="reset-prog"]') as HTMLButtonElement | null;
    resetBtn?.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = 'Click again to confirm reset';
        window.setTimeout(() => {
          resetArmed = false;
          if (resetBtn.isConnected) resetBtn.textContent = 'Reset Fragment Progress';
        }, 3500);
        return;
      }
      resetArmed = false;
      resetBtn.textContent = 'Reset Fragment Progress';
      this.callbacks.onResetProgress();
      this.settingsEl.hidden = true;
    });

    this.promptBtn.addEventListener('click', () => this.callbacks.onInteract());
    el.querySelector('.bti-modal__close')!.addEventListener('click', () => this.closeModal());
    this.modalWrap.addEventListener('click', (e) => {
      if (e.target === this.modalWrap) this.closeModal();
    });
    // Strict Tab focus trap inside every in-world modal
    this.modalWrap.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !this.modalOpen) return;
      const items = Array.from(this.modalWrap.querySelectorAll<HTMLElement>('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')).filter((n) => !n.hasAttribute('disabled') && n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0]; const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    this.updateResponsiveUI();
  }

  public updateResponsiveUI(): void {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.isTouch = coarse || window.innerWidth <= 768;
    this.touchLayer.hidden = !this.isTouch;
    if (this.isTouch) {
      this.controlsHint.classList.remove('is-visible');
    }
  }

  public enableTouchMode(): void {
    this.isTouch = true;
    this.touchLayer.hidden = false;
    this.controlsHint.classList.remove('is-visible');
  }

  public dimControlsHint(): void {
    this.controlsHint.classList.add('is-dim');
  }

  public revealScene(): void {
    requestAnimationFrame(() => {
      this.curtain.classList.add('is-clear');
    });
  }

  public fadeToDark(): void {
    this.curtain.classList.remove('is-clear');
  }

  public setArrivalHidden(hidden: boolean): void {
    this.hudTop.classList.toggle('is-arrival-hidden', hidden);
    this.reticle.classList.toggle('is-arrival-hidden', hidden);
    if (hidden) {
      this.lookHint.classList.add('is-hidden');
      this.closePopovers();
    } else if (!this.isTouch) {
      this.lookHint.classList.remove('is-hidden');
    }
  }

  public playArrivalTitle(line: string, reducedMotion: boolean): void {
    this.arrivalText.textContent = line;
    this.arrivalLayer.hidden = false;
    this.arrivalText.classList.remove('is-dissolve');
    window.requestAnimationFrame(() => this.arrivalText.classList.add('is-shown'));

    if (reducedMotion) {
      window.setTimeout(() => {
        this.arrivalText.classList.remove('is-shown');
        this.arrivalLayer.hidden = true;
      }, 1500);
      return;
    }

    // Dissolve the arrival text naturally into delicate drifting starlight particles!
    window.setTimeout(() => {
      const rect = this.arrivalText.getBoundingClientRect();
      this.arrivalText.classList.add('is-dissolve');
      const w = (this.arrivalCanvas.width = window.innerWidth);
      const h = (this.arrivalCanvas.height = window.innerHeight);
      const ctx = this.arrivalCanvas.getContext('2d');
      if (!ctx) return;

      const pts = Array.from({ length: 90 }, () => ({
        x: rect.left + Math.random() * Math.max(200, rect.width),
        y: rect.top + Math.random() * Math.max(28, rect.height),
        vx: (Math.random() - 0.5) * 42,
        vy: -14 - Math.random() * 48,
        r: 0.9 + Math.random() * 1.9,
        life: 0.7 + Math.random() * 0.9,
        age: 0,
        c: ['#E4F5FF', '#FFE6A3', '#78DCE8'][Math.floor(Math.random() * 3)],
      }));

      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        ctx.clearRect(0, 0, w, h);
        let alive = 0;
        for (const p of pts) {
          p.age += dt;
          if (p.age >= p.life) continue;
          alive++;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy -= 12 * dt;
          const a = 1 - p.age / p.life;
          ctx.globalAlpha = a * 0.9;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (alive > 0) {
          this.arrivalRaf = window.requestAnimationFrame(tick);
        } else {
          this.arrivalLayer.hidden = true;
        }
      };
      this.arrivalRaf = window.requestAnimationFrame(tick);
    }, 2900);
  }

  public showSpawnControlsHint(show: boolean): void {
    this.controlsHint.classList.toggle('is-visible', show && !this.isTouch);
  }

  public setMuted(muted: boolean): void {
    this.currentMuted = muted;
    this.muteBtn.innerHTML = muted ? SVG_VOL_OFF : SVG_VOL_ON;
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
    const mirror = this.el.querySelector('[data-act="mute-mirror"]');
    if (mirror) mirror.textContent = muted ? 'Muted' : 'Enabled';
  }

  public setQuality(q: QualityPreset): void {
    this.currentQuality = q;
    this.el.querySelectorAll('[data-q]').forEach((btn) => {
      btn.classList.toggle('is-on', btn.getAttribute('data-q') === q);
    });
  }

  public setFragmentCount(count: number, collectedIds: string[]): void {
    this.fragBtn.innerHTML = `${renderIrisRingSvg(count)}<span class="bti-frag-count">${count}/${FRAGMENT_IDS.length}</span>`;
    this.fragBtn.setAttribute('aria-label', `Iris fragments collected (${count} of ${FRAGMENT_IDS.length})`);
    this.fragBtn.onclick = () => this.showFragmentLog(collectedIds);

    const coords = [
      { id: 'frag-origin', x: -3.4, z: -3.8 },
      { id: 'frag-archive', x: -55.5, z: -34 },
      { id: 'frag-waterfall', x: -24, z: -57.5 },
      { id: 'frag-workshop', x: 59.8, z: -24.2 },
      { id: 'frag-astronaut', x: 48.3, z: -1.4 },
    ];
    this.mapFragsGroup.innerHTML = coords
      .filter((c) => !collectedIds.includes(c.id))
      .map((c) => `<circle cx="${c.x}" cy="${c.z}" r="2.0" fill="#FFE6A3" opacity="0.92"/>`)
      .join('');
  }

  public setTargetInteractable(item: Interactable | null): void {
    const active = Boolean(item && !this.modalOpen);
    this.reticle.classList.toggle('is-active', active);
    this.promptBtn.hidden = !active;
    this.promptBtn.classList.toggle('is-visible', active);
    const touchAct = this.el.querySelector('[data-touch="interact"]') as HTMLButtonElement | null;
    if (touchAct) {
      touchAct.classList.toggle('is-idle', !active);
      touchAct.disabled = !active;
    }
    if (active && item) {
      this.promptText.textContent = item.prompt;
    }
  }

  public showZoneBanner(island: IslandDef | null): void {
    if (!island || island.id === this.lastZoneId) return;
    this.lastZoneId = island.id;
    // Clear stale zone-unrelated toasts when crossing into Sanctuary or a new landmark
    if (island.id === 'sanctuary') {
      this.toastEl.classList.remove('is-visible');
      if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    }
    this.zoneTitle.textContent = island.label;
    this.zoneSub.textContent = island.subtitle;
    this.zoneLabel.classList.add('is-visible');
    this.zoneLabel.classList.remove('is-settled');
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.add('is-settled');
    }, 3400);
  }

  public updateMap(x: number, z: number, yaw: number): void {
    this.mapPlayer.setAttribute('cx', x.toFixed(1));
    this.mapPlayer.setAttribute('cy', z.toFixed(1));
    const spread = 0.52;
    const len = 14;
    const lx = x + -Math.sin(yaw + spread) * len;
    const lz = z + -Math.cos(yaw + spread) * len;
    const rx = x + -Math.sin(yaw - spread) * len;
    const rz = z + -Math.cos(yaw - spread) * len;
    if (Number.isFinite(lx + rz)) {
      this.mapCone.setAttribute('d', `M ${x.toFixed(1)} ${z.toFixed(1)} L ${lx.toFixed(1)} ${lz.toFixed(1)} L ${rx.toFixed(1)} ${rz.toFixed(1)} Z`);
    }
  }

  public toggleMap(): void {
    const opening = this.mapEl.hidden;
    this.mapEl.hidden = !opening;
    if (opening) this.settingsEl.hidden = true;
  }

  public toggleSettings(): void {
    const opening = this.settingsEl.hidden;
    this.settingsEl.hidden = !opening;
    if (opening) {
      this.mapEl.hidden = true;
      this.setQuality(this.currentQuality);
      this.setMuted(this.currentMuted);
    }
  }

  public closePopovers(): void {
    this.mapEl.hidden = true;
    this.settingsEl.hidden = true;
  }

  public showToast(msg: string, ms = 3600): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
    }, ms);
  }

  public isModalOpen(): boolean {
    return this.modalOpen;
  }

  public openModal(html: string): void {
    this.closePopovers();
    this.modalBody.innerHTML = html;
    this.modalWrap.hidden = false;
    this.modalOpen = true;
    this.setTargetInteractable(null);
    this.callbacks.onModalToggle(true);
    window.setTimeout(() => {
      (this.modalWrap.querySelector('.bti-modal__close') as HTMLElement | null)?.focus();
    }, 30);
  }

  public closeModal(): void {
    if (!this.modalOpen) return;
    this.modalWrap.hidden = true;
    this.modalOpen = false;
    this.callbacks.onModalToggle(false);
  }

  public showFragmentLog(collectedIds: string[]): void {
    const items = FRAGMENT_IDS.map((id) => {
      const meta = FRAGMENT_CLUES[id];
      const found = collectedIds.includes(id);
      return `<div class="bti-list-item ${found ? 'is-found' : ''}"><strong>${esc(meta.name)} ${found ? '— Collected' : ''}</strong><span>${found ? 'Resonating inside the Unknown Gate.' : esc(meta.clue)}</span></div>`;
    }).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Ring · ${collectedIds.length} of ${FRAGMENT_IDS.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Gather all five segments to awaken the seal behind <strong>The Unknown</strong>.</p>
      <div class="bti-list">${items}</div>
    `);
  }

  public showOriginModal(config?: PortfolioConfig): void {
    const owner = config?.brand?.owner ?? 'Dakshit Bhandari';
    const brand = config?.brand?.name ?? 'PixelhausGoat';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${esc(owner)} — ${esc(brand)}</h2>
      <p>Every path inside this dream world originates from <strong>${esc(brand)}</strong>. I design and build custom websites, interactive leaderboards, and creator platforms where visual atmosphere meets crisp engineering.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${esc(config?.brand?.tagline ?? 'Pixels That Hit Different.')}</span></div>
        <div class="bti-list-item"><strong>Across the Sky</strong><span>West to <em>The Archive</em> · East to <em>The Workshop</em> · North to <em>The Wishing Well</em> · Far beyond lies <em>The Unknown</em>.</span></div>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Continue Exploring</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public showProjectModal(project: PortfolioProject): void {
    const imgUrl = project.desktopWebp || project.desktopFallback || '';
    const fullImg = imgUrl.startsWith('http') ? imgUrl : `${this.assetBase}${imgUrl}`;
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 02 · The Archive · ${esc(project.category)}</div>
      <h2>${esc(project.title)}</h2>
      ${imgUrl ? `<img class="bti-modal__shot" src="${esc(fullImg)}" alt="${esc(project.title)} preview">` : ''}
      <p>${esc(project.description)}</p>
      <ul class="bti-tags">${(project.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="bti-note"><strong>${esc(project.badge ?? 'Concept Project')}:</strong> Interactive demonstration showcase from dakshit.xyz.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website</a>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Return to Archive</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public showWorkshopModal(config?: PortfolioConfig): void {
    const services = (config?.services ?? [])
      .map((s) => `<div class="bti-list-item"><strong>${esc(s.num)} · ${esc(s.title)}</strong><span>${esc(s.short)}</span></div>`)
      .join('');
    const tech = (config?.techStack ?? []).map((t) => `<li>${esc(t.name)}</li>`).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 03 · The Workshop</div>
      <h2>Craft, Code &amp; Services</h2>
      <p>Verified capabilities behind every PixelhausGoat platform and interactive build.</p>
      ${tech ? `<ul class="bti-tags">${tech}</ul>` : ''}
      <div class="bti-list">${services || '<div class="bti-list-item"><strong>Custom Web &amp; Interactive UI</strong><span>Responsive sites, leaderboards, and creator platforms.</span></div>'}</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Close</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public showWishingWellModal(config?: PortfolioConfig): void {
    const email = config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    const ig = config?.contact?.instagram ?? 'https://www.instagram.com/pixelhausgoat/';
    const igHandle = config?.contact?.instagramHandle ?? '@pixelhausgoat';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Send a Message to the Sky</h2>
      <p>Leave a thought or project brief. Opening your email draft or copying it releases a glowing star upward into the sky.</p>
      <div class="bti-note"><strong>Direct Delivery:</strong> No fake backend stores wishes. Your brief opens directly in your email client (<strong>${esc(email)}</strong>) or copies cleanly to your clipboard.</div>
      <div class="bti-field">
        <label for="bti-wish-name">Your Name / Brand</label>
        <input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer">
      </div>
      <div class="bti-field">
        <label for="bti-wish-msg">Message or Project Idea</label>
        <textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email &amp; Release Star</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy Brief &amp; Release Star</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${esc(ig)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${esc(igHandle)}</a> on Instagram.</p>
    `);

    const getVals = () => {
      const name = (this.modalBody.querySelector('#bti-wish-name') as HTMLInputElement).value.trim() || 'Dreamer';
      const msg = (this.modalBody.querySelector('#bti-wish-msg') as HTMLTextAreaElement).value.trim();
      return { name, msg };
    };
    this.modalBody.querySelector('#bti-wish-mail')?.addEventListener('click', () => {
      const { name, msg } = getVals();
      if (msg.length < 4) {
        this.showToast('Write a brief line before releasing your wish.');
        return;
      }
      this.callbacks.onWishAction('mailto', name, msg);
    });
    this.modalBody.querySelector('#bti-wish-copy')?.addEventListener('click', () => {
      const { name, msg } = getVals();
      if (msg.length < 4) {
        this.showToast('Write a brief line before copying.');
        return;
      }
      this.callbacks.onWishAction('copy', name, msg);
    });
  }

  public showUnknownDoorModal(collectedIds: string[]): void {
    const missing = FRAGMENT_IDS.filter((id) => !collectedIds.includes(id));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Unknown</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${collectedIds.length} of ${FRAGMENT_IDS.length} segments burn dimly. Gather the remaining fragments to open the gate.</p>
      <div class="bti-list">
        ${missing.map((id) => `<div class="bti-list-item"><strong>${esc(FRAGMENT_CLUES[id].name)}</strong><span>${esc(FRAGMENT_CLUES[id].clue)}</span></div>`).join('')}
      </div>
    `);
  }

  public showSanctuaryModal(config?: PortfolioConfig): void {
    const owner = config?.brand?.owner ?? 'Dakshit Bhandari';
    this.openModal(`
      <div class="bti-modal__eyebrow">Sanctuary Unlocked · 5 / 5 Iris Segments</div>
      <h2>The Lucid Sanctuary</h2>
      <p>You found every fragment behind the waterfall, the archives, the backwards clock, and the quiet orbit of the astronaut.</p>
      <p>Most visitors never look closely at the eye. Thank you for exploring what lives behind mine — curiosity is where every unforgettable build starts.</p>
      <div class="bti-note"><strong>— ${esc(owner)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public dispose(): void {
    window.cancelAnimationFrame(this.arrivalRaf);
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.el.remove();
  }
}
