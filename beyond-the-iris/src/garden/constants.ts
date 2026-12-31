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

export interface KumaonExtrasData {
  walkSpeedMps: number;
  fullWalkM: number;
  anemones: Array<[number, number, number, number, number, number, number]>; // [variant, x, y, z, qy, qw, scale]
  lamps: Array<[number, number, number, number, number, number]>; // [x, y, z, qy, qw, scale]
  obstacles: Array<[number, number, number]>; // [x, z, radius]
}

export const WORLD_EYE_HEIGHT = 1.6;
/** Responsive exploration walking pace: 396.2 m at 3.2 m/s ≈ 2 min 04 s */
export const WORLD_WALK_SPEED = 3.2;
/** Brisk run pace on Shift (6.2 m/s; substepped <= 20ms so zero tunneling) */
export const WORLD_STROLL_FAST_SPEED = 6.2;
export const WORLD_BOUNDS = { minX: -58.3, maxX: 54.4, minZ: -43.3, maxZ: 43.3 };

/** Single authoritative Foxglove Cottage transform & collision envelope (matches parts/Foxglove-Cottage.glb) */
export const FOXGLOVE_COTTAGE = {
  cx: -37.0,
  floorBaseY: 2.1,
  interiorFloorY: 2.315,
  stepFloorY: 2.206,
  cz: -34.7,
  doorHalfWidth: 0.60,
  frontWallOffsetZ: 2.96, // world z = -31.74
  backWallOffsetZ: -2.95, // world z = -37.65
  sideWallHalfX: 3.70,    // world x = -40.70 .. -33.30
};

/** Single authoritative Larch Jetty & Mirror Lake bounds (matches parts/Koi-Pond.glb & viewer.js) */
export const MIRROR_LAKE_BOUNDS = {
  cx: 7.0,
  cz: -10.0,
  waterY: 0.92,
  rx: 9.38,
  rz: 7.48,
  jettyMinX: -5.62,
  jettyMaxX: 1.345,
  jettyCenterZ: -9.0,
  jettyHalfZ: 1.14,
  jettyWalkHalfZ: 0.84,
  jettyFloorY: 1.192,
};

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
 * First-person spawn at The Tulip Walk trailhead framing the dark right-hand oak trunk,
 * the parked green touring bicycle [-12.08, 28.37], and the sunlit trail curving ahead (views/Garden.jpg!).
 */
export const GARDEN_SPAWN = {
  x: -6.7,
  z: 33.55,
  yaw: 0.965, // facing [-14, 28.5] down the sunlit tulip curve past the dark trunk & green bicycle!
  pitch: -0.095,
};

export const DESTINATION_SLUGS: Record<number, { slug: ValleyDestination['slug']; title: string; subtitle: string; color: string; radius: number }> = {
  1: { slug: 'garden', title: 'The Tulip Walk', subtitle: 'Ring the bicycle bell in the tulips', color: '#E9C455', radius: 13 },
  2: { slug: 'forest', title: 'Butterfly Clearing', subtitle: 'Pause by the spotted fawn among the anemones', color: '#799968', radius: 13 },
  3: { slug: 'cottage', title: 'Foxglove Cottage', subtitle: 'Step inside to hear the three-note record', color: '#D49A6A', radius: 11 },
  4: { slug: 'lake', title: 'The Lily Pond', subtitle: 'Watch the koi and touch a reflection of stars', color: '#72A5B8', radius: 12 },
  5: { slug: 'tree', title: 'The Memory Oak', subtitle: 'Read the open book or sit while the leaves rise', color: '#A3B86C', radius: 11 },
  6: { slug: 'edge', title: 'The Iris', subtitle: 'Find the valley reflected in the copper spiral', color: '#F2C98A', radius: 11 },
};
