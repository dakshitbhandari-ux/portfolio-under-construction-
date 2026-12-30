import * as THREE from 'three';
import {
  createAuroraMaterial,
  createBarkTextures,
  createButterflyWingTexture,
  createCodeTexture,
  createCrescentPlanetMaterial,
  createDreamSkyMaterial,
  createFlagstoneTextures,
  createFlowerMaterial,
  createFoliageSprayTexture,
  createGlowSpriteTexture,
  createGodRayMaterial,
  createGrassMaterial,
  createGroundTextures,
  createIrisVortexMaterial,
  createOceanMaterial,
  createOriginPortalMaterial,
  createRegolithTextures,
  createRockTextures,
  createSplashPoolMaterial,
  createStoneTextures,
  createWaterfallMaterial,
} from './shaders';
import { ATMOSPHERE_PRESETS, FRAGMENT_SPECS, ISLAND_POS } from './constants';
import { createLumi, type LumiHandles } from './lumi';
import type {
  AtmosphereId,
  CylinderCollider,
  DreamEventId,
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
  lumi: LumiHandles;
  benchWorldPos: THREE.Vector3;
  applyAtmosphere: (id: AtmosphereId) => void;
  setParallelMode: (otherSide: boolean, collectedEchoes?: string[]) => void;
  setEchoCollected: (id: string) => void;
  applyUnknownRestoration: (fragCount: number) => void;
  setEventState: (id: DreamEventId | null, progress: number) => void;
  setDreamVision: (on: boolean) => void;
  pulseGravity: (playerPos: THREE.Vector3, active: boolean) => void;
  update: (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds?: number, timeScale?: number) => void;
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

/**
 * Smoothly tapered TubeGeometry along any CatmullRom spline (kills blunt pipe-joint tree seams!)
 */
function createTaperedTube(
  curve: THREE.CatmullRomCurve3,
  tubularSegments: number,
  rStart: number,
  rEnd: number,
  radialSegments = 10
): THREE.BufferGeometry {
  const geo = new THREE.TubeGeometry(curve, tubularSegments, 1.0, radialSegments, false);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const cPt = new THREE.Vector3();
  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const rad = rStart + (rEnd - rStart) * Math.pow(t, 0.85) + (t < 0.14 ? (1 - t / 0.14) * rStart * 0.35 : 0);
    curve.getPointAt(t, cPt);
    for (let j = 0; j <= radialSegments; j++) {
      const idx = i * (radialSegments + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(cPt).normalize().multiplyScalar(rad).add(cPt);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function createIslandGeometry(radius: number, seed: number): THREE.BufferGeometry {
  const topGeo = new THREE.CylinderGeometry(radius, radius * 0.85, 1.5, 48, 3);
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
      Math.cos(angle * 9 - seed * 1.4) * 0.036 +
      Math.sin(angle * 13 + seed * 0.7) * 0.016;
    if (dist > 0.2) {
      pos.setX(i, x * (1 + ripple));
      pos.setZ(i, z * (1 + ripple));
    }
    if (y > -0.1) {
      const norm = Math.min(1, dist / radius);
      pos.setY(i, Math.cos(norm * Math.PI * 0.5) * 0.35 + Math.sin(x * 0.2 + z * 0.16 + seed) * 0.05 * norm);
    }
  }
  topGeo.computeVertexNormals();
  return topGeo;
}

function createUndersideGeometry(radius: number, depth: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(radius * 0.88, depth, 32, 8);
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
      (Math.sin(a * 4 + y * 0.3 + seed) * 0.2 +
        Math.cos(a * 7 - y * 0.26 + seed * 2.1) * 0.1 +
        Math.sin(a * 11 + seed) * 0.04) *
      (1 - t * 0.58);
    pos.setX(i, x * (1 + crag));
    pos.setZ(i, z * (1 + crag));
    pos.setY(i, y + Math.sin(t * Math.PI * 4 + seed) * 0.42 * (1 - t));
  }
  geo.computeVertexNormals();
  return geo;
}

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

function createSculptedRockGeometry(r: number, seed: number, detail = 3): THREE.BufferGeometry {
  const segW = detail >= 3 ? 24 : 16;
  const segH = detail >= 3 ? 18 : 12;
  const geo = new THREE.SphereGeometry(r, segW, segH);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const d = 1 + Math.sin(x * 1.4 + seed) * 0.14 + Math.cos(y * 1.8 - seed) * 0.1 + Math.sin(z * 1.5 + seed * 2) * 0.12;
    pos.setXYZ(i, x * d, y * d * 0.8, z * d);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Genuine beveled extruded toothed brass clockwork gear (kills hollow octagonal donuts!)
 */
function createToothedGearGeometry(outerR: number, teeth: number, holeR: number, depth = 0.06): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const rootR = outerR * 0.8;
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.82;
    const p0x = Math.cos(a0) * rootR; const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y); else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2 });
  geo.center();
  return geo;
}

