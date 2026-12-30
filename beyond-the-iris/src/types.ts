export type QualityPreset = 'low' | 'medium' | 'high' | 'cinematic';
export type AtmosphereId = 'midnight' | 'morning' | 'afternoon' | 'evening' | '3am';

export interface AtmosphereConfig {
  id: AtmosphereId;
  label: string;
  skyDeep: string;
  skyMid: string;
  skyHorizon: string;
  fog: string;
  fogDensity: number;
  moonLight: string;
  moonIntensity: number;
  hemiSky: string;
  hemiGround: string;
  exposure: number;
}
export type ArchiveThemeId = 'novawave' | 'kairo' | 'lowstack' | 'clashframe';
export type LumiState =
  | 'Idle'
  | 'Following'
  | 'Guiding'
  | 'Landing'
  | 'Playing'
  | 'Discovering'
  | 'Waiting'
  | 'Returning';

export type DreamEventId =
  | 'celestial-migration'
  | 'meteor-shower'
  | 'gravity-reversal'
  | 'the-eclipse'
  | 'frozen-time'
  | 'memory-rain'
  | 'sleeping-giant'
  | 'cosmic-bloom';

export type EndingKind = 'awakening' | 'lucid-dreamer' | 'hidden-truth' | 'infinite-loop';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  badge?: string;
  accent: string;
  accentText?: string;
  accentSecondary?: string;
  liveUrl: string;
  description: string;
  tags: string[];
  desktopWebp?: string;
  desktopFallback?: string;
}

export interface PortfolioService {
  num: string;
  id: string;
  title: string;
  short: string;
  details: string;
}

export interface PortfolioTech {
  id: string;
  name: string;
  role: string;
}

export interface PortfolioConfig {
  brand?: {
    name?: string;
    monogram?: string;
    owner?: string;
    tagline?: string;
    domain?: string;
  };
  contact?: {
    email?: string;
    instagram?: string;
    instagramHandle?: string;
    defaultSubject?: string;
  };
  projects?: PortfolioProject[];
  services?: PortfolioService[];
  techStack?: PortfolioTech[];
}

export interface IrisSaveData {
  travellerId: string;
  visits: number;
  fragments: string[];
  discoveredIslands: string[];
  memories: string[];
  achievements: string[];
  realityShifts: number;
  echoCrystals: string[];
  secretUnlocked: boolean;
  secretSeen: boolean;
  lucidUnlocked: boolean;
  infiniteLoopSeen: boolean;
  lumiEnabled: boolean;
  atmosphere: AtmosphereId;
  atmosphereAuto: boolean;
  quality: QualityPreset;
  muted: boolean;
  wishesSent: number;
  lastPlayedAt: string;
}

export interface IslandDef {
  id: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  color: string;
  heightOffset?: (localX: number, localZ: number, distNorm: number) => number;
}

export interface WalkableSlab {
  id: string;
  cx: number;
  cz: number;
  halfW: number;
  halfL: number;
  yaw: number;
  yStart: number;
  yEnd: number;
  active: boolean;
  thickness?: number;
}

export interface CylinderCollider {
  x: number;
  z: number;
  radius: number;
  minY: number;
  maxY: number;
}

export interface Interactable {
  id: string;
  label: string;
  prompt: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  type:
    | 'origin-tree'
    | 'origin-bench'
    | 'origin-cabin'
    | 'project'
    | 'workshop'
    | 'workshop-builder'
    | 'workshop-mini-eye'
    | 'wishing-well'
    | 'unknown-door'
    | 'sanctuary-core'
    | 'fragment'
    | 'echo-crystal'
    | 'clock'
    | 'mirror'
    | 'astronaut'
    | 'shifting-door'
    | 'abandoned-pc';
  payload?: Record<string, unknown>;
  active: boolean;
}

export interface LaunchOptions {
  config?: PortfolioConfig;
  reducedMotion?: boolean;
  assetBase?: string;
  originScreenPos?: { x: number; y: number };
  initialMuted?: boolean;
  silentMount?: boolean;
  onReady?: () => void;
  onMuteChange?: (muted: boolean) => void;
  onWakeUp?: (finalState: { muted: boolean; secretSeen?: boolean; ending?: EndingKind }) => void;
  onFatalError?: (reason: 'webgl2-unsupported' | 'renderer-init-error' | 'context-lost', detail?: string) => void;
}
