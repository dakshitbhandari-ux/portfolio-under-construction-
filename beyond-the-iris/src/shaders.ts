import * as THREE from 'three';

/**
 * Custom GLSL Shaders & Distinct Procedural PBR Biome Textures — Beyond the Iris V4
 * Art Direction: Luminous Magical Realism bridging the Night-Ride Nebula Video
 * into a cohesive emerald-indigo-gold dream archipelago.
 */

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

// Deterministic tileable 2D value noise (zero sine-wave striping!)
function hash2(ix: number, iy: number, period: number, seed: number): number {
  const x = ((ix % period) + period) % period;
  const y = ((iy % period) + period) % period;
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function tileNoise(u: number, v: number, freq: number, seed: number): number {
  const x = u * freq;
  const y = v * freq;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = hash2(ix, iy, freq, seed);
  const n10 = hash2(ix + 1, iy, freq, seed);
  const n01 = hash2(ix, iy + 1, freq, seed);
  const n11 = hash2(ix + 1, iy + 1, freq, seed);
  return (n00 * (1 - sx) + n10 * sx) * (1 - sy) + (n01 * (1 - sx) + n11 * sx) * sy;
}

function tileFbm(u: number, v: number, baseFreq: number, octaves: number, seed: number): number {
  let val = 0;
  let amp = 0.5;
  let norm = 0;
  let f = baseFreq;
  for (let i = 0; i < octaves; i++) {
    val += amp * tileNoise(u, v, f, seed + i * 19.3);
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return val / Math.max(norm, 1e-4);
}

function buildNormalFromHeight(heightData: Float32Array, w: number, h: number, strength: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const at = (x: number, y: number) => heightData[((y + h) % h) * w + ((x + w) % w)];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const invLen = 1 / Math.hypot(dx, dy, 1);
      const idx = (y * w + x) * 4;
      d[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Biome 1: Irregular mottled ancient oak bark (NO parallel ductwork flutes!)
 * TubeGeometry maps U along trunk length (x) and V around circumference (y).
 */
export function createBarkTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      // Domain-warped organic plates stretched gently along length (U)
      const warpU = u + (tileFbm(u, v, 4, 3, 1.3) - 0.5) * 0.12;
      const warpV = v + (tileFbm(u, v, 6, 3, 7.1) - 0.5) * 0.09;
      const plate = tileFbm(warpU * 0.5, warpV * 2.2, 6, 4, 2.7);
      const fissure = Math.abs(tileNoise(warpU, warpV * 3.0, 8, 11.2) - 0.5) * 2.0;
      const h = Math.max(0, Math.min(1, plate * 0.72 + Math.pow(fissure, 0.75) * 0.32 - 0.08));
      heights[y * size + x] = h;

      const mossMask = Math.max(0, tileFbm(u, v, 5, 3, 33.4) - 0.56) * 2.2;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(44 + h * 46 - mossMask * 12);
      imgD.data[idx + 1] = Math.round(46 + h * 48 + mossMask * 42);
      imgD.data[idx + 2] = Math.round(40 + h * 36 + mossMask * 20);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(218 + (1 - h) * 34);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);

  const map = new THREE.CanvasTexture(cDiff);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(2, 2);
  const normalMap = buildNormalFromHeight(heights, size, size, 1.8);
  normalMap.repeat.set(2, 2);
  return { map, normalMap, roughnessMap };
}

/**
 * Biome 2: Weathered isotropic slate masonry (ZERO horizontal cylinder ripples!)
 */
export function createStoneTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const big = tileFbm(u, v, 4, 4, 14.5);
      const fine = tileFbm(u, v, 16, 2, 41.2);
      const lichen = Math.max(0, tileFbm(u, v, 6, 3, 21.8) - 0.62) * 1.9;
      const h = Math.max(0, Math.min(1, big * 0.72 + fine * 0.28));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(52 + h * 46 - lichen * 10);
      imgD.data[idx + 1] = Math.round(60 + h * 50 + lichen * 28);
      imgD.data[idx + 2] = Math.round(70 + h * 56 + lichen * 16);
      imgD.data[idx + 3] = 255;
      const rv = Math.round(212 + (1 - h) * 38);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(1, 1); map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(1, 1);
  const normalMap = buildNormalFromHeight(heights, size, size, 0.9); normalMap.repeat.set(1, 1);
  return { map, normalMap, roughnessMap };
}

/**
 * Biome 3: Smooth matte mossy garden flagstones (ZERO checkerboard/quilted moiré!)
 */
export function createFlagstoneTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const base = tileFbm(u, v, 3, 4, 52.1);
      const speck = tileNoise(u, v, 32, 9.4) * 0.08;
      const edgeDist = Math.min(1, Math.hypot(u - 0.5, v - 0.5) * 2.0);
      const mossEdge = Math.max(0, (edgeDist - 0.58) * 1.4) * tileFbm(u, v, 6, 2, 18.7);
      const h = Math.max(0, Math.min(1, base * 0.85 + speck));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(58 + h * 42 - mossEdge * 22);
      imgD.data[idx + 1] = Math.round(70 + h * 46 + mossEdge * 18);
      imgD.data[idx + 2] = Math.round(82 + h * 48 - mossEdge * 14);
      imgD.data[idx + 3] = 255;
      const rv = Math.round(220 + (1 - h) * 30);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  const normalMap = buildNormalFromHeight(heights, size, size, 0.55);
  return { map, normalMap, roughnessMap };
}

