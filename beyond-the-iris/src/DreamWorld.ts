import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { DreamAudioEngine } from './audio';
import { createCinematicRide, OVERLOOK_SPAWN, RIDE_DURATION, type CinematicRideHandles } from './cinematicRide';
import { CORE_ISLAND_IDS, FRAGMENT_IDS } from './constants';
import { DreamEventManager } from './events';
import { createLumi, type LumiHandles } from './lumi';
import { DreamPhysics, PLAYER_EYE_HEIGHT, type PlayerPhysicsState } from './physics';
import { createProjectUniverse, type ProjectUniverseHandle } from './projectPortals';
import { loadIrisSave, saveIrisData } from './storage';
import { getTerrainHeight, getTerrainSlope, WATER_LEVEL } from './terrain';
import { DreamUI } from './ui';
import { buildV5Valley, V5_DESTINATIONS, type V5ValleyHandles } from './v5Valley';
import type {
  AtmosphereId,
  EndingKind,
  Interactable,
  IrisSaveData,
  IslandDef,
  LaunchOptions,
  PortfolioProject,
  QualityPreset,
} from './types';

function makeButterflyWingTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(18, 32, 2, 24, 32, 34);
  g.addColorStop(0, 'rgba(255,244,214,0.95)');
  g.addColorStop(0.55, 'rgba(195,222,228,0.62)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(26, 28, 22, 16, -0.22, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, 42, 14, 10, 0.35, 0, Math.PI * 2); ctx.fill();
  const t = new THREE.CanvasTexture(c); t.needsUpdate = true; return t;
}

function makeSoftGlowTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(244,241,221,0.95)');
  g.addColorStop(0.35, 'rgba(220,231,237,0.35)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.needsUpdate = true; return t;
}

const V5_ATMO_TINTS: Record<AtmosphereId, { fog: string; density: number; exposure: number }> = {
  midnight: { fog: '#081116', density: 0.0062, exposure: 1.08 },
  morning: { fog: '#16242C', density: 0.0052, exposure: 1.18 },
  afternoon: { fog: '#1E333E', density: 0.0044, exposure: 1.24 },
  evening: { fog: '#14111E', density: 0.0058, exposure: 1.06 },
  '3am': { fog: '#05080A', density: 0.0074, exposure: 0.96 },
};

export class DreamWorldController {
  private opts: LaunchOptions;
  private save: IrisSaveData;
  private ui: DreamUI;
  private audio: DreamAudioEngine;
  private physics: DreamPhysics;
  private events: DreamEventManager;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private valley: V5ValleyHandles;
  private ride: CinematicRideHandles;
  private lumi: LumiHandles;
  private lumiTexs: THREE.Texture[] = [];
  private activePortal: ProjectUniverseHandle | null = null;
  private destinationList: IslandDef[];

  private player: PlayerPhysicsState;
  private keys = new Set<string>();
  private joyVec = { x: 0, y: 0 };
  private touchSprint = false;
  private touchJump = false;
  private hasMoved = false;
  private lookMode: 'idle' | 'pending' | 'locked' | 'limited' = 'idle';
  private presented = false;

  private rideActive = false;
  private rideElapsed = 0;
  private rideSeekPinned = false;
  private isLandscapeLaunch = false;

  private wakingUp = false;
  private wakeStart = 0;
  private secretEnding = false;
  private endingStart = 0;
  private stillSeconds = 0;
  private flowerWave = 0;
  private baseFov = 66;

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
  private readyFired = false;
  private tmpPos = new THREE.Vector3();
  private lookFwd = new THREE.Vector3();
  private toItem = new THREE.Vector3();
  private isSoftwareGL = false;