function buildSculptedBicycle(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T
): THREE.Group {
  const bike = new THREE.Group();
  const frameMat = trackMat(new THREE.MeshStandardMaterial({ color: '#4E6275', emissive: '#0E2428', emissiveIntensity: 0.35, roughness: 0.26, metalness: 0.86 }));
  const chromeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#DCE9F2', emissive: '#162832', emissiveIntensity: 0.22, roughness: 0.16, metalness: 0.96 }));
  const tireMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1B2229', roughness: 0.86, metalness: 0.08 }));
  const saddleMat = trackMat(new THREE.MeshStandardMaterial({ color: '#5A3A28', roughness: 0.8 }));

  const wheelGeo = trackGeo(new THREE.TorusGeometry(0.42, 0.038, 12, 36));
  const rimGeo = trackGeo(new THREE.TorusGeometry(0.382, 0.016, 10, 36));
  const hubGeo = trackGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 10));
  hubGeo.rotateX(Math.PI / 2);

  [-0.58, 0.58].forEach((wx) => {
    const wg = new THREE.Group();
    wg.position.set(wx, 0.42, 0);
    wg.add(new THREE.Mesh(wheelGeo, tireMat));
    wg.add(new THREE.Mesh(rimGeo, chromeMat));
    wg.add(new THREE.Mesh(hubGeo, chromeMat));
    for (let s = 0; s < 8; s++) {
      const sp = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.76, 5)), chromeMat);
      sp.rotation.z = (s / 8) * Math.PI;
      wg.add(sp);
    }
    bike.add(wg);
  });

  const addTube = (a: THREE.Vector3, b: THREE.Vector3, rad = 0.025, mat = frameMat) => {
    bike.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 2, rad, 8, false)), mat));
  };

  const rearHub = new THREE.Vector3(-0.58, 0.42, 0);
  const frontHub = new THREE.Vector3(0.58, 0.42, 0);
  const bb = new THREE.Vector3(-0.1, 0.34, 0);
  const seatTop = new THREE.Vector3(-0.26, 0.94, 0);
  const headTop = new THREE.Vector3(0.38, 0.96, 0);
  const headBot = new THREE.Vector3(0.43, 0.82, 0);

  addTube(rearHub, bb, 0.02); addTube(rearHub, seatTop, 0.018); addTube(bb, seatTop, 0.026);
  addTube(bb, headBot, 0.028); addTube(seatTop, headTop, 0.024); addTube(headBot, headTop, 0.028);
  addTube(headBot, frontHub, 0.02, chromeMat);
  const stemTop = new THREE.Vector3(0.41, 1.12, 0);
  addTube(headTop, stemTop, 0.02, chromeMat);
  const barCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.35, 1.11, -0.26), new THREE.Vector3(0.42, 1.13, -0.14),
    stemTop, new THREE.Vector3(0.42, 1.13, 0.14), new THREE.Vector3(0.35, 1.11, 0.26),
  ]);
  bike.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(barCurve, 14, 0.018, 8, false)), chromeMat));
  addTube(seatTop, new THREE.Vector3(-0.29, 1.06, 0), 0.018, chromeMat);
  const saddle = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.048, 0.13)), saddleMat);
  saddle.position.set(-0.31, 1.07, 0); bike.add(saddle);

  const lamp = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.056, 12, 10)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  lamp.position.set(0.48, 0.99, 0); bike.add(lamp);
  return bike;
}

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
  const palette = ['#194E3E', '#266D57', '#388570', '#63A896'];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.65) * spreadR;
    const y = centerY + Math.cos((r / Math.max(0.1, spreadR)) * Math.PI * 0.5) * spreadY + (Math.random() - 0.5) * 1.8;
    d.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    d.rotation.set((Math.random() - 0.5) * 1.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.75);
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
    new THREE.Vector3(Math.sin(seed) * 0.44, height * 0.34, Math.cos(seed) * 0.3),
    new THREE.Vector3(-Math.cos(seed) * 0.46, height * 0.68, Math.sin(seed * 2) * 0.34),
    new THREE.Vector3(Math.sin(seed * 1.4) * 0.22, height * 0.9, -Math.cos(seed) * 0.16),
  ]);
  g.add(new THREE.Mesh(trackGeo(createTaperedTube(curve, 16, 0.46, 0.15, 10)), barkMat));

  // Tapered organic flared root buttresses blending softly into ground!
  for (let r = 0; r < 5; r++) {
    const a = (r / 5) * Math.PI * 2 + seed;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.08, 1.0, Math.sin(a) * 0.08),
      new THREE.Vector3(Math.cos(a) * 0.62, 0.28, Math.sin(a) * 0.62),
      new THREE.Vector3(Math.cos(a) * 1.38, -0.18, Math.sin(a) * 1.38),
    ]);
    g.add(new THREE.Mesh(trackGeo(createTaperedTube(rc, 8, 0.22, 0.04, 7)), barkMat));
  }
  for (let b = 0; b < 4; b++) {
    const a = (b / 4) * Math.PI * 2 + seed * 1.3;
    const tip = new THREE.Vector3(Math.cos(a) * (1.85 + (b % 2) * 0.6), height * (0.82 + (b % 2) * 0.08), Math.sin(a) * (1.85 + (b % 2) * 0.5));
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.sin(seed) * 0.1, height * 0.62, Math.cos(seed) * 0.08),
      tip.clone().multiplyScalar(0.55).setY(height * 0.77),
      tip,
    ]);
    g.add(new THREE.Mesh(trackGeo(createTaperedTube(bc, 8, 0.16, 0.03, 7)), barkMat));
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

  // Distinct Biome PBR Texture Sets (zero universal quilted wave tile!)
  const barkTex = createBarkTextures();
  const rockTex = createRockTextures();
  const stoneTex = createStoneTextures();
  const flagstoneTex = createFlagstoneTextures();
  const groundTex = createGroundTextures();
  const regolithTex = createRegolithTextures();
  [barkTex, rockTex, stoneTex, flagstoneTex, groundTex, regolithTex].forEach((set) => {
    trackTex(set.map); trackTex(set.normalMap); trackTex(set.roughnessMap);
  });

  const foliageTex = trackTex(createFoliageSprayTexture());
  const wingTex = trackTex(createButterflyWingTexture());
  const glowTex = trackTex(createGlowSpriteTexture('#E4F5FF', 'rgba(120,220,232,0)'));
  const goldGlowTex = trackTex(createGlowSpriteTexture('#FFE6A3', 'rgba(255,230,163,0)'));
  const cyanGlowTex = trackTex(createGlowSpriteTexture('#78DCE8', 'rgba(120,220,232,0)'));
  const jadeGlowTex = trackTex(createGlowSpriteTexture('#3DE0A8', 'rgba(61,224,168,0)'));
  const shadowTex = trackTex(
    makeCanvasTexture(128, 128, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(2, 5, 8, 0.72)');
      g.addColorStop(0.55, 'rgba(2, 5, 8, 0.34)');
      g.addColorStop(1, 'rgba(2, 5, 8, 0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    })
  );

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
  const originPortalMat = trackMat(createOriginPortalMaterial());
  const auroraMat = trackMat(createAuroraMaterial());

  const rockMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#D2DCE4', map: rockTex.map, normalMap: rockTex.normalMap, normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: rockTex.roughnessMap, roughness: 0.78, metalness: 0.04, flatShading: false,
  }));
  const mossTopMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#95B5A9', map: groundTex.map, normalMap: groundTex.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
    roughnessMap: groundTex.roughnessMap, roughness: 0.98, metalness: 0.0,
  }));
  const regolithMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#CBD4DF', map: regolithTex.map, normalMap: regolithTex.normalMap, normalScale: new THREE.Vector2(0.55, 0.55),
    roughnessMap: regolithTex.roughnessMap, roughness: 0.95, metalness: 0.0,
  }));
  const barkMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#B5B0A4', emissive: '#10241E', emissiveIntensity: 0.22,
    map: barkTex.map, normalMap: barkTex.normalMap, normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: barkTex.roughnessMap, roughness: 0.94, metalness: 0.02,
  }));
  const leafCardGeo = trackGeo(new THREE.PlaneGeometry(3.4, 3.0));
  const leafCardMat = trackMat(new THREE.MeshStandardMaterial({
    map: foliageTex, alphaTest: 0.28, side: THREE.DoubleSide,
    emissive: '#143D30', emissiveIntensity: 0.42, roughness: 0.88, metalness: 0.0,
  }));
  const flagstoneMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#CBD6DF', map: flagstoneTex.map, normalMap: flagstoneTex.normalMap, normalScale: new THREE.Vector2(0.24, 0.24),
    roughnessMap: flagstoneTex.roughnessMap, roughness: 0.92, metalness: 0.04,
  }));
  const ashlarMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#CCD6DF', map: stoneTex.map, normalMap: stoneTex.normalMap, normalScale: new THREE.Vector2(0.42, 0.42),
    roughnessMap: stoneTex.roughnessMap, roughness: 0.88, metalness: 0.05,
  }));
  const darkMetalMat = trackMat(new THREE.MeshStandardMaterial({ color: '#293542', roughness: 0.32, metalness: 0.86 }));
  const timberMat = trackMat(new THREE.MeshStandardMaterial({ color: '#3E3228', roughness: 0.9, metalness: 0.04 }));
  const goldTrimMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#EBD395', emissive: '#62502A', emissiveIntensity: 0.28, roughness: 0.26, metalness: 0.92,
  }));
  const runeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#78DCE8', emissive: '#78DCE8', emissiveIntensity: 1.05, roughness: 0.22 }));

  const addContactShadow = (x: number, y: number, z: number, rx: number, rz = rx, opacity = 0.65) => {
    const sh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(rx * 2, rz * 2)),
      trackMat(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity, depthWrite: false }))
    );
    sh.rotation.x = -Math.PI / 2; sh.position.set(x, y + 0.04, z);
    root.add(sh);
  };

  // -------------------------------------------------------------------------
  // 1. Calibrated Twilight Lighting Rig
  // -------------------------------------------------------------------------
  root.add(new THREE.HemisphereLight('#8DC7E2', '#1B4638', 1.18));

  const moonLight = new THREE.DirectionalLight('#D2EEFF', 1.95);
  moonLight.position.set(42, 68, -110);
  if (quality === 'high') {
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(2048, 2048);
    moonLight.shadow.camera.near = 20; moonLight.shadow.camera.far = 260;
    moonLight.shadow.camera.left = -80; moonLight.shadow.camera.right = 80;
    moonLight.shadow.camera.top = 80; moonLight.shadow.camera.bottom = -80;
    moonLight.shadow.bias = -0.0005; moonLight.shadow.normalBias = 0.04;
  }
  root.add(moonLight);

  const frontFill = new THREE.DirectionalLight('#84C2D4', 0.56);
  frontFill.position.set(-28, 32, 80);
  root.add(frontFill);

  // -------------------------------------------------------------------------
  // 2. Nebula Sky Dome, Crescent Planet, Stars, Constellations & Giant Eye
  // -------------------------------------------------------------------------
  root.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(360, 48, 32)), skyMat));

  const planetMesh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(36, 48, 36)), planetMat);
  planetMesh.position.copy(moonDir.clone().multiplyScalar(252)).add(new THREE.Vector3(-4, 28, 0));
  planetMesh.renderOrder = -2;
  root.add(planetMesh);

  const planetHalo = new THREE.Sprite(
    trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#78DCE8', transparent: true, opacity: 0.16, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  planetHalo.position.copy(planetMesh.position); planetHalo.scale.set(164, 164, 1);
  root.add(planetHalo);

  // Companion Lumi — 8-state glowing celestial butterfly replacing old static guide
  const lumi = createLumi(wingTex, goldGlowTex, true);
  root.add(lumi.group, lumi.trailPoints);

  // Subtle emerald-cyan Aurora Borealis curtains curving high overhead
  [
    { x: -12, y: 74, z: -186, w: 290, h: 46, ry: 0.12, rz: -0.05 },
    { x: 26, y: 84, z: -198, w: 240, h: 38, ry: -0.18, rz: 0.04 },
  ].forEach((a) => {
    const ribbon = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(a.w, a.h, 64, 4)), auroraMat);
    ribbon.position.set(a.x, a.y, a.z);
    ribbon.rotation.set(0.18, a.ry, a.rz);
    root.add(ribbon);
  });

  // Refined Starfield
  const starCount = quality === 'low' ? 1100 : quality === 'medium' ? 1850 : 2800;
  const starPos = new Float32Array(starCount * 3); const starBasePos = new Float32Array(starCount * 3); const starCol = new Float32Array(starCount * 3);
  const starPalette = [new THREE.Color('#E4F5FF'), new THREE.Color('#FFE6A3'), new THREE.Color('#78DCE8'), new THREE.Color('#3DE0A8')];
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.88 + 0.08);
    const r = 235 + Math.random() * 92;
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.cos(phi) + 12;
    const z = r * Math.sin(phi) * Math.sin(theta);
    starPos[i * 3] = starBasePos[i * 3] = x; starPos[i * 3 + 1] = starBasePos[i * 3 + 1] = y; starPos[i * 3 + 2] = starBasePos[i * 3 + 2] = z;
    const c = starPalette[i % starPalette.length];
    starCol[i * 3] = c.r; starCol[i * 3 + 1] = c.g; starCol[i * 3 + 2] = c.b;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starField = new THREE.Points(
    starGeo,
    trackMat(new THREE.PointsMaterial({ size: 1.4, map: glowTex, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  root.add(starField);

  // PHG Constellation (Easter Egg #8)
  const constGroup = new THREE.Group(); constGroup.position.set(18, 88, -68); constGroup.rotation.x = 0.72;
  const phgPts = [
    new THREE.Vector3(-18, -6, 0), new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-11, 6, 0),
    new THREE.Vector3(-11, 6, 0), new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-18, 1, 0),
    new THREE.Vector3(-4, -6, 0), new THREE.Vector3(-4, 6, 0), new THREE.Vector3(3, -6, 0), new THREE.Vector3(3, 6, 0),
    new THREE.Vector3(-4, 0, 0), new THREE.Vector3(3, 0, 0), new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 6, 0),
    new THREE.Vector3(16, 6, 0), new THREE.Vector3(22, 0, 0), new THREE.Vector3(22, 0, 0), new THREE.Vector3(16, -6, 0),
    new THREE.Vector3(16, -6, 0), new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 2, 0), new THREE.Vector3(16, -2, 0),
  ];
  const constLineMat = trackMat(new THREE.LineBasicMaterial({ color: '#78DCE8', transparent: true, opacity: 0.25, fog: false }));
  constGroup.add(new THREE.LineSegments(trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)), constLineMat));
  constGroup.add(new THREE.Points(trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts)), trackMat(new THREE.PointsMaterial({ size: 1.9, map: cyanGlowTex, color: '#E4F5FF', transparent: true, opacity: 0.85, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))));
  root.add(constGroup);

  const shootingStars: { mesh: THREE.Mesh; vel: THREE.Vector3; timer: number; delay: number }[] = [];
  for (let i = 0; i < 3; i++) {
    const sMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.02, 0.2, 16, 6)),
      trackMat(new THREE.MeshBasicMaterial({ color: i === 1 ? '#FFE6A3' : '#E4F5FF', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    );
    sMesh.rotation.z = Math.PI * 0.36; root.add(sMesh);
    shootingStars.push({ mesh: sMesh, vel: new THREE.Vector3(-44, -14, -10), timer: -1, delay: 4.5 + i * 6.5 });
  }

  // Giant Celestial Eye (high-segment smooth gradient — ZERO eclipse banding/polygons behind Unknown/Grotto!)
  const giantEyeWorldPos = new THREE.Vector3(0, 32, -212);
  const giantEyeGroup = new THREE.Group(); giantEyeGroup.position.copy(giantEyeWorldPos);
  const scleraMat = trackMat(new THREE.MeshBasicMaterial({ color: '#C2E4F0', transparent: true, opacity: 0.0, fog: true, depthWrite: false }));
  giantEyeGroup.add(new THREE.Mesh(trackGeo(new THREE.SphereGeometry(32, 48, 32)), scleraMat));

  const giantIrisTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2; const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 248);
      g.addColorStop(0, 'rgba(3,6,9,0.96)');
      g.addColorStop(0.24, 'rgba(5,20,16,0.9)');
      g.addColorStop(0.42, 'rgba(42,188,142,0.72)');
      g.addColorStop(0.68, 'rgba(18,75,58,0.42)');
      g.addColorStop(0.9, 'rgba(8,25,38,0.1)');
      g.addColorStop(1, 'rgba(3,6,9,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    })
  );
  const giantIrisMat = trackMat(new THREE.MeshBasicMaterial({ map: giantIrisTex, transparent: true, opacity: 0.0, fog: true, depthWrite: false }));
  const giantIris = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(21, 96)), giantIrisMat);
  giantIris.position.z = 31.2;
  giantEyeGroup.add(giantIris);
  giantEyeGroup.visible = false;
  root.add(giantEyeGroup);

  // -------------------------------------------------------------------------
  // 3. Reflective Ocean, Jagged Horizon Ridges, Clouds & Sleeping Giant
  // -------------------------------------------------------------------------
  const ocean = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(760, 760, 72, 72)), oceanMat);
  ocean.rotation.x = -Math.PI / 2; ocean.position.y = -24; root.add(ocean);

  const ridgeBack = new THREE.Mesh(trackGeo(createHorizonRidgeRing(265, 58, 2.3)), trackMat(new THREE.MeshBasicMaterial({ color: '#091826', side: THREE.BackSide, transparent: true, opacity: 0.85 })));
  ridgeBack.position.y = -6;
  const ridgeFront = new THREE.Mesh(trackGeo(createHorizonRidgeRing(225, 38, 7.1)), trackMat(new THREE.MeshBasicMaterial({ color: '#0D262D', side: THREE.BackSide, transparent: true, opacity: 0.65 })));
  ridgeFront.position.y = -12;
  root.add(ridgeBack, ridgeFront);

  [
    { x: -112, y: 18, z: -148, s: 1.45 },
    { x: 118, y: 22, z: -158, s: 1.25 },
  ].forEach((fm, idx) => {
    const mg = new THREE.Group(); mg.position.set(fm.x, fm.y, fm.z);
    mg.add(new THREE.Mesh(trackGeo(createIslandGeometry(14 * fm.s, idx + 12)), mossTopMat));
    mg.add(new THREE.Mesh(trackGeo(createUndersideGeometry(14 * fm.s, 28 * fm.s, idx + 19)), rockMat));
    const wf = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.6 * fm.s, 42)), waterfallMat);
    wf.position.set(0, -21, 11.5 * fm.s); wf.lookAt(0, -21, 0); mg.add(wf);
    root.add(mg);
  });

  const cloudTex = trackTex(
    makeCanvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(136,184,204,0.28)'); g.addColorStop(0.5, 'rgba(24,54,68,0.18)'); g.addColorStop(1, 'rgba(4,9,18,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    })
  );
  const clouds: { sprite: THREE.Sprite; baseX: number; speed: number; phase: number }[] = [];
  const cloudCount = quality === 'low' ? 28 : quality === 'medium' ? 50 : 72;
  for (let i = 0; i < cloudCount; i++) {
    const sp = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cloudTex, color: i % 3 === 0 ? '#78DCE8' : '#A9CADB', transparent: true, opacity: 0.22 + Math.random() * 0.14, depthWrite: false })));
    const bx = (Math.random() - 0.5) * 260; const sc = 36 + Math.random() * 44;
    sp.position.set(bx, -11.5 - Math.random() * 10, -30 + (Math.random() - 0.5) * 260); sp.scale.set(sc * 1.45, sc * 0.48, 1);
    root.add(sp); clouds.push({ sprite: sp, baseX: bx, speed: 0.4 + Math.random() * 0.8, phase: Math.random() * 6.28 });
  }

  // Sleeping Giant beneath clouds (Easter Egg #9)
  const giantGroup = new THREE.Group(); giantGroup.position.set(-72, -16.5, -88); giantGroup.rotation.set(-0.22, 0.55, 0.08);
  const titanMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1F3142', roughness: 0.94, metalness: 0.02 }));
  const tHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(11, 24, 18)), titanMat); tHead.scale.set(1.0, 0.65, 1.35);
  const tNose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(2.6, 8, 8)), titanMat); tNose.position.set(0, 6.2, 1.5); tNose.rotation.x = 0.2;
  const tBrow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11, 2.2, 2.8)), titanMat); tBrow.position.set(0, 4.8, -3.5);
  const tShoulder = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(17, 18, 14)), titanMat); tShoulder.scale.set(1.5, 0.45, 0.95); tShoulder.position.set(0, -3.5, -18);
  giantGroup.add(tHead, tNose, tBrow, tShoulder); root.add(giantGroup);

  // Giant Sculpted Cloud Whale gliding gracefully through the distant cloud sea!
  const whaleGroup = new THREE.Group();
  const whaleMat = trackMat(new THREE.MeshStandardMaterial({
    vertexColors: true,
    emissive: '#123846',
    emissiveIntensity: 0.34,
    roughness: 0.76,
    metalness: 0.08,
  }));
  // Smooth spline-interpolated organic humpback whale silhouette (zero polygonal snout facets!)
  const whaleCurve = new THREE.SplineCurve([
    new THREE.Vector2(0.05, -8.4),
    new THREE.Vector2(0.36, -6.6),
    new THREE.Vector2(0.88, -3.9),
    new THREE.Vector2(1.66, -0.8),
    new THREE.Vector2(2.38, 2.4),
    new THREE.Vector2(2.74, 4.9),
    new THREE.Vector2(2.32, 6.8),
    new THREE.Vector2(1.36, 8.0),
    new THREE.Vector2(0.38, 8.55),
    new THREE.Vector2(0.05, 8.68),
  ]);
  const whaleBodyGeo = trackGeo(new THREE.LatheGeometry(whaleCurve.getPoints(32), 36));
  whaleBodyGeo.rotateZ(-Math.PI / 2);
  // Seamless dorsal-to-ventral vertex color gradient (no detached belly sphere!)
  const wPos = whaleBodyGeo.attributes.position;
  const wColors = new Float32Array(wPos.count * 3);
  const dorsal = new THREE.Color('#1B3B54');
  const ventral = new THREE.Color('#6FAEC2');
  const wTmp = new THREE.Color();
  for (let i = 0; i < wPos.count; i++) {
    const ny = Math.max(0, Math.min(1, (wPos.getY(i) + 2.4) / 4.8));
    wTmp.copy(ventral).lerp(dorsal, Math.pow(ny, 0.7));
    wColors[i * 3] = wTmp.r;
    wColors[i * 3 + 1] = wTmp.g;
    wColors[i * 3 + 2] = wTmp.b;
  }
  whaleBodyGeo.setAttribute('color', new THREE.BufferAttribute(wColors, 3));
  const whaleBody = new THREE.Mesh(whaleBodyGeo, whaleMat);
  whaleBody.scale.set(1.0, 0.88, 0.72);
  whaleGroup.add(whaleBody);

  // Sculpted pectoral flippers with matching matte slate tint
  const finMat = trackMat(new THREE.MeshStandardMaterial({
    color: '#20445E',
    emissive: '#103240',
    emissiveIntensity: 0.3,
    roughness: 0.76,
    metalness: 0.08,
  }));
  const finGeo = trackGeo(new THREE.ConeGeometry(1.15, 5.4, 14));
  finGeo.scale(1.0, 1.0, 0.16);
  const finL = new THREE.Mesh(finGeo, finMat);
  finL.position.set(3.2, -0.7, 2.3);
  finL.rotation.set(1.18, 0.32, 0.52);
  const finR = new THREE.Mesh(finGeo, finMat);
  finR.position.set(3.2, -0.7, -2.3);
  finR.rotation.set(-1.18, -0.32, 0.52);
  whaleGroup.add(finL, finR);

  // Articulated caudal tail & twin fluke pivot
  const tailPivot = new THREE.Group();
  tailPivot.position.set(-7.9, 0.15, 0);
  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0);
  flukeShape.quadraticCurveTo(-1.2, 2.6, -2.4, 3.8);
  flukeShape.quadraticCurveTo(-1.1, 1.5, -1.2, 0);
  flukeShape.quadraticCurveTo(-1.1, -1.5, -2.4, -3.8);
  flukeShape.quadraticCurveTo(-1.2, -2.6, 0, 0);
  const flukeGeo = trackGeo(new THREE.ExtrudeGeometry(flukeShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }));
  flukeGeo.rotateX(Math.PI / 2);
  const fluke = new THREE.Mesh(flukeGeo, finMat);
  tailPivot.add(fluke);
  whaleGroup.add(tailPivot);

  // Soft bioluminescent constellation dots along whale flanks
  const whaleDots = new Float32Array(28 * 3);
  for (let i = 0; i < 28; i++) {
    const t = i / 27;
    whaleDots[i * 3] = -5.4 + t * 11.8;
    whaleDots[i * 3 + 1] = (Math.random() - 0.3) * 1.4;
    whaleDots[i * 3 + 2] = (i % 2 ? 1 : -1) * (1.25 + Math.sin(t * Math.PI) * 0.6);
  }
  const wdGeo = trackGeo(new THREE.BufferGeometry());
  wdGeo.setAttribute('position', new THREE.BufferAttribute(whaleDots, 3));
  whaleGroup.add(new THREE.Points(wdGeo, trackMat(new THREE.PointsMaterial({ size: 0.42, map: cyanGlowTex, color: '#A9F0E2', transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }))));

  whaleGroup.scale.setScalar(1.45);
  whaleGroup.position.set(42, 16.5, -108);
  root.add(whaleGroup);

  // Companion calf whale emerging during Celestial Migration event
  const calfWhale = whaleGroup.clone();
  calfWhale.scale.setScalar(0.82);
  calfWhale.visible = false;
  root.add(calfWhale);

  // Distant Sky Train of warm glowing carriages gliding peacefully across the clouds!
  const skyTrain = new THREE.Group();
  const carMat = trackMat(new THREE.MeshStandardMaterial({ color: '#142230', emissive: '#0B1A26', roughness: 0.45, metalness: 0.72 }));
  const winMat = trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }));
  for (let c = 0; c < 6; c++) {
    const car = new THREE.Group();
    car.position.x = -c * 4.9;
    car.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.2, 1.35, 1.25)), carMat));
    for (let w = -1.4; w <= 1.4; w += 0.92) {
      const win = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.54, 0.42)), winMat);
      win.position.set(w, 0.12, 0.64);
      const winB = win.clone(); winB.position.z = -0.64; winB.rotation.y = Math.PI;
      car.add(win, winB);
    }
    skyTrain.add(car);
  }
  skyTrain.position.set(-140, 26, -155);
  root.add(skyTrain);

  // Submerged glowing Underwater Temple visible softly beneath the translucent ocean
  const templeGroup = new THREE.Group();
  templeGroup.position.set(22, -26.5, -42);
  const templeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#143846', emissive: '#0C4652', emissiveIntensity: 0.65, roughness: 0.65 }));
  templeGroup.add(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(8.5, 9.6, 2.2, 8)), templeMat));
  for (let p = 0; p < 6; p++) {
    const a = (p / 6) * Math.PI * 2;
    const col = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.5, 0.6, 5.2, 8)), templeMat);
    col.position.set(Math.cos(a) * 6.2, 3.2, Math.sin(a) * 6.2);
    templeGroup.add(col);
  }
  const templeDome = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(6.2, 0.45, 8, 24)), trackMat(new THREE.MeshBasicMaterial({ color: '#3DE0A8', transparent: true, opacity: 0.42 })));
  templeDome.rotation.x = Math.PI / 2; templeDome.position.y = 5.8;
  templeGroup.add(templeDome);
  root.add(templeGroup);

  const addIslandMesh = (def: IslandDef, depth: number, seed: number, topMat: THREE.Material = mossTopMat) => {
    islands.push(def);
    const g = new THREE.Group(); g.position.set(def.x, def.y, def.z);
    const top = new THREE.Mesh(trackGeo(createIslandGeometry(def.radius, seed)), topMat);
    top.receiveShadow = quality === 'high'; g.add(top);
    g.add(new THREE.Mesh(trackGeo(createUndersideGeometry(def.radius, depth, seed)), rockMat));
    const vineCount = Math.max(4, Math.min(8, Math.floor(def.radius * 0.4)));
    for (let v = 0; v < vineCount; v++) {
      const a = (v / vineCount) * Math.PI * 2 + seed * 1.3;
      const r = def.radius * (0.62 + Math.random() * 0.24); const len = 2.6 + Math.random() * 4.8;
      const vc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * r, -1.1, Math.sin(a) * r),
        new THREE.Vector3(Math.cos(a) * (r * 0.92), -1.1 - len * 0.5, Math.sin(a) * (r * 0.92)),
        new THREE.Vector3(Math.cos(a + 0.08) * (r * 0.85), -1.1 - len, Math.sin(a + 0.08) * (r * 0.85)),
      ]);
      g.add(new THREE.Mesh(trackGeo(createTaperedTube(vc, 6, 0.09, 0.025, 5)), barkMat));
    }
    root.add(g);
    const dir = new THREE.Vector3(def.x, 0, def.z); if (dir.lengthSq() > 0.1) dir.normalize();
    islandGroups.push({ group: g, base: new THREE.Vector3(def.x, def.y, def.z), dir });
    return g;
  };

  // Secret Aether Cloud Isle (hidden high in the mist, accessible in Flight / Dream Vision!)
  addIslandMesh(ISLAND_POS.cloudIsland, 9, 13.7);
  const cloudShrine = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.9, 0)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#E4F5FF', emissive: '#78DCE8', emissiveIntensity: 1.0, roughness: 0.14 }))
  );
  cloudShrine.position.set(ISLAND_POS.cloudIsland.x, ISLAND_POS.cloudIsland.y + 1.8, ISLAND_POS.cloudIsland.z);
  root.add(cloudShrine);

  const addSlab = (
    id: string, ax: number, ay: number, az: number, bx: number, by: number, bz: number, width = 3.2, active = true, tint = '#2A3B48'
  ): { mesh: THREE.Mesh; slab: WalkableSlab } => {
    const dx = bx - ax; const dz = bz - az; const len = Math.hypot(dx, dz);
    const cx = (ax + bx) * 0.5; const cz = (az + bz) * 0.5; const cy = (ay + by) * 0.5;
    const yaw = Math.atan2(-dx, -dz);
    const slab: WalkableSlab = { id, cx, cz, halfW: width * 0.5, halfL: len * 0.5, yaw, yStart: ay, yEnd: by, active };
    slabs.push(slab);
    const mat = trackMat(new THREE.MeshStandardMaterial({ color: tint, map: flagstoneTex.map, emissive: '#14333C', emissiveIntensity: 0.24, roughness: 0.8, metalness: 0.12, transparent: !active, opacity: active ? 1 : 0 }));
    const mesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width, 0.42, len + 0.35)), mat);
    mesh.position.set(cx, cy - 0.21, cz); mesh.rotation.order = 'YXZ'; mesh.rotation.y = yaw; mesh.rotation.x = Math.atan2(by - ay, len);
    const edge = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(width + 0.05, 0.04, len * 0.86)), trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: active ? 0.38 : 0.06 })));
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

  const addLantern = (x: number, y: number, z: number, warm = false) => {
    const col = warm ? '#FFE6A3' : '#A9F0E2';
    const pole = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.032, 0.052, 0.78, 8)), darkMetalMat); pole.position.set(x, y + 0.39, z);
    const cap = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.18, 0.14, 6)), darkMetalMat); cap.position.set(x, y + 0.98, z);
    const bulb = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.088, 12, 10)), trackMat(new THREE.MeshBasicMaterial({ color: col }))); bulb.position.set(x, y + 0.82, z);
    const halo = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: warm ? goldGlowTex : jadeGlowTex, transparent: true, opacity: 0.56, depthWrite: false, blending: THREE.AdditiveBlending })));
    halo.position.set(x, y + 0.82, z); halo.scale.set(0.8, 0.8, 1);
    const pool = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(1.4, 24)), trackMat(new THREE.MeshBasicMaterial({ map: warm ? goldGlowTex : jadeGlowTex, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending })));
    pool.rotation.x = -Math.PI / 2; pool.position.set(x, y + 0.05, z);
    addContactShadow(x, y, z, 0.38, 0.38, 0.58);
    root.add(pole, cap, bulb, halo, pool);
  };

  // Unique Biome Iris Fragment Crystals (NO traffic-cone relic!)
  const buildIrisCrystal = (id: string, accentHex: string, scale = 1.0): { group: THREE.Group; ringA: THREE.Mesh; ringB: THREE.Mesh } => {
    const g = new THREE.Group();
    const coreGeo = id === 'frag-workshop' ? new THREE.DodecahedronGeometry(0.4 * scale, 0) : new THREE.OctahedronGeometry(0.42 * scale, 0);
    const shell = new THREE.Mesh(
      trackGeo(coreGeo),
      trackMat(new THREE.MeshPhysicalMaterial({ color: '#E4F5FF', emissive: accentHex, emissiveIntensity: 0.48, roughness: 0.08, metalness: 0.25, clearcoat: 1.0, transparent: true, opacity: 0.9 }))
    );
    shell.scale.set(0.66, 1.48, 0.66);
    if (id === 'frag-waterfall') {
      // Cluster of 2 angled aqua crystal shards framing the central bipyramid!
      [-1, 1].forEach((side) => {
        const shard = new THREE.Mesh(
          trackGeo(new THREE.OctahedronGeometry(0.24 * scale, 0)),
          trackMat(new THREE.MeshPhysicalMaterial({ color: '#CFEFF5', emissive: accentHex, emissiveIntensity: 0.42, roughness: 0.1, clearcoat: 1.0, transparent: true, opacity: 0.84 }))
        );
        shard.scale.set(0.62, 1.5, 0.62); shard.position.set(side * 0.26 * scale, -0.14 * scale, 0.06); shard.rotation.z = side * -0.4;
        g.add(shard);
      });
    }
    const core = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.18 * scale, 0)), trackMat(new THREE.MeshBasicMaterial({ color: accentHex })));
    const ringMatA = id === 'frag-waterfall' ? runeMat : goldTrimMat;
    const ringA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.76 * scale, 0.022 * scale, 10, 48)), ringMatA);
    const ringB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95 * scale, 0.015 * scale, 10, 48)), id === 'frag-workshop' ? goldTrimMat : runeMat);
    ringB.rotation.x = id === 'frag-astronaut' ? Math.PI * 0.25 : Math.PI * 0.44;
    if (id === 'frag-workshop') {
      ringA.add(new THREE.Mesh(trackGeo(createToothedGearGeometry(0.76 * scale, 14, 0.62 * scale, 0.03)), goldTrimMat));
    }
    const halo = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: id === 'frag-workshop' ? goldGlowTex : id === 'frag-origin' ? jadeGlowTex : cyanGlowTex, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending })));
    halo.scale.set(2.2 * scale, 2.2 * scale, 1);
    g.add(shell, core, ringA, ringB, halo);
    return { group: g, ringA, ringB };
  };

  // -------------------------------------------------------------------------
  // 4. ISLAND 01 — THE ORIGIN
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'origin', label: 'The Origin', subtitle: 'Identity & Ancient Tree', x: 0, y: 0, z: 0, radius: 22, color: '#3DE0A8' }, 18, 1.1);

  // Smooth mossy organic flagstones with subtle shape/yaw jitter (zero checkerboard moiré!)
  const stonePositions: { x: number; z: number }[] = [];
  for (let i = 0; i < 8; i++) {
    const pz = 15.0 - i * 1.92;
    const px = Math.sin(i * 0.58) * 0.48;
    stonePositions.push({ x: px, z: pz });
    const st = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.82 + (i % 2) * 0.14, 0.96 + (i % 2) * 0.14, 0.14, 14)), flagstoneMat);
    st.scale.set(1.06 + (i % 3) * 0.06, 1, 0.86 + ((i + 1) % 3) * 0.07);
    st.rotation.y = (i * 1.1) % Math.PI;
    st.position.set(px, 0.34, pz);
    st.receiveShadow = quality === 'high';
    root.add(st);
    addContactShadow(px, 0.27, pz, 1.05, 0.92, 0.48);
    if (i === 1 || i === 4 || i === 6) {
      addLantern(px + (i === 4 ? -2.45 : 2.45), 0.28, pz, i === 4);
    }
  }

  // Twisted sentinel trees with smooth tapered organic spline trunks/roots/branches
  [
    { x: -6.2, z: 12.0, h: 7.4, s: 1.2 }, { x: 6.2, z: 11.2, h: 7.8, s: 2.5 },
    { x: -8.6, z: 6.4, h: 8.2, s: 3.1 }, { x: 8.4, z: 5.8, h: 8.0, s: 4.4 },
    { x: -13.2, z: 10.6, h: 6.5, s: 5.0 }, { x: 13.8, z: 8.4, h: 6.8, s: 6.2 },
  ].forEach((sp) => {
    const tr = buildTwistedSentinelTree(sp.h, sp.s, barkMat, leafCardGeo, leafCardMat, trackGeo, quality);
    tr.position.set(sp.x, 0.24, sp.z);
    addContactShadow(sp.x, 0.28, sp.z, 2.2, 2.2, 0.56);
    root.add(tr);
  });

  // Resting bicycle unobstructed + rim-lit + tire contact shadows!
  const restingBike = buildSculptedBicycle(trackGeo, trackMat);
  restingBike.position.set(-3.15, 0.3, 11.4);
  restingBike.rotation.set(0.14, 0.54, -0.04);
  root.add(restingBike);
  addContactShadow(-3.15, 0.28, 11.4, 1.15, 0.55, 0.72);
  const bikeLight = new THREE.PointLight('#FFE6A3', 2.4, 9, 1.5); bikeLight.position.set(-2.3, 1.65, 12.1); root.add(bikeLight);
  const bikeRim = new THREE.PointLight('#78DCE8', 1.2, 7, 1.5); bikeRim.position.set(-4.2, 1.4, 10.4); root.add(bikeRim);

  // Grounded etched-slate Garden Stele mounted on dual wrought iron posts (NO floating rounded box!)
  const steleTex = trackTex(
    makeCanvasTexture(512, 200, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, 'rgba(10, 22, 28, 0.92)'); bg.addColorStop(1, 'rgba(5, 14, 18, 0.96)');
      ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(10, 10, w - 20, h - 20, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(120, 220, 232, 0.42)'; ctx.lineWidth = 2; ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.strokeStyle = 'rgba(255, 230, 163, 0.24)'; ctx.lineWidth = 1; ctx.strokeRect(18, 18, w - 36, h - 36);
      ctx.fillStyle = '#E4F5FF'; ctx.font = '500 22px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('WELCOME TO THE WORLD', w / 2, 86);
      ctx.fillStyle = '#FFE6A3'; ctx.font = '500 23px "Space Grotesk", sans-serif';
      ctx.fillText('BEHIND MY EYES', w / 2, 128);
    })
  );
  const steleGroup = new THREE.Group();
  steleGroup.position.set(2.85, 0.3, 10.9); steleGroup.rotation.y = -0.34;
  const steleFace = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.3, 0.9, 0.08)), darkMetalMat); steleFace.position.y = 1.48;
  const stelePlate = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(2.22, 0.84)), trackMat(new THREE.MeshBasicMaterial({ map: steleTex, transparent: true }))); stelePlate.position.set(0, 1.48, 0.05);
  const postL = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.036, 0.045, 1.45, 8)), darkMetalMat); postL.position.set(-0.92, 0.72, 0);
  const postR = postL.clone(); postR.position.x = 0.92;
  steleGroup.add(steleFace, stelePlate, postL, postR);
  addContactShadow(2.85, 0.28, 10.9, 1.25, 0.55, 0.55);
  root.add(steleGroup);

  // Enormous Ancient Tree — smooth tapered spline trunk, roots & curved branches (zero butt-joint pipes!)
  const treeGroup = new THREE.Group(); treeGroup.position.set(0, 0.22, -2.5);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.55, 0), new THREE.Vector3(0.38, 2.8, 0.24),
    new THREE.Vector3(-0.28, 6.6, -0.18), new THREE.Vector3(0.16, 9.4, 0.08),
  ]);
  const trunkMesh = new THREE.Mesh(trackGeo(createTaperedTube(trunkCurve, 24, 1.85, 0.72, 16)), barkMat);
  trunkMesh.castShadow = quality === 'high';
  treeGroup.add(trunkMesh);
  addContactShadow(0, 0.14, -2.5, 5.2, 5.2, 0.68);
  colliders.push({ x: 0, z: -2.5, radius: 1.85, minY: 0, maxY: 13 });

  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.55, 1.85, Math.sin(a) * 0.55),
      new THREE.Vector3(Math.cos(a) * 2.8, 0.52, Math.sin(a) * 2.8),
      new THREE.Vector3(Math.cos(a) * 5.2, -0.32, Math.sin(a) * 5.2),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(createTaperedTube(rc, 12, 0.56, 0.09, 9)), barkMat));
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.22, 6.8, Math.sin(a) * 0.22),
      new THREE.Vector3(Math.cos(a) * 2.6, 8.9 + (i % 2) * 0.8, Math.sin(a) * 2.6),
      new THREE.Vector3(Math.cos(a) * 4.8, 10.6 + (i % 3) * 0.5, Math.sin(a) * 4.8),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(createTaperedTube(bc, 12, 0.44, 0.08, 8)), barkMat));
  }

  addLeafSprayCanopy(treeGroup, 9.2, 8.8, 4.4, quality === 'low' ? 75 : quality === 'medium' ? 120 : 175, leafCardGeo, leafCardMat);

  for (let r = 0; r < 3; r++) {
    const ray = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.5 + r * 2, 24)), godRayMat);
    ray.position.set(-4 + r * 4.2, 8.5, -1.5 + r * 1.4); ray.rotation.set(0.18, 0.35 - r * 0.25, -0.34);
    treeGroup.add(ray);
  }

  const tlCount = quality === 'low' ? 120 : quality === 'medium' ? 240 : 380;
  const tlPos = new Float32Array(tlCount * 3); const tlCol = new Float32Array(tlCount * 3);
  const fCols = [new THREE.Color('#FFE6A3'), new THREE.Color('#3DE0A8'), new THREE.Color('#E4F5FF')];
  for (let i = 0; i < tlCount; i++) {
    const a = Math.random() * Math.PI * 2; const rad = 1.6 + Math.random() * 8.4;
    tlPos[i * 3] = Math.cos(a) * rad; tlPos[i * 3 + 1] = 4.6 + Math.random() * 8.6; tlPos[i * 3 + 2] = Math.sin(a) * rad;
    const fc = fCols[i % 3]; tlCol[i * 3] = fc.r; tlCol[i * 3 + 1] = fc.g; tlCol[i * 3 + 2] = fc.b;
  }
  const tlGeo = trackGeo(new THREE.BufferGeometry());
  tlGeo.setAttribute('position', new THREE.BufferAttribute(tlPos, 3)); tlGeo.setAttribute('color', new THREE.BufferAttribute(tlCol, 3));
  const treeFairyPoints = new THREE.Points(tlGeo, trackMat(new THREE.PointsMaterial({ size: 0.24, map: goldGlowTex, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })));
  treeGroup.add(treeFairyPoints);

  const treeLight = new THREE.PointLight('#3DE0A8', 2.9, 30, 1.4); treeLight.position.set(0, 6.2, 2.2); treeGroup.add(treeLight);
  root.add(treeGroup);
  interactables.push({ id: 'origin-tree', label: 'The Ancient Tree', prompt: 'Commune with The Origin', x: 0, y: 1.8, z: 1.5, radius: 6.2, type: 'origin-tree', active: true });

  // Wooden Overlook Bench (sit for cinematic sky-islands vista!)
  const benchWorldPos = new THREE.Vector3(7.4, 0.3, -9.8);
  const benchGroup = new THREE.Group(); benchGroup.position.copy(benchWorldPos); benchGroup.rotation.y = -0.32;
  const seat = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.5, 0.12, 0.65)), timberMat); seat.position.y = 0.52;
  const back = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.5, 0.62, 0.1)), timberMat); back.position.set(0, 0.92, -0.28); back.rotation.x = -0.14;
  [-1.05, 1.05].forEach((lx) => {
    const leg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.52, 0.56)), darkMetalMat); leg.position.set(lx, 0.26, 0);
    benchGroup.add(leg);
  });
  benchGroup.add(seat, back);
  addContactShadow(benchWorldPos.x, 0.26, benchWorldPos.z, 1.5, 0.65, 0.55);
  root.add(benchGroup);
  interactables.push({ id: 'origin-bench', label: 'Overlook Bench', prompt: 'Sit & overlook the universe', x: benchWorldPos.x, y: 0.9, z: benchWorldPos.z, radius: 3.8, type: 'origin-bench', active: true });

  // Abandoned Creative Cabin (creator journal + verified portfolio timeline!)
  const cabinPos = new THREE.Vector3(-12.2, 0.28, 7.6);
  const cabinGroup = new THREE.Group(); cabinGroup.position.copy(cabinPos); cabinGroup.rotation.y = 1.08;
  const cabBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.8, 2.5, 3.0)), timberMat); cabBody.position.y = 1.25;
  const cabRoof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(3.1, 1.45, 4)), ashlarMat); cabRoof.rotation.y = Math.PI / 4; cabRoof.position.y = 3.2;
  const cabWin = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.9, 0.72)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))); cabWin.position.set(0, 1.38, 1.52);
  const cabGlow = new THREE.PointLight('#FFE6A3', 2.4, 11, 1.6); cabGlow.position.set(0, 1.6, 2.3);
  cabinGroup.add(cabBody, cabRoof, cabWin, cabGlow);
  addContactShadow(cabinPos.x, 0.24, cabinPos.z, 2.6, 2.3, 0.62);
  root.add(cabinGroup);
  colliders.push({ x: cabinPos.x, z: cabinPos.z, radius: 2.1, minY: 0, maxY: 4.5 });
  interactables.push({ id: 'origin-cabin', label: 'Abandoned Cabin', prompt: 'Open Creator Journal & Timeline', x: cabinPos.x + 1.8, y: 1.5, z: cabinPos.z - 0.8, radius: 4.5, type: 'origin-cabin', active: true });

  // Small peaceful reflective pond beside the Ancient Tree roots
  const originPond = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(3.2, 32)), splashPoolMat);
  originPond.rotation.x = -Math.PI / 2; originPond.position.set(6.4, 0.36, 2.6);
  root.add(originPond);

  // Animated Swirling GLSL Memory Portal offset clear of bicycle handlebar!
  const mirrorGroup = new THREE.Group(); mirrorGroup.position.set(-11.4, 2.6, -2.0); mirrorGroup.rotation.y = 0.85;
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.15, 0.16, 14, 56)), darkMetalMat));
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.02, 0.045, 10, 56)), goldTrimMat));
  mirrorGroup.add(new THREE.Mesh(trackGeo(new THREE.CircleGeometry(1.98, 56)), originPortalMat));
  addContactShadow(-10.4, 0.28, -1.6, 2.0, 1.0, 0.52);
  root.add(mirrorGroup);
  interactables.push({ id: 'alt-mirror', label: 'The Memory Window', prompt: 'Peer into the other dusk', x: -10.4, y: 1.8, z: -1.6, radius: 4.6, type: 'mirror', active: true });

  // -------------------------------------------------------------------------
  // 5. ISLAND 02 — THE ARCHIVE (Tighter Concave Arc, Clear KAIRO Sightline!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'archive', label: 'The Archive', subtitle: 'Projects & Portals', x: -42, y: 3.5, z: -24, radius: 16.5, color: '#78DCE8' }, 15, 2.4);
  addSteppingStairs('br-origin-archive', -19.2, 0.25, -8.8, -28.5, 3.7, -18.5, 4, 3.6);

  const projects = config?.projects ?? [];
  const texLoader = new THREE.TextureLoader();
  const archiveFootprints: { x: number; z: number }[] = [];
  projects.forEach((proj, idx) => {
    const spread = Math.max(projects.length - 1, 1);
    const angle = Math.PI * 0.14 + (idx / spread) * Math.PI * 0.72;
    const px = -42 - Math.cos(angle) * 10.6;
    const pz = -24 - Math.sin(angle) * 9.8;
    archiveFootprints.push({ x: px, z: pz });
    const py = 6.08 + (idx % 2) * 0.22;
    const pGroup = new THREE.Group(); pGroup.position.set(px, py, pz); pGroup.lookAt(-38, py, -18);

    const accentColor = proj.accent || '#78DCE8';
    pGroup.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.12, 3.2, 0.16)), darkMetalMat));
    pGroup.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.0, 3.08, 0.18)), trackMat(new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 }))));
    const screenMat = trackMat(new THREE.MeshBasicMaterial({ color: '#101829' }));
    const imgUrl = proj.desktopWebp || proj.desktopFallback;
    if (imgUrl) {
      texLoader.load(imgUrl.startsWith('http') ? imgUrl : `${assetBase}${imgUrl}`, (t) => {
        t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; screenMat.map = t; screenMat.color.set('#FFFFFF'); screenMat.needsUpdate = true; textures.push(t);
      }, undefined, () => {});
    }
    const screen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(4.86, 2.94)), screenMat);
    screen.position.z = 0.1; pGroup.add(screen);

    const plateTex = trackTex(makeCanvasTexture(512, 80, (ctx, w, h) => {
      ctx.fillStyle = 'rgba(8,18,26,0.94)'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = accentColor; ctx.lineWidth = 3; ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.fillStyle = '#E4F5FF'; ctx.font = '600 28px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(proj.title, w / 2, 50);
    }));
    plateTex.anisotropy = 8;
    const plate = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.2, 0.52)), trackMat(new THREE.MeshBasicMaterial({ map: plateTex })));
    plate.position.set(0, -1.86, 0.14); pGroup.add(plate);

    const plinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.26, 0.58, 1.5, 14)), ashlarMat); plinth.position.set(0, -2.4, -0.2); pGroup.add(plinth);
    const bar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 0.14, 0.18)), darkMetalMat); bar.position.set(0, -1.66, -0.14); pGroup.add(bar);
    root.add(pGroup);
    addContactShadow(px, 3.85, pz, 2.2, 1.2, 0.6);

    const bounce = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(3.2, 24)), trackMat(new THREE.MeshBasicMaterial({ map: glowTex, color: accentColor, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending })));
    bounce.rotation.x = -Math.PI / 2; bounce.position.set(px, 3.9, pz); root.add(bounce);

    interactables.push({ id: `proj-${proj.id}`, label: proj.title, prompt: `Inspect ${proj.title}`, x: px, y: 4.5, z: pz, radius: 4.8, type: 'project', payload: { project: proj }, active: true });
  });

  // Offset Archive Spire crystal cleanly left of KAIRO's sightline!
  addIslandMesh({ id: 'archive-spire', label: 'Archive Spire', subtitle: 'High Pedestal', x: -55.5, y: 7.4, z: -34, radius: 3.4, color: '#FFE6A3' }, 9, 4.1);
  addSteppingStairs('br-archive-spire', -49.5, 3.8, -29.5, -53.8, 7.5, -32.8, 3, 2.4);

  // -------------------------------------------------------------------------
  // 6. ISLAND 03 — THE WORKSHOP (Holographic Projector Beams & Glass Desk)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'workshop', label: 'The Workshop', subtitle: 'Creative Laboratory', x: 40, y: 2.5, z: -22, radius: 16, color: '#3DE0A8' }, 15, 3.7);
  addSteppingStairs('br-origin-workshop', 19.2, 0.25, -8.8, 27.5, 2.7, -17.5, 4, 3.6);

  [-4.5, 0, 4.5].forEach((ox, i) => {
    const monTex = trackTex(createCodeTexture(i));
    const mon = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.85, 2.4, 0.1)), darkMetalMat);
    mon.position.set(40 + ox, 5.2 + (i === 1 ? 0.25 : 0), -25.6 + Math.abs(ox) * 0.25); mon.rotation.y = -ox * 0.09;
    const face = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.68, 2.24)), trackMat(new THREE.MeshBasicMaterial({ map: monTex })));
    face.position.z = 0.06; mon.add(face); root.add(mon);
  });

  // Architectural twin-strut console desk with cross-brace (zero cafe barstool!)
  const desk = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.6, 0.16, 2.5)), trackMat(new THREE.MeshPhysicalMaterial({ color: '#1B3440', roughness: 0.16, metalness: 0.58, transparent: true, opacity: 0.88 })));
  desk.position.set(40, 3.7, -21.8); root.add(desk);
  [-2.35, 2.35].forEach((lx) => {
    const strut = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 1.15, 1.55)), darkMetalMat); strut.position.set(40 + lx, 3.1, -21.8); root.add(strut);
    const foot = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.1, 1.9)), ashlarMat); foot.position.set(40 + lx, 2.56, -21.8); root.add(foot);
  });
  const brace = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.6, 0.1, 0.12)), goldTrimMat); brace.position.set(40, 2.95, -21.8); root.add(brace);
  addContactShadow(40, 2.84, -21.8, 3.3, 1.4, 0.62);

  // Clean emitter stanchions linking desk to the 3 monitors!
  [-4.5, 0, 4.5].forEach((ox) => {
    const emit = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.03, 0.08, 1.85, 8)), trackMat(new THREE.MeshBasicMaterial({ color: '#3DE0A8', transparent: true, opacity: 0.24, depthWrite: false })));
    emit.position.set(40 + ox, 4.55, -25.4 + Math.abs(ox) * 0.25); root.add(emit);
  });

  const kbTex = trackTex(makeCanvasTexture(512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#0D1724'; ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) {
      ctx.fillStyle = (r + c) % 7 === 0 ? '#3DE0A8' : (r + c) % 5 === 0 ? '#FFE6A3' : '#263848';
      ctx.fillRect(20 + c * 34, 22 + r * 30, 26, 22);
    }
  }));
  const kbMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(4.6, 0.12, 1.75)), trackMat(new THREE.MeshStandardMaterial({ map: kbTex, emissive: '#183C42', emissiveMap: kbTex, emissiveIntensity: 0.55, roughness: 0.42 })));
  kbMesh.position.set(40, 3.85, -21.8); root.add(kbMesh);

  // Tech plaques anchored via subtle holographic projector beams down to the desk back rail!
  const techList = (config?.techStack ?? [
    { id: 'react', name: 'React', role: 'UI' }, { id: 'ts', name: 'TS', role: 'Types' },
    { id: 'css', name: 'CSS3', role: 'Motion' }, { id: 'js', name: 'JS', role: 'Core' },
    { id: 'vite', name: 'Vite', role: 'Build' }, { id: 'git', name: 'Git', role: 'Ship' },
  ]).slice(0, 6);
  techList.forEach((tech, i) => {
    // Neat uniform arc aligned directly over the 3 monitor columns (zero random zigzag!)
    const spread = (i - (techList.length - 1) * 0.5) * 2.15;
    const tTex = trackTex(makeCanvasTexture(220, 72, (ctx, w, h) => {
      ctx.fillStyle = 'rgba(8, 20, 30, 0.9)'; ctx.beginPath(); ctx.roundRect(4, 4, w - 8, h - 8, 12); ctx.fill();
      ctx.strokeStyle = i % 2 ? 'rgba(255,230,163,0.58)' : 'rgba(61,224,168,0.58)'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#E4F5FF'; ctx.font = '600 24px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tech.name, w / 2, 44);
    }));
    const ty = 7.2;
    const tz = -25.7;
    const tile = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.78, 0.58)), trackMat(new THREE.MeshBasicMaterial({ map: tTex, transparent: true, side: THREE.DoubleSide })));
    tile.position.set(40 + spread, ty, tz); root.add(tile);
    const beam = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.012, 0.042, ty - 6.45, 6)),
      trackMat(new THREE.MeshBasicMaterial({ color: i % 2 ? '#FFE6A3' : '#3DE0A8', transparent: true, opacity: 0.22, depthWrite: false }))
    );
    beam.position.set(40 + spread, 6.45 + (ty - 6.45) * 0.5, tz); root.add(beam);
  });

  interactables.push({ id: 'workshop-console', label: 'The Workshop', prompt: 'Build Your Dream Website', x: 40, y: 3.4, z: -21.8, radius: 5.5, type: 'workshop-builder', active: true });

  // Animated Mechanical Assembly Arm beside the blueprint workstation
  const armPivot = new THREE.Group(); armPivot.position.set(34.6, 2.8, -23.4);
  armPivot.add(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.55, 0.9, 10)), darkMetalMat));
  const armSeg1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 2.6, 0.24)), goldTrimMat); armSeg1.position.set(0, 1.55, 0); armSeg1.rotation.z = -0.35;
  const armSeg2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 2.1, 0.18)), runeMat); armSeg2.position.set(0.9, 2.85, 0); armSeg2.rotation.z = 0.72;
  armPivot.add(armSeg1, armSeg2); root.add(armPivot);

  // Miniature floating homepage eye portal inside Workshop (triggers Ending 04 — The Infinite Loop!)
  const miniEyeGroup = new THREE.Group(); miniEyeGroup.position.set(36.2, 4.9, -18.2); miniEyeGroup.rotation.y = 0.4;
  miniEyeGroup.add(new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.72, 1.04, 0.08)), darkMetalMat));
  const miniScreen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1.58, 0.9)), trackMat(new THREE.MeshBasicMaterial({ map: giantIrisTex, color: '#63FF28', transparent: true, opacity: 0.95 })));
  miniScreen.position.z = 0.05;
  miniEyeGroup.add(miniScreen);
  root.add(miniEyeGroup);
  interactables.push({ id: 'workshop-mini-eye', label: 'Miniature Homepage', prompt: 'Look into the tiny eye (Loop)', x: 36.2, y: 4.5, z: -18.2, radius: 4.2, type: 'workshop-mini-eye', active: true });

  // Abandoned interactive computer terminal Easter egg
  const oldPc = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.78, 0.7)), ashlarMat); oldPc.position.set(44.8, 3.2, -18.8); oldPc.rotation.y = -0.65;
  const oldScreen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.72, 0.46)), trackMat(new THREE.MeshBasicMaterial({ color: '#3DE0A8' }))); oldScreen.position.set(0, 0.08, 0.36); oldPc.add(oldScreen);
  root.add(oldPc);
  interactables.push({ id: 'abandoned-pc', label: 'Old CRT Terminal', prompt: 'Inspect abandoned note', x: 44.8, y: 3.3, z: -18.8, radius: 3.8, type: 'abandoned-pc', active: true });

  // Ornate Chrono-Reverse Dial: sculpted pedestal, REAL beveled toothed gears, 3 offset hands!
  const clockGroup = new THREE.Group(); clockGroup.position.set(56.5, 7.55, -26.5); clockGroup.rotation.y = -0.9;
  const clockTex = trackTex(makeCanvasTexture(512, 512, (ctx, w, h) => {
    const cx = w / 2; const cy = h / 2;
    const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 244);
    bg.addColorStop(0, '#0C1826'); bg.addColorStop(1, '#060D16');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, 242, 0, Math.PI * 2); ctx.fill();
    // Chapter rings
    ctx.strokeStyle = 'rgba(235,211,149,0.52)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 212, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 148, 0, Math.PI * 2); ctx.stroke();
    // 60 crisp minute tick marks
    for (let m = 0; m < 60; m++) {
      const a = (m / 60) * Math.PI * 2;
      const inner = m % 5 === 0 ? 196 : 204;
      ctx.strokeStyle = m % 5 === 0 ? '#FFE6A3' : 'rgba(228,245,255,0.45)';
      ctx.lineWidth = m % 5 === 0 ? 3.5 : 1.5;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner); ctx.lineTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 212); ctx.stroke();
    }
    ctx.fillStyle = '#E4F5FF'; ctx.font = '700 30px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    // Counter-clockwise Roman numerals matching "WHERE TIME RUNS BACKWARDS"!
    ['XII', 'XI', 'X', 'IX', 'VIII', 'VII', 'VI', 'V', 'IV', 'III', 'II', 'I'].forEach((rn, i) => {
      const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(rn, cx + Math.cos(ang) * 173, cy + Math.sin(ang) * 173);
    });
  }));
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.38, 48)), trackMat(new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }))));
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.44, 0.14, 14, 56)), goldTrimMat));
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.6, 0.06, 10, 56)), darkMetalMat));
  const clockHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.92, 0.032, 8, 56)), runeMat); clockGroup.add(clockHalo);

  // REAL beveled toothed brass clockwork gears behind subtle glass cover!
  const bronzeMat = trackMat(new THREE.MeshStandardMaterial({ color: '#C48A5A', emissive: '#3D2714', emissiveIntensity: 0.22, roughness: 0.28, metalness: 0.9 }));
  const gearA = new THREE.Mesh(trackGeo(createToothedGearGeometry(0.72, 16, 0.34, 0.06)), goldTrimMat); gearA.position.set(-0.56, -0.34, 0.05);
  const gearB = new THREE.Mesh(trackGeo(createToothedGearGeometry(0.5, 12, 0.22, 0.06)), bronzeMat); gearB.position.set(0.52, 0.42, 0.05);
  const gearC = new THREE.Mesh(trackGeo(createToothedGearGeometry(0.36, 10, 0.14, 0.06)), goldTrimMat); gearC.position.set(0.68, -0.44, 0.05);
  clockGroup.add(gearA, gearB, gearC);

  const minuteHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.085, 1.56, 0.05)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
  minuteHand.geometry.translate(0, 0.68, 0); minuteHand.position.z = 0.12;
  const hourHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.115, 1.04, 0.05)), runeMat);
  hourHand.geometry.translate(0, 0.44, 0); hourHand.position.z = 0.16;
  const secHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.032, 1.82, 0.03)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFBE6B' })));
  secHand.geometry.translate(0, 0.72, 0); secHand.position.z = 0.19;
  clockGroup.add(minuteHand, hourHand, secHand);
  // Central brass pin + subtle reflective crystal cover
  clockGroup.add(new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 14)).rotateX(Math.PI / 2), goldTrimMat));
  const clockGlass = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.38, 48)), trackMat(new THREE.MeshPhysicalMaterial({ color: '#D2EEFF', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.1, clearcoat: 1.0 })));
  clockGlass.position.z = 0.22; clockGroup.add(clockGlass);

  const clockLight = new THREE.PointLight('#FFE6A3', 2.1, 15, 1.5); clockLight.position.set(0, 0, 2.2); clockGroup.add(clockLight);
  root.add(clockGroup);

  interactables.push({ id: 'backwards-clock', label: 'Chrono-Reverse Dial', prompt: 'Observe the backwards clock', x: 56.5, y: 5.0, z: -26.5, radius: 7.4, type: 'clock', active: true });
  addIslandMesh({ id: 'workshop-spire', label: 'Clock Spire', subtitle: 'Floating Shard', x: 56.5, y: 4.0, z: -26.5, radius: 3.8, color: '#FFE6A3' }, 8, 5.2);
  // Clean elevated bridge + stone abutment pad clearing island rim (ZERO terrain wedge clipping!)
  addSlab('br-workshop-spire', 49.4, 2.86, -24.1, 52.85, 4.46, -25.45, 2.8, true);
  const abutment = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.2, 0.45, 1.2)), ashlarMat);
  abutment.position.set(53.05, 4.35, -25.5); abutment.rotation.y = -0.35; root.add(abutment);

  // -------------------------------------------------------------------------
  // 7. ISLAND 04 — THE WISHING WELL (Coursed Stone Blocks, Timber Roof, 24 Lanterns!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Send a Message to the Sky', x: 0, y: 1.5, z: -56, radius: 14, color: '#FFE6A3' }, 14, 6.3);
  addSteppingStairs('br-origin-well', 0, 0.25, -20.8, 0, 1.7, -43, 5, 3.6);

  const wellGroup = new THREE.Group(); wellGroup.position.set(0, 1.85, -56);
  // Inner core dark cylinder + coursed InstancedMesh ashlar stone blocks!
  const wellCore = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(2.55, 2.75, 1.55, 24)), ashlarMat); wellCore.position.y = 0.78;
  const blockGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.38, 0.42));
  const blockInst = new THREE.InstancedMesh(blockGeo, ashlarMat, 48);
  const bd = new THREE.Object3D(); let bi = 0;
  for (let row = 0; row < 2; row++) {
    const n = 24;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + row * (Math.PI / n);
      bd.position.set(Math.cos(a) * 2.74, 0.3 + row * 0.44, Math.sin(a) * 2.74);
      bd.rotation.set(0, -a + Math.PI / 2, 0);
      bd.updateMatrix(); blockInst.setMatrixAt(bi++, bd.matrix);
    }
  }
  blockInst.instanceMatrix.needsUpdate = true;
  const wellRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.68, 0.28, 12, 36)), flagstoneMat); wellRim.rotation.x = Math.PI / 2; wellRim.position.y = 1.58;
  const wellWater = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.5, 32)), splashPoolMat); wellWater.rotation.x = -Math.PI / 2; wellWater.position.y = 1.48;
  // Timber pulley beam + iron crank + coiled rope + bucket
  const crossBeam = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8)), timberMat); crossBeam.rotation.z = Math.PI / 2; crossBeam.position.y = 4.55;
  const rope = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.025, 0.025, 2.0, 6)), goldTrimMat); rope.position.y = 3.55;
  const bucket = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.24, 0.48, 10)), timberMat); bucket.position.y = 2.4;
  // Hanging warm wrought-iron lantern beneath roof eaves (ZERO cyan cone blob hotspot!)
  const hangChain = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 6)), darkMetalMat); hangChain.position.set(0, 4.18, 0.9);
  const hangGlass = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.18, 0)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))); hangGlass.position.set(0, 3.82, 0.9);
  const hangCap = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.24, 0.16, 6)), darkMetalMat); hangCap.position.set(0, 3.98, 0.9);

  wellGroup.add(wellCore, blockInst, wellRim, wellWater, crossBeam, rope, bucket, hangChain, hangGlass, hangCap);
  [-2.5, 2.5].forEach((px) => {
    const pil = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 3.7, 0.36)), timberMat); pil.position.set(px, 3.25, 0); wellGroup.add(pil);
    const brace = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 1.1, 0.18)), timberMat); brace.position.set(px * 0.85, 4.25, 0); brace.rotation.z = px > 0 ? 0.68 : -0.68; wellGroup.add(brace);
  });
  const roof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(4.05, 1.85, 6)), timberMat); roof.position.y = 5.45;
  const roofTrim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.88, 0.07, 6, 6)), goldTrimMat); roofTrim.rotation.x = Math.PI / 2; roofTrim.rotation.z = Math.PI / 6; roofTrim.position.y = 4.58;
  wellGroup.add(roof, roofTrim);

  const wellWaterLight = new THREE.PointLight('#78DCE8', 2.8, 18, 1.4); wellWaterLight.position.y = 2.4; wellGroup.add(wellWaterLight);
  const wellAmberLight = new THREE.PointLight('#FFE6A3', 3.4, 22, 1.3); wellAmberLight.position.set(0, 3.7, 1.2); wellGroup.add(wellAmberLight);
  addContactShadow(0, 1.84, -56, 4.2, 4.2, 0.68);
  root.add(wellGroup);

  // 22 ribbed warm amber-gradient glowing paper sky lanterns drifting across the nebula sky!
  const lanternTex = trackTex(makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, '#FFAE42'); g.addColorStop(0.35, '#FFE08A'); g.addColorStop(1, '#FFF4CE');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(130, 72, 24, 0.28)'; ctx.lineWidth = 3;
    for (let y = 22; y < h; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }));
  const skyLanterns: { mesh: THREE.Mesh; baseX: number; baseZ: number; offset: number; speed: number }[] = [];
  for (let i = 0; i < 22; i++) {
    const lm = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.17, 0.12, 0.3, 12)), trackMat(new THREE.MeshBasicMaterial({ map: lanternTex, transparent: true, opacity: 0.9 })));
    const a = (i / 22) * Math.PI * 2;
    const rad = 5.6 + (i % 4) * 3.2;
    const lx = Math.cos(a) * rad; const lz = -56 + Math.sin(a) * rad;
    lm.position.set(lx, 3.8 + (i % 6) * 2.4, lz); root.add(lm);
    skyLanterns.push({ mesh: lm, baseX: lx, baseZ: lz, offset: i * 1.15, speed: 0.42 + Math.random() * 0.45 });
  }

  // Illuminated lily pads & glowing koi fish swimming peacefully around Wishing Well!
  const koiGroup: { mesh: THREE.Mesh; ang: number; rad: number; spd: number }[] = [];
  for (let p = 0; p < 7; p++) {
    const a = (p / 7) * Math.PI * 2 + 0.3;
    const pad = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.55 + (p % 2) * 0.2, 14, 0.25, Math.PI * 1.85)), trackMat(new THREE.MeshStandardMaterial({ color: '#1F5C4A', emissive: '#113A2F', emissiveIntensity: 0.45, roughness: 0.72 })));
    pad.rotation.x = -Math.PI / 2; pad.position.set(Math.cos(a) * 5.2, 1.86, -56 + Math.sin(a) * 5.2);
    root.add(pad);
  }
  const wellLake = new THREE.Mesh(trackGeo(new THREE.RingGeometry(2.8, 7.6, 48)), splashPoolMat);
  wellLake.rotation.x = -Math.PI / 2; wellLake.position.set(0, 1.84, -56); root.add(wellLake);
  for (let f = 0; f < 5; f++) {
    const fish = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.1, 0.34, 4, 8)).rotateX(Math.PI / 2), trackMat(new THREE.MeshBasicMaterial({ color: f % 2 ? '#FFE6A3' : '#78DCE8' })));
    root.add(fish);
    koiGroup.push({ mesh: fish, ang: (f / 5) * Math.PI * 2, rad: 4.3 + (f % 3) * 0.9, spd: 0.32 + (f % 2) * 0.14 });
  }

  colliders.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 });
  interactables.push({ id: 'wishing-well', label: 'The Wishing Well', prompt: 'Leave a wish (Star Lantern)', x: 0, y: 2.8, z: -56, radius: 5.5, type: 'wishing-well', active: true });

  // -------------------------------------------------------------------------
  // 8. REAL MISTY WATERFALL & HIDDEN GROTTO (Cascading Right Across Arch!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'waterfall-ledge', label: 'Misty Waterfall', subtitle: 'Something Hides Behind It', x: -24, y: 2.0, z: -48, radius: 9.2, color: '#78DCE8' }, 12, 7.8);
  addSteppingStairs('br-origin-wf', -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3.0);

  // Smooth displaced basalt rock cliff archway (ZERO hovering folded-tarp mound!)
  const cliffArch = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(5.1, 1.35, 18, 36, Math.PI)), rockMat);
  cliffArch.position.set(-24, 2.1, -52.2); cliffArch.scale.set(1.12, 1.08, 1.65);
  root.add(cliffArch);
  [-30.2, -17.8].forEach((cx, i) => {
    const boulder = new THREE.Mesh(trackGeo(createSculptedRockGeometry(2.6, 5.2 + i * 2.1, 3)), rockMat);
    boulder.scale.set(1.15, 1.35, 1.4); boulder.position.set(cx, 3.6, -52.2); root.add(boulder);
  });
  // Smooth displaced basalt boulders crowning the waterfall lip (NO stealth-bomber wedge!)
  [-27.2, -24, -20.8].forEach((bx, i) => {
    const crest = new THREE.Mesh(trackGeo(createSculptedRockGeometry(2.1 + (i === 1 ? 0.5 : 0), 8.2 + i * 2.3, 3)), rockMat);
    crest.scale.set(1.25, 0.58, 1.05); crest.position.set(bx, 7.6 + (i === 1 ? 0.35 : 0), -52.4); root.add(crest);
  });

  // Sparkling waterfall mist/spray droplets around crest & plunge pool
  const sprayCount = quality === 'low' ? 60 : 120;
  const sprayPos = new Float32Array(sprayCount * 3);
  for (let i = 0; i < sprayCount; i++) {
    sprayPos[i * 3] = -24 + (Math.random() - 0.5) * 9.0;
    sprayPos[i * 3 + 1] = 2.2 + Math.random() * 5.2;
    sprayPos[i * 3 + 2] = -49.5 + (Math.random() - 0.5) * 1.6;
  }
  const sprayGeo = trackGeo(new THREE.BufferGeometry()); sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
  root.add(new THREE.Points(sprayGeo, trackMat(new THREE.PointsMaterial({ size: 0.28, map: cyanGlowTex, color: '#E4F5FF', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }))));

  // WIDE translucent dual-layer GLSL waterfall curtain tucked CLEANLY beneath mossy crest boulders (zero top edge!)
  const wfCurtainMain = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(9.6, 16.5, 8, 16)), waterfallMat);
  wfCurtainMain.position.set(-24, -0.8, -50.1);
  const wfCurtainVeil = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(7.2, 8.2, 6, 12)), waterfallMat);
  wfCurtainVeil.position.set(-24, 3.6, -49.7); wfCurtainVeil.rotation.y = 0.04;
  // Soft mist plumes billowing at plunge base & crest lip
  for (let m = 0; m < 4; m++) {
    const mist = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.36, depthWrite: false, blending: THREE.AdditiveBlending })));
    mist.position.set(-26.8 + m * 1.85, 2.6 + (m % 2) * 0.45, -49.4); mist.scale.set(5.4, 3.4, 1); root.add(mist);
  }
  const wfPool = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(5.6, 40)), splashPoolMat);
  wfPool.rotation.x = -Math.PI / 2; wfPool.position.set(-24, 2.38, -46.8);
  root.add(wfCurtainMain, wfCurtainVeil, wfPool);

  addIslandMesh({ id: 'hidden-grotto', label: 'Hidden Grotto', subtitle: 'Behind the Waterfall', x: -24, y: 2.1, z: -57.5, radius: 5.8, color: '#FFE6A3' }, 10, 8.5, rockMat);
  addSlab('wf-pass', -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, true, '#253642');
  const grottoLight = new THREE.PointLight('#3DE0A8', 5.2, 24, 1.25); grottoLight.position.set(-24, 4.9, -56.2); root.add(grottoLight);
  const grottoBounceL = new THREE.PointLight('#78DCE8', 2.6, 16, 1.3); grottoBounceL.position.set(-27.2, 4.2, -57.2); root.add(grottoBounceL);
  const grottoBounceR = new THREE.PointLight('#3DE0A8', 2.4, 16, 1.3); grottoBounceR.position.set(-20.8, 4.2, -57.2); root.add(grottoBounceR);

  // Enclosed damp basalt cavern ceiling & side walls illuminated softly from within!
  const caveDome = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(6.6, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#335B6A', emissive: '#143C4A', emissiveIntensity: 0.78, map: rockTex.map, normalMap: rockTex.normalMap, roughness: 0.62, side: THREE.BackSide }))
  );
  caveDome.position.set(-24, 2.0, -57.5);
  caveDome.rotation.y = Math.PI * 0.5;
  // Stalactites seated cleanly INTO the actual curved dome ceiling!
  for (let st = 0; st < 7; st++) {
    const a = (st / 7) * Math.PI * 2;
    const rr = 3.1;
    const ceilY = 2.0 + Math.sqrt(Math.max(0.5, 6.6 * 6.6 - rr * rr));
    const h = 0.95 + (st % 3) * 0.35;
    const stal = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.28 + (st % 2) * 0.12, h, 8)), rockMat);
    stal.rotation.x = Math.PI; stal.position.set(-24 + Math.cos(a) * rr, ceilY - h * 0.42, -57.5 + Math.sin(a) * rr);
    root.add(stal);
  }
  root.add(caveDome);
  // Low stone plinth cradling the Aqua Prism relic cleanly inside the cave!
  const grottoPlinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.85, 1.15, 0.55, 16)), ashlarMat);
  grottoPlinth.position.set(-24, 2.58, -57.5); root.add(grottoPlinth);

  // Clustered curved-stem fluted bioluminescent mushrooms (ZERO cartoon half-spheres!)
  const mushCluster = [
    { x: -26.4, z: -56.4, h: 0.65, r: 0.28, c: '#3DE0A8', tilt: 0.14 },
    { x: -26.0, z: -56.7, h: 0.38, r: 0.16, c: '#78DCE8', tilt: -0.18 },
    { x: -21.6, z: -56.6, h: 0.58, r: 0.24, c: '#78DCE8', tilt: -0.12 },
    { x: -22.1, z: -56.9, h: 0.34, r: 0.14, c: '#3DE0A8', tilt: 0.22 },
  ];
  mushCluster.forEach((mc) => {
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0), new THREE.Vector3(Math.sin(mc.tilt) * mc.h * 0.4, mc.h * 0.5, 0),
      new THREE.Vector3(Math.sin(mc.tilt) * mc.h * 0.85, mc.h, 0),
    ]);
    const mg = new THREE.Group(); mg.position.set(mc.x, 2.32, mc.z);
    mg.add(new THREE.Mesh(trackGeo(createTaperedTube(stemCurve, 6, mc.r * 0.22, mc.r * 0.12, 7)), trackMat(new THREE.MeshStandardMaterial({ color: '#B4CFD8', roughness: 0.7 }))));
    const cap = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(mc.r, mc.r * 0.58, 12, 1, true)), trackMat(new THREE.MeshStandardMaterial({ color: mc.c, emissive: mc.c, emissiveIntensity: 0.55, roughness: 0.4, side: THREE.DoubleSide })));
    cap.position.set(Math.sin(mc.tilt) * mc.h * 0.85, mc.h + mc.r * 0.18, 0); cap.rotation.z = -mc.tilt * 0.6;
    const gill = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(mc.r * 0.94, 12)), trackMat(new THREE.MeshBasicMaterial({ color: '#E4F5FF', transparent: true, opacity: 0.5 })));
    gill.rotation.x = Math.PI / 2; gill.position.set(cap.position.x, mc.h + 0.04, 0);
    mg.add(cap, gill); root.add(mg);
    addContactShadow(mc.x, 2.28, mc.z, mc.r * 1.4, mc.r * 1.4, 0.5);
  });

  // -------------------------------------------------------------------------
  // 9. ISLAND 05 — THE UNKNOWN (Stepped Carved Archway + Cantilevered Sanctuary!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'unknown', label: 'The Unknown', subtitle: 'Sanctuary Behind the Mist', x: 0, y: 9.5, z: -108, radius: 17, color: '#78DCE8' }, 20, 9.2);
  addSteppingStairs('br-well-unknown', 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);

  // Quantum Staircase routed FAR WEST (-48 -> -34) so zero floating rectangle haunts Hidden Grotto!
  const quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6; const t1 = (i + 0.85) / 6;
    quantumSteps.push({ ...addSlab(`quantum-${i}`, -46 + 12 * t0, 4.0 + 5.7 * t0, -38 - 58 * t0, -46 + 12 * t1, 4.0 + 5.7 * t1, -38 - 58 * t1, 3.0, false, '#2E4354'), visibleAlpha: 0 });
  }

  // Carved Beveled Unknown Gate (5 sockets seated cleanly BELOW HUD title safe zone!)
  const gateGroup = new THREE.Group(); gateGroup.position.set(0, 9.8, -108.5);
  const step1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.8, 0.32, 5.2)), ashlarMat); step1.position.set(0, 0.16, 1.1);
  const step2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(10.6, 0.32, 4.0)), flagstoneMat); step2.position.set(0, 0.48, 0.6);
  const archL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.65, 8.6, 1.65)), ashlarMat); archL.position.set(-3.55, 4.5, 0);
  const archR = archL.clone(); archR.position.x = 3.55;
  const pilL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 8.0, 1.95)), darkMetalMat); pilL.position.set(-3.55, 4.5, 0.08);
  const pilR = pilL.clone(); pilR.position.x = 3.55;
  const archTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(10.2, 1.65, 2.0)), ashlarMat); archTop.position.set(0, 8.65, 0);
  const cornice = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.0, 0.32, 2.55)), darkMetalMat); cornice.position.set(0, 9.55, 0.05);
  const goldBand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.8, 0.12, 2.1)), goldTrimMat); goldBand.position.set(0, 7.82, 0.05);
  const archTrimL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 7.6, 0.1)), runeMat); archTrimL.position.set(-2.74, 4.2, 0.88);
  const archTrimR = archTrimL.clone(); archTrimR.position.x = 2.74;
  const astragal = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 7.4, 0.55)), goldTrimMat); astragal.position.set(0, 4.1, 0.12);
  gateGroup.add(step1, step2, archL, archR, pilL, pilR, archTop, cornice, goldBand, archTrimL, archTrimR, astragal);

  [-5.6, 5.6].forEach((bx) => addLantern(bx, 9.8, -105.8, true));

  const doorMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1B2C3E', emissive: '#0E2034', emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.54 }));
  const doorLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.78, 7.6, 0.52)), doorMat); doorLeft.position.set(-1.39, 4.1, 0);
  const doorRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.78, 7.6, 0.52)), doorMat); doorRight.position.set(1.39, 4.1, 0);
  gateGroup.add(doorLeft, doorRight);

  // 5 recessed circular sockets neatly arrayed along lower lintel tympanum (well below title!)
  const doorSockets: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const sx = (i - 2) * 1.48;
    const bezel = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.36, 0.05, 8, 24)), goldTrimMat);
    bezel.position.set(sx, 8.65, 1.02); gateGroup.add(bezel);
    const lit = initialFragments.length > i;
    const sock = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.28, 1)),
      trackMat(new THREE.MeshStandardMaterial({
        color: lit ? '#3DE0A8' : '#0A1014',
        emissive: lit ? '#3DE0A8' : '#000000',
        emissiveIntensity: lit ? 2.0 : 0.0,
        roughness: lit ? 0.16 : 0.9,
        metalness: lit ? 0.2 : 0.04,
      }))
    );
    sock.position.set(sx, 8.65, 1.06); gateGroup.add(sock); doorSockets.push(sock);
  }
  const unknownGateLight = new THREE.PointLight('#78DCE8', initiallyUnlocked ? 4.2 : 2.6, 32, 1.3);
  unknownGateLight.position.set(0, 4.8, 4.2); gateGroup.add(unknownGateLight);

  // Two Giant Ancient Guardian Statues flanking The Unknown gate (eyes open at 4/5 fragments!)
  const statueEyeMats: THREE.MeshBasicMaterial[] = [];
  const ancientRunes: THREE.Mesh[] = [];
  const brokenPillars: { mesh: THREE.Mesh; basePos: THREE.Vector3; alignedPos: THREE.Vector3 }[] = [];
  [-7.2, 7.2].forEach((sx, si) => {
    const st = new THREE.Group(); st.position.set(sx, 0.2, 1.2); st.rotation.y = si === 0 ? 0.34 : -0.34;
    const base = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 2.2, 2.2)), ashlarMat); base.position.y = 1.1;
    const bust = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.9, 3.6, 1.5)), ashlarMat); bust.position.y = 4.0;
    const head = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.95, 16, 12)), ashlarMat); head.scale.set(0.86, 1.18, 0.92); head.position.y = 6.7;
    const eyeMat = trackMat(new THREE.MeshBasicMaterial({ color: initialFragments.length >= 4 ? '#3DE0A8' : '#0A1014' }));
    statueEyeMats.push(eyeMat);
    [-0.3, 0.3].forEach((ex) => {
      const eye = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.14, 10, 8)), eyeMat);
      eye.scale.set(1.2, 0.45, 0.5); eye.position.set(ex, 6.78, 0.8); st.add(eye);
    });
    st.add(base, bust, head); gateGroup.add(st);

    // Floating rune pillars that glow at 1/5 and align at 2/5 fragments
    const rp = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.45, 0)), trackMat(new THREE.MeshBasicMaterial({ color: '#78DCE8', transparent: true, opacity: initialFragments.length >= 1 ? 0.9 : 0.14 })));
    rp.position.set(sx * 0.65, 3.2, 4.2); gateGroup.add(rp); ancientRunes.push(rp);

    const bp = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.0, 2.6, 1.0)), ashlarMat);
    const alignedPos = new THREE.Vector3(sx * 1.25, 1.4, -2.6);
    const basePos = new THREE.Vector3(sx * 1.45, 4.8 + si * 1.2, -4.4);
    bp.position.copy(initialFragments.length >= 2 ? alignedPos : basePos);
    bp.rotation.z = initialFragments.length >= 2 ? 0 : (si === 0 ? 0.42 : -0.36);
    gateGroup.add(bp);
    brokenPillars.push({ mesh: bp, basePos, alignedPos });
  });

  for (let m = 0; m < 4; m++) {
    const mist = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: cloudTex, color: '#78DCE8', transparent: true, opacity: 0.34, depthWrite: false })));
    mist.position.set((m - 1.5) * 4.2, 1.3, 2.5 + (m % 2) * 1.2); mist.scale.set(10, 4.0, 1); gateGroup.add(mist);
  }
  root.add(gateGroup);

  const doorCollider: CylinderCollider = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  if (!initiallyUnlocked) colliders.push(doorCollider);
  else astragal.visible = false;
  interactables.push({ id: 'unknown-door', label: 'The Locked Iris Gate', prompt: 'Inspect the 5-Socket Seal', x: 0, y: 11.2, z: -106.5, radius: 5.5, type: 'unknown-door', active: !initiallyUnlocked });

  // Grand Climax: Grounded Cantilevered Brass Yoke Armillary Dais (ZERO gaps, ZERO white blowout!)
  const sanctuaryGroup = new THREE.Group(); sanctuaryGroup.position.set(0, 9.8, -118);
  const dais1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(5.2, 5.6, 0.45, 40)), ashlarMat); dais1.position.y = 0.22;
  const dais2 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.8, 4.2, 0.45, 40)), flagstoneMat); dais2.position.y = 0.65;
  // Sculpted cantilevered brass yoke cradle connecting dais2 (y: 0.85) solidly UP to ring equator pivots (y: 4.55)!
  const pivotY = 4.55;
  [-2.62, 2.62].forEach((tx) => {
    const leg = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 3.8, 0.38)), darkMetalMat); leg.position.set(tx, 2.75, 0);
    const inlay = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 3.4, 0.42)), goldTrimMat); inlay.position.set(tx, 2.75, 0);
    const baseFoot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.44, 0.36, 10)), goldTrimMat); baseFoot.position.set(tx, 1.0, 0);
    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 12)).rotateZ(Math.PI / 2), goldTrimMat); cap.position.set(tx * 0.94, pivotY, 0);
    sanctuaryGroup.add(leg, inlay, baseFoot, cap);
  });
  const vortex = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(2.15, 64)), vortexMat); vortex.position.y = pivotY;
  const sRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.18, 0.075, 12, 64)), goldTrimMat); sRing1.position.y = pivotY;
  const sRing2 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.44, 0.048, 12, 64)), runeMat); sRing2.position.y = pivotY; sRing2.rotation.x = Math.PI * 0.42;
  const sRing3 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.7, 0.036, 10, 64)), goldTrimMat); sRing3.position.y = pivotY; sRing3.rotation.y = Math.PI * 0.35;
  const sLight = new THREE.PointLight('#3DE0A8', 2.8, 24, 1.4); sLight.position.y = pivotY;
  const sDaisBounce = new THREE.PointLight('#3DE0A8', 2.8, 14, 1.3); sDaisBounce.position.set(0, 2.1, 0.4);
  sanctuaryGroup.add(sDaisBounce);

  // 4 carved sanctuary ruin pillars with slim gold pin cradles holding miniature relics + dais rune conduits!
  for (let p = 0; p < 4; p++) {
    const a = p * (Math.PI * 0.5) + Math.PI * 0.25;
    const px = Math.cos(a) * 5.9; const pz = Math.sin(a) * 5.9;
    const ph = 2.6 + (p % 2) * 0.8;
    const pl = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, ph, 0.55)), ashlarMat); pl.position.set(px, ph * 0.5, pz);
    const cap = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.72, 0.14, 0.72)), goldTrimMat); cap.position.set(px, ph + 0.07, pz);
    const pin = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.035, 0.06, 0.36, 8)), goldTrimMat); pin.position.set(px, ph + 0.3, pz);
    const gem = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.18, 0)), trackMat(new THREE.MeshStandardMaterial({ color: p % 2 ? '#FFE6A3' : '#3DE0A8', emissive: p % 2 ? '#FFE6A3' : '#3DE0A8', emissiveIntensity: 0.95, roughness: 0.12 })));
    gem.scale.set(0.75, 1.35, 0.75); gem.position.set(px, ph + 0.56, pz);
    const conduit = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.03, 1.15)), runeMat);
    conduit.position.set(Math.cos(a) * 4.32, 0.46, Math.sin(a) * 4.32); conduit.rotation.y = -a + Math.PI / 2;
    sanctuaryGroup.add(pl, cap, pin, gem, conduit);
  }
  sanctuaryGroup.add(dais1, dais2, vortex, sRing1, sRing2, sRing3, sLight);
  sanctuaryGroup.visible = initiallyUnlocked;
  root.add(sanctuaryGroup);
  interactables.push({ id: 'sanctuary-core', label: 'Heart of the Iris', prompt: 'Awaken the Universe (Secret Ending)', x: 0, y: 11.4, z: -115.5, radius: 5.5, type: 'sanctuary-core', active: initiallyUnlocked });

  // -------------------------------------------------------------------------
  // 10. ARTICULATED DRIFTING ASTRONAUT (Lunar Regolith, Reflective Visor, PLSS, Tether!)
  // -------------------------------------------------------------------------
  addIslandMesh({ id: 'astronaut-ledge', label: 'Outer Drift Ledge', subtitle: 'Quiet Orbit', x: 46, y: 4.5, z: -2, radius: 5.4, color: '#78DCE8' }, 10, 10.4, regolithMat);
  addSteppingStairs('br-workshop-astro', 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);

  const astroGroup = new THREE.Group(); astroGroup.position.set(46.2, 7.6, -2.0);
  const suitMat = trackMat(new THREE.MeshStandardMaterial({ color: '#DAE4EE', roughness: 0.62, metalness: 0.14 }));
  const jointMat = trackMat(new THREE.MeshStandardMaterial({ color: '#394654', roughness: 0.55, metalness: 0.45 }));

  // Torso + chest control console + telemetry LEDs
  const torso = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.46, 0.42, 1.05, 16)), suitMat);
  const chestPlate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.42, 0.16)), darkMetalMat); chestPlate.position.set(0, 0.16, 0.42);
  ['#3DE0A8', '#FFE6A3', '#78DCE8'].forEach((col, i) => {
    const pip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.08, 0.04)), trackMat(new THREE.MeshBasicMaterial({ color: col })));
    pip.position.set((i - 1) * 0.14, 0.22, 0.52); astroGroup.add(pip);
  });
  const helmet = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.48, 24, 20)), suitMat); helmet.position.y = 0.96;
  const collar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.43, 0.06, 10, 24)), goldTrimMat); collar.rotation.x = Math.PI / 2; collar.position.y = 0.56;
  // Physical reflective curved visor catching PMREM twilight stars & nebula!
  const visor = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.39, 24, 18)), trackMat(new THREE.MeshPhysicalMaterial({ color: '#0A2230', roughness: 0.04, metalness: 0.96, clearcoat: 1.0, envMapIntensity: 2.2 })));
  visor.position.set(0, 0.98, 0.24); visor.scale.set(0.95, 0.78, 0.76);

  // PLSS life-support backpack + thrusters + antenna + blinking beacon
  const pack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.76, 0.96, 0.46)), suitMat); pack.position.set(0, 0.1, -0.52);
  const packTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.36, 0.5)), darkMetalMat); packTrim.position.set(0, 0.28, -0.54);
  const antenna = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.92, 6)), darkMetalMat); antenna.position.set(-0.28, 0.98, -0.52);
  const beacon = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.07, 8, 8)), trackMat(new THREE.MeshBasicMaterial({ color: '#FFE6A3' }))); beacon.position.set(-0.28, 1.44, -0.52);

  // Smooth articulated CapsuleGeometry arms/legs, gimbal joints, curved tether anchored to ledge pylon!
  [-1, 1].forEach((side) => {
    const sh = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.19, 14, 12)), jointMat); sh.position.set(side * 0.52, 0.38, 0);
    const arm = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.115, 0.44, 6, 10)), suitMat); arm.position.set(side * 0.65, 0.14, 0.14); arm.rotation.set(0.3, 0, side * -0.34);
    const cuff = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.11, 0.025, 8, 14)), goldTrimMat); cuff.position.set(side * 0.74, -0.06, 0.22); cuff.rotation.x = Math.PI / 2;
    const glove = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.12, 12, 10)), jointMat); glove.position.set(side * 0.75, -0.08, 0.23);
    astroGroup.add(cuff);
    const leg = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.145, 0.5, 6, 10)), suitMat); leg.position.set(side * 0.23, -0.82, 0.08 * side); leg.rotation.x = side * 0.16;
    const knee = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.15, 0.03, 8, 18)), jointMat); knee.position.set(side * 0.23, -0.82, 0.08 * side); knee.rotation.x = Math.PI / 2;
    const boot = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.13, 0.18, 6, 10)).rotateX(Math.PI / 2), jointMat); boot.position.set(side * 0.23, -1.22, 0.14 + 0.08 * side);
    astroGroup.add(sh, arm, glove, leg, knee, boot);
  });

  // Grounded ledge anchor pylon & softly sagging catenary tether cord (NO stiff ruler stick or head halo!)
  const pylon = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.08, 0.14, 0.48, 8)), darkMetalMat); pylon.position.set(44.1, 4.98, -1.35); root.add(pylon);
  const tether = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.3, -0.1, -0.35), new THREE.Vector3(-1.05, -1.55, 0.18), new THREE.Vector3(-1.65, -2.18, 0.48), new THREE.Vector3(-2.1, -2.38, 0.65),
  ]), 18, 0.022, 6, false)), goldTrimMat);
  const beaconGlow = new THREE.Sprite(trackMat(new THREE.SpriteMaterial({ map: goldGlowTex, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending })));
  beaconGlow.position.set(-0.28, 1.44, -0.52); beaconGlow.scale.set(0.65, 0.65, 1);
  const astroLight = new THREE.PointLight('#78DCE8', 2.8, 14, 1.4); astroLight.position.set(0.8, 1.4, 2.2);
  astroGroup.rotation.z = 0.08;
  astroGroup.add(torso, chestPlate, helmet, collar, visor, pack, packTrim, antenna, beacon, beaconGlow, tether, astroLight);
  root.add(astroGroup);
  addContactShadow(46.2, 4.82, -2.0, 1.25, 1.25, 0.45);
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
  // 11. FIVE UNIQUE BIOME IRIS FRAGMENTS (Single Source of Truth: FRAGMENT_SPECS)
  // -------------------------------------------------------------------------
  const fragments = new Map<string, FragmentVisual>();
  FRAGMENT_SPECS.forEach((fc) => {
    const collected = initialFragments.includes(fc.id);
    const vis = buildIrisCrystal(fc.id, fc.hex, 0.88);
    vis.group.position.set(fc.x, fc.y, fc.z); vis.group.visible = !collected;
    root.add(vis.group);
    fragments.set(fc.id, { id: fc.id, group: vis.group, ringA: vis.ringA, ringB: vis.ringB, baseY: fc.y, collected });
    interactables.push({ id: fc.id, label: fc.name, prompt: `Collect ${fc.name}`, x: fc.x, y: fc.y, z: fc.z, radius: 3.6, type: 'fragment', payload: { fragmentId: fc.id }, active: !collected });
  });

  // 3 Parallel Universe ("The Other Side") Crimson Echo Crystals — puzzle behind the mirror!
  const echoMeshes = new Map<string, THREE.Mesh>();
  const echoCoords = [
    { id: 'echo-1', x: -12, y: 2.2, z: -20 },
    { id: 'echo-2', x: 18, y: 2.4, z: -18 },
    { id: 'echo-3', x: 0, y: 3.6, z: -42 },
  ];
  echoCoords.forEach((ec) => {
    const em = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.55, 0)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#FF4563' }))
    );
    em.position.set(ec.x, ec.y, ec.z); em.visible = false;
    root.add(em); echoMeshes.set(ec.id, em);
    interactables.push({ id: ec.id, label: 'Echo Crystal', prompt: 'Absorb Crimson Echo', x: ec.x, y: ec.y, z: ec.z, radius: 4.0, type: 'echo-crystal', payload: { echoId: ec.id }, active: false });
  });

  // Smooth high-detail floating rocks pushed cleanly out of Archive sightlines!
  const floatingRocks: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 + i * 0.45;
    const dist = 56 + Math.random() * 82;
    let rx = Math.cos(a) * dist; let rz = -36 + Math.sin(a) * dist;
    if (Math.abs(rx + 24) < 15 && rz > -64 && rz < -28) rx += 22;
    const ry = -6 + Math.random() * 28;
    const mesh = new THREE.Mesh(trackGeo(createSculptedRockGeometry(0.9 + Math.random() * 1.7, i * 1.7, 3)), rockMat);
    mesh.position.set(rx, ry, rz); mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    root.add(mesh); floatingRocks.push({ mesh, baseY: ry, phase: Math.random() * 6.28 });
  }

  // Lush wind-swept grass with STRICT exclusion masks around stones, Archive bases, desk, Well & Sanctuary!
  const totalGrass = quality === 'low' ? 2400 : quality === 'medium' ? 4800 : 8400;
  const bladeGeo = trackGeo(new THREE.PlaneGeometry(0.11, 0.54, 1, 3)); bladeGeo.translate(0, 0.27, 0);
  const bp = bladeGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setX(i, bp.getX(i) * (1 - (bp.getY(i) / 0.54) * 0.85));
  const seeds = new Float32Array(totalGrass); for (let i = 0; i < totalGrass; i++) seeds[i] = Math.random();
  bladeGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, totalGrass);
  const dummy = new THREE.Object3D(); const cTmp = new THREE.Color();
  let gi = 0;
  const grassTargets = islands.filter((isl) => ['origin', 'archive', 'workshop', 'wishing-well', 'unknown'].includes(isl.id));
  const perIsland = Math.floor(totalGrass / grassTargets.length);

  const isInsideClearZone = (gx: number, gz: number): boolean => {
    for (const sp of stonePositions) if (Math.hypot(gx - sp.x, gz - sp.z) < 1.25) return true;
    for (const af of archiveFootprints) if (Math.hypot(gx - af.x, gz - af.z) < 4.5) return true;
    if (Math.hypot(gx - 40, gz + 21.8) < 3.8) return true; // Workshop desk
    if (Math.hypot(gx - 0, gz + 56) < 3.6) return true; // Wishing Well
    if (Math.hypot(gx - 0, gz + 118) < 6.4) return true; // Sanctuary dais
    if (Math.abs(gx) < 5.2 && gz < -105.5 && gz > -110.8) return true; // Gate steps
    if (Math.hypot(gx - 0, gz - 18.8) < 3.2) return true; // Keep spawn foreground clean for mobile controls!
    if (Math.hypot(gx - 56.5, gz + 26.5) < 2.8) return true; // Clock Spire
    return false;
  };
  grassTargets.forEach((isl) => {
    for (let k = 0; k < perIsland && gi < totalGrass; k++) {
      const a = Math.random() * Math.PI * 2; const r = Math.sqrt(Math.random()) * (isl.radius - 1.3);
      const gx = isl.x + Math.cos(a) * r; const gz = isl.z + Math.sin(a) * r;
      if (isInsideClearZone(gx, gz)) continue;
      dummy.position.set(gx, isl.y + Math.cos((r / isl.radius) * Math.PI * 0.5) * 0.35, gz);
      dummy.rotation.set(0, Math.random() * Math.PI, 0);
      const s = 0.65 + Math.random() * 0.72; dummy.scale.set(s, s, s); dummy.updateMatrix();
      grassInst.setMatrixAt(gi++, dummy.matrix);
    }
  });
  grassInst.count = gi; grassInst.instanceMatrix.needsUpdate = true; root.add(grassInst);

  // Delicate sparkling wildflowers (3800 matching Workshop monitor code & Night-Ride video meadow!)
  const flowerCount = quality === 'low' ? 1100 : quality === 'medium' ? 2400 : 3800;
  const flPositions = new Float32Array(flowerCount * 3); const flColors = new Float32Array(flowerCount * 3);
  const flSeeds = new Float32Array(flowerCount); const flSizes = new Float32Array(flowerCount);
  const flowerPalette = ['#FFE6A3', '#3DE0A8', '#78DCE8', '#E4F5FF'];
  let fi = 0;
  const pushFl = (fx: number, fy: number, fz: number, colHex: string, sz: number) => {
    flPositions[fi * 3] = fx; flPositions[fi * 3 + 1] = fy; flPositions[fi * 3 + 2] = fz;
    cTmp.set(colHex); flColors[fi * 3] = cTmp.r; flColors[fi * 3 + 1] = cTmp.g; flColors[fi * 3 + 2] = cTmp.b;
    flSeeds[fi] = Math.random(); flSizes[fi] = sz; fi++;
  };
  const pathwayCount = Math.floor(flowerCount * 0.48);
  for (let k = 0; k < pathwayCount && fi < flowerCount; k++) {
    const z = 18 - Math.random() * 24;
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = side * (1.2 + Math.pow(Math.random(), 0.75) * 10.5);
    const norm = Math.min(1, Math.hypot(x, z) / 22);
    pushFl(x, Math.cos(norm * Math.PI * 0.5) * 0.35 + 0.14 + Math.random() * 0.16, z, flowerPalette[k % 4], 0.34 + Math.random() * 0.4);
  }
  grassTargets.forEach((isl) => {
    const remain = Math.floor((flowerCount - pathwayCount) / grassTargets.length);
    for (let k = 0; k < remain && fi < flowerCount; k++) {
      const a = Math.random() * Math.PI * 2; const r = 1.6 + Math.sqrt(Math.random()) * (isl.radius - 2.2);
      pushFl(isl.x + Math.cos(a) * r, isl.y + Math.cos((r / isl.radius) * Math.PI * 0.5) * 0.35 + 0.16 + Math.random() * 0.16, isl.z + Math.sin(a) * r, flowerPalette[(k + fi) % 4], 0.34 + Math.random() * 0.38);
    }
  });
  const flPointGeo = trackGeo(new THREE.BufferGeometry());
  flPointGeo.setAttribute('position', new THREE.BufferAttribute(flPositions.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aColor', new THREE.BufferAttribute(flColors.subarray(0, fi * 3), 3));
  flPointGeo.setAttribute('aSeed', new THREE.BufferAttribute(flSeeds.subarray(0, fi), 1));
  flPointGeo.setAttribute('aSize', new THREE.BufferAttribute(flSizes.subarray(0, fi), 1));
  root.add(new THREE.Points(flPointGeo, flowerMat));

  // Delicate Butterflies (Lumi replaces old hardcoded guide!)
  const wingGeo = trackGeo(new THREE.PlaneGeometry(0.28, 0.28)); wingGeo.translate(0.14, 0, 0);
  const butterflies: ButterflyInstance[] = [];
  const bCount = quality === 'low' ? 12 : 20;
  for (let i = 0; i < bCount; i++) {
    const bg = new THREE.Group();
    const thorax = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.015, 0.12, 4, 6)).rotateX(Math.PI / 2), darkMetalMat);
    const wMat = trackMat(new THREE.MeshBasicMaterial({ map: wingTex, color: i % 2 ? '#78DCE8' : '#3DE0A8', side: THREE.DoubleSide, transparent: true, opacity: 0.78, depthWrite: false }));
    const rw = new THREE.Mesh(wingGeo, wMat); const lw = new THREE.Mesh(wingGeo, wMat); lw.scale.x = -1;
    bg.add(thorax, lw, rw);
    const origin = i > bCount * 0.65 ? new THREE.Vector3((Math.random() - 0.5) * 14, 3.2 + Math.random() * 2.5, -56 + (Math.random() - 0.5) * 14) : new THREE.Vector3((Math.random() - 0.5) * 26, 1.6 + Math.random() * 4.2, 1 + (Math.random() - 0.5) * 24);
    bg.position.copy(origin); root.add(bg);
    butterflies.push({ group: bg, leftWing: lw, rightWing: rw, origin, pos: origin.clone(), scatterVel: new THREE.Vector3(), phase: Math.random() * 6.28, speed: 0.36 + Math.random() * 0.45, radius: 1.8 + Math.random() * 3.8, isGuide: false });
  }

  // Restrained warm-gold & emerald depth-attenuated fireflies (50% cleaner corridor — zero snowstorm!)
  const fireflyCount = quality === 'low' ? 75 : quality === 'medium' ? 140 : 210;
  const ffPos = new Float32Array(fireflyCount * 3); const ffHome = new Float32Array(fireflyCount * 3); const ffCol = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    const x = (Math.random() - 0.5) * 110; const y = 0.9 + Math.random() * 14; const z = -34 + (Math.random() - 0.5) * 120;
    ffPos[i * 3] = ffHome[i * 3] = x; ffPos[i * 3 + 1] = ffHome[i * 3 + 1] = y; ffPos[i * 3 + 2] = ffHome[i * 3 + 2] = z;
    const c = i % 2 === 0 ? new THREE.Color('#FFE6A3') : new THREE.Color('#3DE0A8');
    ffCol[i * 3] = c.r; ffCol[i * 3 + 1] = c.g; ffCol[i * 3 + 2] = c.b;
  }
  const ffGeo = trackGeo(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3)); ffGeo.setAttribute('color', new THREE.BufferAttribute(ffCol, 3));
  root.add(new THREE.Points(ffGeo, trackMat(new THREE.PointsMaterial({ size: 0.24, map: goldGlowTex, vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, blending: THREE.AdditiveBlending }))));

  const wishOrbs: WishStarOrb[] = [];
  const launchWishStar = (wishCount = 1) => {
    for (let k = 0; k < Math.min(3, Math.max(1, wishCount)); k++) {
      const orb = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.36, 1)), trackMat(new THREE.MeshBasicMaterial({ color: k % 2 ? '#FFE6A3' : '#E4F5FF' })));
      const start = new THREE.Vector3(0, 3.6, -56);
      const target = new THREE.Vector3((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      orb.position.copy(start); root.add(orb);
      wishOrbs.push({ mesh: orb, startPos: start, targetPos: target, progress: -k * 0.12, settled: false });
    }
  };

  let doorUnlockProgress = initiallyUnlocked ? 1 : 0; let doorOpening = false; let doorSpotIdx = 0;
  let rippleCursor = 0; let lastWorldTime = 0; let currentFragRatio = initialFragments.length / 5;
  let fragmentPulse = 0; let endingAmt = 0;
  let isOtherSide = false;
  let dreamVisionOn = false;
  let gravityActive = false;
  let currentEvent: DreamEventId | null = null;
  let currentEventProg = 0;
  let frozenEventTime = 0;
  let simTime = 0;

  const applyAtmosphere = (id: AtmosphereId) => {
    const p = ATMOSPHERE_PRESETS[id] || ATMOSPHERE_PRESETS.midnight;
    skyMat.uniforms.uDeepSpace.value.set(p.skyDeep);
    skyMat.uniforms.uMidnight.value.set(p.skyMid);
    skyMat.uniforms.uEmerald.value.set(p.skyHorizon);
    moonLight.color.set(p.moonLight);
    moonLight.intensity = p.moonIntensity;
  };

  const applyUnknownRestoration = (fragCount: number) => {
    ancientRunes.forEach((r) => {
      (r.material as THREE.MeshBasicMaterial).opacity = fragCount >= 1 ? 0.95 : 0.14;
    });
    brokenPillars.forEach((bp, i) => {
      if (fragCount >= 2) {
        bp.mesh.position.copy(bp.alignedPos);
        bp.mesh.rotation.z = 0;
      } else {
        bp.mesh.position.copy(bp.basePos);
        bp.mesh.rotation.z = i === 0 ? 0.42 : -0.36;
      }
    });
    statueEyeMats.forEach((m) => m.color.set(fragCount >= 4 ? '#3DE0A8' : '#0A1014'));
  };

  const setParallelMode = (otherSide: boolean, collectedEchoes: string[] = []) => {
    isOtherSide = otherSide;
    skyMat.uniforms.uParallel.value = otherSide ? 1 : 0;
    planetMat.uniforms.uParallel.value = otherSide ? 1 : 0;
    flowerMat.uniforms.uParallel.value = otherSide ? 1 : 0;
    waterfallMat.uniforms.uReverse.value = otherSide ? 1 : 0;
    lumi.setParallelMode(otherSide);
    giantEyeGroup.visible = otherSide || endingAmt > 0.01;
    if (otherSide) {
      scleraMat.opacity = 0.25;
      giantIrisMat.opacity = 0.35;
    } else if (endingAmt <= 0.01) {
      scleraMat.opacity = 0;
      giantIrisMat.opacity = 0;
    }
    echoMeshes.forEach((mesh, id) => {
      const done = collectedEchoes.includes(id);
      mesh.visible = otherSide && !done;
      const it = interactables.find((i) => i.id === id);
      if (it) it.active = otherSide && !done;
    });
  };

  const setEchoCollected = (id: string) => {
    const m = echoMeshes.get(id);
    if (m) m.visible = false;
    const it = interactables.find((i) => i.id === id);
    if (it) it.active = false;
  };

  const setEventState = (id: DreamEventId | null, progress: number) => {
    if (id === 'frozen-time' && currentEvent !== 'frozen-time') frozenEventTime = lastWorldTime;
    currentEvent = id;
    currentEventProg = progress;
    calfWhale.visible = id === 'celestial-migration';
    waterfallMat.uniforms.uReverse.value = id === 'gravity-reversal' || isOtherSide ? 1 : 0;
    waterfallMat.uniforms.uFreeze.value = id === 'frozen-time' || endingAmt > 0.05 ? 1 : 0;
    if (id === 'frozen-time') waterfallMat.uniforms.uFrozenTime.value = frozenEventTime;
    flowerMat.uniforms.uBloomWave.value = id === 'cosmic-bloom' ? progress : 0;
    if (id === 'the-eclipse') {
      planetMat.uniforms.uPupilMorph.value = Math.sin(progress * Math.PI);
    } else if (endingAmt <= 0.01) {
      planetMat.uniforms.uPupilMorph.value = 0;
    }
  };

  const setDreamVision = (on: boolean) => {
    dreamVisionOn = on;
    quantumSteps.forEach((qs) => {
      if (on) {
        qs.mesh.visible = true;
        (qs.mesh.material as THREE.MeshStandardMaterial).opacity = 0.72;
        qs.slab.active = true;
      }
    });
  };

  const pulseGravity = (_playerPos: THREE.Vector3, active: boolean) => {
    gravityActive = active;
  };

  const setFragmentRatio = (ratio: number) => {
    currentFragRatio = Math.max(0, Math.min(1, ratio));
    skyMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetMat.uniforms.uFragmentRatio.value = currentFragRatio;
    planetHalo.material.opacity = 0.14 + currentFragRatio * 0.16;
  };
  setFragmentRatio(currentFragRatio);

  const setFragmentCollected = (id: string) => {
    const f = fragments.get(id); if (f) { f.collected = true; f.group.visible = false; }
    const inter = interactables.find((it) => it.id === id); if (inter) inter.active = false;
    const total = Array.from(fragments.values()).filter((v) => v.collected).length;
    setFragmentRatio(total / 5); fragmentPulse = 1.0;
    doorSockets.forEach((sock, idx) => {
      const lit = idx < total;
      const sm = sock.material as THREE.MeshStandardMaterial;
      sm.emissiveIntensity = lit ? 2.0 : 0.0;
      sm.emissive.set(lit ? '#3DE0A8' : '#000000');
      sm.color.set(lit ? '#3DE0A8' : '#0A1014');
      sm.roughness = lit ? 0.16 : 0.9;
    });
  };

  const triggerRipple = (x: number, z: number, intensity = 1.0) => {
    (oceanMat.uniforms.uRipples.value as THREE.Vector4[])[rippleCursor].set(x, z, lastWorldTime, intensity);
    rippleCursor = (rippleCursor + 1) % 4;
  };

  const setWakeProgress = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    [skyMat, planetMat, oceanMat, grassMat, waterfallMat, flowerMat, vortexMat, originPortalMat, auroraMat].forEach((m) => {
      if (m.uniforms.uDesaturate) m.uniforms.uDesaturate.value = clamped;
    });
    flowerMat.uniforms.uCollapse.value = clamped;
    const sAttr = starGeo.attributes.position as THREE.BufferAttribute; const ease = clamped * clamped;
    for (let i = 0; i < starCount; i++) {
      sAttr.setXYZ(i, starBasePos[i * 3] * (1 - ease), starBasePos[i * 3 + 1] + (14 - starBasePos[i * 3 + 1]) * ease, starBasePos[i * 3 + 2] + (-45 - starBasePos[i * 3 + 2]) * ease);
    }
    sAttr.needsUpdate = true;
  };

  let frozenCaptured = false;
  const setEndingProgress = (p: number) => {
    endingAmt = Math.max(0, Math.min(1, p));
    if (!frozenCaptured && endingAmt > 0.01) {
      frozenCaptured = true;
      waterfallMat.uniforms.uFrozenTime.value = lastWorldTime;
    }
    waterfallMat.uniforms.uFreeze.value = Math.min(1, endingAmt * 2.4);
    planetMat.uniforms.uPupilMorph.value = endingAmt;
    flowerMat.uniforms.uAscend.value = endingAmt;
    giantEyeGroup.visible = endingAmt > 0.01;
    // Arrange islands harmoniously in a slow ring around the awakened core
    const totalIsl = Math.max(1, islandGroups.length - 1);
    islandGroups.forEach((ig, idx) => {
      if (idx === 0) return;
      const ringA = ((idx - 1) / totalIsl) * Math.PI * 2 + endingAmt * 0.45;
      const ringR = 54;
      const tx = Math.cos(ringA) * ringR;
      const tz = -52 + Math.sin(ringA) * ringR;
      ig.group.position.set(
        ig.base.x + (tx - ig.base.x) * endingAmt * 0.55,
        ig.base.y + Math.sin(endingAmt * Math.PI * 0.5 + idx) * endingAmt * 10,
        ig.base.z + (tz - ig.base.z) * endingAmt * 0.55
      );
    });
    scleraMat.opacity = endingAmt * 0.92;
    giantIrisMat.opacity = endingAmt * 0.96;
    giantEyeGroup.scale.setScalar(1 + endingAmt * 1.45);
    // Ending 03 revelation: Lumi returns straight back into the eye reflection!
    if (endingAmt > 0.1) lumi.flyToEye(giantEyeWorldPos);
  };

  const unlockUnknownDoor = (animate = true) => {
    doorOpening = true; sanctuaryGroup.visible = true; astragal.visible = false;
    const cIdx = colliders.indexOf(doorCollider); if (cIdx >= 0) colliders.splice(cIdx, 1);
    const dInt = interactables.find((i) => i.id === 'unknown-door'); if (dInt) dInt.active = false;
    const sInt = interactables.find((i) => i.id === 'sanctuary-core'); if (sInt) sInt.active = true;
    if (!animate) { doorUnlockProgress = 1; doorLeft.visible = false; doorRight.visible = false; }
    unknownGateLight.intensity = 4.2; unknownGateLight.color.set('#3DE0A8');
  };

  const shiftingDoorState = { group: shiftingGroup, interactable: shiftingInteractable, spotIdx: 0, cooldown: 0 };
  const forwardVec = new THREE.Vector3(); const toVec = new THREE.Vector3();

  const update = (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number, stillSeconds = 0, timeScale = 1) => {
    lastWorldTime = t;
    const effDt = currentEvent === 'frozen-time' ? 0 : dt * timeScale;
    simTime += effDt;
    const wt = simTime;
    [skyMat, oceanMat, waterfallMat, grassMat, flowerMat, godRayMat, vortexMat, splashPoolMat, originPortalMat, auroraMat].forEach((m) => { if (m.uniforms.uTime) m.uniforms.uTime.value = wt; });
    grassMat.uniforms.uPlayerPos.value.copy(playerPos);
    flowerMat.uniforms.uPlayerPos.value.copy(playerPos);

    // Update Lumi 8-state companion FSM
    lumi.update(wt, dt, playerPos, playerYaw, Math.abs(effDt) > 0.001 ? 1.5 : 0, stillSeconds);

    // Animate Sky Train, Mechanical Arm, Koi Fish, Cloud Shrine & Echo Crystals
    skyTrain.position.x = -145 + ((wt * 5.2) % 290);
    armSeg1.rotation.z = -0.35 + Math.sin(wt * 0.9) * 0.28;
    armSeg2.rotation.z = 0.72 + Math.cos(wt * 1.3) * 0.35;
    miniEyeGroup.rotation.y = 0.4 + Math.sin(wt * 0.6) * 0.22;
    cloudShrine.rotation.y = wt * 0.75;
    cloudShrine.position.y = ISLAND_POS.cloudIsland.y + 1.8 + Math.sin(wt * 1.6) * 0.3;
    koiGroup.forEach((k) => {
      k.ang += effDt * k.spd;
      k.mesh.position.set(Math.cos(k.ang) * k.rad, 1.72, -56 + Math.sin(k.ang) * k.rad);
      k.mesh.rotation.y = -k.ang;
    });
    echoMeshes.forEach((m) => { if (m.visible) { m.rotation.y = wt * 1.4; m.position.y += Math.sin(wt * 2.2) * 0.002; } });
    if (calfWhale.visible) {
      const ca = wt * 0.045 + 0.12;
      calfWhale.position.set(Math.cos(ca) * 94, 21 + Math.sin(wt * 0.28) * 2.5, -110 + Math.sin(ca) * 44);
      calfWhale.rotation.y = Math.atan2(-(Math.sin(ca + 0.05) - Math.sin(ca)) * 44, (Math.cos(ca + 0.05) - Math.cos(ca)) * 94);
    }

    // Subtle Sleeping Giant stir during dynamic event
    if (currentEvent === 'sleeping-giant') {
      giantGroup.position.y = -16.5 + Math.sin(currentEventProg * Math.PI) * 5.2;
    } else {
      giantGroup.position.y = -16.5;
    }

    // Graceful giant Cloud Whale gliding peacefully across the distant twilight horizon
    const wAng = wt * 0.045 + 0.55;
    const wx = Math.cos(wAng) * 86;
    const wz = -104 + Math.sin(wAng) * 42;
    const wy = 16.5 + Math.sin(wt * 0.24) * 3.0;
    const nextAng = wAng + 0.05;
    const nwx = Math.cos(nextAng) * 86;
    const nwz = -104 + Math.sin(nextAng) * 42;
    whaleGroup.position.set(wx, wy, wz);
    whaleGroup.rotation.y = Math.atan2(-(nwz - wz), nwx - wx);
    whaleGroup.rotation.z = Math.cos(wt * 0.24) * 0.08;
    tailPivot.rotation.z = Math.sin(wt * 1.35) * 0.24;
    finL.rotation.x = 1.18 + Math.sin(wt * 1.1) * 0.12;
    finR.rotation.x = -1.18 - Math.sin(wt * 1.1) * 0.12;

    if (fragmentPulse > 0) {
      fragmentPulse = Math.max(0, fragmentPulse - dt * 0.55);
      treeLight.intensity = 2.9 + fragmentPulse * 3.8; moonLight.intensity = 1.95 + fragmentPulse * 0.85;
    } else if (currentFragRatio >= 1) {
      treeLight.color.set('#A8FFE0');
      treeLight.intensity = 4.2 + Math.sin(t * 1.1) * 0.45;
      moonLight.intensity = 2.3;
    } else {
      treeLight.color.set('#3DE0A8');
      treeLight.intensity = 2.9 + Math.sin(t * 0.8) * 0.25; moonLight.intensity = 1.95 + currentFragRatio * 0.35;
    }

    starField.rotation.y = t * 0.005; constLineMat.opacity = 0.2 + Math.sin(t * 0.7) * 0.1;
    if (endingAmt > 0.01) giantEyeGroup.lookAt(playerPos.x, Math.max(8, playerPos.y), playerPos.z);

    for (const c of clouds) c.sprite.position.x = c.baseX + Math.sin(t * 0.036 * c.speed + c.phase) * 14;
    for (const sl of skyLanterns) {
      const rise = ((t * sl.speed + sl.offset) % 18);
      sl.mesh.position.set(sl.baseX + Math.sin(t * 0.65 + sl.offset) * 0.7, 3.0 + rise, sl.baseZ + Math.cos(t * 0.55 + sl.offset) * 0.7);
    }
    for (const s of shootingStars) {
      s.delay -= dt;
      const isShower = currentEvent === 'meteor-shower';
      if (s.delay <= 0 && s.timer < 0) { s.timer = isShower ? 0.9 : 1.5; s.mesh.position.set(110 + Math.random() * 40, 76 + Math.random() * 38, -135 + Math.random() * 35); }
      if (s.timer >= 0) {
        s.timer -= dt; s.mesh.position.addScaledVector(s.vel, effDt * (isShower ? 1.8 : 1));
        (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.sin((s.timer / (isShower ? 0.9 : 1.5)) * Math.PI) * 0.9;
        if (s.timer < 0) { (s.mesh.material as THREE.MeshBasicMaterial).opacity = 0; s.delay = isShower ? 0.4 + Math.random() * 1.2 : 7 + Math.random() * 11; }
      }
    }
    for (const fr of floatingRocks) {
      const lift = gravityActive || currentEvent === 'gravity-reversal' ? 4.5 : 0;
      fr.mesh.position.y += ((fr.baseY + lift + Math.sin(wt * 0.48 + fr.phase) * 0.65) - fr.mesh.position.y) * Math.min(1, dt * 1.8);
      fr.mesh.rotation.y += effDt * (gravityActive ? 0.42 : 0.04);
    }

    // Clock & exposed real toothed brass gears run BACKWARDS harmoniously!
    minuteHand.rotation.z = t * 0.58; hourHand.rotation.z = t * 0.075; secHand.rotation.z = t * 1.45;
    clockHalo.rotation.z = -t * 0.18;
    gearA.rotation.z = t * 0.55; gearB.rotation.z = -t * 0.85; gearC.rotation.z = t * 1.1;

    astroGroup.position.y = 7.45 + Math.sin(t * 0.72) * 0.45;
    astroGroup.rotation.y = -0.85 + Math.sin(t * 0.24) * 0.26;
    if (sanctuaryGroup.visible) { sRing1.rotation.z = t * 0.42; sRing2.rotation.y = -t * 0.35; sRing3.rotation.x = t * 0.26; }

    let fi = 0;
    fragments.forEach((f) => {
      if (f.collected) return;
      f.group.position.y = f.baseY + Math.sin(t * 2.0 + fi++) * 0.2;
      f.group.rotation.y = t * 0.88; f.ringA.rotation.x = t * 1.35; f.ringB.rotation.z = -t * 1.05;
    });

    for (const b of butterflies) {
      const a = wt * b.speed + b.phase;
      const dx = b.pos.x - playerPos.x; const dz = b.pos.z - playerPos.z; const pd = Math.hypot(dx, dz);
      if (pd < 4.2 && pd > 0.05) { const flee = (1 - pd / 4.2) * 14 * effDt; b.scatterVel.x += (dx / pd) * flee; b.scatterVel.z += (dz / pd) * flee; b.scatterVel.y += 4.2 * effDt; }
      b.scatterVel.multiplyScalar(Math.pow(0.25, effDt));
      b.pos.x += (b.origin.x + Math.cos(a) * b.radius - b.pos.x) * Math.min(1, effDt * 1.6) + b.scatterVel.x * effDt;
      b.pos.y += (b.origin.y + Math.sin(a * 1.8) * 0.7 - b.pos.y) * Math.min(1, effDt * 1.6) + b.scatterVel.y * effDt;
      b.pos.z += (b.origin.z + Math.sin(a * 0.7) * b.radius - b.pos.z) * Math.min(1, effDt * 1.6) + b.scatterVel.z * effDt;
      b.group.position.copy(b.pos); b.group.rotation.y = -a;
      const flap = Math.sin(wt * 15 + b.phase) * 0.9;
      b.leftWing.rotation.y = flap; b.rightWing.rotation.y = -flap;
    }

    const fAttr = ffGeo.attributes.position as THREE.BufferAttribute;
    const gather = Math.max(0, Math.min(1, (stillSeconds - 1.2) / 3.5));
    for (let i = 0; i < fireflyCount; i++) {
      const ix = i * 3;
      if (i < 24 && gather > 0.01) {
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
      const shouldShow = dreamVisionOn || forwardVec.dot(toVec) < 0.35 || Math.hypot(qs.slab.cx - playerPos.x, qs.slab.cz - playerPos.z) < 10;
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
      doorLeft.position.x = -1.39 - ease * 3.1; doorRight.position.x = 1.39 + ease * 3.1;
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
    lumi.dispose();
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return {
    root, islands, slabs, colliders, interactables,
    grassMat, skyMat, oceanMat, waterfallMat, flowerMat,
    fragments, doorSockets, doorLeft, doorRight, sanctuaryGroup,
    quantumSteps, shiftingDoor: shiftingDoorState, unknownGateLight, giantEyeWorldPos,
    lumi, benchWorldPos,
    applyAtmosphere, setParallelMode, setEchoCollected, applyUnknownRestoration, setEventState, setDreamVision, pulseGravity,
    update, setFragmentCollected, setFragmentRatio, triggerRipple, setWakeProgress, setEndingProgress,
    unlockUnknownDoor, launchWishStar, dispose,
  };
}
