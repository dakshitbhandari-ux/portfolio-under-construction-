import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { LaunchOptions, QualityPreset } from '../types';
import { loadGardenAssets, type GardenAssets } from './assets';
import { GardenAudio } from './audio';
import { createBicycleAndRider, CYCLING_INTRO_DURATION, type CyclingRigHandles } from './buildBicycleAndRider';
import { buildCottage, type CottageResult } from './buildCottage';
import { buildFlowerGarden, type FlowerGardenResult } from './buildFlowerGarden';
import { buildForest, type ForestResult } from './buildForest';
import { buildLakeAndTree, type LakeAndTreeResult } from './buildLakeAndTree';
import { buildRidgeAndEnding, type RidgeAndEndingResult } from './buildRidgeAndEnding';
import { buildValleyForest, type TreeBuildResult } from './buildTrees';
import {
  DESTINATION_SLUGS,
  FOXGLOVE_COTTAGE,
  GARDEN_SPAWN,
  MIRROR_LAKE_BOUNDS,
  REFERENCE_PHOTO_CAM,
  WORLD_BOUNDS,
  WORLD_EYE_HEIGHT,
  WORLD_STROLL_FAST_SPEED,
  WORLD_WALK_SPEED,
  type ValleyDestination,
} from './constants';
import {
  createGoldenSkyMaterial,
  createSharedUniforms,
  createTerrainMaterial,
  FilmMistShader,
  type GardenSharedUniforms,
} from './materials';
import { GardenUI } from './ui';

interface ActiveInteraction {
  id: string;
  label: string;
  run: () => void;
}

interface Aabb2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const PLAYER_RADIUS = 0.28;
const SENS_STORAGE_KEY = 'phg_iris_sens';

function readSavedSensitivity(): number {
  try {
    const raw = Number(window.localStorage.getItem(SENS_STORAGE_KEY));
    if (Number.isFinite(raw) && raw >= 0.4 && raw <= 2.0) return raw;
  } catch {
    /* ignore storage errors */
  }
  return 1.0;
}

/** Push point (x, z) cleanly outside an axis-aligned box inflated by `pad` along the shallowest axis. */
function pushOutBox(x: number, z: number, box: Aabb2D, pad: number): [number, number, boolean] {
  const x0 = box.minX - pad;
  const x1 = box.maxX + pad;
  const z0 = box.minZ - pad;
  const z1 = box.maxZ + pad;
  if (x <= x0 || x >= x1 || z <= z0 || z >= z1) return [x, z, false];
  const dl = x - x0;
  const dr = x1 - x;
  const db = z - z0;
  const dt = z1 - z;
  const m = Math.min(dl, dr, db, dt);
  if (m === dl) return [x0, z, true];
  if (m === dr) return [x1, z, true];
  if (m === db) return [x, z0, true];
  return [x, z1, true];
}

/**
 * Beyond the Iris — The Forgotten Garden Controller (Kumaon Hills Edition)
 * - Exact 120×90 m terrain & 396.2 m loop at 1.3 m/s (~5 min 05 s full walk)
 * - Single-pass linear-to-sRGB ACES Filmic tone mapping via HalfFloat EffectComposer + OutputPass across Low/Med/High
 * - Unclamped real frame-interval telemetry separated from bounded <=20ms physics substeps
 * - Continuous rectangular cottage walls, real 1.20 m hinged doorway, authoritative larch jetty & pond bounds
 * - Six interconnected destinations connected by the three-note bell -> butterfly -> record -> 3-ripple constellation -> Iris pupil story
 */
export class ForgottenGardenController {
  private opts: LaunchOptions;
  private ui: GardenUI;
  private audio: GardenAudio;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private composerRT: THREE.WebGLRenderTarget | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private sunLight: THREE.DirectionalLight;
  private shared: GardenSharedUniforms;

