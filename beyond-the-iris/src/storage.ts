import type { IrisSaveData, QualityPreset } from './types';

const STORAGE_KEY = 'pixelhaus_beyond_the_iris_v1';

export const FRAGMENT_IDS = ['frag-origin', 'frag-archive', 'frag-waterfall', 'frag-workshop', 'frag-astronaut'] as const;

export const FRAGMENT_CLUES: Record<string, { name: string; clue: string }> = {
  'frag-origin': {
    name: 'Iris of Memory',
    clue: 'Nestled among the glowing roots of the Great Ancient Tree at The Origin.',
  },
  'frag-archive': {
    name: 'Iris of Creation',
    clue: 'Atop the high fractured pedestal behind The Archive’s glowing portals.',
  },
  'frag-waterfall': {
    name: 'Iris of Tides',
    clue: 'Step straight through the luminous waterfall curtain to find the hidden grotto.',
  },
  'frag-workshop': {
    name: 'Iris of Craft',
    clue: 'Orbiting the floating rock beside the Clock that runs backwards.',
  },
  'frag-astronaut': {
    name: 'Iris of Wonder',
    clue: 'Drifting near the lone astronaut on the far eastern mist ledge.',
  },
};

function detectDefaultQuality(): QualityPreset {
  if (typeof window === 'undefined') return 'medium';
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (coarse || mem <= 4 || cores <= 4) return 'medium';
  return 'high';
}

export function loadIrisSave(): IrisSaveData {
  const defaults: IrisSaveData = {
    fragments: [],
    secretUnlocked: false,
    secretSeen: false,
    quality: detectDefaultQuality(),
    muted: false,
    wishesSent: 0,
    lastPlayedAt: new Date().toISOString(),
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<IrisSaveData>;
    const validFrags = Array.isArray(parsed.fragments)
      ? Array.from(new Set(parsed.fragments.filter((id): id is string => (FRAGMENT_IDS as readonly string[]).includes(id))))
      : [];
    const quality: QualityPreset =
      parsed.quality === 'low' || parsed.quality === 'medium' || parsed.quality === 'high'
        ? parsed.quality
        : defaults.quality;
    return {
      fragments: validFrags,
      secretUnlocked: Boolean(parsed.secretUnlocked || validFrags.length >= FRAGMENT_IDS.length),
      secretSeen: Boolean(parsed.secretSeen),
      quality,
      muted: Boolean(parsed.muted),
      wishesSent: typeof parsed.wishesSent === 'number' && parsed.wishesSent >= 0 ? parsed.wishesSent : 0,
      lastPlayedAt: new Date().toISOString(),
    };
  } catch {
    return defaults;
  }
}

export function saveIrisData(data: IrisSaveData): void {
  try {
    data.lastPlayedAt = new Date().toISOString();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota/privacy restrictions cleanly.
  }
}
