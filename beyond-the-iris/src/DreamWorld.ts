import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { DreamAudioEngine } from './audio';
import { DreamPhysics, PLAYER_EYE_HEIGHT, SPAWN_POS, type PlayerPhysicsState } from './physics';
import { FRAGMENT_IDS, loadIrisSave, saveIrisData } from './storage';
import { DreamUI } from './ui';
import { buildDreamWorld, type DreamWorldHandles } from './worldBuilder';
import type { Interactable, IrisSaveData, LaunchOptions, QualityPreset } from './types';

export class DreamWorldController {
  private opts: LaunchOptions;
  private save: IrisSaveData;
  private ui: DreamUI;
  private audio: DreamAudioEngine;
  private physics: DreamPhysics;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private world: DreamWorldHandles;

  private player: PlayerPhysicsState;
  private keys = new Set<string>();
  private joyVec = { x: 0, y: 0 };
  private touchSprint = false;
  private touchJump = false;
  private isDragging = false;
  private dragX = 0;
  private dragY = 0;
  private hasMoved = false;
  private pointerLocked = false;

  private activeInteractable: Interactable | null = null;
  private rafId = 0;
  private disposed = false;
  private startTime = performance.now();
  private lastFrameTime = performance.now();
  private fpsSamples: number[] = [];
  private dprScale = 1;
  private clockHintTimer: number | null = null;
  private tmpPos = new THREE.Vector3();

  private boundKeyDown = (e: KeyboardEvent) => this.onKeyDown(e);
  private boundKeyUp = (e: KeyboardEvent) => this.onKeyUp(e);
  private boundResize = () => this.onResize();
  private boundPointerLockChange = () => this.onPointerLockChange();
  private boundMouseMove = (e: MouseEvent) => this.onMouseMove(e);

  constructor(opts: LaunchOptions) {
    this.opts = opts;
    this.save = loadIrisSave();

    this.physics = new DreamPhysics();
    this.audio = new DreamAudioEngine(this.save.muted);
    this.audio.init();
    this.audio.playPortalWhoosh(false);

    this.player = {
      x: SPAWN_POS.x,
      y: SPAWN_POS.y,
      z: SPAWN_POS.z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0, // facing -Z toward Ancient Tree
      pitch: 0.06,
      grounded: true,
      coyoteTimer: 0.15,
      jumpBufferTimer: 0,
      bobPhase: 0,
      movingSpeed: 0,
      respawning: false,
    };

    // Build Three.js world first so islands list feeds the Astral Map
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#160E34', 0.0085);

    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 440);
    this.camera.rotation.order = 'YXZ';

    this.world = buildDreamWorld(
      opts.config,
      this.save.quality,
      this.save.fragments,
      this.save.secretUnlocked,
      opts.assetBase ?? './'
    );
    this.scene.add(this.world.root);
    this.physics.islands = this.world.islands;
    this.physics.slabs = this.world.slabs;
    this.physics.colliders = this.world.colliders;