/**
 * Biome 4: Wet fractured volcanic basalt rock (for cliffs, grotto arch, underside crags)
 */
export function createRockTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n = tileFbm(u, v, 5, 4, 3.3);
      const ridge = 1.0 - Math.abs(tileFbm(u, v, 9, 3, 27.6) * 2.0 - 1.0);
      const h = Math.max(0, Math.min(1, n * 0.68 + ridge * 0.32));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(34 + h * 36);
      imgD.data[idx + 1] = Math.round(44 + h * 42);
      imgD.data[idx + 2] = Math.round(54 + h * 46);
      imgD.data[idx + 3] = 255;
      // Subtle wet sheen variation
      const rv = Math.round(168 + (1 - h) * 74);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(2, 2);
  const normalMap = buildNormalFromHeight(heights, size, size, 1.3); normalMap.repeat.set(2, 2);
  return { map, normalMap, roughnessMap };
}

/**
 * Biome 5: Soft organic mossy emerald soil (zero quilted/wavy tiling!)
 */
export function createGroundTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const soil = tileFbm(u, v, 3, 4, 88.2);
      const patch = tileFbm(u, v, 8, 3, 19.9);
      const h = Math.max(0, Math.min(1, soil * 0.65 + patch * 0.35));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(12 + h * 24);
      imgD.data[idx + 1] = Math.round(30 + h * 48);
      imgD.data[idx + 2] = Math.round(24 + h * 34);
      imgD.data[idx + 3] = 255;
      const rv = Math.round(236 + (1 - h) * 18);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3); map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(3, 3);
  const normalMap = buildNormalFromHeight(heights, size, size, 0.45); normalMap.repeat.set(3, 3);
  return { map, normalMap, roughnessMap };
}

/**
 * Biome 6: Cratered lunar dust regolith for Outer Drift Ledge (Astronaut)
 */
export function createRegolithTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);

  const craters = Array.from({ length: 14 }, (_, i) => ({
    x: hash2(i, 1, 99, 3.1),
    y: hash2(i, 2, 99, 7.3),
    r: 0.04 + hash2(i, 3, 99, 11.7) * 0.09,
  }));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      let h = tileFbm(u, v, 5, 3, 62.4) * 0.6 + 0.25;
      for (const cr of craters) {
        const dx = Math.min(Math.abs(u - cr.x), 1 - Math.abs(u - cr.x));
        const dy = Math.min(Math.abs(v - cr.y), 1 - Math.abs(v - cr.y));
        const d = Math.hypot(dx, dy) / cr.r;
        if (d < 1.25) {
          h += d < 0.8 ? -0.18 * (1 - d * d) : Math.exp(-Math.pow((d - 0.96) * 6.5, 2)) * 0.14;
        }
      }
      h = Math.max(0, Math.min(1, h));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(52 + h * 54);
      imgD.data[idx + 1] = Math.round(62 + h * 56);
      imgD.data[idx + 2] = Math.round(74 + h * 58);
      imgD.data[idx + 3] = 255;
      const rv = Math.round(230 + (1 - h) * 24);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  const normalMap = buildNormalFromHeight(heights, size, size, 0.9);
  return { map, normalMap, roughnessMap };
}

/**
 * Botanical alpha-tested leaf-spray canopy card with varied emerald/jade/teal leaves
 */
