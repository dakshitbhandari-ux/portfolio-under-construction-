/**
 * Continuous Heightmap Mountain Valley — Beyond the Iris V5
 * Deterministic multi-octave FBM terrain with:
 * - Forest trail corridor (z: +72 -> +14) for Shot 1–4 cycling cinematic
 * - Ridge overlook meadow (The Origin at x:0, z:12) overlooking the entire fjord valley
 * - Reflective mountain lake basin (center x:0, z:-34, water y:-2.2)
 * - Left granite cliff shelf for The Archive Observatory (x:-36, z:-28)
 * - Right lakeshore meadow for The Workshop River Cabin (x:28, z:-22)
 * - Quiet northern cove / pier for The Wishing Well (x:-8, z:-56)
 * - High remote basalt peak for The Unknown Gateway (x:14, z:-94)
 */

export const WATER_LEVEL = -2.2;

// Winding forest cycling trail x(z) for z in [6..82]
export function getTrailCenterX(z: number): number {
  return Math.sin((z - 12) * 0.068) * 5.2 + Math.sin(z * 0.14) * 1.4;
}

function hash2(ix: number, iz: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function noise2(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm(x: number, z: number, octaves = 5): number {
  let v = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    v += noise2(x * freq, z * freq) * amp;
    norm += amp;
    freq *= 2.04;
    amp *= 0.48;
  }
  return v / norm;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

export function getTrailFactor(x: number, z: number): number {
  if (z < 6 || z > 84) return 0;
  const cx = getTrailCenterX(z);
  const d = Math.abs(x - cx);
  return 1 - smoothstep(1.2, 4.4, d);
}

/**
 * Single authoritative terrain height function shared by mesh vertices,
 * trees, rocks, wildflowers, cyclist tires, physics, and buildings!
 */
export function getTerrainHeight(x: number, z: number): number {
  // Base highland undulating terrain
  const macro = (fbm(x * 0.011 + 3.1, z * 0.011 + 7.4, 5) - 0.5) * 18;
  const detail = (fbm(x * 0.048 + 11.2, z * 0.048 + 2.7, 3) - 0.5) * 2.4;
  let h = macro + detail + 3.0;

  // Flanking mountain fjord walls framing left (west) and right (east) and distant north
  const valleyDist = Math.abs(x + Math.sin(z * 0.025) * 8);
  h += smoothstep(32, 118, valleyDist) * 34;
  h += smoothstep(-65, -140, z) * 32;

  // Southern forested ridge trail corridor (gentle downward slope toward overlook)
  if (z > 10) {
    const tCenter = getTrailCenterX(z);
    const tDist = Math.abs(x - tCenter);
    const ridgeMask = smoothstep(10, 26, z);
    const targetTrailY = 6.2 + smoothstep(20, 78, z) * 4.4;
    const corridor = 1 - smoothstep(3.2, 14.0, tDist);
    h = h * (1 - corridor * ridgeMask * 0.9) + targetTrailY * (corridor * ridgeMask * 0.9);
    const rut = 1 - smoothstep(0.6, 2.2, tDist);
    h -= rut * ridgeMask * 0.24;
  }

  // Origin ridge overlook meadow (x: 0, z: 14) — high panoramic cliff edge overlooking the fjord!
  const dOrigin = Math.hypot(x * 0.72, z - 14.5);
  const originMask = 1 - smoothstep(6.0, 14.5, dOrigin);
  h = h * (1 - originMask) + 6.1 * originMask;

  // Dramatic open amphitheater descent between overlook (z: 10) and fjord lake (z: -10)
  // Guarantees unobstructed vista straight down onto lake, waterfall, cabin & massif!
  if (z < 12 && z > -18 && Math.abs(x) < 30) {
    const vistaX = 1 - smoothstep(10, 28, Math.abs(x));
    const vistaZ = smoothstep(11.5, -10.5, z);
    const dropY = 6.1 - vistaZ * 9.2;
    const mask = vistaX * smoothstep(12, 8, z) * smoothstep(-22, -6, z);
    h = h * (1 - mask * 0.85) + dropY * (mask * 0.85);
  }

  // Carve winding Fjord Mountain Lake basin (center x: -2, z: -34)
  const lakeDx = (x + 2 + Math.sin(z * 0.05) * 6) / 28;
  const lakeDz = (z + 34) / 30;
  const lakeDist = Math.hypot(lakeDx, lakeDz);
  const lakeMask = 1 - smoothstep(0.55, 1.25, lakeDist);
  const lakeFloor = WATER_LEVEL - 3.8 + detail * 0.3;
  h = h * (1 - lakeMask) + lakeFloor * lakeMask;

  // Archive Cliff Shelf (west granite ledge overlooking the lake at x:-34, z:-26)
  const dArchive = Math.hypot(x + 34, z + 26);
  const archMask = 1 - smoothstep(7.5, 15.5, dArchive);
  h = h * (1 - archMask) + 6.6 * archMask;

  // Workshop Lakeshore Terrace (east bank at x:26, z:-22)
  const dWork = Math.hypot(x - 26, z + 22);
  const workMask = 1 - smoothstep(7.5, 15.5, dWork);
  h = h * (1 - workMask) + -0.35 * workMask;

  // Wishing Well Lakeshore Cove (north-west gentle promontory at x:-8, z:-56)
  const dWell = Math.hypot(x + 8, z + 56);
  const wellMask = 1 - smoothstep(6.5, 13.5, dWell);
  h = h * (1 - wellMask) + -0.85 * wellMask;

  // The Unknown Remote Peak (x:14, z:-94)
  const dUnk = Math.hypot(x - 14, z + 94);
  const unkMask = 1 - smoothstep(8.0, 20.0, dUnk);
  h = h * (1 - unkMask) + 12.2 * unkMask;

  return h;
}

export function getTerrainSlope(x: number, z: number): number {
  const e = 0.8;
  const hx = getTerrainHeight(x + e, z) - getTerrainHeight(x - e, z);
  const hz = getTerrainHeight(x, z + e) - getTerrainHeight(x, z - e);
  return Math.hypot(hx, hz) / (2 * e);
}

export function getTerrainNormal(x: number, z: number): [number, number, number] {
  const e = 0.8;
  const hl = getTerrainHeight(x - e, z);
  const hr = getTerrainHeight(x + e, z);
  const hd = getTerrainHeight(x, z - e);
  const hu = getTerrainHeight(x, z + e);
  const nx = hl - hr;
  const ny = 2 * e;
  const nz = hd - hu;
  const l = Math.hypot(nx, ny, nz) || 1;
  return [nx / l, ny / l, nz / l];
}
