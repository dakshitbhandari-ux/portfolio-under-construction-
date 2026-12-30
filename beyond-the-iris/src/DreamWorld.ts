import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { DreamAudioEngine } from './audio';
import { ATMOSPHERE_PRESETS, CORE_ISLAND_IDS, FRAGMENT_IDS, resolveLocalAtmosphere } from './constants';
import { DreamEventManager } from './events';
import { DreamPhysics, PLAYER_EYE_HEIGHT, SPAWN_POS, type PlayerPhysicsState } from './physics';
import { createProjectUniverse, type ProjectUniverseHandle } from './projectPortals';
import { buildTwilightEnvScene } from './shaders';
import { loadIrisSave, saveIrisData } from './storage';
import { DreamUI } from './ui';
import { buildDreamWorld, type DreamWorldHandles } from './worldBuilder';
import type { AtmosphereId, EndingKind, Interactable, IrisSaveData, LaunchOptions, PortfolioProject, QualityPreset } from './types';

export class DreamWorldController {
  private opts: LaunchOptions;
  private save: IrisSaveData;
  private ui: DreamUI;
  private audio: DreamAudioEngine;
  private physics: DreamPhysics;
  private events: DreamEventManager;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private world: DreamWorldHandles;
  private activePortal: ProjectUniverseHandle | null = null;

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

  private otherSide = false;
  private seatedBench = false;
  private photoMode = false;
  private flightMode = false;
  private slowTime = false;
  private gravityPulse = false;
  private dreamVision = false;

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
    this.events = new DreamEventManager(Boolean(opts.reducedMotion), (id, label) => {
      if (this.presented && !this.activePortal && !this.secretEnding) {
        this.audio.playEventCue(id);
        this.ui.showToast(`World Event — ${label}`, 3800);
      }
    });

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
    const initialAtmo: AtmosphereId = this.save.atmosphereAuto ? resolveLocalAtmosphere() : this.save.atmosphere;
    const atmoCfg = ATMOSPHERE_PRESETS[initialAtmo] || ATMOSPHERE_PRESETS.midnight;
    this.scene.fog = new THREE.FogExp2(atmoCfg.fog, this.computeFogDensity(atmoCfg.fogDensity));

    this.camera = new THREE.PerspectiveCamera(68, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 480);
    this.camera.rotation.order = 'YXZ';

