import * as THREE from 'three';
import {
  createBarkTextures,
  createButterflyWingTexture,
  createCodeTexture,
  createCrescentPlanetMaterial,
  createDreamSkyMaterial,
  createFlowerMaterial,
  createFoliageSprayTexture,
  createGlowSpriteTexture,
  createGodRayMaterial,
  createGrassMaterial,
  createGroundTextures,
  createIrisVortexMaterial,
  createOceanMaterial,
  createRockTextures,
  createSplashPoolMaterial,
  createStoneTextures,
  createWaterfallMaterial,
} from './shaders';
import { FRAGMENT_CLUES } from './storage';
import type {
  CylinderCollider,
  Interactable,
  IslandDef,
  PortfolioConfig,
  QualityPreset,
  WalkableSlab,
} from './types';

export interface ButterflyInstance {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  origin: THREE.Vector3;
  pos: THREE.Vector3;
  scatterVel: THREE.Vector3;
  phase: number;
  speed: number;
  radius: number;
  isGuide?: boolean;
}

export interface FragmentVisual {
  id: string;
  group: THREE.Group;
  ringA: THREE.Mesh;
  ringB: THREE.Mesh;
  baseY: number;
  collected: boolean;
}

export interface WishStarOrb {
  mesh: THREE.Mesh;
  startPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  progress: number;
  settled: boolean;
}

export interface DreamWorldHandles {
  root: THREE.Group;
  islands: IslandDef[];
  slabs: WalkableSlab[];
  colliders: CylinderCollider[];
  interactables: Interactable[];
  grassMat: THREE.ShaderMaterial;
  skyMat: THREE.ShaderMaterial;
  oceanMat: THREE.ShaderMaterial;
  waterfallMat: THREE.ShaderMaterial;
  flowerMat: THREE.ShaderMaterial;
  fragments: Map<string, FragmentVisual>;
  doorSockets: THREE.Mesh[];
  doorLeft: THREE.Mesh;
  doorRight: THREE.Mesh;
  sanctuaryGroup: THREE.Group;
  quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[];
  shiftingDoor: { group: THREE.Group; interactable: Interactable; spotIdx: number; cooldown: number };
  unknownGateLight: THREE.PointLight;
  giantEyeWorldPos: THREE.Vector3;
  update: (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds?: number) => void;
  setFragmentCollected: (id: string) => void;
  setFragmentRatio: (ratio: number) => void;
  triggerRipple: (x: number, z: number, intensity?: number) => void;
  setWakeProgress: (progress: number) => void;
  setEndingProgress: (progress: number) => void;
  unlockUnknownDoor: (animate?: boolean) => void;
  launchWishStar: (wishCount?: number) => void;
  dispose: () => void;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d')!;
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createIslandGeometry(radius: number, seed: number): THREE.BufferGeometry {
  const topGeo = new THREE.CylinderGeometry(radius, radius * 0.85, 1.5, 42, 3);
  topGeo.translate(0, -0.75, 0);
  const pos = topGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const dist = Math.hypot(x, z);
    const ripple =
      Math.sin(angle * 5 + seed) * 0.068 +
      Math.cos(angle * 9 - seed * 1.4) * 0.04 +
      Math.sin(angle * 13 + seed * 0.7) * 0.018;
    if (dist > 0.2) {
      pos.setX(i, x * (1 + ripple));
      pos.setZ(i, z * (1 + ripple));
    }
    if (y > -0.1) {
      const norm = Math.min(1, dist / radius);
      pos.setY(i, Math.cos(norm * Math.PI * 0.5) * 0.35 + Math.sin(x * 0.22 + z * 0.18 + seed) * 0.06 * norm);
    }
  }
  topGeo.computeVertexNormals();
  return topGeo;
}

function createUndersideGeometry(radius: number, depth: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(radius * 0.88, depth, 28, 7);
  geo.rotateX(Math.PI);
  geo.translate(0, -1.4 - depth * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, (-y - 1.4) / depth));
    const a = Math.atan2(z, x);
    const crag =
      (Math.sin(a * 4 + y * 0.32 + seed) * 0.22 +
        Math.cos(a * 7 - y * 0.28 + seed * 2.1) * 0.12 +
        Math.sin(a * 11 + seed) * 0.05) *
      (1 - t * 0.56);
    pos.setX(i, x * (1 + crag));
    pos.setZ(i, z * (1 + crag));
    pos.setY(i, y + Math.sin(t * Math.PI * 5 + seed) * 0.48 * (1 - t));
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Multi-layered jagged horizon ridge ring (replaces sharp ConeGeometry pyramids!)
 */
function createHorizonRidgeRing(radius: number, baseH: number, seed: number): THREE.BufferGeometry {
  const segs = 128;
  const geo = new THREE.CylinderGeometry(radius, radius * 1.02, baseH, segs, 1, true);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y > 0) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const ridge =
        Math.sin(a * 5 + seed) * 14 +
        Math.cos(a * 11 - seed * 1.4) * 9 +
        Math.sin(a * 23 + seed * 0.8) * 5.2 +
        Math.cos(a * 37 + seed) * 2.6;
      pos.setY(i, y + ridge);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function createSculptedRockGeometry(r: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(r, 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const d = 1 + Math.sin(x * 1.8 + seed) * 0.14 + Math.cos(y * 2.2 - seed) * 0.1 + Math.sin(z * 1.9 + seed * 2) * 0.12;
    pos.setXYZ(i, x * d, y * d * 0.82, z * d);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildSculptedBicycle(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T
): THREE.Group {
  const bike = new THREE.Group();
  const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: '#394654', roughness: 0.3, metalness: 0.85 }));
  const chromeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#C2D4E0', roughness: 0.18, metalness: 0.94 }));
  const tireMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1F252C', roughness: 0.85, metalness: 0.08 }));
  const saddleMat = trackMat(new THREE.MeshStandardMaterial({ color: '#4A3122', roughness: 0.82 }));

  const wheelGeo = trackGeo(new THREE.TorusGeometry(0.42, 0.036, 10, 32));
  const rimGeo = trackGeo(new THREE.TorusGeometry(0.385, 0.015, 8, 32));
  const hubGeo = trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.1, 10));
  hubGeo.rotateX(Math.PI / 2);

  [-0.58, 0.58].forEach((wx) => {
    const wg = new THREE.Group();
    wg.position.set(wx, 0.42, 0);
    wg.add(new THREE.Mesh(wheelGeo, tireMat));
    wg.add(new THREE.Mesh(rimGeo, chromeMat));
    wg.add(new THREE.Mesh(hubGeo, chromeMat));
    for (let s = 0; s < 8; s++) {
      const sp = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 0.76, 4)), chromeMat);
      sp.rotation.z = (s / 8) * Math.PI;
      wg.add(sp);
    }
    bike.add(wg);
  });

  const addTube = (a: THREE.Vector3, b: THREE.Vector3, rad = 0.022, mat = frameMat) => {
    bike.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 2, rad, 8, false)), mat));
  };

  const rearHub = new THREE.Vector3(-0.58, 0.42, 0);
  const frontHub = new THREE.Vector3(0.58, 0.42, 0);
  const bb = new THREE.Vector3(-0.1, 0.34, 0);
  const seatTop = new THREE.Vector3(-0.26, 0.94, 0);
  const headTop = new THREE.Vector3(0.38, 0.96, 0);
  const headBot = new THREE.Vector3(0.43, 0.82, 0);

  addTube(rearHub, bb, 0.018);
  addTube(rearHub, seatTop, 0.016);
  addTube(bb, seatTop, 0.024);
  addTube(bb, headBot, 0.026);
  addTube(seatTop, headTop, 0.022);
  addTube(headBot, headTop, 0.026);
  addTube(headBot, frontHub, 0.018, chromeMat);
  const stemTop = new THREE.Vector3(0.41, 1.12, 0);
  addTube(headTop, stemTop, 0.018, chromeMat);
  const barCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.35, 1.11, -0.26),
    new THREE.Vector3(0.42, 1.13, -0.14),
    stemTop,
    new THREE.Vector3(0.42, 1.13, 0.14),
    new THREE.Vector3(0.35, 1.11, 0.26),
  ]);
  bike.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(barCurve, 14, 0.016, 7, false)), chromeMat));
  addTube(seatTop, new THREE.Vector3(-0.29, 1.06, 0), 0.016, chromeMat);
  const saddle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.048, 0.13)), saddleMat);
  saddle.position.set(-0.31, 1.07, 0);
  bike.add(saddle);

  const lamp = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.052, 12, 10)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  lamp.position.set(0.48, 0.99, 0);
  bike.add(lamp);

  return bike;
}

/**
 * Adds organic curved leaf-spray foliage cards to a tree (zero cracked icosphere blobs!)
 */
function addLeafSprayCanopy(
  parent: THREE.Group,
  centerY: number,
  spreadR: number,
  spreadY: number,
  count: number,
  cardGeo: THREE.BufferGeometry,
  leafCardMat: THREE.Material
): THREE.InstancedMesh {
  const inst = new THREE.InstancedMesh(cardGeo, leafCardMat, count);
  const d = new THREE.Object3D();
  const c = new THREE.Color();
  const palette = ['#194D3C', '#246652', '#35806E', '#579E8D'];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.65) * spreadR;
    const y = centerY + Math.cos((r / Math.max(0.1, spreadR)) * Math.PI * 0.5) * spreadY + (Math.random() - 0.5) * 1.9;
    d.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    d.rotation.set((Math.random() - 0.5) * 1.2, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.8);
    const sc = 0.85 + Math.random() * 0.95;
    d.scale.set(sc * 1.15, sc, sc);
    d.updateMatrix();
    inst.setMatrixAt(i, d.matrix);
    c.set(palette[i % palette.length]);
    inst.setColorAt(i, c);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  parent.add(inst);
  return inst;
}

function buildTwistedSentinelTree(
  height: number,
  seed: number,
  barkMat: THREE.MeshStandardMaterial,
  cardGeo: THREE.BufferGeometry,
  leafCardMat: THREE.Material,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  quality: QualityPreset
): THREE.Group {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.35, 0),
    new THREE.Vector3(Math.sin(seed) * 0.42, height * 0.35, Math.cos(seed) * 0.32),
    new THREE.Vector3(-Math.cos(seed) * 0.5, height * 0.68, Math.sin(seed * 2) * 0.38),
    new THREE.Vector3(Math.sin(seed * 1.4) * 0.25, height * 0.92, -Math.cos(seed) * 0.18),
  ]);
  g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 14, 0.32 + (height > 7.5 ? 0.1 : 0.04), 9, false)), barkMat));

  // Tapered flared root buttresses blending softly into ground
  for (let r = 0; r < 5; r++) {
    const a = (r / 5) * Math.PI * 2 + seed;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.18, 0.95, Math.sin(a) * 0.18),
      new THREE.Vector3(Math.cos(a) * 0.72, 0.26, Math.sin(a) * 0.72),
      new THREE.Vector3(Math.cos(a) * 1.45, -0.22, Math.sin(a) * 1.45),
    ]);
    g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(rc, 6, 0.15, 6, false)), barkMat));
  }
  for (let b = 0; b < 4; b++) {
    const a = (b / 4) * Math.PI * 2 + seed * 1.3;
    const tip = new THREE.Vector3(Math.cos(a) * (1.7 + (b % 2) * 0.6), height * (0.82 + (b % 2) * 0.08), Math.sin(a) * (1.7 + (b % 2) * 0.5));
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, height * 0.64, 0),
      tip.clone().multiplyScalar(0.55).setY(height * 0.78),
      tip,
    ]);
    g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(bc, 6, 0.11, 6, false)), barkMat));
  }

  addLeafSprayCanopy(g, height * 0.85, 3.2, 1.8, quality === 'low' ? 18 : 30, cardGeo, leafCardMat);
  return g;
}

