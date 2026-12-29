import * as THREE from 'three';
import {
  createBarkTextures,
  createCrescentPlanetMaterial,
  createDreamSkyMaterial,
  createFlowerMaterial,
  createGlowSpriteTexture,
  createGrassMaterial,
  createGroundTextures,
  createOceanMaterial,
  createRockTextures,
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
  ring: THREE.Mesh;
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
  update: (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds?: number) => void;
  setFragmentCollected: (id: string) => void;
  setFragmentRatio: (ratio: number) => void;
  triggerRipple: (x: number, z: number, intensity?: number) => void;
  setWakeProgress: (progress: number) => void;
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
  const topGeo = new THREE.CylinderGeometry(radius, radius * 0.85, 1.5, 40, 3);
  topGeo.translate(0, -0.75, 0);
  const pos = topGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const dist = Math.hypot(x, z);
    const ripple =
      Math.sin(angle * 5 + seed) * 0.065 +
      Math.cos(angle * 9 - seed * 1.4) * 0.038 +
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
  const geo = new THREE.ConeGeometry(radius * 0.88, depth, 26, 7);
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
      (Math.sin(a * 4 + y * 0.32 + seed) * 0.2 +
        Math.cos(a * 7 - y * 0.28 + seed * 2.1) * 0.12 +
        Math.sin(a * 11 + seed) * 0.05) *
      (1 - t * 0.58);
    pos.setX(i, x * (1 + crag));
    pos.setZ(i, z * (1 + crag));
    pos.setY(i, y + Math.sin(t * Math.PI * 5 + seed) * 0.48 * (1 - t));
  }
  geo.computeVertexNormals();
  return geo;
}

function buildSculptedBicycle(trackGeo: <T extends THREE.BufferGeometry>(g: T) => T, trackMat: <T extends THREE.Material>(m: T) => T): THREE.Group {
  const bike = new THREE.Group();
  const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1B222A', roughness: 0.38, metalness: 0.82 }));
  const chromeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#8FA4B4', roughness: 0.22, metalness: 0.92 }));
  const tireMat = trackMat(new THREE.MeshStandardMaterial({ color: '#0B0E13', roughness: 0.88, metalness: 0.06 }));
  const saddleMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1E1510', roughness: 0.85 }));

  const wheelGeo = trackGeo(new THREE.TorusGeometry(0.42, 0.036, 10, 28));
  const rimGeo = trackGeo(new THREE.TorusGeometry(0.385, 0.014, 8, 28));
  const hubGeo = trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.1, 10));
  hubGeo.rotateX(Math.PI / 2);

  [-0.58, 0.58].forEach((wx) => {
    const wg = new THREE.Group();
    wg.position.set(wx, 0.42, 0);
    wg.add(new THREE.Mesh(wheelGeo, tireMat));
    wg.add(new THREE.Mesh(rimGeo, chromeMat));
    wg.add(new THREE.Mesh(hubGeo, chromeMat));
    // Slender spokes
    for (let s = 0; s < 6; s++) {
      const sp = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 0.76, 4)), chromeMat);
      sp.rotation.z = (s / 6) * Math.PI;
      wg.add(sp);
    }
    bike.add(wg);
  });

  const addTube = (a: THREE.Vector3, b: THREE.Vector3, rad = 0.022, mat = frameMat) => {
    const curve = new THREE.LineCurve3(a, b);
    bike.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 2, rad, 8, false)), mat));
  };

  const rearHub = new THREE.Vector3(-0.58, 0.42, 0);
  const frontHub = new THREE.Vector3(0.58, 0.42, 0);
  const bb = new THREE.Vector3(-0.1, 0.34, 0);
  const seatTop = new THREE.Vector3(-0.26, 0.94, 0);
  const headTop = new THREE.Vector3(0.38, 0.96, 0);
  const headBot = new THREE.Vector3(0.43, 0.82, 0);

  // Classic diamond frame
  addTube(rearHub, bb, 0.018);
  addTube(rearHub, seatTop, 0.016);
  addTube(bb, seatTop, 0.024);
  addTube(bb, headBot, 0.026);
  addTube(seatTop, headTop, 0.022);
  addTube(headBot, headTop, 0.026);
  addTube(headBot, frontHub, 0.018, chromeMat);
  // Stem & curved handlebar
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

  // Saddle
  addTube(seatTop, new THREE.Vector3(-0.29, 1.06, 0), 0.016, chromeMat);
  const saddle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.048, 0.13)), saddleMat);
  saddle.position.set(-0.31, 1.07, 0);
  bike.add(saddle);

  // Subtle moonlight dynamo headlamp glass (hints at the cyclist's journey)
  const lamp = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.048, 10, 8)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))
  );
  lamp.position.set(0.48, 0.99, 0);
  bike.add(lamp);

  return bike;
}

