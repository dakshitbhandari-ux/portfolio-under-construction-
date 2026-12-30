import {
  ACHIEVEMENTS,
  ATMOSPHERE_PRESETS,
  CORE_ISLAND_IDS,
  FRAGMENT_CLUES,
  FRAGMENT_IDS,
  MEMORY_SPECS,
  VERIFIED_TIMELINE,
} from './constants';
import { V5_FRAGMENTS } from './v5Valley';
import type {
  AtmosphereId,
  Interactable,
  IrisSaveData,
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
const SVG_PASSPORT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8.5 16h7"/></svg>`;
const SVG_CAMERA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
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
  onSetLumi: (on: boolean) => void;
  onSetAtmosphere: (id: AtmosphereId | 'auto') => void;
  onToggleLucid: (kind: 'flight' | 'slow' | 'gravity' | 'vision') => void;
  onFastTravel: (islandId: string) => void;
  onResetProgress: () => void;
  onInteract: () => void;
  onWishAction: (mode: 'mailto' | 'copy', name: string, msg: string) => void;
  onModalToggle: (open: boolean) => void;
  onExitPortal: () => void;
  onPhotoChange: (fov: number, grade: string) => void;
  onPhotoCapture: () => void;
  onPhotoClose: () => void;
  onInfiniteLoopWake: () => void;
  onSkipRide?: () => void;
  getSave: () => IrisSaveData;
}

export class DreamUI {
  public el: HTMLDivElement;
  public canvas: HTMLCanvasElement;
  public curtain: HTMLDivElement;
  private lookHint: HTMLElement;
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
  private portalBar: HTMLDivElement;
  private photoBar: HTMLDivElement;
  private lucidBar: HTMLDivElement;
  private rideHud: HTMLDivElement;
  private rideMuteBtn: HTMLButtonElement;

  private toastTimer: number | null = null;
  private zoneTimer: number | null = null;
  private arrivalRaf = 0;
  private lastZoneId = '';
  private modalOpen = false;
  private isTouch = false;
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
    void assetBase;
    this.callbacks = callbacks;
    this.currentQuality = quality;
    this.currentMuted = muted;
    this.isTouch = (window.matchMedia?.('(pointer: coarse)').matches ?? false) || window.innerWidth <= 768;

    const el = document.createElement('div');
    el.className = 'bti-root';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Beyond the Iris — 3D Dream World');

    const mapNodes = islands.filter((isl) =>
      ['origin', 'archive', 'workshop', 'wishing-well', 'unknown', 'hidden-grotto'].includes(isl.id)
    );

    const save = callbacks.getSave();