    this.world = buildDreamWorld(
      opts.config,
      this.save.quality,
      this.save.fragments,
      this.save.secretUnlocked,
      opts.assetBase ?? './'
    );
    this.world.applyAtmosphere(initialAtmo);
    this.world.applyUnknownRestoration(this.save.fragments.length);
    this.world.lumi.setEnabled(this.save.lumiEnabled);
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
        onSetLumi: (on) => {
          this.save.lumiEnabled = on;
          this.world.lumi.setEnabled(on);
          saveIrisData(this.save);
          this.ui.showToast(on ? 'Lumi returned.' : 'Lumi resting quietly.');
        },
        onSetAtmosphere: (id) => this.setAtmosphere(id),
        onToggleLucid: (k) => this.toggleLucidAbility(k),
        onFastTravel: (islandId) => this.fastTravel(islandId),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (mode, name, msg) => this.handleWishAction(mode, name, msg),
        onModalToggle: (open) => {
          if (open && document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
        },
        onRequestLook: () => this.requestPointerLook(),
        onExitPortal: () => this.exitProjectUniverse(),
        onPhotoChange: (fov, grade) => {
          this.camera.fov = fov;
          this.camera.updateProjectionMatrix();
          this.ui.canvas.style.filter = grade === 'none' ? '' : grade;
        },
        onPhotoCapture: () => {
          try {
            const url = this.ui.canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = url;
            a.download = `beyond-the-iris-${Date.now()}.png`;
            a.click();
            this.ui.showToast('Snapshot saved.');
          } catch {
            this.ui.showToast('Snapshot blocked by browser.');
          }
        },
        onPhotoClose: () => {
          this.photoMode = false;
          this.camera.fov = this.baseFov;
          this.camera.updateProjectionMatrix();
        },
        onInfiniteLoopWake: () => this.wakeUp('infinite-loop'),
        getSave: () => this.save,
      }
    );
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);
    this.syncLucidUI();
    if (opts.silentMount) this.ui.el.classList.add('is-silent-prep');

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.ui.canvas,
        antialias: this.save.quality !== 'low',
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true, // required for Photo Mode PNG capture!
      });
    } catch (err) {
      this.world.dispose(); this.audio.dispose(); this.ui.dispose();
      throw err;
    }

    this.ui.canvas.addEventListener('webglcontextlost', this.boundContextLost, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = atmoCfg.exposure;

    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const unmasked = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftwareGL = /swiftshader|llvmpipe|software/i.test(unmasked);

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

    // Silent shader precompile + frame 1 render
    try { this.renderer.compile(this.scene, this.camera); } catch {}
    this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z);
    this.camera.rotation.y = this.player.yaw;
    this.camera.rotation.x = this.player.pitch;
    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.world.update(0, 0.016, this.tmpPos, this.player.yaw, 0, 1);
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    if (!opts.silentMount) this.presentWorld();

    // QA inspection hook
    (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x, y: this.player.y, z: this.player.z,
        yaw: this.player.yaw, pitch: this.player.pitch,
        fragments: [...this.save.fragments],
        memories: [...this.save.memories],
        achievements: [...this.save.achievements],
        discoveredIslands: [...this.save.discoveredIslands],
        otherSide: this.otherSide,
        inPortal: this.activePortal?.themeId ?? null,
        lumiState: this.world.lumi.getState(),
        lucidUnlocked: this.save.lucidUnlocked,
        flightMode: this.flightMode,
        slowTime: this.slowTime,
        gravityPulse: this.gravityPulse,
        dreamVision: this.dreamVision,
        secretUnlocked: this.save.secretUnlocked,
        secretSeen: this.save.secretSeen,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null,
      }),
      teleport: (x: number, y: number, z: number, yaw = 0, pitch = 0) => {
        this.seatedBench = false;
        this.player.x = x; this.player.y = y; this.player.z = z;
        this.player.vx = 0; this.player.vy = 0; this.player.vz = 0;
        this.player.yaw = yaw; this.player.pitch = pitch;
      },
      collectAll: () => FRAGMENT_IDS.forEach((id) => this.collectFragment(id)),
      toggleOtherSide: () => this.toggleOtherSide(),
      enterPortal: (id: string) => {
        const p = (this.opts.config?.projects ?? []).find((x) => x.id === id);
        if (p) this.enterProjectUniverse(p);
      },
      exitPortal: () => this.exitProjectUniverse(),
      triggerEvent: (id: Parameters<DreamEventManager['trigger']>[0]) => this.events.trigger(id),
      openPassport: () => this.ui.showPassportModal(this.save),
      openBuilder: () => this.ui.showWorkshopBuilderModal(this.opts.config),
      triggerSecretEnding: () => this.startSecretEnding(),
    };

    this.lastFrameTime = performance.now();
    this.rafId = window.requestAnimationFrame((now) => this.loop(now));
  }

  private computeFogDensity(base: number): number {
    // 3+ Iris Fragments clear the dense mist partially inside The Unknown!
    return this.save.fragments.length >= 3 ? base * 0.72 : base;
  }

  private awardAchievement(id: string, title?: string): void {
    if (this.save.achievements.includes(id)) return;
    this.save.achievements.push(id);
    saveIrisData(this.save);
    if (title) this.ui.showToast(`Achievement — ${title}`, 3400);
  }

  private recordMemory(id: string): void {
    if (this.save.memories.includes(id)) return;
    this.save.memories.push(id);
    if (this.save.memories.length >= 6) this.awardAchievement('memory-keeper', 'Keeper of Memories');
    saveIrisData(this.save);
  }

  private syncLucidUI(): void {
    this.ui.setLucidVisible(this.save.lucidUnlocked, {
      flight: this.flightMode,
      slow: this.slowTime,
      gravity: this.gravityPulse,
      vision: this.dreamVision,
    });
  }

  private setAtmosphere(choice: AtmosphereId | 'auto'): void {
    if (choice === 'auto') {
      this.save.atmosphereAuto = true;
      const resolved = resolveLocalAtmosphere();
      this.save.atmosphere = resolved;
      this.world.applyAtmosphere(resolved);
      const p = ATMOSPHERE_PRESETS[resolved];
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.color.set(p.fog);
        this.scene.fog.density = this.computeFogDensity(p.fogDensity);
      }
      this.renderer.toneMappingExposure = p.exposure;
      this.ui.showAtmosphereLabel(resolved);
    } else {
      this.save.atmosphereAuto = false;
      this.save.atmosphere = choice;
      const p = ATMOSPHERE_PRESETS[choice];
      this.world.applyAtmosphere(choice);
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.color.set(p.fog);
        this.scene.fog.density = this.computeFogDensity(p.fogDensity);
      }
      this.renderer.toneMappingExposure = p.exposure;
      this.ui.showAtmosphereLabel(choice);
    }
    saveIrisData(this.save);
  }

  private toggleLucidAbility(kind: 'flight' | 'slow' | 'gravity' | 'vision'): void {
    if (!this.save.lucidUnlocked) {
      this.ui.showToast('Gather all 5 Iris Fragments to unlock Lucid Mode.');
      return;
    }
    this.awardAchievement('lucid-dreamer', 'Lucid Dreamer');
    if (kind === 'flight') {
      this.flightMode = !this.flightMode;
      this.ui.showToast(this.flightMode ? 'Flight ON — Space up, Shift down' : 'Flight OFF');
    } else if (kind === 'slow') {
      this.slowTime = !this.slowTime;
      if (this.slowTime) this.awardAchievement('time-traveller', 'Time Traveller');
      this.ui.showToast(this.slowTime ? 'Time slowed (0.25×)' : 'Normal time restored');
    } else if (kind === 'gravity') {
      this.gravityPulse = !this.gravityPulse;
      this.world.pulseGravity(this.tmpPos, this.gravityPulse);
      this.ui.showToast(this.gravityPulse ? 'Gravity inverted around rocks' : 'Gravity settled');
    } else {
      this.dreamVision = !this.dreamVision;
      this.world.setDreamVision(this.dreamVision);
      this.ui.showToast(this.dreamVision ? 'Dream Vision ON — hidden paths revealed' : 'Dream Vision OFF');
    }
    this.syncLucidUI();
  }

  private toggleOtherSide(): void {
    this.otherSide = !this.otherSide;
    this.world.setParallelMode(this.otherSide, this.save.echoCrystals);
    this.audio.setParallelMode(this.otherSide);
    if (this.otherSide) {
      this.save.realityShifts += 1;
      this.recordMemory('mem-other-side');
      this.awardAchievement('beyond-reality', 'Beyond Reality');
      saveIrisData(this.save);
      if (this.scene.fog instanceof THREE.FogExp2) this.scene.fog.color.set('#1C060E');
      this.ui.showToast('THE OTHER SIDE — Find the 3 Crimson Echoes', 4400);
    } else {
      const p = ATMOSPHERE_PRESETS[this.save.atmosphere];
      if (this.scene.fog instanceof THREE.FogExp2) this.scene.fog.color.set(p.fog);
      this.ui.showToast('Returned through the mirror.');
    }
  }

  private enterProjectUniverse(project: PortfolioProject): void {
    if (this.activePortal) this.exitProjectUniverse();
    this.activePortal = createProjectUniverse(project, this.opts.assetBase ?? './');
    this.awardAchievement('observer', 'The Observer');
    this.recordMemory(`mem-portal-${project.id}`);
    this.ui.showZoneBanner({ id: `portal-${project.id}`, label: project.title, subtitle: project.category, x: 0, y: 0, z: 0, radius: 1, color: project.accent });
    this.ui.showProjectPortalBar(project, this.opts.config);
    this.ui.setTargetInteractable(null);
    this.audio.playChime([523.25, 659.25, 987.77]);
  }

  private exitProjectUniverse(): void {
    if (!this.activePortal) return;
    this.activePortal.dispose();
    this.activePortal = null;
    this.ui.showProjectPortalBar(null);
    this.ui.showZoneBanner(this.world.islands.find((i) => i.id === 'archive') ?? null);
  }

  private fastTravel(islandId: string): void {
    const isl = this.world.islands.find((i) => i.id === islandId);
    if (!isl) return;
    this.exitProjectUniverse();
    this.seatedBench = false;
    this.player.x = isl.x;
    this.player.y = isl.y + 0.45;
    this.player.z = isl.z + (isl.id === 'origin' ? 14 : Math.min(8, isl.radius * 0.45));
    this.player.vx = 0; this.player.vy = 0; this.player.vz = 0;
    this.ui.showToast(`Drifted to ${isl.label}`);
  }

  public presentWorld(): void {
    if (this.presented || this.disposed) return;
    this.presented = true;
    this.ui.el.classList.remove('is-silent-prep');
    this.audio.init();
    this.ui.revealScene();

    this.ui.setArrivalHidden(true);
    if (this.opts.reducedMotion) {
      this.ui.playArrivalTitle("You've finally arrived.", true);
      this.arrivalTimer = window.setTimeout(() => {
        if (this.disposed) return;
        this.ui.setArrivalHidden(false);
        this.ui.showZoneBanner(this.world.islands.find((i) => i.id === 'origin') ?? this.world.islands[0] ?? null);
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
      this.ui.showZoneBanner(this.world.islands.find((i) => i.id === 'origin') ?? this.world.islands[0] ?? null);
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
    this.exitProjectUniverse();
    this.secretEnding = true;
    this.endingStart = performance.now();
    this.save.secretSeen = true;
    this.awardAchievement('awakened', 'The Awakened');
    saveIrisData(this.save);
    (window as Window & { __IRIS_MARK_AWAKENED__?: () => void }).__IRIS_MARK_AWAKENED__?.();

    if (document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
    this.ui.closePopovers();
    this.ui.closeModal();
    this.ui.setArrivalHidden(true);
    this.ui.showSpawnControlsHint(false);
    this.audio.fadeToSilence(4.5);
    this.ui.playArrivalTitle('You were never inside my dream.', Boolean(this.opts.reducedMotion));
  }

  private setupPostProcessing(): void {
    if (this.composer) { this.composer.dispose(); this.composer = null; this.bloomPass = null; }
    if (this.save.quality === 'low' || this.opts.reducedMotion) return;
    const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { type: THREE.HalfFloatType });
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
    if (this.ui.isModalOpen() || !this.presented || this.secretEnding || this.seatedBench) return;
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
      if (this.photoMode) { this.photoMode = false; this.ui.setPhotoMode(false); return; }
      if (this.activePortal) { this.exitProjectUniverse(); return; }
      if (this.ui.isModalOpen()) this.ui.closeModal();
      else this.ui.closePopovers();
      return;
    }
    if ((target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) || !this.presented || this.secretEnding) return;
    this.keys.add(code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      this.seatedBench = false;
      this.markMoved();
    }
    if (code === 'KeyE') this.triggerInteract();
    else if (code === 'KeyM') this.ui.toggleMap();
    else if (code === 'KeyL') {
      this.world.lumi.summon(this.tmpPos, this.player.yaw);
      this.audio.playLumiChime();
    } else if (code === 'KeyP') {
      this.photoMode = !this.photoMode;
      this.ui.setPhotoMode(this.photoMode);
    } else if (code === 'KeyF') this.toggleLucidAbility('flight');
    else if (code === 'KeyT') this.toggleLucidAbility('slow');
    else if (code === 'KeyG') this.toggleLucidAbility('gravity');
    else if (code === 'KeyV') this.toggleLucidAbility('vision');
  }

  private onKeyUp(e: KeyboardEvent): void { this.keys.delete(e.code); }

  private markMoved(): void {
    if (this.hasMoved) return;
    this.hasMoved = true;
    if (this.arrivalTitleTimer !== null) { window.clearTimeout(this.arrivalTitleTimer); this.arrivalTitleTimer = null; }
    if (this.arrivalTimer !== null) { window.clearTimeout(this.arrivalTimer); this.arrivalTimer = null; }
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
    this.save.fragments = [];
    this.save.memories = [];
    this.save.echoCrystals = [];
    this.save.realityShifts = 0;
    this.save.secretUnlocked = false;
    this.save.secretSeen = false;
    this.save.lucidUnlocked = false;
    this.save.wishesSent = 0;
    this.save.achievements = ['first-awakening'];
    this.flightMode = false; this.slowTime = false; this.gravityPulse = false; this.dreamVision = false;
    saveIrisData(this.save);
    this.world.applyUnknownRestoration(0);
    this.ui.setFragmentCount(0, []);
    this.syncLucidUI();
    this.ui.showToast('Dream progress reset cleanly.');
  }

  private collectFragment(fragId: string): void {
    if (this.save.fragments.includes(fragId)) return;
    this.save.fragments.push(fragId);
    this.world.setFragmentCollected(fragId);
    this.world.applyUnknownRestoration(this.save.fragments.length);
    this.world.triggerRipple(this.player.x, this.player.z, 1.4);
    this.audio.playFragmentUnlock();
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);

    const n = this.save.fragments.length;
    if (this.scene.fog instanceof THREE.FogExp2 && n >= 3) {
      const p = ATMOSPHERE_PRESETS[this.save.atmosphere];
      this.scene.fog.density = this.computeFogDensity(p.fogDensity);
    }

    if (n === 1) this.ui.showToast('1/5 — Ancient symbols awaken inside The Unknown.', 4200);
    else if (n === 2) this.ui.showToast('2/5 — Floating ruins begin reassembling.', 4200);
    else if (n === 3) this.ui.showToast('3/5 — The dense mist begins to part.', 4200);
    else if (n === 4) this.ui.showToast('4/5 — The giant statues open their eyes.', 4200);
    else if (n >= FRAGMENT_IDS.length) {
      this.save.secretUnlocked = true;
      this.save.lucidUnlocked = true;
      this.awardAchievement('collector', 'The Collector');
      this.world.unlockUnknownDoor(true);
      this.syncLucidUI();
      this.ui.showToast('5/5 — The Unknown Gate opens & Lucid Mode unlocked!', 4800);
    }
    saveIrisData(this.save);
  }

  private handleWishAction(mode: 'mailto' | 'copy', name: string, msg: string): void {
    const email = this.opts.config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    const subject = `Wish / Enquiry from ${name} (Beyond the Iris)`;
    const body = `Hi Dakshit,\n\nName: ${name}\nMessage:\n${msg}\n\n— Sent from Beyond the Iris (dakshit.xyz)`;
    if (mode === 'mailto') {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.ui.showToast('Email draft opened — lantern released into the stars.');
    } else {
      void navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`).catch(() => {});
      this.ui.showToast(`Copied for ${email} — lantern released into the stars.`);
    }
    this.save.wishesSent += 1;
    this.awardAchievement('stargazer', 'Stargazer');
    saveIrisData(this.save);
    this.audio.playWishRise(); this.world.launchWishStar(1); this.world.triggerRipple(0, -56, 1.2);
    this.ui.closeModal();
  }

  private triggerInteract(): void {
    if (this.ui.isModalOpen() || !this.activeInteractable) return;
    const item = this.activeInteractable;
    this.audio.init();
    switch (item.type) {
      case 'origin-tree':
        this.recordMemory('mem-tree'); this.audio.playChime(); this.ui.showOriginModal(this.opts.config); break;
      case 'origin-bench':
        this.seatedBench = !this.seatedBench;
        this.recordMemory('mem-bench'); this.awardAchievement('stargazer', 'Stargazer');
        this.ui.showToast(this.seatedBench ? 'Sitting quietly — press any move key to stand.' : 'Stood up.');
        break;
      case 'origin-cabin':
        this.recordMemory('mem-cabin'); this.audio.playChime(); this.ui.showOriginCabinModal(); break;
      case 'project':
        this.enterProjectUniverse((item.payload as { project: PortfolioProject }).project); break;
      case 'workshop':
      case 'workshop-builder':
        this.recordMemory('mem-builder'); this.audio.playChime(); this.ui.showWorkshopBuilderModal(this.opts.config); break;
      case 'workshop-mini-eye':
        this.recordMemory('mem-infinite'); this.save.infiniteLoopSeen = true; saveIrisData(this.save);
        this.audio.playChime([392, 523.25, 659.25]); this.ui.showInfiniteLoopModal(); break;
      case 'abandoned-pc':
        this.audio.playChime([293.66, 440]);
        this.ui.showToast('Terminal note: "Click the eye twice if you forget how far curiosity goes."', 4600);
        break;
      case 'wishing-well':
        this.audio.playChime([440, 554.37, 659.25]); this.world.triggerRipple(0, -56, 1.0);
        this.ui.showWishingWellModal(this.opts.config); break;
      case 'fragment':
        this.collectFragment(String(item.payload?.fragmentId ?? item.id)); break;
      case 'echo-crystal': {
        const eid = String(item.payload?.echoId ?? item.id);
        if (!this.save.echoCrystals.includes(eid)) {
          this.save.echoCrystals.push(eid);
          this.world.setEchoCollected(eid);
          this.audio.playFragmentUnlock();
          saveIrisData(this.save);
          this.ui.showToast(`Crimson Echo absorbed (${this.save.echoCrystals.length}/3)`);
        }
        break;
      }
      case 'unknown-door':
        this.audio.playChime([220, 261.63, 329.63]); this.ui.showUnknownDoorModal(this.save.fragments); break;
      case 'sanctuary-core':
        this.audio.playFragmentUnlock(); this.startSecretEnding(); break;
      case 'clock':
        this.recordMemory('mem-clock'); this.awardAchievement('time-traveller', 'Time Traveller');
        this.ui.showToast('Time flows backwards beside The Workshop.'); break;
      case 'mirror':
        this.toggleOtherSide(); break;
      case 'astronaut':
        this.recordMemory('mem-astro'); this.audio.playChime([392, 523.25]);
        this.ui.showToast('Static crackles: "Look below the clouds. Something sleeps."', 4600); break;
      case 'shifting-door':
        this.ui.showToast('Whenever you turn your back, this door finds another edge.'); break;
    }
  }

  private loop(now: number): void {
    if (this.disposed) return;
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    const t = (now - this.startTime) / 1000;

    // Inside lazy themed Archive Project Universe sub-scene!
    if (this.activePortal) {
      this.activePortal.update(t);
      this.camera.position.set(Math.sin(t * 0.25) * 2.2, 3.6 + Math.sin(t * 0.4) * 0.18, 5.2);
      this.camera.lookAt(0, 4.0, -10.5);
      this.renderer.render(this.activePortal.scene, this.camera);
      this.rafId = window.requestAnimationFrame((n) => this.loop(n));
      return;
    }

    // Ending 03 — The Hidden Truth: freeze waterfalls, ascend flowers, islands circle, Lumi flies into eye!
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
      this.world.update(t, dt, this.tmpPos, 0, 0, 1);
      if (ep > 0.82) this.ui.fadeToDark();
      if (this.composer) this.composer.render();
      else this.renderer.render(this.scene, this.camera);
      if (ep >= 1) {
        const finalMuted = this.save.muted;
        this.dispose();
        this.opts.onWakeUp?.({ muted: finalMuted, secretSeen: true, ending: 'hidden-truth' });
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
      this.world.update(t, dt, this.tmpPos, this.player.yaw, 0, 1);
      if (this.composer) this.composer.render();
      else this.renderer.render(this.scene, this.camera);
      if (wp >= 1) {
        const finalMuted = this.save.muted;
        this.dispose();
        this.opts.onWakeUp?.({ muted: finalMuted, secretSeen: false, ending: 'awakening' });
        return;
      }
      this.rafId = window.requestAnimationFrame((n) => this.loop(n));
      return;
    }

    // Tick dynamic world events safely
    const ev = this.events.tick(dt);
    this.world.setEventState(ev.id, ev.progress);

    this.fpsSamples.push(dt);
    if (this.fpsSamples.length >= 60) {
      const avgDt = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      this.fpsSamples = [];
      if (avgDt > 0.036 && this.dprScale > 0.72) { this.dprScale = Math.max(0.72, this.dprScale - 0.14); this.onResize(); }
    }

    if (this.presented && !this.ui.isModalOpen() && !this.seatedBench) {
      const fwd = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0) + this.joyVec.y;
      const right = (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) + this.joyVec.x;

      if (this.flightMode) {
        const speed = this.keys.has('ShiftLeft') ? 18 : 11;
        this.player.x += (-Math.sin(this.player.yaw) * fwd + Math.cos(this.player.yaw) * right) * speed * dt;
        this.player.z += (-Math.cos(this.player.yaw) * fwd - Math.sin(this.player.yaw) * right) * speed * dt;
        if (this.keys.has('Space')) this.player.y += 9 * dt;
        if (this.keys.has('KeyC')) this.player.y -= 9 * dt;
        this.player.y = Math.max(-10, Math.min(48, this.player.y));
        this.player.movingSpeed = Math.hypot(fwd, right) * speed;
      } else {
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
    }

    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + dt : 0;
    this.rippleTimer += dt;
    if (this.rippleTimer > 1.8 && this.player.movingSpeed > 1.0 && !this.flightMode) {
      this.rippleTimer = 0; this.world.triggerRipple(this.player.x, this.player.z, 0.72);
    }

    if (this.seatedBench) {
      this.camera.position.lerp(new THREE.Vector3(this.world.benchWorldPos.x, this.world.benchWorldPos.y + 1.4, this.world.benchWorldPos.z), Math.min(1, dt * 3));
      this.camera.lookAt(0, 6.2, -78);
    } else {
      const bobOffset = !this.flightMode && this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.055 : Math.sin(t * 1.1) * 0.02;
      this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT + bobOffset, this.player.z);
      this.camera.rotation.y = this.player.yaw; this.camera.rotation.x = this.player.pitch;
    }

    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.world.update(t, dt, this.tmpPos, this.player.yaw, this.stillSeconds, this.slowTime ? 0.25 : 1);

    if (this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw));
      this.audio.tickFootsteps(dt, this.flightMode ? 0 : this.player.movingSpeed, this.player.grounded);

      let currentIsland = null; let bestIslDist = Infinity;
      for (const isl of this.world.islands) {
        const d = Math.hypot(this.player.x - isl.x, this.player.z - isl.z);
        if (d <= isl.radius + 2.5 && d < bestIslDist) { bestIslDist = d; currentIsland = isl; }
      }
      if (currentIsland) {
        this.ui.showZoneBanner(currentIsland);
        this.world.lumi.setIslandColor(currentIsland.color);
        if ((CORE_ISLAND_IDS as readonly string[]).includes(currentIsland.id) && !this.save.discoveredIslands.includes(currentIsland.id)) {
          this.save.discoveredIslands.push(currentIsland.id);
          const foundCore = this.save.discoveredIslands.filter((x) => (CORE_ISLAND_IDS as readonly string[]).includes(x)).length;
          if (foundCore >= CORE_ISLAND_IDS.length) this.awardAchievement('wanderer', 'The Wanderer');
          saveIrisData(this.save);
        }
      }
      this.ui.updateMap(this.player.x, this.player.z, this.player.yaw);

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

  public wakeUp(_ending: EndingKind = 'awakening'): void {
    if (this.disposed || this.wakingUp || this.secretEnding) return;
    this.exitProjectUniverse();
    this.wakingUp = true; this.wakeStart = performance.now();
    if (document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
    this.audio.playPortalWhoosh(true);
    this.ui.closePopovers(); this.ui.closeModal(); this.ui.setArrivalHidden(true); this.ui.fadeToDark();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.exitProjectUniverse();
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
