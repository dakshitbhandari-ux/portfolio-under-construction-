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

export interface DreamUICallbacks {
  onWakeUp: () => void;
  onToggleMute: () => void;
  onCycleQuality: () => void;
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

  private reticle: HTMLDivElement;
  private promptBtn: HTMLButtonElement;
  private promptText: HTMLSpanElement;
  private controlsHint: HTMLDivElement;
  private zoneLabel: HTMLDivElement;
  private zoneTitle: HTMLDivElement;
  private zoneSub: HTMLDivElement;
  private toastEl: HTMLDivElement;
  private muteBtn: HTMLButtonElement;
  private fragCountEl: HTMLSpanElement;
  private qualBtn: HTMLButtonElement;
  private mapEl: HTMLDivElement;
  private mapPlayer: SVGCircleElement;
  private mapCone: SVGPathElement;
  private mapFragsGroup: SVGGElement;
  private modalWrap: HTMLDivElement;
  private modalBody: HTMLDivElement;

  private toastTimer: number | null = null;
  private zoneTimer: number | null = null;
  private lastZoneId = '';
  private modalOpen = false;
  private isTouch = false;
  private assetBase: string;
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
    this.isTouch = (window.matchMedia?.('(pointer: coarse)').matches ?? false) || window.innerWidth <= 768;

    const el = document.createElement('div');
    el.className = 'bti-root';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Beyond the Iris — 3D Dream World');

    el.innerHTML = `
      <canvas class="bti-canvas"></canvas>
      <div class="bti-grain" aria-hidden="true"></div>
      <div class="bti-vignette" aria-hidden="true"></div>

      <div class="bti-hud-top">
        <div class="bti-pill-group">
          <button type="button" class="bti-pill" data-act="mute" aria-label="Toggle audio">${muted ? '🔇 Muted' : '🔊 Audio'}</button>
          <button type="button" class="bti-pill" data-act="fragments" aria-label="Iris fragments collected">
            <span aria-hidden="true">◈</span>
            <span class="bti-frag-count">${fragmentCount} / ${FRAGMENT_IDS.length}</span>
          </button>
          <button type="button" class="bti-pill" data-act="map" aria-label="Toggle astral map">Map</button>
          <button type="button" class="bti-pill" data-act="quality" aria-label="Cycle graphics quality">${quality.toUpperCase()}</button>
        </div>
        <div class="bti-pill-group">
          <button type="button" class="bti-pill bti-pill--wake" data-act="wake">Wake Up ↗</button>
        </div>
      </div>

      <div class="bti-zone-label">
        <div class="bti-zone-label__title"></div>
        <div class="bti-zone-label__sub"></div>
      </div>

      <div class="bti-reticle"></div>
      <button type="button" class="bti-prompt" hidden>
        <kbd>E</kbd><span class="bti-prompt__text"></span>
      </button>

      <button type="button" class="bti-look-hint ${this.isTouch ? 'is-hidden' : ''}">
        Click to look around · Drag to orbit
      </button>

      <div class="bti-controls-hint">
        <span><strong>WASD</strong> Move</span>
        <span><strong>Mouse</strong> Look</span>
        <span><strong>Space</strong> Jump</span>
        <span><strong>Shift</strong> Run</span>
        <span><strong>E</strong> Interact</span>
        <span><strong>M</strong> Map</span>
        <span><strong>ESC</strong> Release Cursor</span>
      </div>

      <div class="bti-toast" role="status" aria-live="polite"></div>

      <div class="bti-map" hidden>
        <div class="bti-map__head"><span>Astral Atlas</span><span>N ↑</span></div>
        <svg viewBox="-68 -132 142 162" width="100%" height="196">
          <line x1="-18" y1="-8" x2="-30" y2="-18" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="18" y1="-8" x2="28" y2="-18" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="0" y1="-19" x2="0" y2="-43" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="0" y1="-69" x2="0" y2="-92" stroke="rgba(198,181,255,0.45)" stroke-width="1.5" stroke-dasharray="2 2"/>
          <line x1="-14" y1="-17" x2="-21" y2="-41" stroke="rgba(108,245,255,0.38)" stroke-width="1.3" stroke-dasharray="2 2"/>
          ${islands
            .map(
              (isl) => `
            <circle cx="${isl.x}" cy="${isl.z}" r="${Math.max(4, isl.radius * 0.66)}" fill="${isl.color}28" stroke="${isl.color}" stroke-width="1.2"/>
            ${['origin','archive','workshop','wishing-well','unknown'].includes(isl.id) ? `<text x="${isl.x}" y="${isl.z + isl.radius * 0.9 + 5}" fill="#E8F4FF" font-size="6.4" text-anchor="middle">${esc(isl.label.replace('The ', ''))}</text>` : ''}
          `
            )
            .join('')}
          <g class="bti-map-frags"></g>
          <path class="bti-map-cone" fill="rgba(108,245,255,0.38)" d=""/>
          <circle class="bti-map-player" cx="0" cy="16" r="3.4" fill="#FFFFFF" stroke="#6CF5FF" stroke-width="1.4"/>
        </svg>
      </div>

      <div class="bti-touch" ${this.isTouch ? '' : 'hidden'}>
        <div class="bti-joystick"><div class="bti-joystick__knob"></div></div>
        <div class="bti-touch-actions">
          <button type="button" class="bti-touch-btn bti-touch-btn--act" data-touch="interact">Act</button>
          <button type="button" class="bti-touch-btn" data-touch="jump">Jump</button>
          <button type="button" class="bti-touch-btn" data-touch="sprint">Run</button>
        </div>
      </div>

      <div class="bti-modal-wrap" hidden role="dialog" aria-modal="true">
        <div class="bti-modal">
          <button type="button" class="bti-modal__close" aria-label="Close overlay">&times;</button>
          <div class="bti-modal__body"></div>
        </div>
      </div>

      <div class="bti-curtain"></div>
    `;

