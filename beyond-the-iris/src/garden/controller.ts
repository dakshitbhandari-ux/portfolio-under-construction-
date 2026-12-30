import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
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
  GARDEN_SPAWN,
  REFERENCE_PHOTO_CAM,
  WORLD_BOUNDS,
  WORLD_EYE_HEIGHT,
  WORLD_STROLL_FAST_SPEED,
  WORLD_WALK_SPEED,
  type ValleyDestination,
} from './constants';
import { createGoldenSkyMaterial, createSharedUniforms, createTerrainMaterial, FilmMistShader, type GardenSharedUniforms } from './materials';
import { GardenUI } from './ui';

interface ActiveInteraction {
  id: string;
  label: string;
  run: () => void;
}

/**
 * Beyond the Iris — The Forgotten Garden Controller
 * - Exact 120×90m terrain & 396.2m loop from Valley-Layout.glb & Route.json
 * - 15×15m hero flower garden built from Woodland-Tulips.glb prototypes
 * - Six interconnected destinations with subtle 15% supernatural details
 * - 7.4s real-time behind-the-cyclist arrival intro -> seamless parked-bike walk
 * - Full GPU, event-listener, audio & RAF disposal on exit
 */
export class ForgottenGardenController {
  private opts: LaunchOptions;
  private ui: GardenUI;
  private audio: GardenAudio;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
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
  private hintTimer: number | null = null;
  private activeZoneId = 0;
  private seatedMode: 'none' | 'swing' | 'bench' = 'none';
  private currentInteraction: ActiveInteraction | null = null;
  private bellRungOnce = false;
  private ridgeChimePlayed = false;
  private fpsSamples: number[] = [];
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
    else if (this.canPlay()) this.ui.setControlsHintVisible(true);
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