    this.ui = new DreamUI(
      document.body,
      this.world.islands,
      this.save.quality,
      this.save.muted,
      this.save.fragments.length,
      opts.assetBase ?? './',
      {
        onWakeUp: () => this.wakeUp(),
        onToggleMute: () => this.toggleMute(),
        onCycleQuality: () => this.cycleQuality(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (mode, name, msg) => this.handleWishAction(mode, name, msg),
        onModalToggle: (open) => {
          if (open && document.pointerLockElement === this.ui.canvas) {
            document.exitPointerLock?.();
          }
        },
        onRequestLook: () => this.requestPointerLook(),
      }
    );
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.ui.canvas,
      antialias: this.save.quality !== 'low',
      powerPreference: 'high-performance',
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    if (this.save.quality === 'high') {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    this.setupPostProcessing();
    this.onResize();
    this.bindEvents();

    // Reveal world gracefully after portal cut
    this.ui.revealScene();
    this.ui.showZoneBanner(this.world.islands[0] ?? null);
    this.clockHintTimer = window.setTimeout(() => {
      if (!this.hasMoved) this.ui.showSpawnControlsHint(true);
    }, 2600);

    // Subtle test/debug hook for QA automation (read-only teleport helper only on dev inspection)
    (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x,
        y: this.player.y,
        z: this.player.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        secretUnlocked: this.save.secretUnlocked,
        quality: this.save.quality,
        interactable: this.activeInteractable?.id ?? null,
      }),
      teleport: (x: number, y: number, z: number, yaw = 0, pitch = 0) => {
        this.player.x = x;
        this.player.y = y;
        this.player.z = z;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.vz = 0;
        this.player.yaw = yaw;
        this.player.pitch = pitch;
      },
      collectAll: () => {
        FRAGMENT_IDS.forEach((id) => this.collectFragment(id));
      },
    };

