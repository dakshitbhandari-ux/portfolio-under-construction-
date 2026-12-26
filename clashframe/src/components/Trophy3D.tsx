import { Component, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import { Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import type { TrophyVariant } from '../types';

type TrophyMetal = 'gold' | 'chrome' | 'obsidian' | 'orange';

interface Trophy3DProps {
  variant?: TrophyVariant;
  metal?: TrophyMetal;
  interactive?: boolean;
  engravedText?: string;
  heightClass?: string;
  compact?: boolean;
  showInspectToggle?: boolean;
  heroMode?: boolean;
}

const METAL_STYLES: Record<TrophyMetal, { primary: string; rim: string; emissive: string; metalness: number; roughness: number }> = {
  gold: { primary: '#F5BD4F', rim: '#FFE7A3', emissive: '#6E3E00', metalness: 0.92, roughness: 0.17 },
  chrome: { primary: '#DCE6F0', rim: '#FFFFFF', emissive: '#0B495C', metalness: 0.95, roughness: 0.13 },
  obsidian: { primary: '#2D333E', rim: '#00D9FF', emissive: '#0A252E', metalness: 0.88, roughness: 0.22 },
  orange: { primary: '#FF6B35', rim: '#FFC091', emissive: '#6B1F00', metalness: 0.88, roughness: 0.18 },
};

function canCreateWebGLContext(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/** Creates an engraved band texture procedurally for the circular base */
function useEngravedTexture(text: string): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#14171D';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#FF5722';
      ctx.fillRect(0, 0, canvas.width, 8);
      ctx.fillStyle = '#00D9FF';
      ctx.fillRect(0, 120, canvas.width, 8);
      ctx.fillStyle = '#F5F5F5';
      ctx.font = 'bold 42px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = `  •  ${text.toUpperCase()}  •  `;
      ctx.fillText(label.repeat(2), canvas.width / 2, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, [text]);
}

function LayeredBase({ engravedText, ringAccent = '#FF5722' }: { engravedText: string; ringAccent?: string }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const engravedTex = useEngravedTexture(engravedText);

  useEffect(() => {
    return () => {
      engravedTex.dispose();
    };
  }, [engravedTex]);

  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.y += Math.min(delta, 0.05) * 0.25;
  });

  return (
    <group position={[0, -0.32, 0]}>
      {/* Reflective outer stadium platform */}
      <mesh position={[0, -0.26, 0]} receiveShadow>
        <cylinderGeometry args={[1.9, 2.05, 0.14, 48]} />
        <meshStandardMaterial color="#111419" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Titanium octagonal tier */}
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[1.42, 1.62, 0.28, 8]} />
        <meshStandardMaterial color="#181B22" metalness={0.88} roughness={0.28} />
      </mesh>
      {/* Engraved rotating insignia band */}
      <mesh ref={ringRef} position={[0, -0.06, 0]}>
        <cylinderGeometry args={[1.53, 1.53, 0.18, 48, 1, true]} />
        <meshStandardMaterial map={engravedTex} metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Embedded orange + cyan light strips */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.028, 12, 64]} />
        <meshStandardMaterial color={ringAccent} emissive={ringAccent} emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.98, 0.022, 12, 48]} />
        <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.6} />
      </mesh>
      {/* Inner titanium crown collar */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.88, 1.05, 0.16, 16]} />
        <meshStandardMaterial color="#21252F" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  );
}