    container.appendChild(el);
    this.el = el;
    this.canvas = el.querySelector('.bti-canvas')!;
    this.curtain = el.querySelector('.bti-curtain')!;
    this.reticle = el.querySelector('.bti-reticle')!;
    this.promptBtn = el.querySelector('.bti-prompt')!;
    this.promptText = el.querySelector('.bti-prompt__text')!;
    this.controlsHint = el.querySelector('.bti-controls-hint')!;
    this.lookHint = el.querySelector('.bti-look-hint')!;
    this.zoneLabel = el.querySelector('.bti-zone-label')!;
    this.zoneTitle = el.querySelector('.bti-zone-label__title')!;
    this.zoneSub = el.querySelector('.bti-zone-label__sub')!;
    this.toastEl = el.querySelector('.bti-toast')!;
    this.muteBtn = el.querySelector('[data-act="mute"]')!;
    this.fragCountEl = el.querySelector('.bti-frag-count')!;
    this.qualBtn = el.querySelector('[data-act="quality"]')!;
    this.mapEl = el.querySelector('.bti-map')!;
    this.mapPlayer = el.querySelector('.bti-map-player')!;
    this.mapCone = el.querySelector('.bti-map-cone')!;
    this.mapFragsGroup = el.querySelector('.bti-map-frags')!;
    this.touchLayer = el.querySelector('.bti-touch')!;
    this.joystick = el.querySelector('.bti-joystick')!;
    this.joystickKnob = el.querySelector('.bti-joystick__knob')!;
    this.modalWrap = el.querySelector('.bti-modal-wrap')!;
    this.modalBody = el.querySelector('.bti-modal__body')!;