function buildTwistedSentinelTree(
  height: number,
  seed: number,
  barkMat: THREE.MeshStandardMaterial,
  canopyMat: THREE.MeshStandardMaterial,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  quality: QualityPreset
): THREE.Group {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.35, 0),
    new THREE.Vector3(Math.sin(seed) * 0.45, height * 0.35, Math.cos(seed) * 0.35),
    new THREE.Vector3(-Math.cos(seed) * 0.55, height * 0.7, Math.sin(seed * 2) * 0.4),
    new THREE.Vector3(Math.sin(seed * 1.4) * 0.3, height, -Math.cos(seed) * 0.2),
  ]);
  g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(curve, 12, 0.34 + (height > 8 ? 0.18 : 0.06), 8, false)), barkMat));

  // Twisted base roots gripping the moss
  for (let r = 0; r < 4; r++) {
    const a = (r / 4) * Math.PI * 2 + seed;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.2, 0.8, Math.sin(a) * 0.2),
      new THREE.Vector3(Math.cos(a) * 0.85, 0.2, Math.sin(a) * 0.85),
      new THREE.Vector3(Math.cos(a) * 1.5, -0.25, Math.sin(a) * 1.5),
    ]);
    g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(rc, 6, 0.14, 6, false)), barkMat));
  }

  // Organic gnarled branches + multi-lobe dark emerald foliage
  const clusterCount = quality === 'low' ? 6 : 11;
  for (let b = 0; b < 4; b++) {
    const a = (b / 4) * Math.PI * 2 + seed * 1.3;
    const tip = new THREE.Vector3(Math.cos(a) * (1.8 + (b % 2) * 0.7), height * (0.86 + (b % 2) * 0.12), Math.sin(a) * (1.8 + (b % 2) * 0.6));
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, height * 0.68, 0),
      tip.clone().multiplyScalar(0.55).setY(height * 0.82),
      tip,
    ]);
    g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(bc, 6, 0.11, 5, false)), barkMat));
  }
  for (let c = 0; c < clusterCount; c++) {
    const a = (c / clusterCount) * Math.PI * 2 + seed;
    const r = 0.6 + (c % 3) * 1.05;
    const blob = new THREE.Mesh(trackGeo(new THREE.IcosahedronGeometry(1.15 + (c % 2) * 0.45, 1)), canopyMat);
    blob.position.set(Math.cos(a) * r, height * 0.94 + Math.sin(c * 2.1 + seed) * 0.85, Math.sin(a) * r);
    blob.scale.set(1.3, 0.72, 1.15);
    g.add(blob);
  }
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
  const slabs: WalkableSlab[] = [];
  const colliders: CylinderCollider[] = [];
  const interactables: Interactable[] = [];
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Procedural PBR texture sets (bark, rock, mossy soil)
  const barkTex = createBarkTextures();
  const rockTex = createRockTextures();
  const groundTex = createGroundTextures();
  [barkTex, rockTex, groundTex].forEach((set) => {
    trackTex(set.map);
    trackTex(set.normalMap);
    trackTex(set.roughnessMap);
  });

  const moonDir = new THREE.Vector3(0.32, 0.34, -0.88).normalize();
  const skyMat = trackMat(createDreamSkyMaterial(moonDir));
  const planetMat = trackMat(createCrescentPlanetMaterial());
  const oceanMat = trackMat(createOceanMaterial(moonDir));
  const grassMat = trackMat(createGrassMaterial());
  const flowerMat = trackMat(createFlowerMaterial());
  const waterfallMat = trackMat(createWaterfallMaterial());

  const glowTex = trackTex(createGlowSpriteTexture('#E4F5FF', 'rgba(120,220,232,0)'));
  const goldGlowTex = trackTex(createGlowSpriteTexture('#FFE6A3', 'rgba(255,230,163,0)'));
  const cyanGlowTex = trackTex(createGlowSpriteTexture('#78DCE8', 'rgba(120,220,232,0)'));

  const rockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      map: rockTex.map,
      normalMap: rockTex.normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: rockTex.roughnessMap,
      roughness: 0.9,
      metalness: 0.08,
    })
  );
  const mossTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#466D5E',
      map: groundTex.map,
      normalMap: groundTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: groundTex.roughnessMap,
      roughness: 0.98,
      metalness: 0.0,
    })
  );
  const barkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#768B82',
      emissive: '#0C1B17',
      emissiveIntensity: 0.32,
      map: barkTex.map,
      normalMap: barkTex.normalMap,
      normalScale: new THREE.Vector2(1.4, 1.4),
      roughnessMap: barkTex.roughnessMap,
      roughness: 0.92,
      metalness: 0.04,
    })
  );
  const emeraldCanopyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#1D5241',
      emissive: '#0B2620',
      emissiveIntensity: 0.45,
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  const stonePathMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#19242D',
      emissive: '#0B1D24',
      emissiveIntensity: 0.22,
      roughness: 0.88,
      metalness: 0.1,
    })
  );
  const runeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#78DCE8',
      emissive: '#78DCE8',
      emissiveIntensity: 1.25,
      roughness: 0.25,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#0D131A',
      roughness: 0.36,
      metalness: 0.82,
    })
  );

  // -------------------------------------------------------------------------
  // 1. Magical-Realism Lighting Rig (Deep shadows + moonlight rim + warm tree glow)
  // -------------------------------------------------------------------------
  const hemi = new THREE.HemisphereLight('#8EC0D8', '#0D261E', 0.95);
  root.add(hemi);

  const moonLight = new THREE.DirectionalLight('#DCEEFF', 1.42);
  moonLight.position.set(42, 68, -125);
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
  }
  root.add(moonLight);

  const emeraldBounce = new THREE.DirectionalLight('#1B5240', 0.45);
  emeraldBounce.position.set(55, 18, 60);
  root.add(emeraldBounce);

  // -------------------------------------------------------------------------
  // 2. Midnight Sky, Enormous Crescent Planet, Stars, Eye Constellation & Shooting Stars
  // -------------------------------------------------------------------------
  const skyDome = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(360, 32, 24)), skyMat);
  root.add(skyDome);

  // Enormous Crescent Planet hanging above the Ancient Tree & horizon
  const planetMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(38, 40, 32)), planetMat);
  planetMesh.position.copy(moonDir.clone().multiplyScalar(248)).add(new THREE.Vector3(-4, 22, 0));
  root.add(planetMesh);

  const planetHalo = new THREE.Sprite(
    trackMat(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: '#78DCE8',
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending,
      })
    )
  );
  planetHalo.position.copy(planetMesh.position);
  planetHalo.scale.set(172, 172, 1);
  root.add(planetHalo);

  // Subtle starfield (moonlight silver, cyan, gold, lavender)
  const starCount = quality === 'low' ? 950 : quality === 'medium' ? 1650 : 2500;
  const starPos = new Float32Array(starCount * 3);
  const starBasePos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const starPalette = [
    new THREE.Color('#E4F5FF'),
    new THREE.Color('#FFE6A3'),
    new THREE.Color('#78DCE8'),
    new THREE.Color('#8885C9'),
  ];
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
    starCol[i * 3] = c.r;
    starCol[i * 3 + 1] = c.g;
    starCol[i * 3 + 2] = c.b;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starField = new THREE.Points(
    starGeo,
    trackMat(
      new THREE.PointsMaterial({
        size: 1.5,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending,
      })
    )
  );
  root.add(starField);

  // Easter Egg #8: PixelHaus (PHG) Constellation overhead
  const constGroup = new THREE.Group();
  constGroup.position.set(18, 86, -68);
  constGroup.rotation.x = 0.72;
  const phgPts: THREE.Vector3[] = [
    new THREE.Vector3(-18, -6, 0), new THREE.Vector3(-18, 6, 0),
    new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-11, 6, 0),
    new THREE.Vector3(-11, 6, 0), new THREE.Vector3(-11, 1, 0),
    new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-18, 1, 0),
    new THREE.Vector3(-4, -6, 0), new THREE.Vector3(-4, 6, 0),
    new THREE.Vector3(3, -6, 0), new THREE.Vector3(3, 6, 0),
    new THREE.Vector3(-4, 0, 0), new THREE.Vector3(3, 0, 0),
    new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 6, 0),
    new THREE.Vector3(16, 6, 0), new THREE.Vector3(22, 0, 0),
    new THREE.Vector3(22, 0, 0), new THREE.Vector3(16, -6, 0),
    new THREE.Vector3(16, -6, 0), new THREE.Vector3(10, 0, 0),
    new THREE.Vector3(16, 2, 0), new THREE.Vector3(16, -2, 0),
  ];
  const constLineMat = trackMat(new THREE.LineBasicMaterial({ color: '#78DCE8', transparent: true, opacity: 0.28, fog: false }));
  constGroup.add(new THREE.LineSegments(trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)), constLineMat));
  constGroup.add(
    new THREE.Points(
      trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)),
      trackMat(new THREE.PointsMaterial({ size: 2.1, map: cyanGlowTex, color: '#E4F5FF', transparent: true, opacity: 0.8, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    )
  );
  root.add(constGroup);

  // Phase 7: Stars occasionally aligning into the delicate outline of an Eye
  const eyeConstPts: THREE.Vector3[] = [];
  for (let i = 0; i < 24; i++) {
    const t = i / 24;
    const x = Math.cos(t * Math.PI * 2) * 26;
    const y = Math.sin(t * Math.PI * 2) * 9.5 * (1 - 0.16 * Math.abs(Math.cos(t * Math.PI * 2)));
    const t2 = (i + 1) / 24;
    const x2 = Math.cos(t2 * Math.PI * 2) * 26;
    const y2 = Math.sin(t2 * Math.PI * 2) * 9.5 * (1 - 0.16 * Math.abs(Math.cos(t2 * Math.PI * 2)));
    eyeConstPts.push(new THREE.Vector3(x, y, 0), new THREE.Vector3(x2, y2, 0));
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const a2 = ((i + 1) / 16) * Math.PI * 2;
    eyeConstPts.push(
      new THREE.Vector3(Math.cos(a) * 6.5, Math.sin(a) * 6.5, 0),
      new THREE.Vector3(Math.cos(a2) * 6.5, Math.sin(a2) * 6.5, 0)
    );
  }
  const eyeConstMat = trackMat(new THREE.LineBasicMaterial({ color: '#FFE6A3', transparent: true, opacity: 0, fog: false }));
  const eyeConstGroup = new THREE.Group();
  eyeConstGroup.position.set(14, 72, -135);
  eyeConstGroup.add(new THREE.LineSegments(trackGeo(new THREE.BufferGeometry().setFromPoints(eyeConstPts)), eyeConstMat));
  root.add(eyeConstGroup);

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

  // Distant enormous eye occasionally opening behind the clouds (connected to homepage eyeball!)
  const giantEyeGroup = new THREE.Group();
  giantEyeGroup.position.set(92, 34, -210);
  const scleraMat = trackMat(new THREE.MeshBasicMaterial({ color: '#CFE0EC', transparent: true, opacity: 0.08, fog: true }));
  giantEyeGroup.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(28, 28, 22)), scleraMat));

  const giantIrisTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, 250);
      g.addColorStop(0, 'rgba(3,6,9,0.96)');
      g.addColorStop(0.24, 'rgba(5,16,14,0.88)');
      g.addColorStop(0.36, 'rgba(28,118,86,0.55)');
      g.addColorStop(0.62, 'rgba(18,59,45,0.42)');
      g.addColorStop(0.86, 'rgba(8,15,33,0.16)');
      g.addColorStop(1, 'rgba(3,6,9,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(120,220,232,0.22)';
      ctx.lineWidth = 2;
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
  const giantIris = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(18.5, 36)), giantIrisMat);
  giantIris.position.z = 26.8;
  giantEyeGroup.add(giantIris);
  root.add(giantEyeGroup);

  // -------------------------------------------------------------------------
  // 3. Reflective Shallow Ocean, Distant Floating Mountains + Waterfalls, Clouds & Sleeping Giant
  // -------------------------------------------------------------------------
  const ocean = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(760, 760, 72, 72)), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -24;
  root.add(ocean);

  // Distant atmospheric mountain silhouettes
  for (let i = 0; i < 38; i++) {
    const a = (i / 38) * Math.PI * 2;
    const dist = 212 + (i % 3) * 30;
    const h = 38 + Math.sin(i * 2.1) * 16 + (i % 4) * 8;
    const r = 46 + (i % 3) * 24;
    const cone = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(r, h, 8)),
      trackMat(new THREE.MeshStandardMaterial({ color: i % 2 ? '#0B1626' : '#0D1C22', emissive: '#050B14', emissiveIntensity: 0.25, roughness: 1, transparent: true, opacity: 0.85, flatShading: true }))
    );
    cone.scale.set(1.5, 0.72, 0.92);
    cone.position.set(Math.cos(a) * dist, -24 + h * 0.25, Math.sin(a) * dist);
    cone.rotation.y = a + Math.PI * 0.5;
    root.add(cone);
  }

  // Distant floating mountain silhouettes pouring misty waterfalls into the cloud sea
  [
    { x: -102, y: 18, z: -138, s: 1.45 },
    { x: 108, y: 24, z: -148, s: 1.28 },
  ].forEach((fm, idx) => {
    const mg = new THREE.Group();
    mg.position.set(fm.x, fm.y, fm.z);
    const top = new THREE.Mesh(trackGeo(createIslandGeometry(14 * fm.s, idx + 12)), mossTopMat);
    const bot = new THREE.Mesh(trackGeo(createUndersideGeometry(14 * fm.s, 28 * fm.s, idx + 19)), rockMat);
    const wf = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.8 * fm.s, 46)), waterfallMat);
    wf.position.set(0, -23, 12 * fm.s);
    wf.lookAt(0, -23, 0);
    mg.add(top, bot, wf);
    root.add(mg);
  });

  // Volumetric-feeling dark-midnight Cloud Sea beneath the islands
  const cloudTex = trackTex(
    makeCanvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(136,168,196,0.34)');
      g.addColorStop(0.48, 'rgba(20,42,58,0.22)');
      g.addColorStop(0.78, 'rgba(8,15,33,0.12)');
      g.addColorStop(1, 'rgba(3,6,9,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    })
  );
  const clouds: { sprite: THREE.Sprite; baseX: number; speed: number; phase: number }[] = [];
  const cloudCount = quality === 'low' ? 32 : quality === 'medium' ? 56 : 82;
  for (let i = 0; i < cloudCount; i++) {
    const mat = trackMat(
      new THREE.SpriteMaterial({
        map: cloudTex,
        color: i % 4 === 0 ? '#78DCE8' : i % 3 === 0 ? '#8885C9' : '#B7D5E8',
        transparent: true,
        opacity: 0.24 + Math.random() * 0.2,
        depthWrite: false,
      })
    );
    const sp = new THREE.Sprite(mat);
    const bx = (Math.random() - 0.5) * 260;
    const by = -11.5 - Math.random() * 10;
    const bz = -30 + (Math.random() - 0.5) * 260;
    const sc = 34 + Math.random() * 46;
    sp.position.set(bx, by, bz);
    sp.scale.set(sc * 1.45, sc * 0.5, 1);
    root.add(sp);
    clouds.push({ sprite: sp, baseX: bx, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }

  // Easter Egg #9: Sleeping Giant faintly visible beneath the clouds
  const giantGroup = new THREE.Group();
  giantGroup.position.set(-72, -16.5, -88);
  giantGroup.rotation.set(-0.22, 0.55, 0.08);
  const titanMat = trackMat(new THREE.MeshStandardMaterial({ color: '#0E1924', roughness: 0.96, metalness: 0.06 }));
  const tHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(11, 20, 16)), titanMat);
  tHead.scale.set(1.0, 0.65, 1.35);
  const tNose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(2.6, 8, 6)), titanMat);
  tNose.position.set(0, 6.2, 1.5);
  tNose.rotation.x = 0.2;
  const tBrow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11, 2.2, 2.8)), titanMat);
  tBrow.position.set(0, 4.8, -3.5);
  const tShoulder = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(17, 16, 12)), titanMat);
  tShoulder.scale.set(1.5, 0.45, 0.95);
  tShoulder.position.set(0, -3.5, -18);
  const tAura = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#78DCE8', transparent: true, opacity: 0.12, depthWrite: false })));
  tAura.position.set(0, 8, -2);
  tAura.scale.set(42, 22, 1);
  giantGroup.add(tHead, tNose, tBrow, tShoulder, tAura);
  root.add(giantGroup);

  // Sculpted organic floating island builder with hanging roots & underside foliage!
  const addIslandMesh = (def: IslandDef, depth: number, seed: number) => {
    islands.push(def);
    const g = new THREE.Group();
    g.position.set(def.x, def.y, def.z);
    const top = new THREE.Mesh(trackGeo(createIslandGeometry(def.radius, seed)), mossTopMat);
    top.receiveShadow = quality === 'high';
    g.add(top);
    const under = new THREE.Mesh(trackGeo(createUndersideGeometry(def.radius, depth, seed)), rockMat);
    g.add(under);

    // Dangling moss & hanging root tendrils underneath every island
    const vineCount = Math.max(4, Math.min(12, Math.floor(def.radius * 0.55)));
    for (let v = 0; v < vineCount; v++) {
      const a = (v / vineCount) * Math.PI * 2 + seed * 1.3;
      const r = def.radius * (0.55 + Math.random() * 0.3);
      const len = 2.8 + Math.random() * 5.8;
      const vc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * r, -1.1, Math.sin(a) * r),
        new THREE.Vector3(Math.cos(a) * (r * 0.92), -1.1 - len * 0.5, Math.sin(a) * (r * 0.92)),
        new THREE.Vector3(Math.cos(a + 0.08) * (r * 0.85), -1.1 - len, Math.sin(a + 0.08) * (r * 0.85)),
      ]);
      g.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(vc, 6, 0.075 + Math.random() * 0.06, 5, false)), emeraldCanopyMat));
    }
    // Subtle bioluminescent edge veins
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + seed;
      const cry = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.48 + (i % 2) * 0.25, 0)),
        trackMat(new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.48 }))
      );
      cry.position.set(Math.cos(a) * def.radius * 0.55, -2.8 - (i % 2) * 1.5, Math.sin(a) * def.radius * 0.55);
      cry.scale.set(0.55, 1.8, 0.55);
      g.add(cry);
    }
    root.add(g);
    return g;
  };

  const addSlab = (
    id: string,
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    width = 3.2,
    active = true,
    tint = '#1B2834'
  ): { mesh: THREE.Mesh; slab: WalkableSlab } => {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    const cx = (ax + bx) * 0.5;
    const cz = (az + bz) * 0.5;
    const cy = (ay + by) * 0.5;
    const yaw = Math.atan2(-dx, -dz);

    const slab: WalkableSlab = { id, cx, cz, halfW: width * 0.5, halfL: len * 0.5, yaw, yStart: ay, yEnd: by, active };
    slabs.push(slab);

    const pitch = Math.atan2(by - ay, len);
    const mat = trackMat(
      new THREE.MeshStandardMaterial({
        color: tint,
        emissive: '#102A33',
        emissiveIntensity: 0.28,
        roughness: 0.65,
        metalness: 0.22,
        transparent: !active,
        opacity: active ? 1 : 0,
      })
    );
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, 0.42, len + 0.35)), mat);
    mesh.position.set(cx, cy - 0.21, cz);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = yaw;
    mesh.rotation.x = pitch;
    root.add(mesh);

    const edge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(width + 0.06, 0.05, len * 0.86)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: active ? 0.36 : 0.06 }))
    );
    edge.position.y = 0.22;
    mesh.add(edge);
    return { mesh, slab };
  };

  const addSteppingStairs = (
    prefix: string,
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    count: number,
    width = 3.2
  ) => {
    for (let i = 0; i < count; i++) {
      const t0 = i / count;
      const t1 = (i + 0.86) / count;
      addSlab(
        `${prefix}-${i}`,
        ax + (bx - ax) * t0,
        ay + (by - ay) * t0,
        az + (bz - az) * t0,
        ax + (bx - ax) * t1,
        ay + (by - ay) * t1,
        az + (bz - az) * t1,
        width
      );
    }
  };

  // -------------------------------------------------------------------------
  // 4. ISLAND 01 — THE ORIGIN (Corridor Path, Resting Bicycle, Sign, Twisted Trees, Ancient Tree)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'origin', label: 'The Origin', subtitle: 'Identity & Ancient Tree', x: 0, y: 0, z: 0, radius: 22, color: '#78DCE8' },
    18,
    1.1
  );

  // Subtle glowing meadow stones leading from Spawn (0, 16.5) straight toward Ancient Tree
  for (let i = 0; i < 9; i++) {
    const pz = 15.2 - i * 1.65;
    const px = Math.sin(i * 0.55) * 0.55;
    const st = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.05, 1.22, 0.14, 14)), stonePathMat);
    st.position.set(px, 0.34, pz);
    root.add(st);

    if (i % 2 === 1) {
      const side = i % 4 === 1 ? -2.35 : 2.35;
      const bulbColor = i === 5 ? '#FFE6A3' : '#E4F5FF';
      const lantern = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.11, 12, 10)),
        trackMat(new THREE.MeshBasicMaterial({ color: bulbColor }))
      );
      lantern.position.set(px + side, 0.9, pz);
      const lHalo = new THREE.Sprite(
        trackMat(new THREE.SpriteMaterial({ map: i === 5 ? goldGlowTex : glowTex, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending }))
      );
      lHalo.position.copy(lantern.position);
      lHalo.scale.set(0.95, 0.95, 1);
      root.add(lantern, lHalo);
      const pole = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.03, 0.048, 0.62, 6)), darkMetalMat);
      pole.position.set(px + side, 0.55, pz);
      root.add(pole);
    }
  }

  // Twisted Sentinel Trees framing the spawn forest corridor (echoing the cycling cinematic!)
  const sentinelSpecs = [
    { x: -5.8, z: 12.2, h: 7.4, s: 1.2 },
    { x: 5.9, z: 11.4, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 },
    { x: 8.4, z: 5.8, h: 8.0, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5.0 },
    { x: 13.8, z: 8.4, h: 6.8, s: 6.2 },
  ];
  sentinelSpecs.forEach((sp) => {
    const tr = buildTwistedSentinelTree(sp.h, sp.s, barkMat, emeraldCanopyMat, trackGeo, quality);
    tr.position.set(sp.x, 0.25, sp.z);
    root.add(tr);
  });

  // Phase 6: Sculpted Bicycle resting against the left foreground sentinel tree!
  const restingBike = buildSculptedBicycle(trackGeo, trackMat);
  restingBike.position.set(-3.35, 0.28, 11.45);
  restingBike.rotation.set(0.22, 0.56, -0.05); // leaned naturally against the tree edge
  root.add(restingBike);
  const bikeLight = new THREE.PointLight('#FFE6A3', 1.45, 7, 1.8);
  bikeLight.position.set(-2.95, 1.35, 12.1);
  root.add(bikeLight);

  // Subtle carved wooden sign: "Welcome to the world behind my eyes."
  const signGroup = new THREE.Group();
  signGroup.position.set(3.4, 0.28, 9.8);
  signGroup.rotation.y = -0.34;
  const postMat = trackMat(new THREE.MeshStandardMaterial({ color: '#26211E', roughness: 0.92 }));
  const post = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 1.42, 0.14)), postMat);
  post.position.set(0, 0.71, -0.14);
  signGroup.add(post);
  const signTex = trackTex(
    makeCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#090E14';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(228,245,255,0.28)';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.fillStyle = 'rgba(228,245,255,0.92)';
      ctx.font = '500 29px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Welcome to the world', w / 2, 108);
      ctx.fillStyle = 'rgba(255,230,163,0.92)';
      ctx.fillText('behind my eyes.', w / 2, 158);
    })
  );
  const board = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.5, 1.12, 0.1)),
    trackMat(new THREE.MeshStandardMaterial({ map: signTex, emissive: '#78DCE8', emissiveMap: signTex, emissiveIntensity: 0.18, roughness: 0.82 }))
  );
  board.position.set(0, 1.78, 0);
  signGroup.add(board);
  root.add(signGroup);

  // Enormous Ancient Tree illuminated by thousands of floating silver-gold-cyan lights
  const treeGroup = new THREE.Group();
  treeGroup.position.set(0, 0.22, -2.5);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.6, 0),
    new THREE.Vector3(0.42, 3.0, 0.28),
    new THREE.Vector3(-0.32, 6.8, -0.2),
    new THREE.Vector3(0.18, 9.6, 0.1),
  ]);
  const trunkMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(trunkCurve, 22, 1.42, 14, false)), barkMat);
  trunkMesh.castShadow = quality === 'high';
  treeGroup.add(trunkMesh);
  colliders.push({ x: 0, z: -2.5, radius: 1.75, minY: 0, maxY: 13 });

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.9, 1.65, Math.sin(a) * 0.9),
      new THREE.Vector3(Math.cos(a) * 3.4, 0.42, Math.sin(a) * 3.4),
      new THREE.Vector3(Math.cos(a) * 5.6, -0.5, Math.sin(a) * 5.6),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(rc, 10, 0.42, 8, false)), barkMat));

    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.35, 7.6, Math.sin(a) * 0.35),
      new THREE.Vector3(Math.cos(a) * 2.8, 9.6 + (i % 2) * 0.8, Math.sin(a) * 2.8),
      new THREE.Vector3(Math.cos(a) * 4.6, 11.4 + (i % 3) * 0.5, Math.sin(a) * 4.6),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(bc, 10, 0.24, 7, false)), barkMat));
  }

  // Soft canopy glow sprites
  for (let s = 0; s < 4; s++) {
    const a = (s / 4) * Math.PI * 2;
    const sp = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: s % 2 ? goldGlowTex : cyanGlowTex, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending }))
    );
    sp.position.set(Math.cos(a) * 3.4, 10.6 + (s % 2) * 1.0, Math.sin(a) * 3.4);
    sp.scale.set(11, 7, 1);
    treeGroup.add(sp);
  }

  // Lush dark emerald foliage clusters lifted slightly so the crescent planet shines cleanly
  const leafCount = quality === 'low' ? 160 : quality === 'medium' ? 280 : 380;
  const leafGeo = trackGeo(new THREE.IcosahedronGeometry(1.05, 1));
  const leafMat = trackMat(new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#0B2820', emissiveIntensity: 0.42, roughness: 0.88, metalness: 0.02, transparent: true, opacity: 0.9 }));
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  const dummy = new THREE.Object3D();
  const cTmp = new THREE.Color();
  const leafPalette = ['#123B2D', '#194D3D', '#23594A', '#2B625D'];
  for (let i = 0; i < leafCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.72) * 8.6;
    const y = 9.4 + Math.cos((r / 9.2) * Math.PI * 0.5) * 4.6 + (Math.random() - 0.5) * 2.4;
    dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    const sc = 0.72 + Math.random() * 1.08;
    dummy.scale.set(sc * 1.38, sc * 0.8, sc);
    dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    cTmp.set(leafPalette[i % leafPalette.length]);
    leaves.setColorAt(i, cTmp);
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  treeGroup.add(leaves);

  // Thousands of shimmering fairy lights hanging delicately inside the Ancient Tree
  const treeLightCount = quality === 'low' ? 180 : quality === 'medium' ? 420 : 720;
  const tlPos = new Float32Array(treeLightCount * 3);
  const tlCol = new Float32Array(treeLightCount * 3);
  const fairyCols = [new THREE.Color('#E4F5FF'), new THREE.Color('#FFE6A3'), new THREE.Color('#78DCE8')];
  for (let i = 0; i < treeLightCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 1.6 + Math.random() * 8.4;
    tlPos[i * 3] = Math.cos(a) * r;
    tlPos[i * 3 + 1] = 4.6 + Math.random() * 8.8;
    tlPos[i * 3 + 2] = Math.sin(a) * r;
    const fc = fairyCols[i % fairyCols.length];
    tlCol[i * 3] = fc.r;
    tlCol[i * 3 + 1] = fc.g;
    tlCol[i * 3 + 2] = fc.b;
  }
  const tlGeo = trackGeo(new THREE.BufferGeometry());
  tlGeo.setAttribute('position', new THREE.BufferAttribute(tlPos, 3));
  tlGeo.setAttribute('color', new THREE.BufferAttribute(tlCol, 3));
  const treeFairyPoints = new THREE.Points(
    tlGeo,
    trackMat(new THREE.PointsMaterial({ size: 0.42, map: glowTex, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }))
  );
  treeGroup.add(treeFairyPoints);

  const treeLight = new THREE.PointLight('#78DCE8', 2.4, 28, 1.5);
  treeLight.position.set(0, 6.2, 1.8);
  treeGroup.add(treeLight);
  root.add(treeGroup);

  interactables.push({
    id: 'origin-tree',
    label: 'The Ancient Tree',
    prompt: 'Commune with The Origin',
    x: 0,
    y: 1.8,
    z: 1.5,
    radius: 6.2,
    type: 'origin-tree',
    active: true,
  });

  // Easter Egg #2: Inverse Mirror showing golden-crimson alternate world
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(-11.2, 0.3, -1.8);
  mirrorGroup.rotation.y = 0.85;
  const mirrorFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.8, 5.2, 0.32)), darkMetalMat);
  mirrorFrame.position.y = 2.6;
  mirrorGroup.add(mirrorFrame);
  const altWorldTex = trackTex(
    makeCanvasTexture(512, 768, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#100816');
      g.addColorStop(0.36, '#5A223A');
      g.addColorStop(0.68, '#D68948');
      g.addColorStop(1, '#1A0B14');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const sunG = ctx.createRadialGradient(w / 2, h * 0.44, 24, w / 2, h * 0.44, 155);
      sunG.addColorStop(0, '#FFF6D6');
      sunG.addColorStop(0.38, 'rgba(255,190,115,0.62)');
      sunG.addColorStop(1, 'rgba(214,137,72,0)');
      ctx.fillStyle = sunG;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.44, 155, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE6A3';
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.44, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#180814';
      ctx.fillRect(0, h * 0.68, w, h * 0.32);
    })
  );
  const mirrorGlass = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.25, 4.6)), trackMat(new THREE.MeshBasicMaterial({ map: altWorldTex })));
  mirrorGlass.position.set(0, 2.6, 0.18);
  mirrorGroup.add(mirrorGlass);
  root.add(mirrorGroup);
  interactables.push({
    id: 'alt-mirror',
    label: 'The Inverse Mirror',
    prompt: 'Peer into the alternate sky',
    x: -11.2,
    y: 1.8,
    z: -1.8,
    radius: 4.6,
    type: 'mirror',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 5. ISLAND 02 — THE ARCHIVE (Floating Project Portals)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'archive', label: 'The Archive', subtitle: 'Projects & Portals', x: -42, y: 3.5, z: -24, radius: 16.5, color: '#8885C9' },
    15,
    2.4
  );
  addSteppingStairs('br-origin-archive', -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);

  const projects = config?.projects ?? [];
  const texLoader = new THREE.TextureLoader();
  projects.forEach((proj, idx) => {
    const spread = Math.max(projects.length - 1, 1);
    const angle = Math.PI * 0.16 + (idx / spread) * Math.PI * 0.68;
    const px = -42 - Math.cos(angle) * 9.8;
    const pz = -24 - Math.sin(angle) * 9.2;
    const py = 5.8 + (idx % 2) * 0.45;
    const pGroup = new THREE.Group();
    pGroup.position.set(px, py, pz);
    pGroup.lookAt(-42, py, -24);

    const accentColor = proj.accent || '#78DCE8';
    pGroup.add(
      new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(5.6, 3.6, 0.28)),
        trackMat(new THREE.MeshStandardMaterial({ color: '#0B111C', emissive: accentColor, emissiveIntensity: 0.22, roughness: 0.35, metalness: 0.78 }))
      )
    );
    const screenMat = trackMat(new THREE.MeshBasicMaterial({ color: '#101829' }));
    const imgUrl = proj.desktopWebp || proj.desktopFallback;
    if (imgUrl) {
      const fullUrl = imgUrl.startsWith('http') ? imgUrl : `${assetBase}${imgUrl}`;
      texLoader.load(
        fullUrl,
        (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          screenMat.map = t;
          screenMat.color.set('#FFFFFF');
          screenMat.needsUpdate = true;
          textures.push(t);
        },
        undefined,
        () => {}
      );
    }
    const screen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.1, 3.1)), screenMat);
    screen.position.z = 0.16;
    pGroup.add(screen);

    const plateTex = trackTex(
      makeCanvasTexture(512, 96, (ctx, w, h) => {
        ctx.fillStyle = '#070D19';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#E4F5FF';
        ctx.font = '700 32px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(proj.title, w / 2, 58);
      })
    );
    const plate = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.8, 0.72)), trackMat(new THREE.MeshBasicMaterial({ map: plateTex })));
    plate.position.set(0, -2.35, 0.16);
    pGroup.add(plate);

    const plinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.35, 0.85, 2.2, 8)), darkMetalMat);
    plinth.position.set(0, -1.6, -0.35);
    pGroup.add(plinth);
    root.add(pGroup);

    interactables.push({
      id: `proj-${proj.id}`,
      label: proj.title,
      prompt: `Inspect ${proj.title}`,
      x: px,
      y: 4.5,
      z: pz,
      radius: 4.8,
      type: 'project',
      payload: { project: proj },
      active: true,
    });
  });

  addIslandMesh(
    { id: 'archive-spire', label: 'Archive Spire', subtitle: 'High Pedestal', x: -49, y: 7.4, z: -36.5, radius: 3.4, color: '#FFE6A3' },
    9,
    4.1
  );
  addSteppingStairs('br-archive-spire', -46, 3.8, -31.5, -48.5, 7.5, -35.2, 3, 2.4);

  // -------------------------------------------------------------------------
  // 6. ISLAND 03 — THE WORKSHOP (Monitors, Keyboard, Orbiting Tech, Backwards Clock)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'workshop', label: 'The Workshop', subtitle: 'Creative Laboratory', x: 40, y: 2.5, z: -22, radius: 16, color: '#78DCE8' },
    15,
    3.7
  );
  addSteppingStairs('br-origin-workshop', 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6);

  const codeTex = trackTex(
    makeCanvasTexture(512, 320, (ctx, w, h) => {
      ctx.fillStyle = '#060C18';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(120,220,232,0.6)';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      const colors = ['#78DCE8', '#E4F5FF', '#FFE6A3', '#8885C9'];
      for (let i = 0; i < 11; i++) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.72;
        ctx.fillRect(30 + (i % 3) * 20, 40 + i * 22, 90 + Math.sin(i * 2.1) * 65 + 140, 8);
      }
      ctx.globalAlpha = 1;
    })
  );
  [-4.4, 0, 4.4].forEach((ox, i) => {
    const mon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.8, 2.25, 0.14)), trackMat(new THREE.MeshBasicMaterial({ map: codeTex })));
    mon.position.set(40 + ox, 5.4 + (i === 1 ? 0.55 : 0), -25.2 + Math.abs(ox) * 0.28);
    mon.rotation.y = -ox * 0.08;
    root.add(mon);
  });

  const kbTex = trackTex(
    makeCanvasTexture(512, 192, (ctx, w, h) => {
      ctx.fillStyle = '#090F1A';
      ctx.fillRect(0, 0, w, h);
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 14; c++) {
          ctx.fillStyle = (r + c) % 7 === 0 ? '#78DCE8' : (r + c) % 5 === 0 ? '#FFE6A3' : '#1E2C3B';
          ctx.fillRect(20 + c * 34, 22 + r * 30, 26, 22);
        }
      }
    })
  );
  const kbMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(5.2, 0.22, 1.9)),
    trackMat(new THREE.MeshStandardMaterial({ map: kbTex, emissive: '#183440', emissiveMap: kbTex, emissiveIntensity: 0.55, roughness: 0.42 }))
  );
  kbMesh.position.set(40, 3.85, -21.8);
  kbMesh.rotation.x = 0.28;
  root.add(kbMesh);

  const techList = (config?.techStack ?? [
    { id: 'react', name: 'React', role: 'UI' },
    { id: 'ts', name: 'TS', role: 'Types' },
    { id: 'css', name: 'CSS3', role: 'Motion' },
    { id: 'js', name: 'JS', role: 'Core' },
    { id: 'vite', name: 'Vite', role: 'Build' },
    { id: 'git', name: 'Git', role: 'Ship' },
  ]).slice(0, 6);
  const techOrbitGroup = new THREE.Group();
  techOrbitGroup.position.set(40, 7.6, -22);
  techList.forEach((tech, i) => {
    const a = (i / techList.length) * Math.PI * 2;
    const tTex = trackTex(
      makeCanvasTexture(256, 128, (ctx, w, h) => {
        ctx.fillStyle = '#070E1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = i % 2 ? '#FFE6A3' : '#78DCE8';
        ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#E4F5FF';
        ctx.font = '700 38px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(tech.name, w / 2, 76);
      })
    );
    const tile = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 1.05, 0.14)), trackMat(new THREE.MeshBasicMaterial({ map: tTex })));
    tile.position.set(Math.cos(a) * 6.5, Math.sin(a * 2) * 0.9, Math.sin(a) * 6.5);
    tile.lookAt(0, 0, 0);
    techOrbitGroup.add(tile);
  });
  root.add(techOrbitGroup);

  interactables.push({
    id: 'workshop-console',
    label: 'The Workshop',
    prompt: 'Explore Skills & Services',
    x: 40,
    y: 3.4,
    z: -21.8,
    radius: 5.5,
    type: 'workshop',
    active: true,
  });

  // Easter Egg #1: Floating Backwards Clock
  const clockGroup = new THREE.Group();
  clockGroup.position.set(52.2, 6.8, -26.5);
  clockGroup.rotation.y = -0.78;
  const clockTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      ctx.fillStyle = '#070C17';
      ctx.beginPath();
      ctx.arc(cx, cy, 240, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFE6A3';
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.fillStyle = '#E4F5FF';
      ctx.font = '700 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      romans.forEach((rn, i) => {
        const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.fillText(rn, cx + Math.cos(ang) * 185, cy + Math.sin(ang) * 185);
      });
    })
  );
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.6, 36)), trackMat(new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }))));
  clockGroup.add(
    new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.65, 0.14, 12, 42)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#FFE6A3', emissive: '#6E5A36', emissiveIntensity: 0.3, metalness: 0.88, roughness: 0.28 }))
    )
  );
  const minuteHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 1.9, 0.06)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  minuteHand.geometry.translate(0, 0.8, 0);
  minuteHand.position.z = 0.08;
  const hourHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 1.25, 0.06)), runeMat);
  hourHand.geometry.translate(0, 0.5, 0);
  hourHand.position.z = 0.1;
  clockGroup.add(minuteHand, hourHand);
  root.add(clockGroup);

  interactables.push({
    id: 'backwards-clock',
    label: 'Chrono-Reverse Dial',
    prompt: 'Observe the backwards clock',
    x: 52.2,
    y: 4.5,
    z: -26.5,
    radius: 5.8,
    type: 'clock',
    active: true,
  });

  addIslandMesh(
    { id: 'workshop-spire', label: 'Clock Spire', subtitle: 'Floating Shard', x: 54.5, y: 4.8, z: -26.5, radius: 3.1, color: '#FFE6A3' },
    8,
    5.2
  );
  addSteppingStairs('br-workshop-spire', 49.5, 2.8, -24.5, 53.5, 4.9, -26, 2, 2.6);

  // -------------------------------------------------------------------------
  // 7. ISLAND 04 — THE WISHING WELL
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Send a Message to the Sky', x: 0, y: 1.5, z: -56, radius: 14, color: '#FFE6A3' },
    14,
    6.3
  );
  addSteppingStairs('br-origin-well', 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);

  const wellGroup = new THREE.Group();
  wellGroup.position.set(0, 1.85, -56);
  const wellBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(2.6, 2.95, 1.6, 16, 1, true)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#FFFFFF', map: rockTex.map, normalMap: rockTex.normalMap, roughness: 0.9, side: THREE.DoubleSide }))
  );
  wellBase.position.y = 0.8;
  const wellRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.65, 0.34, 10, 24)), stonePathMat);
  wellRim.rotation.x = Math.PI / 2;
  wellRim.position.y = 1.62;
  const wellWater = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.48, 28)), trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: 0.8 })));
  wellWater.rotation.x = -Math.PI / 2;
  wellWater.position.y = 1.48;
  wellGroup.add(wellBase, wellRim, wellWater);
  [-2.5, 2.5].forEach((px) => {
    const pil = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 3.8, 8)), stonePathMat);
    pil.position.set(px, 3.3, 0);
    wellGroup.add(pil);
  });
  const roof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(4.1, 2.1, 6)), darkMetalMat);
  roof.position.y = 5.6;
  const wellLight = new THREE.PointLight('#78DCE8', 2.4, 20, 1.5);
  wellLight.position.y = 2.6;
  wellGroup.add(roof, wellLight);
  root.add(wellGroup);

  colliders.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 });
  interactables.push({
    id: 'wishing-well',
    label: 'The Wishing Well',
    prompt: 'Leave a wish (Email / Brief)',
    x: 0,
    y: 2.8,
    z: -56,
    radius: 5.5,
    type: 'wishing-well',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 8. WATERFALL & HIDDEN GROTTO ISLAND (Easter Egg #4 + Fragment #3)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'waterfall-ledge', label: 'Misty Waterfall', subtitle: 'Something Hides Behind It', x: -24, y: 2.0, z: -48, radius: 9.2, color: '#78DCE8' },
    12,
    7.8
  );
  addSteppingStairs('br-origin-wf', -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3.0);

  const wfCurtain = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.8, 31)), waterfallMat);
  wfCurtain.position.set(-24, -1.8, -50.2);
  const wfCurtain2 = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(7.2, 31)), waterfallMat);
  wfCurtain2.position.set(-24, -1.8, -51.4);
  wfCurtain2.rotation.y = 0.25;
  const wfMist = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.32, depthWrite: false })));
  wfMist.position.set(-24, -12.5, -49.5);
  wfMist.scale.set(22, 16, 1);
  root.add(wfCurtain, wfCurtain2, wfMist);

  addIslandMesh(
    { id: 'hidden-grotto', label: 'Hidden Grotto', subtitle: 'Behind the Waterfall', x: -24, y: 2.1, z: -57.5, radius: 5.5, color: '#FFE6A3' },
    10,
    8.5
  );
  addSlab('wf-pass', -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, true, '#182530');
  const grottoLight = new THREE.PointLight('#FFE6A3', 2.0, 14);
  grottoLight.position.set(-24, 4.2, -57.5);
  root.add(grottoLight);

  // -------------------------------------------------------------------------
  // 9. ISLAND 05 — THE UNKNOWN & LOCKED 5-SOCKET IRIS GATE
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'unknown', label: 'The Unknown', subtitle: 'Sanctuary Behind the Mist', x: 0, y: 9.5, z: -108, radius: 17, color: '#8885C9' },
    20,
    9.2
  );
  addSteppingStairs('br-well-unknown', 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);

  const quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6;
    const t1 = (i + 0.85) / 6;
    const created = addSlab(
      `quantum-${i}`,
      -32 + 22 * t0,
      4.0 + 5.7 * t0,
      -37 - 58 * t0,
      -32 + 22 * t1,
      4.0 + 5.7 * t1,
      -37 - 58 * t1,
      3.0,
      false,
      '#2E3056'
    );
    quantumSteps.push({ ...created, visibleAlpha: 0 });
  }

  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 9.8, -108.5);
  const gateStoneMat = trackMat(new THREE.MeshStandardMaterial({ color: '#FFFFFF', map: rockTex.map, normalMap: rockTex.normalMap, roughness: 0.72, metalness: 0.35 }));
  const archL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.5, 9.2, 1.6)), gateStoneMat);
  archL.position.set(-3.6, 4.6, 0);
  const archR = archL.clone();
  archR.position.x = 3.6;
  const archTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.8, 1.85, 2.0)), gateStoneMat);
  archTop.position.set(0, 9.2, 0);
  const archTrimL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 8.6, 0.14)), runeMat);
  archTrimL.position.set(-2.85, 4.5, 0.82);
  const archTrimR = archTrimL.clone();
  archTrimR.position.x = 2.85;
  gateGroup.add(archL, archR, archTop, archTrimL, archTrimR);

  [-5.6, 5.6].forEach((bx) => {
    const bp = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.38, 0.56, 2.1, 8)), gateStoneMat);
    bp.position.set(bx, 1.05, 1.5);
    const orb = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.34, 0)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
    orb.position.set(bx, 2.55, 1.5);
    gateGroup.add(bp, orb);
  });

  const doorMat = trackMat(new THREE.MeshStandardMaterial({ color: '#101624', emissive: '#1D2944', emissiveIntensity: 0.35, roughness: 0.45, metalness: 0.65 }));
  const doorLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.85, 8.2, 0.55)), doorMat);
  doorLeft.position.set(-1.44, 4.1, 0);
  const doorRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.85, 8.2, 0.55)), doorMat);
  doorRight.position.set(1.44, 4.1, 0);
  gateGroup.add(doorLeft, doorRight);

  const doorSockets: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.38 + Math.PI * 0.5;
    const sock = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.4, 0)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#1C2836', emissive: '#78DCE8', emissiveIntensity: initialFragments.length > i ? 1.7 : 0.08, roughness: 0.2 }))
    );
    sock.position.set(Math.cos(a) * 3.8, 7.6 + Math.sin(a) * 2.1, 0.95);
    gateGroup.add(sock);
    doorSockets.push(sock);
  }
  const unknownGateLight = new THREE.PointLight('#8885C9', initiallyUnlocked ? 4.2 : 1.5, 30);
  unknownGateLight.position.set(0, 5.2, 3.2);
  gateGroup.add(unknownGateLight);
  root.add(gateGroup);

  const doorCollider: CylinderCollider = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  if (!initiallyUnlocked) colliders.push(doorCollider);

  interactables.push({
    id: 'unknown-door',
    label: 'The Locked Iris Gate',
    prompt: 'Inspect the 5-Socket Seal',
    x: 0,
    y: 11.2,
    z: -106.5,
    radius: 5.5,
    type: 'unknown-door',
    active: !initiallyUnlocked,
  });

  const sanctuaryGroup = new THREE.Group();
  sanctuaryGroup.position.set(0, 9.8, -118);
  const coreCrystal = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(1.75, 0)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#E4F5FF', emissive: '#FFE6A3', emissiveIntensity: 1.2, roughness: 0.1, metalness: 0.9 }))
  );
  coreCrystal.position.y = 3.8;
  const sRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.2, 0.08, 10, 48)), runeMat);
  sRing1.position.y = 3.8;
  const sRing2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(4.0, 0.06, 10, 48)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  sRing2.position.y = 3.8;
  sRing2.rotation.x = Math.PI * 0.4;
  sanctuaryGroup.add(coreCrystal, sRing1, sRing2);
  sanctuaryGroup.visible = initiallyUnlocked;
  root.add(sanctuaryGroup);

  interactables.push({
    id: 'sanctuary-core',
    label: 'Crown of the Lucid Mind',
    prompt: 'Awaken the Secret Sanctuary',
    x: 0,
    y: 11.4,
    z: -116,
    radius: 5.2,
    type: 'sanctuary-core',
    active: initiallyUnlocked,
  });

  // -------------------------------------------------------------------------
  // 10. FLOATING ASTRONAUT (Easter Egg #6 + Fragment #5)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'astronaut-ledge', label: 'Outer Drift Ledge', subtitle: 'Quiet Orbit', x: 46, y: 4.5, z: -2, radius: 5.2, color: '#78DCE8' },
    10,
    10.4
  );
  addSteppingStairs('br-workshop-astro', 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);

  const astroGroup = new THREE.Group();
  astroGroup.position.set(46.8, 7.6, -1.8);
  const suitMat = trackMat(new THREE.MeshStandardMaterial({ color: '#C9D8E6', roughness: 0.48, metalness: 0.25 }));
  const torso = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.55, 0.9, 6, 12)), suitMat);
  const helmet = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.52, 16, 14)), suitMat);
  helmet.position.y = 1.08;
  const visor = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.42, 20, 16)), trackMat(new THREE.MeshStandardMaterial({ color: '#081826', emissive: '#78DCE8', emissiveIntensity: 0.55, roughness: 0.08, metalness: 0.94 })));
  visor.position.set(0, 1.09, 0.28);
  visor.scale.set(0.95, 0.78, 0.82);
  const pack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.75, 0.95, 0.42)), darkMetalMat);
  pack.position.set(0, 0.15, -0.58);
  const legL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.18, 0.65, 5, 8)), suitMat);
  legL.position.set(-0.26, -0.95, 0.1);
  legL.rotation.x = 0.25;
  const legR = legL.clone();
  legR.position.x = 0.26;
  legR.rotation.x = -0.18;
  const armL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.15, 0.58, 5, 8)), suitMat);
  armL.position.set(-0.72, 0.28, 0.18);
  armL.rotation.z = 0.62;
  const armR = armL.clone();
  armR.position.x = 0.72;
  armR.rotation.z = -0.45;
  const tetherCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.32, 0.2, -0.75),
    new THREE.Vector3(-1.4, -0.4, -1.6),
    new THREE.Vector3(-2.6, 0.6, -2.5),
    new THREE.Vector3(-3.8, -0.2, -3.2),
  ]);
  const tetherMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(tetherCurve, 16, 0.04, 6, false)), trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: 0.62 })));
  astroGroup.add(torso, helmet, visor, pack, legL, legR, armL, armR, tetherMesh);
  root.add(astroGroup);

  interactables.push({
    id: 'floating-astronaut',
    label: 'The Drifting Astronaut',
    prompt: 'Listen to the radio signal',
    x: 46.8,
    y: 5.8,
    z: -1.8,
    radius: 5.2,
    type: 'astronaut',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 11. SHIFTING STANDALONE DOOR (Easter Egg #7)
  // -------------------------------------------------------------------------
  const doorSpots = [
    new THREE.Vector3(14.2, 0.35, 6.2),
    new THREE.Vector3(-15.5, 0.35, 7.4),
    new THREE.Vector3(31.0, 2.8, -14.5),
  ];
  const shiftingGroup = new THREE.Group();
  shiftingGroup.position.copy(doorSpots[0]);
  shiftingGroup.rotation.y = -0.85;
  const sdFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.35, 3.8, 0.26)), trackMat(new THREE.MeshStandardMaterial({ color: '#E4F5FF', emissive: '#FFE6A3', emissiveIntensity: 0.25, roughness: 0.45 })));
  sdFrame.position.y = 1.9;
  const sdPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.75, 3.3, 0.3)), trackMat(new THREE.MeshStandardMaterial({ color: '#0C1624', emissive: '#1E464D', emissiveIntensity: 0.45, roughness: 0.32 })));
  sdPanel.position.y = 1.85;
  shiftingGroup.add(sdFrame, sdPanel);
  root.add(shiftingGroup);

  const shiftingInteractable: Interactable = {
    id: 'shifting-door',
    label: 'The Restless Door',
    prompt: 'Step closer to the shifting door',
    x: doorSpots[0].x,
    y: doorSpots[0].y + 1.5,
    z: doorSpots[0].z,
    radius: 4.0,
    type: 'shifting-door',
    active: true,
  };
  interactables.push(shiftingInteractable);

  // -------------------------------------------------------------------------
  // 12. FIVE COLLECTIBLE IRIS FRAGMENTS
  // -------------------------------------------------------------------------
  const fragmentCoords = [
    { id: 'frag-origin', x: -3.2, y: 1.85, z: -3.8 },
    { id: 'frag-archive', x: -49, y: 9.2, z: -36.5 },
    { id: 'frag-waterfall', x: -24, y: 3.9, z: -57.5 },
    { id: 'frag-workshop', x: 54.5, y: 6.7, z: -26.5 },
    { id: 'frag-astronaut', x: 46, y: 6.3, z: -3.4 },
  ];
  const fragments = new Map<string, FragmentVisual>();
  fragmentCoords.forEach((fc) => {
    const collected = initialFragments.includes(fc.id);
    const fg = new THREE.Group();
    fg.position.set(fc.x, fc.y, fc.z);
    fg.visible = !collected;
    const gem = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.52, 1)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#E4F5FF', emissive: '#78DCE8', emissiveIntensity: 1.5, roughness: 0.08, metalness: 0.9 }))
    );
    gem.scale.set(0.75, 1.25, 0.75);
    const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.92, 0.04, 8, 32)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
    const sprite = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending })));
    sprite.scale.set(3.0, 3.0, 1);
    fg.add(gem, ring, sprite);
    root.add(fg);

    fragments.set(fc.id, { id: fc.id, group: fg, ring, baseY: fc.y, collected });
    interactables.push({
      id: fc.id,
      label: FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment',
      prompt: `Collect ${FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment'}`,
      x: fc.x,
      y: fc.y,
      z: fc.z,
      radius: 3.4,
      type: 'fragment',
      payload: { fragmentId: fc.id },
      active: !collected,
    });
  });

  // -------------------------------------------------------------------------
  // 13. SURREAL SKY DETAILS, WIND GRASS, DENSE BIOLUMINESCENT WILDFLOWERS & LIFE
  // -------------------------------------------------------------------------
  const floatingRocks: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2 + i * 0.4;
    const dist = 38 + Math.random() * 80;
    let rx = Math.cos(a) * dist;
    let rz = -34 + Math.sin(a) * dist;
    if (Math.abs(rx + 24) < 12 && rz > -62 && rz < -28) rx += 18;
    const ry = -6 + Math.random() * 34;
    const mesh = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.8 + Math.random() * 2.2, 0)), rockMat);
    mesh.position.set(rx, ry, rz);
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    root.add(mesh);
    floatingRocks.push({ mesh, baseY: ry, phase: Math.random() * 6.28 });
  }

  [
    { x: -56, y: 28, z: -74, r: 0.4 },
    { x: 58, y: 31, z: -84, r: -0.5 },
  ].forEach((u) => {
    const ug = new THREE.Group();
    ug.position.set(u.x, u.y, u.z);
    ug.rotation.set(Math.PI, u.r, 0.14);
    for (let p = -1; p <= 1; p += 2) {
      const col = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.4, 11, 1.4)), stonePathMat);
      col.position.set(p * 4.5, 5.5, 0);
      ug.add(col);
    }
    ug.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12.2, 2.2, 2.4)), stonePathMat));
    root.add(ug);
  });

  for (let i = 0; i < 12; i++) {
    const st = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.35, 1.35)), stonePathMat);
    st.position.set(22 + i * 1.4, 8.5 + i * 1.25, -48 - i * 1.35);
    st.rotation.y = 0.65;
    root.add(st);
  }

  // Dark emerald swaying wind grass bending beneath footsteps
  const totalGrass = quality === 'low' ? 1800 : quality === 'medium' ? 3800 : 6800;
  const bladeGeo = trackGeo(new THREE.PlaneGeometry(0.11, 0.56, 1, 3));
  bladeGeo.translate(0, 0.28, 0);
  const bp = bladeGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i);
    bp.setX(i, bp.getX(i) * (1 - (y / 0.56) * 0.85));
  }
  const seeds = new Float32Array(totalGrass);
  for (let i = 0; i < totalGrass; i++) seeds[i] = Math.random();
  bladeGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

  const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, totalGrass);
  let gi = 0;
  const grassTargets = islands.filter((isl) => ['origin', 'archive', 'workshop', 'wishing-well', 'unknown'].includes(isl.id));
  const perIsland = Math.floor(totalGrass / grassTargets.length);
  grassTargets.forEach((isl) => {
    for (let k = 0; k < perIsland && gi < totalGrass; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (isl.radius - 1.3);
      const gx = isl.x + Math.cos(a) * r;
      const gz = isl.z + Math.sin(a) * r;
      const norm = r / isl.radius;
      const gy = isl.y + Math.cos(norm * Math.PI * 0.5) * 0.35;
      dummy.position.set(gx, gy, gz);
      dummy.rotation.set(0, Math.random() * Math.PI, 0);
      const s = 0.72 + Math.random() * 0.78;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      grassInst.setMatrixAt(gi++, dummy.matrix);
    }
  });
  grassInst.count = gi;
  grassInst.instanceMatrix.needsUpdate = true;
  root.add(grassInst);

  // Dense delicate pinpoint bioluminescent wildflowers matching fallback-forest.jpg!
  // Uses soft radial additive point sprites (NO flat diamond squares!)
  const flowerCount = quality === 'low' ? 680 : quality === 'medium' ? 1400 : 2200;
  const flPositions = new Float32Array(flowerCount * 3);
  const flColors = new Float32Array(flowerCount * 3);
  const flSeeds = new Float32Array(flowerCount);
  const flSizes = new Float32Array(flowerCount);
  const flowerPalette = ['#E4F5FF', '#FFE6A3', '#78DCE8', '#8885C9'];
  let fi = 0;

  const pushFlower = (fx: number, fy: number, fz: number, colHex: string, sz: number) => {
    flPositions[fi * 3] = fx;
    flPositions[fi * 3 + 1] = fy;
    flPositions[fi * 3 + 2] = fz;
    cTmp.set(colHex);
    flColors[fi * 3] = cTmp.r;
    flColors[fi * 3 + 1] = cTmp.g;
    flColors[fi * 3 + 2] = cTmp.b;
    flSeeds[fi] = Math.random();
    flSizes[fi] = sz;
    fi++;
  };

  // Extra dense shimmering wildflower carpet along the spawn forest pathway
  const pathwayCount = Math.floor(flowerCount * 0.48);
  for (let k = 0; k < pathwayCount && fi < flowerCount; k++) {
    const z = 17.8 - Math.random() * 21.5;
    const spread = Math.random() < 0.62 ? 5.2 : 16;
    const x = (Math.random() - 0.5) * spread;
    const norm = Math.min(1, Math.hypot(x, z) / 22);
    const y = Math.cos(norm * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.24;
    pushFlower(x, y, z, flowerPalette[k % flowerPalette.length], 0.55 + Math.random() * 0.65);
  }

  grassTargets.forEach((isl) => {
    const remain = Math.floor((flowerCount - pathwayCount) / grassTargets.length);
    for (let k = 0; k < remain && fi < flowerCount; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.4 + Math.sqrt(Math.random()) * (isl.radius - 1.9);
      const norm = r / isl.radius;
      const y = isl.y + Math.cos(norm * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.22;
      pushFlower(
        isl.x + Math.cos(a) * r,
        y,
        isl.z + Math.sin(a) * r,
        flowerPalette[(k + fi) % flowerPalette.length],
        0.5 + Math.random() * 0.6
      );
    }
  });
  const flPointGeo = trackGeo(new THREE.BufferGeometry());
  flPointGeo.setAttribute('position', new THREE.BufferAttribute(flPositions.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aColor', new THREE.BufferAttribute(flColors.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aSeed', new THREE.BufferAttribute(flSeeds.subarray(0, fi), 1));
  flPointGeo.setAttribute('aSize', new THREE.BufferAttribute(flSizes.subarray(0, fi), 1));
  const flowerPoints = new THREE.Points(flPointGeo, flowerMat);
  root.add(flowerPoints);

  // Butterflies with REAL curved butterfly wing silhouettes (NO white sticky-note rectangles!)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.bezierCurveTo(0.06, 0.14, 0.24, 0.19, 0.26, 0.08);
  wingShape.bezierCurveTo(0.28, -0.01, 0.14, -0.03, 0.1, -0.04);
  wingShape.bezierCurveTo(0.2, -0.09, 0.16, -0.2, 0.06, -0.15);
  wingShape.bezierCurveTo(0.02, -0.12, 0.01, -0.06, 0, 0);
  const wingGeo = trackGeo(new THREE.ShapeGeometry(wingShape, 8));
  const butterflies: ButterflyInstance[] = [];
  const bCount = quality === 'low' ? 14 : 26;
  for (let i = 0; i < bCount; i++) {
    const isGuide = i === 0;
    const bg = new THREE.Group();
    const wMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: isGuide ? '#FFE6A3' : i % 2 ? '#78DCE8' : '#E4F5FF',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isGuide ? 0.94 : 0.72,
      })
    );
    const rw = new THREE.Mesh(wingGeo, wMat);
    const lw = new THREE.Mesh(wingGeo, wMat);
    lw.scale.x = -1;
    bg.add(lw, rw);
    if (isGuide) {
      const halo = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: goldGlowTex, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })));
      halo.scale.set(0.95, 0.95, 1);
      bg.add(halo);
      bg.scale.setScalar(1.22);
    }
    const origin = isGuide
      ? new THREE.Vector3(0.35, 2.0, 12.2)
      : i > bCount * 0.65
        ? new THREE.Vector3((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14)
        : new THREE.Vector3((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    bg.position.copy(origin);
    root.add(bg);
    butterflies.push({
      group: bg,
      leftWing: lw,
      rightWing: rw,
      origin,
      pos: origin.clone(),
      scatterVel: new THREE.Vector3(),
      phase: Math.random() * 6.28,
      speed: 0.36 + Math.random() * 0.45,
      radius: 1.8 + Math.random() * 3.8,
      isGuide,
    });
  }

  // Reactive fireflies (gather gently around player when standing still!)
  const fireflyCount = quality === 'low' ? 150 : quality === 'medium' ? 280 : 420;
  const ffPos = new Float32Array(fireflyCount * 3);
  const ffHome = new Float32Array(fireflyCount * 3);
  const ffCol = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    const x = (Math.random() - 0.5) * 110;
    const y = 0.8 + Math.random() * 14;
    const z = -34 + (Math.random() - 0.5) * 120;
    ffPos[i * 3] = ffHome[i * 3] = x;
    ffPos[i * 3 + 1] = ffHome[i * 3 + 1] = y;
    ffPos[i * 3 + 2] = ffHome[i * 3 + 2] = z;
    const c = i % 3 === 0 ? new THREE.Color('#FFE6A3') : i % 2 === 0 ? new THREE.Color('#78DCE8') : new THREE.Color('#E4F5FF');
    ffCol[i * 3] = c.r;
    ffCol[i * 3 + 1] = c.g;
    ffCol[i * 3 + 2] = c.b;
  }
  const ffGeo = trackGeo(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  ffGeo.setAttribute('color', new THREE.BufferAttribute(ffCol, 3));
  const fireflies = new THREE.Points(
    ffGeo,
    trackMat(new THREE.PointsMaterial({ size: 0.52, map: goldGlowTex, vertexColors: true, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending }))
  );
  root.add(fireflies);

  // Wish Stars soaring skyward
  const wishOrbs: WishStarOrb[] = [];
  const launchWishStar = (wishCount = 1) => {
    for (let k = 0; k < Math.min(3, Math.max(1, wishCount)); k++) {
      const orb = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.42, 0)),
        trackMat(new THREE.MeshBasicMaterial({ color: k % 2 ? '#FFE6A3' : '#E4F5FF' }))
      );
      const start = new THREE.Vector3(0, 3.6, -56);
      const target = new THREE.Vector3((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      orb.position.copy(start);
      root.add(orb);
      wishOrbs.push({ mesh: orb, startPos: start, targetPos: target, progress: -k * 0.12, settled: false });
    }
  };

  let doorUnlockProgress = initiallyUnlocked ? 1 : 0;
  let doorOpening = false;
  let doorSpotIdx = 0;
  let rippleCursor = 0;
  let lastWorldTime = 0;
  let currentFragRatio = initialFragments.length / 5;
  let fragmentPulse = 0;
  let guideProgress = 0;

  const setFragmentRatio = (ratio: number) => {
    currentFragRatio = Math.max(0, Math.min(1, ratio));
    skyMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetHalo.material.opacity = 0.16 + currentFragRatio * 0.18;
  };
  setFragmentRatio(currentFragRatio);

  const setFragmentCollected = (id: string) => {
    const f = fragments.get(id);
    if (f) {
      f.collected = true;
      f.group.visible = false;
    }
    const inter = interactables.find((it) => it.id === id);
    if (inter) inter.active = false;

    const total = Array.from(fragments.values()).filter((v) => v.collected).length;
    setFragmentRatio(total / 5);
    fragmentPulse = 1.0;
    doorSockets.forEach((sock, idx) => {
      const sm = sock.material as THREE.MeshStandardMaterial;
      sm.emissiveIntensity = idx < total ? 2.0 : 0.08;
      sm.color.set(idx < total ? '#78DCE8' : '#1C2836');
    });
  };

  const triggerRipple = (x: number, z: number, intensity = 1.0) => {
    const arr = oceanMat.uniforms.uRipples.value as THREE.Vector4[];
    arr[rippleCursor].set(x, z, lastWorldTime, intensity);
    rippleCursor = (rippleCursor + 1) % arr.length;
  };

  const setWakeProgress = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    skyMat.uniforms.uDesaturate.value = clamped;
    planetMat.uniforms.uDesaturate.value = clamped;
    oceanMat.uniforms.uDesaturate.value = clamped;
    grassMat.uniforms.uDesaturate.value = clamped;
    waterfallMat.uniforms.uDesaturate.value = clamped;
    flowerMat.uniforms.uDesaturate.value = clamped;
    flowerMat.uniforms.uCollapse.value = clamped;

    const sAttr = starGeo.attributes.position as THREE.BufferAttribute;
    const ease = clamped * clamped;
    for (let i = 0; i < starCount; i++) {
      sAttr.setXYZ(
        i,
        starBasePos[i * 3] * (1 - ease),
        starBasePos[i * 3 + 1] + (14 - starBasePos[i * 3 + 1]) * ease,
        starBasePos[i * 3 + 2] + (-45 - starBasePos[i * 3 + 2]) * ease
      );
    }
    sAttr.needsUpdate = true;
  };

  const unlockUnknownDoor = (animate = true) => {
    doorOpening = true;
    sanctuaryGroup.visible = true;
    const cIdx = colliders.indexOf(doorCollider);
    if (cIdx >= 0) colliders.splice(cIdx, 1);
    const dInt = interactables.find((i) => i.id === 'unknown-door');
    if (dInt) dInt.active = false;
    const sInt = interactables.find((i) => i.id === 'sanctuary-core');
    if (sInt) sInt.active = true;
    if (!animate) {
      doorUnlockProgress = 1;
      doorLeft.visible = false;
      doorRight.visible = false;
    }
    unknownGateLight.intensity = 4.6;
    unknownGateLight.color.set('#FFE6A3');
  };

  const shiftingDoorState = { group: shiftingGroup, interactable: shiftingInteractable, spotIdx: 0, cooldown: 0 };
  const forwardVec = new THREE.Vector3();
  const toVec = new THREE.Vector3();

  const update = (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds = 0) => {
    lastWorldTime = t;
    skyMat.uniforms.uTime.value = t;
    oceanMat.uniforms.uTime.value = t;
    waterfallMat.uniforms.uTime.value = t;
    grassMat.uniforms.uTime.value = t;
    grassMat.uniforms.uPlayerPos.value.copy(playerPos);
    flowerMat.uniforms.uTime.value = t;
    flowerMat.uniforms.uPlayerPos.value.copy(playerPos);

    // Fragment collection environmental ripple
    if (fragmentPulse > 0) {
      fragmentPulse = Math.max(0, fragmentPulse - dt * 0.55);
      treeLight.intensity = 2.4 + fragmentPulse * 3.8;
      moonLight.intensity = 1.55 + fragmentPulse * 0.85;
    } else {
      treeLight.intensity = 2.4 + Math.sin(t * 0.8) * 0.25;
      moonLight.intensity = 1.55 + currentFragRatio * 0.35;
    }

    starField.rotation.y = t * 0.006;
    constLineMat.opacity = 0.2 + Math.sin(t * 0.7) * 0.12;

    // Periodic Eye Constellation softly materializing in the night sky
    const eyeConstCycle = Math.max(0, Math.sin(t * 0.11 - 1.2) - 0.55) / 0.45;
    eyeConstMat.opacity = eyeConstCycle * 0.38;

    // Distant giant sky eye slowly opening behind clouds & tracking visitor
    const giantOpen = Math.max(0, Math.sin(t * 0.14) - 0.28) / 0.72;
    scleraMat.opacity = 0.04 + giantOpen * 0.18;
    giantIrisMat.opacity = 0.08 + giantOpen * 0.34;
    giantEyeGroup.lookAt(playerPos.x, Math.max(4, playerPos.y), playerPos.z);

    // Clouds drifting slowly
    for (const c of clouds) {
      c.sprite.position.x = c.baseX + Math.sin(t * 0.036 * c.speed + c.phase) * 14;
    }

    // Shooting stars
    for (const s of shootingStars) {
      s.delay -= dt;
      if (s.delay <= 0 && s.timer < 0) {
        s.timer = 1.5;
        s.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35);
      }
      if (s.timer >= 0) {
        s.timer -= dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        const m = s.mesh.material as THREE.MeshBasicMaterial;
        m.opacity = Math.sin((s.timer / 1.5) * Math.PI) * 0.85;
        if (s.timer < 0) {
          m.opacity = 0;
          s.delay = 7 + Math.random() * 11;
        }
      }
    }

    for (const fr of floatingRocks) {
      fr.mesh.position.y = fr.baseY + Math.sin(t * 0.48 + fr.phase) * 0.65;
      fr.mesh.rotation.y += dt * 0.05;
    }

    techOrbitGroup.rotation.y = t * 0.2;
    minuteHand.rotation.z = t * 0.65;
    hourHand.rotation.z = t * 0.08;

    astroGroup.position.y = 7.6 + Math.sin(t * 0.72) * 0.6;
    astroGroup.rotation.z = Math.sin(t * 0.4) * 0.14;
    astroGroup.rotation.y = -0.85 + Math.sin(t * 0.24) * 0.42;

    if (sanctuaryGroup.visible) {
      coreCrystal.rotation.y = t * 0.85;
      coreCrystal.position.y = 3.8 + Math.sin(t * 1.4) * 0.35;
      sRing1.rotation.z = t * 0.6;
      sRing2.rotation.y = -t * 0.5;
    }

    fragments.forEach((f, idx) => {
      if (f.collected) return;
      f.group.position.y = f.baseY + Math.sin(t * 2.0 + idx.length) * 0.25;
      f.group.rotation.y = t * 1.1;
      f.ring.rotation.x = t * 1.5;
    });

    // Butterflies: guiding butterfly gently leads player from spawn -> Ancient Tree;
    // ambient butterflies scatter outward when the player approaches!
    for (const b of butterflies) {
      if (b.isGuide) {
        guideProgress = Math.min(1, guideProgress + dt * 0.08);
        const gz = 12.2 - guideProgress * 10.6;
        const gx = Math.sin(t * 1.15) * 1.15 * (1 - guideProgress * 0.5);
        const gy = 1.9 + Math.sin(t * 2.6) * 0.45 + guideProgress * 1.1;
        if (guideProgress >= 1) {
          b.pos.set(Math.cos(t * 0.85) * 3.8, 3.2 + Math.sin(t * 1.6) * 0.6, -2.5 + Math.sin(t * 0.85) * 3.8);
        } else {
          b.pos.lerp(new THREE.Vector3(gx, gy, gz), Math.min(1, dt * 3));
        }
        b.group.position.copy(b.pos);
        b.group.rotation.y = Math.atan2(playerPos.x - b.pos.x, playerPos.z - b.pos.z) + Math.PI;
      } else {
        const a = t * b.speed + b.phase;
        const homeX = b.origin.x + Math.cos(a) * b.radius;
        const homeY = b.origin.y + Math.sin(a * 1.8) * 0.7;
        const homeZ = b.origin.z + Math.sin(a * 0.7) * b.radius;

        const dx = b.pos.x - playerPos.x;
        const dz = b.pos.z - playerPos.z;
        const pd = Math.hypot(dx, dz);
        if (pd < 4.2 && pd > 0.05) {
          const flee = (1 - pd / 4.2) * 14 * dt;
          b.scatterVel.x += (dx / pd) * flee;
          b.scatterVel.z += (dz / pd) * flee;
          b.scatterVel.y += 4.2 * dt;
        }
        b.scatterVel.multiplyScalar(Math.pow(0.25, dt));
        b.pos.x += (homeX - b.pos.x) * Math.min(1, dt * 1.6) + b.scatterVel.x * dt;
        b.pos.y += (homeY - b.pos.y) * Math.min(1, dt * 1.6) + b.scatterVel.y * dt;
        b.pos.z += (homeZ - b.pos.z) * Math.min(1, dt * 1.6) + b.scatterVel.z * dt;
        b.group.position.copy(b.pos);
        b.group.rotation.y = -a;
      }
      const flap = Math.sin(t * 15 + b.phase) * 0.95;
      b.leftWing.rotation.y = flap;
      b.rightWing.rotation.y = -flap;
    }

    // Reactive fireflies: drift gently toward player when standing still!
    const fAttr = ffGeo.attributes.position as THREE.BufferAttribute;
    const gather = Math.max(0, Math.min(1, (stillSeconds - 1.2) / 3.5));
    const maxGather = Math.min(28, fireflyCount);
    for (let i = 0; i < fireflyCount; i++) {
      const ix = i * 3;
      if (i < maxGather && gather > 0.01) {
        const ang = t * 0.55 + i * 2.39;
        const rad = 2.0 + (i % 5) * 0.65;
        const tx = playerPos.x + Math.cos(ang) * rad;
        const ty = playerPos.y + 1.1 + Math.sin(t * 1.4 + i) * 0.85;
        const tz = playerPos.z + Math.sin(ang) * rad;
        fAttr.setXYZ(
          i,
          fAttr.getX(i) + (tx - fAttr.getX(i)) * dt * 1.5 * gather,
          fAttr.getY(i) + (ty - fAttr.getY(i)) * dt * 1.5 * gather,
          fAttr.getZ(i) + (tz - fAttr.getZ(i)) * dt * 1.5 * gather
        );
      } else {
        const hx = ffHome[ix] + Math.sin(t * 0.25 + i) * 1.6;
        const hy = ffHome[ix + 1] + Math.sin(t * 0.4 + i * 1.7) * 0.7;
        const hz = ffHome[ix + 2] + Math.cos(t * 0.22 + i * 0.9) * 1.6;
        fAttr.setXYZ(
          i,
          fAttr.getX(i) + (hx - fAttr.getX(i)) * dt * 0.6,
          fAttr.getY(i) + (hy - fAttr.getY(i)) * dt * 0.6,
          fAttr.getZ(i) + (hz - fAttr.getZ(i)) * dt * 0.6
        );
      }
    }
    fAttr.needsUpdate = true;

    treeFairyPoints.rotation.y = t * 0.025;

    forwardVec.set(-Math.sin(playerYaw), 0, -Math.cos(playerYaw)).normalize();

    for (const qs of quantumSteps) {
      toVec.set(qs.slab.cx - playerPos.x, 0, qs.slab.cz - playerPos.z).normalize();
      const lookingAt = forwardVec.dot(toVec);
      const dist = Math.hypot(qs.slab.cx - playerPos.x, qs.slab.cz - playerPos.z);
      const shouldShow = lookingAt < 0.35 || dist < 10;
      const targetA = shouldShow ? 1 : 0;
      qs.visibleAlpha += (targetA - qs.visibleAlpha) * Math.min(1, dt * 4.5);
      qs.slab.active = qs.visibleAlpha > 0.3;
      const mat = qs.mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = qs.visibleAlpha;
      mat.transparent = qs.visibleAlpha < 0.99;
      qs.mesh.visible = qs.visibleAlpha > 0.03;
    }

    shiftingDoorState.cooldown = Math.max(0, shiftingDoorState.cooldown - dt);
    toVec.set(shiftingGroup.position.x - playerPos.x, 0, shiftingGroup.position.z - playerPos.z);
    const doorDist = toVec.length();
    if (doorDist > 1) {
      toVec.divideScalar(doorDist);
      if (forwardVec.dot(toVec) < -0.35 && shiftingDoorState.cooldown <= 0 && doorDist < 42) {
        doorSpotIdx = (doorSpotIdx + 1) % doorSpots.length;
        shiftingGroup.position.copy(doorSpots[doorSpotIdx]);
        shiftingInteractable.x = doorSpots[doorSpotIdx].x;
        shiftingInteractable.y = doorSpots[doorSpotIdx].y + 1.5;
        shiftingInteractable.z = doorSpots[doorSpotIdx].z;
        shiftingDoorState.spotIdx = doorSpotIdx;
        shiftingDoorState.cooldown = 8;
      }
    }

    if (doorOpening && doorUnlockProgress < 1) {
      doorUnlockProgress = Math.min(1, doorUnlockProgress + dt * 0.42);
      const ease = 1 - Math.pow(1 - doorUnlockProgress, 3);
      doorLeft.position.x = -1.44 - ease * 3.1;
      doorRight.position.x = 1.44 + ease * 3.1;
      if (doorUnlockProgress >= 1) {
        doorLeft.visible = false;
        doorRight.visible = false;
      }
    }

    for (const w of wishOrbs) {
      if (w.settled) {
        w.mesh.scale.setScalar(0.7 + Math.sin(t * 2.5 + w.targetPos.x) * 0.25);
        continue;
      }
      w.progress += dt * 0.24;
      if (w.progress < 0) continue;
      const p = Math.min(1, w.progress);
      const ease = 1 - Math.pow(1 - p, 2.2);
      w.mesh.position.lerpVectors(w.startPos, w.targetPos, ease);
      w.mesh.position.x += Math.sin(p * Math.PI * 3) * (1 - p) * 2.8;
      if (p >= 1) w.settled = true;
    }
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return {
    root,
    islands,
    slabs,
    colliders,
    interactables,
    grassMat,
    skyMat,
    oceanMat,
    waterfallMat,
    flowerMat,
    fragments,
    doorSockets,
    doorLeft,
    doorRight,
    sanctuaryGroup,
    quantumSteps,
    shiftingDoor: shiftingDoorState,
    unknownGateLight,
    update,
    setFragmentCollected,
    setFragmentRatio,
    triggerRipple,
    setWakeProgress,
    unlockUnknownDoor,
    launchWishStar,
    dispose,
  };
}