  private boundKeyDown = (e: KeyboardEvent) => this.onKeyDown(e);
  private boundKeyUp = (e: KeyboardEvent) => this.onKeyUp(e);
  private boundResize = () => this.onResize();
  private boundPointerLockChange = () => this.onPointerLockChange();
  private boundMouseMove = (e: MouseEvent) => this.onMouseMove(e);
  private boundLookStart = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button === 0 && e.isPrimary) this.requestPointerLook();
  };
  private boundLockError = () => {
    if (this.lookMode === 'pending' && this.canPlay()) this.setLookMode('limited');
  };
  private boundBlur = () => this.releaseInput();
  private boundVisibility = () => {
    if (document.hidden) this.releaseInput();
    else if (this.canPlay()) this.ui.showSpawnControlsHint(true);
  };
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
    this.isLandscapeLaunch = window.innerWidth >= window.innerHeight && !opts.reducedMotion;

    this.destinationList = Object.values(V5_DESTINATIONS).map((d) => ({
      id: d.id,
      label: d.label,
      subtitle: d.subtitle,
      x: d.x,
      y: getTerrainHeight(d.x, d.z),
      z: d.z,
      radius: d.radius,
      color: d.color,
    }));

    this.physics = new DreamPhysics();
    this.physics.terrainHeightFn = getTerrainHeight;
    this.physics.terrainSlopeFn = getTerrainSlope;
    this.physics.waterLevel = WATER_LEVEL;

    this.audio = new DreamAudioEngine(this.save.muted);
    this.events = new DreamEventManager(Boolean(opts.reducedMotion), (_id, label) => {
      if (this.presented && !this.rideActive && !this.activePortal && !this.secretEnding) {
        this.ui.showToast(`Sky — ${label}`, 3400);
      }
    });

    if (!opts.silentMount) this.audio.init();

    const spawnY = getTerrainHeight(OVERLOOK_SPAWN.x, OVERLOOK_SPAWN.z);
    this.player = {
      x: OVERLOOK_SPAWN.x,
      y: spawnY,
      z: OVERLOOK_SPAWN.z,
      vx: 0, vy: 0, vz: 0,
      yaw: OVERLOOK_SPAWN.yaw,
      pitch: OVERLOOK_SPAWN.pitch,
      grounded: true, coyoteTimer: 0.15, jumpBufferTimer: 0,
      bobPhase: 0, movingSpeed: 0, respawning: false,
    };

    this.scene = new THREE.Scene();
    const atmo = V5_ATMO_TINTS[this.save.atmosphere] || V5_ATMO_TINTS.midnight;
    this.scene.fog = new THREE.FogExp2(atmo.fog, atmo.density);

    this.camera = new THREE.PerspectiveCamera(66, window.innerWidth / Math.max(window.innerHeight, 1), 0.15, 520);
    this.camera.rotation.order = 'YXZ';

    this.ui = new DreamUI(
      document.body,
      this.destinationList,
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
          this.lumi.setEnabled(on);
          saveIrisData(this.save);
          this.ui.showToast(on ? 'Companion visible.' : 'Companion resting.');
        },
        onSetAtmosphere: (id) => this.setAtmosphere(id),
        onToggleLucid: (k) => this.toggleLucidAbility(k),
        onFastTravel: (islandId) => this.fastTravel(islandId),
        onResetProgress: () => this.resetProgress(),
        onInteract: () => this.triggerInteract(),
        onWishAction: (mode, name, msg) => this.handleWishAction(mode, name, msg),
        onModalToggle: (open) => {
          if (open) this.releaseInput();
          else if (this.canPlay()) this.ui.showSpawnControlsHint(true);
        },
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
        onSkipRide: () => this.finishRide(true),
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
        preserveDrawingBuffer: true,
      });
    } catch (err) {
      this.audio.dispose();
      this.ui.dispose();
      throw err;
    }

    this.ui.canvas.addEventListener('webglcontextlost', this.boundContextLost, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = atmo.exposure;

    const gl = this.renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const unmasked = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
    this.isSoftwareGL = /swiftshader|llvmpipe|software/i.test(unmasked);

    if ((this.save.quality === 'high' || this.save.quality === 'cinematic') && !this.isSoftwareGL) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    // Build photorealistic continuous CC0 mountain valley + cycling rig + restrained companion
    this.valley = buildV5Valley(this.renderer, this.scene, this.save.quality, opts.assetBase ?? './');
    this.valley.setUnknownRestoration(this.save.fragments.length);
    this.save.fragments.forEach((fid) => this.valley.setFragmentCollected(fid));
    this.scene.add(this.valley.root);

    this.physics.colliders = this.valley.colliders;

    this.ride = createCinematicRide(this.scene);

    const wingTex = makeButterflyWingTex();
    const glowTex = makeSoftGlowTex();
    this.lumiTexs.push(wingTex, glowTex);
    this.lumi = createLumi(wingTex, glowTex, this.save.lumiEnabled);
    this.lumi.setIslandColor('#E8BC79');
    this.scene.add(this.lumi.group, this.lumi.trailPoints);

    if (!this.isSoftwareGL) this.setupPostProcessing();
    this.onResize();
    this.bindEvents();

    // Frame 1 setup matches opening shot immediately (ride Shot 1 on landscape, overlook on portrait)
    if (this.isLandscapeLaunch) {
      this.rideActive = true;
      this.rideElapsed = 0;
      this.ride.setRideActive(true);
      this.lumi.group.visible = false;
      this.lumi.trailPoints.visible = false;
      this.ride.applyAt(0, this.camera, (p) => this.valley.setAwakeningProgress(p));
    } else {
      this.rideActive = false;
      this.ride.setRideActive(false);
      this.valley.setAwakeningProgress(0.85);
      this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z);
      this.camera.rotation.y = this.player.yaw;
      this.camera.rotation.x = this.player.pitch;
    }

    try { this.renderer.compile(this.scene, this.camera); } catch {}
    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    this.valley.update(0, 0.016, this.tmpPos);
    if (this.composer) this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    if (!opts.silentMount) this.presentWorld();

    // Deterministic QA hook for capturing Shots 1-4, all 5 valley sites, modals & modes
    (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__ = {
      getState: () => ({
        x: this.player.x, y: this.player.y, z: this.player.z,
        yaw: this.player.yaw, pitch: this.player.pitch,
        rideActive: this.rideActive, rideElapsed: this.rideElapsed,
        fragments: [...this.save.fragments],
        memories: [...this.save.memories],
        achievements: [...this.save.achievements],
        discoveredIslands: [...this.save.discoveredIslands],
        otherSide: this.otherSide,
        inPortal: this.activePortal?.themeId ?? null,
        quality: this.save.quality,
        muted: this.save.muted,
        presented: this.presented,
        ending: this.secretEnding,
        interactable: this.activeInteractable?.id ?? null,
      }),
      seekRide: (sec: number) => {
        this.rideActive = true;
        this.rideSeekPinned = true;
        this.rideElapsed = Math.max(0, Math.min(RIDE_DURATION, sec));
        this.ui.setRideHud(true);
        this.lumi.group.visible = false;
        this.lumi.trailPoints.visible = false;
        this.ride.applyAt(this.rideElapsed, this.camera, (p) => this.valley.setAwakeningProgress(p));
        this.valley.update(this.rideElapsed, 0.016, this.camera.position);
        this.renderer.render(this.scene, this.camera);
      },
      skipRide: () => this.finishRide(true),
      teleport: (x: number, y: number | null, z: number, yaw = 0, pitch = 0) => {
        this.rideActive = false;
        this.rideSeekPinned = false;
        this.ride.setRideActive(false);
        this.ui.setRideHud(false);
        this.lumi.setEnabled(this.save.lumiEnabled);
        this.seatedBench = false;
        this.player.x = x;
        this.player.y = y === null ? getTerrainHeight(x, z) : y;
        this.player.z = z;
        this.player.vx = 0; this.player.vy = 0; this.player.vz = 0;
        this.player.yaw = yaw; this.player.pitch = pitch;
        this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z);
        this.camera.rotation.y = yaw;
        this.camera.rotation.x = pitch;
        this.renderer.render(this.scene, this.camera);
      },
      collectAll: () => FRAGMENT_IDS.forEach((id) => this.collectFragment(id)),
      toggleOtherSide: () => this.toggleOtherSide(),
      setQuality: (q: QualityPreset) => this.setQuality(q),
      enterPortal: (id: string) => {
        const p = this.findProjectById(id);
        if (p) this.enterProjectUniverse(p);
      },
      exitPortal: () => this.exitProjectUniverse(),
      openPassport: () => this.ui.showPassportModal(this.save),
      openBuilder: () => this.ui.showWorkshopBuilderModal(this.opts.config),
      triggerSecretEnding: () => this.startSecretEnding(),
    };

    this.lastFrameTime = performance.now();
    this.rafId = window.requestAnimationFrame((now) => this.loop(now));
  }

  private findProjectById(id: string): PortfolioProject | undefined {
    return (this.opts.config?.projects ?? []).find((p) => p.id === id);
  }

  private finishRide(instant = false): void {
    if (!this.rideActive && !instant) return;
    this.rideActive = false;
    this.rideSeekPinned = false;
    this.ride.setRideActive(false);
    this.audio.setRideActive(false);
    this.valley.setAwakeningProgress(1.0);
    this.lumi.setEnabled(this.save.lumiEnabled);

    const sy = getTerrainHeight(OVERLOOK_SPAWN.x, OVERLOOK_SPAWN.z);
    this.player.x = OVERLOOK_SPAWN.x;
    this.player.y = sy;
    this.player.z = OVERLOOK_SPAWN.z;
    this.player.yaw = OVERLOOK_SPAWN.yaw;
    this.player.pitch = OVERLOOK_SPAWN.pitch;
    this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    this.ui.setRideHud(false);
    this.ui.setArrivalHidden(false);
    this.ui.showZoneBanner(this.destinationList.find((d) => d.id === 'origin') ?? null);
    this.setLookMode('idle');
  }

  private awardAchievement(id: string, title?: string): void {
    if (this.save.achievements.includes(id)) return;
    this.save.achievements.push(id);
    saveIrisData(this.save);
    if (title) this.ui.showToast(`Achievement — ${title}`, 3200);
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
    const resolved: AtmosphereId = choice === 'auto' ? 'midnight' : choice;
    this.save.atmosphereAuto = choice === 'auto';
    this.save.atmosphere = resolved;
    const p = V5_ATMO_TINTS[resolved] || V5_ATMO_TINTS.midnight;
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.set(p.fog);
      this.scene.fog.density = p.density;
    }
    this.renderer.toneMappingExposure = p.exposure;
    this.ui.showAtmosphereLabel(resolved);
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
      this.ui.showToast(this.flightMode ? 'Flight ON — Space up, C down' : 'Flight OFF');
    } else if (kind === 'slow') {
      this.slowTime = !this.slowTime;
      if (this.slowTime) this.awardAchievement('time-traveller', 'Time Traveller');
      this.ui.showToast(this.slowTime ? 'Time slowed' : 'Normal time restored');
    } else if (kind === 'gravity') {
      this.gravityPulse = !this.gravityPulse;
      this.flowerWave = 0.02;
      this.ui.showToast(this.gravityPulse ? 'Meadow wave pulsed' : 'Settled');
    } else {
      this.dreamVision = !this.dreamVision;
      this.valley.setAwakeningProgress(this.dreamVision ? 1.0 : 0.72);
      this.ui.showToast(this.dreamVision ? 'Starlight lifted' : 'Natural night restored');
    }
    this.syncLucidUI();
  }

  private toggleOtherSide(): void {
    this.otherSide = !this.otherSide;
    this.valley.setParallelMode(this.otherSide);
    this.lumi.setParallelMode(this.otherSide);
    this.audio.setParallelMode(this.otherSide);
    if (this.otherSide) {
      this.save.realityShifts += 1;
      this.recordMemory('mem-other-side');
      this.awardAchievement('beyond-reality', 'Beyond Reality');
      saveIrisData(this.save);
      if (this.scene.fog instanceof THREE.FogExp2) this.scene.fog.color.set('#14060A');
      this.ui.showToast('THE OTHER SIDE — Mirror world inverted', 3800);
    } else {
      const p = V5_ATMO_TINTS[this.save.atmosphere] || V5_ATMO_TINTS.midnight;
      if (this.scene.fog instanceof THREE.FogExp2) this.scene.fog.color.set(p.fog);
      this.ui.showToast('Returned to the valley.');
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
    this.ui.showZoneBanner(this.destinationList.find((i) => i.id === 'archive') ?? null);
  }

  private fastTravel(islandId: string): void {
    const dest = this.destinationList.find((i) => i.id === islandId);
    if (!dest) return;
    this.exitProjectUniverse();
    if (this.rideActive) this.finishRide(true);
    this.seatedBench = false;
    const tx = dest.id === 'archive' ? dest.x + 6 : dest.id === 'workshop' ? dest.x - 4 : dest.x;
    const tz = dest.id === 'origin' ? OVERLOOK_SPAWN.z : dest.id === 'unknown' ? dest.z + 10 : dest.z + 6;
    this.player.x = tx;
    this.player.z = tz;
    this.player.y = getTerrainHeight(tx, tz);
    this.player.vx = 0; this.player.vy = 0; this.player.vz = 0;
    this.player.yaw = dest.id === 'archive' ? Math.PI * 0.42 : dest.id === 'workshop' ? -0.6 : 0;
    this.player.pitch = -0.04;
    this.ui.showToast(`Arrived at ${dest.label}`);
  }

  public presentWorld(): void {
    if (this.presented || this.disposed) return;
    this.presented = true;
    this.ui.el.classList.remove('is-silent-prep');
    this.audio.init();
    this.ui.revealScene();

    if (this.rideActive) {
      this.ui.setRideHud(true);
      this.audio.setRideActive(true);
      return;
    }

    this.ui.setRideHud(false);
    this.ui.setArrivalHidden(false);
    this.ui.showZoneBanner(this.destinationList.find((d) => d.id === 'origin') ?? null);
    this.setLookMode('idle');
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

    this.releaseInput();
    this.ui.closePopovers();
    this.ui.closeModal();
    this.ui.setArrivalHidden(true);
    this.ui.showSpawnControlsHint(false);
    this.audio.fadeToSilence(4.2);
    this.ui.playArrivalTitle('You were never inside my dream.', Boolean(this.opts.reducedMotion));
  }

  private setupPostProcessing(): void {
    if (this.composer) { this.composer.dispose(); this.composer = null; this.bloomPass = null; }
    if (this.save.quality === 'low' || this.opts.reducedMotion) return;
    const rt = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, { type: THREE.HalfFloatType });
    const composer = new EffectComposer(this.renderer, rt);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const strength = this.save.quality === 'cinematic' ? 0.16 : this.save.quality === 'high' ? 0.12 : 0.08;
    const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), strength, 0.36, 1.15);
    composer.addPass(bloom);
    this.composer = composer;
    this.bloomPass = bloom;
  }

  private getMaxDpr(): number {
    if (this.save.quality === 'low') return 1.0;
    if (this.save.quality === 'medium') return 1.25;
    if (this.save.quality === 'high') return Math.min(window.devicePixelRatio || 1, 1.65);
    return Math.min(window.devicePixelRatio || 1, 2.0);
  }

  private onResize(): void {
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    const aspect = w / h;
    this.baseFov = aspect < 1 ? Math.min(82, Math.max(68, Math.round((2 * Math.atan(Math.tan((42 * Math.PI) / 180) / aspect) * 180) / Math.PI))) : 66;
    this.camera.aspect = aspect;
    if (!this.rideActive) this.camera.fov = this.baseFov;
    this.camera.updateProjectionMatrix();

    const pr = Math.max(0.75, this.getMaxDpr() * this.dprScale);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.bloomPass?.setSize(w, h);
    this.ui.updateResponsiveUI();
    if (this.rideActive) this.ui.setRideHud(true);
  }

  private canPlay(): boolean {
    return this.presented && !this.disposed && !this.rideActive && !this.wakingUp
      && !this.secretEnding && !this.seatedBench && !document.hidden && !this.ui.isModalOpen();
  }

  private setLookMode(mode: 'idle' | 'locked' | 'limited'): void {
    this.lookMode = mode;
    if (this.clockHintTimer !== null) window.clearTimeout(this.clockHintTimer);
    this.ui.setLookHint(mode);
    this.ui.showSpawnControlsHint(this.canPlay());
    if (mode !== 'idle') {
      this.clockHintTimer = window.setTimeout(() => this.ui.showSpawnControlsHint(false), 4000);
    }
  }

  private releaseInput(): void {
    this.keys.clear();
    this.joyVec.x = this.joyVec.y = 0;
    this.ui.joystickKnob.style.transform = '';
    this.touchSprint = this.touchJump = false;
    this.player.vx = this.player.vz = this.player.movingSpeed = this.player.jumpBufferTimer = 0;
    this.setLookMode('idle');
    if (document.pointerLockElement === this.ui.canvas) document.exitPointerLock?.();
  }

  private requestPointerLook(): void {
    if (!this.canPlay() || document.pointerLockElement || this.lookMode === 'pending') return;
    const canvas = this.ui.canvas;
    this.audio.init();
    this.ui.closePopovers();
    canvas.focus({ preventScroll: true });
    this.markMoved();
    this.lookMode = 'pending';
    if (!canvas.requestPointerLock) return this.boundLockError();
    try {
      const request = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      request?.catch?.(this.boundLockError);
    } catch {
      this.boundLockError();
    }
  }

  private bindEvents(): void {
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('resize', this.boundResize);
    window.addEventListener('blur', this.boundBlur);
    document.addEventListener('visibilitychange', this.boundVisibility);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);
    document.addEventListener('pointerlockerror', this.boundLockError);
    document.addEventListener('mousemove', this.boundMouseMove);

    const canvas = this.ui.canvas;
    canvas.addEventListener('pointerdown', this.boundLookStart);

    let lookTouchId: number | null = null; let lastTx = 0; let lastTy = 0;
    canvas.addEventListener('touchstart', (e) => {
      if (this.ui.isModalOpen() || this.rideActive) return;
      this.audio.init(); this.ui.enableTouchMode();
      const t = e.changedTouches[0]; if (!t) return;
      lookTouchId = t.identifier; lastTx = t.clientX; lastTy = t.clientY;
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (lookTouchId === null || this.ui.isModalOpen() || this.rideActive) return;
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
    if (document.pointerLockElement === this.ui.canvas) {
      if (this.lookMode === 'pending' && this.canPlay()) this.setLookMode('locked');
      else if (this.lookMode !== 'locked') document.exitPointerLock?.();
    } else if (this.lookMode === 'locked') {
      this.releaseInput();
    }
  }

  private onMouseMove(e: MouseEvent): void {
    if (!this.canPlay()) return;
    const locked = this.lookMode === 'locked' && document.pointerLockElement === this.ui.canvas;
    const limited = this.lookMode === 'limited' && e.target === this.ui.canvas;
    if (!locked && !limited) return;
    const gain = locked ? 0.0022 : Math.max(0.003, (Math.PI * 2) / Math.max(320, window.innerWidth));
    this.player.yaw -= e.movementX * gain;
    this.player.pitch = Math.max(-1.28, Math.min(1.28, this.player.pitch - e.movementY * gain));
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (this.disposed || this.secretEnding || this.wakingUp) return;
    const code = e.code;
    const target = e.target as HTMLElement | null;
    if (this.rideActive) {
      if (code === 'Space' || code === 'Enter') { e.preventDefault(); this.finishRide(true); }
      else if (code === 'Escape') { e.preventDefault(); this.wakeUp(); }
      else if (code === 'KeyM') this.toggleMute();
      return;
    }
    if (code === 'Escape') {
      if (this.photoMode) { this.photoMode = false; this.ui.setPhotoMode(false); return; }
      if (this.activePortal) { this.exitProjectUniverse(); return; }
      if (this.ui.isModalOpen()) this.ui.closeModal();
      else {
        this.releaseInput();
        this.ui.closePopovers();
      }
      return;
    }
    if (!this.canPlay() || e.ctrlKey || e.metaKey || e.altKey || e.isComposing ||
        target?.isContentEditable || target?.closest?.('input, textarea, select') ||
        (code === 'Space' && target?.closest?.('button, a'))) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
         'Space', 'ShiftLeft', 'ShiftRight'].includes(code)) {
      e.preventDefault();
      if (e.repeat) return;
      this.keys.add(code);
      if (!code.startsWith('Shift')) {
        this.seatedBench = false;
        this.markMoved();
      }
    } else if (!e.repeat) {
      if (code === 'KeyE') this.triggerInteract();
      else if (code === 'KeyM') this.ui.toggleMap();
      else if (code === 'KeyL') { this.lumi.summon(this.tmpPos, this.player.yaw); this.audio.playLumiChime(); }
      else if (code === 'KeyP') { this.photoMode = !this.photoMode; this.ui.setPhotoMode(this.photoMode); }
      else if (code === 'KeyF') this.toggleLucidAbility('flight');
      else if (code === 'KeyT') this.toggleLucidAbility('slow');
      else if (code === 'KeyG') this.toggleLucidAbility('gravity');
      else if (code === 'KeyV') this.toggleLucidAbility('vision');
    }
  }

  private onKeyUp(e: KeyboardEvent): void { this.keys.delete(e.code); }

  private markMoved(): void {
    if (this.hasMoved) return;
    this.hasMoved = true;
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
    this.save.quality = q;
    this.dprScale = 1;
    this.ui.setQuality(q);
    if (!this.isSoftwareGL) {
      this.renderer.shadowMap.enabled = q === 'high' || q === 'cinematic';
      this.setupPostProcessing();
    }
    this.onResize();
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
    this.valley.setUnknownRestoration(0);
    this.ui.setFragmentCount(0, []);
    this.syncLucidUI();
    this.ui.showToast('Dream progress reset cleanly.');
  }

  private collectFragment(fragId: string): void {
    if (this.save.fragments.includes(fragId)) return;
    this.save.fragments.push(fragId);
    this.valley.setFragmentCollected(fragId);
    this.valley.setUnknownRestoration(this.save.fragments.length);
    this.flowerWave = 0.02;
    this.audio.playFragmentUnlock();
    this.ui.setFragmentCount(this.save.fragments.length, this.save.fragments);

    const n = this.save.fragments.length;
    if (n >= FRAGMENT_IDS.length) {
      this.save.secretUnlocked = true;
      this.save.lucidUnlocked = true;
      this.awardAchievement('collector', 'The Collector');
      this.syncLucidUI();
      this.ui.showToast('5/5 — The Unknown Gate opens & Lucid Mode unlocked!', 4600);
    } else {
      this.ui.showToast(`Fragment gathered (${n}/${FRAGMENT_IDS.length})`);
    }
    saveIrisData(this.save);
  }

  private handleWishAction(mode: 'mailto' | 'copy', name: string, msg: string): void {
    const email = this.opts.config?.contact?.email ?? 'dakshitunoffical@gmail.com';
    const subject = `Wish / Enquiry from ${name} (Beyond the Iris)`;
    const body = `Hi Dakshit,\n\nName: ${name}\nMessage:\n${msg}\n\n— Sent from Beyond the Iris (dakshit.xyz)`;
    if (mode === 'mailto') {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.ui.showToast('Email draft opened.');
    } else {
      void navigator.clipboard?.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`).catch(() => {});
      this.ui.showToast(`Copied for ${email}.`);
    }
    this.save.wishesSent += 1;
    this.awardAchievement('stargazer', 'Stargazer');
    saveIrisData(this.save);
    this.audio.playWishRise();
    this.flowerWave = 0.02;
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
        this.ui.showToast(this.seatedBench ? 'Overlooking the valley — press any move key to stand.' : 'Stood up.');
        break;
      case 'project': {
        const pid = String(item.payload?.projectId ?? '');
        const project = (item.payload?.project as PortfolioProject | undefined) ?? this.findProjectById(pid);
        if (project) this.enterProjectUniverse(project);
        break;
      }
      case 'workshop-builder':
        this.recordMemory('mem-builder'); this.audio.playChime(); this.ui.showWorkshopBuilderModal(this.opts.config); break;
      case 'wishing-well':
        this.audio.playChime([440, 554.37, 659.25]); this.ui.showWishingWellModal(this.opts.config); break;
      case 'fragment':
        this.collectFragment(String(item.payload?.fragmentId ?? item.id)); break;
      case 'unknown-door':
        if (this.save.fragments.length >= FRAGMENT_IDS.length) {
          this.audio.playFragmentUnlock();
          this.startSecretEnding();
        } else {
          this.audio.playChime([220, 261.63, 329.63]);
          this.ui.showUnknownDoorModal(this.save.fragments);
        }
        break;
    }
  }

  private loop(now: number): void {
    if (this.disposed) return;
    const dt = Math.min((now - this.lastFrameTime) / 1000, 0.05);
    this.lastFrameTime = now;
    const t = (now - this.startTime) / 1000;

    if (this.activePortal) {
      this.activePortal.update(t);
      this.camera.position.set(Math.sin(t * 0.25) * 2.2, 3.6 + Math.sin(t * 0.4) * 0.18, 5.2);
      this.camera.lookAt(0, 4.0, -10.5);
      this.renderer.render(this.activePortal.scene, this.camera);
      this.rafId = window.requestAnimationFrame((n) => this.loop(n));
      return;
    }

    if (this.rideActive) {
      if (this.presented && !this.rideSeekPinned) {
        this.rideElapsed += dt;
        if (this.rideElapsed >= RIDE_DURATION) {
          this.finishRide(false);
        }
      }
      if (this.rideActive) {
        this.ride.applyAt(this.rideElapsed, this.camera, (p) => this.valley.setAwakeningProgress(p));
        this.valley.update(t, dt, this.camera.position);
        if (this.composer) this.composer.render();
        else this.renderer.render(this.scene, this.camera);
        if (!this.readyFired) { this.readyFired = true; this.opts.onReady?.(); }
        this.rafId = window.requestAnimationFrame((n) => this.loop(n));
        return;
      }
    }

    if (this.secretEnding) {
      const dur = this.opts.reducedMotion ? 900 : 4800;
      const ep = Math.min(1, (now - this.endingStart) / dur);
      const ease = 1 - Math.pow(1 - ep, 2.2);
      this.camera.position.set(14, getTerrainHeight(14, -94) + 5 + ease * 36, -86 + ease * 96);
      this.camera.lookAt(4, 24, -158);
      this.camera.fov = this.baseFov + ease * 14;
      this.camera.updateProjectionMatrix();
      this.valley.update(t, dt, this.camera.position);
      if (ep > 0.8) this.ui.fadeToDark();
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
      const wp = Math.min(1, (now - this.wakeStart) / (this.opts.reducedMotion ? 320 : 880));
      this.camera.fov = this.baseFov + wp * 18;
      this.camera.updateProjectionMatrix();
      this.valley.update(t, dt, this.camera.position);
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

    this.events.tick(dt);
    if (this.flowerWave > 0) {
      this.flowerWave += dt * 0.42;
      if (this.flowerWave > 1.6) this.flowerWave = 0;
      this.valley.setFlowerWave(this.flowerWave);
    }

    this.fpsSamples.push(dt);
    if (this.fpsSamples.length >= 60) {
      const avgDt = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
      this.fpsSamples = [];
      if (avgDt > 0.036 && this.dprScale > 0.76) { this.dprScale = Math.max(0.76, this.dprScale - 0.12); this.onResize(); }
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
        this.player.y = Math.max(WATER_LEVEL + 1, Math.min(48, this.player.y));
        this.player.movingSpeed = Math.hypot(fwd, right) * speed;
      } else {
        this.physics.step(this.player, {
          forward: Math.max(-1, Math.min(1, fwd)),
          right: Math.max(-1, Math.min(1, right)),
          sprint: this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchSprint,
          jumpPressed: this.keys.has('Space') || this.touchJump,
        }, dt, () => {
          this.player.x = OVERLOOK_SPAWN.x;
          this.player.z = OVERLOOK_SPAWN.z;
          this.player.y = getTerrainHeight(OVERLOOK_SPAWN.x, OVERLOOK_SPAWN.z);
          this.player.vx = 0; this.player.vy = 0; this.player.vz = 0; this.player.respawning = false;
        });
      }
    }

    this.stillSeconds = this.player.movingSpeed < 0.25 && this.presented ? this.stillSeconds + dt : 0;

    if (this.seatedBench) {
      this.camera.position.lerp(new THREE.Vector3(this.valley.benchWorldPos.x, this.valley.benchWorldPos.y + 1.38, this.valley.benchWorldPos.z), Math.min(1, dt * 3));
      this.camera.lookAt(-2, 0.5, -42);
    } else {
      const bobOffset = !this.flightMode && this.player.grounded && this.player.movingSpeed > 0.6 && !this.opts.reducedMotion ? Math.sin(this.player.bobPhase) * 0.05 : Math.sin(t * 1.1) * 0.014;
      this.camera.position.set(this.player.x, this.player.y + PLAYER_EYE_HEIGHT + bobOffset, this.player.z);
      this.camera.rotation.y = this.player.yaw;
      this.camera.rotation.x = this.player.pitch;
    }

    this.tmpPos.set(this.player.x, this.player.y, this.player.z);
    const timeScale = this.slowTime ? 0.25 : 1;
    this.valley.update(t * timeScale, dt * timeScale, this.tmpPos);
    this.lumi.update(t, dt, this.tmpPos, this.player.yaw, this.player.movingSpeed, this.stillSeconds, () => this.audio.playLumiChime());

    if (this.presented) {
      this.audio.updateListener(this.player.x, this.player.y + PLAYER_EYE_HEIGHT, this.player.z, -Math.sin(this.player.yaw), -Math.cos(this.player.yaw));
      this.audio.tickFootsteps(dt, this.flightMode ? 0 : this.player.movingSpeed, this.player.grounded);

      let currentDest: IslandDef | null = null;
      let bestDist = Infinity;
      for (const d of this.destinationList) {
        const dist = Math.hypot(this.player.x - d.x, this.player.z - d.z);
        if (dist <= d.radius + 4 && dist < bestDist) { bestDist = dist; currentDest = d; }
      }
      if (currentDest) {
        this.ui.showZoneBanner(currentDest);
        this.lumi.setIslandColor(currentDest.color);
        if ((CORE_ISLAND_IDS as readonly string[]).includes(currentDest.id) && !this.save.discoveredIslands.includes(currentDest.id)) {
          this.save.discoveredIslands.push(currentDest.id);
          const foundCore = this.save.discoveredIslands.filter((x) => (CORE_ISLAND_IDS as readonly string[]).includes(x)).length;
          if (foundCore >= CORE_ISLAND_IDS.length) this.awardAchievement('wanderer', 'The Wanderer');
          saveIrisData(this.save);
        }
      }
      this.ui.updateMap(this.player.x, this.player.z, this.player.yaw);

      this.lookFwd.set(-Math.sin(this.player.yaw), 0, -Math.cos(this.player.yaw)).normalize();
      let nearest: Interactable | null = null; let bestScore = Infinity;
      for (const inter of this.valley.interactables) {
        if (!inter.active) continue;
        const d = Math.hypot(this.player.x - inter.x, this.player.y + 1.2 - inter.y, this.player.z - inter.z);
        if (d > inter.radius) continue;
        this.toItem.set(inter.x - this.player.x, 0, inter.z - this.player.z);
        const hLen = this.toItem.length();
        const dot = hLen > 0.3 ? this.toItem.divideScalar(hLen).dot(this.lookFwd) : 1;
        if (dot < 0.05 && d > 2.0) continue;
        const score = d * (1.25 - dot * 0.45);
        if (score < bestScore) { bestScore = score; nearest = inter; }
      }
      if (nearest?.id === 'unknown-door') {
        const rem = Math.max(0, FRAGMENT_IDS.length - this.save.fragments.length);
        nearest = {
          ...nearest,
          prompt: rem === 0 ? 'Unseal The Unknown Gate' : `Collect ${rem} more Fragment${rem === 1 ? '' : 's'} (${this.save.fragments.length}/${FRAGMENT_IDS.length})`,
        };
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
    this.audio.setRideActive(false);
    this.releaseInput();
    this.audio.playPortalWhoosh(true);
    this.ui.closePopovers(); this.ui.closeModal(); this.ui.setRideHud(false); this.ui.setArrivalHidden(true); this.ui.fadeToDark();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.releaseInput();
    this.exitProjectUniverse();
    window.cancelAnimationFrame(this.rafId);
    if (this.clockHintTimer !== null) window.clearTimeout(this.clockHintTimer);

    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('resize', this.boundResize);
    window.removeEventListener('blur', this.boundBlur);
    document.removeEventListener('visibilitychange', this.boundVisibility);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
    document.removeEventListener('pointerlockerror', this.boundLockError);
    document.removeEventListener('mousemove', this.boundMouseMove);
    this.ui.canvas.removeEventListener('pointerdown', this.boundLookStart);
    this.ui.canvas.removeEventListener('webglcontextlost', this.boundContextLost);

    this.ride.dispose();
    this.valley.dispose();
    this.lumi.dispose();
    this.lumiTexs.forEach((tx) => tx.dispose());
    this.audio.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    this.ui.dispose();
    delete (window as Window & { __IRIS_WORLD__?: Record<string, unknown> }).__IRIS_WORLD__;
  }
}