    el.querySelector('[data-act="wake"]')!.addEventListener('click', () => this.callbacks.onWakeUp());
    this.muteBtn.addEventListener('click', () => this.callbacks.onToggleMute());
    this.qualBtn.addEventListener('click', () => this.callbacks.onCycleQuality());
    el.querySelector('[data-act="map"]')!.addEventListener('click', () => this.toggleMap());
    el.querySelector('[data-act="fragments"]')!.addEventListener('click', () => this.showFragmentLog([]));
    this.promptBtn.addEventListener('click', () => this.callbacks.onInteract());
    this.lookHint.addEventListener('click', () => this.callbacks.onRequestLook());
    el.querySelector('.bti-modal__close')!.addEventListener('click', () => this.closeModal());
    this.modalWrap.addEventListener('click', (e) => {
      if (e.target === this.modalWrap) this.closeModal();
    });
  }

  public revealScene(): void {
    requestAnimationFrame(() => {
      this.curtain.classList.add('is-clear');
    });
  }

  public fadeToDark(): void {
    this.curtain.classList.remove('is-clear');
  }

  public showSpawnControlsHint(show: boolean): void {
    this.controlsHint.classList.toggle('is-visible', show && !this.isTouch);
  }

  public setMuted(muted: boolean): void {
    this.muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Audio';
  }

  public setQuality(q: QualityPreset): void {
    this.qualBtn.textContent = q.toUpperCase();
  }

  public setFragmentCount(count: number, collectedIds: string[]): void {
    this.fragCountEl.textContent = `${count} / ${FRAGMENT_IDS.length}`;
    const coords = [
      { id: 'frag-origin', x: -3.2, z: -3.8 },
      { id: 'frag-archive', x: -49, z: -36.5 },
      { id: 'frag-waterfall', x: -24, z: -57.5 },
      { id: 'frag-workshop', x: 54.5, z: -26.5 },
      { id: 'frag-astronaut', x: 46, z: -3.4 },
    ];
    this.mapFragsGroup.innerHTML = coords
      .filter((c) => !collectedIds.includes(c.id))
      .map((c) => `<circle cx="${c.x}" cy="${c.z}" r="2.2" fill="#53FC96" opacity="0.9"/>`)
      .join('');
    // Rebind fragments button to current progress
    const btn = this.el.querySelector('[data-act="fragments"]') as HTMLButtonElement | null;
    if (btn) btn.onclick = () => this.showFragmentLog(collectedIds);
  }

  public setTargetInteractable(item: Interactable | null): void {
    const active = Boolean(item && !this.modalOpen);
    this.reticle.classList.toggle('is-active', active);
    this.promptBtn.hidden = !active;
    this.promptBtn.classList.toggle('is-visible', active);
    if (active && item) {
      this.promptText.textContent = item.prompt;
    }
  }

  public showZoneBanner(island: IslandDef | null): void {
    if (!island || island.id === this.lastZoneId) return;
    this.lastZoneId = island.id;
    this.zoneTitle.textContent = island.label;
    this.zoneSub.textContent = island.subtitle;
    this.zoneLabel.classList.add('is-visible');
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.zoneTimer = window.setTimeout(() => {
      this.zoneLabel.classList.remove('is-visible');
    }, 3400);
  }

  public updateMap(x: number, z: number, yaw: number): void {
    this.mapPlayer.setAttribute('cx', x.toFixed(1));
    this.mapPlayer.setAttribute('cy', z.toFixed(1));
    const fx = -Math.sin(yaw);
    const fz = -Math.cos(yaw);
    const spread = 0.55;
    const len = 14;
    const lx = x + (-Math.sin(yaw + spread)) * len;
    const lz = z + (-Math.cos(yaw + spread)) * len;
    const rx = x + (-Math.sin(yaw - spread)) * len;
    const rz = z + (-Math.cos(yaw - spread)) * len;
    if (Number.isFinite(fx + fz)) {
      this.mapCone.setAttribute('d', `M ${x.toFixed(1)} ${z.toFixed(1)} L ${lx.toFixed(1)} ${lz.toFixed(1)} L ${rx.toFixed(1)} ${rz.toFixed(1)} Z`);
    }
  }

  public toggleMap(): void {
    this.mapEl.hidden = !this.mapEl.hidden;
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
    this.modalBody.innerHTML = html;
    this.modalWrap.hidden = false;
    this.modalOpen = true;
    this.setTargetInteractable(null);
    this.callbacks.onModalToggle(true);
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
      return `<div class="bti-list-item"><strong>${found ? '✦ ' : '◇ '}${esc(meta.name)} ${found ? '(Collected)' : ''}</strong><span>${found ? 'Resonating inside the Unknown Gate.' : esc(meta.clue)}</span></div>`;
    }).join('');
    this.openModal(`
      <div class="bti-modal__eyebrow">Secrets · ${collectedIds.length} / ${FRAGMENT_IDS.length}</div>
      <h2>Iris Fragments</h2>
      <p>Gather all five glowing fragments scattered across the dream world to shatter the seal of <strong>The Unknown</strong>.</p>
      <div class="bti-list">${items}</div>
    `);
  }

  public showOriginModal(config?: PortfolioConfig): void {
    const owner = config?.brand?.owner ?? 'Dakshit Bhandari';
    const brand = config?.brand?.name ?? 'PixelhausGoat';
    this.openModal(`
      <div class="bti-modal__eyebrow">Island 01 · The Origin</div>
      <h2>${esc(owner)} — ${esc(brand)}</h2>
      <p>Every pixel in this world comes from the imagination behind <strong>${esc(brand)}</strong>. I blend frontend engineering, art direction, and motion to craft custom websites, creator hubs, interactive leaderboards, and memorable web experiences for streamers and online communities.</p>
      <div class="bti-list">
        <div class="bti-list-item"><strong>Tagline</strong><span>${esc(config?.brand?.tagline ?? 'Pixels That Hit Different.')}</span></div>
        <div class="bti-list-item"><strong>Explore the Sky</strong><span>West to <em>The Archive</em> for live projects · East to <em>The Workshop</em> for skills · North to <em>The Wishing Well</em> to send a brief · Beyond the mist lies <em>The Unknown</em>.</span></div>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Keep Exploring</button>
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
      <div class="bti-note"><strong>${esc(project.badge ?? 'Concept Project')}:</strong> Interactive demonstration showcase from ${esc('dakshit.xyz')}.</div>
      <div class="bti-btn-row">
        <a class="bti-btn bti-btn--primary" href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Website ↗</a>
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
      <p>Leave a thought or project brief. Opening your email draft or copying it releases a glowing star upward into the dream sky.</p>
      <div class="bti-note"><strong>Honest Delivery:</strong> No backend server stores wishes. Your message opens directly in your email app (<strong>${esc(email)}</strong>) or copies cleanly to your clipboard.</div>
      <div class="bti-field">
        <label for="bti-wish-name">Your Name / Brand</label>
        <input id="bti-wish-name" type="text" placeholder="e.g. Alex / Streamer">
      </div>
      <div class="bti-field">
        <label for="bti-wish-msg">Message or Project Idea</label>
        <textarea id="bti-wish-msg" rows="3" placeholder="Tell me what you'd like to build or leave a quiet wish..."></textarea>
      </div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" id="bti-wish-mail">Open Email Draft &amp; Release Star</button>
        <button type="button" class="bti-btn bti-btn--ghost" id="bti-wish-copy">Copy Brief &amp; Release Star</button>
      </div>
      <p style="font-size:12px;margin-top:12px;">Or message <a href="${esc(ig)}" target="_blank" rel="noopener noreferrer" style="color:#6CF5FF">${esc(igHandle)} ↗</a> on Instagram.</p>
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
      <p>${collectedIds.length} of ${FRAGMENT_IDS.length} sockets burn brightly. Find the remaining fragments to part the obsidian doors.</p>
      <div class="bti-list">
        ${missing.map((id) => `<div class="bti-list-item"><strong>◇ ${esc(FRAGMENT_CLUES[id].name)}</strong><span>${esc(FRAGMENT_CLUES[id].clue)}</span></div>`).join('')}
      </div>
    `);
  }

  public showSanctuaryModal(config?: PortfolioConfig): void {
    const owner = config?.brand?.owner ?? 'Dakshit Bhandari';
    this.openModal(`
      <div class="bti-modal__eyebrow">Secret Unlocked · All 5 Iris Fragments</div>
      <h2>Welcome to the Lucid Sanctuary</h2>
      <p>You found every fragment hidden behind the waterfall, the archives, the backwards clock, and the quiet orbit of the astronaut.</p>
      <p>Most visitors never even click the eye. Thank you for exploring what lives behind mine — curiosity is where every memorable piece of work starts.</p>
      <div class="bti-note"><strong>— ${esc(owner)} (PixelhausGoat)</strong><br/>Pixels That Hit Different.</div>
      <div class="bti-btn-row">
        <button type="button" class="bti-btn bti-btn--primary" data-mclose>Stay in the Sanctuary</button>
      </div>
    `);
    this.modalBody.querySelector('[data-mclose]')?.addEventListener('click', () => this.closeModal());
  }

  public dispose(): void {
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    if (this.zoneTimer !== null) window.clearTimeout(this.zoneTimer);
    this.el.remove();
  }
}
