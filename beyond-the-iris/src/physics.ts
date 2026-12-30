import type { CylinderCollider, IslandDef, WalkableSlab } from './types';

export interface PlayerPhysicsState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  yaw: number;
  pitch: number;
  grounded: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  bobPhase: number;
  movingSpeed: number;
  respawning: boolean;
}

export interface MovementInput {
  forward: number; // -1..1
  right: number;   // -1..1
  sprint: boolean;
  jumpPressed: boolean;
}

export const PLAYER_EYE_HEIGHT = 1.72;
export const PLAYER_RADIUS = 0.48;
export const SPAWN_POS = { x: 0, y: 0.4, z: 16.5 };

export class DreamPhysics {
  public islands: IslandDef[] = [];
  public slabs: WalkableSlab[] = [];
  public colliders: CylinderCollider[] = [];
  public terrainHeightFn?: (x: number, z: number) => number;
  public terrainSlopeFn?: (x: number, z: number) => number;
  public waterLevel = -2.2;
  public bounds = { minX: -88, maxX: 88, minZ: -112, maxZ: 78 };

  public getIslandSurfaceY(island: IslandDef, wx: number, wz: number): number | null {
    const dx = wx - island.x;
    const dz = wz - island.z;
    const dist = Math.hypot(dx, dz);
    if (dist > island.radius + 0.35) return null;
    const norm = Math.min(1, dist / island.radius);
    const crown = Math.cos(norm * Math.PI * 0.5) * 0.35;
    const extra = island.heightOffset ? island.heightOffset(dx, dz, norm) : 0;
    return island.y + crown + extra;
  }

  public getSlabSurfaceY(slab: WalkableSlab, wx: number, wz: number): number | null {
    if (!slab.active) return null;
    const dx = wx - slab.cx;
    const dz = wz - slab.cz;
    const cos = Math.cos(-slab.yaw);
    const sin = Math.sin(-slab.yaw);
    const lx = dx * cos - dz * sin;
    const lz = dx * sin + dz * cos;
    if (Math.abs(lx) > slab.halfW + 0.32 || Math.abs(lz) > slab.halfL + 0.32) return null;
    // t = 0 at local +halfL (yStart), 1 at local -halfL (yEnd)
    const t = Math.max(0, Math.min(1, (slab.halfL - lz) / (slab.halfL * 2)));
    return slab.yStart + (slab.yEnd - slab.yStart) * t;
  }

  public getGroundHeightAt(wx: number, wz: number, currentFeetY: number): number | null {
    if (this.terrainHeightFn) {
      return Math.max(this.waterLevel - 0.14, this.terrainHeightFn(wx, wz));
    }
    let best: number | null = null;
    const stepAllowance = 1.65;

    for (const isl of this.islands) {
      const sy = this.getIslandSurfaceY(isl, wx, wz);
      if (sy !== null && sy <= currentFeetY + stepAllowance) {
        if (best === null || sy > best) best = sy;
      }
    }
    for (const slab of this.slabs) {
      const sy = this.getSlabSurfaceY(slab, wx, wz);
      if (sy !== null && sy <= currentFeetY + stepAllowance) {
        if (best === null || sy > best) best = sy;
      }
    }
    return best;
  }

