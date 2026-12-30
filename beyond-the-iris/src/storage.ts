import { ACHIEVEMENTS, FRAGMENT_CLUES, FRAGMENT_IDS, STORAGE_KEY } from './constants';
import type { AtmosphereId, IrisSaveData, QualityPreset } from './types';

export { FRAGMENT_IDS, FRAGMENT_CLUES, ACHIEVEMENTS, STORAGE_KEY };

function detectDefaultQuality(): QualityPreset {
  if (typeof window === 'undefined') return 'medium';
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 4;
  if (coarse || mem <= 4 || cores <= 4) return 'medium';
  return 'high';
}

function generateTravellerId(): string {
  const num = 10000 + Math.floor(Math.random() * 89999);
  return `#${num}`;
}

export function loadIrisSave(): IrisSaveData {
  const defaults: IrisSaveData = {
    travellerId: generateTravellerId(),
    visits: 1,
    fragments: [],
    discoveredIslands: ['origin'],
    memories: [],
    achievements: ['first-awakening'],
    realityShifts: 0,
    echoCrystals: [],
    secretUnlocked: false,
    secretSeen: false,
    lucidUnlocked: false,
    infiniteLoopSeen: false,
    lumiEnabled: true,
    atmosphere: 'midnight',
    atmosphereAuto: false,
    quality: detectDefaultQuality(),
    muted: false,
    wishesSent: 0,
    lastPlayedAt: new Date().toISOString(),
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveIrisData(defaults);
      return defaults;
    }
    const parsed = JSON.parse(raw) as Partial<IrisSaveData>;
    const validFrags = Array.isArray(parsed.fragments)
      ? Array.from(new Set(parsed.fragments.filter((id): id is string => (FRAGMENT_IDS as readonly string[]).includes(id))))
      : [];
    const quality: QualityPreset =
      parsed.quality === 'low' || parsed.quality === 'medium' || parsed.quality === 'high'
        ? parsed.quality
        : defaults.quality;
    const atmosphere: AtmosphereId =
      parsed.atmosphere === 'midnight' ||
      parsed.atmosphere === 'morning' ||
      parsed.atmosphere === 'afternoon' ||
      parsed.atmosphere === 'evening' ||
      parsed.atmosphere === '3am'
        ? parsed.atmosphere
        : 'midnight';

    const validAchievs = Array.isArray(parsed.achievements)
      ? Array.from(new Set([...parsed.achievements, 'first-awakening']))
      : ['first-awakening'];

    const merged: IrisSaveData = {
      travellerId: typeof parsed.travellerId === 'string' && parsed.travellerId ? parsed.travellerId : defaults.travellerId,
      visits: typeof parsed.visits === 'number' && parsed.visits >= 0 ? parsed.visits + 1 : 1,
      fragments: validFrags,
      discoveredIslands: Array.isArray(parsed.discoveredIslands) && parsed.discoveredIslands.length
        ? Array.from(new Set(['origin', ...parsed.discoveredIslands]))
        : ['origin'],
      memories: Array.isArray(parsed.memories) ? Array.from(new Set(parsed.memories)) : [],
      achievements: validAchievs,
      realityShifts: typeof parsed.realityShifts === 'number' && parsed.realityShifts >= 0 ? parsed.realityShifts : 0,
      echoCrystals: Array.isArray(parsed.echoCrystals) ? Array.from(new Set(parsed.echoCrystals)) : [],
      secretUnlocked: Boolean(parsed.secretUnlocked || validFrags.length >= FRAGMENT_IDS.length),
      secretSeen: Boolean(parsed.secretSeen),
      lucidUnlocked: Boolean(parsed.lucidUnlocked || validFrags.length >= FRAGMENT_IDS.length),
      infiniteLoopSeen: Boolean(parsed.infiniteLoopSeen),
      lumiEnabled: typeof parsed.lumiEnabled === 'boolean' ? parsed.lumiEnabled : true,
      atmosphere,
      atmosphereAuto: Boolean(parsed.atmosphereAuto),
      quality,
      muted: Boolean(parsed.muted),
      wishesSent: typeof parsed.wishesSent === 'number' && parsed.wishesSent >= 0 ? parsed.wishesSent : 0,
      lastPlayedAt: new Date().toISOString(),
    };
    saveIrisData(merged);
    return merged;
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
