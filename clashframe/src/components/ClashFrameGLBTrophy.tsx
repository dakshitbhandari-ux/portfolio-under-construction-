import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play } from 'lucide-react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface ClashFrameGLBTrophyProps {
  className?: string;
}

function canCreateWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * Exact native Three.js integration of the supplied ClashFrame.glb trophy,
 * faithfully matching viewer.js studio PMREM lighting, orange/cyan reflections,
 * ACESFilmic tone mapping, transparent canvas, camera framing, and embedded
 * 8-second Victory animation clip.
 */
export function ClashFrameGLBTrophy({ className = '' }: ClashFrameGLBTrophyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [playing, setPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const playingRef = useRef(playing);
  const dirtyRef = useRef(true);
  const resizeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    playingRef.current = playing;
    dirtyRef.current = true;
  }, [playing]);

  useEffect(() => {
    if (!fullscreen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  useEffect(() => {
    window.setTimeout(() => resizeRef.current?.(), 40);
  }, [fullscreen]);

  useEffect(() => {
    if (!canCreateWebGL()) {
      setFallback(true);
      return undefined;
    }
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'default',
      });
    } catch {
      setFallback(true);
      return undefined;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    const world = new THREE.Scene();
    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0.11, 0.12, 0.17);

    // Exact studio reflection panels from viewer.js
    const panelGeos: THREE.BufferGeometry[] = [];
    const panelMats: THREE.Material[] = [];
    const panel = (x: number, y: number, z: number, w: number, h: number, p: number, col = 0xffffff) => {
      const geo = new THREE.PlaneGeometry(w, h);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(col).multiplyScalar(p),
        side: THREE.DoubleSide,
      });
      panelGeos.push(geo);
      panelMats.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.lookAt(0, 0, 0);
      studio.add(mesh);
    };
    panel(-5, 2, 4, 2, 8, 5);
    panel(4, 3, 4, 1.5, 8, 7);
    panel(0, 6, -1, 6, 3, 4);
    panel(-1, 0, 6, 1, 6, 1.6);
    panel(-4, 1, -3, 3, 7, 6, 0xff6015); // warm orange reflection
    panel(4, 0, -3, 2, 9, 7, 0x1abfff);  // cool cyan reflection
    panel(1, -4, 4, 6, 0.65, 3);
    panel(-4, -3, 0, 1, 5, 2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(studio, 0.025);
    world.environment = envRT.texture;
    pmrem.dispose();
    panelGeos.forEach((g) => g.dispose());
    panelMats.forEach((m) => m.dispose());

    // Exact directional lights from viewer.js
    const keyLight = new THREE.DirectionalLight(0xffebcf, 2.8);
    keyLight.position.set(-3, 5, 4);
    world.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x11dfff, 2.0);
    rimLight.position.set(3, 2, -3);
    world.add(rimLight);

    // Exact camera framing from viewer.js
    const cam = new THREE.PerspectiveCamera(25, 1, 0.1, 100);
    const updateSize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const isMobile = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.position.set(0, 3.85, 13.96 / Math.min(1, w / h));
      cam.lookAt(0, 2.32, 0);
      cam.updateProjectionMatrix();
      dirtyRef.current = true;
    };
    resizeRef.current = updateSize;
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    let disposed = false;
    let rafId = 0;
    let mixer: THREE.AnimationMixer | null = null;
    let trophyRoot: THREE.Object3D | null = null;
    let yaw = 0;
    let dragX: number | null = null;
    let animTime = 0;
    let lastMs = performance.now();
    let visible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      dragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (dragX !== null) {
        yaw += (e.clientX - dragX) * 0.012;
        dragX = e.clientX;
        dirtyRef.current = true;
      }
    };
    const onPointerUp = () => {
      dragX = null;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        yaw -= 0.18;
        dirtyRef.current = true;
      } else if (e.key === 'ArrowRight') {
        yaw += 0.18;
        dirtyRef.current = true;
      } else if (e.code === 'Space') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('lostpointercapture', onPointerUp);
    canvas.addEventListener('keydown', onKeyDown);

    const loader = new GLTFLoader();
    loader.load(
      './trophy/ClashFrame.glb',
      (gltf) => {
        if (disposed) return;
        trophyRoot = gltf.scene;
        world.add(trophyRoot);

        // Preserve embedded Victory animation (8-second loop)
        if (gltf.animations && gltf.animations.length > 0) {
          const victoryClip =
            gltf.animations.find((a) => a.name.toLowerCase().includes('victory')) ?? gltf.animations[0];
          mixer = new THREE.AnimationMixer(trophyRoot);
          const action = mixer.clipAction(victoryClip);
          action.setLoop(THREE.LoopRepeat, Infinity);
          action.play();
        }

        const drawFrame = (t: number) => {
          if (trophyRoot) trophyRoot.rotation.y = yaw;
          if (mixer) mixer.setTime(t);
          renderer.render(world, cam);
        };

        drawFrame(0);
        setLoaded(true);

        const loop = (ms: number) => {
          if (disposed) return;
          const dt = Math.min(0.08, Math.max(0, (ms - lastMs) / 1000));
          lastMs = ms;
          if (visible && (playingRef.current || dirtyRef.current)) {
            if (playingRef.current && dragX === null) animTime += dt;
            drawFrame(animTime);
            dirtyRef.current = false;
          }
          rafId = window.requestAnimationFrame(loop);
        };
        rafId = window.requestAnimationFrame(loop);
      },
      undefined,
      () => {
        if (!disposed) setFallback(true);
      }
    );

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('lostpointercapture', onPointerUp);
      canvas.removeEventListener('keydown', onKeyDown);
      mixer?.stopAllAction();
      if (trophyRoot) {
        trophyRoot.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => m?.dispose?.());
          }
        });
      }
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={
        fullscreen
          ? 'fixed inset-0 z-[90] w-screen h-screen bg-[#070911]/96 backdrop-blur-md flex items-center justify-center'
          : `relative w-full h-[380px] sm:h-[470px] lg:h-[580px] flex items-center justify-center ${className}`
      }
    >
      {/* Subtle orange/cyan volumetric ambient glow behind transparent canvas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-[14%] top-[22%] w-[48%] h-[58%] rounded-full opacity-22 blur-[90px]"
          style={{ background: '#FF5722' }}
        />
        <div
          className="absolute right-[12%] top-[24%] w-[48%] h-[58%] rounded-full opacity-22 blur-[90px]"
          style={{ background: '#00D9FF' }}
        />
      </div>

      {/* Included transparent PNG fallback (shown if WebGL unavailable or while GLB loads) */}
      {(fallback || !loaded) && (
        <img
          src="./trophy/ClashFrame.png"
          alt="CLASHFRAME Champion Trophy"
          className="pointer-events-none absolute max-h-[88%] max-w-[92%] object-contain select-none"
        />
      )}

      {!fallback && (
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label="Interactive 3D CLASHFRAME Champion Trophy. Drag to rotate or use arrow keys. Press Space to pause or play animation."
          className={`relative z-10 w-full h-full block cursor-grab active:cursor-grabbing touch-none focus:outline-none transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Minimal Play/Pause & Fullscreen Inspection Controls */}
      {!fallback && (
        <div
          className={`absolute z-20 flex items-center gap-2 ${
            fullscreen ? 'top-5 right-5' : 'bottom-2 right-2 sm:top-3 sm:bottom-auto sm:right-3'
          }`}
        >
          <button
            type="button"
            data-trophy-toggle
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause Victory animation' : 'Play Victory animation'}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center bg-[#111214]/90 border border-[#3F434F] hover:border-[#FF5722] text-[#F5F5F5] cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            type="button"
            data-trophy-inspect
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit fullscreen inspection' : 'Inspect trophy fullscreen'}
            className="min-h-[38px] px-3 flex items-center gap-1.5 bg-[#111214]/90 border border-[#3F434F] hover:border-[#00D9FF] text-xs font-heading font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] cursor-pointer"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-[#FF5722]" /> Close
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-[#00D9FF]" /> Inspect
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