    this.audio = new GardenAudio(Boolean(opts.initialMuted));
    this.shared = createSharedUniforms();
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2('#2e3326', 0.0085);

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
        onResetToPath: () => this.resetToNearestPath(),
        onJumpToStop: (id) => this.jumpToStop(id),
        onSkipRide: () => this.finishRide(),
        onInteract: () => this.triggerInteract(),
        onMoveInput: (x, y) => { this.joyVec.x = x; this.joyVec.y = y; },
        onLookDelta: (dx, dy) => this.applyLookDelta(dx, dy, 0.0045),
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
        onEndingStay: () => this.ui.showWhisper('The trail east bends gently back toward the tulips.', 3600),
      }
    );

    // Renderer configured for nostalgic filmic dynamic range (controlled highlights, dark shadows!)
    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.dprCap));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.74;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.tabIndex = -1;
    this.renderer.domElement.setAttribute(
      'aria-label',
      'The Forgotten Garden. Click for free mouse look. WASD moves, Space jumps, Shift runs, E interacts, M toggles menu, Escape releases the mouse.'
    );
    this.ui.canvasHost.appendChild(this.renderer.domElement);

    // Moody late-afternoon chiaroscuro: deep cool woodland shadow vs warm backlit oblique sun!
    const hemi = new THREE.HemisphereLight('#78909e', '#1c2112', 0.34);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight('#ffca7a', 2.05);
    this.sunLight.position.copy(this.shared.uSunDir.value).multiplyScalar(42);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    this.sunLight.shadow.camera.near = 4;
    this.sunLight.shadow.camera.far = 96;
    const sc = 22;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.03;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Subtle cool woodland bounce fill from south kept quiet so foreground shadows stay deep!
    const coolFill = new THREE.DirectionalLight('#5c727e', 0.16);
    coolFill.position.set(10, 8, 28);
    this.scene.add(coolFill);

    // Golden late-afternoon sky dome
    const skyGeo = new THREE.SphereGeometry(320, 32, 20);
    const skyMat = createGoldenSkyMaterial(this.shared);
    this.skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyMesh);

    // Selective post-process bloom strictly on brightest backlit dew pinpoints & sunlit rims
    try {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.44, // creamy Kodak Pro-Mist halation matching 01-Front-South.png!
        0.82, // dreamy wide diffusion radius
        0.48  // blooms backlit peach/yellow cups & circular bokeh dew cleanly without whiteout!
      );
      this.composer.addPass(this.bloomPass);
      this.composer.addPass(new ShaderPass(FilmMistShader));
    } catch {
      this.composer = null;
    }

    // Input listeners (GTA-style Pointer Lock + code-based keys + clean blur/visibility release)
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

    // Expose clean deterministic verification hook for automated browser audit
    (window as Window & { __GARDEN_DEBUG__?: unknown }).__GARDEN_DEBUG__ = {
      setCam: (pos: [number, number, number], lookAt: [number, number, number], fov = 56) => {
        this.rideActive = false;
        this.ui.setRideMode(false);
        this.pinCam = { pos: new THREE.Vector3(...pos), look: new THREE.Vector3(...lookAt), fov };
        this.playerPos.set(pos[0], this.assets?.terrain.getHeight(pos[0], pos[2]) ?? pos[1] - 1.6, pos[2]);
        for (const dest of this.destinations) {
          if (Math.hypot(pos[0] - dest.x, pos[2] - dest.z) < dest.radius * 0.9) {
            this.activeZoneId = dest.id;
            this.ui.setZone(dest.id, dest.label);
            break;
          }
        }
      },
      clearCam: () => { this.pinCam = null; },
      showReferencePhotoView: () => {
        if (!this.assets) return;
        this.rideActive = false;
        this.ui.setRideMode(false);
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
      jumpStop: (id: number) => { this.pinCam = null; this.jumpToStop(id); },
      triggerInteract: () => this.triggerInteract(),
      stats: () => ({
        presented: this.presented,
        rideActive: this.rideActive,
        lookMode: this.lookMode,
        pointerLocked: document.pointerLockElement === this.renderer.domElement,
        tulipCount: this.garden?.tulipCount ?? 0,
        fpsAvg: this.fpsSamples.length ? Math.round(this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length) : 0,
        playerPos: [Number(this.playerPos.x.toFixed(2)), Number(this.playerPos.y.toFixed(2)), Number(this.playerPos.z.toFixed(2))],
        vel: [Number(this.playerVel.x.toFixed(2)), Number(this.playerVel.y.toFixed(2)), Number(this.playerVel.z.toFixed(2))],
        grounded: this.grounded,
        yaw: Number(this.yaw.toFixed(4)),
        pitch: Number(this.pitch.toFixed(4)),
        zone: this.activeZoneId,
        triangles: this.renderer.info.render.triangles,
        drawCalls: this.renderer.info.render.calls,
      }),
    };

    void this.bootstrap();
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

      // Apply river_walk_1 1K HDRI for authentic warm late-afternoon ambient reflections
      if (assets.envTexture) {
        this.scene.environment = assets.envTexture;
        (this.scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.42;
      }

      // Build destination metadata from Route.json
      this.destinations = assets.terrain.data.destinations.map((d) => {
        const meta = DESTINATION_SLUGS[d.id];
        return {
          id: d.id,
          slug: meta.slug,
          label: d.label,
          subtitle: meta.subtitle,
          x: d.trail_entrance_xyz[0],
          y: d.trail_entrance_xyz[1],
          z: d.trail_entrance_xyz[2],
          distanceFromStartM: d.distance_from_start_m,
          radius: meta.radius,
          color: meta.color,
        };
      });
      // Refresh UI drawer stops now that Route.json loaded
      const stopsEl = this.ui.root.querySelector('.fg-stops');
      if (stopsEl) {
        stopsEl.innerHTML = this.destinations
          .map((d) => `<button type="button" class="fg-stop" data-stop="${d.id}"><span>0${d.id}</span><strong>${d.label}</strong></button>`)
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

      // 1. Exact 120×90 m terrain mesh from Valley-Layout.glb heightmap!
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

      // 2. Hero Flower Garden (15×15m benchmark around Waypoint 01!)
      this.garden = buildFlowerGarden(assets, this.shared, isLow);
      this.scene.add(this.garden.group);
      this.colliders.push(...this.garden.colliders);

      await yieldFrame();
      if (this.disposed) return;

      // 3. Bicycle & animated cyclist intro rig
      this.ride = createBicycleAndRider(this.scene, assets.terrain);

      // 4. Valley-wide forest (116 authored tree placements excluding hero bed & clearings!)
      this.valleyTrees = buildValleyForest(assets, this.shared, assets.terrain.data.trees, [
        { x: -9, z: 28, r: 9.2 },   // keep hero flower garden open & sunlit!
        { x: -47.2, z: 5.5, r: 6.2 }, // hidden mossy clearing inside Whispering Forest
        { x: 28, z: -27, r: 6.5 },  // Ancient Tree clearing
        { x: 51, z: 1, r: 7.5 },    // Edge of Dreams open vista
      ]);
      this.scene.add(this.valleyTrees.group);
      this.colliders.push(...this.valleyTrees.colliders);

      await yieldFrame();
      if (this.disposed) return;

      // 5. Whispering Forest, Forgotten Cottage, Mirror Lake & Ancient Tree, Edge of Dreams
      this.forest = buildForest(assets, this.shared, isLow);
      this.scene.add(this.forest.group);

      await yieldFrame();
      if (this.disposed) return;

      this.cottage = buildCottage(assets, this.shared, isLow);
      this.scene.add(this.cottage.group);
      this.colliders.push(...this.cottage.colliders);

      await yieldFrame();
      if (this.disposed) return;

      this.lakeAndTree = buildLakeAndTree(assets, this.shared, isLow);
      this.scene.add(this.lakeAndTree.group);
      this.colliders.push(...this.lakeAndTree.colliders);

      this.ridge = buildRidgeAndEnding(assets, this.shared, isLow);
      this.scene.add(this.ridge.group);

      // Position player at Waypoint 01 spawn on exact terrain surface
      this.playerPos.set(GARDEN_SPAWN.x, assets.terrain.getHeight(GARDEN_SPAWN.x, GARDEN_SPAWN.z), GARDEN_SPAWN.z);

      await yieldFrame();
      if (this.disposed) return;

      // Non-blocking async shader compile (uses KHR_parallel_shader_compile so iris dive never freezes!)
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
      // IMPORTANT: Do NOT run a competing 60fps background render loop while the iris dive is playing!
      // Start the loop only when presentWorld() reveals the scene (or immediately if silentMount is false).
      this.opts.onReady?.();
      if (this.presented && !this.loopRunning) {
        this.startRenderLoop();
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err || 'Garden load error');
      this.opts.onFatalError?.('renderer-init-error', msg);
    }
  }

  private startRenderLoop(): void {
    if (this.loopRunning || this.disposed) return;
    this.loopRunning = true;
    // Pose camera on frame 0 and warm-upload GPU buffers right as the golden bloom reveals the scene
    if (this.rideActive && this.ride) {
      this.ride.applyRideFrame(0, this.camera);
    } else {
      this.camera.position.set(this.playerPos.x, this.playerPos.y + WORLD_EYE_HEIGHT, this.playerPos.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }
    this.sunLight.target.position.set(this.camera.position.x, this.playerPos.y, this.camera.position.z - 4);
    this.sunLight.position.copy(this.sunLight.target.position).addScaledVector(this.shared.uSunDir.value, 36);
    if (this.skyMesh) this.skyMesh.position.copy(this.camera.position);
    if (this.composer && this.quality !== 'low') this.composer.render();
    else this.renderer.render(this.scene, this.camera);

    this.lastTime = performance.now();
    this.rafId = window.requestAnimationFrame((t) => this.tick(t));
  }

  public presentWorld(): void {
    if (this.presented || this.disposed) return;
    this.presented = true;

    // Respect reduced motion: gentle crossfade straight to standing walk at Waypoint 01!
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
  }

  private finishRide(): void {
    this.rideActive = false;
    this.ui.setRideMode(false);
    this.ride?.setRideVisible(false);
    this.audio.setRideActive(false);
    this.camera.fov = 56;
    this.camera.updateProjectionMatrix();
    this.activeZoneId = 1;
    this.ui.setZone(1, 'Flower Garden', 'Ring the bicycle bell beneath the oak.');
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

  private setQuality(q: QualityPreset): void {
    this.quality = q;
    this.dprCap = q === 'high' ? 1.6 : q === 'medium' ? 1.35 : 1.0;
    this.dprScale = 1.0;
    this.onResize();
    if (this.bloomPass) this.bloomPass.enabled = q !== 'low';
    this.renderer.shadowMap.enabled = q !== 'low';
  }

  private resetToNearestPath(): void {
    if (!this.assets) return;
    this.seatedMode = 'none';
    this.lakeAndTree?.setRisingLeaves(false);
    const np = this.assets.terrain.getNearestTrailPoint(this.playerPos.x, this.playerPos.z);
    this.playerPos.set(np.x, this.assets.terrain.getHeight(np.x, np.z), np.z);
    this.playerVel.x = this.playerVel.y = this.playerVel.z = 0;
    this.grounded = true;
    this.ui.showWhisper('Returned gently to the garden path.', 2200);
  }

  private jumpToStop(id: number): void {
    const dest = this.destinations.find((d) => d.id === id);
    if (!dest || !this.assets) return;
    this.seatedMode = 'none';
    this.lakeAndTree?.setRisingLeaves(false);
    // Thoughtful arrival vantage points along the trail framing each landmark cleanly
    const stopPoses: Record<number, { x: number; z: number; yaw: number; pitch: number }> = {
      1: { x: dest.x, z: dest.z, yaw: 1.04, pitch: -0.04 },
      2: { x: dest.x, z: dest.z, yaw: 0.98, pitch: -0.02 },
      3: { x: -34.0, z: -25.4, yaw: 0.0, pitch: 0.02 },
      4: { x: dest.x, z: dest.z, yaw: -Math.PI * 0.5, pitch: -0.10 },
      5: { x: 22.8, z: -31.8, yaw: -2.35, pitch: 0.08 },
      6: { x: 46.8, z: 1.6, yaw: -Math.PI * 0.5, pitch: 0.03 },
    };
    const pose = stopPoses[id] ?? { x: dest.x, z: dest.z, yaw: 0, pitch: -0.04 };
    this.playerPos.set(pose.x, this.assets.terrain.getHeight(pose.x, pose.z), pose.z);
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
    if (!this.presented || this.disposed || this.rideActive || this.pinCam || document.hidden || this.ui.isModalOpen() || this.seatedMode !== 'none') return;
    if (document.pointerLockElement || this.lookMode === 'pending') return;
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
      // Older implementations return void and report denial through pointerlockerror.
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
      code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' ||
      code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight' ||
      code === 'Space' || code === 'ShiftLeft' || code === 'ShiftRight'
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
    // If capture is denied (e.g. sandboxed preview), support button-free look over the canvas.
    const limited = this.lookMode === 'limited' && e.target === this.renderer.domElement;
    if (!locked && !limited) return;
    const gain = locked ? 0.0022 : Math.max(0.003, (Math.PI * 2) / Math.max(320, window.innerWidth));
    this.applyLookDelta(e.movementX, e.movementY, gain);
  }

  private onCanvasClick(e: MouseEvent): void {
    if (!this.canPlay() || !this.lakeAndTree) return;
    const locked = this.lookMode === 'locked' && document.pointerLockElement === this.renderer.domElement;
    // When locked, raycast from center crosshair (0,0); otherwise allow direct click on water.
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = locked ? 0 : ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = locked ? 0 : -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hits = this.raycaster.intersectObject(this.lakeAndTree.waterMesh, false);
    if (hits.length > 0 && hits[0].distance < 26) {
      this.lakeAndTree.triggerRipple(hits[0].point.x, hits[0].point.z);
      this.audio.playWaterRipple();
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

    const candidates: Array<{ dist: number; item: ActiveInteraction }> = [];
    const consider = (pos: THREE.Vector3, maxDist: number, item: ActiveInteraction) => {
      const d = this.playerPos.distanceTo(pos);
      if (d <= maxDist) candidates.push({ dist: d, item });
    };

    // 1. Parked bicycle bell at Flower Garden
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
            this.ui.showWhisper('Three soft notes drift into the trees. A pale butterfly lifts toward the forest.', 4200);
          }
        },
      });
    }

    // 2. Cottage door, diary & record player
    if (this.cottage) {
      consider(this.cottage.doorPos, 2.8, {
        id: 'door',
        label: this.cottage.isDoorOpen() ? 'Close door' : 'Open cottage door',
        run: () => {
          this.cottage?.toggleDoor();
          this.audio.playDoorCreak();
        },
      });
      consider(this.cottage.diaryPos, 2.4, {
        id: 'diary',
        label: 'Read diary',
        run: () => this.ui.showDiaryModal(),
      });
      consider(this.cottage.recordPos, 2.4, {
        id: 'record',
        label: this.cottage.isRecordPlaying() ? 'Pause record' : 'Play record',
        run: () => {
          const playing = this.cottage!.toggleRecord();
          this.audio.toggleRecordPlayer(playing);
          this.ui.showWhisper(playing ? 'A warm vinyl needle reprises the three notes.' : 'The cabin settles back into clockwork silence.', 3000);
        },
      });
    }

    // 3. Mirror Lake ripple from dock
    if (this.lakeAndTree) {
      consider(this.lakeAndTree.dockPos, 3.8, {
        id: 'ripple',
        label: 'Touch the water',
        run: () => {
          this.lakeAndTree?.triggerRipple(2.2, -9.0);
          this.audio.playWaterRipple();
          this.ui.showWhisper('Golden afternoon ripples across a sky full of stars.', 3200);
        },
      });
      // 4. Ancient Tree swing
      consider(this.lakeAndTree.swingSeatWorldPos, 3.4, {
        id: 'swing',
        label: 'Sit on the swing',
        run: () => {
          this.releaseInput();
          this.seatedMode = 'swing';
          this.lakeAndTree?.setRisingLeaves(true);
          this.audio.playThreeNoteMotif('distant');
          this.ui.showWhisper('Slowly, the fallen leaves begin drifting back toward the canopy.', 4200);
        },
      });
    }

    // 5. Edge of Dreams bench & iris doorway
    if (this.ridge) {
      consider(this.ridge.benchPos, 3.0, {
        id: 'bench',
        label: 'Sit on the bench',
        run: () => {
          this.releaseInput();
          this.seatedMode = 'bench';
          this.audio.playThreeNoteMotif('distant');
          this.ui.showWhisper('Clouds drift below the ridge while the old valley sleeps in gold.', 4200);
        },
      });
      consider(this.ridge.gatewayPos, 4.2, {
        id: 'iris-door',
        label: 'Step through the iris',
        run: () => {
          this.audio.playThreeNoteMotif('celesta');
          this.ui.showEndingChoice();
        },
      });
    }

    candidates.sort((a, b) => a.dist - b.dist);
    const best = candidates[0]?.item ?? null;
    this.currentInteraction = best;
    this.ui.setInteractPrompt(best ? best.label : null);
  }

  private stepPlayer(dt: number): void {
    if (!this.assets || this.seatedMode !== 'none') return;
    const safeDt = Math.min(dt, 0.05);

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

    // Camera-yaw horizontal movement (pitch never causes flight!)
    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    let wishX = -sinY * fwd + cosY * right;
    let wishZ = -cosY * fwd - sinY * right;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Frame-rate-independent exponential accel/decel — snappy response, zero sliding!
    const accel = this.grounded ? 1 - Math.exp(-20 * safeDt) : Math.min(1, 5.2 * safeDt);
    const decel = this.grounded ? 1 - Math.exp(-26 * safeDt) : Math.min(1, 1.6 * safeDt);

    if (wishLen > 0.01) {
      this.playerVel.x += (wishX * maxSpeed - this.playerVel.x) * accel;
      this.playerVel.z += (wishZ * maxSpeed - this.playerVel.z) * accel;
    } else {
      this.playerVel.x -= this.playerVel.x * decel;
      this.playerVel.z -= this.playerVel.z * decel;
      if (Math.abs(this.playerVel.x) < 0.02) this.playerVel.x = 0;
      if (Math.abs(this.playerVel.z) < 0.02) this.playerVel.z = 0;
    }

    // Jump buffering + coyote time for forgiving, responsive jumping
    this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - safeDt);
    if (this.grounded) this.coyoteTimer = 0.15;
    else this.coyoteTimer = Math.max(0, this.coyoteTimer - safeDt);

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.playerVel.y = 5.4;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
    }

    // Natural gravity curve (slightly crisper descent)
    const gravity = this.playerVel.y > 0 ? 15.0 : 14.5;
    this.playerVel.y = Math.max(-22, this.playerVel.y - gravity * safeDt);

    let nx = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, this.playerPos.x + this.playerVel.x * safeDt));
    let nz = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, this.playerPos.z + this.playerVel.z * safeDt));

    // Safe Mirror Lake water edge with smooth axis sliding (allow walking on wooden dock!)
    const isBlockedLake = (x: number, z: number): boolean => {
      const dock = x >= -5.1 && x <= 0.4 && z >= -10.3 && z <= -7.7;
      return !dock && this.assets!.terrain.isInsideLake(x, z, -0.4);
    };
    if (isBlockedLake(nx, nz)) {
      if (!isBlockedLake(nx, this.playerPos.z)) {
        nz = this.playerPos.z;
        this.playerVel.z = 0;
      } else if (!isBlockedLake(this.playerPos.x, nz)) {
        nx = this.playerPos.x;
        this.playerVel.x = 0;
      } else {
        nx = this.playerPos.x;
        nz = this.playerPos.z;
        this.playerVel.x = 0;
        this.playerVel.z = 0;
      }
    }

    // Closed cottage front door collision (blocks walking through closed wooden door at [-34, -30.3]!)
    if (this.cottage && !this.cottage.isDoorOpen()) {
      const ddx = nx - (-34.0);
      const ddz = nz - (-30.3);
      if (Math.abs(ddx) < 0.72 && Math.abs(ddz) < 0.44) {
        nz = this.playerPos.z >= -30.3 ? -29.86 : -30.74;
        this.playerVel.z = 0;
      }
    }

    // Simplified collision cylinders (tree trunks & cottage walls)
    for (const c of this.colliders) {
      const dx = nx - c.x;
      const dz = nz - c.z;
      const d = Math.hypot(dx, dz);
      const minD = c.radius + 0.38;
      if (d < minD && d > 0.0001) {
        nx = c.x + (dx / d) * minD;
        nz = c.z + (dz / d) * minD;
      }
    }

    const onDock = nx >= -5.1 && nx <= 0.4 && nz >= -10.3 && nz <= -7.7;
    const rawGroundY = onDock ? 1.15 : this.assets.terrain.getHeight(nx, nz);
    const insideCott = this.cottage?.isInside(new THREE.Vector3(nx, rawGroundY, nz)) ?? false;
    const groundY = insideCott ? 2.22 : rawGroundY;

    let ny = this.playerPos.y + this.playerVel.y * safeDt;
    if (insideCott) ny = Math.min(ny, 3.36); // stay cleanly below cottage ceiling

    // Snap down gentle slopes while grounded to eliminate downhill micro-jitter
    if (ny <= groundY || (this.grounded && this.playerVel.y <= 0 && ny - groundY < 0.32)) {
      ny = groundY;
      this.playerVel.y = 0;
      this.grounded = true;
    } else {
      this.grounded = false;
    }

    this.playerPos.set(nx, ny, nz);

    this.audio.tickFootsteps(safeDt, this.grounded ? Math.hypot(this.playerVel.x, this.playerVel.z) : 0);

    // Update subtle zone whisper when entering one of the six destinations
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

    const lakeDist = Math.hypot(nx - this.assets.terrain.lakeCenterX, nz - this.assets.terrain.lakeCenterZ);
    const nearLake = Math.max(0, Math.min(1, 1 - (lakeDist - 10) / 14));
    const onRidge = Math.max(0, Math.min(1, (nx - 34) / 18));
    this.audio.updateAmbience(insideCott, nearLake, onRidge);
  }

  private tick(now: number): void {
    if (this.disposed) return;
    this.rafId = window.requestAnimationFrame((t) => this.tick(t));
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) * 0.001));
    this.lastTime = now;
    this.elapsed += dt;
    if (this.presented && dt > 0) {
      this.fpsSamples.push(1 / dt);
      if (this.fpsSamples.length > 60) this.fpsSamples.shift();
      // Gentle adaptive pixel-ratio governor to keep high-DPI laptops locked at smooth 60 FPS
      this.dprEvalCooldown += dt;
      if (this.dprEvalCooldown >= 1.4 && this.fpsSamples.length >= 30) {
        this.dprEvalCooldown = 0;
        const avg = this.fpsSamples.reduce((a, b) => a + b, 0) / this.fpsSamples.length;
        if (avg < 46 && this.dprScale > 0.72) {
          this.dprScale = Math.max(0.72, Number((this.dprScale - 0.12).toFixed(2)));
          this.applyCurrentDpr();
        } else if (avg > 57 && this.dprScale < 1.0) {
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
      this.rideElapsed += dt;
      this.ride.applyRideFrame(this.rideElapsed, this.camera);
      if (this.rideElapsed >= CYCLING_INTRO_DURATION) {
        this.finishRide();
      }
    } else if (this.seatedMode === 'swing' && this.lakeAndTree) {
      this.lakeAndTree.getSwingCameraPose(this.elapsed, this.tmpPos, this.tmpLook);
      this.camera.position.lerp(this.tmpPos, Math.min(1, dt * 6.0));
      this.camera.lookAt(this.tmpLook);
    } else if (this.seatedMode === 'bench' && this.ridge) {
      this.ridge.getBenchCameraPose(this.tmpPos, this.tmpLook);
      this.camera.position.lerp(this.tmpPos, Math.min(1, dt * 5.0));
      this.camera.lookAt(this.tmpLook);
    } else {
      this.stepPlayer(dt);
      this.camera.position.set(this.playerPos.x, this.playerPos.y + WORLD_EYE_HEIGHT, this.playerPos.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }

    // Keep shadow frustum anchored smoothly around camera focus for crisp flower/leaf contact shadows!
    this.sunLight.target.position.set(this.camera.position.x, this.playerPos.y, this.camera.position.z - 4);
    this.sunLight.position.copy(this.sunLight.target.position).addScaledVector(this.shared.uSunDir.value, 36);
    if (this.skyMesh) this.skyMesh.position.copy(this.camera.position);

    this.garden?.update(this.elapsed, dt, this.playerPos);
    this.ride?.updateParked(this.elapsed, dt);
    this.forest?.update(this.elapsed, dt, this.playerPos);
    this.cottage?.update(this.elapsed, dt);
    this.lakeAndTree?.update(this.elapsed, dt);
    this.ridge?.update(this.elapsed, dt, this.playerPos);
    this.evaluateInteraction();

    // Update Mirror Lake planar reflection STRICTLY when near the lake (< 28m) AND water is inside camera frustum!
    // (Prevents rendering the whole scene twice during the cycling intro & Flower Garden 45m away!)
    if (this.lakeAndTree && this.assets && this.quality !== 'low') {
      const distLake = Math.hypot(this.camera.position.x - 7, this.camera.position.z + 10);
      if (distLake < 28) {
        this.camera.updateMatrixWorld();
        this.camProjScreenMat.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
        this.camFrustum.setFromProjectionMatrix(this.camProjScreenMat);
        if (this.camFrustum.intersectsObject(this.lakeAndTree.waterMesh)) {
          this.lakeAndTree.renderReflection(this.renderer, this.scene, this.camera, this.garden?.group ?? null);
        }
      }
    }

    if (this.composer && this.quality !== 'low') {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private applyCurrentDpr(): void {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const pr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, this.dprCap) * this.dprScale);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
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
    this.renderer.dispose();
    this.ui.dispose();
    delete (window as Window & { __GARDEN_DEBUG__?: unknown }).__GARDEN_DEBUG__;
  }
}
