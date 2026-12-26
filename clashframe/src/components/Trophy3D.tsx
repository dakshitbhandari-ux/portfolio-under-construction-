import { Component, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

type TrophyMetal = 'gold' | 'chrome' | 'obsidian' | 'orange';

interface Trophy3DProps {
  metal?: TrophyMetal;
  interactive?: boolean;
  engravedText?: string;
  heightClass?: string;
  compact?: boolean;
}

const METAL_STYLES: Record<TrophyMetal, { primary: string; rim: string; emissive: string; metalness: number; roughness: number }> = {
  gold: { primary: '#F5BD4F', rim: '#FFF0B8', emissive: '#6B3D00', metalness: 0.9, roughness: 0.2 },
  chrome: { primary: '#DDE6F0', rim: '#FFFFFF', emissive: '#0B495C', metalness: 0.94, roughness: 0.14 },
  obsidian: { primary: '#3A414E', rim: '#00D9FF', emissive: '#0B2C36', metalness: 0.85, roughness: 0.22 },
  orange: { primary: '#FF6B35', rim: '#FFC091', emissive: '#6B1F00', metalness: 0.86, roughness: 0.19 },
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

function ProceduralTrophyMesh({ metal, pointerRef, interactive }: { metal: TrophyMetal; pointerRef: React.MutableRefObject<{ x: number; y: number }>; interactive: boolean }) {
  const trophyGroup = useRef<THREE.Group>(null);
  const shardGroup = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const style = METAL_STYLES[metal];

  // Lathe cup profile for authentic metallic championship silhouette
  const cupGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.45, 0),
      new THREE.Vector2(0.32, 0.14),
      new THREE.Vector2(0.24, 0.45),
      new THREE.Vector2(0.55, 0.85),
      new THREE.Vector2(0.84, 1.38),
      new THREE.Vector2(0.95, 1.92),
      new THREE.Vector2(0.88, 1.96),
      new THREE.Vector2(0.76, 1.88),
      new THREE.Vector2(0.68, 1.35),
      new THREE.Vector2(0.4, 0.92),
      new THREE.Vector2(0.01, 0.82),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Floating angular fragments orbiting the trophy
  const shards = useMemo(
    () => [
      { pos: [-1.45, 0.9, 0.25] as [number, number, number], scale: 0.16, rot: [0.4, 0.2, 0.8] as [number, number, number], color: '#FF5722' },
      { pos: [1.5, 1.15, -0.2] as [number, number, number], scale: 0.14, rot: [0.9, 0.5, 0.2] as [number, number, number], color: '#00D9FF' },
      { pos: [1.22, -0.25, 0.65] as [number, number, number], scale: 0.11, rot: [0.2, 1.1, 0.4] as [number, number, number], color: '#FF8A00' },
      { pos: [-1.25, -0.1, -0.55] as [number, number, number], scale: 0.12, rot: [0.7, 0.3, 1.2] as [number, number, number], color: '#00D9FF' },
      { pos: [0.25, 2.05, -0.8] as [number, number, number], scale: 0.1, rot: [0.1, 0.8, 0.6] as [number, number, number], color: '#F5F5F5' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (trophyGroup.current) {
      const targetY = interactive ? pointerRef.current.x * 0.95 + state.clock.elapsedTime * 0.32 : state.clock.elapsedTime * 0.35;
      const targetX = interactive ? pointerRef.current.y * 0.22 : 0;
      trophyGroup.current.rotation.y += (targetY - trophyGroup.current.rotation.y) * dt * 2.4;
      trophyGroup.current.rotation.x += (targetX - trophyGroup.current.rotation.x) * dt * 2.2;
    }
    if (shardGroup.current) {
      shardGroup.current.rotation.y -= dt * 0.28;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.4;
    }
  });

  return (
    <group position={[0, -0.92, 0]} scale={0.86}>
      {/* Mechanical circular arena base */}
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.65, 0.26, 36]} />
        <meshStandardMaterial color="#121418" metalness={0.85} roughness={0.32} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[1.05, 1.22, 0.14, 24]} />
        <meshStandardMaterial color="#1b1e25" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Glowing orange/blue energy rings on base */}
      <mesh ref={ringRef} position={[0, -0.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.32, 0.028, 12, 64]} />
        <meshStandardMaterial color="#FF5722" emissive="#FF5722" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.018, 10, 48]} />
        <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.4} />
      </mesh>

      {/* Suspended championship trophy */}
      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.32}>
        <group ref={trophyGroup} position={[0, 0.25, 0]}>
          {/* Engraved pedestal collar */}
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.56, 0.68, 0.2, 8]} />
            <meshStandardMaterial color="#181A20" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Main Cup */}
          <mesh geometry={cupGeometry} castShadow>
            <meshStandardMaterial
              color={style.primary}
              emissive={style.emissive}
              emissiveIntensity={0.25}
              metalness={style.metalness}
              roughness={style.roughness}
            />
          </mesh>
          {/* Championship Crown Core Ring */}
          <mesh position={[0, 1.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.88, 0.042, 16, 48]} />
            <meshStandardMaterial color={style.rim} emissive={metal === 'obsidian' ? '#00D9FF' : '#FF5722'} emissiveIntensity={0.65} metalness={0.9} roughness={0.18} />
          </mesh>
          {/* Angular Wing Handles (left & right) */}
          {[-1, 1].map((dir) => (
            <group key={dir} position={[dir * 0.92, 1.38, 0]} scale={[dir, 1, 1]}>
              <mesh position={[0.14, 0.14, 0]} rotation={[0, 0, -0.42]}>
                <boxGeometry args={[0.14, 0.92, 0.08]} />
                <meshStandardMaterial color={style.primary} metalness={0.95} roughness={0.18} />
              </mesh>
              <mesh position={[0.02, -0.26, 0]} rotation={[0, 0, 0.65]}>
                <boxGeometry args={[0.11, 0.56, 0.08]} />
                <meshStandardMaterial color={style.rim} metalness={0.95} roughness={0.2} />
              </mesh>
              <mesh position={[0.22, 0.42, 0]} rotation={[0, 0, -0.68]}>
                <boxGeometry args={[0.07, 0.36, 0.1]} />
                <meshStandardMaterial color={dir < 0 ? '#FF5722' : '#00D9FF'} emissive={dir < 0 ? '#FF5722' : '#00D9FF'} emissiveIntensity={1.2} />
              </mesh>
            </group>
          ))}
          {/* Center floating core diamond inside the cup */}
          <mesh position={[0, 2.28, 0]} rotation={[0.4, Math.PI / 4, 0.4]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.3} metalness={0.8} roughness={0.15} />
          </mesh>
        </group>
      </Float>

      {/* Orbiting angular shards */}
      <group ref={shardGroup} position={[0, 0.4, 0]}>
        {shards.map((s, idx) => (
          <mesh key={idx} position={s.pos} rotation={s.rot} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Restrained atmospheric dust sparks */}
      <Sparkles count={28} scale={[4.2, 3.6, 3.2]} size={1.6} speed={0.25} color="#FF8A00" opacity={0.55} />
      <Sparkles count={22} scale={[4.2, 3.6, 3.2]} size={1.4} speed={0.2} color="#00D9FF" opacity={0.5} />
    </group>
  );
}