  public step(
    player: PlayerPhysicsState,
    input: MovementInput,
    dt: number,
    onVoidFall: () => void
  ): void {
    const safeDt = Math.min(dt, 0.05);

    // Ground response is quick, with the original speed limits and air control.
    const walkSpeed = 6.2;
    const sprintSpeed = 10.6;
    const maxSpeed = input.sprint ? sprintSpeed : walkSpeed;

    const sinY = Math.sin(player.yaw);
    const cosY = Math.cos(player.yaw);
    const fwdX = -sinY;
    const fwdZ = -cosY;
    const rightX = cosY;
    const rightZ = -sinY;

    let wishX = fwdX * input.forward + rightX * input.right;
    let wishZ = fwdZ * input.forward + rightZ * input.right;
    const wishLen = Math.hypot(wishX, wishZ);
    if (wishLen > 1) {
      wishX /= wishLen;
      wishZ /= wishLen;
    }

    // Exponential response keeps starting and stopping consistent across refresh rates.
    const accel = player.grounded ? 1 - Math.exp(-20 * safeDt) : Math.min(1, 5.2 * safeDt);
    const decel = player.grounded ? 1 - Math.exp(-26 * safeDt) : Math.min(1, 1.6 * safeDt);

    if (wishLen > 0.01) {
      player.vx += (wishX * maxSpeed - player.vx) * accel;
      player.vz += (wishZ * maxSpeed - player.vz) * accel;
    } else {
      player.vx -= player.vx * decel;
      player.vz -= player.vz * decel;
      if (Math.abs(player.vx) < 0.02) player.vx = 0;
      if (Math.abs(player.vz) < 0.02) player.vz = 0;
    }

    // Jump buffering + coyote time for forgiving dreamy platforming
    if (input.jumpPressed) player.jumpBufferTimer = 0.14;
    else player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - safeDt);

    if (player.grounded) player.coyoteTimer = 0.15;
    else player.coyoteTimer = Math.max(0, player.coyoteTimer - safeDt);

    if (player.jumpBufferTimer > 0 && player.coyoteTimer > 0) {
      player.vy = 7.4; // slightly floaty dreamy jump
      player.grounded = false;
      player.coyoteTimer = 0;
      player.jumpBufferTimer = 0;
    }

    // Slightly lower dreamy gravity
    const gravity = player.vy > 0 ? 11.2 : 10.0;
    player.vy = Math.max(-24, player.vy - gravity * safeDt);

    let nextX = player.x + player.vx * safeDt;
    let nextZ = player.z + player.vz * safeDt;
    let nextY = player.y + player.vy * safeDt;

    // Resolve bounds & steep cliff slope limits for continuous heightmap valley
    if (this.terrainHeightFn) {
      nextX = Math.max(this.bounds.minX, Math.min(this.bounds.maxX, nextX));
      nextZ = Math.max(this.bounds.minZ, Math.min(this.bounds.maxZ, nextZ));
      if (this.terrainSlopeFn && this.terrainSlopeFn(nextX, nextZ) > 1.32) {
        const nextH = this.terrainHeightFn(nextX, nextZ);
        if (nextH > player.y + 0.15) {
          nextX = player.x;
          nextZ = player.z;
          player.vx *= 0.25;
          player.vz *= 0.25;
        }
      }
    }

    // Resolve cylinder colliders (ancient tree trunk, well rim, monoliths, doors)
    for (const c of this.colliders) {
      if (nextY + PLAYER_EYE_HEIGHT < c.minY || nextY > c.maxY) continue;
      const dx = nextX - c.x;
      const dz = nextZ - c.z;
      const dist = Math.hypot(dx, dz);
      const minDist = c.radius + PLAYER_RADIUS;
      if (dist < minDist) {
        if (dist > 0.0001) {
          const nx = dx / dist;
          const nz = dz / dist;
          nextX = c.x + nx * minDist;
          nextZ = c.z + nz * minDist;
        } else {
          nextX = c.x + minDist;
        }
      }
    }

    // Ground snap check
    const groundY = this.getGroundHeightAt(nextX, nextZ, player.y);
    if (groundY !== null && nextY <= groundY + 0.08 && player.vy <= 0.1) {
      nextY = groundY;
      player.vy = 0;
      player.grounded = true;
    } else if (groundY !== null && player.grounded && nextY - groundY < 0.65 && player.vy <= 0) {
      // Smoothly follow downward slopes / staircases without hopping
      nextY = groundY;
      player.vy = 0;
    } else {
      player.grounded = false;
    }

    player.x = nextX;
    player.y = nextY;
    player.z = nextZ;

    player.movingSpeed = Math.hypot(player.vx, player.vz);
    if (player.grounded && player.movingSpeed > 0.5) {
      player.bobPhase += safeDt * (input.sprint ? 11.5 : 7.8);
    }

    // Void fall detection & gentle respawn
    if (player.y < -14 && !player.respawning) {
      player.respawning = true;
      onVoidFall();
    }
  }
}
