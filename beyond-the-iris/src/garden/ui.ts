import type { QualityPreset } from '../types';
import type { ValleyDestination } from './constants';

export interface GardenUICallbacks {
  onLeave: () => void;
  onToggleMute: () => void;
  onSetQuality: (q: QualityPreset) => void;
  onSetSensitivity?: (mult: number) => void;
  onResetToPath: () => void;
  onJumpToStop: (id: number) => void;
  onSkipRide: () => void;
  onInteract: () => void;
  onMoveInput: (x: number, y: number) => void;
  onLookDelta: (dx: number, dy: number) => void;
  onJumpTouch?: () => void;
  onModalToggle?: (open: boolean) => void;
  onDrawerToggle?: (open: boolean) => void;
  onEndingReturn: () => void;
  onEndingStay: () => void;
}

const ICON_VOL_ON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
const ICON_VOL_OFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
const ICON_MENU = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`;
const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

export class GardenUI {
  public readonly root: HTMLDivElement;
  public readonly canvasHost: HTMLDivElement;
  private zoneEl: HTMLDivElement;
  private whisperEl: HTMLDivElement;
  private interactBtn: HTMLButtonElement;
  private rideBar: HTMLDivElement;
  private hudHeader: HTMLElement;
  private muteBtn: HTMLButtonElement;
  private menuBtn: HTMLButtonElement;
  private drawer: HTMLElement;
  private touchLayer: HTMLDivElement;
  private joyThumb: HTMLDivElement;
  private modalHost: HTMLDivElement;
  private reticle: HTMLDivElement;
  private controlsHint: HTMLDivElement;
  private lookHint: HTMLElement;
  private zoneTimer = 0;
  private whisperTimer = 0;
  private cbs: GardenUICallbacks;
  private lookPointerId: number | null = null;
  private lastLookX = 0;
  private lastLookY = 0;
  private joyPointerId: number | null = null;
  private joyOrigin = { x: 0, y: 0 };

  constructor(
    mount: HTMLElement,
    destinations: ValleyDestination[],
    quality: QualityPreset,
    muted: boolean,
    cbs: GardenUICallbacks,
    initialSensitivity = 1.0
  ) {
    this.cbs = cbs;
    this.root = document.createElement('div');
    this.root.className = 'fg-root';
    this.root.setAttribute('role', 'application');
    this.root.setAttribute('aria-label', 'Beyond the Iris — The Forgotten Garden');

    this.canvasHost = document.createElement('div');
    this.canvasHost.className = 'fg-canvas-host';
    this.root.appendChild(this.canvasHost);

    // Subtle filmic edge vignette (NO heavy dark bands or flat soft-focus wash)
    const vig = document.createElement('div');
    vig.className = 'fg-vignette';
    vig.setAttribute('aria-hidden', 'true');
    this.root.appendChild(vig);

    // Tiny gentle center reticle (visible only while walking)
    this.reticle = document.createElement('div');
    this.reticle.className = 'fg-reticle';
    this.reticle.setAttribute('aria-hidden', 'true');
    this.root.appendChild(this.reticle);

    // Minimal top HUD bar
    this.hudHeader = document.createElement('header');
    this.hudHeader.className = 'fg-hud';
    this.hudHeader.innerHTML = `
      <div class="fg-zone" id="fg-zone" aria-live="polite">
        <span class="fg-zone__num">01</span>
        <span class="fg-zone__name">Flower Garden</span>
      </div>
      <div class="fg-actions">
        <button type="button" class="fg-pill fg-pill--icon" id="fg-mute" aria-label="Toggle sound">${muted ? ICON_VOL_OFF : ICON_VOL_ON}</button>
        <button type="button" class="fg-pill fg-pill--icon" id="fg-menu-btn" aria-expanded="false" aria-label="Path and quality">${ICON_MENU}</button>
        <button type="button" class="fg-pill fg-pill--leave" id="fg-leave" aria-label="Return to dakshit.xyz"><span>Exit</span>${ICON_CLOSE}</button>
      </div>
    `;
    this.root.appendChild(this.hudHeader);

    this.zoneEl = this.hudHeader.querySelector('#fg-zone')!;
    this.muteBtn = this.hudHeader.querySelector('#fg-mute')!;
    this.menuBtn = this.hudHeader.querySelector('#fg-menu-btn')!;

    // Subtle compact popover drawer (no giant full-screen menus)
    this.drawer = document.createElement('aside');
    this.drawer.className = 'fg-drawer';
    this.drawer.hidden = true;
    this.drawer.innerHTML = `
      <div class="fg-drawer__sec">
        <p class="fg-drawer__label">The Walk · 396 m</p>
        <div class="fg-stops">
          ${destinations
            .map(
              (d) => `
            <button type="button" class="fg-stop" data-stop="${d.id}">
              <span>0${d.id}</span>
              <strong>${d.label}</strong>
            </button>`
            )
            .join('')}
        </div>
      </div>
      <div class="fg-drawer__sec">
        <p class="fg-drawer__label">Visual Quality</p>
        <div class="fg-qual-row">
          ${(['high', 'medium', 'low'] as QualityPreset[])
            .map(
              (q) => `<button type="button" class="fg-qual ${q === quality ? 'is-active' : ''}" data-q="${q}">${q[0].toUpperCase()}${q.slice(1)}</button>`
            )
            .join('')}
        </div>
      </div>
      <div class="fg-drawer__sec">
        <div class="fg-sens-head">
          <label class="fg-drawer__label" for="fg-sens-range">Mouse Sensitivity</label>
          <span class="fg-sens-val" id="fg-sens-val">${initialSensitivity.toFixed(1)}×</span>
        </div>
        <input
          type="range"
          id="fg-sens-range"
          class="fg-sens-range"
          min="0.4"
          max="2.0"
          step="0.1"
          value="${initialSensitivity.toFixed(1)}"
        >
      </div>
      <div class="fg-drawer__sec fg-drawer__foot">
        <button type="button" class="fg-text-btn" id="fg-reset-path">Reset to path</button>
        <span class="fg-keys-hint">Click free look · Space jump · Shift brisk · E interact · M menu · Esc release</span>
      </div>
    `;
    this.root.appendChild(this.drawer);

    // Minimal desktop controls hint pill (updates live with Pointer Lock state)
    this.controlsHint = document.createElement('div');
    this.controlsHint.className = 'fg-controls-hint';
    this.controlsHint.innerHTML = `
      <span><kbd>WASD</kbd> Move</span>
      <span data-look-hint>Click to look around</span>
      <span><kbd>Space</kbd> Jump</span>
      <span><kbd>Shift</kbd> Run</span>
      <span><kbd>E</kbd> Interact</span>
      <span><kbd>M</kbd> Menu</span>
    `;
    this.root.appendChild(this.controlsHint);
    this.lookHint = this.controlsHint.querySelector('[data-look-hint]')!;

    // Subtle opening cycling intro bar (Skip + mute)
    this.rideBar = document.createElement('div');
    this.rideBar.className = 'fg-ride-bar';
    this.rideBar.innerHTML = `
      <button type="button" class="fg-pill" id="fg-ride-skip">Skip intro</button>
    `;
    this.root.appendChild(this.rideBar);

    // Soft floating whisper text
    this.whisperEl = document.createElement('div');
    this.whisperEl.className = 'fg-whisper';
    this.whisperEl.setAttribute('aria-live', 'polite');
    this.root.appendChild(this.whisperEl);

    // Bottom interact prompt (keyboard E or direct tap/click!)
    this.interactBtn = document.createElement('button');
    this.interactBtn.type = 'button';
    this.interactBtn.className = 'fg-interact';
    this.interactBtn.hidden = true;
    this.root.appendChild(this.interactBtn);

    // Mobile / touch overlay
    this.touchLayer = document.createElement('div');
    this.touchLayer.className = 'fg-touch';
    this.touchLayer.innerHTML = `
      <div class="fg-joy" id="fg-joy" aria-label="Move">
        <div class="fg-joy__thumb" id="fg-joy-thumb"></div>
      </div>
      <button type="button" class="fg-jump-btn" id="fg-jump-btn" aria-label="Jump">Jump</button>
      <div class="fg-look-pad" id="fg-look-pad" aria-hidden="true"></div>
    `;
    this.root.appendChild(this.touchLayer);
    this.joyThumb = this.touchLayer.querySelector('#fg-joy-thumb')!;
    this.touchLayer.querySelector('#fg-jump-btn')?.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.cbs.onJumpTouch?.();
    });

    // Optional delicate modal host (Diary sketch / Ending choice)
    this.modalHost = document.createElement('div');
    this.modalHost.className = 'fg-modal-host';
    this.modalHost.hidden = true;
    this.root.appendChild(this.modalHost);

    // Wire events
    this.muteBtn.addEventListener('click', () => this.cbs.onToggleMute());
    this.hudHeader.querySelector('#fg-leave')!.addEventListener('click', () => this.cbs.onLeave());
    this.menuBtn.addEventListener('click', () => this.toggleDrawer());
    this.rideBar.querySelector('#fg-ride-skip')!.addEventListener('click', () => this.cbs.onSkipRide());
    this.interactBtn.addEventListener('click', () => this.cbs.onInteract());
    this.drawer.querySelector('#fg-reset-path')!.addEventListener('click', () => {
      this.closeDrawer();
      this.cbs.onResetToPath();
    });
    this.drawer.querySelectorAll<HTMLButtonElement>('[data-stop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.stop || '1');
        this.closeDrawer();
        this.cbs.onJumpToStop(id);
      });
    });
    this.drawer.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = (btn.dataset.q || 'high') as QualityPreset;
        this.drawer.querySelectorAll('[data-q]').forEach((el) => el.classList.toggle('is-active', el === btn));
        this.cbs.onSetQuality(q);
      });
    });

    const sensInput = this.drawer.querySelector<HTMLInputElement>('#fg-sens-range');
    const sensVal = this.drawer.querySelector<HTMLElement>('#fg-sens-val');
    sensInput?.addEventListener('input', () => {
      const v = Math.max(0.4, Math.min(2.0, Number(sensInput.value) || 1.0));
      if (sensVal) sensVal.textContent = `${v.toFixed(1)}×`;
      this.cbs.onSetSensitivity?.(v);
    });

    this.bindTouchControls();
    mount.appendChild(this.root);
  }

  private bindTouchControls(): void {
    const joy = this.touchLayer.querySelector('#fg-joy') as HTMLDivElement;
    const lookPad = this.touchLayer.querySelector('#fg-look-pad') as HTMLDivElement;

    joy.addEventListener('pointerdown', (e) => {
      if (this.joyPointerId !== null) return;
      this.joyPointerId = e.pointerId;
      joy.setPointerCapture(e.pointerId);
      const r = joy.getBoundingClientRect();
      this.joyOrigin = { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
      this.updateJoy(e.clientX, e.clientY);
    });
    joy.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.updateJoy(e.clientX, e.clientY);
    });
    const endJoy = (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.joyPointerId = null;
      this.joyThumb.style.transform = 'translate(0, 0)';
      this.cbs.onMoveInput(0, 0);
    };
    joy.addEventListener('pointerup', endJoy);
    joy.addEventListener('pointercancel', endJoy);

    lookPad.addEventListener('pointerdown', (e) => {
      if (this.lookPointerId !== null) return;
      this.lookPointerId = e.pointerId;
      lookPad.setPointerCapture(e.pointerId);
      this.lastLookX = e.clientX;
      this.lastLookY = e.clientY;
    });
    lookPad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookPointerId) return;
      const dx = e.clientX - this.lastLookX;
      const dy = e.clientY - this.lastLookY;
      this.lastLookX = e.clientX;
      this.lastLookY = e.clientY;
      this.cbs.onLookDelta(dx, dy);
    });
    const endLook = (e: PointerEvent) => {
      if (e.pointerId !== this.lookPointerId) return;
      this.lookPointerId = null;
    };
    lookPad.addEventListener('pointerup', endLook);
    lookPad.addEventListener('pointercancel', endLook);
  }

  private updateJoy(cx: number, cy: number): void {
    const maxR = 38;
    let dx = cx - this.joyOrigin.x;
    let dy = cy - this.joyOrigin.y;
    const len = Math.hypot(dx, dy);
    if (len > maxR) {
      dx = (dx / len) * maxR;
      dy = (dy / len) * maxR;
    }
    this.joyThumb.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    this.cbs.onMoveInput(dx / maxR, -dy / maxR);
  }

  public setRideMode(active: boolean): void {
    this.root.classList.toggle('is-ride', active);
    this.rideBar.hidden = !active;
    this.reticle.hidden = active;
    if (active) {
      this.closeDrawer();
      this.setControlsHintVisible(false);
    }
  }

  public setLookHint(mode: 'idle' | 'locked' | 'limited'): void {
    this.lookHint.textContent =
      mode === 'idle'
        ? 'Click to look around'
        : mode === 'locked'
          ? 'Mouse to look · Esc to release'
          : 'Mouse to look within window · Esc to release';
    this.root.classList.toggle('is-pointer-locked', mode === 'locked');
  }

  public setControlsHintVisible(visible: boolean): void {
    this.controlsHint.classList.toggle('is-visible', visible);
  }

  public resetJoyVisual(): void {
    this.joyPointerId = null;
    this.joyThumb.style.transform = 'translate(0, 0)';
  }

  public setPresented(visible: boolean): void {
    this.root.classList.toggle('is-presented', visible);
  }

  public setMuted(muted: boolean): void {
    this.muteBtn.innerHTML = muted ? ICON_VOL_OFF : ICON_VOL_ON;
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  }

  public setZone(num: number, label: string, subtitle?: string): void {
    this.zoneEl.innerHTML = `<span class="fg-zone__num">0${num}</span><span class="fg-zone__name">${label}</span>`;
    this.zoneEl.classList.add('is-shown');
    window.clearTimeout(this.zoneTimer);
    if (subtitle) this.showWhisper(subtitle, 3600);
    this.zoneTimer = window.setTimeout(() => {
      this.zoneEl.classList.remove('is-shown');
    }, 4600);
  }

  public showWhisper(text: string, durMs = 3400): void {
    this.whisperEl.textContent = text;
    this.whisperEl.classList.add('is-shown');
    window.clearTimeout(this.whisperTimer);
    this.whisperTimer = window.setTimeout(() => {
      this.whisperEl.classList.remove('is-shown');
    }, durMs);
  }

  public setInteractPrompt(label: string | null): void {
    if (!label) {
      this.interactBtn.hidden = true;
      return;
    }
    this.interactBtn.hidden = false;
    this.interactBtn.innerHTML = `<kbd>E</kbd><span>${label}</span>`;
  }

  public isDrawerOpen(): boolean {
    return !this.drawer.hidden;
  }

  public toggleDrawer(): void {
    const open = this.drawer.hidden;
    this.drawer.hidden = !open;
    this.menuBtn.setAttribute('aria-expanded', String(open));
    this.cbs.onDrawerToggle?.(open);
  }

  public closeDrawer(): void {
    if (this.drawer.hidden) return;
    this.drawer.hidden = true;
    this.menuBtn.setAttribute('aria-expanded', 'false');
    this.cbs.onDrawerToggle?.(false);
  }

  public isModalOpen(): boolean {
    return !this.modalHost.hidden;
  }

  public closeModal(): void {
    if (this.modalHost.hidden) return;
    this.modalHost.hidden = true;
    this.modalHost.innerHTML = '';
    this.cbs.onModalToggle?.(false);
  }

  /**
   * Opens the vintage Diary / Open Book page (aligned directly with the view from the Larch Jetty across The Lily Pond:
   * rope-railed dock + two jetty lanterns on the left, overlapping lily pads & koi below, trees & ridge spiral iris ahead,
   * and the three-note constellation reflected in the water!).
   */
  public showDiaryModal(variant: 'cottage' | 'oak' = 'cottage'): void {
    this.modalHost.hidden = false;
    this.cbs.onModalToggle?.(true);
    const title = variant === 'oak' ? 'What rises beneath the bough' : 'The water keeps another sky';
    const eyebrow = variant === 'oak' ? 'Carved Bench Notebook · Page 27' : 'Music Room Notebook · Page 14';
    const body =
      variant === 'oak'
        ? 'From the carved bench beneath the twisted oak, you can still see the larch jetty below and the copper spiral on the ridge. Sit quietly on the cedar swing and even the fallen leaves forget which way time falls.'
        : 'Walk out between the two jetty lamps and look down through the teal water: orange koi drift beneath white lilies, while three ripples out on the dark reflection awaken a small constellation of stars.';
    this.modalHost.innerHTML = `
      <div class="fg-diary" role="dialog" aria-modal="true" aria-label="Diary entry">
        <div class="fg-diary__page">
          <p class="fg-diary__date">${eyebrow}</p>
          <h3>${title}</h3>
          <svg viewBox="0 0 320 136" class="fg-diary__sketch" aria-hidden="true">
            <rect width="320" height="136" rx="4" fill="#f3ead4"/>
            <!-- Distant Kumaon ridges & tiny spiral iris on right ridge -->
            <path d="M12 58 Q68 32 128 52 T248 42 T308 48" stroke="#5b4936" stroke-width="1.25" fill="none"/>
            <circle cx="268" cy="40" r="6.5" stroke="#6b4c2f" stroke-width="1.2" fill="none"/>
            <circle cx="268" cy="40" r="2.2" fill="#463526"/>
            <!-- Lily Pond ellipse + rope-railed larch jetty with two lamps matching Stop 04 view -->
            <ellipse cx="176" cy="92" rx="118" ry="30" fill="#2c4f54" fill-opacity="0.16" stroke="#3c342b" stroke-width="1.2"/>
            <path d="M46 96 L112 88 L112 100 L46 108 Z" fill="#dfd2b7" stroke="#3c342b" stroke-width="1.2"/>
            <rect x="109" y="77" width="4" height="11" fill="#3c342b"/>
            <rect x="109" y="92" width="4" height="11" fill="#3c342b"/>
            <circle cx="111" cy="76" r="2.3" fill="#c98b2e"/><circle cx="111" cy="91" r="2.3" fill="#c98b2e"/>
            <!-- Lily pads, koi silhouettes & three-star pond constellation -->
            <ellipse cx="142" cy="98" rx="8" ry="3.5" stroke="#465838" stroke-width="1" fill="none"/>
            <ellipse cx="158" cy="105" rx="7" ry="3.2" stroke="#465838" stroke-width="1" fill="none"/>
            <path d="M148 88 Q155 85 161 89 Q155 92 148 88 Z" fill="#9c5434" opacity="0.75"/>
            <g stroke="#463526" stroke-width="0.8" stroke-dasharray="2 2" opacity="0.7">
              <line x1="188" y1="88" x2="212" y2="80"/><line x1="212" y1="80" x2="236" y2="86"/>
            </g>
            <circle cx="188" cy="88" r="2.1" fill="#3c342b"/><circle cx="212" cy="80" r="2.4" fill="#3c342b"/><circle cx="236" cy="86" r="2.1" fill="#3c342b"/>
            <!-- Three-note musical motif staff -->
            <g stroke="#5e4c38" stroke-width="0.85" opacity="0.72">
              <line x1="88" y1="13" x2="220" y2="13"/><line x1="88" y1="19" x2="220" y2="19"/><line x1="88" y1="25" x2="220" y2="25"/>
            </g>
            <circle cx="118" cy="22" r="3.2" fill="#463526"/><circle cx="154" cy="17" r="3.2" fill="#463526"/><circle cx="190" cy="12" r="3.2" fill="#463526"/>
          </svg>
          <p class="fg-diary__text">${body}</p>
          <p class="fg-diary__sign">— Dakshit</p>
          <button type="button" class="fg-pill fg-pill--light" id="fg-modal-close">Close notebook</button>
        </div>
      </div>
    `;
    this.modalHost.querySelector('#fg-modal-close')!.addEventListener('click', () => this.closeModal());
    (this.modalHost.querySelector('#fg-modal-close') as HTMLButtonElement).focus();
  }

  public showEndingChoice(): void {
    this.modalHost.hidden = false;
    this.cbs.onModalToggle?.(true);
    this.modalHost.innerHTML = `
      <div class="fg-ending" role="dialog" aria-modal="true" aria-label="Edge of Dreams">
        <div class="fg-ending__card">
          <p class="fg-ending__eyebrow">06 · Edge of Dreams</p>
          <h2>The same eye waits ahead</h2>
          <p>Beyond this doorway, the garden folds back into dakshit.xyz. You can return now, or take the ridge path back through the tulips.</p>
          <div class="fg-ending__actions">
            <button type="button" class="fg-btn-primary" id="fg-end-return">Return to dakshit.xyz</button>
            <button type="button" class="fg-btn-secondary" id="fg-end-stay">Keep exploring</button>
          </div>
        </div>
      </div>
    `;
    this.modalHost.querySelector('#fg-end-return')!.addEventListener('click', () => {
      this.closeModal();
      this.cbs.onEndingReturn();
    });
    this.modalHost.querySelector('#fg-end-stay')!.addEventListener('click', () => {
      this.closeModal();
      this.cbs.onEndingStay();
    });
  }

  public dispose(): void {
    window.clearTimeout(this.zoneTimer);
    window.clearTimeout(this.whisperTimer);
    this.root.remove();
  }
}
