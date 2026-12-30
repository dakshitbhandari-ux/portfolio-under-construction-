import './styles.css';
import './garden/garden.css';
import { DreamWorldController } from './DreamWorld';
import { ForgottenGardenController } from './garden/controller';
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

export function launchDreamWorld(options: LaunchOptions): ForgottenGardenController | DreamWorldController {
  // Keep previous v5 experience recoverable behind ?iris=v5 development switch
  const params = new URLSearchParams(window.location.search);
  if (params.get('iris') === 'v5') {
    return new DreamWorldController(options);
  }
  return new ForgottenGardenController(options);
}

export type { LaunchOptions };