    el.innerHTML = `
      <canvas class="bti-canvas" tabindex="-1" aria-label="Dream world. Click for mouse look. WASD moves. Escape releases the mouse."></canvas>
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
          <button type="button" class="bti-pill bti-pill--icon" data-act="passport" title="Dream Passport" aria-label="Open Dream Passport">${SVG_PASSPORT}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="map" title="Map & Fast Travel (M)" aria-label="Toggle celestial constellation map">${SVG_MAP}</button>
          <button type="button" class="bti-pill bti-pill--icon" data-act="photo" title="Photo Mode (P)" aria-label="Open Photo Mode">${SVG_CAMERA}</button>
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
        <div class="bti-settings__title">Dream Controls</div>
        <div class="bti-settings__row">
          <span>Graphics</span>
          <div class="bti-seg">
            <button type="button" data-q="low" class="${quality === 'low' ? 'is-on' : ''}">Low</button>
            <button type="button" data-q="medium" class="${quality === 'medium' ? 'is-on' : ''}">Med</button>
            <button type="button" data-q="high" class="${quality === 'high' ? 'is-on' : ''}">High</button>
            <button type="button" data-q="cinematic" class="${quality === 'cinematic' ? 'is-on' : ''}">Cine</button>
          </div>
        </div>
        <div class="bti-settings__row">
          <span>Sky Time</span>
          <select class="bti-select" data-act="atmo-select" aria-label="Atmosphere time preset">
            <option value="midnight" ${!save.atmosphereAuto && save.atmosphere === 'midnight' ? 'selected' : ''}>Midnight</option>
            <option value="morning" ${!save.atmosphereAuto && save.atmosphere === 'morning' ? 'selected' : ''}>Morning</option>
            <option value="afternoon" ${!save.atmosphereAuto && save.atmosphere === 'afternoon' ? 'selected' : ''}>Afternoon</option>
            <option value="evening" ${!save.atmosphereAuto && save.atmosphere === 'evening' ? 'selected' : ''}>Evening</option>
            <option value="3am" ${!save.atmosphereAuto && save.atmosphere === '3am' ? 'selected' : ''}>3 AM</option>
            <option value="auto" ${save.atmosphereAuto ? 'selected' : ''}>Local Time</option>
          </select>
        </div>
        <div class="bti-settings__row">
          <span>Lumi Guide</span>
          <button type="button" class="bti-settings__toggle" data-act="lumi-toggle">${save.lumiEnabled ? 'On' : 'Off'}</button>
        </div>
        <div class="bti-settings__row">
          <span>Sound</span>
          <button type="button" class="bti-settings__toggle" data-act="mute-mirror">${muted ? 'Muted' : 'Enabled'}</button>
        </div>
        <button type="button" class="bti-settings__reset" data-act="reset-prog">Reset Dream Progress</button>
      </div>

      <div class="bti-lucid-bar" hidden aria-label="Lucid Dream abilities">
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="flight">Flight (F)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="slow">Slow Time (T)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="gravity">Gravity (G)</button>
        <button type="button" class="bti-pill bti-lucid-btn" data-lucid="vision">Vision (V)</button>
      </div>

      <div class="bti-portal-bar" hidden></div>

      <div class="bti-photo-bar" hidden>
        <label class="bti-photo-ctrl">FOV <input type="range" min="40" max="95" value="68" id="bti-photo-fov"></label>
        <select class="bti-select" id="bti-photo-grade" aria-label="Color grading">
          <option value="none">Midnight</option>
          <option value="contrast(1.18) saturate(0.85) hue-rotate(-14deg)">Eclipse</option>
          <option value="sepia(0.28) brightness(1.06) contrast(1.05)">Gold</option>
          <option value="grayscale(1) contrast(1.2)">Mono</option>
        </select>
        <button type="button" class="bti-btn bti-btn--primary" id="bti-photo-snap">Save PNG</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-photo-exit">Exit</button>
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
        <span data-look-hint>Click to look around</span>
        <span><strong>Space</strong> Jump</span>
        <span><strong>Shift</strong> Run</span>
        <span><strong>E</strong> Interact</span>
        <span><strong>L</strong> Lumi</span>
        <span><strong>M</strong> Map</span>
        <span><strong>P</strong> Photo</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-ride-hud" hidden aria-label="Cinematic intro controls">
        <button type="button" class="bti-pill bti-pill--icon" data-act="ride-mute" aria-label="${muted ? 'Unmute audio' : 'Mute audio'}">${muted ? SVG_VOL_OFF : SVG_VOL_ON}</button>
        <button type="button" class="bti-pill bti-pill--wake" data-act="skip-ride">Skip Ride</button>
      </div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Valley Chart · Click Destination</span><span>N</span></div>
        <svg viewBox="-64 -116 128 148" width="100%" height="202">
          <g stroke="rgba(220,231,237,0.22)" stroke-width="0.9" stroke-dasharray="1.8 2.4">
            <line x1="0" y1="12" x2="-36" y2="-28"/>
            <line x1="0" y1="12" x2="28" y2="-22"/>
            <line x1="0" y1="12" x2="-8" y2="-56"/>
            <line x1="-8" y1="-56" x2="14" y2="-94"/>
          </g>
          ${mapNodes
            .map(
              (isl) => `
            <g class="bti-map-node" data-travel="${isl.id}" style="cursor:pointer">
              <circle cx="${isl.x}" cy="${isl.z}" r="${isl.id === 'hidden-grotto' ? 2.6 : 4.8}" fill="#080F21" stroke="${isl.color}" stroke-width="1.3"/>
              <circle cx="${isl.x}" cy="${isl.z}" r="1.5" fill="#E4F5FF"/>
              ${isl.id !== 'hidden-grotto' ? `<text x="${isl.x}" y="${isl.z + 11.5}" fill="rgba(228,245,255,0.82)" font-size="6.1" font-family="Inter, sans-serif" text-anchor="middle">${esc(isl.label.replace('The ', ''))}</text>` : ''}
            </g>`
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
    this.lookHint = this.controlsHint.querySelector('[data-look-hint]')!;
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
    this.portalBar = el.querySelector('.bti-portal-bar')!;
    this.photoBar = el.querySelector('.bti-photo-bar')!;
    this.lucidBar = el.querySelector('.bti-lucid-bar')!;
    this.rideHud = el.querySelector('.bti-ride-hud')!;
    this.rideMuteBtn = el.querySelector('[data-act="ride-mute"]')!;
    this.rideMuteBtn.addEventListener('click', () => this.callbacks.onToggleMute());
    el.querySelector('[data-act="skip-ride"]')?.addEventListener('click', () => this.callbacks.onSkipRide?.());

    el.querySelector('[data-act="wake"]')!.addEventListener('click', () => this.callbacks.onWakeUp());
    this.muteBtn.addEventListener('click', () => this.callbacks.onToggleMute());
    el.querySelector('[data-act="mute-mirror"]')?.addEventListener('click', () => this.callbacks.onToggleMute());
    el.querySelector('[data-act="map"]')!.addEventListener('click', () => this.toggleMap());
    el.querySelector('[data-act="passport"]')!.addEventListener('click', () => this.showPassportModal(this.callbacks.getSave()));
    el.querySelector('[data-act="photo"]')!.addEventListener('click', () => this.setPhotoMode(true));
    el.querySelector('[data-act="settings"]')!.addEventListener('click', () => this.toggleSettings());

    const lumiBtn = el.querySelector('[data-act="lumi-toggle"]') as HTMLButtonElement | null;
    lumiBtn?.addEventListener('click', () => {
      const next = !this.callbacks.getSave().lumiEnabled;
      this.callbacks.onSetLumi(next);
      lumiBtn.textContent = next ? 'On' : 'Off';
    });

    el.querySelector('[data-act="atmo-select"]')?.addEventListener('change', (ev) => {
      const val = (ev.currentTarget as HTMLSelectElement).value as AtmosphereId | 'auto';
      this.callbacks.onSetAtmosphere(val);
    });

    el.querySelectorAll('[data-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onSetQuality(btn.getAttribute('data-q') as QualityPreset);
      });
    });

    el.querySelectorAll('[data-lucid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-lucid') as 'flight' | 'slow' | 'gravity' | 'vision';
        this.callbacks.onToggleLucid(k);
      });
    });

    el.querySelectorAll('[data-travel]').forEach((node) => {
      node.addEventListener('click', () => {
        const id = node.getAttribute('data-travel');
        if (id) {
          this.mapEl.hidden = true;
          this.callbacks.onFastTravel(id);
        }
      });
    });

    // Photo mode controls
    const fovInput = el.querySelector('#bti-photo-fov') as HTMLInputElement;
    const gradeSel = el.querySelector('#bti-photo-grade') as HTMLSelectElement;
    const emitPhoto = () => this.callbacks.onPhotoChange(Number(fovInput.value), gradeSel.value);
    fovInput?.addEventListener('input', emitPhoto);
    gradeSel?.addEventListener('change', emitPhoto);
    el.querySelector('#bti-photo-snap')?.addEventListener('click', () => this.callbacks.onPhotoCapture());
    el.querySelector('#bti-photo-exit')?.addEventListener('click', () => {
      this.setPhotoMode(false);
      this.callbacks.onPhotoClose();
    });

    let resetArmed = false;
    const resetBtn = el.querySelector('[data-act="reset-prog"]') as HTMLButtonElement | null;
    resetBtn?.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = 'Click again to confirm reset';
        window.setTimeout(() => {
          resetArmed = false;
          if (resetBtn.isConnected) resetBtn.textContent = 'Reset Dream Progress';
        }, 3500);
        return;
      }
      resetArmed = false;
      resetBtn.textContent = 'Reset Dream Progress';
      this.callbacks.onResetProgress();
      this.settingsEl.hidden = true;
    });

    this.promptBtn.addEventListener('click', () => this.callbacks.onInteract());
    el.querySelector('.bti-modal__close')!.addEventListener('click', () => this.closeModal());
    this.modalWrap.addEventListener('click', (e) => {
      if (e.target === this.modalWrap) this.closeModal();
    });
    this.modalWrap.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !this.modalOpen) return;
      const items = Array.from(this.modalWrap.querySelectorAll<HTMLElement>('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter(
        (n) => !n.hasAttribute('disabled') && n.offsetParent !== null
      );
      if (!items.length) return;
      const first = items[0]; const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    this.updateResponsiveUI();
  }

  public setLucidVisible(unlocked: boolean, states: { flight: boolean; slow: boolean; gravity: boolean; vision: boolean }): void {
    this.lucidBar.hidden = !unlocked;
    Object.entries(states).forEach(([k, on]) => {
      this.lucidBar.querySelector(`[data-lucid="${k}"]`)?.classList.toggle('is-on', on);
    });
  }

  public setPhotoMode(on: boolean): void {
    this.photoBar.hidden = !on;
    this.hudTop.classList.toggle('is-arrival-hidden', on);
    this.reticle.classList.toggle('is-arrival-hidden', on);
    this.controlsHint.classList.toggle('is-visible', false);
    this.closePopovers();
    if (!on) this.canvas.style.filter = '';
  }

  public showProjectPortalBar(project: PortfolioProject | null, config?: PortfolioConfig): void {
    if (!project) {
      this.portalBar.hidden = true;
      return;
    }
    const email = config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    this.portalBar.innerHTML = `
      <div class="bti-portal-bar__meta">
        <span class="bti-portal-bar__kicker" style="color:${esc(project.accentText || project.accent)}">${esc(project.category)} · Concept Project</span>
        <strong>${esc(project.title)}</strong>
      </div>
      <div class="bti-portal-bar__actions">
        <a class="bti-btn bti-btn--primary" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>
        <a class="bti-btn bti-btn--ghost" href="mailto:${esc(email)}?subject=${encodeURIComponent(`Build Something Similar to ${project.title}`)}">Build Similar</a>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-portal-return">Return to Archive</button>
      </div>
    `;
    this.portalBar.hidden = false;
    this.portalBar.querySelector('#bti-portal-return')?.addEventListener('click', () => this.callbacks.onExitPortal());
  }

  public updateResponsiveUI(): void {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.isTouch = coarse || window.innerWidth <= 768;
    this.touchLayer.hidden = !this.isTouch;
    if (this.isTouch) this.controlsHint.classList.remove('is-visible');
  }

  public enableTouchMode(): void {
    this.isTouch = true;
    this.touchLayer.hidden = false;
    this.controlsHint.classList.remove('is-visible');
  }

  public setLookHint(mode: 'idle' | 'locked' | 'limited'): void {
    this.lookHint.textContent = mode === 'idle' ? 'Click to look around'
      : mode === 'locked' ? 'Mouse to look · Esc to release' : 'Mouse to look within window · Esc to pause';
  }

  public dimControlsHint(): void { this.controlsHint.classList.add('is-dim'); }
  public revealScene(): void { requestAnimationFrame(() => this.curtain.classList.add('is-clear')); }
  public fadeToDark(): void { this.curtain.classList.remove('is-clear'); }

  public setArrivalHidden(hidden: boolean): void {
    this.hudTop.classList.toggle('is-arrival-hidden', hidden);
    this.reticle.classList.toggle('is-arrival-hidden', hidden);
    if (hidden) this.closePopovers();
  }

  public playArrivalTitle(line: string, reducedMotion: boolean): void {
    this.arrivalText.textContent = line;
    this.arrivalLayer.hidden = false;
    this.arrivalText.classList.remove('is-dissolve');
    window.requestAnimationFrame(() => this.arrivalText.classList.add('is-shown'));
    if (reducedMotion) {
      window.setTimeout(() => { this.arrivalText.classList.remove('is-shown'); this.arrivalLayer.hidden = true; }, 1400);
      return;
    }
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
        vx: (Math.random() - 0.5) * 42, vy: -14 - Math.random() * 48,
        r: 0.9 + Math.random() * 1.9, life: 0.7 + Math.random() * 0.9, age: 0,
        c: ['#E4F5FF', '#FFE6A3', '#78DCE8'][Math.floor(Math.random() * 3)],
      }));
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        ctx.clearRect(0, 0, w, h);
        let alive = 0;
        for (const p of pts) {
          p.age += dt; if (p.age >= p.life) continue; alive++;
          p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 12 * dt;
          ctx.globalAlpha = (1 - p.age / p.life) * 0.9;
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (alive > 0) this.arrivalRaf = window.requestAnimationFrame(tick);
        else this.arrivalLayer.hidden = true;
      };
      this.arrivalRaf = window.requestAnimationFrame(tick);
    }, 2800);
  }

  public showSpawnControlsHint(show: boolean): void { this.controlsHint.classList.toggle('is-visible', show && !this.isTouch); }

  public setRideHud(active: boolean): void {
    this.rideHud.hidden = !active;
    this.hudTop.classList.toggle('is-arrival-hidden', active);
    this.reticle.classList.toggle('is-arrival-hidden', active);
    this.zoneLabel.classList.toggle('is-visible', !active && Boolean(this.lastZoneId));
    if (active) {
      this.closePopovers();
      this.controlsHint.classList.remove('is-visible');
      this.touchLayer.hidden = true;
    } else {
      this.updateResponsiveUI();
    }
  }

  public setMuted(muted: boolean): void {
    this.currentMuted = muted;
    this.muteBtn.innerHTML = muted ? SVG_VOL_OFF : SVG_VOL_ON;
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
    this.rideMuteBtn.innerHTML = muted ? SVG_VOL_OFF : SVG_VOL_ON;
    this.rideMuteBtn.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
    const mirror = this.el.querySelector('[data-act="mute-mirror"]');
    if (mirror) mirror.textContent = muted ? 'Muted' : 'Enabled';
  }

  public setQuality(q: QualityPreset): void {
    this.currentQuality = q;
    this.el.querySelectorAll('[data-q]').forEach((btn) => btn.classList.toggle('is-on', btn.getAttribute('data-q') === q));
  }

  public setFragmentCount(count: number, collectedIds: string[]): void {
    this.fragBtn.innerHTML = `${renderIrisRingSvg(count)}<span class="bti-frag-count">${count}/${FRAGMENT_IDS.length}</span>`;
    this.fragBtn.setAttribute('aria-label', `Iris fragments collected (${count} of ${FRAGMENT_IDS.length})`);
    this.fragBtn.onclick = () => this.showFragmentLog(collectedIds);

    // Authoritative V5 valley coordinates for map dots
    this.mapFragsGroup.innerHTML = V5_FRAGMENTS
      .filter((c) => !collectedIds.includes(c.id))
      .map((c) => `<circle cx="${c.x}" cy="${c.z}" r="2.2" fill="#E8BC79" opacity="0.92"/>`)
      .join('');
  }

  public setTargetInteractable(item: Interactable | null): void {
    const active = Boolean(item && !this.modalOpen);
    this.reticle.classList.toggle('is-active', active);
    this.promptBtn.hidden = !active;
    this.promptBtn.classList.toggle('is-visible', active);
    const touchAct = this.el.querySelector('[data-touch="interact"]') as HTMLButtonElement | null;
    if (touchAct) { touchAct.classList.toggle('is-idle', !active); touchAct.disabled = !active; }
    if (active && item) this.promptText.textContent = item.prompt;
  }

  public showZoneBanner(island: IslandDef | null): void {
    if (!island || island.id === this.lastZoneId) return;
    this.lastZoneId = island.id;
    this.zoneTitle.textContent = island.label;
    this.zoneSub.textContent = island.subtitle;
    this.zoneLabel.classList.add('is-visible');
    this.zoneLabel.classList.remove('is-settled');
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.zoneTimer = window.setTimeout(() => this.zoneLabel.classList.add('is-settled'), 3400);
  }

  public updateMap(x: number, z: number, yaw: number): void {
    this.mapPlayer.setAttribute('cx', x.toFixed(1));
    this.mapPlayer.setAttribute('cy', z.toFixed(1));
    const spread = 0.52; const len = 14;
    const lx = x + -Math.sin(yaw + spread) * len; const lz = z + -Math.cos(yaw + spread) * len;
    const rx = x + -Math.sin(yaw - spread) * len; const rz = z + -Math.cos(yaw - spread) * len;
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
    if (opening) { this.mapEl.hidden = true; this.setQuality(this.currentQuality); this.setMuted(this.currentMuted); }
  }

  public closePopovers(): void { this.mapEl.hidden = true; this.settingsEl.hidden = true; }

  public showToast(msg: string, ms = 3600): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-visible');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.remove('is-visible'), ms);
  }

  public isModalOpen(): boolean { return this.modalOpen; }

  public openModal(html: string): void {
    this.closePopovers();
    this.modalBody.innerHTML = html;
    this.modalWrap.hidden = false;
    this.modalOpen = true;
    this.setTargetInteractable(null);
    this.callbacks.onModalToggle(true);
    window.setTimeout(() => (this.modalWrap.querySelector('.bti-modal__close') as HTMLElement | null)?.focus(), 30);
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
      return `<div class="bti-list-item ${found ? 'is-found' : ''}"><strong>${esc(meta.name)} ${found ? '— Restored' : ''}</strong><span>${found ? 'Resonating inside The Unknown.' : esc(meta.clue)}</span></div>`;
    }).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Iris Seal · ${collectedIds.length} of ${FRAGMENT_IDS.length}</div>
      <h2>Fragments of the Iris</h2>
      <p>Each fragment restores a layer of <strong>The Unknown</strong> — illuminating runes, aligning ruins, parting the fog, opening statue eyes, and unlocking the Sanctuary.</p>
      <div class="bti-list">${items}</div>
    `);
  }

  public showOriginModal(config?: PortfolioConfig): void {
    const owner = config?.brand?.owner ?? 'Dakshit Bhandari';
    const brand = config?.brand?.name ?? 'PixelhausGoat';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${esc(owner)} — ${esc(brand)}</h2>
      <p style="color:#FFE6A3;font-size:15px"><em>&ldquo;Every creation begins somewhere. Mine began with curiosity.&rdquo;</em></p>
      <p>I design and engineer custom websites, interactive leaderboards, and creator platforms where atmosphere meets crisp functionality.</p>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Keep Exploring</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public showOriginCabinModal(): void {
    const rows = VERIFIED_TIMELINE.map(
      (t) => `<div class="bti-list-item"><strong>${esc(t.label)}</strong><span>${esc(t.detail)}</span></div>`
    ).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Origin Cabin · Creator Journal</div>
      <h2>Verified Journey &amp; Builds</h2>
      <p>Real milestones built and shipped inside this portfolio — zero fabricated history.</p>
      <div class="bti-list">${rows}</div>
    `);
  }

  public showWorkshopBuilderModal(config?: PortfolioConfig): void {
    const email = config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 03 · Interactive Studio</div>
      <h2>Build Your Dream Website</h2>
      <div class="bti-builder-grid">
        <div class="bti-builder-form">
          <div class="bti-field"><label for="wb-brand">Creator / Brand Name</label><input id="wb-brand" value="My Creator Hub"></div>
          <div class="bti-field"><label for="wb-cat">Category</label>
            <select id="wb-cat" class="bti-select bti-select--full">
              <option>Creator Rewards Platform</option>
              <option>Streaming &amp; Race Hub</option>
              <option>Esports Battle Arena</option>
              <option>Custom Interactive Portfolio</option>
            </select>
          </div>
          <div class="bti-field"><label for="wb-pal">Palette</label>
            <select id="wb-pal" class="bti-select bti-select--full">
              <option value="#3DE0A8">Emerald Night</option>
              <option value="#2077F8">Electric Blue</option>
              <option value="#8B5CF6">Ultraviolet</option>
              <option value="#FF5722">Arena Orange</option>
              <option value="#FFE6A3">Champagne Gold</option>
            </select>
          </div>
          <div class="bti-field"><label for="wb-lb">Leaderboard Style</label>
            <select id="wb-lb" class="bti-select bti-select--full">
              <option>Podium + Tabular Race</option>
              <option>Minimal Live Ticker</option>
              <option>Bracket Elimination Tree</option>
            </select>
          </div>
        </div>
        <div class="bti-builder-preview" id="wb-preview">
          <div class="bti-preview-bar"><span id="wb-p-dot"></span><strong id="wb-p-name">My Creator Hub</strong></div>
          <div class="bti-preview-hero">
            <span id="wb-p-cat">Creator Rewards Platform</span>
            <div class="bti-preview-lb" id="wb-p-lb">Podium + Tabular Race</div>
          </div>
        </div>
      </div>
      <div class="bti-field" style="margin-top:10px">
        <label for="wb-brief">Editable Project Brief</label>
        <textarea id="wb-brief" rows="4"></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="wb-mail">Open Email Draft</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="wb-copy">Copy Brief</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="wb-dl">Download .md</button>
      </div>
    `);

    const brandEl = this.modalBody.querySelector('#wb-brand') as HTMLInputElement;
    const catEl = this.modalBody.querySelector('#wb-cat') as HTMLSelectElement;
    const palEl = this.modalBody.querySelector('#wb-pal') as HTMLSelectElement;
    const lbEl = this.modalBody.querySelector('#wb-lb') as HTMLSelectElement;
    const briefEl = this.modalBody.querySelector('#wb-brief') as HTMLTextAreaElement;
    const previewEl = this.modalBody.querySelector('#wb-preview') as HTMLElement;
    const pDot = this.modalBody.querySelector('#wb-p-dot') as HTMLElement;
    const pName = this.modalBody.querySelector('#wb-p-name') as HTMLElement;
    const pCat = this.modalBody.querySelector('#wb-p-cat') as HTMLElement;
    const pLb = this.modalBody.querySelector('#wb-p-lb') as HTMLElement;

    const refresh = () => {
      const col = palEl.value;
      previewEl.style.borderColor = col;
      pDot.style.background = col;
      pName.textContent = brandEl.value || 'My Creator Hub';
      pCat.textContent = catEl.value;
      pLb.textContent = lbEl.value;
      pLb.style.borderColor = col;
      briefEl.value = `Project Brief — ${brandEl.value || 'Creator Hub'}\nCategory: ${catEl.value}\nAccent Palette: ${col}\nLeaderboard Design: ${lbEl.value}\n\nNotes: Custom interactive build inspired by dakshit.xyz.`;
    };
    [brandEl, catEl, palEl, lbEl].forEach((n) => n.addEventListener('input', refresh));
    refresh();

    this.modalBody.querySelector('#wb-copy')?.addEventListener('click', () => {
      void navigator.clipboard?.writeText(briefEl.value).catch(() => {});
      this.showToast('Project brief copied to clipboard.');
    });
    this.modalBody.querySelector('#wb-dl')?.addEventListener('click', () => {
      const blob = new Blob([briefEl.value], { type: 'text/markdown' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pixelhausgoat-project-brief.md';
      a.click();
      URL.revokeObjectURL(a.href);
      this.showToast('Downloaded pixelhausgoat-project-brief.md');
    });
    this.modalBody.querySelector('#wb-mail')?.addEventListener('click', () => {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Dream Website Brief — ${brandEl.value || 'Enquiry'}`)}&body=${encodeURIComponent(briefEl.value)}`;
      this.showToast(`Email draft opened for ${email}`);
    });
  }

  public showPassportModal(save: IrisSaveData): void {
    const coreFound = save.discoveredIslands.filter((id) => (CORE_ISLAND_IDS as readonly string[]).includes(id)).length;
    const stateLabel = save.secretSeen ? 'Awakened' : save.lucidUnlocked ? 'Lucid Dreaming' : 'Exploring';
    const achHtml = ACHIEVEMENTS.map((a) => {
      const got = save.achievements.includes(a.id);
      return `<div class="bti-ach ${got ? 'is-got' : ''}"><strong>${got ? '✦' : '○'} ${esc(a.title)}</strong><span>${esc(a.desc)}</span></div>`;
    }).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Dream Traveller Passport</div>
      <h2>Traveller ${esc(save.travellerId)}</h2>
      <div class="bti-passport-stats">
        <div><strong>${coreFound}/5</strong><span>Islands</span></div>
        <div><strong>${save.fragments.length}/5</strong><span>Fragments</span></div>
        <div><strong>${save.memories.length}/${MEMORY_SPECS.length}</strong><span>Memories</span></div>
        <div><strong>${save.realityShifts}</strong><span>Shifts</span></div>
        <div><strong>${save.visits}</strong><span>Visits</span></div>
      </div>
      <p style="font-size:12.5px;color:#FFE6A3">State: <strong>${stateLabel}</strong> · Stored privately in localStorage (no account required).</p>
      <div class="bti-ach-grid">${achHtml}</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-pass-dl">Download Passport PNG</button>
        <button type="button" class="bti-btn bti-btn--ghost" data-mclose>Close</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
    this.modalBody.querySelector('#bti-pass-dl')?.addEventListener('click', () => {
      const cv = document.createElement('canvas'); cv.width = 960; cv.height = 540;
      const ctx = cv.getContext('2d')!;
      const bg = ctx.createLinearGradient(0, 0, 960, 540);
      bg.addColorStop(0, '#040912'); bg.addColorStop(0.55, '#0B241E'); bg.addColorStop(1, '#080F21');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 960, 540);
      ctx.strokeStyle = 'rgba(120,220,232,0.55)'; ctx.lineWidth = 4; ctx.strokeRect(28, 28, 904, 484);
      ctx.fillStyle = '#78DCE8'; ctx.font = '600 18px monospace'; ctx.fillText('BEYOND THE IRIS · DREAM PASSPORT', 64, 92);
      ctx.fillStyle = '#E4F5FF'; ctx.font = '700 44px sans-serif'; ctx.fillText(`TRAVELLER ${save.travellerId}`, 64, 158);
      ctx.fillStyle = '#FFE6A3'; ctx.font = '500 22px sans-serif'; ctx.fillText(`Status: ${stateLabel}`, 64, 204);
      const stats = [
        `Islands Discovered: ${coreFound}/5`,
        `Iris Fragments: ${save.fragments.length}/5`,
        `Memories Found: ${save.memories.length}/${MEMORY_SPECS.length}`,
        `Reality Shifts: ${save.realityShifts}`,
        `Achievements: ${save.achievements.length}/${ACHIEVEMENTS.length}`,
      ];
      ctx.fillStyle = '#E4F5FF'; ctx.font = '500 20px monospace';
      stats.forEach((line, i) => ctx.fillText(line, 64, 282 + i * 38));
      ctx.fillStyle = 'rgba(228,245,255,0.5)'; ctx.font = '16px sans-serif'; ctx.fillText('dakshit.xyz — A universe hidden in a single glance.', 64, 478);
      const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = `dream-passport-${save.travellerId.replace('#', '')}.png`; a.click();
      this.showToast('Passport PNG downloaded.');
    });
  }

  public showWishingWellModal(config?: PortfolioConfig): void {
    const email = config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    const ig = config?.contact?.instagram ?? 'https://www.instagram.com/pixelhausgoat/';
    const igHandle = config?.contact?.instagramHandle ?? '@pixelhausgoat';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 04 · The Wishing Well</div>
      <h2>Leave a Wish</h2>
      <p style="color:#FFE6A3"><em>&ldquo;Some wishes become stars. Others become extraordinary projects. Leave yours here.&rdquo;</em></p>
      <div class="bti-note"><strong>Direct Delivery:</strong> Opening your email draft or copying it releases a glowing lantern upward into the sky. No fake server stores wishes (<strong>${esc(email)}</strong>).</div>
      <div class="bti-field"><label for="bti-wish-name">Your Name / Brand</label><input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer"></div>
      <div class="bti-field"><label for="bti-wish-msg">Message or Project Idea</label><textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea></div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email &amp; Release Lantern</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy &amp; Release Lantern</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${esc(ig)}" target="_blank" rel="noopener noreferrer" style="color:#78DCE8">${esc(igHandle)}</a>.</p>
    `);
    const getVals = () => ({
      name: (this.modalBody.querySelector('#bti-wish-name') as HTMLInputElement).value.trim() || 'Dreamer',
      msg: (this.modalBody.querySelector('#bti-wish-msg') as HTMLTextAreaElement).value.trim(),
    });
    this.modalBody.querySelector('#bti-wish-mail')?.addEventListener('click', () => {
      const { name, msg } = getVals();
      if (msg.length < 4) { this.showToast('Write a brief line before releasing your lantern.'); return; }
      this.callbacks.onWishAction('mailto', name, msg);
    });
    this.modalBody.querySelector('#bti-wish-copy')?.addEventListener('click', () => {
      const { name, msg } = getVals();
      if (msg.length < 4) { this.showToast('Write a brief line before copying.'); return; }
      this.callbacks.onWishAction('copy', name, msg);
    });
  }

  public showInfiniteLoopModal(): void {
    this.openModal(`
      <div class="bti-modal__eyebrow">Secret Ending 04 · The Infinite Loop</div>
      <h2>A Dream Inside a Dream</h2>
      <p>Inside the miniature screen of The Workshop rests another emerald eye — looking straight back at you inside the same night sky.</p>
      <div class="bti-loop-frame">
        <div class="bti-loop-eye"></div>
        <span>dakshit.xyz — Recursion paused cleanly to protect your device.</span>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay Here</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-loop-wake">Wake Up to Homepage</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
    this.modalBody.querySelector('#bti-loop-wake')?.addEventListener('click', () => {
      this.closeModal();
      this.callbacks.onInfiniteLoopWake();
    });
  }

  public showUnknownDoorModal(collectedIds: string[]): void {
    const missing = FRAGMENT_IDS.filter((id) => !collectedIds.includes(id));
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 05 · The Forgotten Realm</div>
      <h2>The Five-Socket Iris Seal</h2>
      <p>${collectedIds.length} of ${FRAGMENT_IDS.length} segments burn. Each fragment restores another piece of this realm.</p>
      <div class="bti-list">
        ${missing.map((id) => `<div class="bti-list-item"><strong>${esc(FRAGMENT_CLUES[id].name)}</strong><span>${esc(FRAGMENT_CLUES[id].clue)}</span></div>`).join('')}
      </div>
    `);
  }

  public showAtmosphereLabel(id: AtmosphereId): void {
    const label = ATMOSPHERE_PRESETS[id]?.label || 'Midnight';
    this.showToast(`Atmosphere: ${label}`);
  }

  public dispose(): void {
    window.cancelAnimationFrame(this.arrivalRaf);
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.el.remove();
  }
}
