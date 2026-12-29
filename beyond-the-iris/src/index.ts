import './styles.css';
import { DreamWorldController } from './DreamWorld';
import type { LaunchOptions } from './types';

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function launchDreamWorld(options: LaunchOptions): DreamWorldController {
  return new DreamWorldController(options);
}

export type { LaunchOptions };