export function createFoliageSprayTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Delicate thin twig veins radiating from hub
  ctx.strokeStyle = 'rgba(26, 52, 42, 0.72)';
  ctx.lineWidth = 2.4;
  for (let t = 0; t < 7; t++) {
    const a = (t / 7) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.quadraticCurveTo(128 + Math.cos(a + 0.25) * 45, 128 + Math.sin(a + 0.25) * 45, 128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90);
    ctx.stroke();
  }

  const count = 48;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
    const dist = 14 + Math.random() * 82;
    const cx = 128 + Math.cos(a) * dist;
    const cy = 128 + Math.sin(a) * dist;
    const len = 18 + Math.random() * 20;
    const wid = 8 + Math.random() * 9;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a + (Math.random() - 0.5) * 0.5);
    ctx.fillStyle = i % 5 === 0 ? '#4AA68B' : i % 3 === 0 ? '#277059' : i % 2 === 0 ? '#184F3E' : '#10362B';
    ctx.beginPath();
    // Pointed botanical leaf silhouette (NOT flat oval cutout!)
    ctx.moveTo(-len * 0.45, 0);
    ctx.quadraticCurveTo(0, -wid, len, 0);
    ctx.quadraticCurveTo(0, wid, -len * 0.45, 0);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Translucent iridescent veined butterfly wing alpha texture
 */
export function createButterflyWingTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);

  const g = ctx.createLinearGradient(8, 64, 120, 20);
  g.addColorStop(0, 'rgba(255, 230, 163, 0.94)');
  g.addColorStop(0.45, 'rgba(120, 220, 232, 0.85)');
  g.addColorStop(1, 'rgba(61, 224, 168, 0.68)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(8, 66);
  ctx.bezierCurveTo(20, 12, 108, 4, 118, 40);
  ctx.bezierCurveTo(124, 62, 74, 70, 54, 72);
  ctx.bezierCurveTo(96, 86, 84, 122, 42, 108);
  ctx.bezierCurveTo(18, 98, 12, 82, 8, 66);
  ctx.fill();

  ctx.strokeStyle = 'rgba(10, 28, 34, 0.55)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(228, 245, 255, 0.65)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(10, 66); ctx.quadraticCurveTo(64, 34, 108, 40);
  ctx.moveTo(12, 68); ctx.quadraticCurveTo(56, 56, 94, 58);
  ctx.moveTo(14, 70); ctx.quadraticCurveTo(46, 88, 66, 102);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Syntax-highlighted code monitor texture matching actual world implementation!
 */
export function createCodeTexture(variant: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 640; c.height = 400;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#070E18'; ctx.fillRect(0, 0, 640, 400);
  ctx.fillStyle = '#0D1726'; ctx.fillRect(0, 0, 640, 38);
  const files = ['DreamWorld.ts', 'irisShader.glsl', 'PortalRig.tsx'];
  ctx.fillStyle = '#3DE0A8'; ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText(`●  ${files[variant % 3]}`, 20, 24);

  const snippets = [
    [
      ['const ', '#8885C9', 'world = ', '#E4F5FF', 'new ', '#8885C9', 'DreamWorld({', '#FFE6A3'],
      ['  palette: ', '#78DCE8', "'midnight-emerald',", '#3DE0A8'],
      ['  nebula: ', '#78DCE8', 'true, ', '#3DE0A8', 'dither: ', '#78DCE8', 'true,', '#3DE0A8'],
      ['  flowers: ', '#78DCE8', '3800, ', '#FFE6A3', 'reactive: ', '#78DCE8', 'true', '#3DE0A8'],
      ['});', '#FFE6A3'],
      ['', ''],
      ['world.on(', '#E4F5FF', "'fragment:all', ", '#3DE0A8', '() => {', '#FFE6A3'],
      ['  skyEye.awaken();', '#78DCE8'],
      ['  camera.pullBackToIris();', '#E4F5FF'],
      ['});', '#FFE6A3'],
    ],
    [
      ['uniform float ', '#8885C9', 'uTime, uAscend;', '#E4F5FF'],
      ['uniform vec3 ', '#8885C9', 'uPlayerPos;', '#E4F5FF'],
      ['varying float ', '#8885C9', 'vGlow;', '#78DCE8'],
      ['', ''],
      ['void ', '#8885C9', 'main() {', '#FFE6A3'],
      ['  float d = ', '#E4F5FF', 'length(wp.xz - uPlayerPos.xz);', '#78DCE8'],
      ['  float nearFade = ', '#E4F5FF', 'smoothstep(1.2, 3.2, dist);', '#3DE0A8'],
      ['  wp.y += ', '#E4F5FF', 'uAscend * (18.0 + aSeed * 32.0);', '#FFE6A3'],
      ['  gl_FragColor = ', '#E4F5FF', 'vec4(col, alpha * nearFade);', '#78DCE8'],
      ['}', '#FFE6A3'],
    ],
    [
      ['export function ', '#8885C9', 'IrisPortal() {', '#FFE6A3'],
      ['  const ', '#8885C9', 'pupil = usePupilTracking({', '#E4F5FF'],
      ['    blinkInterval: ', '#78DCE8', '[4000, 9000],', '#3DE0A8'],
      ['    reflectForest: ', '#78DCE8', 'true', '#3DE0A8'],
      ['  });', '#E4F5FF'],
      ['', ''],
      ['  return ', '#8885C9', '<canvas className="iris" />', '#78DCE8'],
      ['}', '#FFE6A3'],
    ],
  ];

  ctx.font = '500 18px "JetBrains Mono", monospace';
  snippets[variant % 3].forEach((tokens, li) => {
    const y = 84 + li * 30;
    ctx.fillStyle = 'rgba(228,245,255,0.22)'; ctx.fillText(String(li + 1).padStart(2, ' '), 8, y);
    let x = 46;
    for (let t = 0; t < tokens.length; t += 2) {
      ctx.fillStyle = tokens[t + 1] || '#E4F5FF';
      ctx.fillText(tokens[t], x, y);
      x += ctx.measureText(tokens[t]).width;
    }
  });
  ctx.strokeStyle = 'rgba(61, 224, 168, 0.45)'; ctx.lineWidth = 3; ctx.strokeRect(2, 2, 636, 396);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true;
  return tex;
}

/**
 * Luminous twilight environment scene for PMREM PBR reflections (visor, brass, bike!)
 */
export function buildTwilightEnvScene(): THREE.Scene {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#0C1E2E');
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), new THREE.MeshBasicMaterial({ color: '#143044', side: THREE.BackSide })));
  const skyPanel = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshBasicMaterial({ color: '#9BD6EE', side: THREE.DoubleSide }));
  skyPanel.position.set(0, 11, -8); skyPanel.rotation.x = Math.PI * 0.4; s.add(skyPanel);
  const jadeBounce = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshBasicMaterial({ color: '#1D6450', side: THREE.DoubleSide }));
  jadeBounce.position.set(0, -10, 0); jadeBounce.rotation.x = -Math.PI * 0.5; s.add(jadeBounce);
  const starStrip = new THREE.Mesh(new THREE.SphereGeometry(3.2, 10, 10), new THREE.MeshBasicMaterial({ color: '#FFE6A3' }));
  starStrip.position.set(10, 5, 8); s.add(starStrip);
  const cyanStrip = new THREE.Mesh(new THREE.SphereGeometry(2.6, 10, 10), new THREE.MeshBasicMaterial({ color: '#78DCE8' }));
  cyanStrip.position.set(-10, 4, -6); s.add(cyanStrip);
  return s;
}