/** 6 Distinct Original Procedural 3D Championship Trophy Models */
function TrophyModelSwitch({
  variant,
  metal,
  engravedText,
  pointerRef,
  inspectMode,
  compact,
}: {
  variant: TrophyVariant;
  metal: TrophyMetal;
  engravedText: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  inspectMode: boolean;
  compact: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const shardRef = useRef<THREE.Group>(null);
  const style = METAL_STYLES[metal];

  const cupGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.58, 0),
      new THREE.Vector2(0.52, 0.08),
      new THREE.Vector2(0.42, 0.16),
      new THREE.Vector2(0.32, 0.36),
      new THREE.Vector2(0.28, 0.56),
      new THREE.Vector2(0.46, 0.78),
      new THREE.Vector2(0.7, 0.98),
      new THREE.Vector2(0.92, 1.4),
      new THREE.Vector2(1.06, 1.98),
      new THREE.Vector2(1.08, 2.06),
      new THREE.Vector2(0.96, 2.12),
      new THREE.Vector2(0.84, 2.0),
      new THREE.Vector2(0.76, 1.44),
      new THREE.Vector2(0.48, 0.96),
      new THREE.Vector2(0.01, 0.84),
    ];
    return new THREE.LatheGeometry(pts, 64);
  }, []);

  useEffect(() => {
    return () => {
      cupGeometry.dispose();
    };
  }, [cupGeometry]);

  const shards = useMemo(
    () => [
      { pos: [-1.58, 1.05, 0.35] as [number, number, number], scale: 0.15, color: '#FF5722' },
      { pos: [1.62, 1.25, -0.25] as [number, number, number], scale: 0.13, color: '#00D9FF' },
      { pos: [1.34, -0.1, 0.7] as [number, number, number], scale: 0.11, color: '#FF8A00' },
      { pos: [-1.36, 0.05, -0.58] as [number, number, number], scale: 0.12, color: '#00D9FF' },
      { pos: [0.3, 2.25, -0.9] as [number, number, number], scale: 0.09, color: '#F5F5F5' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current && !inspectMode) {
      const targetY = pointerRef.current.x * 0.75 + state.clock.elapsedTime * 0.3;
      const targetX = pointerRef.current.y * 0.18;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * dt * 2.5;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * dt * 2.2;
    }
    if (shardRef.current) shardRef.current.rotation.y -= dt * 0.25;
  });

  const scale = compact ? 0.8 : 0.92;

  return (
    <group position={[0, -0.95, 0]} scale={scale}>
      <LayeredBase engravedText={engravedText} ringAccent={variant === 'best_gameplay' ? '#42FF87' : '#FF5722'} />

      <Float speed={inspectMode ? 0 : 1.5} rotationIntensity={inspectMode ? 0 : 0.04} floatIntensity={inspectMode ? 0 : 0.2}>
        <group ref={groupRef} position={[0, 0.08, 0]}>
          {/* 1. GRAND CHAMPION — Gold Chalice + Titanium Ribs + Crystal Core + Mechanical Wings */}
          {variant === 'grand_champion' && (
            <>
              <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.62, 0.76, 0.22, 8]} />
                <meshStandardMaterial color="#1A1D25" metalness={0.92} roughness={0.22} />
              </mesh>
              <mesh geometry={cupGeometry}>
                <meshStandardMaterial color={style.primary} emissive={style.emissive} emissiveIntensity={0.22} metalness={style.metalness} roughness={style.roughness} />
              </mesh>
              {/* Black titanium outer cage ribs */}
              {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, i) => (
                <group key={i} rotation={[0, ang, 0]}>
                  <mesh position={[0, 1.12, 0.84]} rotation={[-0.22, 0, 0]}>
                    <boxGeometry args={[0.1, 1.38, 0.1]} />
                    <meshStandardMaterial color="#181B22" metalness={0.9} roughness={0.26} />
                  </mesh>
                </group>
              ))}
              {/* Embedded energy halo ring */}
              <mesh position={[0, 1.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.0, 0.042, 16, 48]} />
                <meshStandardMaterial color={style.rim} emissive="#FF5722" emissiveIntensity={0.9} metalness={0.9} roughness={0.18} />
              </mesh>
              {/* Mechanical articulated side wing handles w/ orange & cyan strips */}
              {[-1, 1].map((dir) => (
                <group key={dir} position={[dir * 1.02, 1.38, 0]} scale={[dir, 1, 1]}>
                  <mesh position={[0.18, 0.16, 0]} rotation={[0, 0, -0.38]}>
                    <boxGeometry args={[0.18, 1.06, 0.14]} />
                    <meshStandardMaterial color="#1B1F28" metalness={0.9} roughness={0.24} />
                  </mesh>
                  <mesh position={[0.3, 0.34, 0]} rotation={[0, 0, -0.52]}>
                    <boxGeometry args={[0.09, 0.72, 0.16]} />
                    <meshStandardMaterial color={style.primary} metalness={0.95} roughness={0.15} />
                  </mesh>
                  <mesh position={[0.04, -0.28, 0]} rotation={[0, 0, 0.62]}>
                    <boxGeometry args={[0.13, 0.62, 0.12]} />
                    <meshStandardMaterial color={style.rim} metalness={0.95} roughness={0.18} />
                  </mesh>
                  <mesh position={[0.25, 0.56, 0]} rotation={[0, 0, -0.68]}>
                    <boxGeometry args={[0.06, 0.42, 0.18]} />
                    <meshStandardMaterial color={dir < 0 ? '#FF5722' : '#00D9FF'} emissive={dir < 0 ? '#FF5722' : '#00D9FF'} emissiveIntensity={2.0} />
                  </mesh>
                </group>
              ))}
              {/* Faceted crystal center with glowing inner refractor core */}
              <group position={[0, 2.48, 0]}>
                <mesh rotation={[0.4, Math.PI / 4, 0.35]}>
                  <octahedronGeometry args={[0.34, 0]} />
                  <meshStandardMaterial color="#8BF4FF" emissive="#00D9FF" emissiveIntensity={1.2} metalness={0.85} roughness={0.08} transparent opacity={0.88} />
                </mesh>
                <mesh rotation={[-0.3, Math.PI / 3, 0.2]}>
                  <octahedronGeometry args={[0.17, 0]} />
                  <meshStandardMaterial color="#FFFFFF" emissive="#42F0FF" emissiveIntensity={2.6} />
                </mesh>
              </group>
            </>
          )}

          {/* 2. COMMUNITY FAVOURITE — Radial Starburst Prism & Glowing Halo */}
          {variant === 'community_favourite' && (
            <>
              <mesh position={[0, 0.72, 0]}>
                <cylinderGeometry args={[0.18, 0.38, 1.35, 16]} />
                <meshStandardMaterial color="#1A1F28" metalness={0.9} roughness={0.22} />
              </mesh>
              <mesh position={[0, 1.65, 0]} rotation={[0, Math.PI / 4, 0]}>
                <octahedronGeometry args={[0.68, 0]} />
                <meshStandardMaterial color={style.primary} metalness={0.94} roughness={0.12} emissive={style.emissive} emissiveIntensity={0.35} />
              </mesh>
              <mesh position={[0, 1.65, 0]} rotation={[Math.PI / 3, 0, 0]}>
                <torusGeometry args={[1.1, 0.05, 16, 48]} />
                <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.6} />
              </mesh>
              <mesh position={[0, 1.65, 0]} rotation={[-Math.PI / 3, 0, 0]}>
                <torusGeometry args={[0.96, 0.04, 16, 48]} />
                <meshStandardMaterial color="#FF5722" emissive="#FF5722" emissiveIntensity={1.5} />
              </mesh>
            </>
          )}

          {/* 3. BEST GAMEPLAY — Precision Reticle Monolith */}
          {variant === 'best_gameplay' && (
            <>
              {[-0.62, 0.62].map((x) => (
                <mesh key={x} position={[x, 1.15, 0]}>
                  <boxGeometry args={[0.16, 2.2, 0.24]} />
                  <meshStandardMaterial color="#1D222D" metalness={0.9} roughness={0.24} />
                </mesh>
              ))}
              <mesh position={[0, 1.48, 0]}>
                <torusGeometry args={[0.88, 0.09, 16, 4]} />
                <meshStandardMaterial color={style.primary} metalness={0.95} roughness={0.15} />
              </mesh>
              <mesh position={[0, 1.48, 0]}>
                <octahedronGeometry args={[0.42, 0]} />
                <meshStandardMaterial color="#42FF87" emissive="#42FF87" emissiveIntensity={1.8} />
              </mesh>
              <mesh position={[0, 1.48, 0]}>
                <boxGeometry args={[1.6, 0.05, 0.06]} />
                <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.8} />
              </mesh>
            </>
          )}

          {/* 4. BEST COMEBACK — Twin Rising Phoenix Blades */}
          {variant === 'best_comeback' && (
            <>
              {[-1, 1].map((dir) => (
                <mesh key={dir} position={[dir * 0.45, 1.25, 0]} rotation={[0, 0, dir * -0.28]}>
                  <boxGeometry args={[0.24, 2.35, 0.14]} />
                  <meshStandardMaterial color={style.primary} emissive={style.emissive} emissiveIntensity={0.4} metalness={0.9} roughness={0.18} />
                </mesh>
              ))}
              <mesh position={[0, 1.25, 0]} rotation={[0.4, 0, 0.78]}>
                <octahedronGeometry args={[0.52, 0]} />
                <meshStandardMaterial color="#FF8A00" emissive="#FF5722" emissiveIntensity={2.0} />
              </mesh>
              <mesh position={[0, 2.1, 0]}>
                <coneGeometry args={[0.35, 0.7, 4]} />
                <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.4} />
              </mesh>
            </>
          )}

          {/* 5. FUNNIEST MOMENT — Kinetic Orbit Globe */}
          {variant === 'funniest_moment' && (
            <>
              <mesh position={[0, 0.52, 0]}>
                <coneGeometry args={[0.48, 1.05, 6]} />
                <meshStandardMaterial color="#1C2029" metalness={0.88} roughness={0.28} />
              </mesh>
              <mesh position={[0, 1.55, 0]}>
                <dodecahedronGeometry args={[0.72, 0]} />
                <meshStandardMaterial color={style.primary} metalness={0.88} roughness={0.2} emissive={style.emissive} emissiveIntensity={0.25} />
              </mesh>
              <mesh position={[0, 1.55, 0]} rotation={[0.9, 0.2, 0.3]}>
                <torusGeometry args={[1.08, 0.06, 12, 40]} />
                <meshStandardMaterial color="#FFD166" emissive="#FF8A00" emissiveIntensity={1.1} />
              </mesh>
            </>
          )}

          {/* 6. CREATIVE EXCELLENCE — Layered Prism Obelisk */}
          {variant === 'creative_excellence' && (
            <>
              <mesh position={[0, 1.2, 0]}>
                <cylinderGeometry args={[0.14, 0.65, 2.2, 4]} />
                <meshStandardMaterial color={style.primary} metalness={0.9} roughness={0.2} emissive={style.emissive} emissiveIntensity={0.35} />
              </mesh>
              {[0.65, 1.25, 1.85].map((y, idx) => (
                <mesh key={y} position={[0, y, 0]} rotation={[0, idx * 0.55, 0]}>
                  <boxGeometry args={[1.15 - idx * 0.2, 0.06, 1.15 - idx * 0.2]} />
                  <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.2} metalness={0.8} />
                </mesh>
              ))}
              <mesh position={[0, 2.52, 0]}>
                <octahedronGeometry args={[0.26, 0]} />
                <meshStandardMaterial color="#FF5722" emissive="#FF5722" emissiveIntensity={1.8} />
              </mesh>
            </>
          )}
        </group>
      </Float>

      {/* Orbiting angular fragments */}
      <group ref={shardRef} position={[0, 0.45, 0]}>
        {shards.map((s, idx) => (
          <mesh key={idx} position={s.pos} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.8} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {!compact && (
        <>
          <Sparkles count={20} scale={[4.4, 3.6, 3.4]} size={1.5} speed={0.2} color="#FF8A00" opacity={0.5} />
          <Sparkles count={16} scale={[4.4, 3.6, 3.4]} size={1.4} speed={0.18} color="#00D9FF" opacity={0.45} />
        </>
      )}
    </group>
  );
}

