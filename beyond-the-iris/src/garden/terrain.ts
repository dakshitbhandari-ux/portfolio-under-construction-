import type { ValleyData } from './constants';

/**
 * Exact O(1) bilinear terrain & trail sampler backed by Valley-Layout.glb's 241×181 heightmap.
 * Shared across physics, player grounding, cyclist tires, tulip clusters, trees, cottage, dock, and lake.
 */
export class ValleyTerrain {
  public readonly data: ValleyData;
  private readonly heights: Float32Array;
  private readonly nx: number;
  private readonly nz: number;
  private readonly minX: number;
  private readonly maxX: number;
  private readonly minZ: number;
  private readonly maxZ: number;
  private readonly invDx: number;
  private readonly invDz: number;

  // Coarse 2D grid cache for trail signed distance (121×91 = 1m spacing, instant lookups!)
  private readonly distNx = 121;
  private readonly distNz = 91;
  private readonly trailDistGrid: Float32Array;
  public readonly loopPoints: Array<[number, number, number]>;
  public readonly lakeCenterX: number;
  public readonly lakeCenterZ: number;
  public readonly waterY: number;

  constructor(data: ValleyData, heightBytes: ArrayBuffer) {
    this.data = data;
    this.heights = new Float32Array(heightBytes);
    this.nx = data.grid.nx;
    this.nz = data.grid.nz;
    this.minX = data.grid.minX;
    this.maxX = data.grid.maxX;
    this.minZ = data.grid.minZ;
    this.maxZ = data.grid.maxZ;
    this.invDx = 1 / data.grid.dx;
    this.invDz = 1 / data.grid.dz;
    this.loopPoints = data.loopXYZ;
    this.lakeCenterX = data.lakeCenterXZ[0];
    this.lakeCenterZ = data.lakeCenterXZ[1];
    this.waterY = data.waterY;

    this.trailDistGrid = new Float32Array(this.distNx * this.distNz);
    this.precomputeTrailDistanceField();
  }

  private precomputeTrailDistanceField(): void {
    const pts = this.loopPoints;
    for (let iz = 0; iz < this.distNz; iz++) {
      const z = this.minZ + iz;
      for (let ix = 0; ix < this.distNx; ix++) {
        const x = this.minX + ix;
        let bestSq = 1e9;
        for (let i = 0; i < pts.length; i++) {
          const dx = x - pts[i][0];
          const dz = z - pts[i][2];
          const d2 = dx * dx + dz * dz;
          if (d2 < bestSq) bestSq = d2;
        }
        this.trailDistGrid[iz * this.distNx + ix] = Math.sqrt(bestSq);
      }
    }
  }

  /**
   * Exact bilinearly interpolated height in metres (Y up).
   */
  public getHeight(x: number, z: number): number {
    const cx = Math.max(this.minX, Math.min(this.maxX, x));
    const cz = Math.max(this.minZ, Math.min(this.maxZ, z));
    const gx = (cx - this.minX) * this.invDx;
    const gz = (cz - this.minZ) * this.invDz;
    const ix = Math.min(this.nx - 2, Math.max(0, Math.floor(gx)));
    const iz = Math.min(this.nz - 2, Math.max(0, Math.floor(gz)));
    const fx = gx - ix;
    const fz = gz - iz;

    const h00 = this.heights[iz * this.nx + ix];
    const h10 = this.heights[iz * this.nx + ix + 1];
    const h01 = this.heights[(iz + 1) * this.nx + ix];
    const h11 = this.heights[(iz + 1) * this.nx + ix + 1];
    const h0 = h00 + (h10 - h00) * fx;
    const h1 = h01 + (h11 - h01) * fx;
    return h0 + (h1 - h0) * fz;
  }

  public getSlope(x: number, z: number): number {
    const e = 0.7;
    const hx = this.getHeight(x + e, z) - this.getHeight(x - e, z);
    const hz = this.getHeight(x, z + e) - this.getHeight(x, z - e);
    return Math.hypot(hx, hz) / (2 * e);
  }

  public getNormal(x: number, z: number): [number, number, number] {
    const e = 0.6;
    const hl = this.getHeight(x - e, z);
    const hr = this.getHeight(x + e, z);
    const hd = this.getHeight(x, z - e);
    const hu = this.getHeight(x, z + e);
    const nx = hl - hr;
    const ny = 2 * e;
    const nz = hd - hu;
    const len = Math.hypot(nx, ny, nz) || 1;
    return [nx / len, ny / len, nz / len];
  }

  /**
   * Distance in metres to the 396.2 m trail centreline.
   */
  public getTrailDistance(x: number, z: number): number {
    const gx = Math.max(0, Math.min(this.distNx - 1.001, x - this.minX));
    const gz = Math.max(0, Math.min(this.distNz - 1.001, z - this.minZ));
    const ix = Math.floor(gx);
    const iz = Math.floor(gz);
    const fx = gx - ix;
    const fz = gz - iz;
    const d00 = this.trailDistGrid[iz * this.distNx + ix];
    const d10 = this.trailDistGrid[iz * this.distNx + ix + 1];
    const d01 = this.trailDistGrid[(iz + 1) * this.distNx + ix];
    const d11 = this.trailDistGrid[(iz + 1) * this.distNx + ix + 1];
    return (d00 + (d10 - d00) * fx) * (1 - fz) + (d01 + (d11 - d01) * fx) * fz;
  }