/**
 * Sky Dome with subtle multicolored Nebula Milky Way ribbon bridging warp-transition.mp4
 * directly into The Origin + triangular screen-space dithering (ZERO 8-bit banding!)
 */
export function createDreamSkyMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeepSpace: { value: new THREE.Color('#040912') },
      uMidnight: { value: new THREE.Color('#0D2038') },
      uEmerald: { value: new THREE.Color('#195443') },
      uMoonlight: { value: new THREE.Color('#E4F5FF') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uJade: { value: new THREE.Color('#3DE0A8') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uSapphire: { value: new THREE.Color('#2E5EAA') },
      uAmber: { value: new THREE.Color('#D98F4E') },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
      uParallel: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uFragmentRatio, uDesaturate, uParallel;
      uniform vec3 uMoonDir, uDeepSpace, uMidnight, uEmerald, uMoonlight, uCyan, uJade, uGold, uSapphire, uAmber;
      varying vec3 vWorldDir;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        vec3 col = mix(uDeepSpace, uMidnight, smoothstep(0.06, 0.52, h));
        col = mix(col, uDeepSpace * 0.85, smoothstep(0.68, 1.0, h));

        // Emerald-teal twilight horizon haze bridging Hero green eye
        float horizon = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        col += mix(uEmerald, uMidnight * 1.4, 0.35) * horizon * 0.62;

        // Subtle overhead Milky Way Nebula ribbon bridging warp-transition.mp4 palette!
        float bandCoord = dir.x * 0.68 - dir.y * 0.55 + dir.z * 0.38;
        float bandMask = exp(-bandCoord * bandCoord * 7.5) * smoothstep(-0.05, 0.3, dir.y);
        vec2 uvSky = vec2(dir.x + dir.z * 0.6, dir.y * 1.4);
        float n1 = fbm(uvSky * 2.6 + vec2(uTime * 0.004, -uTime * 0.003));
        float n2 = fbm(uvSky * 4.8 - vec2(uTime * 0.005, uTime * 0.006));
        float nDust = smoothstep(0.38, 0.86, n1);
        vec3 nebCol = mix(uSapphire, uJade, n2);
        nebCol = mix(nebCol, uAmber, smoothstep(0.6, 0.92, n1 * n2 * 1.65) * 0.55);
        col += nebCol * nDust * bandMask * (0.48 + uFragmentRatio * 0.16);

        // Soft upper veil shimmer
        float veil = smoothstep(0.45, 0.88, fbm(dir.xz / (abs(dir.y) + 0.45) * 1.5)) * smoothstep(0.04, 0.45, dir.y);
        col += mix(uJade * 0.35, uCyan * 0.5, n2) * veil * 0.16;

        // Moonlight & subtle warm corona
        float md = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(md, 14.0) * (0.24 + uFragmentRatio * 0.14);
        col += uCyan * pow(md, 5.2) * 0.1;
        col += uGold * pow(md, 22.0) * (0.05 + uFragmentRatio * 0.1);

        // Parallel universe ("The Other Side") crimson-obsidian atmospheric tint
        if (uParallel > 0.01) {
          vec3 crimson = vec3(0.42, 0.05, 0.12);
          col = mix(col, mix(vec3(0.03, 0.01, 0.03), crimson, horizon * 0.8 + nDust * bandMask * 0.6), uParallel);
        }

        // Triangular screen-space dithering eliminates 8-bit concentric banding!
        float dither = (hash(gl_FragCoord.xy) + hash(gl_FragCoord.xy + 19.3) - 1.0) * 0.014;
        col += dither;

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.85), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createCrescentPlanetMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.68, 0.32, 0.65).normalize() },
      uLitColor: { value: new THREE.Color('#E4F5FF') },
      uAtmoColor: { value: new THREE.Color('#78DCE8') },
      uGoldTint: { value: new THREE.Color('#FFE6A3') },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
      uPupilMorph: { value: 0 },
      uParallel: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal; varying vec3 vViewPos; varying vec2 vUv;
      void main() {
        vUv = uv; vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir, uLitColor, uAtmoColor, uGoldTint;
      uniform float uFragmentRatio, uDesaturate, uPupilMorph, uParallel;
      varying vec3 vNormal, vViewPos; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec3 n = normalize(vNormal); vec3 v = normalize(vViewPos); vec3 l = normalize(uLightDir);
        float crescent = smoothstep(-0.14, 0.44, dot(n, l));
        float swirl = noise(vec2(vUv.x * 12.0, vUv.y * 28.0)) * 0.14;
        float bands = sin((vUv.y + swirl * 0.3) * 44.0) * 0.1 + cos(vUv.y * 21.0 + swirl * 2.0) * 0.06 + 0.9;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.6);
        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.35 + swirl * 0.4) * bands;
        vec3 col = mix(vec3(0.02, 0.04, 0.09), lit, crescent) + uAtmoColor * rim * (0.28 + crescent * 0.65);

        // Parallel universe crimson eclipse moon
        if (uParallel > 0.01) {
          vec3 darkCore = vec3(0.04, 0.005, 0.015);
          vec3 ring = vec3(0.95, 0.16, 0.24) * rim * 1.45;
          col = mix(col, darkCore + ring, uParallel);
        }

        // Secret Ending: moon subtly morphs into a watching emerald-gold pupil!
        if (uPupilMorph > 0.01) {
          float centerDot = max(dot(n, v), 0.0);
          float pupilDisk = smoothstep(0.84, 0.92, centerDot);
          float irisBand = smoothstep(0.42, 0.68, centerDot) * (1.0 - pupilDisk);
          vec3 irisCol = mix(vec3(0.08, 0.44, 0.34), vec3(0.28, 0.85, 0.66), sin(vUv.x * 58.0 + swirl * 8.0) * 0.5 + 0.5);
          vec3 eyeCol = mix(col, irisCol, irisBand * 0.85);
          eyeCol = mix(eyeCol, vec3(0.01, 0.02, 0.03), pupilDisk);
          eyeCol += uGoldTint * exp(-pow((centerDot - 0.86) * 28.0, 2.0)) * 0.55;
          col = mix(col, eyeCol, uPupilMorph);
        }

        col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(crescent * 0.96 + rim * 0.72 + 0.16 + uPupilMorph * 0.25, 0.0, 0.98));
      }
    `,
  });
}

/**
 * Swirling domain-warped GLSL Memory Portal Shader for The Origin!
 */
export function createOriginPortalMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float swirl = a + r * 3.2 - uTime * 0.45;
        float n1 = noise(vec2(cos(swirl) * 2.6 + r * 2.0, sin(swirl) * 2.6 - uTime * 0.25));
        float n2 = noise(vec2(a * 5.0 - uTime * 0.3, r * 6.5));
        float filaments = smoothstep(0.25, 0.85, n1 * 0.6 + n2 * 0.4);
        vec3 deep = vec3(0.03, 0.08, 0.14);
        vec3 emerald = vec3(0.14, 0.68, 0.52);
        vec3 cyan = vec3(0.45, 0.85, 0.92);
        vec3 gold = vec3(1.0, 0.88, 0.62);
        vec3 col = mix(deep, emerald, filaments * smoothstep(0.98, 0.2, r));
        col = mix(col, cyan, smoothstep(0.55, 0.95, n2) * (1.0 - r) * 0.72);
        col += gold * exp(-r * r * 10.0) * (0.45 + 0.2 * sin(uTime * 1.4));
        // Subtle parallax star specks inside portal depth
        float st = smoothstep(0.986, 1.0, hash(floor(p * 26.0 + vec2(uTime * 0.05, 0.0))));
        col += vec3(0.9, 0.96, 1.0) * st * (1.0 - r * 0.7) * 0.65;
        gl_FragColor = vec4(col, smoothstep(1.0, 0.88, r));
      }
    `,
  });
}