/** High-resolution pre-rendered PNG fallback of the actual modeled 3D trophy */
function TrophyImageFallback({ engravedText }: { engravedText: string }) {
  const [imgErr, setImgErr] = useState(false);
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      {!imgErr ? (
        <img
          src="./media/hero-trophy-fallback.png"
          alt={`${engravedText} 3D Championship Trophy`}
          onError={() => setImgErr(true)}
          className="max-h-full w-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
        />
      ) : (
        <div className="px-6 py-8 border border-[#393C46] bg-[#111214] text-center">
          <p className="font-display text-2xl text-[#F5BD4F]">{engravedText}</p>
          <p className="text-xs text-[#B2B6C0] mt-1">Interactive 3D view unavailable on this device.</p>
        </div>
      )}
    </div>
  );
}

export function Trophy3D({
  variant = 'grand_champion',
  metal = 'gold',
  interactive = true,
  engravedText = 'CLASHFRAME S04',
  heightClass = 'h-[360px] sm:h-[440px] lg:h-[520px]',
  compact = false,
  showInspectToggle = false,
  heroMode = false,
}: Trophy3DProps) {
  const [webglReady, setWebglReady] = useState(false);
  const [inspectMode, setInspectMode] = useState(false);
  const [inView, setInView] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && canCreateWebGLContext()) {
      setWebglReady(true);
    }
  }, []);

  // Pause rendering outside viewport for battery & GPU performance
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || inspectMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny * 0.6 };
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className={`relative w-full ${inspectMode ? 'fixed inset-0 z-[75] h-screen bg-[#090909]/95 backdrop-blur-md' : heightClass} flex items-center justify-center`}
    >
      {/* Ambient volumetric orange/cyan lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[82%] h-[82%] opacity-28 blur-3xl"
          style={{
            background: 'conic-gradient(from 180deg at 50% 0%, transparent 0deg, #FF5722 28deg, transparent 62deg, #00D9FF 88deg, transparent 130deg)',
          }}
        />
      </div>

      {webglReady ? (
        <WebGLErrorBoundary fallback={<TrophyImageFallback engravedText={engravedText} />}>
          <Canvas
            frameloop={inView || inspectMode ? 'always' : 'demand'}
            dpr={[1, heroMode ? 1.5 : 1.25]}
            camera={{ position: [0, 0.55, inspectMode ? 5.2 : compact ? 6.4 : 5.9], fov: 38 }}
            gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'default' }}
            className="w-full h-full"
          >
            <Environment resolution={64} frames={1}>
              <Lightformer intensity={3.5} position={[0, 6, 3]} scale={[8, 4, 1]} color="#fff7e6" />
              <Lightformer intensity={4.5} position={[-6, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 5, 1]} color="#FF7A45" />
              <Lightformer intensity={4.6} position={[6, 2, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 5, 1]} color="#3BE8FF" />
              <Lightformer intensity={2.2} position={[0, -3, 4]} scale={[6, 3, 1]} color="#d8e4ff" />
            </Environment>
            <hemisphereLight args={['#fff5dc', '#182430', 1.15]} />
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 7, 5]} intensity={2.2} color="#fff7ea" />
            <spotLight position={[-5, 5, 3]} angle={0.48} penumbra={0.75} intensity={5.0} color="#FF5722" />
            <spotLight position={[5, 4.5, 1.5]} angle={0.48} penumbra={0.8} intensity={5.2} color="#00D9FF" />
            <pointLight position={[0, -0.5, 4]} intensity={1.8} color="#ffe9c2" />
            <TrophyModelSwitch
              variant={variant}
              metal={metal}
              engravedText={engravedText}
              pointerRef={pointerRef}
              inspectMode={inspectMode}
              compact={compact}
            />
            <ContactShadows position={[0, -1.5, 0]} opacity={0.55} scale={6} blur={2.4} far={4} />
            {(inspectMode || interactive) && (
              <OrbitControls
                enablePan={false}
                enableZoom={inspectMode}
                minDistance={3.8}
                maxDistance={8.5}
                autoRotate={inspectMode}
                autoRotateSpeed={1.2}
                dampingFactor={0.08}
                onEnd={() => {
                  pointerRef.current = { x: 0, y: 0 };
                }}
              />
            )}
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <TrophyImageFallback engravedText={engravedText} />
      )}

      {/* Subtle Inspection Mode / Close Control */}
      {(showInspectToggle || inspectMode) && (
        <button
          type="button"
          onClick={() => setInspectMode((v) => !v)}
          className="absolute top-3 right-3 z-10 min-h-[38px] px-3 flex items-center gap-1.5 bg-[#111214]/90 border border-[#3F434F] hover:border-[#00D9FF] text-xs font-heading font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] cursor-pointer"
        >
          {inspectMode ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 text-[#FF5722]" /> Exit Inspection
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-[#00D9FF]" /> Inspect 3D
            </>
          )}
        </button>
      )}

      {/* Subtle drag hint only — removes duplicate floating CLASHFRAME SEASON 04 label */}
      <div className="pointer-events-none absolute bottom-2 right-3 flex items-center gap-1.5 text-[11px] font-mono-tech text-[#B2B6C0]/75">
        <RotateCcw className="w-3 h-3 text-[#FF8A00]" />
        <span>Drag to rotate</span>
      </div>
    </div>
  );
}
