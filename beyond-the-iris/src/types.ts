export type QualityPreset = 'low' | 'medium' | 'high';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  badge?: string;
  accent: string;
  accentText?: string;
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
  fragments: string[];
  secretUnlocked: boolean;
  secretSeen: boolean;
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
  yaw: number; // rotation around Y (radians)
  yStart: number; // height at local z = +halfL
  yEnd: number;   // height at local z = -halfL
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
    | 'project'
    | 'workshop'
    | 'wishing-well'
    | 'unknown-door'
    | 'sanctuary-core'
    | 'fragment'
    | 'clock'
    | 'mirror'
    | 'astronaut'
    | 'shifting-door';
  payload?: Record<string, unknown>;
  active: boolean;
}

export interface LaunchOptions {
  config?: PortfolioConfig;
  reducedMotion?: boolean;
  assetBase?: string; // e.g. './'
  originScreenPos?: { x: number; y: number };
  initialMuted?: boolean;
  silentMount?: boolean; // prepare silently behind video until ready!
  onReady?: () => void;
  onMuteChange?: (muted: boolean) => void;
  onWakeUp?: (finalState: { muted: boolean; secretSeen?: boolean }) => void;
  onFatalError?: (reason: 'webgl2-unsupported' | 'renderer-init-error' | 'context-lost', detail?: string) => void;
}