export function createGodRayMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#B5EFE8') },
      uOpacity: { value: 0.052 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uOpacity; uniform vec3 uColor; varying vec2 vUv;
      void main() {
        float sideFade = pow(sin(vUv.x * 3.14159), 1.8);
        float vertFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
        float shimmer = 0.78 + 0.22 * sin(uTime * 0.6 + vUv.x * 6.0);
        gl_FragColor = vec4(uColor, sideFade * vertFade * shimmer * uOpacity);
      }
    `,
  });
}

/**
 * Controlled-luminance Sanctuary Iris Vortex (NO pure-white bloom blowout!)
 */
export function createIrisVortexMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        float n1 = noise(vec2(a * 5.2, r * 4.5 - uTime * 0.22));
        float n2 = noise(vec2(a * 11.0 + 3.1, r * 8.5 + uTime * 0.16));
        float fibers = 0.35 + 0.65 * (n1 * 0.62 + n2 * 0.38);
        float pupil = smoothstep(0.32, 0.14, r);
        float irisRing = smoothstep(0.18, 0.36, r) * smoothstep(0.96, 0.52, r);
        float goldRim = exp(-pow((r - 0.34) * 11.0, 2.0)) * 0.48;
        vec3 irisCol = mix(vec3(0.05, 0.26, 0.22), vec3(0.16, 0.68, 0.54), fibers);
        irisCol = mix(irisCol, vec3(0.36, 0.76, 0.84), smoothstep(0.58, 0.9, n1) * 0.45);
        vec3 col = mix(irisCol * irisRing * 0.95, vec3(0.015, 0.03, 0.045), pupil);
        col += vec3(0.95, 0.82, 0.52) * goldRim;
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.01;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        float alpha = clamp((irisRing * 0.92 + pupil * 0.96 + goldRim * 0.4) * smoothstep(1.0, 0.78, r), 0.0, 0.92);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createSplashPoolMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uCyan, uMoon; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        // Organic irregular caustic water ripples (ZERO concentric cyan bullseye target!)
        float n1 = noise(p * 4.5 + vec2(uTime * 0.28, -uTime * 0.19));
        float n2 = noise(p * 7.8 - vec2(uTime * 0.22, uTime * 0.31));
        float caust = smoothstep(0.56, 0.92, n1 * 0.55 + n2 * 0.45);
        float edge = smoothstep(1.0, 0.18, r);
        float shimmer = 0.5 + 0.5 * sin(r * 10.0 - uTime * 2.2 + n1 * 3.8);
        vec3 col = mix(vec3(0.03, 0.13, 0.2), uCyan * 0.72, caust * 0.6 + shimmer * 0.14 * edge);
        col = mix(col, uMoon * 0.76, smoothstep(0.32, 0.0, r) * (0.28 + caust * 0.2));
        gl_FragColor = vec4(col, edge * 0.72);
      }
    `,
  });
}

