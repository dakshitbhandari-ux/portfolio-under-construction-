import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import type { KumaonExtrasData, ValleyData } from './constants';
import { ValleyTerrain } from './terrain';

export interface PBRMapSet {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  aoMap?: THREE.Texture;
}

export interface TulipPrototypes {
  meshes: Map<string, THREE.BufferGeometry>;
  byGroup: Record<'Butter' | 'Apricot' | 'Raspberry' | 'Crimson' | 'Claret' | 'Ivory' | 'Spear' | 'Star', string[]>;
}

export interface GardenAssets {
  terrain: ValleyTerrain;
  extras: KumaonExtrasData;
  tulips: TulipPrototypes;
  envTexture: THREE.Texture | null;
  pbr: {
    forestFloor: PBRMapSet;
    forestLeaves: PBRMapSet;
    oakBark: PBRMapSet;
    weatheredPlanks: PBRMapSet;
    moss: PBRMapSet;
    darkRock: PBRMapSet;
    stoneWall: PBRMapSet;
  };
  models: {
    fern: THREE.Group | null;
    shrub: THREE.Group | null;
    rockSet: THREE.Group | null;
    touringBicycle: THREE.Group | null;
    anemonesAndLamps: THREE.Group | null;
    nocturne: { scene: THREE.Group; animations: THREE.AnimationClip[] } | null;
  };
  loadLandmarkModel: (
    name: 'fawn-and-butterfly.glb' | 'foxglove-cottage.glb' | 'koi-pond.glb' | 'memory-oak.glb' | 'iris-sculpture.glb',
    immediate?: boolean
  ) => Promise<THREE.Group | null>;
  unlockLandmarkStreaming: () => void;
  proceduralTex: {
    oakSpray: THREE.CanvasTexture;
    pineSpray: THREE.CanvasTexture;
    birchSpray: THREE.CanvasTexture;
    mistSprite: THREE.CanvasTexture;
    dustSprite: THREE.CanvasTexture;
    butterflyWing: THREE.CanvasTexture;
    waterNormal: THREE.CanvasTexture;
    irisCanvas: THREE.CanvasTexture;
  };
  dispose: () => void;
}

function makeOakCanopyTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  // Subtle dark woody twigs radiating outward
  ctx.strokeStyle = '#2A2118';
  ctx.lineWidth = 4.5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (i % 2) * 0.2;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.quadraticCurveTo(
      256 + Math.cos(a + 0.14) * 100,
      256 + Math.sin(a + 0.14) * 100,
      256 + Math.cos(a) * 195,
      256 + Math.sin(a) * 195
    );
    ctx.stroke();
  }

  // Layered olive-emerald woodland oak leaves (seeded pseudo-random)
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const palette = ['#213018', '#2B3E1E', '#354A22', '#3F5626', '#28381B', '#485E2B', '#1C2814'];
  for (let i = 0; i < 220; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.pow(rand(), 0.62) * 218;
    const lx = 256 + Math.cos(a) * r;
    const ly = 256 + Math.sin(a) * r;
    const len = 18 + rand() * 26;
    const wid = len * (0.48 + rand() * 0.2);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rand() * Math.PI * 2);
    ctx.fillStyle = palette[i % palette.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
    ctx.fill();
    // Slight warm sunlit rim highlight on outer leaves
    if (r > 130 && rand() > 0.55) {
      ctx.fillStyle = 'rgba(138, 152, 74, 0.28)';
      ctx.beginPath();
      ctx.ellipse(-len * 0.18, -wid * 0.18, len * 0.55, wid * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makePineBoughTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  let seed = 8831;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  ctx.strokeStyle = '#261D15';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(256, 488);
  ctx.quadraticCurveTo(250, 260, 256, 26);
  ctx.stroke();

  const needles = ['#19281A', '#1F311F', '#273B23', '#2E4427', '#162317', '#354D2B'];
  for (let b = 0; b < 56; b++) {
    const t = b / 55;
    const y = 470 - t * 424;
    const spread = (1 - t * 0.65) * 218;
    const side = b % 2 === 0 ? -1 : 1;
    ctx.strokeStyle = '#241C14';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(256, y);
    ctx.lineTo(256 + side * spread, y - 16 - rand() * 24);
    ctx.stroke();

    const cnt = Math.round(28 - t * 10);
    for (let n = 0; n < cnt; n++) {
      const f = n / Math.max(1, cnt - 1);
      const nx = 256 + side * spread * f;
      const ny = y - 16 * f + (rand() - 0.5) * 14;
      const len = 22 + rand() * 34;
      const ang = side * (0.12 + rand() * 1.15) - Math.PI * 0.5;
      ctx.strokeStyle = needles[(b + n) % needles.length];
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(nx + Math.cos(ang) * len, ny + Math.sin(ang) * len);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makeLightLeafSprayTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);
  let seed = 1729;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const cols = ['#3A4F24', '#4B632D', '#5D7434', '#2F401E', '#697F3C'];
  for (let i = 0; i < 120; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.pow(rand(), 0.65) * 112;
    const x = 128 + Math.cos(a) * r;
    const y = 128 + Math.sin(a) * r;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI * 2);
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 10 + rand() * 12, 5 + rand() * 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeSoftRadialTex(inner: string, mid: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, inner);
  g.addColorStop(0.4, mid);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function makeButterflyWingTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);
  // Delicate cream-lemon woodland butterfly wing with soft brown margin veins
  const g = ctx.createRadialGradient(24, 58, 6, 56, 62, 72);
  g.addColorStop(0, '#FFF8DF');
  g.addColorStop(0.62, '#F7E7B5');
  g.addColorStop(0.92, '#D9C08B');
  g.addColorStop(1, 'rgba(130, 102, 68, 0.0)');
  ctx.fillStyle = g;
  // Forewing
  ctx.beginPath();
  ctx.moveTo(14, 64);
  ctx.bezierCurveTo(18, 10, 114, 10, 108, 56);
  ctx.bezierCurveTo(104, 72, 62, 74, 14, 66);
  ctx.fill();
  // Hindwing
  ctx.beginPath();
  ctx.moveTo(14, 66);
  ctx.bezierCurveTo(60, 68, 92, 82, 82, 108);
  ctx.bezierCurveTo(68, 124, 24, 106, 14, 70);
  ctx.fill();
  // Subtle veins
  ctx.strokeStyle = 'rgba(148, 122, 84, 0.34)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(16, 64);
    ctx.quadraticCurveTo(54, 42 + i * 10, 96 - i * 8, 30 + i * 18);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

/** Seamless tileable water ripple normal map (fast 128×128 separable trig) */
function makeWaterNormalTex(): THREE.CanvasTexture {
  const size = 128;
  const h = new Float32Array(size * size);
  const sin3U = new Float32Array(size);
  const sin7U = new Float32Array(size);
  const cos7U = new Float32Array(size);
  const cos11U = new Float32Array(size);
  const sin11U = new Float32Array(size);
  for (let x = 0; x < size; x++) {
    const u = (x / size) * Math.PI * 2;
    sin3U[x] = Math.sin(u * 3);
    sin7U[x] = Math.sin(u * 7);
    cos7U[x] = Math.cos(u * 7);
    cos11U[x] = Math.cos(u * 11);
    sin11U[x] = Math.sin(u * 11);
  }
  for (let y = 0; y < size; y++) {
    const v = (y / size) * Math.PI * 2;
    const c2v = Math.cos(v * 2) * 1.1;
    const s5v = Math.sin(v * 5);
    const c5v = Math.cos(v * 5);
    const c9v = Math.cos(v * 9);
    const s9v = Math.sin(v * 9);
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      h[y * size + x] =
        Math.sin(u * 3 + c2v) * 0.32 +
        Math.cos(v * 4 - sin3U[x] * 0.8) * 0.28 +
        (sin7U[x] * c5v + cos7U[x] * s5v) * 0.16 +
        (cos11U[x] * c9v + sin11U[x] * s9v) * 0.11;
    }
  }
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const hl = h[y * size + ((x - 1 + size) % size)];
      const hr = h[y * size + ((x + 1) % size)];
      const hd = h[((y - 1 + size) % size) * size + x];
      const hu = h[((y + 1) % size) * size + x];
      const dx = (hl - hr) * 1.8;
      const dy = (hd - hu) * 1.8;
      const dz = 1.0;
      const l = Math.hypot(dx, dy, dz);
      const off = (y * size + x) * 4;
      data[off] = Math.round(((dx / l) * 0.5 + 0.5) * 255);
      data[off + 1] = Math.round(((dy / l) * 0.5 + 0.5) * 255);
      data[off + 2] = Math.round(((dz / l) * 0.5 + 0.5) * 255);
      data[off + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t as unknown as THREE.CanvasTexture;
}

/** High-detail fibrous iris texture for the Edge of Dreams portal doorway */
function makeIrisPortalTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#08120d';
  ctx.fillRect(0, 0, 512, 512);
  const cx = 256;
  const cy = 256;
  const grad = ctx.createRadialGradient(cx, cy, 42, cx, cy, 248);
  grad.addColorStop(0.0, '#040608');
  grad.addColorStop(0.28, '#090b0b');
  grad.addColorStop(0.32, '#c89b4f');
  grad.addColorStop(0.46, '#2d6847');
  grad.addColorStop(0.76, '#143c2a');
  grad.addColorStop(0.95, '#091811');
  grad.addColorStop(1.0, '#040806');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 250, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 420; i++) {
    const a = (i / 420) * Math.PI * 2 + Math.sin(i * 1.9) * 0.015;
    const inner = 78 + Math.sin(i * 5.3) * 10;
    const outer = 228 + Math.cos(i * 3.7) * 14;
    ctx.strokeStyle =
      i % 7 === 0
        ? 'rgba(232, 192, 108, 0.34)'
        : i % 3 === 0
          ? 'rgba(72, 152, 108, 0.28)'
          : 'rgba(22, 68, 48, 0.32)';
    ctx.lineWidth = i % 5 === 0 ? 2.2 : 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a + 0.03) * outer, cy + Math.sin(a + 0.03) * outer);
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export async function loadGardenAssets(
  renderer: THREE.WebGLRenderer,
  assetBase = './',
  onProgress?: (pct: number, label: string) => void
): Promise<GardenAssets> {
  const root = `${assetBase}assets/beyond-the-iris/garden`;
  const oldCC0 = `${assetBase}assets/beyond-the-iris/cc0`;
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  let envTexture: THREE.Texture | null = null;
  let envRT: THREE.WebGLRenderTarget | null = null;

  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  onProgress?.(0.06, 'Reading valley elevation…');
  const [dataRes, hRes, extRes] = await Promise.all([
    fetch(`${root}/valley-data.json`),
    fetch(`${root}/valley-heightmap.bin`),
    fetch(`${root}/kumaon-extras.json`).catch(() => null),
  ]);
  if (!dataRes.ok || !hRes.ok) {
    throw new Error('Failed to load Forgotten Garden valley data');
  }
  const valleyData = (await dataRes.json()) as ValleyData;
  const heightBytes = await hRes.arrayBuffer();
  const extras: KumaonExtrasData =
    extRes && extRes.ok
      ? ((await extRes.json()) as KumaonExtrasData)
      : { walkSpeedMps: 1.3, fullWalkM: 396.2, anemones: [], lamps: [], obstacles: [] };
  const terrain = new ValleyTerrain(valleyData, heightBytes);

  const tl = new THREE.TextureLoader();
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const loadTex = (url: string, srgb: boolean, rx: number, ry: number) =>
    new Promise<THREE.Texture>((resolve) => {
      tl.load(
        url,
        (t) => {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.repeat.set(rx, ry);
          t.anisotropy = maxAniso;
          if (srgb) t.colorSpace = THREE.SRGBColorSpace;
          resolve(trackTex(t));
        },
        undefined,
        () => {
          const fallback = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
          fallback.needsUpdate = true;
          resolve(trackTex(fallback));
        }
      );
    });

  const loadPBR = async (baseUrl: string, prefix: string, rx: number, ry: number, withAO = false): Promise<PBRMapSet> => {
    const [map, normalMap, roughnessMap, aoMap] = await Promise.all([
      loadTex(`${baseUrl}/${prefix}_albedo.jpg`, true, rx, ry),
      loadTex(`${baseUrl}/${prefix}_normal.jpg`, false, rx, ry),
      loadTex(`${baseUrl}/${prefix}_rough.jpg`, false, rx, ry),
      withAO ? loadTex(`${baseUrl}/${prefix}_ao.jpg`, false, rx, ry) : Promise.resolve(undefined),
    ]);
    return { map, normalMap, roughnessMap, aoMap };
  };

  onProgress?.(0.24, 'Loading woodland surfaces…');
  const gltfLoader = new GLTFLoader();
  const rgbeLoader = new RGBELoader();

  const [
    tulipGltf,
    forestFloor,
    forestLeaves,
    oakBark,
    weatheredPlanks,
    moss,
    darkRock,
    stoneWall,
    hdrTex,
  ] = await Promise.all([
    gltfLoader.loadAsync(`${root}/models/tulip-prototypes.glb`),
    loadPBR(oldCC0, 'forest_floor', 1, 1, false),
    loadPBR(`${root}/cc0`, 'forest_leaves_02', 1, 1, true),
    loadPBR(`${root}/cc0`, 'jolcham_oak_bark_01', 2, 4, true),
    loadPBR(`${root}/cc0`, 'weathered_planks', 2, 2, true),
    loadPBR(`${root}/cc0`, 'moss_01', 4, 4, true),
    loadPBR(oldCC0, 'dark_rock', 1, 1, false),
    loadPBR(oldCC0, 'japanese_stone_wall', 2, 2, false),
    new Promise<THREE.DataTexture | null>((resolve) => {
      rgbeLoader.load(
        `${root}/cc0/river_walk_1_1k.hdr`,
        (tex) => resolve(tex),
        undefined,
        () => resolve(null)
      );
    }),
  ]);

  onProgress?.(0.62, 'Preparing golden light…');
  if (hdrTex) {
    try {
      hdrTex.mapping = THREE.EquirectangularReflectionMapping;
      const pmrem = new THREE.PMREMGenerator(renderer);
      envRT = pmrem.fromEquirectangular(hdrTex);
      envTexture = envRT.texture;
      hdrTex.dispose();
      pmrem.dispose();
    } catch {
      hdrTex.dispose();
    }
  }

  // Extract reusable tulip/spear/star prototype geometries preserving COLOR_0 vertex colors
  const tulipMeshes = new Map<string, THREE.BufferGeometry>();
  const byGroup: TulipPrototypes['byGroup'] = {
    Butter: [],
    Apricot: [],
    Raspberry: [],
    Crimson: [],
    Claret: [],
    Ivory: [],
    Spear: [],
    Star: [],
  };

  tulipGltf.scene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      const name = mesh.name || mesh.parent?.name || '';
      const geo = mesh.geometry.clone();
      geometries.push(geo);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      tulipMeshes.set(name, geo);

      if (name.startsWith('Butter')) byGroup.Butter.push(name);
      else if (name.startsWith('Apricot')) byGroup.Apricot.push(name);
      else if (name.startsWith('Raspberry')) byGroup.Raspberry.push(name);
      else if (name.startsWith('Crimson')) byGroup.Crimson.push(name);
      else if (name.startsWith('Claret')) byGroup.Claret.push(name);
      else if (name.startsWith('Ivory')) byGroup.Ivory.push(name);
      else if (name.startsWith('Spear')) byGroup.Spear.push(name);
      else if (name.startsWith('Star')) byGroup.Star.push(name);
    }
  });

  // Load optional CC0 & authored glTF props (tracks all GPU resources for clean disposal!)
  onProgress?.(0.78, 'Gathering ferns & mossy stones…');
  let disposed = false;
  const loadTrackedGltfRaw = async (fullUrl: string): Promise<{ scene: THREE.Group; animations: THREE.AnimationClip[] } | null> => {
    try {
      const gltf = await gltfLoader.loadAsync(fullUrl);
      gltf.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const m = child as THREE.Mesh;
          geometries.push(m.geometry);
          const hasVertexColors = Boolean(m.geometry.attributes.color);
          const ms = Array.isArray(m.material) ? m.material : [m.material];
          ms.forEach((mat) => {
            materials.push(mat);
            const std = mat as THREE.MeshStandardMaterial;
            if (hasVertexColors) {
              std.vertexColors = true;
              std.needsUpdate = true;
            }
            if (std.map) {
              std.map.anisotropy = 4;
              textures.push(std.map);
            }
            if (std.normalMap) textures.push(std.normalMap);
            if (std.roughnessMap) textures.push(std.roughnessMap);
            if (std.aoMap) textures.push(std.aoMap);
            if (std.alphaMap) textures.push(std.alphaMap);
          });
        }
      });
      if (disposed) {
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        textures.forEach((t) => t.dispose());
        return null;
      }
      return { scene: gltf.scene, animations: gltf.animations || [] };
    } catch {
      return null;
    }
  };

  const loadTrackedGltf = async (fullUrl: string): Promise<THREE.Group | null> => {
    const res = await loadTrackedGltfRaw(fullUrl);
    return res ? res.scene : null;
  };

  const [fern, shrub, rockSet, touringBicycle, anemonesAndLamps, nocturne] = await Promise.all([
    loadTrackedGltf(`${root}/cc0/fern_02/fern_02_1k.gltf`),
    loadTrackedGltf(`${root}/cc0/shrub_03/shrub_03_1k.gltf`),
    loadTrackedGltf(`${root}/cc0/rock_moss_set_01/rock_moss_set_01_1k.gltf`),
    loadTrackedGltf(`${root}/models/touring-bicycle.glb`),
    loadTrackedGltf(`${root}/models/anemones-and-lamps.glb`),
    loadTrackedGltfRaw(`${root}/models/nocturne.glb`),
  ]);

  let stage2Unlocked = false;
  let unlockStage2Resolve!: () => void;
  const stage2Gate = new Promise<void>((r) => {
    unlockStage2Resolve = () => {
      if (!stage2Unlocked) {
        stage2Unlocked = true;
        r();
      }
    };
  });
  const stage2DelayMs: Record<string, number> = {
    'fawn-and-butterfly.glb': 120,
    'foxglove-cottage.glb': 520,
    'koi-pond.glb': 950,
    'memory-oak.glb': 1400,
    'iris-sculpture.glb': 1850,
  };

  const landmarkCache = new Map<string, Promise<THREE.Group | null>>();
  const loadLandmarkModel: GardenAssets['loadLandmarkModel'] = (name, immediate = false) => {
    if (immediate) unlockStage2Resolve();
    let p = landmarkCache.get(name);
    if (!p) {
      p = (async () => {
        if (!stage2Unlocked) {
          await stage2Gate;
          if (disposed) return null;
          const waitMs = stage2DelayMs[name] ?? 200;
          if (!immediate && waitMs > 0) {
            await new Promise<void>((r) => window.setTimeout(r, waitMs));
          }
        }
        if (disposed) return null;
        return loadTrackedGltf(`${root}/models/${name}`);
      })();
      landmarkCache.set(name, p);
    }
    return p;
  };

  const yieldFrame = () => new Promise<void>((r) => window.setTimeout(r, 0));
  await yieldFrame();
  const oakSpray = trackTex(makeOakCanopyTex());
  await yieldFrame();
  const pineSpray = trackTex(makePineBoughTex());
  await yieldFrame();
  const birchSpray = trackTex(makeLightLeafSprayTex());
  const mistSprite = trackTex(makeSoftRadialTex('rgba(244, 232, 206, 0.42)', 'rgba(220, 212, 192, 0.14)'));
  const dustSprite = trackTex(makeSoftRadialTex('rgba(255, 240, 196, 0.92)', 'rgba(246, 212, 148, 0.25)'));
  const butterflyWing = trackTex(makeButterflyWingTex());
  await yieldFrame();
  const waterNormal = trackTex(makeWaterNormalTex());
  const irisCanvas = trackTex(makeIrisPortalTex());

  const proceduralTex = {
    oakSpray,
    pineSpray,
    birchSpray,
    mistSprite,
    dustSprite,
    butterflyWing,
    waterNormal,
    irisCanvas,
  };

  onProgress?.(0.95, 'Entering the garden…');

  return {
    terrain,
    extras,
    tulips: { meshes: tulipMeshes, byGroup },
    envTexture,
    pbr: { forestFloor, forestLeaves, oakBark, weatheredPlanks, moss, darkRock, stoneWall },
    models: { fern, shrub, rockSet, touringBicycle, anemonesAndLamps, nocturne },
    loadLandmarkModel,
    unlockLandmarkStreaming: () => unlockStage2Resolve(),
    proceduralTex,
    dispose: () => {
      disposed = true;
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      if (envRT) envRT.dispose();
    },
  };
}