export function buildDreamWorld(
  config: PortfolioConfig | undefined,
  quality: QualityPreset,
  initialFragments: string[],
  initiallyUnlocked: boolean,
  assetBase = './'
): DreamWorldHandles {
  const root = new THREE.Group();
  const islands: IslandDef[] = [];
  const islandGroups: { group: THREE.Group; base: THREE.Vector3; dir: THREE.Vector3 }[] = [];
  const slabs: WalkableSlab[] = [];
  const colliders: CylinderCollider[] = [];
  const interactables: Interactable[] = [];
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackTex = <T extends THREE.Texture>(t: T): T => { textures.push(t); return t; };
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => { geometries.push(g); return g; };
  const trackMat = <T extends THREE.Material>(m: T): T => { materials.push(m); return m; };

  const barkTex = createBarkTextures();
  const rockTex = createRockTextures();
  const stoneTex = createStoneTextures();
  const groundTex = createGroundTextures();
  [barkTex, rockTex, stoneTex, groundTex].forEach((set) => {
    trackTex(set.map); trackTex(set.normalMap); trackTex(set.roughnessMap);
  });
  const foliageTex = trackTex(createFoliageSprayTexture());
  const wingTex = trackTex(createButterflyWingTexture());
  const glowTex = trackTex(createGlowSpriteTexture('#E4F5FF', 'rgba(120,220,232,0)'));
  const goldGlowTex = trackTex(createGlowSpriteTexture('#FFE6A3', 'rgba(255,230,163,0)'));
  const cyanGlowTex = trackTex(createGlowSpriteTexture('#78DCE8', 'rgba(120,220,232,0)'));
  const jadeGlowTex = trackTex(createGlowSpriteTexture('#3DE0A8', 'rgba(61,224,168,0)'));

  const moonDir = new THREE.Vector3(0.32, 0.34, -0.88).normalize();
  const skyMat = trackMat(createDreamSkyMaterial(moonDir));
  const planetMat = trackMat(createCrescentPlanetMaterial());
  const oceanMat = trackMat(createOceanMaterial(moonDir));
  const grassMat = trackMat(createGrassMaterial());
  const flowerMat = trackMat(createFlowerMaterial());
  const waterfallMat = trackMat(createWaterfallMaterial());
  const splashPoolMat = trackMat(createSplashPoolMaterial());
  const godRayMat = trackMat(createGodRayMaterial());
  const vortexMat = trackMat(createIrisVortexMaterial());

  // Lifted matte PBR materials so NO hero asset crushes to pure #000000!
  const rockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: rockTex.map,
      normalMap: rockTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: rockTex.roughnessMap,
      roughness: 0.94,
      metalness: 0.0,
      flatShading: false,
    })
  );
  const mossTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#9CB8AE',
      map: groundTex.map,
      normalMap: groundTex.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: groundTex.roughnessMap,
      roughness: 0.98,
      metalness: 0.0,
    })
  );
  const barkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#B8B6AC',
      emissive: '#102420',
      emissiveIntensity: 0.25,
      map: barkTex.map,
      normalMap: barkTex.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: barkTex.roughnessMap,
      roughness: 0.92,
      metalness: 0.02,
    })
  );
  const leafCardGeo = trackGeo(new THREE.PlaneGeometry(3.4, 3.0));
  const leafCardMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: foliageTex,
      alphaTest: 0.28,
      side: THREE.DoubleSide,
      emissive: '#0F2E26',
      emissiveIntensity: 0.38,
      roughness: 0.9,
      metalness: 0.0,
    })
  );
  const stonePathMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: stoneTex.map,
      normalMap: stoneTex.normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughnessMap: stoneTex.roughnessMap,
      roughness: 0.9,
      metalness: 0.04,
    })
  );
  const ashlarMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#DCE4EC',
      map: stoneTex.map,
      normalMap: stoneTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: stoneTex.roughnessMap,
      roughness: 0.88,
      metalness: 0.05,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#2C3846',
      roughness: 0.34,
      metalness: 0.84,
    })
  );
  const goldTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#EBD395',
      emissive: '#6E5A30',
      emissiveIntensity: 0.32,
      roughness: 0.28,
      metalness: 0.9,
    })
  );
  const runeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#78DCE8',
      emissive: '#78DCE8',
      emissiveIntensity: 1.35,
      roughness: 0.2,
    })
  );

  // -------------------------------------------------------------------------
  // 1. Twilight Lighting Rig (Strong moonlight key + emerald bounce + fill)
  // -------------------------------------------------------------------------
  root.add(new THREE.HemisphereLight('#9FD4EB', '#224F42', 1.32));

  const moonLight = new THREE.DirectionalLight('#D2EEFF', 1.85);
  moonLight.position.set(42, 68, -110);
  if (quality === 'high') {
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(1024, 1024);
    moonLight.shadow.camera.near = 20;
    moonLight.shadow.camera.far = 260;
    moonLight.shadow.camera.left = -80;
    moonLight.shadow.camera.right = 80;
    moonLight.shadow.camera.top = 80;
    moonLight.shadow.camera.bottom = -80;
    moonLight.shadow.bias = -0.0005;
    moonLight.shadow.normalBias = 0.04;
  }
  root.add(moonLight);

  const frontFill = new THREE.DirectionalLight('#8CC8D8', 0.58);
  frontFill.position.set(-28, 32, 80);
  root.add(frontFill);

  // -------------------------------------------------------------------------
  // 2. Sky Dome, Crescent Planet, Stars, Constellations & Giant Celestial Eye
  // -------------------------------------------------------------------------
  root.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(360, 32, 24)), skyMat));

  const planetMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(38, 40, 32)), planetMat);
  planetMesh.position.copy(moonDir.clone().multiplyScalar(248)).add(new THREE.Vector3(-4, 22, 0));
  planetMesh.renderOrder = -2;
  root.add(planetMesh);

  const planetHalo = new THREE.Sprite(
    trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#78DCE8', transparent: true, opacity: 0.2, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  planetHalo.position.copy(planetMesh.position);
  planetHalo.scale.set(172, 172, 1);
  root.add(planetHalo);

  // Starfield
  const starCount = quality === 'low' ? 1000 : quality === 'medium' ? 1750 : 2600;
  const starPos = new Float32Array(starCount * 3);
  const starBasePos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const starPalette = [new THREE.Color('#E4F5FF'), new THREE.Color('#FFE6A3'), new THREE.Color('#78DCE8'), new THREE.Color('#3DE0A8')];
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.88 + 0.08);
    const r = 235 + Math.random() * 92;
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.cos(phi) + 12;
    const z = r * Math.sin(phi) * Math.sin(theta);
    starPos[i * 3] = starBasePos[i * 3] = x;
    starPos[i * 3 + 1] = starBasePos[i * 3 + 1] = y;
    starPos[i * 3 + 2] = starBasePos[i * 3 + 2] = z;
    const c = starPalette[i % starPalette.length];
    starCol[i * 3] = c.r; starCol[i * 3 + 1] = c.g; starCol[i * 3 + 2] = c.b;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starField = new THREE.Points(
    starGeo,
    trackMat(new THREE.PointsMaterial({ size: 1.5, map: glowTex, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  root.add(starField);

  // PHG Constellation (Easter Egg #8)
  const constGroup = new THREE.Group();
  constGroup.position.set(18, 86, -68);
  constGroup.rotation.x = 0.72;
  const phgPts = [
    new THREE.Vector3(-18, -6, 0), new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-11, 6, 0),
    new THREE.Vector3(-11, 6, 0), new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-18, 1, 0),
    new THREE.Vector3(-4, -6, 0), new THREE.Vector3(-4, 6, 0), new THREE.Vector3(3, -6, 0), new THREE.Vector3(3, 6, 0),
    new THREE.Vector3(-4, 0, 0), new THREE.Vector3(3, 0, 0), new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 6, 0),
    new THREE.Vector3(16, 6, 0), new THREE.Vector3(22, 0, 0), new THREE.Vector3(22, 0, 0), new THREE.Vector3(16, -6, 0),
    new THREE.Vector3(16, -6, 0), new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 2, 0), new THREE.Vector3(16, -2, 0),
  ];
  const constLineMat = trackMat(new THREE.LineBasicMaterial({ color: '#78DCE8', transparent: true, opacity: 0.28, fog: false }));
  constGroup.add(new THREE.LineSegments(trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)), constLineMat));
  constGroup.add(new THREE.Points(trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)), trackMat(new THREE.PointsMaterial({ size: 2.0, map: cyanGlowTex, color: '#E4F5FF', transparent: true, opacity: 0.85, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))));
  root.add(constGroup);

  // Shooting stars
  const shootingStars: { mesh: THREE.Mesh; vel: THREE.Vector3; timer: number; delay: number }[] = [];
  for (let i = 0; i < 3; i++) {
    const sMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.02, 0.2, 16, 6)),
      trackMat(new THREE.MeshBasicMaterial({ color: i === 1 ? '#FFE6A3' : '#E4F5FF', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    );
    sMesh.rotation.z = Math.PI * 0.36;
    root.add(sMesh);
    shootingStars.push({ mesh: sMesh, vel: new THREE.Vector3(-44, -14, -10), timer: -1, delay: 4.5 + i * 6.5 });
  }

  // Giant Celestial Eye behind clouds (scales majestically during Secret Ending!)
  const giantEyeWorldPos = new THREE.Vector3(0, 26, -198);
  const giantEyeGroup = new THREE.Group();
  giantEyeGroup.position.copy(giantEyeWorldPos);
  const scleraMat = trackMat(new THREE.MeshBasicMaterial({ color: '#CFE8F2', transparent: true, opacity: 0.06, fog: true }));
  giantEyeGroup.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(32, 32, 24)), scleraMat));

  const giantIrisTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2; const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, 250);
      g.addColorStop(0, 'rgba(3,6,9,0.98)');
      g.addColorStop(0.24, 'rgba(5,20,16,0.92)');
      g.addColorStop(0.38, 'rgba(61,224,168,0.8)');
      g.addColorStop(0.64, 'rgba(18,75,58,0.55)');
      g.addColorStop(0.86, 'rgba(8,25,38,0.2)');
      g.addColorStop(1, 'rgba(3,6,9,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(120,220,232,0.34)';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 60);
        ctx.lineTo(cx + Math.cos(a) * (175 + Math.sin(i * 3) * 28), cy + Math.sin(a) * (175 + Math.sin(i * 3) * 28));
        ctx.stroke();
      }
    })
  );
  const giantIrisMat = trackMat(new THREE.MeshBasicMaterial({ map: giantIrisTex, transparent: true, opacity: 0.14, fog: true, depthWrite: false }));
  const giantIris = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(21, 40)), giantIrisMat);
  giantIris.position.z = 30.8;
  giantEyeGroup.add(giantIris);
  root.add(giantEyeGroup);

  // -------------------------------------------------------------------------
  // 3. Reflective Ocean, Jagged Horizon Ridges, Clouds & Sleeping Giant
  // -------------------------------------------------------------------------
  const ocean = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(760, 760, 72, 72)), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -24;
  root.add(ocean);

  // Two soft layered jagged horizon ridge rings (NO triangle cones!)
  const ridgeBack = new THREE.Mesh(
    trackGeo(createHorizonRidgeRing(265, 58, 2.3)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#0A1A28', side: THREE.BackSide, transparent: true, opacity: 0.82 }))
  );
  ridgeBack.position.y = -6;
  const ridgeFront = new THREE.Mesh(
    trackGeo(createHorizonRidgeRing(225, 38, 7.1)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#0F2A30', side: THREE.BackSide, transparent: true, opacity: 0.65 }))
  );
  ridgeFront.position.y = -12;
  root.add(ridgeBack, ridgeFront);

  // Distant floating mountain silhouettes pouring slender waterfalls
  [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 },
  ].forEach((fm, idx) => {
    const mg = new THREE.Group();
    mg.position.set(fm.x, fm.y, fm.z);
    mg.add(new THREE.Mesh(trackGeo(createIslandGeometry(14 * fm.s, idx + 12)), mossTopMat));
    mg.add(new THREE.Mesh(trackGeo(createUndersideGeometry(14 * fm.s, 28 * fm.s, idx + 19)), rockMat));
    const wf = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.6 * fm.s, 42)), waterfallMat);
    wf.position.set(0, -21, 11.5 * fm.s);
    wf.lookAt(0, -21, 0);
    mg.add(wf);
    root.add(mg);
  });

  // Cloud sea beneath islands
  const cloudTex = trackTex(
    makeCanvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(136,184,204,0.3)');
      g.addColorStop(0.5, 'rgba(24,54,68,0.2)');
      g.addColorStop(1, 'rgba(4,9,18,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    })
  );
  const clouds: { sprite: THREE.Sprite; baseX: number; speed: number; phase: number }[] = [];
  const cloudCount = quality === 'low' ? 30 : quality === 'medium' ? 54 : 78;
  for (let i = 0; i < cloudCount; i++) {
    const sp = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: cloudTex, color: i % 3 === 0 ? '#78DCE8' : '#A9CADB', transparent: true, opacity: 0.24 + Math.random() * 0.16, depthWrite: false }))
    );
    const bx = (Math.random() - 0.5) * 260;
    const sc = 36 + Math.random() * 44;
    sp.position.set(bx, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260);
    sp.scale.set(sc * 1.45, sc * 0.48, 1);
    root.add(sp);
    clouds.push({ sprite: sp, baseX: bx, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }

  // Sleeping Giant beneath clouds (Easter Egg #9)
  const giantGroup = new THREE.Group();
  giantGroup.position.set(-72, -16.5, -88);
  giantGroup.rotation.set(-0.22, 0.55, 0.08);
  const titanMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1F3142', roughness: 0.94, metalness: 0.02 }));
  const tHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(11, 20, 16)), titanMat);
  tHead.scale.set(1.0, 0.65, 1.35);
  const tNose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(2.6, 8, 8)), titanMat);
  tNose.position.set(0, 6.2, 1.5); tNose.rotation.x = 0.2;
  const tBrow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11, 2.2, 2.8)), titanMat);
  tBrow.position.set(0, 4.8, -3.5);
  const tShoulder = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(17, 16, 12)), titanMat);
  tShoulder.scale.set(1.5, 0.45, 0.95); tShoulder.position.set(0, -3.5, -18);
  giantGroup.add(tHead, tNose, tBrow, tShoulder);
  root.add(giantGroup);

  const addIslandMesh = (def: IslandDef, depth: number, seed: number) => {
    islands.push(def);
    const g = new THREE.Group();
    g.position.set(def.x, def.y, def.z);
    const top = new THREE.Mesh(trackGeo(createIslandGeometry(def.radius, seed)), mossTopMat);
    top.receiveShadow = quality === 'high';
    g.add(top);
    g.add(new THREE.Mesh(trackGeo(createUndersideGeometry(def.radius, depth, seed)), rockMat));

    const vineCount = Math.max(4, Math.min(10, Math.floor(def.radius * 0.45)));
    for (let v = 0; v < vineCount; v++) {
      const a = (v / vineCount) * Math.PI * 2 + seed * 1.3;
      const r = def.radius * (0.58 + Math.random() * 0.28);
      const len = 2.8 + Math.random() * 5.2;
      const vc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * r, -1.1, Math.sin(a) * r),
        new THREE.Vector3(Math.cos(a) * (r * 0.92), -1.1 - len * 0.5, Math.sin(a) * (r * 0.92)),
        new THREE.Vector3(Math.cos(a + 0.08) * (r * 0.85), -1.1 - len, Math.sin(a + 0.08) * (r * 0.85)),
      ]);
      g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(vc, 6, 0.08, 5, false)), barkMat));
    }
    root.add(g);
    const dir = new THREE.Vector3(def.x, 0, def.z);
    if (dir.lengthSq() > 0.1) dir.normalize();
    islandGroups.push({ group: g, base: new THREE.Vector3(def.x, def.y, def.z), dir });
    return g;
  };

  const addSlab = (
    id: string, ax: number, ay: number, az: number, bx: number, by: number, bz: number, width = 3.2, active = true, tint = '#2A3B48'
  ): { mesh: THREE.Mesh; slab: WalkableSlab } => {
    const dx = bx - ax; const dz = bz - az; const len = Math.hypot(dx, dz);
    const cx = (ax + bx) * 0.5; const cz = (az + bz) * 0.5; const cy = (ay + by) * 0.5;
    const yaw = Math.atan2(-dx, -dz);
    const slab: WalkableSlab = { id, cx, cz, halfW: width * 0.5, halfL: len * 0.5, yaw, yStart: ay, yEnd: by, active };
    slabs.push(slab);
    const mat = trackMat(new THREE.MeshStandardMaterial({ color: tint, emissive: '#14333C', emissiveIntensity: 0.28, roughness: 0.72, metalness: 0.18, transparent: !active, opacity: active ? 1 : 0 }));
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, 0.42, len + 0.35)), mat);
    mesh.position.set(cx, cy - 0.21, cz); mesh.rotation.order = 'YXZ'; mesh.rotation.y = yaw; mesh.rotation.x = Math.atan2(by - ay, len);
    const edge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width + 0.05, 0.04, len * 0.86)), trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: active ? 0.42 : 0.06 })));
    edge.position.y = 0.22; mesh.add(edge);
    root.add(mesh);
    return { mesh, slab };
  };

  const addSteppingStairs = (prefix: string, ax: number, ay: number, az: number, bx: number, by: number, bz: number, count: number, width = 3.2) => {
    for (let i = 0; i < count; i++) {
      const t0 = i / count; const t1 = (i + 0.86) / count;
      addSlab(`${prefix}-${i}`, ax + (bx - ax) * t0, ay + (by - ay) * t0, az + (bz - az) * t0, ax + (bx - ax) * t1, ay + (by - ay) * t1, az + (bz - az) * t1, width);
    }
  };

  // Helper: sleek wrought lantern cage with glowing bulb + ground pool!
  const addLantern = (x: number, y: number, z: number, warm = false) => {
    const col = warm ? '#FFE6A3' : '#A9F0E2';
    const pole = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.048, 0.72, 6)), darkMetalMat);
    pole.position.set(x, y + 0.36, z);
    const cap = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.16, 0.14, 6)), darkMetalMat);
    cap.position.set(x, y + 0.94, z);
    const bulb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.085, 10, 8)), trackMat(new THREE.MeshBasicMaterial({ color: col })));
    bulb.position.set(x, y + 0.78, z);
    const halo = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: warm ? goldGlowTex : jadeGlowTex, transparent: true, opacity: 0.58, depthWrite: false, blending: THREE.AdditiveBlending })));
    halo.position.set(x, y + 0.78, z); halo.scale.set(0.85, 0.85, 1);
    const pool = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(1.45, 20)),
      trackMat(new THREE.MeshBasicMaterial({ map: warm ? goldGlowTex : jadeGlowTex, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending }))
    );
    pool.rotation.x = -Math.PI / 2; pool.position.set(x, y + 0.06, z);
    root.add(pole, cap, bulb, halo, pool);
  };

  // Helper: multi-faceted refractive Iris Crystal with double filigree rings
  const buildIrisCrystal = (accentHex: string, scale = 1.0): { group: THREE.Group; ringA: THREE.Mesh; ringB: THREE.Mesh } => {
    const g = new THREE.Group();
    const shell = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.46 * scale, 1)),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#E4F5FF', emissive: accentHex, emissiveIntensity: 0.42, roughness: 0.08, metalness: 0.22, clearcoat: 1.0, transparent: true, opacity: 0.88 }))
    );
    shell.scale.set(0.72, 1.38, 0.72);
    const core = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.22 * scale, 0)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))
    );
    core.scale.set(0.7, 1.3, 0.7);
    const ringA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.78 * scale, 0.022 * scale, 10, 48)), goldTrimMat);
    const ringB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.96 * scale, 0.016 * scale, 10, 48)), runeMat);
    ringB.rotation.x = Math.PI * 0.42;
    const halo = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.46, depthWrite: false, blending: THREE.AdditiveBlending })));
    halo.scale.set(2.4 * scale, 2.4 * scale, 1);
    g.add(shell, core, ringA, ringB, halo);
    return { group: g, ringA, ringB };
  };

  // -------------------------------------------------------------------------
  // 4. ISLAND 01 — THE ORIGIN
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'origin', label: 'The Origin', subtitle: 'Identity & Ancient Tree', x: 0, y: 0, z: 0, radius: 22, color: '#3DE0A8' }, 18, 1.1);

  for (let i = 0; i < 9; i++) {
    const pz = 15.2 - i * 1.65;
    const px = Math.sin(i * 0.55) * 0.55;
    const st = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.05, 1.22, 0.14, 16)), stonePathMat);
    st.position.set(px, 0.34, pz);
    root.add(st);
    if (i % 2 === 1) {
      addLantern(px + (i % 4 === 1 ? -2.35 : 2.35), 0.28, pz, i === 5);
    }
  }

  // Twisted sentinel trees with organic alpha leaf cards!
  [
    { x: -5.8, z: 12.2, h: 7.4, s: 1.2 },
    { x: 5.9, z: 11.4, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8.0, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5.0 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 },
  ].forEach((sp) => {
    const tr = buildTwistedSentinelTree(sp.h, sp.s, barkMat, leafCardGeo, leafCardMat, trackGeo, quality);
    tr.position.set(sp.x, 0.25, sp.z);
    root.add(tr);
  });

  // Resting bicycle gleaming warmly beside the left sentinel tree
  const restingBike = buildSculptedBicycle(trackGeo, trackMat);
  restingBike.position.set(-3.2, 0.3, 11.6);
  restingBike.rotation.set(0.18, 0.56, -0.05);
  root.add(restingBike);
  const bikeLight = new THREE.PointLight('#FFE6A3', 2.2, 9, 1.6);
  bikeLight.position.set(-2.5, 1.45, 12.2);
  root.add(bikeLight);
  const bikePool = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(2.4, 24)),
    trackMat(new THREE.MeshBasicMaterial({ map: goldGlowTex, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending }))
  );
  bikePool.rotation.x = -Math.PI / 2; bikePool.position.set(-2.55, 0.36, 12.0);
  root.add(bikePool);

  // Carved translucent slate Welcome Stele (NO highway sign rectangle!)
  const steleTex = trackTex(
    makeCanvasTexture(512, 224, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(10, 24, 30, 0.88)');
      bg.addColorStop(1, 'rgba(6, 16, 22, 0.94)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.roundRect(12, 12, w - 24, h - 24, 22); ctx.fill();
      ctx.strokeStyle = 'rgba(120, 220, 232, 0.45)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(12, 12, w - 24, h - 24, 22); ctx.stroke();
      ctx.fillStyle = '#E4F5FF'; ctx.font = '600 26px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Welcome to the world', w / 2, 98);
      ctx.fillStyle = '#FFE6A3'; ctx.fillText('behind my eyes.', w / 2, 140);
    })
  );
  const stele = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(2.75, 1.2)),
    trackMat(new THREE.MeshBasicMaterial({ map: steleTex, transparent: true }))
  );
  stele.position.set(4.15, 1.95, 10.6); stele.rotation.y = -0.34;
  root.add(stele);

  // Enormous Ancient Tree with organic alpha-card foliage & volumetric moonlight shafts!
  const treeGroup = new THREE.Group();
  treeGroup.position.set(0, 0.22, -2.5);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.6, 0), new THREE.Vector3(0.42, 3.0, 0.28),
    new THREE.Vector3(-0.32, 6.8, -0.2), new THREE.Vector3(0.18, 9.4, 0.1),
  ]);
  const trunkMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(trunkCurve, 22, 1.38, 16, false)), barkMat);
  trunkMesh.castShadow = quality === 'high';
  treeGroup.add(trunkMesh);
  colliders.push({ x: 0, z: -2.5, radius: 1.75, minY: 0, maxY: 13 });

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.9, 1.65, Math.sin(a) * 0.9),
      new THREE.Vector3(Math.cos(a) * 3.4, 0.42, Math.sin(a) * 3.4),
      new THREE.Vector3(Math.cos(a) * 5.6, -0.45, Math.sin(a) * 5.6),
    ]), 10, 0.4, 8, false)), barkMat));
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.35, 7.2, Math.sin(a) * 0.35),
      new THREE.Vector3(Math.cos(a) * 2.8, 9.2 + (i % 2) * 0.8, Math.sin(a) * 2.8),
      new THREE.Vector3(Math.cos(a) * 4.5, 10.9 + (i % 3) * 0.5, Math.sin(a) * 4.5),
    ]), 10, 0.24, 8, false)), barkMat));
  }

  addLeafSprayCanopy(treeGroup, 9.2, 8.8, 4.4, quality === 'low' ? 75 : quality === 'medium' ? 120 : 175, leafCardGeo, leafCardMat);

  // Subtle volumetric moonlight god-ray shafts angling through Ancient Tree
  for (let r = 0; r < 3; r++) {
    const ray = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.5 + r * 2, 24)), godRayMat);
    ray.position.set(-4 + r * 4.2, 8.5, -1.5 + r * 1.4);
    ray.rotation.set(0.18, 0.35 - r * 0.25, -0.34);
    treeGroup.add(ray);
  }

  // Shimmering fairy lights woven through canopy
  const tlCount = quality === 'low' ? 180 : quality === 'medium' ? 380 : 620;
  const tlPos = new Float32Array(tlCount * 3); const tlCol = new Float32Array(tlCount * 3);
  const fCols = [new THREE.Color('#E4F5FF'), new THREE.Color('#FFE6A3'), new THREE.Color('#3DE0A8')];
  for (let i = 0; i < tlCount; i++) {
    const a = Math.random() * Math.PI * 2; const rad = 1.6 + Math.random() * 8.4;
    tlPos[i * 3] = Math.cos(a) * rad; tlPos[i * 3 + 1] = 4.6 + Math.random() * 8.6; tlPos[i * 3 + 2] = Math.sin(a) * rad;
    const fc = fCols[i % 3]; tlCol[i * 3] = fc.r; tlCol[i * 3 + 1] = fc.g; tlCol[i * 3 + 2] = fc.b;
  }
  const tlGeo = trackGeo(new THREE.BufferGeometry());
  tlGeo.setAttribute('position', new THREE.BufferAttribute(tlPos, 3)); tlGeo.setAttribute('color', new THREE.BufferAttribute(tlCol, 3));
  const treeFairyPoints = new THREE.Points(tlGeo, trackMat(new THREE.PointsMaterial({ size: 0.4, map: glowTex, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })));
  treeGroup.add(treeFairyPoints);

  const treeLight = new THREE.PointLight('#3DE0A8', 2.8, 30, 1.4);
  treeLight.position.set(0, 6.2, 2.2);
  treeGroup.add(treeLight);
  root.add(treeGroup);

  interactables.push({ id: 'origin-tree', label: 'The Ancient Tree', prompt: 'Commune with The Origin', x: 0, y: 1.8, z: 1.5, radius: 6.2, type: 'origin-tree', active: true });

  // Harmonized Circular Dusk-Teal Dream Memory Window (replaces orange rectangle!)
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(-10.8, 2.6, -1.6); mirrorGroup.rotation.y = 0.85;
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.15, 0.16, 12, 48)), darkMetalMat));
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.02, 0.04, 10, 48)), goldTrimMat));
  const altWorldTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h * 0.42, 18, w / 2, h / 2, w * 0.52);
      g.addColorStop(0, '#FFE6A3'); g.addColorStop(0.28, '#3DE0A8'); g.addColorStop(0.65, '#123A42'); g.addColorStop(1, '#08121A');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    })
  );
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.CircleGeometry(1.98, 40)), trackMat(new THREE.MeshBasicMaterial({ map: altWorldTex }))));
  root.add(mirrorGroup);
  interactables.push({ id: 'alt-mirror', label: 'The Memory Window', prompt: 'Peer into the other dusk', x: -10.8, y: 1.8, z: -1.6, radius: 4.6, type: 'mirror', active: true });

  // -------------------------------------------------------------------------
  // 5. ISLAND 02 — THE ARCHIVE (Sleek Dark-Glass Bezel Portals + Floor Pools)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'archive', label: 'The Archive', subtitle: 'Projects & Portals', x: -42, y: 3.5, z: -24, radius: 16.5, color: '#78DCE8' }, 15, 2.4);
  addSteppingStairs('br-origin-archive', -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);

  const projects = config?.projects ?? [];
  const texLoader = new THREE.TextureLoader();
  projects.forEach((proj, idx) => {
    const spread = Math.max(projects.length - 1, 1);
    const angle = Math.PI * 0.16 + (idx / spread) * Math.PI * 0.68;
    const px = -42 - Math.cos(angle) * 9.8;
    const pz = -24 - Math.sin(angle) * 9.2;
    const py = 5.8 + (idx % 2) * 0.35;
    const pGroup = new THREE.Group();
    pGroup.position.set(px, py, pz); pGroup.lookAt(-42, py, -24);

    const accentColor = proj.accent || '#78DCE8';
    // Sleek dark anodized-slate frame (slim bezel, NOT thick MS-Paint slabs!)
    pGroup.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.32, 3.32, 0.16)), darkMetalMat));
    // Subtle hairline emissive inner accent
    pGroup.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.2, 3.2, 0.18)), trackMat(new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 }))));
    const screenMat = trackMat(new THREE.MeshBasicMaterial({ color: '#101829' }));
    const imgUrl = proj.desktopWebp || proj.desktopFallback;
    if (imgUrl) {
      texLoader.load(imgUrl.startsWith('http') ? imgUrl : `${assetBase}${imgUrl}`, (t) => {
        t.colorSpace = THREE.SRGBColorSpace; screenMat.map = t; screenMat.color.set('#FFFFFF'); screenMat.needsUpdate = true; textures.push(t);
      }, undefined, () => {});
    }
    const screen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.06, 3.06)), screenMat);
    screen.position.z = 0.1; pGroup.add(screen);

    const plateTex = trackTex(makeCanvasTexture(512, 80, (ctx, w, h) => {
      ctx.fillStyle = 'rgba(8,18,26,0.92)'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = accentColor; ctx.lineWidth = 3; ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.fillStyle = '#E4F5FF'; ctx.font = '600 28px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(proj.title, w / 2, 50);
    }));
    const plate = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.4, 0.56)), trackMat(new THREE.MeshBasicMaterial({ map: plateTex })));
    plate.position.set(0, -2.18, 0.1); pGroup.add(plate);

    const plinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.62, 1.6, 12)), darkMetalMat);
    plinth.position.set(0, -2.52, -0.22); pGroup.add(plinth);
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.2, 0.14, 0.16)), darkMetalMat);
    bar.position.set(0, -1.73, -0.14); pGroup.add(bar);
    root.add(pGroup);

    // Subtle colored ground light bounce
    const bounce = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(3.4, 24)), trackMat(new THREE.MeshBasicMaterial({ map: glowTex, color: accentColor, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending })));
    bounce.rotation.x = -Math.PI / 2; bounce.position.set(px, 3.92, pz);
    root.add(bounce);

    interactables.push({ id: `proj-${proj.id}`, label: proj.title, prompt: `Inspect ${proj.title}`, x: px, y: 4.5, z: pz, radius: 4.8, type: 'project', payload: { project: proj }, active: true });
  });

  addIslandMesh({ id: 'archive-spire', label: 'Archive Spire', subtitle: 'High Pedestal', x: -50.5, y: 7.4, z: -38, radius: 3.4, color: '#FFE6A3' }, 9, 4.1);
  addSteppingStairs('br-archive-spire', -46.5, 3.8, -32, -49.5, 7.5, -36.5, 3, 2.4);

  // -------------------------------------------------------------------------
  // 6. ISLAND 03 — THE WORKSHOP (Real Syntax Code, Glass Desk, Safe Tech Arc)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'workshop', label: 'The Workshop', subtitle: 'Creative Laboratory', x: 40, y: 2.5, z: -22, radius: 16, color: '#3DE0A8' }, 15, 3.7);
  addSteppingStairs('br-origin-workshop', 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6);

  [-4.5, 0, 4.5].forEach((ox, i) => {
    const monTex = trackTex(createCodeTexture(i));
    const mon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.85, 2.4, 0.1)), darkMetalMat);
    mon.position.set(40 + ox, 5.2 + (i === 1 ? 0.3 : 0), -25.6 + Math.abs(ox) * 0.25);
    mon.rotation.y = -ox * 0.09;
    const face = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.68, 2.24)), trackMat(new THREE.MeshBasicMaterial({ map: monTex })));
    face.position.z = 0.06; mon.add(face);
    root.add(mon);
  });

  // Grounded glass desk plinth directly under keyboard
  const desk = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.4, 0.18, 2.6)), trackMat(new THREE.MeshPhysicalMaterial({ color: '#1B3440', roughness: 0.18, metalness: 0.55, transparent: true, opacity: 0.85 })));
  desk.position.set(40, 3.7, -21.8); root.add(desk);
  const deskLeg = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.65, 1.05, 12)), darkMetalMat);
  deskLeg.position.set(40, 3.12, -21.8); root.add(deskLeg);

  const kbTex = trackTex(makeCanvasTexture(512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#0D1724'; ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) {
      ctx.fillStyle = (r + c) % 7 === 0 ? '#3DE0A8' : (r + c) % 5 === 0 ? '#FFE6A3' : '#263848';
      ctx.fillRect(20 + c * 34, 22 + r * 30, 26, 22);
    }
  }));
  const kbMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.6, 0.12, 1.75)), trackMat(new THREE.MeshStandardMaterial({ map: kbTex, emissive: '#183C42', emissiveMap: kbTex, emissiveIntensity: 0.55, roughness: 0.42 })));
  kbMesh.position.set(40, 3.85, -21.8); root.add(kbMesh);

  // Subtle translucent tech plaques arranged on a neat LOW rear arc (never overlapping Wake Up pill or monitors!)
  const techList = (config?.techStack ?? [
    { id: 'react', name: 'React', role: 'UI' }, { id: 'ts', name: 'TS', role: 'Types' },
    { id: 'css', name: 'CSS3', role: 'Motion' }, { id: 'js', name: 'JS', role: 'Core' },
    { id: 'vite', name: 'Vite', role: 'Build' }, { id: 'git', name: 'Git', role: 'Ship' },
  ]).slice(0, 6);
  const techOrbitGroup = new THREE.Group();
  techOrbitGroup.position.set(40, 3.4, -25.4);
  techList.forEach((tech, i) => {
    const spread = (i - (techList.length - 1) * 0.5) * 2.4;
    const tTex = trackTex(makeCanvasTexture(220, 72, (ctx, w, h) => {
      ctx.fillStyle = 'rgba(8, 20, 30, 0.85)'; ctx.beginPath(); ctx.roundRect(4, 4, w - 8, h - 8, 16); ctx.fill();
      ctx.strokeStyle = i % 2 ? 'rgba(255,230,163,0.55)' : 'rgba(61,224,168,0.55)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#E4F5FF'; ctx.font = '600 24px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tech.name, w / 2, 44);
    }));
    const tile = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.9, 0.62)), trackMat(new THREE.MeshBasicMaterial({ map: tTex, transparent: true, side: THREE.DoubleSide })));
    tile.position.set(spread, 4.3 + (i % 2) * 0.45, -2.2 - Math.abs(spread) * 0.12);
    techOrbitGroup.add(tile);
  });
  root.add(techOrbitGroup);

  interactables.push({ id: 'workshop-console', label: 'The Workshop', prompt: 'Explore Skills & Services', x: 40, y: 3.4, z: -21.8, radius: 5.5, type: 'workshop', active: true });

  // Backwards Clock raised clearly so VI & full bezel hover well above the plinth!
  const clockGroup = new THREE.Group();
  clockGroup.position.set(55.5, 7.6, -26.5); clockGroup.rotation.y = -0.9;
  const clockTex = trackTex(makeCanvasTexture(512, 512, (ctx, w, h) => {
    const cx = w / 2; const cy = h / 2;
    ctx.fillStyle = '#091420'; ctx.beginPath(); ctx.arc(cx, cy, 240, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,230,163,0.4)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 145, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#FFE6A3'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, cy, 236, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#E4F5FF'; ctx.font = '700 34px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((rn, i) => {
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(rn, cx + Math.cos(ang) * 185, cy + Math.sin(ang) * 185);
    });
  }));
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.6, 40)), trackMat(new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }))));
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.65, 0.14, 12, 48)), goldTrimMat));
  const clockHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.2, 0.04, 8, 48)), runeMat);
  clockGroup.add(clockHalo);
  const minuteHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 1.9, 0.06)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  minuteHand.geometry.translate(0, 0.8, 0); minuteHand.position.z = 0.08;
  const hourHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 1.25, 0.06)), runeMat);
  hourHand.geometry.translate(0, 0.5, 0); hourHand.position.z = 0.1;
  clockGroup.add(minuteHand, hourHand);
  const clockLight = new THREE.PointLight('#FFE6A3', 2.2, 16, 1.5); clockLight.position.set(0, 0, 2.2); clockGroup.add(clockLight);
  root.add(clockGroup);

  interactables.push({ id: 'backwards-clock', label: 'Chrono-Reverse Dial', prompt: 'Observe the backwards clock', x: 55.5, y: 5.0, z: -26.5, radius: 7.2, type: 'clock', active: true });
  addIslandMesh({ id: 'workshop-spire', label: 'Clock Spire', subtitle: 'Floating Shard', x: 55.5, y: 4.0, z: -26.5, radius: 3.4, color: '#FFE6A3' }, 8, 5.2);
  addSteppingStairs('br-workshop-spire', 49.8, 2.8, -24.5, 53.8, 4.1, -26, 2, 2.6);

  // -------------------------------------------------------------------------
  // 7. ISLAND 04 — THE WISHING WELL (Lit Stone, Water Glow, Rising Sky Lanterns)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Send a Message to the Sky', x: 0, y: 1.5, z: -56, radius: 14, color: '#FFE6A3' }, 14, 6.3);
  addSteppingStairs('br-origin-well', 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);

  const wellGroup = new THREE.Group(); wellGroup.position.set(0, 1.85, -56);
  const wellBase = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.6, 2.95, 1.6, 20, 1, true)), ashlarMat);
  wellBase.position.y = 0.8;
  const wellRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.65, 0.34, 12, 32)), stonePathMat);
  wellRim.rotation.x = Math.PI / 2; wellRim.position.y = 1.62;
  const wellWater = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.55, 32)), splashPoolMat);
  wellWater.rotation.x = -Math.PI / 2; wellWater.position.y = 1.52;
  // Wooden pulley beam + rope + bucket inside Wishing Well
  const crossBeam = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8)), barkMat);
  crossBeam.rotation.z = Math.PI / 2; crossBeam.position.y = 4.6;
  const rope = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 2.1, 6)), goldTrimMat);
  rope.position.y = 3.55;
  const bucket = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.24, 0.48, 10)), barkMat);
  bucket.position.y = 2.4;
  wellGroup.add(wellBase, wellRim, wellWater, crossBeam, rope, bucket);
  [-2.5, 2.5].forEach((px) => {
    const pil = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 3.8, 10)), stonePathMat);
    pil.position.set(px, 3.3, 0); wellGroup.add(pil);
  });
  const roof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(4.1, 2.1, 6)), darkMetalMat);
  roof.position.y = 5.6; wellGroup.add(roof);
  const wellLight = new THREE.PointLight('#78DCE8', 4.5, 24, 1.3); wellLight.position.y = 2.8; wellGroup.add(wellLight);
  const wellWarm = new THREE.PointLight('#FFE6A3', 2.2, 18, 1.4); wellWarm.position.set(0, 4.4, 2.4); wellGroup.add(wellWarm);
  root.add(wellGroup);

  // Floating sky-lanterns placed strictly outside roof eaves!
  const skyLanterns: { mesh: THREE.Mesh; baseX: number; baseZ: number; offset: number; speed: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const lm = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 8)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3', transparent: true, opacity: 0.82 })));
    const a = (i / 6) * Math.PI * 2;
    const lx = Math.cos(a) * (5.2 + (i % 2) * 1.4);
    const lz = -56 + Math.sin(a) * (5.2 + (i % 2) * 1.4);
    lm.position.set(lx, 3.5 + i * 1.4, lz);
    root.add(lm);
    skyLanterns.push({ mesh: lm, baseX: lx, baseZ: lz, offset: i * 1.1, speed: 0.55 + Math.random() * 0.4 });
  }

  colliders.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 });
  interactables.push({ id: 'wishing-well', label: 'The Wishing Well', prompt: 'Leave a wish (Email / Brief)', x: 0, y: 2.8, z: -56, radius: 5.5, type: 'wishing-well', active: true });

  // -------------------------------------------------------------------------
  // 8. WATERFALL (Lowered cliff crest — NEVER slices the moon!) & HIDDEN GROTTO
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'waterfall-ledge', label: 'Misty Waterfall', subtitle: 'Something Hides Behind It', x: -24, y: 2.0, z: -48, radius: 9.2, color: '#78DCE8' }, 12, 7.8);
  addSteppingStairs('br-origin-wf', -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3.0);

  // Wide dual-layer waterfall cascade + basalt lip + organic splash pool
  const wfLip = new THREE.Mesh(trackGeo(createSculptedRockGeometry(4.4, 3.4)), rockMat);
  wfLip.scale.set(1.85, 0.34, 0.9); wfLip.position.set(-24, 2.15, -50.2); root.add(wfLip);
  const wfCurtain = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(10.8, 26.2)), waterfallMat);
  wfCurtain.position.set(-24, -10.8, -50.4);
  const wfCurtainInner = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.6, 26.2)), waterfallMat);
  wfCurtainInner.position.set(-24, -10.8, -51.1); wfCurtainInner.rotation.y = 0.08;
  const wfMist = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })));
  wfMist.position.set(-24, -10.5, -49.5); wfMist.scale.set(24, 15, 1);
  const wfPool = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(6.2, 36)), splashPoolMat);
  wfPool.rotation.x = -Math.PI / 2; wfPool.position.set(-24, 2.38, -46.8);
  root.add(wfCurtain, wfCurtainInner, wfMist, wfPool);

  addIslandMesh({ id: 'hidden-grotto', label: 'Hidden Grotto', subtitle: 'Behind the Waterfall', x: -24, y: 2.1, z: -57.5, radius: 5.8, color: '#FFE6A3' }, 10, 8.5);
  addSlab('wf-pass', -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, true, '#253642');
  const grottoLight = new THREE.PointLight('#3DE0A8', 3.4, 20, 1.4); grottoLight.position.set(-24, 4.2, -57.5); root.add(grottoLight);

  // Organic sculpted basalt cavern arch framing the Hidden Grotto cleanly (zero moon slicing!)
  const grottoArch = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(4.9, 1.15, 12, 28, Math.PI)), rockMat);
  grottoArch.position.set(-24, 2.6, -59.2); grottoArch.scale.set(1.0, 0.92, 1.4);
  root.add(grottoArch);

  // Bioluminescent cave mushrooms in Hidden Grotto
  for (let m = 0; m < 6; m++) {
    const a = (m / 6) * Math.PI * 2;
    const stem = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.08, 0.45, 6)), trackMat(new THREE.MeshBasicMaterial({ color: '#CFE8F2' })));
    const cap = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5)), trackMat(new THREE.MeshBasicMaterial({ color: m % 2 ? '#3DE0A8' : '#78DCE8' })));
    stem.position.set(-24 + Math.cos(a) * 3.1, 2.42, -57.5 + Math.sin(a) * 3.1);
    cap.position.set(stem.position.x, 2.62, stem.position.z);
    root.add(stem, cap);
  }

  // -------------------------------------------------------------------------
  // 9. ISLAND 05 — THE UNKNOWN (Beveled Gate, Swirling Mist, Iris Vortex Finale!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'unknown', label: 'The Unknown', subtitle: 'Sanctuary Behind the Mist', x: 0, y: 9.5, z: -108, radius: 17, color: '#78DCE8' }, 20, 9.2);
  addSteppingStairs('br-well-unknown', 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);

  // Quantum Staircase routed WEST (-42 -> -18) so it NEVER hovers over Hidden Grotto's moon sightline!
  const quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6; const t1 = (i + 0.85) / 6;
    quantumSteps.push({ ...addSlab(`quantum-${i}`, -42 + 26 * t0, 4.0 + 5.7 * t0, -38 - 58 * t0, -42 + 26 * t1, 4.0 + 5.7 * t1, -38 - 58 * t1, 3.0, false, '#2E4354'), visibleAlpha: 0 });
  }

  const gateGroup = new THREE.Group(); gateGroup.position.set(0, 9.8, -108.5);
  const gateStep = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.6, 0.55, 4.4)), ashlarMat); gateStep.position.set(0, 0.28, 0.8);
  const archL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.7, 9.2, 1.7)), ashlarMat); archL.position.set(-3.6, 4.6, 0);
  const archR = archL.clone(); archR.position.x = 3.6;
  const archTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(10.2, 1.9, 2.2)), ashlarMat); archTop.position.set(0, 9.3, 0);
  const archTrimL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 8.6, 0.14)), runeMat); archTrimL.position.set(-2.72, 4.5, 0.86);
  const archTrimR = archTrimL.clone(); archTrimR.position.x = 2.72;
  const astragal = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 8.2, 0.65)), goldTrimMat); astragal.position.set(0, 4.1, 0.08);
  gateGroup.add(gateStep, archL, archR, archTop, archTrimL, archTrimR, astragal);

  [-5.6, 5.6].forEach((bx) => {
    addLantern(bx, 9.8, -106.4, true);
  });

  const doorMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1F2F42', emissive: '#102438', emissiveIntensity: 0.4, roughness: 0.52, metalness: 0.5 }));
  const doorLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 8.2, 0.55)), doorMat); doorLeft.position.set(-1.4, 4.1, 0);
  const doorRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.8, 8.2, 0.55)), doorMat); doorRight.position.set(1.4, 4.1, 0);
  gateGroup.add(doorLeft, doorRight);

  const doorSockets: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.38 + Math.PI * 0.5;
    const sock = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.38, 1)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#283A4A', emissive: '#3DE0A8', emissiveIntensity: initialFragments.length > i ? 1.8 : 0.1, roughness: 0.18 }))
    );
    sock.position.set(Math.cos(a) * 3.8, 7.6 + Math.sin(a) * 2.1, 1.15);
    gateGroup.add(sock); doorSockets.push(sock);
  }
  const unknownGateLight = new THREE.PointLight('#78DCE8', initiallyUnlocked ? 4.8 : 2.8, 34, 1.3);
  unknownGateLight.position.set(0, 5.2, 4.2); gateGroup.add(unknownGateLight);

  // Swirling threshold mist wrapping The Unknown Gate
  for (let m = 0; m < 4; m++) {
    const mist = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cloudTex, color: '#78DCE8', transparent: true, opacity: 0.34, depthWrite: false })));
    mist.position.set((m - 1.5) * 4.2, 1.4, 2.2 + (m % 2) * 1.4); mist.scale.set(10, 4.2, 1);
    gateGroup.add(mist);
  }
  root.add(gateGroup);

  const doorCollider: CylinderCollider = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  if (!initiallyUnlocked) colliders.push(doorCollider);
  else astragal.visible = false;

  interactables.push({ id: 'unknown-door', label: 'The Locked Iris Gate', prompt: 'Inspect the 5-Socket Seal', x: 0, y: 11.2, z: -106.5, radius: 5.5, type: 'unknown-door', active: !initiallyUnlocked });

  // Grand Climax: Volumetric Lucid Sanctuary Iris Vortex Portal + Ashlar Dais + Brass Trunnions (zero clipping!)
  const sanctuaryGroup = new THREE.Group(); sanctuaryGroup.position.set(0, 9.8, -118);
  const dais1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(5.2, 5.6, 0.45, 36)), ashlarMat); dais1.position.y = 0.22;
  const dais2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.6, 4.0, 0.45, 36)), stonePathMat); dais2.position.y = 0.65;
  const mountL = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.14, 0.22, 1.5, 10)), goldTrimMat); mountL.position.set(-2.7, 1.58, 0);
  const mountR = mountL.clone(); mountR.position.x = 2.7;
  const vortex = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(3.05, 48)), vortexMat); vortex.position.y = 5.45;
  const sRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.8, 0.08, 12, 64)), goldTrimMat); sRing1.position.y = 5.45;
  const sRing2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.25, 0.055, 12, 64)), runeMat); sRing2.position.y = 5.45; sRing2.rotation.x = Math.PI * 0.42;
  const sRing3 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.62, 0.042, 10, 64)), goldTrimMat); sRing3.position.y = 5.45; sRing3.rotation.y = Math.PI * 0.35;
  const sLight = new THREE.PointLight('#3DE0A8', 4.0, 26, 1.3); sLight.position.y = 5.45;
  sanctuaryGroup.add(dais1, dais2, mountL, mountR, vortex, sRing1, sRing2, sRing3, sLight);
  sanctuaryGroup.visible = initiallyUnlocked;
  root.add(sanctuaryGroup);

  interactables.push({ id: 'sanctuary-core', label: 'Heart of the Iris', prompt: 'Awaken the Universe (Secret Ending)', x: 0, y: 11.4, z: -115.5, radius: 5.5, type: 'sanctuary-core', active: initiallyUnlocked });

  // -------------------------------------------------------------------------
  // 10. FLOATING ASTRONAUT (Lit Clearly on Outer Drift Ledge!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'astronaut-ledge', label: 'Outer Drift Ledge', subtitle: 'Quiet Orbit', x: 46, y: 4.5, z: -2, radius: 5.2, color: '#78DCE8' }, 10, 10.4);
  addSteppingStairs('br-workshop-astro', 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);

  const astroGroup = new THREE.Group(); astroGroup.position.set(46.2, 7.6, -2.0);
  const suitMat = trackMat(new THREE.MeshStandardMaterial({ color: '#DDE8F2', roughness: 0.42, metalness: 0.25 }));
  const torso = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.55, 0.9, 6, 12)), suitMat);
  const helmet = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.52, 18, 16)), suitMat); helmet.position.y = 1.08;
  const visor = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.42, 20, 16)), trackMat(new THREE.MeshStandardMaterial({ color: '#0A2538', emissive: '#3DE0A8', emissiveIntensity: 0.85, roughness: 0.08, metalness: 0.96 })));
  visor.position.set(0, 1.09, 0.28); visor.scale.set(0.95, 0.78, 0.82);
  const chestLight = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 8, 8)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  chestLight.position.set(0, 0.3, 0.56);
  const pack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.75, 0.95, 0.42)), darkMetalMat); pack.position.set(0, 0.15, -0.58);
  const legL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.18, 0.65, 5, 8)), suitMat); legL.position.set(-0.26, -0.95, 0.1); legL.rotation.x = 0.25;
  const legR = legL.clone(); legR.position.x = 0.26; legR.rotation.x = -0.18;
  const armL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.15, 0.58, 5, 8)), suitMat); armL.position.set(-0.72, 0.28, 0.18); armL.rotation.z = 0.62;
  const armR = armL.clone(); armR.position.x = 0.72; armR.rotation.z = -0.45;
  const collar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.46, 0.065, 8, 20)), goldTrimMat); collar.rotation.x = Math.PI / 2; collar.position.y = 0.72;
  const antenna = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.9, 6)), darkMetalMat); antenna.position.set(-0.28, 1.02, -0.58);
  const beacon = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.065, 8, 8)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))); beacon.position.set(-0.28, 1.48, -0.58);
  const radioWave1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.15, 0.02, 8, 36)), runeMat); radioWave1.position.set(-0.28, 1.48, -0.58); radioWave1.rotation.x = Math.PI * 0.35;
  const radioWave2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.75, 0.015, 8, 36)), trackMat(new THREE.MeshBasicMaterial({ color: '#3DE0A8', transparent: true, opacity: 0.48 }))); radioWave2.position.set(-0.28, 1.48, -0.58); radioWave2.rotation.x = Math.PI * 0.35;
  const astroLight = new THREE.PointLight('#78DCE8', 3.4, 14, 1.4); astroLight.position.set(0.8, 1.4, 2.2);
  astroGroup.add(torso, helmet, visor, collar, chestLight, pack, antenna, beacon, radioWave1, radioWave2, legL, legR, armL, armR, astroLight);
  root.add(astroGroup);

  interactables.push({ id: 'floating-astronaut', label: 'The Drifting Astronaut', prompt: 'Listen to the radio signal', x: 46.2, y: 6.2, z: -2.0, radius: 6.2, type: 'astronaut', active: true });

  // Shifting standalone door (Easter Egg #7)
  const doorSpots = [new THREE.Vector3(14.2, 0.35, 6.2), new THREE.Vector3(-15.5, 0.35, 7.4), new THREE.Vector3(31.0, 2.8, -14.5)];
  const shiftingGroup = new THREE.Group(); shiftingGroup.position.copy(doorSpots[0]); shiftingGroup.rotation.y = -0.85;
  const sdFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.35, 3.8, 0.24)), goldTrimMat); sdFrame.position.y = 1.9;
  const sdPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.75, 3.3, 0.28)), darkMetalMat); sdPanel.position.y = 1.85;
  shiftingGroup.add(sdFrame, sdPanel); root.add(shiftingGroup);
  const shiftingInteractable: Interactable = { id: 'shifting-door', label: 'The Restless Door', prompt: 'Step closer to the shifting door', x: doorSpots[0].x, y: doorSpots[0].y + 1.5, z: doorSpots[0].z, radius: 4.0, type: 'shifting-door', active: true };
  interactables.push(shiftingInteractable);

  // -------------------------------------------------------------------------
  // 11. FIVE MULTI-FACETED REFRACTIVE IRIS FRAGMENTS
  // -------------------------------------------------------------------------
  const fragmentCoords = [
    { id: 'frag-origin', x: -3.4, y: 1.9, z: -3.8, hex: '#3DE0A8' },
    { id: 'frag-archive', x: -50.5, y: 9.2, z: -38, hex: '#78DCE8' },
    { id: 'frag-waterfall', x: -24, y: 3.8, z: -57.5, hex: '#78DCE8' },
    { id: 'frag-workshop', x: 52.8, y: 5.4, z: -21.8, hex: '#FFE6A3' },
    { id: 'frag-astronaut', x: 48.2, y: 6.0, z: -1.4, hex: '#3DE0A8' },
  ];
  const fragments = new Map<string, FragmentVisual>();
  fragmentCoords.forEach((fc) => {
    const collected = initialFragments.includes(fc.id);
    const vis = buildIrisCrystal(fc.hex, 0.92);
    vis.group.position.set(fc.x, fc.y, fc.z);
    vis.group.visible = !collected;
    root.add(vis.group);
    fragments.set(fc.id, { id: fc.id, group: vis.group, ringA: vis.ringA, ringB: vis.ringB, baseY: fc.y, collected });
    interactables.push({ id: fc.id, label: FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment', prompt: `Collect ${FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment'}`, x: fc.x, y: fc.y, z: fc.z, radius: 3.5, type: 'fragment', payload: { fragmentId: fc.id }, active: !collected });
  });

  // Smooth sculpted floating rocks (ZERO specular speckle fireflies, ZERO stray black U-arches!)
  const floatingRocks: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2 + i * 0.4;
    const dist = 42 + Math.random() * 84;
    let rx = Math.cos(a) * dist; let rz = -34 + Math.sin(a) * dist;
    if (Math.abs(rx + 24) < 12 && rz > -62 && rz < -28) rx += 18;
    const ry = -6 + Math.random() * 30;
    const mesh = new THREE.Mesh(trackGeo(createSculptedRockGeometry(0.9 + Math.random() * 1.9, i * 1.7)), rockMat);
    mesh.position.set(rx, ry, rz); mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    root.add(mesh); floatingRocks.push({ mesh, baseY: ry, phase: Math.random() * 6.28 });
  }

  // Organic curved emerald wind grass
  const totalGrass = quality === 'low' ? 1800 : quality === 'medium' ? 3800 : 6800;
  const bladeGeo = trackGeo(new THREE.PlaneGeometry(0.11, 0.56, 1, 3));
  bladeGeo.translate(0, 0.28, 0);
  const bp = bladeGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setX(i, bp.getX(i) * (1 - (bp.getY(i) / 0.56) * 0.85));
  const seeds = new Float32Array(totalGrass); for (let i = 0; i < totalGrass; i++) seeds[i] = Math.random();
  bladeGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, totalGrass);
  const dummy = new THREE.Object3D(); const cTmp = new THREE.Color();
  let gi = 0;
  const grassTargets = islands.filter((isl) => ['origin', 'archive', 'workshop', 'wishing-well', 'unknown'].includes(isl.id));
  const perIsland = Math.floor(totalGrass / grassTargets.length);
  // Clear-zone exclusion mask so grass NEVER stabs through stepping stones, dais, or Wishing Well!
  const isInsideClearZone = (gx: number, gz: number): boolean => {
    if (Math.abs(gx) < 1.85 && gz > 0.2 && gz < 16.8) return true; // Origin stepping stones
    if (Math.hypot(gx - 0, gz + 56) < 3.4) return true; // Wishing Well base
    if (Math.hypot(gx - 0, gz + 118) < 5.9) return true; // Sanctuary dais
    if (Math.abs(gx) < 4.5 && gz < -106.5 && gz > -110.5) return true; // Gate threshold
    if (Math.hypot(gx - 55.5, gz + 26.5) < 2.2) return true; // Clock plinth
    return false;
  };
  grassTargets.forEach((isl) => {
    for (let k = 0; k < perIsland && gi < totalGrass; k++) {
      const a = Math.random() * Math.PI * 2; const r = Math.sqrt(Math.random()) * (isl.radius - 1.3);
      const gx = isl.x + Math.cos(a) * r; const gz = isl.z + Math.sin(a) * r;
      if (isInsideClearZone(gx, gz)) continue;
      dummy.position.set(gx, isl.y + Math.cos((r / isl.radius) * Math.PI * 0.5) * 0.35, gz);
      dummy.rotation.set(0, Math.random() * Math.PI, 0);
      const s = 0.72 + Math.random() * 0.78; dummy.scale.set(s, s, s); dummy.updateMatrix();
      grassInst.setMatrixAt(gi++, dummy.matrix);
    }
  });
  grassInst.count = gi; grassInst.instanceMatrix.needsUpdate = true; root.add(grassInst);

  // Dense tiny multi-scale wildflowers (emerald/cyan/gold/silver, stepping stones kept clear!)
  const flowerCount = quality === 'low' ? 950 : quality === 'medium' ? 2000 : 3200;
  const flPositions = new Float32Array(flowerCount * 3); const flColors = new Float32Array(flowerCount * 3);
  const flSeeds = new Float32Array(flowerCount); const flSizes = new Float32Array(flowerCount);
  const flowerPalette = ['#E4F5FF', '#FFE6A3', '#78DCE8', '#3DE0A8'];
  let fi = 0;
  const pushFl = (fx: number, fy: number, fz: number, colHex: string, sz: number) => {
    flPositions[fi * 3] = fx; flPositions[fi * 3 + 1] = fy; flPositions[fi * 3 + 2] = fz;
    cTmp.set(colHex); flColors[fi * 3] = cTmp.r; flColors[fi * 3 + 1] = cTmp.g; flColors[fi * 3 + 2] = cTmp.b;
    flSeeds[fi] = Math.random(); flSizes[fi] = sz; fi++;
  };
  const pathwayCount = Math.floor(flowerCount * 0.44);
  for (let k = 0; k < pathwayCount && fi < flowerCount; k++) {
    const z = 18 - Math.random() * 22;
    // Frame stepping stone center cleanly without piling big dots on top of stone centers
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = side * (1.1 + Math.pow(Math.random(), 0.7) * 9.5);
    const norm = Math.min(1, Math.hypot(x, z) / 22);
    pushFl(x, Math.cos(norm * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.22, z, flowerPalette[k % 4], 0.42 + Math.random() * 0.5);
  }
  grassTargets.forEach((isl) => {
    const remain = Math.floor((flowerCount - pathwayCount) / grassTargets.length);
    for (let k = 0; k < remain && fi < flowerCount; k++) {
      const a = Math.random() * Math.PI * 2; const r = 1.6 + Math.sqrt(Math.random()) * (isl.radius - 2.2);
      pushFl(isl.x + Math.cos(a) * r, isl.y + Math.cos((r / isl.radius) * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.2, isl.z + Math.sin(a) * r, flowerPalette[(k + fi) % 4], 0.42 + Math.random() * 0.48);
    }
  });
  const flPointGeo = trackGeo(new THREE.BufferGeometry());
  flPointGeo.setAttribute('position', new THREE.BufferAttribute(flPositions.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aColor', new THREE.BufferAttribute(flColors.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aSeed', new THREE.BufferAttribute(flSeeds.subarray(0, fi), 1));
  flPointGeo.setAttribute('aSize', new THREE.BufferAttribute(flSizes.subarray(0, fi), 1));
  root.add(new THREE.Points(flPointGeo, flowerMat));

  // Translucent gossamer iridescent butterflies
  const wingGeo = trackGeo(new THREE.PlaneGeometry(0.32, 0.32));
  wingGeo.translate(0.16, 0, 0);
  const butterflies: ButterflyInstance[] = [];
  const bCount = quality === 'low' ? 14 : 26;
  for (let i = 0; i < bCount; i++) {
    const isGuide = i === 0;
    const bg = new THREE.Group();
    const wMat = trackMat(new THREE.MeshBasicMaterial({ map: wingTex, color: isGuide ? '#FFE6A3' : i % 2 ? '#78DCE8' : '#3DE0A8', side: THREE.DoubleSide, transparent: true, opacity: isGuide ? 0.96 : 0.82, depthWrite: false }));
    const rw = new THREE.Mesh(wingGeo, wMat); const lw = new THREE.Mesh(wingGeo, wMat); lw.scale.x = -1;
    bg.add(lw, rw);
    if (isGuide) {
      const h = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: goldGlowTex, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending })));
      h.scale.set(0.85, 0.85, 1); bg.add(h); bg.scale.setScalar(1.18);
    }
    const origin = isGuide ? new THREE.Vector3(0.35, 2.0, 12.2) : i > bCount * 0.65 ? new THREE.Vector3((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new THREE.Vector3((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    bg.position.copy(origin); root.add(bg);
    butterflies.push({ group: bg, leftWing: lw, rightWing: rw, origin, pos: origin.clone(), scatterVel: new THREE.Vector3(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide });
  }

  // Reactive fireflies
  const fireflyCount = quality === 'low' ? 140 : quality === 'medium' ? 260 : 400;
  const ffPos = new Float32Array(fireflyCount * 3); const ffHome = new Float32Array(fireflyCount * 3); const ffCol = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    const x = (Math.random() - 0.5) * 110; const y = 0.8 + Math.random() * 14; const z = -34 + (Math.random() - 0.5) * 120;
    ffPos[i * 3] = ffHome[i * 3] = x; ffPos[i * 3 + 1] = ffHome[i * 3 + 1] = y; ffPos[i * 3 + 2] = ffHome[i * 3 + 2] = z;
    const c = i % 3 === 0 ? new THREE.Color('#FFE6A3') : i % 2 === 0 ? new THREE.Color('#3DE0A8') : new THREE.Color('#E4F5FF');
    ffCol[i * 3] = c.r; ffCol[i * 3 + 1] = c.g; ffCol[i * 3 + 2] = c.b;
  }
  const ffGeo = trackGeo(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3)); ffGeo.setAttribute('color', new THREE.BufferAttribute(ffCol, 3));
  root.add(new THREE.Points(ffGeo, trackMat(new THREE.PointsMaterial({ size: 0.45, map: goldGlowTex, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }))));

  const wishOrbs: WishStarOrb[] = [];
  const launchWishStar = (wishCount = 1) => {
    for (let k = 0; k < Math.min(3, Math.max(1, wishCount)); k++) {
      const orb = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.38, 1)), trackMat(new THREE.MeshBasicMaterial({ color: k % 2 ? '#FFE6A3' : '#E4F5FF' })));
      const start = new THREE.Vector3(0, 3.6, -56);
      const target = new THREE.Vector3((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      orb.position.copy(start); root.add(orb);
      wishOrbs.push({ mesh: orb, startPos: start, targetPos: target, progress: -k * 0.12, settled: false });
    }
  };

  let doorUnlockProgress = initiallyUnlocked ? 1 : 0; let doorOpening = false; let doorSpotIdx = 0;
  let rippleCursor = 0; let lastWorldTime = 0; let currentFragRatio = initialFragments.length / 5;
  let fragmentPulse = 0; let guideProgress = 0; let endingAmt = 0;

  const setFragmentRatio = (ratio: number) => {
    currentFragRatio = Math.max(0, Math.min(1, ratio));
    skyMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetHalo.material.opacity = 0.18 + currentFragRatio * 0.18;
  };
  setFragmentRatio(currentFragRatio);

  const setFragmentCollected = (id: string) => {
    const f = fragments.get(id); if (f) { f.collected = true; f.group.visible = false; }
    const inter = interactables.find((it) => it.id === id); if (inter) inter.active = false;
    const total = Array.from(fragments.values()).filter((v) => v.collected).length;
    setFragmentRatio(total / 5); fragmentPulse = 1.0;
    doorSockets.forEach((sock, idx) => {
      const sm = sock.material as THREE.MeshStandardMaterial;
      sm.emissiveIntensity = idx < total ? 2.1 : 0.1; sm.color.set(idx < total ? '#3DE0A8' : '#283A4A');
    });
  };

  const triggerRipple = (x: number, z: number, intensity = 1.0) => {
    (oceanMat.uniforms.uRipples.value as THREE.Vector4[])[rippleCursor].set(x, z, lastWorldTime, intensity);
    rippleCursor = (rippleCursor + 1) % 4;
  };

  const setWakeProgress = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    [skyMat, planetMat, oceanMat, grassMat, waterfallMat, flowerMat, vortexMat].forEach((m) => {
      if (m.uniforms.uDesaturate) m.uniforms.uDesaturate.value = clamped;
    });
    flowerMat.uniforms.uCollapse.value = clamped;
    const sAttr = starGeo.attributes.position as THREE.BufferAttribute; const ease = clamped * clamped;
    for (let i = 0; i < starCount; i++) {
      sAttr.setXYZ(i, starBasePos[i * 3] * (1 - ease), starBasePos[i * 3 + 1] + (14 - starBasePos[i * 3 + 1]) * ease, starBasePos[i * 3 + 2] + (-45 - starBasePos[i * 3 + 2]) * ease);
    }
    sAttr.needsUpdate = true;
  };

  const setEndingProgress = (p: number) => {
    endingAmt = Math.max(0, Math.min(1, p));
    flowerMat.uniforms.uAscend.value = endingAmt;
    // Gently rearrange islands into a breathtaking celestial ring around The Origin!
    islandGroups.forEach((ig, idx) => {
      if (idx === 0) return;
      const spread = endingAmt * 18;
      ig.group.position.set(
        ig.base.x + ig.dir.x * spread,
        ig.base.y + Math.sin(endingAmt * Math.PI * 0.5 + idx) * endingAmt * 12,
        ig.base.z + ig.dir.z * spread
      );
    });
    // Awaken the Giant Celestial Eye heroically!
    scleraMat.opacity = Math.max(0.14, 0.14 + endingAmt * 0.8);
    giantIrisMat.opacity = Math.max(0.24, 0.24 + endingAmt * 0.74);
    giantEyeGroup.scale.setScalar(1 + endingAmt * 1.45);
  };

  const unlockUnknownDoor = (animate = true) => {
    doorOpening = true; sanctuaryGroup.visible = true; astragal.visible = false;
    const cIdx = colliders.indexOf(doorCollider); if (cIdx >= 0) colliders.splice(cIdx, 1);
    const dInt = interactables.find((i) => i.id === 'unknown-door'); if (dInt) dInt.active = false;
    const sInt = interactables.find((i) => i.id === 'sanctuary-core'); if (sInt) sInt.active = true;
    if (!animate) { doorUnlockProgress = 1; doorLeft.visible = false; doorRight.visible = false; }
    unknownGateLight.intensity = 5.0; unknownGateLight.color.set('#3DE0A8');
  };

  const shiftingDoorState = { group: shiftingGroup, interactable: shiftingInteractable, spotIdx: 0, cooldown: 0 };
  const forwardVec = new THREE.Vector3(); const toVec = new THREE.Vector3();

  const update = (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds = 0) => {
    lastWorldTime = t;
    [skyMat, oceanMat, waterfallMat, grassMat, flowerMat, godRayMat, vortexMat, splashPoolMat].forEach((m) => { if (m.uniforms.uTime) m.uniforms.uTime.value = t; });
    grassMat.uniforms.uPlayerPos.value.copy(playerPos);
    flowerMat.uniforms.uPlayerPos.value.copy(playerPos);

    if (fragmentPulse > 0) {
      fragmentPulse = Math.max(0, fragmentPulse - dt * 0.55);
      treeLight.intensity = 2.8 + fragmentPulse * 3.8; moonLight.intensity = 1.85 + fragmentPulse * 0.85;
    } else {
      treeLight.intensity = 2.8 + Math.sin(t * 0.8) * 0.25; moonLight.intensity = 1.85 + currentFragRatio * 0.35;
    }

    starField.rotation.y = t * 0.005; constLineMat.opacity = 0.22 + Math.sin(t * 0.7) * 0.12;
    if (endingAmt < 0.02) {
      const giantOpen = Math.max(0, Math.sin(t * 0.14) - 0.35) / 0.65;
      scleraMat.opacity = 0.04 + giantOpen * 0.14;
      giantIrisMat.opacity = 0.1 + giantOpen * 0.28;
    }
    giantEyeGroup.lookAt(playerPos.x, Math.max(8, playerPos.y), playerPos.z);

    for (const c of clouds) c.sprite.position.x = c.baseX + Math.sin(t * 0.036 * c.speed + c.phase) * 14;
    for (const sl of skyLanterns) {
      const rise = ((t * sl.speed + sl.offset) % 16);
      sl.mesh.position.set(sl.baseX + Math.sin(t * 0.7 + sl.offset) * 0.6, 3.2 + rise, sl.baseZ + Math.cos(t * 0.6 + sl.offset) * 0.6);
    }
    for (const s of shootingStars) {
      s.delay -= dt;
      if (s.delay <= 0 && s.timer < 0) { s.timer = 1.5; s.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35); }
      if (s.timer >= 0) {
        s.timer -= dt; s.mesh.position.addScaledVector(s.vel, dt);
        (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin((s.timer / 1.5) * Math.PI) * 0.85;
        if (s.timer < 0) { (s.mesh.material as THREE.MeshBasicMaterial).opacity = 0; s.delay = 7 + Math.random() * 11; }
      }
    }
    for (const fr of floatingRocks) { fr.mesh.position.y = fr.baseY + Math.sin(t * 0.48 + fr.phase) * 0.65; fr.mesh.rotation.y += dt * 0.04; }
    minuteHand.rotation.z = t * 0.65; hourHand.rotation.z = t * 0.08;
    clockHalo.rotation.z = -t * 0.18;
    astroGroup.position.y = 7.4 + Math.sin(t * 0.72) * 0.52;
    astroGroup.rotation.y = -0.85 + Math.sin(t * 0.24) * 0.3;

    if (sanctuaryGroup.visible) {
      sRing1.rotation.z = t * 0.45; sRing2.rotation.y = -t * 0.38; sRing3.rotation.x = t * 0.28;
    }

    fragments.forEach((f, idx) => {
      if (f.collected) return;
      f.group.position.y = f.baseY + Math.sin(t * 2.0 + idx.length) * 0.22;
      f.group.rotation.y = t * 0.9; f.ringA.rotation.x = t * 1.4; f.ringB.rotation.z = -t * 1.1;
    });

    for (const b of butterflies) {
      if (b.isGuide) {
        guideProgress = Math.min(1, guideProgress + dt * 0.08);
        const gz = 12.2 - guideProgress * 10.6;
        const gx = Math.sin(t * 1.15) * 1.15 * (1 - guideProgress * 0.5);
        const gy = 1.9 + Math.sin(t * 2.6) * 0.45 + guideProgress * 1.1;
        b.pos.lerp(guideProgress >= 1 ? new THREE.Vector3(Math.cos(t * 0.85) * 3.8, 3.2 + Math.sin(t * 1.6) * 0.6, -2.5 + Math.sin(t * 0.85) * 3.8) : new THREE.Vector3(gx, gy, gz), Math.min(1, dt * 3));
        b.group.position.copy(b.pos); b.group.rotation.y = Math.atan2(playerPos.x - b.pos.x, playerPos.z - b.pos.z) + Math.PI;
      } else {
        const a = t * b.speed + b.phase;
        const dx = b.pos.x - playerPos.x; const dz = b.pos.z - playerPos.z; const pd = Math.hypot(dx, dz);
        if (pd < 4.2 && pd > 0.05) { const flee = (1 - pd / 4.2) * 14 * dt; b.scatterVel.x += (dx / pd) * flee; b.scatterVel.z += (dz / pd) * flee; b.scatterVel.y += 4.2 * dt; }
        b.scatterVel.multiplyScalar(Math.pow(0.25, dt));
        b.pos.x += (b.origin.x + Math.cos(a) * b.radius - b.pos.x) * Math.min(1, dt * 1.6) + b.scatterVel.x * dt;
        b.pos.y += (b.origin.y + Math.sin(a * 1.8) * 0.7 - b.pos.y) * Math.min(1, dt * 1.6) + b.scatterVel.y * dt;
        b.pos.z += (b.origin.z + Math.sin(a * 0.7) * b.radius - b.pos.z) * Math.min(1, dt * 1.6) + b.scatterVel.z * dt;
        b.group.position.copy(b.pos); b.group.rotation.y = -a;
      }
      const flap = Math.sin(t * 15 + b.phase) * 0.9;
      b.leftWing.rotation.y = flap; b.rightWing.rotation.y = -flap;
    }

    const fAttr = ffGeo.attributes.position as THREE.BufferAttribute;
    const gather = Math.max(0, Math.min(1, (stillSeconds - 1.2) / 3.5));
    for (let i = 0; i < fireflyCount; i++) {
      const ix = i * 3;
      if (i < 28 && gather > 0.01) {
        const ang = t * 0.55 + i * 2.39; const rad = 2.0 + (i % 5) * 0.65;
        fAttr.setXYZ(i, fAttr.getX(i) + (playerPos.x + Math.cos(ang) * rad - fAttr.getX(i)) * dt * 1.5 * gather, fAttr.getY(i) + (playerPos.y + 1.1 + Math.sin(t * 1.4 + i) * 0.85 - fAttr.getY(i)) * dt * 1.5 * gather, fAttr.getZ(i) + (playerPos.z + Math.sin(ang) * rad - fAttr.getZ(i)) * dt * 1.5 * gather);
      } else {
        fAttr.setXYZ(i, fAttr.getX(i) + (ffHome[ix] + Math.sin(t * 0.25 + i) * 1.6 - fAttr.getX(i)) * dt * 0.6, fAttr.getY(i) + (ffHome[ix + 1] + Math.sin(t * 0.4 + i * 1.7) * 0.7 - fAttr.getY(i)) * dt * 0.6, fAttr.getZ(i) + (ffHome[ix + 2] + Math.cos(t * 0.22 + i * 0.9) * 1.6 - fAttr.getZ(i)) * dt * 0.6);
      }
    }
    fAttr.needsUpdate = true;
    treeFairyPoints.rotation.y = t * 0.025;

    forwardVec.set(-Math.sin(playerYaw), 0, -Math.cos(playerYaw)).normalize();
    for (const qs of quantumSteps) {
      toVec.set(qs.slab.cx - playerPos.x, 0, qs.slab.cz - playerPos.z).normalize();
      const shouldShow = forwardVec.dot(toVec) < 0.35 || Math.hypot(qs.slab.cx - playerPos.x, qs.slab.cz - playerPos.z) < 10;
      qs.visibleAlpha += ((shouldShow ? 1 : 0) - qs.visibleAlpha) * Math.min(1, dt * 4.5);
      qs.slab.active = qs.visibleAlpha > 0.3;
      const mat = qs.mesh.material as THREE.MeshStandardMaterial; mat.opacity = qs.visibleAlpha; mat.transparent = qs.visibleAlpha < 0.99; qs.mesh.visible = qs.visibleAlpha > 0.03;
    }

    shiftingDoorState.cooldown = Math.max(0, shiftingDoorState.cooldown - dt);
    toVec.set(shiftingGroup.position.x - playerPos.x, 0, shiftingGroup.position.z - playerPos.z);
    const doorDist = toVec.length();
    if (doorDist > 1) {
      toVec.divideScalar(doorDist);
      if (forwardVec.dot(toVec) < -0.35 && shiftingDoorState.cooldown <= 0 && doorDist < 42) {
        doorSpotIdx = (doorSpotIdx + 1) % doorSpots.length; shiftingGroup.position.copy(doorSpots[doorSpotIdx]);
        shiftingInteractable.x = doorSpots[doorSpotIdx].x; shiftingInteractable.y = doorSpots[doorSpotIdx].y + 1.5; shiftingInteractable.z = doorSpots[doorSpotIdx].z;
        shiftingDoorState.spotIdx = doorSpotIdx; shiftingDoorState.cooldown = 8;
      }
    }

    if (doorOpening && doorUnlockProgress < 1) {
      doorUnlockProgress = Math.min(1, doorUnlockProgress + dt * 0.42);
      const ease = 1 - Math.pow(1 - doorUnlockProgress, 3);
      doorLeft.position.x = -1.4 - ease * 3.1; doorRight.position.x = 1.4 + ease * 3.1;
      if (doorUnlockProgress >= 1) { doorLeft.visible = false; doorRight.visible = false; }
    }

    for (const w of wishOrbs) {
      if (w.settled) { w.mesh.scale.setScalar(0.7 + Math.sin(t * 2.5 + w.targetPos.x) * 0.25); continue; }
      w.progress += dt * 0.24; if (w.progress < 0) continue;
      const p = Math.min(1, w.progress); const ease = 1 - Math.pow(1 - p, 2.2);
      w.mesh.position.lerpVectors(w.startPos, w.targetPos, ease); w.mesh.position.x += Math.sin(p * Math.PI * 3) * (1 - p) * 2.8;
      if (p >= 1) w.settled = true;
    }
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return {
    root, islands, slabs, colliders, interactables,
    grassMat, skyMat, oceanMat, waterfallMat, flowerMat,
    fragments, doorSockets, doorLeft, doorRight, sanctuaryGroup,
    quantumSteps, shiftingDoor: shiftingDoorState, unknownGateLight, giantEyeWorldPos,
    update, setFragmentCollected, setFragmentRatio, triggerRipple, setWakeProgress, setEndingProgress,
    unlockUnknownDoor, launchWishStar, dispose,
  };
}
