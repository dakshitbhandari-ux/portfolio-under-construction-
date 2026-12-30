import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { DreamAudioEngine } from './audio';
import { DreamPhysics, PLAYER_EYE_HEIGHT, SPAWN_POS, type PlayerPhysicsState } from './physics';
import { buildTwilightEnvScene } from './shaders';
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
  private envRT: THREE.WebGLRenderTarget | null = null;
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
  private presented = false;
  private wakingUp = false;
  private wakeStart = 0;
  private secretEnding = false;
  private endingStart = 0;
  private stillSeconds = 0;
  private rippleTimer = 0;
  private baseFov = 68;

  private activeInteractable: Interactable | null = null;
  private rafId = 0;
  private disposed = false;
  private startTime = performance.now();
  private lastFrameTime = performance.now();
  private fpsSamples: number[] = [];
  private dprScale = 1;
  private clockHintTimer: number | null = null;
  private arrivalTimer: number | null = null;
  private arrivalTitleTimer: number | null = null;
  private readyFired = false;
  private tmpPos = new THREE.Vector3();
  private lookFwd = new THREE.Vector3();
  private toItem = new THREE.Vector3();

  private boundKeyDown = (e: KeyboardEvent) => this.onKeyDown(e);
  private boundKeyUp = (e: KeyboardEvent) => this.onKeyUp(e);
  private boundResize = () => this.onResize();
  private boundPointerLockChange = () => this.onPointerLockChange();
  private boundMouseMove = (e: MouseEvent) => this.onMouseMove(e);
  private boundMouseUp = () => { this.isDragging = false; };
  private boundContextLost = (e: Event) => {
    e.preventDefault();
    if (this.disposed) return;
    this.opts.onFatalError?.('context-lost', 'WebGL2 context lost');
    this.dispose();
  };

  constructor(opts: LaunchOptions) {
    this.opts = opts;
    this.save = loadIrisSave();
    if (typeof opts.initialMuted === 'boolean') this.save.muted = opts.initialMuted;

    this.physics = new DreamPhysics();
    this.audio = new DreamAudioEngine(this.save.muted);
    if (!opts.silentMount) {
      this.audio.init();
      this.audio.playPortalWhoosh(false);
    }

    this.player = {
      x: SPAWN_POS.x, y: SPAWN_POS.y, z: SPAWN_POS.z,
      vx: 0, vy: 0, vz: 0,
      yaw: 0, pitch: 0.08,
      grounded: true, coyoteTimer: 0.15, jumpBufferTimer: 0,
      bobPhase: 0, movingSpeed: 0, respawning: false,
    };

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#0A1826', 0.0072);

    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480);
    this.camera.rotation.order = 'YXZ';

    this.world = buildDreamWorld(opts.config, this.save.quality, this.save.fragments, this.save.secretUnlocked, opts.assetBase ?? './');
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
        onSetQuality: (q) => this.setQuality(q),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (mode, name, msg) => this.handleWishAction(mode, name, msg),
        onModalToggle: (open) => {
          if (open && document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook(),
      }
    );
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);
    if (opts.silentMount) this.ui.el.classList.add('is-silent-prep');

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== 'low',
        powerPreference: 'high-performance',
      });
    } catch (err) {
      this.world.dispose(); this.audio.dispose(); this.ui.dispose();
      throw err;
    }

    this.ui.canvas.addEventListener('webglcontextlost', this.boundContextLost, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;

    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const unmasked = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGL = /swiftshader|llvmpipe|software/i.test(unmasked);

    // Procedural Twilight PMREM IBL for genuine metallic bicycle & crystal reflections!
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envScene = buildTwilightEnvScene();
      this.envRT = pmrem.fromScene(envScene, 0.04);
      this.scene.environment = this.envRT.texture;
      (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.85;
      pmrem.dispose();
    } catch {}

    if (this.save.quality === 'high' && !isSoftwareGL) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    if (!isSoftwareGL) this.setupPostProcessing();

    this.onResize();
    this.bindEvents();

    // Precompile shaders silently behind video before rendering frame 1
    try { this.renderer.compile(this.scene, this.camera); } catch {}
    this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z);
    this.camera.rotation.y = this.player.yaw;
    this.camera.rotation.x = this.player.pitch;
    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0);
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    if (!opts.silentMount) this.presentWorld();

    // QA inspection hook
    (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x, y: this.player.y, z: this.player.z,
        yaw: this.player.yaw, pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        secretUnlocked: this.save.secretUnlocked,
        secretSeen: this.save.secretSeen,
        quality: this.save.quality, muted: this.save.muted,
        presented: this.presented, ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null,
      }),
      teleport: (x: number, y: number, z: number, yaw = 0, pitch = 0) => {
        this.player.x = x; this.player.y = y; this.player.z = z;
        this.player.vx = 0; this.player.vy = 0; this.player.vz = 0;
        this.player.yaw = yaw; this.player.pitch = pitch;
      },
      collectAll: () => FRAGMENT_IDS.forEach((id) => this.collectFragment(id)),
      triggerSecretEnding: () => this.startSecretEnding(),
    };

    this.lastFrameTime = performance.now();
    this.rafId = window.requestAnimationFrame((now) => this.loop(now));
  }

  public presentWorld(): void {
    if (this.presented || this.disposed) return;
    this.presented = true;
    this.ui.el.classList.remove('is-silent-prep');
    this.audio.init();
    this.ui.revealScene();

    // 10-second cinematic arrival (interruptible immediately on any movement!)
    // 0–3s clean scenery -> 3–6s butterfly & ambience -> 6–9s "You've finally arrived." -> 9–10s particle dissolve
    this.ui.setArrivalHidden(true);
    if (this.opts.reducedMotion) {
      this.ui.playArrivalTitle("You've finally arrived.", true);
      this.arrivalTimer = window.setTimeout(() => {
        if (this.disposed) return;
        this.ui.setArrivalHidden(false);
        this.ui.showZoneBanner(this.world.islands[0] ?? null);
      }, 900);
      return;
    }

    this.arrivalTitleTimer = window.setTimeout(() => {
      if (this.disposed || this.hasMoved) return;
      this.ui.playArrivalTitle("You've finally arrived.", false);
    }, 5800);

    this.arrivalTimer = window.setTimeout(() => {
      if (this.disposed || this.hasMoved) return;
      this.ui.setArrivalHidden(false);
      this.ui.showZoneBanner(this.world.islands[0] ?? null);
    }, 9200);

    this.clockHintTimer = window.setTimeout(() => {
      if (!this.hasMoved && !this.disposed) this.ui.showSpawnControlsHint(true);
    }, 9800);
  }

  public setMuted(muted: boolean): void {
    this.save.muted = Boolean(muted);
    this.audio.setMuted(this.save.muted);
    this.ui.setMuted(this.save.muted);
    saveIrisData(this.save);
  }

  public startSecretEnding(): void {
    if (this.disposed || this.secretEnding || this.wakingUp) return;
    this.secretEnding = true;
    this.endingStart = performance.now();
    this.save.secretSeen = true;
    saveIrisData(this.save);
    (window as Window & { __IRIS_MARK_AWAKENED__?: () => void }).__IRIS_MARK_AWAKENED__?.();

    if (document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
    this.ui.closePopovers();
    this.ui.closeModal();
    this.ui.setArrivalHidden(true);
    this.ui.showSpawnControlsHint(false);
    this.audio.fadeToSilence(4.5);
    this.ui.playArrivalTitle('Everything lived behind this eye.', Boolean(this.opts.reducedMotion));
  }

  private setupPostProcessing(): void {
    if (this.composer) { this.composer.dispose(); this.composer = null; this.bloomPass = null; }
    if (this.save.quality === 'low' || this.opts.reducedMotion) return;
    const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
      type: THREE.HalfFloatType,
    });
    const composer = new EffectComposer(this.renderer, rt);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      this.save.quality === 'high' ? 0.28 : 0.18,
      0.42,
      1.05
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
    const aspect = w / h;
    // Dynamic portrait FOV so narrow phones see the bicycle, welcome sign, tree crown & sky!
    this.baseFov = aspect < 1 ? Math.min(88, Math.max(72, Math.round((2 * Math.atan(Math.tan((44 * Math.PI) / 180) / aspect) * 180) / Math.PI))) : 68;
    this.camera.aspect = aspect;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    const pr = Math.max(0.7, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.bloomPass?.setSize(w, h);
    if (this.world.flowerMat.uniforms.uPixelRatio) this.world.flowerMat.uniforms.uPixelRatio.value = Math.min(pr, 2);
    if (this.world.flowerMat.uniforms.uMaxPx) this.world.flowerMat.uniforms.uMaxPx.value = w <= 640 ? 8.0 : 11.5;
    this.ui.updateResponsiveUI();
  }

  private requestPointerLook(): void {
    if (this.ui.isModalOpen()) return;
    this.audio.init();
    try { this.ui.canvas.requestPointerLock?.(); } catch {}
  }

  private bindEvents(): void {
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('resize', this.boundResize);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);
    document.addEventListener('mousemove', this.boundMouseMove);

    const canvas = this.ui.canvas;
    canvas.addEventListener('mousedown', (e) => {
      if (this.ui.isModalOpen()) return;
      this.audio.init(); this.isDragging = true; this.dragX = e.clientX; this.dragY = e.clientY;
    });
    window.addEventListener('mouseup', this.boundMouseUp);
    canvas.addEventListener('dblclick', () => this.requestPointerLook());

    let lookTouchId: number | null = null; let lastTx = 0; let lastTy = 0;
    canvas.addEventListener('touchstart', (e) => {
      if (this.ui.isModalOpen()) return;
      this.audio.init(); this.ui.enableTouchMode();
      const t = e.changedTouches[0]; if (!t) return;
      lookTouchId = t.identifier; lastTx = t.clientX; lastTy = t.clientY;
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (lookTouchId === null || this.ui.isModalOpen()) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === lookTouchId) {
          this.player.yaw -= (t.clientX - lastTx) * 0.0045;
          this.player.pitch = Math.max(-1.25, Math.min(1.25, this.player.pitch - (t.clientY - lastTy) * 0.004));
          lastTx = t.clientX; lastTy = t.clientY; this.markMoved();
        }
      }
    }, { passive: true });
    const endLook = () => { lookTouchId = null; };
    canvas.addEventListener('touchend', endLook, { passive: true });
    canvas.addEventListener('touchcancel', endLook, { passive: true });

    let joyId: number | null = null; let joyCenter = { x: 0, y: 0 };
    this.ui.joystick.addEventListener('touchstart', (e) => {
      this.audio.init(); const r = this.ui.joystick.getBoundingClientRect();
      joyCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      joyId = e.changedTouches[0]?.identifier ?? null;
    }, { passive: true });
    this.ui.joystick.addEventListener('touchmove', (e) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        if (t.identifier === joyId) {
          const dx = Math.max(-40, Math.min(40, t.clientX - joyCenter.x));
          const dy = Math.max(-40, Math.min(40, t.clientY - joyCenter.y));
          this.ui.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
          this.joyVec.x = dx / 40; this.joyVec.y = -dy / 40; this.markMoved();
        }
      }
    }, { passive: true });
    const resetJoy = () => { joyId = null; this.joyVec.x = 0; this.joyVec.y = 0; this.ui.joystickKnob.style.transform = ''; };
    this.ui.joystick.addEventListener('touchend', resetJoy, { passive: true });
    this.ui.joystick.addEventListener('touchcancel', resetJoy, { passive: true });

    this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener('touchstart', () => { this.touchJump = true; }, { passive: true });
    this.ui.el.querySelector('[data-touch="jump"]')?.addEventListener('touchend', () => { this.touchJump = false; }, { passive: true });
    this.ui.el.querySelector('[data-touch="sprint"]')?.addEventListener('touchstart', () => { this.touchSprint = !this.touchSprint; }, { passive: true });
    this.ui.el.querySelector('[data-touch="interact"]')?.addEventListener('click', () => this.triggerInteract());
  }

  private onPointerLockChange(): void {
    this.pointerLocked = document.pointerLockElement === this.ui.canvas;
    if (this.pointerLocked) this.ui.showSpawnControlsHint(false);
  }

  private onMouseMove(e: MouseEvent): void {
    if (this.ui.isModalOpen() || !this.presented || this.secretEnding) return;
    if (this.pointerLocked) {
      this.player.yaw -= e.movementX * 0.0022;
      this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - e.movementY * 0.002));
      this.markMoved();
    } else if (this.isDragging) {
      const dx = e.clientX - this.dragX; const dy = e.clientY - this.dragY;
      this.dragX = e.clientX; this.dragY = e.clientY;
      this.player.yaw -= dx * 0.0042;
      this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - dy * 0.0038));
      this.markMoved();
    }
  }

  private onKeyDown(e: KeyboardEvent): void {
    const code = e.code;
    const target = e.target as HTMLElement | null;
    if (code === 'Escape') {
      if (this.ui.isModalOpen()) this.ui.closeModal();
      else this.ui.closePopovers();
      return;
    }
    if ((target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) || !this.presented || this.secretEnding) return;
    this.keys.add(code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) this.markMoved();
    if (code === 'KeyE') this.triggerInteract();
    else if (code === 'KeyM') this.ui.toggleMap();
  }

  private onKeyUp(e: KeyboardEvent): void { this.keys.delete(e.code); }

  private markMoved(): void {
    if (this.hasMoved) return;
    this.hasMoved = true;
    if (this.arrivalTitleTimer !== null) {
      window.clearTimeout(this.arrivalTitleTimer);
      this.arrivalTitleTimer = null;
    }
    if (this.arrivalTimer !== null) {
      window.clearTimeout(this.arrivalTimer);
      this.arrivalTimer = null;
    }
    this.ui.setArrivalHidden(false);
    this.ui.dimControlsHint();
    this.audio.init();
  }

  private toggleMute(): void {
    this.save.muted = !this.save.muted;
    this.audio.setMuted(this.save.muted);
    this.ui.setMuted(this.save.muted);
    saveIrisData(this.save);
    this.opts.onMuteChange?.(this.save.muted);
  }

  private setQuality(q: QualityPreset): void {
    this.save.quality = q; this.dprScale = 1;
    this.ui.setQuality(q); this.setupPostProcessing(); this.onResize();
    saveIrisData(this.save);
    this.ui.showToast(`Graphics: ${q.toUpperCase()}`);
  }

  private resetProgress(): void {
    this.save.fragments = []; this.save.secretUnlocked = false; this.save.secretSeen = false; this.save.wishesSent = 0;
    saveIrisData(this.save);
    this.ui.setFragmentCount(0, []);
    this.ui.showToast('Fragment progress reset — re-enter to restore every orb.');
  }

  private collectFragment(fragId: string): void {
    if (this.save.fragments.includes(fragId)) return;
    this.save.fragments.push(fragId);
    this.world.setFragmentCollected(fragId);
    this.world.triggerRipple(this.player.x, this.player.z, 1.4);
    this.audio.playFragmentUnlock();
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);

    if (this.save.fragments.length >= FRAGMENT_IDS.length) {
      this.save.secretUnlocked = true;
      this.world.unlockUnknownDoor(true);
      this.ui.showToast('All 5 Iris Fragments gathered — enter The Unknown Gate.', 4500);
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
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.ui.showToast('Email draft opened — wish released into the stars.');
    } else {
      void navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`).catch(() => {});
      this.ui.showToast(`Copied for ${email} — wish released into the stars.`);
    }
    this.save.wishesSent += 1; saveIrisData(this.save);
    this.audio.playWishRise(); this.world.launchWishStar(1); this.world.triggerRipple(0, -56, 1.2);
    this.ui.closeModal();
  }

  private triggerInteract(): void {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const item = this.activeInteractable;
    this.audio.init();
    switch (item.type) {
      case 'origin-tree': this.audio.playChime(); this.ui.showOriginModal(this.opts.config); break;
      case 'project': this.audio.playChime([523.25, 659.25, 987.77]); this.ui.showProjectModal((item.payload as { project: NonNullable<NonNullable<LaunchOptions['config']>['projects']>[number] }).project); break;
      case 'workshop': this.audio.playChime(); this.ui.showWorkshopModal(this.opts.config); break;
      case 'wishing-well': this.audio.playChime([440, 554.37, 659.25]); this.world.triggerRipple(0, -56, 1.0); this.ui.showWishingWellModal(this.opts.config); break;
      case 'fragment': this.collectFragment(String(item.payload?.fragmentId ?? item.id)); break;
      case 'unknown-door': this.audio.playChime([220, 261.63, 329.63]); this.ui.showUnknownDoorModal(this.save.fragments); break;
      case 'sanctuary-core':
        this.audio.playFragmentUnlock();
        this.startSecretEnding();
        break;
      case 'clock': this.ui.showToast('Time flows backwards beside the Workshop — memories linger here.'); break;
      case 'mirror': this.ui.showToast('Another dusk watches back across the water.'); break;
      case 'astronaut': this.audio.playChime([392, 523.25]); this.ui.showToast('Static crackles: "Look below the clouds. Something sleeps."', 4600); break;
      case 'shifting-door': this.ui.showToast('Whenever you turn your back, this door finds another edge.'); break;
    }
  }

  private loop(now: number): void {
    if (this.disposed) return;
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    const t = (now - this.startTime) / 1000;

    // Cinematic Secret Ending: flowers ascend, islands rearrange, giant eye awakens, camera pulls far back!
    if (this.secretEnding) {
      const dur = this.opts.reducedMotion ? 900 : 5400;
      const ep = Math.min(1, (now - this.endingStart) / dur);
      const ease = 1 - Math.pow(1 - ep, 2.4);
      this.world.setEndingProgress(ease);
      this.camera.position.set(0, 12 + ease * 34, -92 + ease * 212);
      this.camera.lookAt(0, 12 + ease * 10, -140);
      this.camera.fov = this.baseFov + ease * 18;
      this.camera.updateProjectionMatrix();
      this.tmpPos.copy(this.camera.position);
      this.world.update(t, dt, this.tmpPos, 0, 0);
      if (ep > 0.82) this.ui.fadeToDark();
      if (this.composer) this.composer.render();
      else this.renderer.render(this.scene, this.camera);
      if (ep >= 1) {
        const finalMuted = this.save.muted;
        this.dispose();
        this.opts.onWakeUp?.({ muted: finalMuted, secretSeen: true });
        return;
      }
      this.rafId = window.requestAnimationFrame((n) => this.loop(n));
      return;
    }

    if (this.wakingUp) {
      const wp = Math.min(1, (now - this.wakeStart) / (this.opts.reducedMotion ? 320 : 980));
      this.world.setWakeProgress(wp);
      this.camera.fov = this.baseFov + wp * 22;
      this.camera.updateProjectionMatrix();
      this.tmpPos.set(this.player.x, this.player.y, this.player.z);
      this.world.update(t, dt, this.tmpPos, this.player.yaw, 0);
      if (this.composer) this.composer.render();
      else this.renderer.render(this.scene, this.camera);
      if (wp >= 1) {
        const finalMuted = this.save.muted;
        this.dispose();
        this.opts.onWakeUp?.({ muted: finalMuted, secretSeen: false });
        return;
      }
      this.rafId = window.requestAnimationFrame((n) => this.loop(n));
      return;
    }

    this.fpsSamples.push(dt);
    if (this.fpsSamples.length >= 60) {
      const avgDt = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      this.fpsSamples = [];
      if (avgDt > 0.036 && this.dprScale > 0.72) { this.dprScale = Math.max(0.72, this.dprScale - 0.14); this.onResize(); }
    }

    if (this.presented && !this.ui.isModalOpen()) {
      const fwd = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0) + this.joyVec.y;
      const right = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) + this.joyVec.x;
      this.physics.step(this.player, {
        forward: Math.max(-1, Math.min(1, fwd)),
        right: Math.max(-1, Math.min(1, right)),
        sprint: this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchSprint,
        jumpPressed: this.keys.has('Space') || this.touchJump,
      }, dt, () => {
        this.ui.fadeToDark(); this.ui.showToast('You drifted into the clouds — waking back at The Origin.');
        window.setTimeout(() => {
          this.player.x = SPAWN_POS.x; this.player.y = SPAWN_POS.y; this.player.z = SPAWN_POS.z;
          this.player.vx = 0; this.player.vy = 0; this.player.vz = 0; this.player.respawning = false;
          this.ui.revealScene();
        }, 520);
      });
    }

    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + dt : 0;
    this.rippleTimer += dt;
    if (this.rippleTimer > 1.8 && this.player.movingSpeed > 1.0) { this.rippleTimer = 0; this.world.triggerRipple(this.player.x, this.player.z, 0.72); }

    const bobOffset = this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(t * 1.1) * 0.02;
    this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT + bobOffset, this.player.z);
    this.camera.rotation.y = this.player.yaw; this.camera.rotation.x = this.player.pitch;

    const targetFov = this.player.movingSpeed > 8.5 ? this.baseFov + 6 : this.baseFov;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) { this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 6); this.camera.updateProjectionMatrix(); }

    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.world.update(t, dt, this.tmpPos, this.player.yaw, this.stillSeconds);

    if (this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw));
      this.audio.tickFootsteps(dt, this.player.movingSpeed, this.player.grounded);

      let currentIsland = null; let bestIslDist = Infinity;
      for (const isl of this.world.islands) {
        const d = Math.hypot(this.player.x - isl.x, this.player.z - isl.z);
        if (d <= isl.radius + 2.5 && d < bestIslDist) { bestIslDist = d; currentIsland = isl; }
      }
      if (this.save.secretUnlocked && this.player.z < -108.5 && Math.abs(this.player.x) < 12) {
        currentIsland = { id: 'sanctuary', label: 'Lucid Sanctuary', subtitle: 'Heart of the Iris', x: 0, y: 9.8, z: -118, radius: 10, color: '#3DE0A8' };
      } else if (Math.hypot(this.player.x - 56.5, this.player.z + 26.5) < 9.5) {
        currentIsland = { id: 'workshop-spire', label: 'Chrono-Reverse Dial', subtitle: 'Where Time Runs Backwards', x: 56.5, y: 4.0, z: -26.5, radius: 4, color: '#FFE6A3' };
      }
      if (currentIsland) this.ui.showZoneBanner(currentIsland);
      this.ui.updateMap(this.player.x, this.player.z, this.player.yaw);

      // Facing-biased proximity interactable selection (items behind the player never hijack prompt!)
      this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let nearest: Interactable | null = null; let bestScore = Infinity;
      for (const inter of this.world.interactables) {
        if (!inter.active) continue;
        const d = Math.hypot(this.player.x - inter.x, this.player.y + 1.2 - inter.y, this.player.z - inter.z);
        if (d > inter.radius) continue;
        this.toItem.set(inter.x - this.player.x, 0, inter.z - this.player.z);
        const hLen = this.toItem.length();
        const dot = hLen > 0.3 ? this.toItem.divideScalar(hLen).dot(this.lookFwd) : 1;
        if (dot < 0.05 && d > 1.8) continue;
        const score = d * (1.25 - dot * 0.45);
        if (score < bestScore) { bestScore = score; nearest = inter; }
      }
      if (nearest?.id === 'unknown-door') {
        const rem = Math.max(0, FRAGMENT_IDS.length - this.save.fragments.length);
        nearest = { ...nearest, prompt: `Collect ${rem} more Iris fragment${rem === 1 ? '' : 's'} (${this.save.fragments.length}/${FRAGMENT_IDS.length})` };
      }
      this.activeInteractable = nearest;
      this.ui.setTargetInteractable(nearest);
    }

    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    if (!this.readyFired) { this.readyFired = true; this.opts.onReady?.(); }
    this.rafId = window.requestAnimationFrame((n) => this.loop(n));
  }

  public wakeUp(): void {
    if (this.disposed || this.wakingUp || this.secretEnding) return;
    this.wakingUp = true; this.wakeStart = performance.now();
    if (document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
    this.audio.playPortalWhoosh(true);
    this.ui.closePopovers(); this.ui.closeModal(); this.ui.setArrivalHidden(true); this.ui.fadeToDark();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.cancelAnimationFrame(this.rafId);
    if (this.clockHintTimer !== null) window.clearTimeout(this.clockHintTimer);
    if (this.arrivalTimer !== null) window.clearTimeout(this.arrivalTimer);
    if (this.arrivalTitleTimer !== null) window.clearTimeout(this.arrivalTitleTimer);

    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('resize', this.boundResize);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
    document.removeEventListener('mousemove', this.boundMouseMove);
    window.removeEventListener('mouseup', this.boundMouseUp);
    this.ui.canvas.removeEventListener('webglcontextlost', this.boundContextLost);

    this.envRT?.dispose();
    this.world.dispose();
    this.audio.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    this.ui.dispose();
    delete (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__;
  }
}
