import type { ArchiveThemeId, AtmosphereConfig, AtmosphereId } from './types';

/**
 * Single authoritative source of truth for Beyond the Iris V4.
 * Fixes previous coordinate drift between the Celestial Map and 3D collectibles.
 */

export const STORAGE_KEY = 'pixelhaus_beyond_the_iris_v1';

export const ISLAND_POS = {
  origin: { id: 'origin', label: 'The Origin', subtitle: 'Island of Identity', x: 0, y: 0, z: 0, radius: 22, color: '#3DE0A8' },
  archive: { id: 'archive', label: 'The Archive', subtitle: 'Interactive Project Universes', x: -42, y: 3.5, z: -24, radius: 16.5, color: '#78DCE8' },
  archiveSpire: { id: 'archive-spire', label: 'Archive Spire', subtitle: 'High Pedestal', x: -55.5, y: 7.4, z: -34, radius: 3.4, color: '#FFE6A3' },
  workshop: { id: 'workshop', label: 'The Workshop', subtitle: 'Creative Laboratory', x: 40, y: 2.5, z: -22, radius: 16, color: '#3DE0A8' },
  workshopSpire: { id: 'workshop-spire', label: 'Clock Spire', subtitle: 'Where Time Runs Backwards', x: 56.5, y: 4.0, z: -26.5, radius: 4.0, color: '#FFE6A3' },
  well: { id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Connection & Lantern Lake', x: 0, y: 1.5, z: -56, radius: 14, color: '#FFE6A3' },
  waterfallLedge: { id: 'waterfall-ledge', label: 'Misty Waterfall', subtitle: 'Veil Between Worlds', x: -24, y: 2.0, z: -48, radius: 9.2, color: '#78DCE8' },
  hiddenGrotto: { id: 'hidden-grotto', label: 'Hidden Grotto', subtitle: 'Mirror to The Other Side', x: -24, y: 2.1, z: -57.5, radius: 5.8, color: '#FFE6A3' },
  unknown: { id: 'unknown', label: 'The Unknown', subtitle: 'The Forgotten Realm', x: 0, y: 9.5, z: -108, radius: 17, color: '#78DCE8' },
  astronautLedge: { id: 'astronaut-ledge', label: 'Outer Drift Ledge', subtitle: 'Quiet Orbit', x: 46, y: 4.5, z: -2, radius: 5.4, color: '#78DCE8' },
  cloudIsland: { id: 'cloud-island', label: 'Aether Cloud Isle', subtitle: 'Hidden Inside the Mist', x: -28, y: 16.5, z: -84, radius: 5.2, color: '#E4F5FF' },
} as const;

export const FRAGMENT_IDS = [
  'frag-origin',
  'frag-archive',
  'frag-waterfall',
  'frag-workshop',
  'frag-astronaut',
] as const;

export interface FragmentSpec {
  id: (typeof FRAGMENT_IDS)[number];
  name: string;
  clue: string;
  x: number;
  y: number;
  z: number;
  hex: string;
  islandId: string;
}

// Authoritative coordinates shared by 3D worldBuilder AND Constellation Map UI!
// Note: frag-workshop sits squarely on Clock Spire (56.5, 4.0, -26.5, r: 4.0) so walking collects it!
export const FRAGMENT_SPECS: FragmentSpec[] = [
  {
    id: 'frag-origin',
    name: 'Iris of Memory',
    clue: 'Nestled among the glowing roots of the Great Ancient Tree at The Origin.',
    x: -3.4,
    y: 1.9,
    z: -3.8,
    hex: '#3DE0A8',
    islandId: 'origin',
  },
  {
    id: 'frag-archive',
    name: 'Iris of Creation',
    clue: 'Atop the high fractured pedestal behind The Archive’s glowing portals.',
    x: -55.5,
    y: 9.2,
    z: -34.0,
    hex: '#78DCE8',
    islandId: 'archive-spire',
  },
  {
    id: 'frag-waterfall',
    name: 'Iris of Tides',
    clue: 'Step straight through the luminous waterfall curtain to find the hidden grotto.',
    x: -24.0,
    y: 4.15,
    z: -57.5,
    hex: '#5AE8F5',
    islandId: 'hidden-grotto',
  },
  {
    id: 'frag-workshop',
    name: 'Iris of Craft',
    clue: 'Resting beside the Clock Spire where brass gears turn backwards.',
    x: 58.6,
    y: 5.55,
    z: -25.4,
    hex: '#FFE6A3',
    islandId: 'workshop-spire',
  },
  {
    id: 'frag-astronaut',
    name: 'Iris of Wonder',
    clue: 'Drifting near the lone astronaut on the far eastern mist ledge.',
    x: 48.2,
    y: 6.0,
    z: -1.4,
    hex: '#3DE0A8',
    islandId: 'astronaut-ledge',
  },
];

export const FRAGMENT_CLUES: Record<string, { name: string; clue: string }> = Object.fromEntries(
  FRAGMENT_SPECS.map((f) => [f.id, { name: f.name, clue: f.clue }])
);

export const CORE_ISLAND_IDS = ['origin', 'archive', 'workshop', 'wishing-well', 'unknown'] as const;

export const ACHIEVEMENTS: { id: string; title: string; desc: string }[] = [
  { id: 'first-awakening', title: 'First Awakening', desc: 'Stepped beyond the iris for the first time.' },
  { id: 'wanderer', title: 'The Wanderer', desc: 'Discovered all five core floating islands.' },
  { id: 'stargazer', title: 'Stargazer', desc: 'Paused by the Origin bench or wished into the sky.' },
  { id: 'time-traveller', title: 'Time Traveller', desc: 'Observed the Chrono-Reverse Dial or slowed time.' },
  { id: 'observer', title: 'The Observer', desc: 'Entered an interactive Archive project universe.' },
  { id: 'beyond-reality', title: 'Beyond Reality', desc: 'Stepped through the mirror to The Other Side.' },
  { id: 'collector', title: 'The Collector', desc: 'Gathered all five Iris Fragments.' },
  { id: 'lucid-dreamer', title: 'Lucid Dreamer', desc: 'Unlocked and activated Lucid Dream mode.' },
  { id: 'awakened', title: 'The Awakened', desc: 'Witnessed The Hidden Truth behind the eye.' },
  { id: 'memory-keeper', title: 'Keeper of Memories', desc: 'Uncovered 6 or more hidden memories.' },
];

export const MEMORY_SPECS: { id: string; title: string; text: string }[] = [
  { id: 'mem-tree', title: 'First Curiosity', text: 'Every creation begins somewhere. Mine began with curiosity — and refusing generic templates.' },
  { id: 'mem-bench', title: 'Overlook Bench', text: 'Sometimes the quietest angle reveals how far a single idea can float.' },
  { id: 'mem-cabin', title: 'Abandoned Cabin', text: 'Draft notes, wireframes, and late-night experiments left warmly glowing beside the roots.' },
  { id: 'mem-portal-novawave', title: 'Blue Ocean City', text: 'NovaWave proved dense community features stay calm when layout structure comes first.' },
  { id: 'mem-portal-kairo', title: 'Emerald Race Hall', text: 'Kairo traded flat boxes for an illustrated centerpiece and tactile 3D perspective.' },
  { id: 'mem-portal-lowstack', title: 'Ultraviolet Vault', text: 'Vexen Lowstack united points, store stock, raffles, and bounties into one synced world.' },
  { id: 'mem-portal-clashframe', title: 'Championship Arena', text: 'CLASHFRAME turned community clips into reconciled brackets, 3D trophies, and broadcast overlays.' },
  { id: 'mem-builder', title: 'Blueprint Draft', text: 'A bespoke tool in The Workshop turning raw sparks into structured project briefs.' },
  { id: 'mem-clock', title: 'Backwards Hour', text: 'Reversing time reveals which tiny craft details actually endure.' },
  { id: 'mem-astro', title: 'Quiet Orbit', text: 'Floating headphones still hum ambient melodies far above the cloud line.' },
  { id: 'mem-other-side', title: 'Mirror Inversion', text: 'Behind every luminous dream sleeps its quiet reflection.' },
  { id: 'mem-infinite', title: 'Tiny Eye Inside', text: 'A miniature homepage floating in the Workshop — peering back inside itself.' },
];

export const ARCHIVE_PORTAL_THEMES: Record<
  ArchiveThemeId,
  { title: string; subtitle: string; primary: string; secondary: string; bg: string; fog: string; skyTop: string }
> = {
  novawave: {
    title: 'NovaWave',
    subtitle: 'Digital Ocean City',
    primary: '#2077F8',
    secondary: '#60A5FA',
    bg: '#040B1A',
    fog: '#071630',
    skyTop: '#030816',
  },
  kairo: {
    title: 'Kairo',
    subtitle: 'Emerald & Gold Kingdom',
    primary: '#53FC18',
    secondary: '#EDCF77',
    bg: '#030D0B',
    fog: '#07221B',
    skyTop: '#020A08',
  },
  lowstack: {
    title: 'Vexen Lowstack',
    subtitle: 'Ultraviolet Crystal Realm',
    primary: '#8B5CF6',
    secondary: '#EC4899',
    bg: '#0B0416',
    fog: '#1A0B2E',
    skyTop: '#070210',
  },
  clashframe: {
    title: 'CLASHFRAME',
    subtitle: 'Championship Arena',
    primary: '#FF5722',
    secondary: '#00D9FF',
    bg: '#09090B',
    fog: '#161318',
    skyTop: '#060608',
  },
};

export const ATMOSPHERE_PRESETS: Record<AtmosphereId, AtmosphereConfig> = {
  midnight: {
    id: 'midnight',
    label: 'Midnight',
    skyDeep: '#040912',
    skyMid: '#0D2038',
    skyHorizon: '#195443',
    fog: '#0A1826',
    fogDensity: 0.0072,
    moonLight: '#D2EEFF',
    moonIntensity: 1.95,
    hemiSky: '#8DC7E2',
    hemiGround: '#1B4638',
    exposure: 1.24,
  },
  morning: {
    id: 'morning',
    label: 'Morning',
    skyDeep: '#102438',
    skyMid: '#2D5875',
    skyHorizon: '#E8B87D',
    fog: '#324B5C',
    fogDensity: 0.0062,
    moonLight: '#FFE6B8',
    moonIntensity: 2.35,
    hemiSky: '#B8DCF0',
    hemiGround: '#2C5A46',
    exposure: 1.32,
  },
  afternoon: {
    id: 'afternoon',
    label: 'Afternoon',
    skyDeep: '#0E2D4D',
    skyMid: '#2B6E94',
    skyHorizon: '#8CCFB8',
    fog: '#23526A',
    fogDensity: 0.0052,
    moonLight: '#F4FAFF',
    moonIntensity: 2.45,
    hemiSky: '#C4ECFF',
    hemiGround: '#235A45',
    exposure: 1.3,
  },
  evening: {
    id: 'evening',
    label: 'Evening',
    skyDeep: '#110C22',
    skyMid: '#3C2348',
    skyHorizon: '#C77A8D',
    fog: '#261830',
    fogDensity: 0.0068,
    moonLight: '#FFD3B8',
    moonIntensity: 1.9,
    hemiSky: '#D2A6C4',
    hemiGround: '#1C2F28',
    exposure: 1.22,
  },
  '3am': {
    id: '3am',
    label: '3 AM',
    skyDeep: '#020408',
    skyMid: '#071222',
    skyHorizon: '#0C2D2B',
    fog: '#050C14',
    fogDensity: 0.0086,
    moonLight: '#8ED8F0',
    moonIntensity: 1.45,
    hemiSky: '#4B7D96',
    hemiGround: '#0E2420',
    exposure: 1.12,
  },
};

export function resolveLocalAtmosphere(): AtmosphereId {
  const h = new Date().getHours();
  if (h >= 2 && h < 5) return '3am';
  if (h >= 5 && h < 10) return 'morning';
  if (h >= 10 && h < 16) return 'afternoon';
  if (h >= 16 && h < 20) return 'evening';
  return 'midnight';
}

// Verified timeline entries derived strictly from actual dakshit.xyz projects & craft (zero invented history)
export const VERIFIED_TIMELINE = [
  { label: 'Craft Foundation', detail: 'Custom responsive websites, typography hierarchy, and interactive UI built from scratch.' },
  { label: 'NovaWave', detail: 'Multi-view creator rewards hub concept with leaderboards, loyalty tiers, and 10 arcade modules.' },
  { label: 'Kairo', detail: 'Streaming & race hub concept pairing noir-emerald direction with pointer-reactive 3D UI.' },
  { label: 'Vexen Lowstack', detail: 'Six-view creator hub uniting points wallets, store inventory, raffles, and bounties.' },
  { label: 'CLASHFRAME', detail: 'Esports clip battle arena featuring animated 3D trophy, 12 procedural clips, and bracket engine.' },
  { label: 'Beyond the Iris', detail: 'This hidden real-time WebGL2 & 2.5D subconscious universe living behind the homepage eye.' },
];
