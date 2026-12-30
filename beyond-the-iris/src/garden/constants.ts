export interface ValleyDestination {
  id: number;
  slug: 'garden' | 'forest' | 'cottage' | 'lake' | 'tree' | 'edge';
  label: string;
  subtitle: string;
  x: number;
  y: number;
  z: number;
  distanceFromStartM: number;
  radius: number;
  color: string;
}

export interface TreePlacement {
  x: number;
  z: number;
  height: number;
  radius: number;
}

export interface TulipPatch {
  x: number;
  z: number;
  r: number;
}

export type BedInstanceTuple = [
  string, // mesh prototype name e.g. "Butter 1"
  number, number, number, // tx, ty, tz
  number, number, number, number, // qx, qy, qz, qw
  number, number, number, // sx, sy, sz
];

export interface ValleyData {
  grid: {
    nx: number;
    nz: number;
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
    dx: number;
    dz: number;
  };
  waterY: number;
  lakeCenterXZ: [number, number];
  gardenCenterXZ: [number, number];
  trailWidthM: number;
  eyeHeightM: number;
  walkSpeedMps: number;
  fullWalkM: number;
  destinations: Array<{
    id: number;
    label: string;
    trail_entrance_xyz: [number, number, number];
    distance_from_start_m: number;
  }>;
  loopXYZ: Array<[number, number, number]>;
  trees: TreePlacement[];
  tulipPatches: TulipPatch[];
  cottageBox: { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number };
  dockBox: { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number };
  ancientTreeCenterXZ: [number, number];
  gatewayBox: { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number };
  heroBedTree: { name: string; t: [number, number, number]; r: [number, number, number, number]; s: [number, number, number] } | null;
  heroBedInstances: BedInstanceTuple[];
}

export const WORLD_EYE_HEIGHT = 1.6;
export const WORLD_WALK_SPEED = 4.8;
export const WORLD_STROLL_FAST_SPEED = 8.5;
export const WORLD_BOUNDS = { minX: -58.5, maxX: 58.5, minZ: -43.5, maxZ: 43.5 };

/**
 * Shared warm nostalgic three-note motif (D5 -> F#5 -> A5, slightly intimate)
 * echoed in the bicycle bell, cottage record player, forest wind chime, and final ridge.
 */
export const THREE_NOTE_MOTIF_HZ: [number, number, number] = [587.33, 739.99, 880.0];

/**
 * Golden late-afternoon sun positioned obliquely NORTH-WEST-UP so that when standing
 * south of the hero tulip bed looking north (matching 00-Original.webp), the sun backlights
 * the translucent petals while casting deep cool-olive woodland shadows toward the camera.
 */
export const SUN_DIRECTION_RAW: [number, number, number] = [-0.28, 0.34, -0.898];

/**
 * Primary hero bed anchor placed immediately north of Waypoint 01 [-9, y, 32]
 * so the trail skirts its south edge, hiding the path in the exact reference photo angle
 * while keeping the trail crystal clear from spawn facing toward Waypoint 02.
 */
export const HERO_BED_ANCHOR = {
  x: -8.6,
  z: 27.6,
  rotY: -0.06,
  scale: 1.08,
};

/**
 * Reference photo camera (for automated benchmark capture & comparison against 00-Original.webp).
 */
export const REFERENCE_PHOTO_CAM = {
  pos: [-8.7, 0.92, 30.85] as [number, number, number], // offset above terrain
  lookAt: [-8.55, 0.38, 26.85] as [number, number, number],
  fov: 38,
};

/**
 * First-person spawn right at Waypoint 01 looking west-northwest down the trail toward Waypoint 02.
 */
export const GARDEN_SPAWN = {
  x: -9.0,
  z: 32.0,
  yaw: 1.04, // facing -X, -Z down the trail toward Waypoint 02 (-41, 9)
  pitch: -0.04,
};

export const DESTINATION_SLUGS: Record<number, { slug: ValleyDestination['slug']; subtitle: string; color: string; radius: number }> = {
  1: { slug: 'garden', subtitle: 'Park the bicycle in the tulips', color: '#E9C455', radius: 13 },
  2: { slug: 'forest', subtitle: 'Follow a butterfly to a clearing', color: '#799968', radius: 13 },
  3: { slug: 'cottage', subtitle: 'Play a three-note melody', color: '#D49A6A', radius: 10 },
  4: { slug: 'lake', subtitle: 'Touch a reflection of night', color: '#72A5B8', radius: 12 },
  5: { slug: 'tree', subtitle: 'Sit while the leaves rise', color: '#A3B86C', radius: 11 },
  6: { slug: 'edge', subtitle: 'See the valley in the iris', color: '#F2C98A', radius: 11 },
};