  private assets: GardenAssets | null = null;
  private garden: FlowerGardenResult | null = null;
  private forest: ForestResult | null = null;
  private cottage: CottageResult | null = null;
  private lakeAndTree: LakeAndTreeResult | null = null;
  private ridge: RidgeAndEndingResult | null = null;
  private valleyTrees: TreeBuildResult | null = null;
  private ride: CyclingRigHandles | null = null;
  private terrainMesh: THREE.Mesh | null = null;
  private terrainMaskTex: THREE.DataTexture | null = null;
  private skyMesh: THREE.Mesh | null = null;
  private colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }> = [];

  private destinations: ValleyDestination[] = [];
  private quality: QualityPreset = 'high';
  private mouseSensitivity = 1.0;
  private presented = false;
  private disposed = false;
  private rideActive = false;
  private rideElapsed = 0;
  private pinCam: { pos: THREE.Vector3; look: THREE.Vector3; fov: number } | null = null;

  private playerPos = new THREE.Vector3(GARDEN_SPAWN.x, 1.35, GARDEN_SPAWN.z);
  private playerVel = { x: 0, y: 0, z: 0 };
  private grounded = true;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private yaw = GARDEN_SPAWN.yaw;
  private pitch = GARDEN_SPAWN.pitch;
  private keys = new Set<string>();
  private joyVec = { x: 0, y: 0 };
  private lookMode: 'idle' | 'pending' | 'locked' | 'limited' = 'idle';
  private suppressNextWaterClick = false;
  private hintTimer: number | null = null;
  private activeZoneId = 0;
  private seatedMode: 'none' | 'swing' | 'bench' = 'none';
  private currentInteraction: ActiveInteraction | null = null;
  private bellRungOnce = false;
  private constellationWhispered = false;
  private ridgeChimePlayed = false;

  // Unclamped real frame interval telemetry (ms)
  private frameIntervalsMs: number[] = [];
  private lastDrawCalls = 0;
  private lastTriangles = 0;
  private gpuRendererName = 'WebGL2';

  private dprCap = 1.6;
  private dprScale = 1.0;
  private dprEvalCooldown = 0;
  private sceneCompiled = false;
  private loopRunning = false;
  private camFrustum = new THREE.Frustum();
  private camProjScreenMat = new THREE.Matrix4();

  private rafId = 0;
  private lastTime = performance.now();
  private elapsed = 0;
  private raycaster = new THREE.Raycaster();
  private tmpPos = new THREE.Vector3();
  private tmpLook = new THREE.Vector3();
  private tmpFwd = new THREE.Vector3();

  private boundKeyDown = (e: KeyboardEvent) => this.onKeyDown(e);
  private boundKeyUp = (e: KeyboardEvent) => this.onKeyUp(e);
  private boundResize = () => this.onResize();
  private boundPointerLockChange = () => this.onPointerLockChange();
  private boundLockError = () => {
    if (this.lookMode === 'pending' && this.canPlay()) this.setLookMode('limited');
  };
  private boundMouseMove = (e: MouseEvent) => this.onMouseMove(e);
  private boundLookStart = (e: PointerEvent) => this.onCanvasPointerDown(e);
  private boundCanvasClick = (e: MouseEvent) => this.onCanvasClick(e);
  private boundBlur = () => this.releaseInput();
  private boundVisibility = () => {
    if (document.hidden) this.releaseInput();
    else {
      this.lastTime = performance.now();
      if (this.canPlay()) this.ui.setControlsHintVisible(true);
    }
  };
  private boundContextLost = (e: Event) => {
    e.preventDefault();
    if (this.disposed) return;
    this.opts.onFatalError?.('context-lost', 'WebGL2 context lost');
    this.dispose();
  };

  constructor(opts: LaunchOptions) {
    this.opts = opts;
    const isMobile = window.innerWidth <= 820 || window.matchMedia('(pointer: coarse)').matches;
    this.quality = isMobile ? 'medium' : 'high';
    this.dprCap = this.quality === 'high' ? 1.6 : 1.35;
    this.mouseSensitivity = readSavedSensitivity();

    this.audio = new GardenAudio(Boolean(opts.initialMuted));
    this.shared = createSharedUniforms();
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#343b2c', 0.0068);

    this.camera = new THREE.PerspectiveCamera(56, window.innerWidth / Math.max(1, window.innerHeight), 0.12, 420);
    this.camera.rotation.order = 'YXZ';

    this.ui = new GardenUI(
      document.body,
      this.destinations,
      this.quality,
      this.audio.isMuted(),
      {
        onLeave: () => this.leave(),
        onToggleMute: () => this.toggleMute(),
        onSetQuality: (q) => this.setQuality(q),
        onSetSensitivity: (mult) => this.setSensitivity(mult),
        onResetToPath: () => this.resetToNearestPath(),
        onJumpToStop: (id) => this.jumpToStop(id),
        onSkipRide: () => this.finishRide(),
        onInteract: () => this.triggerInteract(),
        onMoveInput: (x, y) => {
          this.joyVec.x = x;
          this.joyVec.y = y;
        },
        onLookDelta: (dx, dy) => this.applyLookDelta(dx, dy, 0.0045 * this.mouseSensitivity),
        onJumpTouch: () => {
          if (this.canPlay()) this.jumpBufferTimer = 0.14;
        },
        onModalToggle: (open) => {
          if (open) this.releaseInput();
          else if (this.canPlay()) this.ui.setControlsHintVisible(true);
        },
        onDrawerToggle: (open) => {
          if (open) this.releaseInput();
          else if (this.canPlay()) this.ui.setControlsHintVisible(true);
        },
        onEndingReturn: () => this.leave(true),
        onEndingStay: () => this.ui.showWhisper('The ridge trail bends south and west back toward the tulips.', 3600),
      },
      this.mouseSensitivity
    );

    // Nostalgic photographic renderer — single-pass ACES Filmic tone mapping & sRGB output via OutputPass!
    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.dprCap));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.86;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.info.autoReset = false;
    this.renderer.domElement.tabIndex = -1;
    this.renderer.domElement.setAttribute(
      'aria-label',
      'The Forgotten Garden. Click for free mouse look. WASD moves, Space jumps, Shift runs, E interacts, M toggles menu, Escape releases the mouse.'
    );
    this.ui.canvasHost.appendChild(this.renderer.domElement);

    // Query real WebGL2 GPU string for accurate hardware telemetry
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        this.gpuRendererName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'WebGL2');
      }
    } catch {
      /* ignore */
    }

    // Warm low Kumaon sun + cool soft sky fill + warm forest floor bounce so bark in shadow stays readable!
    const hemi = new THREE.HemisphereLight('#8fa8be', '#2f3320', 0.54);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight('#ffd088', 2.25);
    this.sunLight.position.copy(this.shared.uSunDir.value).multiplyScalar(42);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 96;
    const sc = 23;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.03;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    const coolFill = new THREE.DirectionalLight('#738ca0', 0.24);
    coolFill.position.set(14, 10, 28);
    this.scene.add(coolFill);

    // Golden late-afternoon Kumaon sky dome
    const skyGeo = new THREE.SphereGeometry(320, 32, 20);
    const skyMat = createGoldenSkyMaterial(this.shared);
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);

    // Linear HalfFloat post-processing pipeline ending with OutputPass so tone mapping & sRGB happen ONCE on all quality tiers!
    try {
      const pr = this.renderer.getPixelRatio();
      this.composerRT = new THREE.WebGLRenderTarget(
        Math.max(1, Math.round(window.innerWidth * pr)),
        Math.max(1, Math.round(window.innerHeight * pr)),
        {
          type: THREE.HalfFloatType,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
        }
      );
      this.composer = new EffectComposer(this.renderer, this.composerRT);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.16, // Restrained highlight-only glow (no washed-out bloom haze!)
        0.46,
        0.92
      );
      this.bloomPass.enabled = (this.quality as QualityPreset) !== 'low';
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new ShaderPass(FilmMistShader));
      this.composer.addPass(new OutputPass());
    } catch {
      this.composer = null;
      this.composerRT?.dispose();
      this.composerRT = null;
    }

    // Input listeners
    window.addEventListener('keydown', this.boundKeyDown);
    window.addEventListener('keyup', this.boundKeyUp);
    window.addEventListener('resize', this.boundResize);
    window.addEventListener('blur', this.boundBlur);
    document.addEventListener('visibilitychange', this.boundVisibility);
    document.addEventListener('pointerlockchange', this.boundPointerLockChange);
    document.addEventListener('pointerlockerror', this.boundLockError);
    document.addEventListener('mousemove', this.boundMouseMove);
    this.renderer.domElement.addEventListener('webglcontextlost', this.boundContextLost);
    this.renderer.domElement.addEventListener('pointerdown', this.boundLookStart);
    this.renderer.domElement.addEventListener('click', this.boundCanvasClick);

    this.installDebugHooks();
    void this.bootstrap();
  }

  private installDebugHooks(): void {
    (window as Window & { __GARDEN_DEBUG__?: unknown }).__GARDEN_DEBUG__ = {
      setCam: (pos: [number, number, number], lookAt: [number, number, number], fov = 56) => {
        this.rideActive = false;
        this.ui.setRideMode(false);
        this.ride?.setRideVisible(false);
        this.pinCam = { pos: new THREE.Vector3(...pos), look: new THREE.Vector3(...lookAt), fov };
        this.playerPos.set(pos[0], this.getFloorHeight(pos[0], pos[2]), pos[2]);
        for (const dest of this.destinations) {
          if (Math.hypot(pos[0] - dest.x, pos[2] - dest.z) < dest.radius * 0.9) {
            this.activeZoneId = dest.id;
            this.ui.setZone(dest.id, dest.label);
            break;
          }
        }
      },
      clearCam: () => {
        this.pinCam = null;
      },
      setHudHidden: (hidden: boolean) => {
        this.ui.root.classList.toggle('is-hud-hidden', Boolean(hidden));
      },
      waitAllLandmarks: async () => {
        if (!this.assets) return false;
        this.assets.unlockLandmarkStreaming();
        await Promise.all([
          this.assets.loadLandmarkModel('fawn-and-butterfly.glb', true),
          this.assets.loadLandmarkModel('foxglove-cottage.glb', true),
          this.assets.loadLandmarkModel('koi-pond.glb', true),
          this.assets.loadLandmarkModel('memory-oak.glb', true),
          this.assets.loadLandmarkModel('iris-sculpture.glb', true),
        ]);
        await new Promise<void>((r) => window.requestAnimationFrame(() => window.requestAnimationFrame(() => r())));
        return true;
      },
      showReferencePhotoView: () => {
        if (!this.assets) return;
        this.rideActive = false;
        this.ui.setRideMode(false);
        this.ride?.setRideVisible(false);
        const by = this.assets.terrain.getHeight(REFERENCE_PHOTO_CAM.pos[0], REFERENCE_PHOTO_CAM.pos[2]);
        const ly = this.assets.terrain.getHeight(REFERENCE_PHOTO_CAM.lookAt[0], REFERENCE_PHOTO_CAM.lookAt[2]);
        this.pinCam = {
          pos: new THREE.Vector3(REFERENCE_PHOTO_CAM.pos[0], by + REFERENCE_PHOTO_CAM.pos[1], REFERENCE_PHOTO_CAM.pos[2]),
          look: new THREE.Vector3(REFERENCE_PHOTO_CAM.lookAt[0], ly + REFERENCE_PHOTO_CAM.lookAt[1], REFERENCE_PHOTO_CAM.lookAt[2]),
          fov: REFERENCE_PHOTO_CAM.fov,
        };
      },
      setRideSec: (sec: number) => {
        this.pinCam = null;
        this.rideActive = true;
        this.rideElapsed = sec;
        this.ui.setRideMode(true);
        this.ride?.setRideVisible(true);
      },
      finishRide: () => this.finishRide(),
      jumpStop: (id: number) => {
        this.pinCam = null;
        this.jumpToStop(id);
      },
      setPose: (x: number, z: number, yaw = this.yaw, pitch = this.pitch) => {
        this.pinCam = null;
        this.rideActive = false;
        this.ui.setRideMode(false);
        this.ride?.setRideVisible(false);
        this.seatedMode = 'none';
        this.playerPos.set(x, this.getFloorHeight(x, z), z);
        this.playerVel.x = this.playerVel.y = this.playerVel.z = 0;
        this.grounded = true;
        this.yaw = yaw;
        this.pitch = pitch;
      },
      setQuality: (q: QualityPreset) => this.setQuality(q),
      setSensitivity: (v: number) => this.setSensitivity(v),
      triggerInteract: () => this.triggerInteract(),
      triggerRippleAt: (x: number, z: number) => this.handlePondRipple(x, z),
      testRouteCapsule: (stepM = 0.18) => this.runRouteCapsuleAudit(stepM),
      stats: () => {
        const sorted = [...this.frameIntervalsMs].sort((a, b) => a - b);
        const medianMs = sorted.length ? sorted[Math.floor(sorted.length * 0.5)] : 16.67;
        const p95Ms = sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] : 16.67;
        const maxMs = sorted.length ? sorted[sorted.length - 1] : 16.67;
        return {
          gpu: this.gpuRendererName,
          quality: this.quality,
          presented: this.presented,
          rideActive: this.rideActive,
          lookMode: this.lookMode,
          pointerLocked: document.pointerLockElement === this.renderer.domElement,
          sensitivity: this.mouseSensitivity,
          tulipCount: this.garden?.tulipCount ?? 0,
          fpsAvg: medianMs > 0 ? Math.round(1000 / medianMs) : 0,
          medianFrameMs: Number(medianMs.toFixed(2)),
          p95FrameMs: Number(p95Ms.toFixed(2)),
          maxFrameMs: Number(maxMs.toFixed(2)),
          playerPos: [
            Number(this.playerPos.x.toFixed(2)),
            Number(this.playerPos.y.toFixed(2)),
            Number(this.playerPos.z.toFixed(2)),
          ],
          vel: [
            Number(this.playerVel.x.toFixed(2)),
            Number(this.playerVel.y.toFixed(2)),
            Number(this.playerVel.z.toFixed(2)),
          ],
          grounded: this.grounded,
          yaw: Number(this.yaw.toFixed(4)),
          pitch: Number(this.pitch.toFixed(4)),
          zone: this.activeZoneId,
          activePrompt: this.currentInteraction?.label ?? null,
          doorOpenRatio: Number((this.cottage?.getDoorOpenRatio() ?? 0).toFixed(2)),
          rippleCount: this.lakeAndTree?.getRippleCount() ?? 0,
          constellationAwakened: this.lakeAndTree?.isConstellationAwakened() ?? false,
          seatedMode: this.seatedMode,
          triangles: this.lastTriangles,
          drawCalls: this.lastDrawCalls,
        };
      },
    };
  }

  private async bootstrap(): Promise<void> {
    const yieldFrame = () => new Promise<void>((r) => window.setTimeout(r, 0));
    try {
      const assets = await loadGardenAssets(this.renderer, this.opts.assetBase ?? './');
      if (this.disposed) {
        assets.dispose();
        return;
      }
      this.assets = assets;

      if (assets.envTexture) {
        this.scene.environment = assets.envTexture;
        (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.52;
      }

      this.destinations = assets.terrain.data.destinations.map((d) => {
        const meta = DESTINATION_SLUGS[d.id];
        return {
          id: d.id,
          slug: meta.slug,
          label: meta.title || d.label,
          subtitle: meta.subtitle,
          x: d.trail_entrance_xyz[0],
          y: d.trail_entrance_xyz[1],
          z: d.trail_entrance_xyz[2],
          distanceFromStartM: d.distance_from_start_m,
          radius: meta.radius,
          color: meta.color,
        };
      });

      const stopsEl = this.ui.root.querySelector('.fg-stops');
      if (stopsEl) {
        stopsEl.innerHTML = this.destinations
          .map(
            (d) =>
              `<button type="button" class="fg-stop" data-stop="${d.id}"><span>0${d.id}</span><strong>${d.label}</strong></button>`
          )
          .join('');
        stopsEl.querySelectorAll<HTMLButtonElement>('[data-stop]').forEach((btn) => {
          btn.addEventListener('click', () => {
            this.ui.closeDrawer();
            this.jumpToStop(Number(btn.dataset.stop || '1'));
          });
        });
      }

      await yieldFrame();
      if (this.disposed) return;

      // 1. Exact 120×90 m terrain mesh from Valley-Layout.glb heightmap
      const isLow = this.quality === 'low';
      const segX = isLow ? 96 : 160;
      const segZ = isLow ? 72 : 120;
      const tGeo = new THREE.PlaneGeometry(120, 90, segX, segZ);
      tGeo.rotateX(-Math.PI * 0.5);
      const tPos = tGeo.attributes.position;
      for (let i = 0; i < tPos.count; i++) {
        const wx = tPos.getX(i);
        const wz = tPos.getZ(i);
        tPos.setY(i, assets.terrain.getHeight(wx, wz));
      }
      tGeo.computeVertexNormals();

      const maskRaw = assets.terrain.createTrailMaskTexture();
      this.terrainMaskTex = new THREE.DataTexture(maskRaw.data, maskRaw.width, maskRaw.height, THREE.RGBAFormat);
      this.terrainMaskTex.minFilter = THREE.LinearFilter;
      this.terrainMaskTex.magFilter = THREE.LinearFilter;
      this.terrainMaskTex.needsUpdate = true;

      const tMat = createTerrainMaterial(assets, this.terrainMaskTex, this.shared);
      this.terrainMesh = new THREE.Mesh(tGeo, tMat);
      this.terrainMesh.receiveShadow = true;
      this.scene.add(this.terrainMesh);

      await yieldFrame();
      if (this.disposed) return;

      // 2. Hero Flower Garden (The Tulip Walk + 33 instanced trail lanterns)
      this.garden = buildFlowerGarden(assets, this.shared, isLow);
      this.scene.add(this.garden.group);
      this.colliders.push(...this.garden.colliders);

      await yieldFrame();
      if (this.disposed) return;

      // 3. Bicycle & animated 5.8s cyclist intro rig + parked green Touring-Bicycle.glb
      this.ride = createBicycleAndRider(this.scene, assets.terrain, assets);

      // 4. Valley-wide forest excluding hero clearings & 3/4 cottage approach sightline!
      this.valleyTrees = buildValleyForest(assets, this.shared, assets.terrain.data.trees, [
        { x: -9.0, z: 28.0, r: 9.2 },   // The Tulip Walk sunlit opening
        { x: -36.82, z: 6.25, r: 6.6 }, // Butterfly Clearing sunlit canopy break around spotted fawn
        { x: -37.0, z: -34.7, r: 6.8 }, // Foxglove Cottage footprint
        { x: -40.8, z: -23.6, r: 5.5 }, // Three-quarter cottage silhouette sightline between pines
        { x: 28.0, z: -27.0, r: 7.2 },  // The Memory Oak & carved reading bench clearing
        { x: 52.0, z: 1.5, r: 7.5 },    // The Iris high-ridge vista
      ]);
      this.scene.add(this.valleyTrees.group);
      this.colliders.push(...this.valleyTrees.colliders);

      // Add authored rock/tree obstacle cylinders outside the cottage continuous-wall envelope
      for (const [ox, oz, orad] of assets.extras.obstacles) {
        if (ox >= -41.5 && ox <= -32.5 && oz >= -38.5 && oz <= -30.5) continue; // Cottage handled by continuous walls!
        this.colliders.push({ x: ox, z: oz, radius: Math.max(0.18, orad * 0.85), minY: -5, maxY: 20 });
      }

      await yieldFrame();
      if (this.disposed) return;

      // 5. Stage-1 immediate scene mounts (Stage-2 landmark GLBs stream progressively on demand or nearby!)
      this.forest = buildForest(assets, this.shared, isLow);
      this.scene.add(this.forest.group);

      await yieldFrame();
      if (this.disposed) return;

      this.cottage = buildCottage(assets, this.shared, isLow);
      this.scene.add(this.cottage.group);

      await yieldFrame();
      if (this.disposed) return;

      this.lakeAndTree = buildLakeAndTree(assets, this.shared, isLow);
      this.scene.add(this.lakeAndTree.group);
      this.colliders.push(...this.lakeAndTree.colliders);

      this.ridge = buildRidgeAndEnding(assets, this.shared, isLow);
      this.scene.add(this.ridge.group);

      this.playerPos.set(GARDEN_SPAWN.x, this.getFloorHeight(GARDEN_SPAWN.x, GARDEN_SPAWN.z), GARDEN_SPAWN.z);

      await yieldFrame();
      if (this.disposed) return;

      const anyRenderer = this.renderer as THREE.WebGLRenderer & {
        compileAsync?: (s: THREE.Object3D, c: THREE.Camera) => Promise<void>;
      };
      if (typeof anyRenderer.compileAsync === 'function') {
        await anyRenderer.compileAsync(this.scene, this.camera);
      } else {
        this.renderer.compile(this.scene, this.camera);
      }
      if (this.disposed) return;

      this.sceneCompiled = true;
      // Real first-frame readiness signal (never resolved by a fake timer!)
      this.opts.onReady?.();
      if (this.presented && !this.loopRunning) {
        this.startRenderLoop();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err || 'Garden load error');
      this.opts.onFatalError?.('renderer-init-error', msg);
    }
  }

  private renderCurrentFrame(): void {
    this.renderer.info.reset();

    // Update Mirror Lake planar reflection strictly when near the pond (< 30m) and inside view frustum!
    if (this.lakeAndTree && this.assets) {
      const distLake = Math.hypot(this.camera.position.x - MIRROR_LAKE_BOUNDS.cx, this.camera.position.z - MIRROR_LAKE_BOUNDS.cz);
      if (distLake < 30) {
        this.camera.updateMatrixWorld();
        this.camProjScreenMat.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
        this.camFrustum.setFromProjectionMatrix(this.camProjScreenMat);
        if (this.camFrustum.intersectsObject(this.lakeAndTree.waterMesh)) {
          this.lakeAndTree.renderReflection(this.renderer, this.scene, this.camera, this.garden?.group ?? null);
        }
      }
    }

    if (this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    this.lastDrawCalls = this.renderer.info.render.calls;
    this.lastTriangles = this.renderer.info.render.triangles;
  }

  private startRenderLoop(): void {
    if (this.loopRunning || this.disposed) return;
    this.loopRunning = true;
    if (this.rideActive && this.ride) {
      this.ride.applyRideFrame(0, this.camera);
    } else {
      this.camera.position.set(this.playerPos.x, this.playerPos.y + WORLD_EYE_HEIGHT, this.playerPos.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }
    this.sunLight.target.position.set(this.camera.position.x, this.playerPos.y, this.camera.position.z - 4);
    this.sunLight.position.copy(this.sunLight.target.position).addScaledVector(this.shared.uSunDir.value, 36);
    if (this.skyMesh) this.skyMesh.position.copy(this.camera.position);
    this.renderCurrentFrame();

    this.lastTime = performance.now();
    this.rafId = window.requestAnimationFrame((t) => this.tick(t));
  }

  public presentWorld(): void {
    if (this.presented || this.disposed) return;
    this.presented = true;

    if (this.opts.reducedMotion) {
      this.finishRide();
    } else {
      this.rideActive = true;
      this.rideElapsed = 0;
      this.ui.setRideMode(true);
      this.ride?.setRideVisible(true);
      this.audio.setRideActive(true);
    }

    if (this.sceneCompiled) {
      this.startRenderLoop();
    }
    this.ui.setPresented(true);
    this.audio.init();
    // Begin staggered background streaming of Stage-2 landmarks only AFTER first playable frame is live!
    window.setTimeout(() => {
      if (!this.disposed) this.assets?.unlockLandmarkStreaming();
    }, 220);
  }

  private finishRide(): void {
    this.rideActive = false;
    this.ui.setRideMode(false);
    this.ride?.setRideVisible(false);
    this.audio.setRideActive(false);

    // Identical safe ground pose, orientation, zero roll, and input state after ride, Skip, or reduced-motion!
    this.playerPos.set(GARDEN_SPAWN.x, this.getFloorHeight(GARDEN_SPAWN.x, GARDEN_SPAWN.z), GARDEN_SPAWN.z);
    this.playerVel.x = this.playerVel.y = this.playerVel.z = 0;
    this.grounded = true;
    this.yaw = GARDEN_SPAWN.yaw;
    this.pitch = GARDEN_SPAWN.pitch;
    this.camera.fov = 56;
    this.camera.updateProjectionMatrix();
    this.camera.position.set(this.playerPos.x, this.playerPos.y + WORLD_EYE_HEIGHT, this.playerPos.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');

    this.activeZoneId = 1;
    const stop1 = this.destinations.find((d) => d.id === 1);
    this.ui.setZone(1, stop1?.label ?? 'The Tulip Walk', stop1?.subtitle ?? 'Ring the bicycle bell in the tulips.');
    this.setLookMode('idle');
  }

  public setMuted(muted: boolean): void {
    this.audio.setMuted(muted);
    this.ui.setMuted(muted);
  }

  private toggleMute(): void {
    const next = !this.audio.isMuted();
    this.setMuted(next);
    this.opts.onMuteChange?.(next);
  }

  private setSensitivity(mult: number): void {
    this.mouseSensitivity = Math.max(0.4, Math.min(2.0, Number(mult) || 1.0));
    try {
      window.localStorage.setItem(SENS_STORAGE_KEY, this.mouseSensitivity.toFixed(2));
    } catch {
      /* ignore */
    }
  }

  private setQuality(q: QualityPreset): void {
    this.quality = q;
    this.dprCap = q === 'high' ? 1.6 : q === 'medium' ? 1.35 : 1.0;
    this.dprScale = 1.0;
    this.onResize();
    if (this.bloomPass) this.bloomPass.enabled = q !== 'low';
    this.renderer.shadowMap.enabled = q !== 'low';
    this.lakeAndTree?.setLowQuality(q === 'low');
  }

  private resetToNearestPath(): void {
    if (!this.assets) return;
    this.seatedMode = 'none';
    this.lakeAndTree?.setRisingLeaves(false);
    const np = this.assets.terrain.getNearestTrailPoint(this.playerPos.x, this.playerPos.z);
    this.playerPos.set(np.x, this.getFloorHeight(np.x, np.z), np.z);
    this.playerVel.x = this.playerVel.y = this.playerVel.z = 0;
    this.grounded = true;
    this.ui.showWhisper('Returned gently to the garden path.', 2200);
  }

  private jumpToStop(id: number): void {
    const dest = this.destinations.find((d) => d.id === id);
    if (!dest || !this.assets) return;
    this.assets.unlockLandmarkStreaming();
    this.seatedMode = 'none';
    this.lakeAndTree?.setRisingLeaves(false);
    // Walking-height arrival vantages matching the 6 Kumaon reference views!
    const stopPoses: Record<number, { x: number; z: number; yaw: number; pitch: number }> = {
      1: { x: GARDEN_SPAWN.x, z: GARDEN_SPAWN.z, yaw: GARDEN_SPAWN.yaw, pitch: GARDEN_SPAWN.pitch },
      2: { x: -32.2, z: 8.65, yaw: 1.08, pitch: -0.10 },   // Sunlit clearing framing the spotted fawn & butterfly
      3: { x: -42.5, z: -23.1, yaw: -0.46, pitch: 0.04 },  // Full 3/4 silhouette of Foxglove Cottage between pines
      4: { x: -4.2, z: -9.0, yaw: -Math.PI * 0.5, pitch: -0.16 }, // Larch jetty framing lamps, teal koi & starry water
      5: { x: 24.8, z: -34.2, yaw: -0.12, pitch: 0.04 },   // Memory Oak framing carved open-book bench & cedar swing
      6: { x: 46.8, z: 1.15, yaw: -Math.PI * 0.5, pitch: 0.10 }, // Copper/verdigris Iris Sculpture & Himalayan ridges
    };
    const pose = stopPoses[id] ?? { x: dest.x, z: dest.z, yaw: 0, pitch: -0.04 };
    this.playerPos.set(pose.x, this.getFloorHeight(pose.x, pose.z), pose.z);
    this.playerVel.x = this.playerVel.y = this.playerVel.z = 0;
    this.grounded = true;
    this.yaw = pose.yaw;
    this.pitch = pose.pitch;
    this.activeZoneId = id;
    this.ui.setZone(dest.id, dest.label, dest.subtitle);
  }

  private canPlay(): boolean {
    return (
      this.presented &&
      !this.disposed &&
      !this.rideActive &&
      !this.pinCam &&
      !document.hidden &&
      !this.ui.isModalOpen() &&
      !this.ui.isDrawerOpen() &&
      this.seatedMode === 'none'
    );
  }

  private setLookMode(mode: 'idle' | 'locked' | 'limited'): void {
    this.lookMode = mode;
    if (this.hintTimer !== null) {
      window.clearTimeout(this.hintTimer);
      this.hintTimer = null;
    }
    this.ui.setLookHint(mode);
    this.ui.setControlsHintVisible(this.canPlay());
    if (mode !== 'idle') {
      this.hintTimer = window.setTimeout(() => this.ui.setControlsHintVisible(false), 4000);
    }
  }

  private releaseInput(): void {
    this.keys.clear();
    this.joyVec.x = 0;
    this.joyVec.y = 0;
    this.ui.resetJoyVisual();
    this.playerVel.x = 0;
    this.playerVel.z = 0;
    this.jumpBufferTimer = 0;
    this.setLookMode('idle');
    if (document.pointerLockElement === this.renderer.domElement) {
      document.exitPointerLock?.();
    }
  }

  private requestPointerLook(): void {
    if (
      !this.presented ||
      this.disposed ||
      this.rideActive ||
      this.pinCam ||
      document.hidden ||
      this.ui.isModalOpen() ||
      this.seatedMode !== 'none'
    ) {
      return;
    }
    if (document.pointerLockElement || this.lookMode === 'pending') return;
    if (this.lookMode === 'idle') {
      // Prevent the initial pointer-capture click from accidentally rippling the pond!
      this.suppressNextWaterClick = true;
    }
    this.audio.init();
    this.ui.closeDrawer();
    const canvas = this.renderer.domElement;
    canvas.focus({ preventScroll: true });
    this.lookMode = 'pending';
    if (!canvas.requestPointerLock) {
      this.boundLockError();
      return;
    }
    try {
      const maybePromise = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      maybePromise?.catch?.(this.boundLockError);
    } catch {
      this.boundLockError();
    }
  }

  private onCanvasPointerDown(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !e.isPrimary) return;
    this.requestPointerLook();
  }

  private onPointerLockChange(): void {
    if (document.pointerLockElement === this.renderer.domElement) {
      if (this.lookMode === 'pending' && this.canPlay()) this.setLookMode('locked');
      else if (this.lookMode !== 'locked') document.exitPointerLock?.();
    } else if (this.lookMode === 'locked') {
      this.releaseInput();
    }
  }

  private applyLookDelta(dx: number, dy: number, sens: number): void {
    this.yaw -= dx * sens;
    this.pitch = Math.max(-1.28, Math.min(1.28, this.pitch - dy * sens));
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (this.disposed || !this.presented) return;
    const code = e.code;
    const target = e.target as HTMLElement | null;

    if (code === 'Escape') {
      if (this.ui.isModalOpen()) {
        this.ui.closeModal();
      } else if (this.ui.isDrawerOpen()) {
        this.ui.closeDrawer();
      } else if (this.seatedMode !== 'none') {
        this.seatedMode = 'none';
        this.lakeAndTree?.setRisingLeaves(false);
        this.ui.setControlsHintVisible(this.canPlay());
      } else if (this.rideActive) {
        this.finishRide();
      } else {
        this.releaseInput();
      }
      return;
    }

    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.isComposing ||
      target?.isContentEditable ||
      target?.closest?.('input, textarea, select') ||
      (code === 'Space' && target?.closest?.('button, a'))
    ) {
      return;
    }

    if (this.rideActive) {
      if (code === 'Space' || code === 'Enter') {
        e.preventDefault();
        this.finishRide();
      }
      return;
    }

    if (code === 'KeyM' && !e.repeat && !this.ui.isModalOpen()) {
      this.ui.toggleDrawer();
      return;
    }

    if (code === 'KeyE' && !e.repeat && !this.ui.isModalOpen()) {
      this.triggerInteract();
      return;
    }

    if (!this.canPlay()) return;

    if (
      code === 'KeyW' ||
      code === 'KeyA' ||
      code === 'KeyS' ||
      code === 'KeyD' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'Space' ||
      code === 'ShiftLeft' ||
      code === 'ShiftRight'
    ) {
      e.preventDefault();
      if (e.repeat) return;
      this.audio.init();
      this.keys.add(code);
      if (code === 'Space') this.jumpBufferTimer = 0.14;
    }
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }

  private onMouseMove(e: MouseEvent): void {
    if (!this.canPlay()) return;
    const locked = this.lookMode === 'locked' && document.pointerLockElement === this.renderer.domElement;
    const limited = this.lookMode === 'limited' && e.target === this.renderer.domElement;
    if (!locked && !limited) return;
    const baseGain = locked ? 0.0022 : Math.max(0.003, (Math.PI * 2) / Math.max(320, window.innerWidth));
    this.applyLookDelta(e.movementX, e.movementY, baseGain * this.mouseSensitivity);
  }

  private handlePondRipple(wx: number, wz: number): void {
    if (!this.lakeAndTree) return;
    const count = this.lakeAndTree.triggerRipple(wx, wz);
    this.audio.playWaterRipple();
    if (count === 3 && !this.constellationWhispered) {
      this.constellationWhispered = true;
      this.ridge?.setConstellationAwakened(true);
      this.audio.playThreeNoteMotif('celesta');
      this.ui.showWhisper('Three ripples pull the night sky closer — a small constellation awakens in the water.', 4400);
    }
  }

  private onCanvasClick(e: MouseEvent): void {
    if (this.suppressNextWaterClick) {
      this.suppressNextWaterClick = false;
      return;
    }
    if (!this.canPlay() || !this.lakeAndTree) return;
    const locked = this.lookMode === 'locked' && document.pointerLockElement === this.renderer.domElement;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = locked ? 0 : ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = locked ? 0 : -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hits = this.raycaster.intersectObject(this.lakeAndTree.waterMesh, false);
    if (hits.length > 0 && hits[0].distance < 26) {
      this.handlePondRipple(hits[0].point.x, hits[0].point.z);
    }
  }

  private triggerInteract(): void {
    if (this.seatedMode !== 'none') {
      this.seatedMode = 'none';
      this.lakeAndTree?.setRisingLeaves(false);
      this.ui.setInteractPrompt(null);
      return;
    }
    this.currentInteraction?.run();
  }

  /** True if point (x, z) lies inside Foxglove Cottage interior walls. */
  private isInsideCottageWalls(x: number, z: number): boolean {
    const cx = FOXGLOVE_COTTAGE.cx;
    const cz = FOXGLOVE_COTTAGE.cz;
    return (
      Math.abs(x - cx) < FOXGLOVE_COTTAGE.sideWallHalfX - 0.04 &&
      z > cz + FOXGLOVE_COTTAGE.backWallOffsetZ + 0.04 &&
      z < cz + FOXGLOVE_COTTAGE.frontWallOffsetZ - 0.02
    );
  }

  private evaluateInteraction(): void {
    if (this.rideActive || !this.assets) {
      this.currentInteraction = null;
      this.ui.setInteractPrompt(null);
      return;
    }
    if (this.seatedMode !== 'none') {
      this.currentInteraction = { id: 'stand', label: 'Stand up', run: () => {} };
      this.ui.setInteractPrompt('Stand up');
      return;
    }

    const eyeX = this.playerPos.x;
    const eyeY = this.playerPos.y + WORLD_EYE_HEIGHT;
    const eyeZ = this.playerPos.z;
    this.camera.getWorldDirection(this.tmpFwd);
    const playerInsideCottage = this.isInsideCottageWalls(eyeX, eyeZ);
    const doorOpenRatio = this.cottage?.getDoorOpenRatio() ?? 0;

    const candidates: Array<{ score: number; item: ActiveInteraction }> = [];
    const consider = (
      pos: THREE.Vector3,
      maxDist: number,
      item: ActiveInteraction,
      opts?: { interiorOnly?: boolean; minDot?: number }
    ) => {
      const dx = pos.x - eyeX;
      const dy = pos.y - eyeY;
      const dz = pos.z - eyeZ;
      const dist3d = Math.hypot(dx, dy, dz);
      const distXZ = Math.hypot(dx, dz);
      if (distXZ > maxDist) return;

      // Require a visible target in front of the camera in XZ (never trigger from objects behind the player,
      // while allowing natural horizontal gaze over waist-high benches, books, diaries & bicycle bells!)
      const minDot = opts?.minDot ?? 0.28;
      const fwdXZ = Math.hypot(this.tmpFwd.x, this.tmpFwd.z);
      if (distXZ > 0.25 && fwdXZ > 1e-4) {
        const dotXZ = (dx * this.tmpFwd.x + dz * this.tmpFwd.z) / (distXZ * fwdXZ);
        if (dotXZ < minDot) return;
      } else if (dist3d > 0.25) {
        const dot = (dx * this.tmpFwd.x + dy * this.tmpFwd.y + dz * this.tmpFwd.z) / dist3d;
        if (dot < minDot) return;
      }

      // Prevent prompts through cottage walls or through a closed cottage door!
      if (opts?.interiorOnly && !playerInsideCottage) {
        const atOpenDoorway =
          doorOpenRatio >= 0.72 &&
          Math.abs(eyeX - FOXGLOVE_COTTAGE.cx) < 0.75 &&
          eyeZ < FOXGLOVE_COTTAGE.cz + FOXGLOVE_COTTAGE.frontWallOffsetZ + 0.85;
        if (!atOpenDoorway) return;
      }

      candidates.push({ score: distXZ, item });
    };

    // 1. Parked green Touring Bicycle bell at The Tulip Walk
    if (this.ride) {
      consider(this.ride.parkedBikeWorldPos, 3.2, {
        id: 'bell',
        label: 'Ring bicycle bell',
        run: () => {
          this.ride?.ringBellVisual();
          this.audio.playThreeNoteMotif('bell');
          this.garden?.triggerGuideButterfly();
          if (!this.bellRungOnce) {
            this.bellRungOnce = true;
            this.ui.showWhisper('Three soft notes drift into the trees. A cream butterfly lifts toward the forest.', 4200);
          }
        },
      });
    }

    // 2. Foxglove Cottage door, diary & brass gramophone
    if (this.cottage) {
      // Only allow door prompt near the south doorway (not through the back or side masonry walls!)
      const nearDoorCorridor =
        Math.abs(eyeX - FOXGLOVE_COTTAGE.cx) < 1.85 &&
        Math.abs(eyeZ - (FOXGLOVE_COTTAGE.cz + FOXGLOVE_COTTAGE.frontWallOffsetZ)) < 2.6;
      if (nearDoorCorridor) {
        consider(this.cottage.doorPos, 2.7, {
          id: 'door',
          label: this.cottage.isDoorOpen() ? 'Close cottage door' : 'Open cottage door',
          run: () => {
            this.cottage?.toggleDoor();
            this.audio.playDoorCreak();
          },
        });
      }
      consider(
        this.cottage.diaryPos,
        2.35,
        {
          id: 'diary',
          label: 'Read diary',
          run: () => this.ui.showDiaryModal('cottage'),
        },
        { interiorOnly: true }
      );
      consider(
        this.cottage.recordPos,
        2.35,
        {
          id: 'record',
          label: this.cottage.isRecordPlaying() ? 'Pause gramophone' : 'Play three-note record',
          run: () => {
            const playing = this.cottage!.toggleRecord();
            this.audio.toggleRecordPlayer(playing);
            this.ui.showWhisper(
              playing
                ? 'The brass horn quietly answers the bicycle bell’s three notes.'
                : 'The music room settles back into clockwork silence.',
              3200
            );
          },
        },
        { interiorOnly: true }
      );
    }

    // 3. The Lily Pond jetty & 4. The Memory Oak open book + cedar swing
    if (this.lakeAndTree) {
      consider(
        this.lakeAndTree.dockPos,
        3.6,
        {
          id: 'ripple',
          label: 'Disturb the starry water',
          run: () => {
            const rCount = (this.lakeAndTree?.getRippleCount() ?? 0) + 1;
            const offsetZ = rCount % 3 === 1 ? -9.0 : rCount % 3 === 2 ? -8.35 : -9.65;
            this.handlePondRipple(2.4 + (rCount % 3) * 0.7, offsetZ);
            if (rCount < 3) {
              this.ui.showWhisper('A ring of stars pulls briefly toward the larch jetty.', 3000);
            }
          },
        },
        { minDot: 0.15 }
      );

      consider(this.lakeAndTree.readingBenchBookPos, 2.8, {
        id: 'oak-book',
        label: 'Read open book',
        run: () => this.ui.showDiaryModal('oak'),
      });

      consider(this.lakeAndTree.swingSeatWorldPos, 3.2, {
        id: 'swing',
        label: 'Sit on the cedar swing',
        run: () => {
          this.releaseInput();
          this.seatedMode = 'swing';
          this.lakeAndTree?.setRisingLeaves(true);
          this.audio.playThreeNoteMotif('distant');
          this.ui.showWhisper('Slowly, the fallen leaves reverse and float back toward the canopy.', 4200);
        },
      });
    }

    // 5. The Iris ridge lookout bench & copper spiral threshold
    if (this.ridge) {
      consider(this.ridge.benchPos, 2.9, {
        id: 'bench',
        label: 'Sit on the ridge bench',
        run: () => {
          this.releaseInput();
          this.seatedMode = 'bench';
          this.audio.playThreeNoteMotif('distant');
          this.ui.showWhisper('Clouds drift below the ridge while the Kumaon valley sleeps in gold.', 4200);
        },
      });
      consider(this.ridge.gatewayPos, 3.9, {
        id: 'iris-door',
        label: 'Step into the iris',
        run: () => {
          this.audio.playThreeNoteMotif('celesta');
          this.ui.showEndingChoice();
        },
      });
    }

    candidates.sort((a, b) => a.score - b.score);
    const best = candidates[0]?.item ?? null;
    this.currentInteraction = best;
    this.ui.setInteractPrompt(best ? best.label : null);
  }

  /** Authoritative floor height across terrain, Foxglove Cottage threshold/interior, and Larch Jetty planks. */
  private getFloorHeight(x: number, z: number): number {
    if (!this.assets) return 1.35;
    const terrainY = this.assets.terrain.getHeight(x, z);

    // Foxglove Cottage interior floor & front threshold step
    if (this.isInsideCottageWalls(x, z)) {
      return FOXGLOVE_COTTAGE.interiorFloorY;
    }
    const cx = FOXGLOVE_COTTAGE.cx;
    const frontZ = FOXGLOVE_COTTAGE.cz + FOXGLOVE_COTTAGE.frontWallOffsetZ;
    if (Math.abs(x - cx) <= 0.85 && z >= frontZ - 0.08 && z <= frontZ + 0.56) {
      const t = 1 - Math.max(0, Math.min(1, (z - frontZ) / 0.56));
      return terrainY + (FOXGLOVE_COTTAGE.stepFloorY - terrainY) * t;
    }

    // Larch Jetty walkable plank deck
    if (
      x >= MIRROR_LAKE_BOUNDS.jettyMinX &&
      x <= MIRROR_LAKE_BOUNDS.jettyMaxX + 0.05 &&
      Math.abs(z - MIRROR_LAKE_BOUNDS.jettyCenterZ) <= MIRROR_LAKE_BOUNDS.jettyHalfZ
    ) {
      const rampT = Math.max(0, Math.min(1, (x - MIRROR_LAKE_BOUNDS.jettyMinX) / 0.85));
      return terrainY + (MIRROR_LAKE_BOUNDS.jettyFloorY - terrainY) * rampT;
    }

    return terrainY;
  }

  /**
   * Resolves horizontal player capsule `(nx, nz)` against all continuous walls, doorway states,
   * interior furniture, larch jetty rails, elliptical pond shoreline, and tree/boulder cylinders.
   */
  private resolveHorizontalCollisions(
    nx: number,
    nz: number,
    prevX: number,
    prevZ: number,
    doorOpenRatio: number,
    radius = PLAYER_RADIUS
  ): [number, number] {
    nx = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, nx));
    nz = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, nz));

    const cx = FOXGLOVE_COTTAGE.cx; // -37.0
    const cz = FOXGLOVE_COTTAGE.cz; // -34.7
    const fz = cz + FOXGLOVE_COTTAGE.frontWallOffsetZ; // -31.74
    const bz = cz + FOXGLOVE_COTTAGE.backWallOffsetZ;  // -37.65
    const sx = FOXGLOVE_COTTAGE.sideWallHalfX;         // 3.70
    const dw = FOXGLOVE_COTTAGE.doorHalfWidth;         // 0.60 (1.20m real doorway!)

    // 1. Continuous Foxglove Cottage exterior walls, doorway leaf, interior table & hearth, benches & Iris pedestal
    const boxes: Aabb2D[] = [
      // Cottage West, East, and North (Back) continuous masonry walls
      { minX: cx - sx - 0.14, maxX: cx - sx + 0.06, minZ: bz - 0.12, maxZ: fz + 0.10 },
      { minX: cx + sx - 0.06, maxX: cx + sx + 0.14, minZ: bz - 0.12, maxZ: fz + 0.10 },
      { minX: cx - sx - 0.10, maxX: cx + sx + 0.10, minZ: bz - 0.18, maxZ: bz + 0.08 },
      // Cottage South (Front) wall: Left wing & Right wing flanking the 1.20m doorway
      { minX: cx - sx - 0.10, maxX: cx - dw, minZ: fz - 0.10, maxZ: fz + 0.10 },
      { minX: cx + dw, maxX: cx + sx + 0.10, minZ: fz - 0.10, maxZ: fz + 0.10 },
      // Cottage Interior: central oak table (gramophone & diary) + back hearth & bookshelves
      { minX: cx - 0.88, maxX: cx + 0.88, minZ: cz - 0.58, maxZ: cz + 0.36 },
      { minX: cx - sx + 0.05, maxX: cx + sx - 0.05, minZ: bz, maxZ: cz - 2.24 },
      // Carved Reading Bench under The Memory Oak ([27.80, -29.51])
      { minX: 26.58, maxX: 29.02, minZ: -29.98, maxZ: -29.04 },
      // High-Ridge Split-Log Lookout Bench ([52.35, 5.45]) & Iris Sculpture Pedestal ([53.0, 1.0])
      { minX: 51.95, maxX: 52.75, minZ: 4.55, maxZ: 6.35 },
      { minX: 52.12, maxX: 54.45, minZ: -1.92, maxZ: 3.92 },
    ];

    // Real 1.20m hinged cottage doorway: impassable when closed or still opening (< 68%), open when >= 68%!
    if (doorOpenRatio < 0.68) {
      boxes.push({ minX: cx - dw - 0.04, maxX: cx + dw + 0.04, minZ: fz - 0.10, maxZ: fz + 0.10 });
    } else {
      // Swung-inward wooden door panel inside left jamb
      boxes.push({ minX: cx - dw - 0.05, maxX: cx - dw + 0.09, minZ: fz - 1.18, maxZ: fz - 0.04 });
    }

    for (let i = 0; i < boxes.length; i++) {
      const [rx, rz] = pushOutBox(nx, nz, boxes[i], radius);
      nx = rx;
      nz = rz;
    }

    // 2. Authoritative Larch Jetty coir side-rails & elliptical Lily Pond shoreline
    // Over dry land on the western shore apron (x < -2.35), let the player freely cross/enter the jetty from the trail;
    // once out over the water (x >= -2.35), coir side-rails & eastern lamp posts prevent falling into the pond!
    const wasOnJetty =
      prevX >= -2.55 &&
      prevX <= MIRROR_LAKE_BOUNDS.jettyMaxX + 0.12 &&
      Math.abs(prevZ - MIRROR_LAKE_BOUNDS.jettyCenterZ) <= MIRROR_LAKE_BOUNDS.jettyWalkHalfZ + 0.12;
    const inJettyOverWater = nx >= -2.35 && nx <= MIRROR_LAKE_BOUNDS.jettyMaxX + 0.35;

    if (wasOnJetty && inJettyOverWater) {
      // Coir rope side-rails & eastern water edge at jetty lamps keep player safely on the larch deck
      const minJZ = MIRROR_LAKE_BOUNDS.jettyCenterZ - MIRROR_LAKE_BOUNDS.jettyWalkHalfZ;
      const maxJZ = MIRROR_LAKE_BOUNDS.jettyCenterZ + MIRROR_LAKE_BOUNDS.jettyWalkHalfZ;
      nz = Math.max(minJZ, Math.min(maxJZ, nz));
      nx = Math.min(MIRROR_LAKE_BOUNDS.jettyMaxX - 0.06, nx);
    } else {
      const onJettyNow =
        nx >= MIRROR_LAKE_BOUNDS.jettyMinX - 0.1 &&
        nx <= MIRROR_LAKE_BOUNDS.jettyMaxX &&
        Math.abs(nz - MIRROR_LAKE_BOUNDS.jettyCenterZ) <= MIRROR_LAKE_BOUNDS.jettyWalkHalfZ;
      if (!onJettyNow) {
        // Prevent wading under the raised over-water jetty from the pond shore
        if (
          nx > -2.35 &&
          nx < MIRROR_LAKE_BOUNDS.jettyMaxX + 0.2 &&
          Math.abs(nz - MIRROR_LAKE_BOUNDS.jettyCenterZ) < MIRROR_LAKE_BOUNDS.jettyHalfZ + radius * 0.6
        ) {
          const [rx, rz] = pushOutBox(
            nx,
            nz,
            {
              minX: -2.35,
              maxX: MIRROR_LAKE_BOUNDS.jettyMaxX + 0.1,
              minZ: MIRROR_LAKE_BOUNDS.jettyCenterZ - MIRROR_LAKE_BOUNDS.jettyHalfZ,
              maxZ: MIRROR_LAKE_BOUNDS.jettyCenterZ + MIRROR_LAKE_BOUNDS.jettyHalfZ,
            },
            radius * 0.5
          );
          nx = rx;
          nz = rz;
        }

        // Smooth elliptical pond water edge (slides cleanly around the shore!)
        const elX = (nx - MIRROR_LAKE_BOUNDS.cx) / MIRROR_LAKE_BOUNDS.rx;
        const elZ = (nz - MIRROR_LAKE_BOUNDS.cz) / MIRROR_LAKE_BOUNDS.rz;
        const ell = Math.hypot(elX, elZ);
        if (ell < 1.0 && ell > 0.0001) {
          nx = MIRROR_LAKE_BOUNDS.cx + (elX / ell) * MIRROR_LAKE_BOUNDS.rx;
          nz = MIRROR_LAKE_BOUNDS.cz + (elZ / ell) * MIRROR_LAKE_BOUNDS.rz;
        }
      }
    }

    // 3. Tree trunks & rock obstacle cylinders
    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      const dx = nx - c.x;
      const dz = nz - c.z;
      const minD = c.radius + radius;
      const dSq = dx * dx + dz * dz;
      if (dSq < minD * minD && dSq > 1e-8) {
        const d = Math.sqrt(dSq);
        nx = c.x + (dx / d) * minD;
        nz = c.z + (dz / d) * minD;
      }
    }

    return [nx, nz];
  }

  /** Automated full-loop 396.2m capsule traversal + closed/opening/open doorway + dock walk verification! */
  private runRouteCapsuleAudit(stepM = 0.18) {
    if (!this.assets) return { ok: false, reason: 'assets-not-loaded' };
    const loop = this.assets.terrain.data.loopXYZ;
    let totalDistM = 0;
    let sampleCount = 0;
    let maxDeflectionM = 0;
    const snags: Array<{ seg: number; at: [number, number]; pushedTo: [number, number]; deflection: number }> = [];

    let prevX = loop[0][0];
    let prevZ = loop[0][2];
    const doorClosedRatio = 0.0;

    for (let i = 0; i < loop.length; i++) {
      const [x0, , z0] = loop[i];
      const [x1, , z1] = loop[(i + 1) % loop.length];
      const segLen = Math.hypot(x1 - x0, z1 - z0);
      if (i < loop.length - 1) totalDistM += segLen;
      const steps = Math.max(1, Math.ceil(segLen / Math.max(0.05, Math.min(0.2, stepM))));
      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        const tx = x0 + (x1 - x0) * t;
        const tz = z0 + (z1 - z0) * t;
        const [rx, rz] = this.resolveHorizontalCollisions(tx, tz, prevX, prevZ, doorClosedRatio, PLAYER_RADIUS);
        const defl = Math.hypot(rx - tx, rz - tz);
        if (defl > maxDeflectionM) maxDeflectionM = defl;
        if (defl > 0.02) {
          snags.push({
            seg: i,
            at: [Number(tx.toFixed(2)), Number(tz.toFixed(2))],
            pushedTo: [Number(rx.toFixed(2)), Number(rz.toFixed(2))],
            deflection: Number(defl.toFixed(3)),
          });
        }
        prevX = rx;
        prevZ = rz;
        sampleCount++;
      }
    }

    // Verify cottage doorway in closed (0.0), half-opening (0.45), and open (1.0) states!
    const doorZ = FOXGLOVE_COTTAGE.cz + FOXGLOVE_COTTAGE.frontWallOffsetZ; // -31.74
    const testDoorWalk = (ratio: number) => {
      let px = FOXGLOVE_COTTAGE.cx;
      let pz = doorZ + 0.9;
      for (let s = 0; s < 20; s++) {
        const [nx, nz] = this.resolveHorizontalCollisions(px, pz - 0.1, px, pz, ratio, PLAYER_RADIUS);
        px = nx;
        pz = nz;
      }
      return Number(pz.toFixed(3));
    };
    const closedEndZ = testDoorWalk(0.0);
    const openingEndZ = testDoorWalk(0.45);
    const openEndZ = testDoorWalk(1.0);

    // Verify walking out onto Larch Jetty and stopping cleanly before water edge
    let jx = -5.5;
    let jz = -9.0;
    for (let s = 0; s < 50; s++) {
      const [nx, nz] = this.resolveHorizontalCollisions(jx + 0.18, jz, jx, jz, 0.0, PLAYER_RADIUS);
      jx = nx;
      jz = nz;
    }

    const walkTimeSec = totalDistM / WORLD_WALK_SPEED;
    return {
      ok:
        snags.length === 0 &&
        closedEndZ > doorZ &&
        openingEndZ > doorZ &&
        openEndZ < doorZ - 0.6 &&
        jx > 1.0 &&
        jx <= MIRROR_LAKE_BOUNDS.jettyMaxX,
      totalDistM: Number(totalDistM.toFixed(2)),
      walkSpeedMps: WORLD_WALK_SPEED,
      estimatedWalkMinutes: Number((walkTimeSec / 60).toFixed(2)),
      estimatedWalkLabel: `${Math.floor(walkTimeSec / 60)}m ${Math.round(walkTimeSec % 60)}s`,
      sampleCount,
      stepIntervalM: stepM,
      snagCount: snags.length,
      maxDeflectionM: Number(maxDeflectionM.toFixed(4)),
      snags: snags.slice(0, 5),
      doorStates: {
        doorThresholdZ: Number(doorZ.toFixed(2)),
        closedBlockedAtZ: closedEndZ,
        openingBlockedAtZ: openingEndZ,
        openEnteredToZ: openEndZ,
      },
      jettyStoppedAtX: Number(jx.toFixed(3)),
    };
  }

  private stepPlayerSubstep(subDt: number, wishX: number, wishZ: number, wishLen: number, maxSpeed: number): void {
    if (!this.assets) return;

    const accel = this.grounded ? 1 - Math.exp(-20 * subDt) : Math.min(1, 5.4 * subDt);
    const decel = this.grounded ? 1 - Math.exp(-26 * subDt) : Math.min(1, 1.8 * subDt);

    if (wishLen > 0.01) {
      this.playerVel.x += (wishX * maxSpeed - this.playerVel.x) * accel;
      this.playerVel.z += (wishZ * maxSpeed - this.playerVel.z) * accel;
    } else {
      this.playerVel.x -= this.playerVel.x * decel;
      this.playerVel.z -= this.playerVel.z * decel;
      if (Math.abs(this.playerVel.x) < 0.015) this.playerVel.x = 0;
      if (Math.abs(this.playerVel.z) < 0.015) this.playerVel.z = 0;
    }

    this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - subDt);
    if (this.grounded) this.coyoteTimer = 0.15;
    else this.coyoteTimer = Math.max(0, this.coyoteTimer - subDt);

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.playerVel.y = 5.2;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
    }

    const gravity = this.playerVel.y > 0 ? 15.0 : 14.5;
    this.playerVel.y = Math.max(-22, this.playerVel.y - gravity * subDt);

    const prevX = this.playerPos.x;
    const prevZ = this.playerPos.z;
    const candX = prevX + this.playerVel.x * subDt;
    const candZ = prevZ + this.playerVel.z * subDt;
    const doorRatio = this.cottage?.getDoorOpenRatio() ?? 0;

    const [nx, nz] = this.resolveHorizontalCollisions(candX, candZ, prevX, prevZ, doorRatio, PLAYER_RADIUS);
    if (Math.abs(nx - candX) > 1e-4) this.playerVel.x = (nx - prevX) / Math.max(1e-4, subDt);
    if (Math.abs(nz - candZ) > 1e-4) this.playerVel.z = (nz - prevZ) / Math.max(1e-4, subDt);

    const insideCott = this.isInsideCottageWalls(nx, nz);
    const groundY = this.getFloorHeight(nx, nz);

    let ny = this.playerPos.y + this.playerVel.y * subDt;
    if (insideCott) ny = Math.min(ny, FOXGLOVE_COTTAGE.interiorFloorY + 1.15);

    if (ny <= groundY || (this.grounded && this.playerVel.y <= 0 && ny - groundY < 0.28)) {
      ny = groundY;
      this.playerVel.y = 0;
      this.grounded = true;
    } else {
      this.grounded = false;
    }

    this.playerPos.set(nx, ny, nz);
  }

  private stepPlayer(simDt: number): void {
    if (!this.assets || this.seatedMode !== 'none') return;

    let fwd = 0;
    let right = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwd += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwd -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) right += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) right -= 1;
    fwd += this.joyVec.y;
    right += this.joyVec.x;

    const sprinting = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const maxSpeed = sprinting ? WORLD_STROLL_FAST_SPEED : WORLD_WALK_SPEED;

    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    let wishX = -sinY * fwd + cosY * right;
    let wishZ = -cosY * fwd - sinY * right;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Bounded physics substeps (<= 20 ms each) so low-FPS devices never discard elapsed walking time or tunnel!
    const steps = Math.max(1, Math.min(12, Math.ceil(simDt / 0.02)));
    const subDt = simDt / steps;
    for (let s = 0; s < steps; s++) {
      this.stepPlayerSubstep(subDt, wishX, wishZ, wishLen, maxSpeed);
    }

    const nx = this.playerPos.x;
    const nz = this.playerPos.z;
    const insideCott = this.isInsideCottageWalls(nx, nz);

    this.audio.tickFootsteps(simDt, this.grounded ? Math.hypot(this.playerVel.x, this.playerVel.z) : 0);

    for (const dest of this.destinations) {
      if (Math.hypot(nx - dest.x, nz - dest.z) < dest.radius * 0.72) {
        if (this.activeZoneId !== dest.id) {
          this.activeZoneId = dest.id;
          this.ui.setZone(dest.id, dest.label, dest.subtitle);
          if (dest.id === 6 && !this.ridgeChimePlayed) {
            this.ridgeChimePlayed = true;
            this.audio.playThreeNoteMotif('distant');
          }
        }
        break;
      }
    }

    const lakeDist = Math.hypot(nx - MIRROR_LAKE_BOUNDS.cx, nz - MIRROR_LAKE_BOUNDS.cz);
    const nearLake = Math.max(0, Math.min(1, 1 - (lakeDist - 10) / 14));
    const onRidge = Math.max(0, Math.min(1, (nx - 34) / 18));
    this.audio.updateAmbience(insideCott, nearLake, onRidge);
  }

  private tick(now: number): void {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame((t) => this.tick(t));

    // Unclamped real frame interval measurement (separate from physics substeps!)
    const rawFrameMs = Math.max(0.5, now - this.lastTime);
    this.lastTime = now;

    if (this.presented && !document.hidden && rawFrameMs < 1500) {
      this.frameIntervalsMs.push(rawFrameMs);
      if (this.frameIntervalsMs.length > 300) this.frameIntervalsMs.shift();
    }

    // Preserve full elapsed simulation time up to 250ms (4 FPS) via substeps
    const simDt = Math.min(0.25, rawFrameMs * 0.001);
    this.elapsed += simDt;

    if (this.presented && this.frameIntervalsMs.length >= 30) {
      this.dprEvalCooldown += simDt;
      if (this.dprEvalCooldown >= 1.5) {
        this.dprEvalCooldown = 0;
        const recent = this.frameIntervalsMs.slice(-45);
        const avgMs = recent.reduce((a, b) => a + b, 0) / recent.length;
        if (avgMs > 22.5 && this.dprScale > 0.72) {
          this.dprScale = Math.max(0.72, Number((this.dprScale - 0.12).toFixed(2)));
          this.applyCurrentDpr();
        } else if (avgMs < 17.5 && this.dprScale < 1.0) {
          this.dprScale = Math.min(1.0, Number((this.dprScale + 0.08).toFixed(2)));
          this.applyCurrentDpr();
        }
      }
    }

    this.shared.uTime.value = this.elapsed;
    this.shared.uPlayerPos.value.copy(this.playerPos);

    if (this.pinCam) {
      this.camera.position.copy(this.pinCam.pos);
      this.camera.fov = this.pinCam.fov;
      this.camera.updateProjectionMatrix();
      this.camera.lookAt(this.pinCam.look);
    } else if (this.rideActive && this.ride) {
      this.rideElapsed += simDt;
      this.ride.applyRideFrame(this.rideElapsed, this.camera);
      if (this.rideElapsed >= CYCLING_INTRO_DURATION) {
        this.finishRide();
      }
    } else if (this.seatedMode === 'swing' && this.lakeAndTree) {
      this.lakeAndTree.getSwingCameraPose(this.elapsed, this.tmpPos, this.tmpLook);
      this.camera.position.lerp(this.tmpPos, Math.min(1, simDt * 6.0));
      this.camera.lookAt(this.tmpLook);
    } else if (this.seatedMode === 'bench' && this.ridge) {
      this.ridge.getBenchCameraPose(this.tmpPos, this.tmpLook);
      this.camera.position.lerp(this.tmpPos, Math.min(1, simDt * 5.0));
      this.camera.lookAt(this.tmpLook);
    } else {
      this.stepPlayer(simDt);
      this.camera.position.set(this.playerPos.x, this.playerPos.y + WORLD_EYE_HEIGHT, this.playerPos.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }

    this.sunLight.target.position.set(this.camera.position.x, this.playerPos.y, this.camera.position.z - 4);
    this.sunLight.position.copy(this.sunLight.target.position).addScaledVector(this.shared.uSunDir.value, 36);
    if (this.skyMesh) this.skyMesh.position.copy(this.camera.position);

    const animDt = Math.min(0.05, simDt);
    this.garden?.update(this.elapsed, animDt, this.playerPos);
    this.ride?.updateParked(this.elapsed, animDt);
    this.forest?.update(this.elapsed, animDt, this.playerPos);
    this.cottage?.update(this.elapsed, animDt);
    this.lakeAndTree?.update(this.elapsed, animDt);
    this.ridge?.update(this.elapsed, animDt, this.playerPos);
    this.evaluateInteraction();

    this.renderCurrentFrame();
  }

  private applyCurrentDpr(): void {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const pr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, this.dprCap) * this.dprScale);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
    this.composer?.setPixelRatio(pr);
    this.composer?.setSize(w, h);
    this.bloomPass?.setSize(w, h);
  }

  private onResize(): void {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.applyCurrentDpr();
  }

  private leave(sawSecret = false): void {
    this.releaseInput();
    const muted = this.audio.isMuted();
    this.dispose();
    this.opts.onWakeUp?.({ muted, secretSeen: sawSecret, ending: sawSecret ? 'awakening' : undefined });
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.releaseInput();
    window.cancelAnimationFrame(this.rafId);
    if (this.hintTimer !== null) window.clearTimeout(this.hintTimer);
    window.removeEventListener('keydown', this.boundKeyDown);
    window.removeEventListener('keyup', this.boundKeyUp);
    window.removeEventListener('resize', this.boundResize);
    window.removeEventListener('blur', this.boundBlur);
    document.removeEventListener('visibilitychange', this.boundVisibility);
    document.removeEventListener('pointerlockchange', this.boundPointerLockChange);
    document.removeEventListener('pointerlockerror', this.boundLockError);
    document.removeEventListener('mousemove', this.boundMouseMove);
    this.renderer.domElement.removeEventListener('pointerdown', this.boundLookStart);
    this.renderer.domElement.removeEventListener('click', this.boundCanvasClick);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.boundContextLost);

    this.audio.dispose();
    this.garden?.dispose();
    this.ride?.dispose();
    this.forest?.dispose();
    this.cottage?.dispose();
    this.lakeAndTree?.dispose();
    this.ridge?.dispose();
    this.valleyTrees?.dispose();
    this.assets?.dispose();
    this.terrainMesh?.geometry.dispose();
    (this.terrainMesh?.material as THREE.Material | undefined)?.dispose();
    this.terrainMaskTex?.dispose();
    this.skyMesh?.geometry.dispose();
    (this.skyMesh?.material as THREE.Material | undefined)?.dispose();
    this.composer?.dispose();
    this.composerRT?.dispose();
    this.renderer.dispose();
    this.ui.dispose();
    delete (window as Window & { __GARDEN_DEBUG__?: unknown }).__GARDEN_DEBUG__;
  }
}