export function createOceanMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  const ripples = [
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
  ];
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeep: { value: new THREE.Color('#040A14') },
      uShallow: { value: new THREE.Color('#0D2733') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uRipples: { value: ripples },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; varying vec3 vWorldPos; varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 0.65) * cos(p.z * 0.048 + uTime * 0.52) * 0.24;
        float w2 = sin((p.x + p.z) * 0.095 - uTime * 0.85) * 0.14;
        p.y += w1 + w2; vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate;
      uniform vec3 uMoonDir, uDeep, uShallow, uCyan, uMoon, uGold;
      uniform vec4 uRipples[4];
      varying vec3 vWorldPos; varying float vWave;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 uv = vWorldPos.xz * 0.068;
        float n1 = noise(uv + vec2(uTime * 0.055, uTime * 0.035));
        float n2 = noise(uv * 2.3 - vec2(uTime * 0.075, -uTime * 0.045));
        float caustic = smoothstep(0.68, 0.96, n1 * 0.55 + n2 * 0.45);
        float rippleSum = 0.0;
        for (int i = 0; i < 4; i++) {
          float age = uTime - uRipples[i].z;
          if (age > 0.0 && age < 4.5 && uRipples[i].w > 0.01) {
            float d = length(vWorldPos.xz - uRipples[i].xy);
            rippleSum += sin((d - age * 8.5) * 2.4) * exp(-pow(d - age * 8.5, 2.0) * 0.045) * (1.0 - age / 4.5) * uRipples[i].w;
          }
        }
        vec3 normal = normalize(vec3((n1 - 0.5) * 0.2 + vWave * 0.12 + rippleSum * 0.35, 1.0, (n2 - 0.5) * 0.2 + rippleSum * 0.35));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        vec3 reflDir = reflect(-viewDir, normal);
        vec3 col = mix(uDeep, uShallow, 0.4 + fresnel * 0.5);
        col = mix(col, uCyan * 0.5, fresnel * 0.36);
        col += uCyan * (caustic * 0.14 + abs(rippleSum) * 0.4);
        col += uMoon * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 10.0) * 0.18;
        col += mix(uMoon, uGold, 0.28) * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 56.0) * 1.1;
        float fog = smoothstep(85.0, 290.0, length(vWorldPos.xz - cameraPosition.xz));
        col = mix(col, vec3(0.05, 0.11, 0.17), fog);
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.008;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 0.94);
      }
    `,
    transparent: true,
  });
}

export function createGrassMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 0, 0) },
      uBaseColor: { value: new THREE.Color('#091B15') },
      uMidColor: { value: new THREE.Color('#195240') },
      uTipColor: { value: new THREE.Color('#42947E') },
      uMoonTip: { value: new THREE.Color('#B5EAD4') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform vec3 uPlayerPos;
      varying float vH, vSeed, vProx;
      attribute float aSeed;
      void main() {
        vH = uv.y; vSeed = aSeed;
        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float bend = pow(uv.y, 1.5);
        pos.x += (sin(uTime * 1.35 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28) * 0.15 + cos(uTime * 0.58 + instWorld.z * 0.18) * 0.07) * bend;
        pos.z += cos(uTime * 1.15 + instWorld.x * 0.34) * 0.09 * bend;
        // Soft natural droop outward so blades never look like vertical shark fins!
        pos.x += (aSeed - 0.5) * 0.24 * uv.y * uv.y;
        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        vProx = smoothstep(4.2, 0.6, pd) * step(abs(instWorld.y - uPlayerPos.y), 2.5);
        if (pd < 2.25 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 2.25) * bend * 0.72;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push; pos.z += dir.y * push; pos.y -= push * 0.25;
        }
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor, uMidColor, uTipColor, uMoonTip; uniform float uDesaturate;
      varying float vH, vSeed, vProx;
      void main() {
        vec3 tip = mix(uTipColor, uMoonTip, step(0.58, vSeed) * 0.62);
        vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.0, 0.55, vH));
        col = mix(col, tip, smoothstep(0.55, 1.0, vH));
        col += tip * pow(vH, 3.0) * (0.1 + vProx * 0.24);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Tiny crisp sparkling wildflowers + near-camera fade (ZERO giant bokeh blobs on mobile!)
 */
export function createFlowerMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMaxPx: { value: window.innerWidth <= 640 ? 8.0 : 11.5 },
      uDesaturate: { value: 0 },
      uCollapse: { value: 0 },
      uAscend: { value: 0 },
      uBloomWave: { value: 0 },
      uParallel: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime, uPixelRatio, uMaxPx, uCollapse, uAscend, uBloomWave, uParallel;
      uniform vec3 uPlayerPos;
      attribute vec3 aColor; attribute float aSeed, aSize;
      varying vec3 vColor; varying float vGlow; varying float vNearFade;
      void main() {
        vColor = mix(aColor, vec3(0.95, 0.18, 0.34), uParallel * 0.85);
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(4.8, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aSeed * 23.0);
        float waveDist = abs(length(wp.xz) - uBloomWave * 140.0);
        float bloom = exp(-waveDist * waveDist * 0.008) * step(0.01, uBloomWave) * 1.5;
        vGlow = 0.48 + twinkle * 0.42 + stepGlow * 0.9 + uAscend * 0.85 + bloom;
        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025 + uAscend * uAscend * (14.0 + aSeed * 38.0);
        wp = mix(wp, vec3(0.0, 12.0, -45.0), uCollapse * uCollapse);
        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.2, -mv.z);
        vNearFade = smoothstep(1.6, 3.6, dist);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.35) * 90.0 * uPixelRatio) / dist, 1.6, uMaxPx);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uDesaturate; varying vec3 vColor; varying float vGlow; varying float vNearFade;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float core = exp(-r * r * 52.0);
        float halo = exp(-r * r * 12.0) * 0.36;
        vec3 col = mix(vColor, vec3(1.0), core * 0.52) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(core + halo, 0.0, 1.0) * 0.86 * vNearFade);
      }
    `,
  });
}