function TrophyFallbackSVG({ metal = 'gold', engravedText = 'CLASHFRAME' }: { metal?: TrophyMetal; engravedText?: string }) {
  const fill =
    metal === 'chrome'
      ? ['#E6EEF6', '#697987', '#A5B6C6']
      : metal === 'obsidian'
      ? ['#3A404B', '#111419', '#00D9FF']
      : metal === 'orange'
      ? ['#FF8A00', '#9E2A00', '#FF5722']
      : ['#FFE08A', '#8A5200', '#E5A93B'];

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none">
      <div className="absolute w-52 h-52 rounded-full bg-[#FF5722]/15 blur-3xl pointer-events-none" />
      <div className="absolute w-44 h-44 rounded-full bg-[#00D9FF]/12 blur-3xl translate-x-10 translate-y-8 pointer-events-none" />
      <svg viewBox="0 0 280 310" className="w-[min(78%,290px)] h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]" role="img" aria-label={`${engravedText} championship trophy`}>
        <defs>
          <linearGradient id={`cfMetal-${metal}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={fill[0]} />
            <stop offset="52%" stopColor={fill[2]} />
            <stop offset="100%" stopColor={fill[1]} />
          </linearGradient>
        </defs>
        {/* Spotlight cone */}
        <polygon points="90,0 190,0 245,250 35,250" fill="url(#cfMetal-gold)" opacity="0.06" />
        {/* Floating crown diamond */}
        <polygon points="140,22 156,42 140,62 124,42" fill="#00D9FF" opacity="0.95" />
        {/* Angular wing handles */}
        <polygon points="82,92 42,66 56,144 92,162" fill="none" stroke={`url(#cfMetal-${metal})`} strokeWidth="8" strokeLinejoin="miter" />
        <polygon points="198,92 238,66 224,144 188,162" fill="none" stroke={`url(#cfMetal-${metal})`} strokeWidth="8" strokeLinejoin="miter" />
        <line x1="48" y1="86" x2="62" y2="132" stroke="#FF5722" strokeWidth="3.5" />
        <line x1="232" y1="86" x2="218" y2="132" stroke="#00D9FF" strokeWidth="3.5" />
        {/* Cup silhouette */}
        <polygon points="74,78 206,78 188,176 154,204 126,204 92,176" fill={`url(#cfMetal-${metal})`} stroke="#F5F5F5" strokeOpacity="0.25" strokeWidth="1.5" />
        <polygon points="140,94 176,94 166,158 140,178" fill="#090909" fillOpacity="0.22" />
        {/* Neck & collar */}
        <polygon points="122,204 158,204 168,236 112,236" fill="#181A20" stroke={`url(#cfMetal-${metal})`} strokeWidth="2" />
        {/* Mechanical octagonal base */}
        <polygon points="78,242 202,242 222,276 58,276" fill="#13151A" stroke="#393C46" strokeWidth="2" />
        <line x1="72" y1="252" x2="208" y2="252" stroke="#FF5722" strokeWidth="2.5" />
        <line x1="66" y1="268" x2="214" y2="268" stroke="#00D9FF" strokeWidth="1.5" />
        <text x="140" y="264" textAnchor="middle" fill="#F5F5F5" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="3">
          {engravedText.slice(0, 14).toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

export function Trophy3D({
  metal = 'gold',
  interactive = true,
  engravedText = 'CLASHFRAME',
  heightClass = 'h-[360px] sm:h-[430px] lg:h-[500px]',
  compact = false,
}: Trophy3DProps) {
  const [webglReady, setWebglReady] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && canCreateWebGLContext()) {
      setWebglReady(true);
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny * 0.6 };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      className={`relative w-full ${heightClass} flex items-center justify-center`}
    >
      {/* Ambient Arena Spotlight Backplates */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[78%] h-[78%] opacity-25 blur-3xl"
          style={{
            background: 'conic-gradient(from 180deg at 50% 0%, transparent 0deg, #FF5722 24deg, transparent 58deg, #00D9FF 82deg, transparent 120deg)',
          }}
        />
      </div>

      {webglReady ? (
        <WebGLErrorBoundary fallback={<TrophyFallbackSVG metal={metal} engravedText={engravedText} />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.55, compact ? 6.2 : 5.75], fov: 38 }}
            gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'default' }}
            className="w-full h-full"
          >
            <Environment resolution={64} frames={1}>
              <Lightformer intensity={3.4} position={[0, 6, 3]} scale={[8, 4, 1]} color="#fff7e6" />
              <Lightformer intensity={4.2} position={[-6, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 5, 1]} color="#FF7A45" />
              <Lightformer intensity={4.4} position={[6, 2, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[6, 5, 1]} color="#3BE8FF" />
              <Lightformer intensity={2.2} position={[0, -3, 4]} scale={[6, 3, 1]} color="#d8e4ff" />
            </Environment>
            <hemisphereLight args={['#fff5dc', '#182430', 1.1]} />
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 7, 5]} intensity={2.2} color="#fff7ea" />
            <spotLight position={[-4.5, 4.5, 3]} angle={0.48} penumbra={0.75} intensity={4.8} color="#FF5722" />
            <spotLight position={[4.5, 4, 1.5]} angle={0.48} penumbra={0.8} intensity={5.0} color="#00D9FF" />
            <pointLight position={[0, -0.5, 4]} intensity={1.8} color="#ffe9c2" />
            <ProceduralTrophyMesh metal={metal} pointerRef={pointerRef} interactive={interactive} />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <TrophyFallbackSVG metal={metal} engravedText={engravedText} />
      )}

      {/* Subtle Engraved Plate Badge */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-[#111214]/90 border border-[#282A30] cf-cut-sm">
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#94979E] uppercase whitespace-nowrap">
          {engravedText}
        </span>
      </div>
    </div>
  );
}