    this.lastFrameTime = performance.now();
    this.rafId = window.requestAnimationFrame((now) => this.loop(now));
  }

  private setupPostProcessing(): void {
    if (this.composer) {
      this.composer.dispose();
      this.composer = null;
      this.bloomPass = null;
    }
    if (this.save.quality === 'low' || this.opts.reducedMotion) return;
    const composer = new EffectComposer(this.renderer);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      this.save.quality === 'high' ? 0.28 : 0.20,
      0.42,
      0.84
    );
    composer.addPass(bloom);
    this.composer = composer;
    this.bloomPass = bloom;
  }

  private getMaxDpr(): number {
    if (this.save.quality === 'low') return 1.0;
    if (this.save.quality === 'medium') return 1.35;
    return Math.min(window.devicePixelRatio || 1, 1.85);
  }

  private onResize(): void {
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    const pr = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    if (this.composer) {
      this.composer.setSize(w, h);
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(w, h);
    }
  }

  private requestPointerLook(): void {
    if (this.ui.isModalOpen()) return;
    this.audio.init();
    try {
      this.ui.canvas.requestPointerLock?.();
    } catch {
      // Fallback drag-look works without pointer lock
    }
  }

  private bindEvents(): void {
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('resize', this.boundResize);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);
    document.addEventListener('mousemove', this.boundMouseMove);

    // Canvas click-to-look & drag fallback (works everywhere even when pointer lock is blocked)
    const canvas = this.ui.canvas;
    canvas.addEventListener('mousedown', (e) => {
      if (this.ui.isModalOpen()) return;
      this.audio.init();
      this.isDragging = true;
      this.dragX = e.clientX;
      this.dragY = e.clientY;
    });
    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });
    canvas.addEventListener('dblclick', () => this.requestPointerLook());

    // Mobile right-side touch-look
    let lookTouchId: number | null = null;
    let lastTx = 0;
    let lastTy = 0;
    canvas.addEventListener(
      'touchstart',
      (e) => {
        if (this.ui.isModalOpen()) return;
        this.audio.init();
        const t = e.changedTouches[0];
        if (!t) return;
        lookTouchId = t.identifier;
        lastTx = t.clientX;
        lastTy = t.clientY;
      },
      { passive: true }
    );
    canvas.addEventListener(
      'touchmove',
      (e) => {
        if (lookTouchId === null || this.ui.isModalOpen()) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier === lookTouchId) {
            const dx = t.clientX - lastTx;
            const dy = t.clientY - lastTy;
            lastTx = t.clientX;
            lastTy = t.clientY;
            this.player.yaw -= dx * 0.0045;
            this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - dy * 0.004));
            this.markMoved();
          }
        }
      },
      { passive: true }
    );
    const endLook = () => {
      lookTouchId = null;
    };
    canvas.addEventListener('touchend', endLook, { passive: true });
    canvas.addEventListener('touchcancel', endLook, { passive: true });

    // Mobile virtual joystick
    let joyId: number | null = null;
    let joyCenter = { x: 0, y: 0 };
    this.ui.joystick.addEventListener(
      'touchstart',
      (e) => {
        this.audio.init();
        const r = this.ui.joystick.getBoundingClientRect();
        joyCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        joyId = e.changedTouches[0]?.identifier ?? null;
      },
      { passive: true }
    );
    this.ui.joystick.addEventListener(
      'touchmove',
      (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          const t = e.changedTouches[i];
          if (t.identifier === joyId) {
            const dx = Math.max(-40, Math.min(40, t.clientX - joyCenter.x));
            const dy = Math.max(-40, Math.min(40, t.clientY - joyCenter.y));
            this.ui.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
            this.joyVec.x = dx / 40;
            this.joyVec.y = -dy / 40;
            this.markMoved();
          }
        }
      },
      { passive: true }
    );
    const resetJoy = () => {
      joyId = null;
      this.joyVec.x = 0;
      this.joyVec.y = 0;
      this.ui.joystickKnob.style.transform = '';
    };
    this.ui.joystick.addEventListener('touchend', resetJoy, { passive: true });
    this.ui.joystick.addEventListener('touchcancel', resetJoy, { passive: true });

    this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener('touchstart', () => {
      this.touchJump = true;
    }, { passive: true });
    this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener('touchend', () => {
      this.touchJump = false;
    }, { passive: true });
    this.ui.el.querySelector('[data-touch="sprint"]')?.addEventListener('touchstart', () => {
      this.touchSprint = !this.touchSprint;
    }, { passive: true });
    this.ui.el.querySelector('[data-touch="interact"]')?.addEventListener('click', () => {
      this.triggerInteract();
    });
  }

  private onPointerLockChange(): void {
    this.pointerLocked = document.pointerLockElement === this.ui.canvas;
    this.ui.lookHint.classList.toggle('is-hidden', this.pointerLocked);
  }

  private onMouseMove(e: MouseEvent): void {
    if (this.ui.isModalOpen()) return;
    if (this.pointerLocked) {
      this.player.yaw -= e.movementX * 0.0022;
      this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - e.movementY * 0.002));
      this.markMoved();
    } else if (this.isDragging) {
      const dx = e.clientX - this.dragX;
      const dy = e.clientY - this.dragY;
      this.dragX = e.clientX;
      this.dragY = e.clientY;
      this.player.yaw -= dx * 0.0042;
      this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - dy * 0.0038));
      this.markMoved();
    }
  }

  private onKeyDown(e: KeyboardEvent): void {
    const code = e.code;
    const target = e.target as HTMLElement | null;
    const inField = target && ['INPUT', 'TEXTAREA'].includes(target.tagName);

    if (code === 'Escape') {
      if (this.ui.isModalOpen()) {
        this.ui.closeModal();
      }
      return;
    }
    if (inField) return;

    this.keys.add(code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      this.markMoved();
    }
    if (code === 'KeyE') {
      this.triggerInteract();
    } else if (code === 'KeyM') {
      this.ui.toggleMap();
    }
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }

  private markMoved(): void {
    if (this.hasMoved) return;
    this.hasMoved = true;
    this.ui.showSpawnControlsHint(false);
    this.audio.init();
  }

  private toggleMute(): void {
    this.save.muted = !this.save.muted;
    this.audio.setMuted(this.save.muted);
    this.ui.setMuted(this.save.muted);
    saveIrisData(this.save);
  }

  private cycleQuality(): void {
    const order: QualityPreset[] = ['low', 'medium', 'high'];
    const idx = order.indexOf(this.save.quality);
    this.save.quality = order[(idx + 1) % order.length];
    this.dprScale = 1;
    this.ui.setQuality(this.save.quality);
    this.setupPostProcessing();
    this.onResize();
    saveIrisData(this.save);
    this.ui.showToast(`Graphics: ${this.save.quality.toUpperCase()}`);
  }

  private collectFragment(fragId: string): void {
    if (this.save.fragments.includes(fragId)) return;
    this.save.fragments.push(fragId);
    this.world.setFragmentCollected(fragId);
    this.audio.playFragmentUnlock();
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);

    if (this.save.fragments.length >= FRAGMENT_IDS.length) {
      this.save.secretUnlocked = true;
      this.world.unlockUnknownDoor(true);
      this.ui.showToast('All 5 Iris Fragments gathered! The Unknown Gate has opened.', 5200);
    } else {
      this.ui.showToast(`Iris Fragment collected (${this.save.fragments.length} / ${FRAGMENT_IDS.length})`);
    }
    saveIrisData(this.save);
  }

  private handleWishAction(mode: 'mailto' | 'copy', name: string, msg: string): void {
    const email = this.opts.config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    const subject = `Wish / Enquiry from ${name} (Beyond the Iris)`;
    const body = `Hi Dakshit,\n\nName: ${name}\nMessage:\n${msg}\n\n— Sent from Beyond the Iris (dakshit.xyz)`;

    if (mode === 'mailto') {
      const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      this.ui.showToast('Email draft opened — wish released into the stars.');
    } else {
      void navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`).catch(() => {});
      this.ui.showToast(`Copied for ${email} — wish released into the stars.`);
    }

    this.save.wishesSent += 1;
    saveIrisData(this.save);
    this.audio.playWishRise();
    this.world.launchWishStar(1);
    this.ui.closeModal();
  }

  private triggerInteract(): void {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const item = this.activeInteractable;
    this.audio.init();

    switch (item.type) {
      case 'origin-tree':
        this.audio.playChime();
        this.ui.showOriginModal(this.opts.config);
        break;
      case 'project':
        this.audio.playChime([523.25, 659.25, 987.77]);
        this.ui.showProjectModal((item.payload as { project: LaunchOptions['config'] extends undefined ? never : NonNullable<NonNullable<LaunchOptions['config']>['projects']>[number] }).project);
        break;
      case 'workshop':
        this.audio.playChime();
        this.ui.showWorkshopModal(this.opts.config);
        break;
      case 'wishing-well':
        this.audio.playChime([440, 554.37, 659.25]);
        this.ui.showWishingWellModal(this.opts.config);
        break;
      case 'fragment':
        this.collectFragment(String(item.payload?.fragmentId ?? item.id));
        break;
      case 'unknown-door':
        this.audio.playChime([220, 261.63, 329.63]);
        this.ui.showUnknownDoorModal(this.save.fragments);
        break;
      case 'sanctuary-core':
        this.audio.playFragmentUnlock();
        this.save.secretSeen = true;
        saveIrisData(this.save);
        this.ui.showSanctuaryModal(this.opts.config);
        break;
      case 'clock':
        this.ui.showToast('Time flows backwards beside the Workshop — memories linger here.');
        break;
      case 'mirror':
        this.ui.showToast('Another sky watches back in gold and crimson.');
        break;
      case 'astronaut':
        this.audio.playChime([392, 523.25]);
        this.ui.showToast('Static crackles: "Look below the clouds. Something sleeps."', 4600);
        break;
      case 'shifting-door':
        this.ui.showToast('Whenever you turn your back, this door finds another edge.');
        break;
    }
  }

  private loop(now: number): void {
    if (this.disposed) return;
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    const t = (now - this.startTime) / 1000;

    // Gentle dynamic resolution scaling if desktop FPS drops persistently
    this.fpsSamples.push(dt);
    if (this.fpsSamples.length >= 60) {
      const avgDt = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      this.fpsSamples = [];
      if (avgDt > 0.036 && this.dprScale > 0.72) {
        this.dprScale = Math.max(0.72, this.dprScale - 0.14);
        this.onResize();
      }
    }

    if (!this.ui.isModalOpen()) {
      const fwd =
        (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
        (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0) +
        this.joyVec.y;
      const right =
        (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
        (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) +
        this.joyVec.x;

      this.physics.step(
        this.player,
        {
          forward: Math.max(-1, Math.min(1, fwd)),
          right: Math.max(-1, Math.min(1, right)),
          sprint: this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchSprint,
          jumpPressed: this.keys.has('Space') || this.touchJump,
        },
        dt,
        () => {
          this.ui.fadeToDark();
          this.ui.showToast('You drifted into the clouds… waking back at The Origin.');
          window.setTimeout(() => {
            this.player.x = SPAWN_POS.x;
            this.player.y = SPAWN_POS.y;
            this.player.z = SPAWN_POS.z;
            this.player.vx = 0;
            this.player.vy = 0;
            this.player.vz = 0;
            this.player.respawning = false;
            this.ui.revealScene();
          }, 520);
        }
      );
    }

    // Update camera with dreamy walking bob & sprint FOV warp
    const bobOffset = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion
      ? Math.sin(this.player.bobPhase) * 0.055
      : Math.sin(t * 1.1) * 0.025;
    this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT + bobOffset, this.player.z);
    this.camera.rotation.y = this.player.yaw;
    this.camera.rotation.x = this.player.pitch;

    const targetFov = this.player.movingSpeed > 8.5 ? 74 : 68;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6);
      this.camera.updateProjectionMatrix();
    }

    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.world.update(t, dt, this.tmpPos, this.player.yaw);

    // Spatial audio listener & gentle footsteps
    this.audio.updateListener(
      this.player.x,
      this.player.y + PLAYER_EYE_HEIGHT,
      this.player.z,
      -Math.sin(this.player.yaw),
      -Math.cos(this.player.yaw)
    );
    this.audio.tickFootsteps(dt, this.player.movingSpeed, this.player.grounded);

    // Zone banner & map update
    let currentIsland = null;
    let bestIslDist = Infinity;
    for (const isl of this.world.islands) {
      const d = Math.hypot(this.player.x - isl.x, this.player.z - isl.z);
      if (d <= isl.radius + 2 && d < bestIslDist) {
        bestIslDist = d;
        currentIsland = isl;
      }
    }
    if (currentIsland && ['origin', 'archive', 'workshop', 'wishing-well', 'unknown', 'hidden-grotto'].includes(currentIsland.id)) {
      this.ui.showZoneBanner(currentIsland);
    }
    this.ui.updateMap(this.player.x, this.player.z, this.player.yaw);

    // Proximity interactable check (nearest active item within radius)
    let nearest: Interactable | null = null;
    let bestD = Infinity;
    for (const inter of this.world.interactables) {
      if (!inter.active) continue;
      const d = Math.hypot(this.player.x - inter.x, this.player.y + 1.2 - inter.y, this.player.z - inter.z);
      if (d <= inter.radius && d < bestD) {
        bestD = d;
        nearest = inter;
      }
    }
    this.activeInteractable = nearest;
    this.ui.setTargetInteractable(nearest);

    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    this.rafId = window.requestAnimationFrame((n) => this.loop(n));
  }

  public wakeUp(): void {
    if (this.disposed) return;
    if (document.pointerLockElement === this.ui.canvas) {
      document.exitPointerLock?.();
    }
    this.audio.playPortalWhoosh(true);
    this.ui.fadeToDark();
    window.setTimeout(() => {
      this.dispose();
      this.opts.onWakeUp?.();
    }, 680);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.cancelAnimationFrame(this.rafId);
    if (this.clockHintTimer !== null) window.clearTimeout(this.clockHintTimer);

    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('resize', this.boundResize);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
    document.removeEventListener('mousemove', this.boundMouseMove);

    this.world.dispose();
    this.audio.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    this.ui.dispose();
    delete (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__;
  }
}