export function createWaterfallMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uFreeze: { value: 0 },
      uFrozenTime: { value: 0 },
      uReverse: { value: 0 },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
      uDeep: { value: new THREE.Color('#0E2F42') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime, uFreeze, uFrozenTime, uReverse; varying vec2 vUv;
      void main() {
        vUv = uv;
        float wt = mix(uTime, uFrozenTime, uFreeze) * (1.0 - 2.0 * uReverse);
        vec3 p = position;
        p.z += sin(vUv.y * 8.0 + wt * 2.8) * 0.08 * (1.0 - vUv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uFreeze, uFrozenTime, uReverse, uDesaturate; uniform vec3 uCyan, uMoon, uDeep; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        float wt = mix(uTime, uFrozenTime, uFreeze) * (1.0 - 2.0 * uReverse);
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + wt * 1.45);
        vec2 s2 = vec2(vUv.x * 16.0 + 2.1, vUv.y * 4.4 + wt * 2.35);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.24, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        vec3 baseCyan = mix(uCyan, vec3(0.95, 0.22, 0.34), uReverse * 0.68);
        vec3 col = mix(uDeep, baseCyan * 0.9, smoothstep(0.18, 0.82, streak));
        col = mix(col, uMoon * 0.96, clamp(foamTop * 0.8 + foamBot * 0.65 + pow(streak, 2.6) * 0.28 + uFreeze * 0.22, 0.0, 0.95));
        float alpha = (0.36 + streak * 0.34 + uFreeze * 0.14) * smoothstep(1.0, 0.72, vUv.y) * smoothstep(0.0, 0.14, vUv.y) * edgeFade;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Delicate translucent emerald-cyan aurora borealis ribbon curving softly overhead
 */
export function createAuroraMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uEmerald: { value: new THREE.Color('#28D89E') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(p.x * 0.025 + uTime * 0.22) * 8.0 + cos(p.x * 0.014 - uTime * 0.16) * 4.5;
        p.y += sin(p.x * 0.02 + uTime * 0.18) * 2.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate;
      uniform vec3 uEmerald, uCyan, uGold;
      varying vec2 vUv;
      void main() {
        float fold1 = sin(vUv.x * 16.0 + uTime * 0.36) * 0.5 + 0.5;
        float fold2 = cos(vUv.x * 29.0 - uTime * 0.24) * 0.5 + 0.5;
        float curtain = pow(fold1 * 0.65 + fold2 * 0.35, 1.7);
        float vertical = smoothstep(0.0, 0.22, vUv.y) * pow(smoothstep(1.0, 0.2, vUv.y), 1.5);
        float ends = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
        vec3 col = mix(uEmerald, uCyan, smoothstep(0.15, 0.78, vUv.y));
        col = mix(col, uGold, pow(vUv.y, 3.0) * 0.28);
        float alpha = curtain * vertical * ends * 0.22;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createGlowSpriteTexture(innerColor = '#E4F5FF', outerColor = 'rgba(120,220,232,0)'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.26, innerColor + 'AA');
  g.addColorStop(0.58, outerColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
