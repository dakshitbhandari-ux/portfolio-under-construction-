import type { QualityPreset } from '../types';
import type { ValleyDestination } from './constants';

export interface GardenUICallbacks {
  onLeave: () => void;
  onToggleMute: () => void;
  onSetQuality: (q: QualityPreset) => void;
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
    cbs: GardenUICallbacks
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
      <div class="fg-drawer__sec fg-drawer__foot">
        <button type="button" class="fg-text-btn" id="fg-reset-path">Reset to path</button>
        <span class="fg-keys-hint">Click for free look · Space jump · Shift run · E interact · M menu · Esc release</span>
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
   * Opens the delicate vintage Diary page inside the Forgotten Cottage,
   * revealing an ink sketch of Mirror Lake and the recurring three-note staff.
   */
  public showDiaryModal(): void {
    this.modalHost.hidden = false;
    this.cbs.onModalToggle?.(true);
    this.modalHost.innerHTML = `
      <div class="fg-diary" role="dialog" aria-modal="true" aria-label="Diary entry">
        <div class="fg-diary__page">
          <p class="fg-diary__date">Autumn Notebook · Page 14</p>
          <h3>The water keeps another sky</h3>
          <svg viewBox="0 0 320 128" class="fg-diary__sketch" aria-hidden="true">
            <rect width="320" height="128" rx="4" fill="#f3ead4"/>
            <path d="M12 68 Q75 34 150 58 T308 54" stroke="#4d3d2c" stroke-width="1.4" fill="none"/>
            <ellipse cx="162" cy="86" rx="108" ry="26" fill="#2d3b4e" fill-opacity="0.18" stroke="#3c342b" stroke-width="1.2"/>
            <path d="M68 86 L108 86" stroke="#3c342b" stroke-width="2.2"/>
            <circle cx="152" cy="80" r="1.4" fill="#3c342b"/><circle cx="188" cy="88" r="1.3" fill="#3c342b"/>
            <circle cx="212" cy="79" r="1.2" fill="#3c342b"/><circle cx="128" cy="92" r="1.2" fill="#3c342b"/>
            <!-- Three-note musical motif staff -->
            <g stroke="#5e4c38" stroke-width="0.9" opacity="0.72">
              <line x1="94" y1="16" x2="226" y2="16"/><line x1="94" y1="22" x2="226" y2="22"/><line x1="94" y1="28" x2="226" y2="28"/>
            </g>
            <circle cx="124" cy="25" r="3.4" fill="#463526"/><circle cx="160" cy="20" r="3.4" fill="#463526"/><circle cx="196" cy="15" r="3.4" fill="#463526"/>
          </svg>
          <p class="fg-diary__text">
            We parked the bicycle beneath the oak before the sun dropped behind the ridge.
            When the garden stays quiet long enough, the bell remembers three notes — and
            the lake holds the stars even in late afternoon.
          </p>
          <p class="fg-diary__sign">— Dakshit</p>
          <button type="button" class="fg-pill fg-pill--light" id="fg-modal-close">Close diary</button>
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