  /**
   * 1.0 on worn trail centre -> 0.0 off-trail.
   */
  public getTrailMask(x: number, z: number): number {
    const d = this.getTrailDistance(x, z);
    const halfW = this.data.trailWidthM * 0.5;
    if (d <= halfW * 0.65) return 1;
    if (d >= halfW + 0.55) return 0;
    const t = (d - halfW * 0.65) / (halfW * 0.35 + 0.55);
    return 1 - t * t * (3 - 2 * t);
  }

  /**
   * True if point lies inside the Mirror Lake water footprint (elliptical shore matching Valley-Layout.glb).
   */
  public isInsideLake(x: number, z: number, margin = 0): boolean {
    // Lake bounds from GLB: x in [-3.16, 17.16], z in [-18.03, -1.97] -> rx=10.16, rz=8.03
    const dx = (x - this.lakeCenterX) / (10.16 + margin);
    const dz = (z - this.lakeCenterZ) / (8.03 + margin);
    return dx * dx + dz * dz < 1.0;
  }

  public isInsideCottageFootprint(x: number, z: number, margin = 0.6): boolean {
    const b = this.data.cottageBox;
    return x >= b.minX - margin && x <= b.maxX + margin && z >= b.minZ - margin && z <= b.maxZ + margin;
  }

  public getNearestTrailPoint(x: number, z: number): { x: number; y: number; z: number; idx: number; dist: number } {
    let bestIdx = 0;
    let bestSq = 1e9;
    const pts = this.loopPoints;
    for (let i = 0; i < pts.length; i++) {
      const dx = x - pts[i][0];
      const dz = z - pts[i][2];
      const d2 = dx * dx + dz * dz;
      if (d2 < bestSq) {
        bestSq = d2;
        bestIdx = i;
      }
    }
    const p = pts[bestIdx];
    return { x: p[0], y: p[1], z: p[2], idx: bestIdx, dist: Math.sqrt(bestSq) };
  }

  /**
   * Returns a point strictly on the trail matching the authored loop coordinate [0..1].
   */
  public getPointAlongLoop(u: number): { x: number; y: number; z: number; tx: number; tz: number } {
    const pts = this.loopPoints;
    const wrapped = ((u % 1) + 1) % 1;
    const f = wrapped * pts.length;
    const i0 = Math.floor(f) % pts.length;
    const i1 = (i0 + 1) % pts.length;
    const t = f - Math.floor(f);
    const p0 = pts[i0];
    const p1 = pts[i1];
    const x = p0[0] + (p1[0] - p0[0]) * t;
    const z = p0[2] + (p1[2] - p0[2]) * t;
    const y = this.getHeight(x, z);
    const dx = p1[0] - p0[0];
    const dz = p1[2] - p0[2];
    const l = Math.hypot(dx, dz) || 1;
    return { x, y, z, tx: dx / l, tz: dz / l };
  }

  public createTrailMaskTexture(): { data: Uint8Array<ArrayBuffer>; width: number; height: number } {
    const w = 241;
    const h = 181;
    const buf = new Uint8Array(new ArrayBuffer(w * h * 4));
    for (let iz = 0; iz < h; iz++) {
      const z = this.minZ + iz * 0.5;
      for (let ix = 0; ix < w; ix++) {
        const x = this.minX + ix * 0.5;
        const trail = this.getTrailMask(x, z);
        const terrY = this.getHeight(x, z);
        // Channel G: damp moss near lake / low shaded valley
        const lakeDx = (x - this.lakeCenterX) / 11.4;
        const lakeDz = (z - this.lakeCenterZ) / 9.2;
        const lakeNear = Math.max(0, 1 - Math.hypot(lakeDx, lakeDz) * 0.78);
        const shoreMask = Math.max(lakeNear, Math.max(0, Math.min(1, (this.waterY + 0.55 - terrY) / 0.9)));
        // Channel B: warm exposed rocky ridge at East Edge of Dreams (x > 34)
        const ridgeMask = Math.max(0, Math.min(1, (x - 32) / 22)) * Math.max(0, Math.min(1, (terrY - 2.6) / 3.0));
        // Channel A: flower bed rich dark humus near garden patches & deep woodland shade
        const gDist = Math.hypot(x + 9, z - 30);
        const gardenHumus = Math.max(0, Math.min(1, 1 - gDist / 14));

        const off = (iz * w + ix) * 4;
        buf[off] = Math.round(trail * 255);
        buf[off + 1] = Math.round(shoreMask * 255);
        buf[off + 2] = Math.round(ridgeMask * 255);
        buf[off + 3] = Math.round(gardenHumus * 255);
      }
    }
    return { data: buf, width: w, height: h };
  }
}
