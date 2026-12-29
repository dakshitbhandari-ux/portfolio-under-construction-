import './styles.css';
import { DreamWorldController } from './DreamWorld';
import type { LaunchOptions } from './types';

/**
 * Strictly checks WebGL2 support (required by Three.js r170+).
 */
export function isWebGL2Available(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    return Boolean(gl && typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext);
  } catch {
    return false;
  }
}

export function isWebGLAvailable(): boolean {
  return isWebGL2Available();
}

export function launchDreamWorld(options: LaunchOptions): DreamWorldController {
  return new DreamWorldController(options);
}

export type { LaunchOptions };
