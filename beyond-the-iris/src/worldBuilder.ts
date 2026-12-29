import * as THREE from 'three';
import {
  createDreamSkyMaterial,
  createGlowSpriteTexture,
  createGrassMaterial,
  createOceanMaterial,
  createWaterfallMaterial,
} from './shaders';
import { FRAGMENT_CLUES } from './storage';
import type {
  CylinderCollider,
  Interactable,
  IslandDef,
  PortfolioConfig,
  QualityPreset,
  WalkableSlab,
} from './types';

export interface ButterflyInstance {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  origin: THREE.Vector3;
  phase: number;
  speed: number;
  radius: number;
}

export interface FragmentVisual {
  id: string;
  group: THREE.Group;
  ring: THREE.Mesh;
  baseY: number;
  collected: boolean;
}

export interface WishStarOrb {
  mesh: THREE.Mesh;
  startPos: THREE.Vector3;
  targetPos: THREE.Vector3;
  progress: number;
  settled: boolean;
}

export interface DreamWorldHandles {
  root: THREE.Group;
  islands: IslandDef[];
  slabs: WalkableSlab[];
  colliders: CylinderCollider[];
  interactables: Interactable[];
  grassMat: THREE.ShaderMaterial;
  skyMat: THREE.ShaderMaterial;
  oceanMat: THREE.ShaderMaterial;
  waterfallMat: THREE.ShaderMaterial;
  fragments: Map<string, FragmentVisual>;
  doorSockets: THREE.Mesh[];
  doorLeft: THREE.Mesh;
  doorRight: THREE.Mesh;
  sanctuaryGroup: THREE.Group;
  quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[];
  shiftingDoor: { group: THREE.Group; interactable: Interactable; spotIdx: number; cooldown: number };
  unknownGateLight: THREE.PointLight;
  update: (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number) => void;
  setFragmentCollected: (id: string) => void;
  unlockUnknownDoor: (animate?: boolean) => void;
  launchWishStar: (wishCount?: number) => void;
  dispose: () => void;
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d')!;
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createIslandGeometry(radius: number, _depth: number, seed: number): THREE.BufferGeometry {
  const topGeo = new THREE.CylinderGeometry(radius, radius * 0.86, 1.35, 36, 2);
  topGeo.translate(0, -0.675, 0);
  const pos = topGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    const dist = Math.hypot(x, z);
    const ripple =
      Math.sin(angle * 5 + seed) * 0.045 +
      Math.cos(angle * 9 - seed * 1.4) * 0.025;
    if (dist > 0.2) {
      pos.setX(i, x * (1 + ripple));
      pos.setZ(i, z * (1 + ripple));
    }
    if (y > -0.1) {
      const norm = Math.min(1, dist / radius);
      pos.setY(i, Math.cos(norm * Math.PI * 0.5) * 0.35);
    }
  }
  topGeo.computeVertexNormals();
  return topGeo;
}

function createUndersideGeometry(radius: number, depth: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.ConeGeometry(radius * 0.9, depth, 22, 6);
  geo.rotateX(Math.PI);
  geo.translate(0, -1.25 - depth * 0.5, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, (-y - 1.25) / depth));
    const a = Math.atan2(z, x);
    const crag =
      (Math.sin(a * 4 + y * 0.35 + seed) * 0.16 +
        Math.cos(a * 7 - y * 0.25 + seed * 2) * 0.09) *
      (1 - t * 0.65);
    pos.setX(i, x * (1 + crag));
    pos.setZ(i, z * (1 + crag));
    // Slight strata stepping
    pos.setY(i, y + Math.sin(t * Math.PI * 5 + seed) * 0.35 * (1 - t));
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildDreamWorld(
  config: PortfolioConfig | undefined,
  quality: QualityPreset,
  initialFragments: string[],
  initiallyUnlocked: boolean,
  assetBase = './'
): DreamWorldHandles {
  const root = new THREE.Group();
  const islands: IslandDef[] = [];
  const slabs: WalkableSlab[] = [];
  const colliders: CylinderCollider[] = [];
  const interactables: Interactable[] = [];
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };
  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const moonDir = new THREE.Vector3(-0.22, 0.27, -0.94).normalize();
  const skyMat = trackMat(createDreamSkyMaterial(moonDir));
  const oceanMat = trackMat(createOceanMaterial(moonDir));
  const grassMat = trackMat(createGrassMaterial());
  const waterfallMat = trackMat(createWaterfallMaterial());
  const glowTex = trackTex(createGlowSpriteTexture('#E8F4FF', 'rgba(118,84,255,0)'));
  const pinkGlowTex = trackTex(createGlowSpriteTexture('#FF9EDB', 'rgba(255,158,219,0)'));
  const cyanGlowTex = trackTex(createGlowSpriteTexture('#6CF5FF', 'rgba(108,245,255,0)'));

  // Shared materials
  const rockMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#201B3B',
      roughness: 0.88,
      metalness: 0.12,
      flatShading: true,
    })
  );
  const mossTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#1E234E',
      roughness: 0.92,
      metalness: 0.04,
    })
  );
  const stonePathMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#342F5F',
      emissive: '#4D3BA8',
      emissiveIntensity: 0.22,
      roughness: 0.65,
      metalness: 0.2,
    })
  );
  const runeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#6CF5FF',
      emissive: '#6CF5FF',
      emissiveIntensity: 1.4,
      roughness: 0.25,
    })
  );
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#141729',
      roughness: 0.35,
      metalness: 0.82,
    })
  );

  // -------------------------------------------------------------------------
  // 1. Lighting Rig (Dream Purple, Moonlight Cool Blue, Celestial Pink Bounce)
  // -------------------------------------------------------------------------
  const hemi = new THREE.HemisphereLight('#C6B5FF', '#2B174D', 0.95);
  root.add(hemi);

  const moonLight = new THREE.DirectionalLight('#DCEEFF', 1.45);
  moonLight.position.set(-48, 72, -135);
  if (quality === 'high') {
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(1024, 1024);
    moonLight.shadow.camera.near = 20;
    moonLight.shadow.camera.far = 260;
    moonLight.shadow.camera.left = -80;
    moonLight.shadow.camera.right = 80;
    moonLight.shadow.camera.top = 80;
    moonLight.shadow.camera.bottom = -80;
    moonLight.shadow.bias = -0.0005;
  }
  root.add(moonLight);

  const pinkRim = new THREE.DirectionalLight('#FF9EDB', 0.55);
  pinkRim.position.set(70, 26, 55);
  root.add(pinkRim);

  // -------------------------------------------------------------------------
  // 2. Sky Dome, Moon, Stars, PixelHaus Constellation & Shooting Stars
  // -------------------------------------------------------------------------
  const skyDome = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(360, 32, 24)), skyMat);
  root.add(skyDome);

  // Enormous glowing Moon near horizon (soft pearly lunar maria, zero bloom blowout)
  const moonTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const grad = ctx.createRadialGradient(w * 0.42, h * 0.38, 18, w * 0.5, h * 0.5, w * 0.5);
      grad.addColorStop(0, '#D4E0F7');
      grad.addColorStop(0.55, '#B2C0E8');
      grad.addColorStop(0.85, '#8A8FD1');
      grad.addColorStop(1, '#6869B0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      // Painterly lunar maria & soft craters
      ctx.globalAlpha = 0.28;
      for (let i = 0; i < 32; i++) {
        const cx = w * 0.14 + Math.random() * w * 0.72;
        const cy = h * 0.14 + Math.random() * h * 0.72;
        const r = 12 + Math.random() * 54;
        ctx.fillStyle = i % 2 ? '#595199' : '#6A78B8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    })
  );
  const moonMesh = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(28, 32, 24)),
    trackMat(new THREE.MeshBasicMaterial({ map: moonTex, fog: false }))
  );
  moonMesh.position.copy(moonDir.clone().multiplyScalar(255));
  root.add(moonMesh);

  const moonHalo = new THREE.Sprite(
    trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#BFAFFF', transparent: true, opacity: 0.32, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  moonHalo.position.copy(moonMesh.position);
  moonHalo.scale.set(140, 140, 1);
  root.add(moonHalo);

  // Starfield
  const starCount = quality === 'low' ? 900 : quality === 'medium' ? 1600 : 2400;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const starPalette = [
    new THREE.Color('#E8F4FF'),
    new THREE.Color('#C6B5FF'),
    new THREE.Color('#FF9EDB'),
    new THREE.Color('#6CF5FF'),
  ];
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.88 + 0.08);
    const r = 240 + Math.random() * 90;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) + 10;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const c = starPalette[i % starPalette.length];
    starCol[i * 3] = c.r;
    starCol[i * 3 + 1] = c.g;
    starCol[i * 3 + 2] = c.b;
  }
  const starGeo = trackGeo(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = trackMat(
    new THREE.PointsMaterial({
      size: 1.55,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const starField = new THREE.Points(starGeo, starMat);
  root.add(starField);

  // Easter Egg #8: PixelHaus (PHG) Constellation overhead!
  const constGroup = new THREE.Group();
  constGroup.position.set(16, 86, -68);
  constGroup.rotation.x = 0.72;
  const phgPts: THREE.Vector3[] = [
    // P
    new THREE.Vector3(-18, -6, 0), new THREE.Vector3(-18, 6, 0),
    new THREE.Vector3(-18, 6, 0), new THREE.Vector3(-11, 6, 0),
    new THREE.Vector3(-11, 6, 0), new THREE.Vector3(-11, 1, 0),
    new THREE.Vector3(-11, 1, 0), new THREE.Vector3(-18, 1, 0),
    // H
    new THREE.Vector3(-4, -6, 0), new THREE.Vector3(-4, 6, 0),
    new THREE.Vector3(3, -6, 0), new THREE.Vector3(3, 6, 0),
    new THREE.Vector3(-4, 0, 0), new THREE.Vector3(3, 0, 0),
    // G / Diamond Iris
    new THREE.Vector3(10, 0, 0), new THREE.Vector3(16, 6, 0),
    new THREE.Vector3(16, 6, 0), new THREE.Vector3(22, 0, 0),
    new THREE.Vector3(22, 0, 0), new THREE.Vector3(16, -6, 0),
    new THREE.Vector3(16, -6, 0), new THREE.Vector3(10, 0, 0),
    new THREE.Vector3(16, 2, 0), new THREE.Vector3(16, -2, 0),
  ];
  const constLineGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts));
  const constLineMat = trackMat(
    new THREE.LineBasicMaterial({ color: '#6CF5FF', transparent: true, opacity: 0.42, fog: false })
  );
  constGroup.add(new THREE.LineSegments(constLineGeo, constLineMat));
  const phgStarsGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(phgPts));
  const phgStars = new THREE.Points(
    phgStarsGeo,
    trackMat(new THREE.PointsMaterial({ size: 2.2, map: cyanGlowTex, color: '#B4FFFA', transparent: true, opacity: 0.9, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
  );
  constGroup.add(phgStars);
  root.add(constGroup);

  // Shooting stars
  const shootingStars: { mesh: THREE.Mesh; vel: THREE.Vector3; timer: number; delay: number }[] = [];
  for (let i = 0; i < 3; i++) {
    const sMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.02, 0.24, 14, 6)),
      trackMat(new THREE.MeshBasicMaterial({ color: i === 1 ? '#FF9EDB' : '#E8F4FF', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    );
    sMesh.rotation.z = Math.PI * 0.36;
    root.add(sMesh);
    shootingStars.push({ mesh: sMesh, vel: new THREE.Vector3(-42, -14, -10), timer: -1, delay: 4 + i * 5.5 });
  }

  // Massive Mysterious Eyeball behind the clouds (occasionally visible & tracking!)
  const giantEyeGroup = new THREE.Group();
  giantEyeGroup.position.set(108, 30, -210);
  giantEyeGroup.lookAt(0, 4, 0);
  const scleraMat = trackMat(
    new THREE.MeshBasicMaterial({ color: '#C8D8F0', transparent: true, opacity: 0.22, fog: true })
  );
  const giantSclera = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(28, 28, 22)), scleraMat);
  giantEyeGroup.add(giantSclera);

  const giantIrisTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, 252);
      g.addColorStop(0, 'rgba(6,8,18,0.92)');
      g.addColorStop(0.24, 'rgba(10,16,38,0.86)');
      g.addColorStop(0.32, 'rgba(83,252,150,0.45)');
      g.addColorStop(0.56, 'rgba(118,84,255,0.42)');
      g.addColorStop(0.84, 'rgba(56,36,120,0.18)');
      g.addColorStop(1, 'rgba(18,16,42,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(108,245,255,0.22)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
        ctx.lineTo(cx + Math.cos(a) * (175 + Math.sin(i * 3) * 28), cy + Math.sin(a) * (175 + Math.sin(i * 3) * 28));
        ctx.stroke();
      }
    })
  );
  const giantIrisMat = trackMat(
    new THREE.MeshBasicMaterial({ map: giantIrisTex, transparent: true, opacity: 0.28, fog: true, depthWrite: false })
  );
  const giantIris = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(18.5, 36)), giantIrisMat);
  giantIris.position.z = 26.8;
  giantEyeGroup.add(giantIris);
  root.add(giantEyeGroup);

  // -------------------------------------------------------------------------
  // 3. Reflective Shallow Ocean, Cloud Sea, Distant Mountains & Sleeping Giant
  // -------------------------------------------------------------------------
  const ocean = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(760, 760, 70, 70)), oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -24;
  root.add(ocean);

  // Distant atmospheric misty mountain range (softened layered ridges blending into horizon haze)
  const mtnCount = 38;
  for (let i = 0; i < mtnCount; i++) {
    const a = (i / mtnCount) * Math.PI * 2;
    const dist = 212 + (i % 3) * 28;
    const h = 34 + Math.sin(i * 2.1) * 14 + (i % 4) * 7;
    const r = 46 + (i % 3) * 22;
    const mGeo = trackGeo(new THREE.ConeGeometry(r, h, 7));
    const cone = new THREE.Mesh(
      mGeo,
      trackMat(new THREE.MeshStandardMaterial({ color: i % 2 ? '#2A1F59' : '#3A2766', emissive: '#1D1245', emissiveIntensity: 0.32, roughness: 1, transparent: true, opacity: 0.72, flatShading: true }))
    );
    cone.scale.set(1.45, 0.72, 0.9);
    cone.position.set(Math.cos(a) * dist, -24 + h * 0.25, Math.sin(a) * dist);
    cone.rotation.y = a + Math.PI * 0.5;
    root.add(cone);
  }

  // Volumetric-feeling Cloud Sea beneath the islands
  const cloudTex = trackTex(
    makeCanvasTexture(256, 256, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(198,181,255,0.48)');
      g.addColorStop(0.45, 'rgba(130,96,214,0.24)');
      g.addColorStop(0.75, 'rgba(255,158,219,0.12)');
      g.addColorStop(1, 'rgba(8,11,26,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    })
  );
  const clouds: { sprite: THREE.Sprite; baseX: number; speed: number; phase: number }[] = [];
  const cloudCount = quality === 'low' ? 32 : quality === 'medium' ? 58 : 84;
  for (let i = 0; i < cloudCount; i++) {
    const mat = trackMat(
      new THREE.SpriteMaterial({
        map: cloudTex,
        color: i % 4 === 0 ? '#FF9EDB' : i % 3 === 0 ? '#6CF5FF' : '#C6B5FF',
        transparent: true,
        opacity: 0.28 + Math.random() * 0.24,
        depthWrite: false,
      })
    );
    const sp = new THREE.Sprite(mat);
    const bx = (Math.random() - 0.5) * 260;
    const by = -11.5 - Math.random() * 10;
    const bz = -30 + (Math.random() - 0.5) * 260;
    const sc = 30 + Math.random() * 44;
    sp.position.set(bx, by, bz);
    sp.scale.set(sc * 1.4, sc * 0.52, 1);
    root.add(sp);
    clouds.push({ sprite: sp, baseX: bx, speed: 0.5 + Math.random() * 0.9, phase: Math.random() * 6.28 });
  }

  // Easter Egg #9: Sleeping Giant faintly visible beneath the clouds
  const giantGroup = new THREE.Group();
  giantGroup.position.set(-72, -16.5, -88);
  giantGroup.rotation.set(-0.22, 0.55, 0.08);
  const titanMat = trackMat(new THREE.MeshStandardMaterial({ color: '#1F1B44', roughness: 0.95, metalness: 0.05 }));
  const tHead = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(11, 20, 16)), titanMat);
  tHead.scale.set(1.0, 0.65, 1.35);
  giantGroup.add(tHead);
  const tNose = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(2.6, 8, 6)), titanMat);
  tNose.position.set(0, 6.2, 1.5);
  tNose.rotation.x = 0.2;
  giantGroup.add(tNose);
  const tBrow = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11, 2.2, 2.8)), titanMat);
  tBrow.position.set(0, 4.8, -3.5);
  giantGroup.add(tBrow);
  const tShoulder = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(17, 16, 12)), titanMat);
  tShoulder.scale.set(1.5, 0.45, 0.95);
  tShoulder.position.set(0, -3.5, -18);
  giantGroup.add(tShoulder);
  const tAura = new THREE.Sprite(
    trackMat(new THREE.SpriteMaterial({ map: glowTex, color: '#6CF5FF', transparent: true, opacity: 0.16, depthWrite: false }))
  );
  tAura.position.set(0, 8, -2);
  tAura.scale.set(42, 22, 1);
  giantGroup.add(tAura);
  root.add(giantGroup);

  // Helper to build each sculpted floating island
  const addIslandMesh = (def: IslandDef, depth: number, seed: number) => {
    islands.push(def);
    const g = new THREE.Group();
    g.position.set(def.x, def.y, def.z);
    const top = new THREE.Mesh(trackGeo(createIslandGeometry(def.radius, depth, seed)), mossTopMat);
    top.receiveShadow = quality === 'high';
    g.add(top);
    const under = new THREE.Mesh(trackGeo(createUndersideGeometry(def.radius, depth, seed)), rockMat);
    g.add(under);

    // Subtle bioluminescent crystal veins hanging beneath each island
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + seed;
      const cry = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.6 + (i % 2) * 0.35, 0)),
        trackMat(new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.72 }))
      );
      cry.position.set(Math.cos(a) * def.radius * 0.5, -2.5 - (i % 2) * 1.4, Math.sin(a) * def.radius * 0.5);
      cry.scale.set(0.6, 1.9, 0.6);
      g.add(cry);
    }
    root.add(g);
    return g;
  };

  // Helper to build glowing floating bridge / broken stair slabs (100% synced with physics!)
  const addSlab = (
    id: string,
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    width = 3.2,
    active = true,
    tint = '#3F3772'
  ): { mesh: THREE.Mesh; slab: WalkableSlab } => {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    const cx = (ax + bx) * 0.5;
    const cz = (az + bz) * 0.5;
    const cy = (ay + by) * 0.5;
    const yaw = Math.atan2(-dx, -dz);

    const slab: WalkableSlab = {
      id,
      cx,
      cz,
      halfW: width * 0.5,
      halfL: len * 0.5,
      yaw,
      yStart: ay,
      yEnd: by,
      active,
    };
    slabs.push(slab);

    const pitch = Math.atan2(by - ay, len);
    const mat = trackMat(
      new THREE.MeshStandardMaterial({
        color: tint,
        emissive: '#6B4EFF',
        emissiveIntensity: 0.24,
        roughness: 0.5,
        metalness: 0.25,
        transparent: !active,
        opacity: active ? 1 : 0,
      })
    );
    const geo = trackGeo(new THREE.BoxGeometry(width, 0.44, len + 0.35));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, cy - 0.22, cz);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = yaw;
    mesh.rotation.x = pitch;
    root.add(mesh);

    // Thin cyan edge trim glow
    const edge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(width + 0.08, 0.08, len * 0.86)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#6CF5FF', transparent: true, opacity: active ? 0.5 : 0.08 }))
    );
    edge.position.y = 0.22;
    mesh.add(edge);
    return { mesh, slab };
  };

  // Helper to build a floating stepping-stone trail between two points
  const addSteppingStairs = (
    prefix: string,
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    count: number,
    width = 3.2
  ) => {
    for (let i = 0; i < count; i++) {
      const t0 = i / count;
      const t1 = (i + 0.86) / count;
      const sx = ax + (bx - ax) * t0;
      const sy = ay + (by - ay) * t0;
      const sz = az + (bz - az) * t0;
      const ex = ax + (bx - ax) * t1;
      const ey = ay + (by - ay) * t1;
      const ez = az + (bz - az) * t1;
      addSlab(`${prefix}-${i}`, sx, sy, sz, ex, ey, ez, width);
    }
  };

  // -------------------------------------------------------------------------
  // 4. ISLAND 01 — THE ORIGIN (Spawn, Illuminated Path, Sign & Ancient Tree)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'origin', label: 'The Origin', subtitle: 'Identity & Ancient Tree', x: 0, y: 0, z: 0, radius: 21, color: '#6CF5FF' },
    17,
    1.1
  );

  // Illuminated stone path leading from Spawn (0, 16.5) to Ancient Tree (0, -2)
  for (let i = 0; i < 8; i++) {
    const pz = 14.5 - i * 1.8;
    const px = Math.sin(i * 0.7) * 0.85;
    const st = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(1.1, 1.25, 0.16, 12)), stonePathMat);
    st.position.set(px, 0.34, pz);
    root.add(st);

    if (i % 2 === 0) {
      const side = i % 4 === 0 ? -1.9 : 1.9;
      const lantern = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.24, 0)),
        trackMat(new THREE.MeshBasicMaterial({ color: i === 4 ? '#FF9EDB' : '#6CF5FF' }))
      );
      lantern.position.set(px + side, 1.15, pz);
      root.add(lantern);
      const pole = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.05, 0.08, 0.9, 6)), darkMetalMat);
      pole.position.set(px + side, 0.65, pz);
      root.add(pole);
    }
  }

  // Wooden sign: "Welcome to the world behind my eyes." (post cleanly behind board!)
  const signGroup = new THREE.Group();
  signGroup.position.set(2.8, 0.3, 9.6);
  signGroup.rotation.y = -0.28;
  const postMat = trackMat(new THREE.MeshStandardMaterial({ color: '#4B322D', roughness: 0.9 }));
  const post = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 1.55, 0.16)), postMat);
  post.position.set(0, 0.78, -0.14);
  signGroup.add(post);
  const signTex = trackTex(
    makeCanvasTexture(512, 256, (ctx, w, h) => {
      ctx.fillStyle = '#2B1B2E';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#C6B5FF';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.fillStyle = '#E8F4FF';
      ctx.font = '600 32px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Welcome to the world', w / 2, 108);
      ctx.fillStyle = '#6CF5FF';
      ctx.fillText('behind my eyes.', w / 2, 162);
    })
  );
  const board = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.85, 1.28, 0.14)),
    trackMat(new THREE.MeshStandardMaterial({ map: signTex, emissive: '#6CF5FF', emissiveMap: signTex, emissiveIntensity: 0.24, roughness: 0.72 }))
  );
  board.position.set(0, 1.98, 0);
  signGroup.add(board);
  root.add(signGroup);

  // Giant Ancient Tree with luminous violet bark & fuller spirit-canopy
  const treeGroup = new THREE.Group();
  treeGroup.position.set(0, 0.25, -2.2);
  const barkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#3F306E', emissive: '#281C54', emissiveIntensity: 0.52, roughness: 0.82 })
  );
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.5, 0),
    new THREE.Vector3(0.35, 2.8, 0.25),
    new THREE.Vector3(-0.25, 6.2, -0.15),
    new THREE.Vector3(0.15, 8.6, 0.08),
  ]);
  const trunkMesh = new THREE.Mesh(trackGeo(new THREE.TubeGeometry(trunkCurve, 18, 1.28, 12, false)), barkMat);
  trunkMesh.castShadow = quality === 'high';
  treeGroup.add(trunkMesh);
  colliders.push({ x: 0, z: -2.2, radius: 1.65, minY: 0, maxY: 12 });

  // Sweeping luminous roots & tucked organic boughs ending inside canopy
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.85, 1.35, Math.sin(a) * 0.85),
      new THREE.Vector3(Math.cos(a) * 3.0, 0.35, Math.sin(a) * 3.0),
      new THREE.Vector3(Math.cos(a) * 4.8, -0.45, Math.sin(a) * 4.8),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(rc, 10, 0.38, 8, false)), barkMat));

    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.35, 6.8, Math.sin(a) * 0.35),
      new THREE.Vector3(Math.cos(a) * 3.1, 8.4 + (i % 2) * 0.9, Math.sin(a) * 3.1),
      new THREE.Vector3(Math.cos(a) * 5.2, 9.6 + (i % 3) * 0.6, Math.sin(a) * 5.2),
    ]);
    treeGroup.add(new THREE.Mesh(trackGeo(new THREE.TubeGeometry(bc, 10, 0.28, 7, false)), barkMat));
  }

  // Soft inner canopy glow sprites
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2;
    const sp = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: s % 2 ? pinkGlowTex : glowTex, transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }))
    );
    sp.position.set(Math.cos(a) * 3.2, 9.8 + (s % 2) * 1.1, Math.sin(a) * 3.2);
    sp.scale.set(9.5, 6.5, 1);
    treeGroup.add(sp);
  }

  // Lush translucent luminous foliage clusters enveloping all branch tips
  const leafCount = quality === 'low' ? 180 : quality === 'medium' ? 320 : 460;
  const leafGeo = trackGeo(new THREE.IcosahedronGeometry(1.05, 1));
  const leafMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: '#C6B5FF',
      emissive: '#8E68F5',
      emissiveIntensity: 0.45,
      roughness: 0.55,
      transparent: true,
      opacity: 0.88,
    })
  );
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  const dummy = new THREE.Object3D();
  const cTmp = new THREE.Color();
  const leafPalette = ['#C6B5FF', '#FF9EDB', '#6CF5FF', '#997BFF'];
  for (let i = 0; i < leafCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.68) * 9.2;
    const y = 7.9 + Math.cos((r / 9.5) * Math.PI * 0.5) * 4.8 + (Math.random() - 0.5) * 2.1;
    dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
    const sc = 0.68 + Math.random() * 1.05;
    dummy.scale.set(sc * 1.32, sc * 0.82, sc);
    dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    cTmp.set(leafPalette[i % leafPalette.length]);
    leaves.setColorAt(i, cTmp);
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  treeGroup.add(leaves);

  const treeLight = new THREE.PointLight('#C6B5FF', 2.8, 30, 1.4);
  treeLight.position.set(0, 6.2, 1.5);
  treeGroup.add(treeLight);
  root.add(treeGroup);

  interactables.push({
    id: 'origin-tree',
    label: 'The Ancient Tree',
    prompt: 'Commune with The Origin',
    x: 0,
    y: 1.8,
    z: 1.6,
    radius: 6.2,
    type: 'origin-tree',
    active: true,
  });

  // Easter Egg #2: Mirror showing an alternate golden-crimson world on Origin rim!
  const mirrorGroup = new THREE.Group();
  mirrorGroup.position.set(-10.5, 0.3, -1.5);
  mirrorGroup.rotation.y = 0.85;
  const mirrorFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.8, 5.2, 0.32)), darkMetalMat);
  mirrorFrame.position.y = 2.6;
  mirrorGroup.add(mirrorFrame);
  const altWorldTex = trackTex(
    makeCanvasTexture(512, 768, (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#16081F');
      g.addColorStop(0.36, '#6E1E52');
      g.addColorStop(0.68, '#EC8B49');
      g.addColorStop(1, '#260E1F');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Warm alternate sun rays & ringed eclipse
      const sunG = ctx.createRadialGradient(w / 2, h * 0.44, 24, w / 2, h * 0.44, 155);
      sunG.addColorStop(0, '#FFF6D6');
      sunG.addColorStop(0.35, 'rgba(255,190,115,0.68)');
      sunG.addColorStop(1, 'rgba(236,139,73,0)');
      ctx.fillStyle = sunG;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.44, 155, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE8B6';
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.44, 56, 0, Math.PI * 2);
      ctx.fill();
      // Distant floating arch reflection & golden water line
      ctx.fillStyle = '#1E081B';
      ctx.fillRect(0, h * 0.68, w, h * 0.32);
      ctx.fillStyle = 'rgba(255,196,120,0.28)';
      for (let i = 0; i < 8; i++) {
        ctx.fillRect(w * 0.25 + i * 8, h * 0.72 + i * 24, w * 0.5 - i * 16, 4);
      }
      ctx.strokeStyle = 'rgba(255,214,158,0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.68, 92, Math.PI, 0);
      ctx.stroke();
    })
  );
  const mirrorGlass = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(3.25, 4.6)),
    trackMat(new THREE.MeshBasicMaterial({ map: altWorldTex }))
  );
  mirrorGlass.position.set(0, 2.6, 0.18);
  mirrorGroup.add(mirrorGlass);
  root.add(mirrorGroup);
  interactables.push({
    id: 'alt-mirror',
    label: 'The Inverse Mirror',
    prompt: 'Peer into the alternate sky',
    x: -10.5,
    y: 1.8,
    z: -1.5,
    radius: 4.5,
    type: 'mirror',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 5. ISLAND 02 — THE ARCHIVE (Real Portfolio Projects in Floating Portals)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'archive', label: 'The Archive', subtitle: 'Projects & Portals', x: -42, y: 3.5, z: -24, radius: 16.5, color: '#7654FF' },
    15,
    2.4
  );
  addSteppingStairs('br-origin-archive', -18.5, 0.25, -8.5, -28.5, 3.7, -18.5, 4, 3.6);

  const projects = config?.projects ?? [];
  const texLoader = new THREE.TextureLoader();
  projects.forEach((proj, idx) => {
    const spread = Math.max(projects.length - 1, 1);
    const angle = Math.PI * 0.16 + (idx / spread) * Math.PI * 0.68;
    const px = -42 - Math.cos(angle) * 9.8;
    const pz = -24 - Math.sin(angle) * 9.2;
    const py = 5.8 + (idx % 2) * 0.45;

    const pGroup = new THREE.Group();
    pGroup.position.set(px, py, pz);
    pGroup.lookAt(-42, py, -24);

    // Metallic floating portal frame
    const accentColor = proj.accent || '#6CF5FF';
    const frameMesh = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(5.6, 3.6, 0.28)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#14172B', emissive: accentColor, emissiveIntensity: 0.3, roughness: 0.3, metalness: 0.78 }))
    );
    pGroup.add(frameMesh);

    const screenMat = trackMat(new THREE.MeshBasicMaterial({ color: '#1E2144' }));
    const imgUrl = proj.desktopWebp || proj.desktopFallback;
    if (imgUrl) {
      const fullUrl = imgUrl.startsWith('http') ? imgUrl : `${assetBase}${imgUrl}`;
      texLoader.load(
        fullUrl,
        (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          screenMat.map = t;
          screenMat.color.set('#FFFFFF');
          screenMat.needsUpdate = true;
          textures.push(t);
        },
        undefined,
        () => {}
      );
    }
    const screen = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(5.1, 3.1)), screenMat);
    screen.position.z = 0.16;
    pGroup.add(screen);

    // Glowing nameplate below screen
    const plateTex = trackTex(
      makeCanvasTexture(512, 96, (ctx, w, h) => {
        ctx.fillStyle = '#0B0F26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 34px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(proj.title, w / 2, 58);
      })
    );
    const plate = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.8, 0.72)),
      trackMat(new THREE.MeshBasicMaterial({ map: plateTex }))
    );
    plate.position.set(0, -2.35, 0.16);
    pGroup.add(plate);

    const plinth = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.35, 0.85, 2.2, 8)), darkMetalMat);
    plinth.position.set(0, -1.6, -0.35);
    pGroup.add(plinth);

    root.add(pGroup);
    interactables.push({
      id: `proj-${proj.id}`,
      label: proj.title,
      prompt: `Inspect ${proj.title}`,
      x: px,
      y: 4.5,
      z: pz,
      radius: 4.8,
      type: 'project',
      payload: { project: proj },
      active: true,
    });
  });

  // High fractured pedestal behind Archive for Iris Fragment #2
  addIslandMesh(
    { id: 'archive-spire', label: 'Archive Spire', subtitle: 'High Pedestal', x: -49, y: 7.4, z: -36.5, radius: 3.4, color: '#FF9EDB' },
    9,
    4.1
  );
  addSteppingStairs('br-archive-spire', -46, 3.8, -31.5, -48.5, 7.5, -35.2, 3, 2.4);

  // -------------------------------------------------------------------------
  // 6. ISLAND 03 — THE WORKSHOP (Monitors, Keyboard, Orbiting Tech, Backwards Clock)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'workshop', label: 'The Workshop', subtitle: 'Creative Laboratory', x: 40, y: 2.5, z: -22, radius: 16, color: '#6CF5FF' },
    15,
    3.7
  );
  addSteppingStairs('br-origin-workshop', 18.5, 0.25, -8.5, 27.5, 2.7, -17.5, 4, 3.6);

  // Floating curved monitors with procedural UI / code texture
  const codeTex = trackTex(
    makeCanvasTexture(512, 320, (ctx, w, h) => {
      ctx.fillStyle = '#090D24';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#6CF5FF';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, w - 16, h - 16);
      const colors = ['#6CF5FF', '#C6B5FF', '#FF9EDB', '#63FF28'];
      for (let i = 0; i < 11; i++) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.72;
        ctx.fillRect(30 + (i % 3) * 20, 40 + i * 22, 90 + Math.sin(i * 2.1) * 65 + 140, 8);
      }
      ctx.globalAlpha = 1;
    })
  );
  [-4.4, 0, 4.4].forEach((ox, i) => {
    const mon = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.8, 2.25, 0.14)),
      trackMat(new THREE.MeshBasicMaterial({ map: codeTex }))
    );
    mon.position.set(40 + ox, 5.4 + (i === 1 ? 0.55 : 0), -25.2 + Math.abs(ox) * 0.28);
    mon.rotation.y = -ox * 0.08;
    root.add(mon);
  });

  // Backlit floating sculptural keyboard slab
  const kbTex = trackTex(
    makeCanvasTexture(512, 192, (ctx, w, h) => {
      ctx.fillStyle = '#12152B';
      ctx.fillRect(0, 0, w, h);
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 14; c++) {
          ctx.fillStyle = (r + c) % 7 === 0 ? '#6CF5FF' : (r + c) % 5 === 0 ? '#FF9EDB' : '#3A3472';
          ctx.fillRect(20 + c * 34, 22 + r * 30, 26, 22);
        }
      }
    })
  );
  const kbMesh = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(5.2, 0.22, 1.9)),
    trackMat(new THREE.MeshStandardMaterial({ map: kbTex, emissive: '#7654FF', emissiveMap: kbTex, emissiveIntensity: 0.65, roughness: 0.4 }))
  );
  kbMesh.position.set(40, 3.85, -21.8);
  kbMesh.rotation.x = 0.28;
  root.add(kbMesh);

  // Orbiting 3D technology badges
  const techList = (config?.techStack ?? [
    { id: 'react', name: 'React', role: 'UI' },
    { id: 'ts', name: 'TS', role: 'Types' },
    { id: 'css', name: 'CSS3', role: 'Motion' },
    { id: 'js', name: 'JS', role: 'Core' },
    { id: 'vite', name: 'Vite', role: 'Build' },
    { id: 'git', name: 'Git', role: 'Ship' },
  ]).slice(0, 6);
  const techOrbitGroup = new THREE.Group();
  techOrbitGroup.position.set(40, 7.6, -22);
  techList.forEach((tech, i) => {
    const a = (i / techList.length) * Math.PI * 2;
    const tTex = trackTex(
      makeCanvasTexture(256, 128, (ctx, w, h) => {
        ctx.fillStyle = '#0D102A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = i % 2 ? '#FF9EDB' : '#6CF5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 38px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(tech.name, w / 2, 76);
      })
    );
    const tile = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.1, 1.05, 0.14)),
      trackMat(new THREE.MeshBasicMaterial({ map: tTex }))
    );
    tile.position.set(Math.cos(a) * 6.5, Math.sin(a * 2) * 0.9, Math.sin(a) * 6.5);
    tile.lookAt(0, 0, 0);
    techOrbitGroup.add(tile);
  });
  root.add(techOrbitGroup);

  interactables.push({
    id: 'workshop-console',
    label: 'The Workshop',
    prompt: 'Explore Skills & Services',
    x: 40,
    y: 3.4,
    z: -21.8,
    radius: 5.5,
    type: 'workshop',
    active: true,
  });

  // Easter Egg #1: Floating Clock Running Backwards (clear of orbiting tech tiles!)
  const clockGroup = new THREE.Group();
  clockGroup.position.set(52.2, 6.8, -26.5);
  clockGroup.rotation.y = -0.78;
  const clockTex = trackTex(
    makeCanvasTexture(512, 512, (ctx, w, h) => {
      const cx = w / 2;
      const cy = h / 2;
      ctx.fillStyle = '#120D2A';
      ctx.beginPath();
      ctx.arc(cx, cy, 240, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#C6B5FF';
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.fillStyle = '#E8F4FF';
      ctx.font = '700 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      romans.forEach((rn, i) => {
        const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.fillText(rn, cx + Math.cos(ang) * 185, cy + Math.sin(ang) * 185);
      });
    })
  );
  const clockFace = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(2.6, 36)),
    trackMat(new THREE.MeshBasicMaterial({ map: clockTex, side: THREE.DoubleSide }))
  );
  clockGroup.add(clockFace);
  const clockRim = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(2.65, 0.14, 12, 42)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#E9C46A', emissive: '#9B7BFF', emissiveIntensity: 0.4, metalness: 0.85, roughness: 0.25 }))
  );
  clockGroup.add(clockRim);
  const handMat = trackMat(new THREE.MeshBasicMaterial({ color: '#FF9EDB' }));
  const minuteHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 1.9, 0.06)), handMat);
  minuteHand.geometry.translate(0, 0.8, 0);
  minuteHand.position.z = 0.08;
  const hourHand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 1.25, 0.06)), runeMat);
  hourHand.geometry.translate(0, 0.5, 0);
  hourHand.position.z = 0.1;
  clockGroup.add(minuteHand, hourHand);
  root.add(clockGroup);

  interactables.push({
    id: 'backwards-clock',
    label: 'Chrono-Reverse Dial',
    prompt: 'Observe the backwards clock',
    x: 52.2,
    y: 4.5,
    z: -26.5,
    radius: 5.8,
    type: 'clock',
    active: true,
  });

  // Floating spire for Workshop Fragment #4
  addIslandMesh(
    { id: 'workshop-spire', label: 'Clock Spire', subtitle: 'Floating Shard', x: 54.5, y: 4.8, z: -26.5, radius: 3.1, color: '#E9C46A' },
    8,
    5.2
  );
  addSteppingStairs('br-workshop-spire', 49.5, 2.8, -24.5, 53.5, 4.9, -26, 2, 2.6);

  // -------------------------------------------------------------------------
  // 7. ISLAND 04 — THE WISHING WELL (Honest Email/Clipboard Contact -> Star!)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Send a Message to the Sky', x: 0, y: 1.5, z: -56, radius: 14, color: '#FF9EDB' },
    14,
    6.3
  );
  addSteppingStairs('br-origin-well', 0, 0.25, -20.2, 0, 1.7, -43, 5, 3.6);

  const wellGroup = new THREE.Group();
  wellGroup.position.set(0, 1.85, -56);
  const wellBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(2.6, 2.95, 1.6, 16, 1, true)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#393268', roughness: 0.85, side: THREE.DoubleSide }))
  );
  wellBase.position.y = 0.8;
  wellGroup.add(wellBase);
  const wellRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.65, 0.34, 10, 24)), stonePathMat);
  wellRim.rotation.x = Math.PI / 2;
  wellRim.position.y = 1.62;
  wellGroup.add(wellRim);

  const wellWater = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(2.48, 28)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#6CF5FF', transparent: true, opacity: 0.88 }))
  );
  wellWater.rotation.x = -Math.PI / 2;
  wellWater.position.y = 1.48;
  wellGroup.add(wellWater);

  // Twin mossy stone pillars + peaked dream canopy
  [-2.5, 2.5].forEach((px) => {
    const pil = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.24, 0.28, 3.8, 8)), stonePathMat);
    pil.position.set(px, 3.3, 0);
    wellGroup.add(pil);
  });
  const roof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(4.1, 2.1, 6)), darkMetalMat);
  roof.position.y = 5.6;
  wellGroup.add(roof);
  const wellLight = new THREE.PointLight('#6CF5FF', 3.0, 20, 1.5);
  wellLight.position.y = 2.6;
  wellGroup.add(wellLight);
  root.add(wellGroup);

  colliders.push({ x: 0, z: -56, radius: 2.9, minY: 1, maxY: 6 });
  interactables.push({
    id: 'wishing-well',
    label: 'The Wishing Well',
    prompt: 'Leave a wish (Email / Brief)',
    x: 0,
    y: 2.8,
    z: -56,
    radius: 5.5,
    type: 'wishing-well',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 8. WATERFALL & HIDDEN GROTTO ISLAND (Easter Egg #4 + Fragment #3)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'waterfall-ledge', label: 'Misty Waterfall', subtitle: 'Something Hides Behind It', x: -24, y: 2.0, z: -48, radius: 9.2, color: '#6CF5FF' },
    12,
    7.8
  );
  addSteppingStairs('br-origin-wf', -14.5, 0.3, -17.5, -21, 2.2, -40.5, 6, 3.0);

  // Towering crystalline waterfall curtain + hidden behind-curtain grotto alcove!
  const wfCurtain = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(8.8, 31)), waterfallMat);
  wfCurtain.position.set(-24, -1.8, -50.2);
  root.add(wfCurtain);
  const wfCurtain2 = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(7.2, 31)), waterfallMat);
  wfCurtain2.position.set(-24, -1.8, -51.4);
  wfCurtain2.rotation.y = 0.25;
  root.add(wfCurtain2);
  const wfMist = new THREE.Sprite(
    trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.45, depthWrite: false }))
  );
  wfMist.position.set(-24, -12.5, -49.5);
  wfMist.scale.set(22, 16, 1);
  root.add(wfMist);

  addIslandMesh(
    { id: 'hidden-grotto', label: 'Hidden Grotto', subtitle: 'Behind the Waterfall', x: -24, y: 2.1, z: -57.5, radius: 5.5, color: '#FF9EDB' },
    10,
    8.5
  );
  addSlab('wf-pass', -24, 2.2, -48.5, -24, 2.3, -53.8, 4.6, true, '#2C3166');
  const grottoLight = new THREE.PointLight('#FF9EDB', 2.4, 15);
  grottoLight.position.set(-24, 4.2, -57.5);
  root.add(grottoLight);

  // -------------------------------------------------------------------------
  // 9. ISLAND 05 — THE UNKNOWN (Fog-Shrouded Sanctuary & 5-Socket Locked Door)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'unknown', label: 'The Unknown', subtitle: 'Sanctuary Behind the Mist', x: 0, y: 9.5, z: -108, radius: 17, color: '#C6B5FF' },
    20,
    9.2
  );
  addSteppingStairs('br-well-unknown', 0, 1.85, -69.5, 0, 9.7, -92.5, 8, 3.8);

  // Easter Egg #3: Quantum Staircase — appears ONLY when looking away!
  const quantumSteps: { mesh: THREE.Mesh; slab: WalkableSlab; visibleAlpha: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const t0 = i / 6;
    const t1 = (i + 0.85) / 6;
    const sx = -32 + 22 * t0;
    const sy = 4.0 + 5.7 * t0;
    const sz = -37 - 58 * t0;
    const ex = -32 + 22 * t1;
    const ey = 4.0 + 5.7 * t1;
    const ez = -37 - 58 * t1;
    const created = addSlab(`quantum-${i}`, sx, sy, sz, ex, ey, ez, 3.0, false, '#A78BFA');
    quantumSteps.push({ ...created, visibleAlpha: 0 });
  }

  // Monumental Locked Iris Door + beveled plinths, etched rune glow & twin braziers
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 9.8, -108.5);
  const gateStoneMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#26214D', emissive: '#19123B', emissiveIntensity: 0.4, roughness: 0.65, metalness: 0.35 })
  );
  const archL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.5, 9.2, 1.6)), gateStoneMat);
  archL.position.set(-3.6, 4.6, 0);
  const archR = archL.clone();
  archR.position.x = 3.6;
  const archTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(9.8, 1.85, 2.0)), gateStoneMat);
  archTop.position.set(0, 9.2, 0);
  const archTrimL = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.16, 8.6, 0.16)), runeMat);
  archTrimL.position.set(-2.85, 4.5, 0.82);
  const archTrimR = archTrimL.clone();
  archTrimR.position.x = 2.85;
  gateGroup.add(archL, archR, archTop, archTrimL, archTrimR);

  // Twin glowing cyan/violet pedestal braziers flanking the gate
  [-5.6, 5.6].forEach((bx) => {
    const bp = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.38, 0.56, 2.1, 8)), gateStoneMat);
    bp.position.set(bx, 1.05, 1.5);
    const orb = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.38, 0)), trackMat(new THREE.MeshBasicMaterial({ color: '#FF9EDB' })));
    orb.position.set(bx, 2.55, 1.5);
    gateGroup.add(bp, orb);
  });

  const doorMat = trackMat(
    new THREE.MeshStandardMaterial({ color: '#231A4E', emissive: '#5838C4', emissiveIntensity: 0.32, roughness: 0.42, metalness: 0.62 })
  );
  const doorLeft = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.85, 8.2, 0.55)), doorMat);
  doorLeft.position.set(-1.44, 4.1, 0);
  const doorRight = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.85, 8.2, 0.55)), doorMat);
  doorRight.position.set(1.44, 4.1, 0);
  gateGroup.add(doorLeft, doorRight);

  const doorSockets: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const a = ((i - 2) * 0.38) + Math.PI * 0.5;
    const sock = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.42, 0)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#272947', emissive: '#6CF5FF', emissiveIntensity: initialFragments.length > i ? 1.8 : 0.08, roughness: 0.2 }))
    );
    sock.position.set(Math.cos(a) * 3.8, 7.6 + Math.sin(a) * 2.1, 0.95);
    gateGroup.add(sock);
    doorSockets.push(sock);
  }
  const unknownGateLight = new THREE.PointLight('#7654FF', initiallyUnlocked ? 4.5 : 1.6, 32);
  unknownGateLight.position.set(0, 5.2, 3.2);
  gateGroup.add(unknownGateLight);
  root.add(gateGroup);

  const doorCollider: CylinderCollider = { x: 0, z: -108.5, radius: 3.1, minY: 9, maxY: 19 };
  if (!initiallyUnlocked) colliders.push(doorCollider);

  interactables.push({
    id: 'unknown-door',
    label: 'The Locked Iris Gate',
    prompt: 'Inspect the 5-Socket Seal',
    x: 0,
    y: 11.2,
    z: -106.5,
    radius: 5.5,
    type: 'unknown-door',
    active: !initiallyUnlocked,
  });

  // Secret Sanctuary behind the Unlocked Gate!
  const sanctuaryGroup = new THREE.Group();
  sanctuaryGroup.position.set(0, 9.8, -118);
  const coreCrystal = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(1.75, 0)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#E8F4FF', emissive: '#FF9EDB', emissiveIntensity: 1.5, roughness: 0.08, metalness: 0.9 }))
  );
  coreCrystal.position.y = 3.8;
  sanctuaryGroup.add(coreCrystal);
  const sRing1 = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(3.2, 0.09, 10, 48)), runeMat);
  sRing1.position.y = 3.8;
  const sRing2 = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(4.0, 0.07, 10, 48)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#FF9EDB' }))
  );
  sRing2.position.y = 3.8;
  sRing2.rotation.x = Math.PI * 0.4;
  sanctuaryGroup.add(sRing1, sRing2);
  sanctuaryGroup.visible = initiallyUnlocked;
  root.add(sanctuaryGroup);

  interactables.push({
    id: 'sanctuary-core',
    label: 'Crown of the Lucid Mind',
    prompt: 'Awaken the Secret Sanctuary',
    x: 0,
    y: 11.4,
    z: -116,
    radius: 5.2,
    type: 'sanctuary-core',
    active: initiallyUnlocked,
  });

  // -------------------------------------------------------------------------
  // 10. FLOATING ASTRONAUT (Easter Egg #6 + Fragment #5)
  // -------------------------------------------------------------------------
  addIslandMesh(
    { id: 'astronaut-ledge', label: 'Outer Drift Ledge', subtitle: 'Quiet Orbit', x: 46, y: 4.5, z: -2, radius: 5.2, color: '#6CF5FF' },
    10,
    10.4
  );
  addSteppingStairs('br-workshop-astro', 42.5, 2.7, -9.5, 45.2, 4.7, -3.5, 3, 2.4);

  const astroGroup = new THREE.Group();
  astroGroup.position.set(46.8, 7.6, -1.8);
  const suitMat = trackMat(new THREE.MeshStandardMaterial({ color: '#DCE3F5', roughness: 0.45, metalness: 0.25 }));
  const torso = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.55, 0.9, 6, 12)), suitMat);
  const helmet = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.52, 16, 14)), suitMat);
  helmet.position.y = 1.08;
  const visor = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.42, 20, 16)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#0B244F', emissive: '#6CF5FF', emissiveIntensity: 0.72, roughness: 0.08, metalness: 0.94 }))
  );
  visor.position.set(0, 1.09, 0.28);
  visor.scale.set(0.95, 0.78, 0.82);
  const pack = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.75, 0.95, 0.42)), darkMetalMat);
  pack.position.set(0, 0.15, -0.58);
  const legL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.18, 0.65, 5, 8)), suitMat);
  legL.position.set(-0.26, -0.95, 0.1);
  legL.rotation.x = 0.25;
  const legR = legL.clone();
  legR.position.x = 0.26;
  legR.rotation.x = -0.18;
  const armL = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.15, 0.58, 5, 8)), suitMat);
  armL.position.set(-0.72, 0.28, 0.18);
  armL.rotation.z = 0.62;
  const armR = armL.clone();
  armR.position.x = 0.72;
  armR.rotation.z = -0.45;
  const tetherCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.32, 0.2, -0.75),
    new THREE.Vector3(-1.4, -0.4, -1.6),
    new THREE.Vector3(-2.6, 0.6, -2.5),
    new THREE.Vector3(-3.8, -0.2, -3.2),
  ]);
  const tetherMesh = new THREE.Mesh(
    trackGeo(new THREE.TubeGeometry(tetherCurve, 16, 0.04, 6, false)),
    trackMat(new THREE.MeshBasicMaterial({ color: '#6CF5FF', transparent: true, opacity: 0.72 }))
  );
  astroGroup.add(torso, helmet, visor, pack, legL, legR, armL, armR, tetherMesh);
  root.add(astroGroup);

  interactables.push({
    id: 'floating-astronaut',
    label: 'The Drifting Astronaut',
    prompt: 'Listen to the radio signal',
    x: 46.8,
    y: 5.8,
    z: -1.8,
    radius: 5.2,
    type: 'astronaut',
    active: true,
  });

  // -------------------------------------------------------------------------
  // 11. SHIFTING STANDALONE DOOR (Easter Egg #7 — teleports when unseen!)
  // -------------------------------------------------------------------------
  const doorSpots = [
    new THREE.Vector3(14.2, 0.35, 6.2),
    new THREE.Vector3(-15.5, 0.35, 7.4),
    new THREE.Vector3(31.0, 2.8, -14.5),
  ];
  const shiftingGroup = new THREE.Group();
  shiftingGroup.position.copy(doorSpots[0]);
  shiftingGroup.rotation.y = -0.85;
  const sdFrame = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.35, 3.8, 0.26)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#E8F4FF', emissive: '#FF9EDB', emissiveIntensity: 0.45, roughness: 0.45 }))
  );
  sdFrame.position.y = 1.9;
  const sdPanel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.75, 3.3, 0.3)),
    trackMat(new THREE.MeshStandardMaterial({ color: '#1F1347', emissive: '#7654FF', emissiveIntensity: 0.6, roughness: 0.3 }))
  );
  sdPanel.position.y = 1.85;
  shiftingGroup.add(sdFrame, sdPanel);
  root.add(shiftingGroup);

  const shiftingInteractable: Interactable = {
    id: 'shifting-door',
    label: 'The Restless Door',
    prompt: 'Step closer to the shifting door',
    x: doorSpots[0].x,
    y: doorSpots[0].y + 1.5,
    z: doorSpots[0].z,
    radius: 4.0,
    type: 'shifting-door',
    active: true,
  };
  interactables.push(shiftingInteractable);

  // -------------------------------------------------------------------------
  // 12. FIVE COLLECTIBLE GLOWING IRIS FRAGMENTS
  // -------------------------------------------------------------------------
  const fragmentCoords: { id: string; x: number; y: number; z: number }[] = [
    { id: 'frag-origin', x: -3.2, y: 1.85, z: -3.8 },
    { id: 'frag-archive', x: -49, y: 9.2, z: -36.5 },
    { id: 'frag-waterfall', x: -24, y: 3.9, z: -57.5 },
    { id: 'frag-workshop', x: 54.5, y: 6.7, z: -26.5 },
    { id: 'frag-astronaut', x: 46, y: 6.3, z: -3.4 },
  ];
  const fragments = new Map<string, FragmentVisual>();
  fragmentCoords.forEach((fc) => {
    const collected = initialFragments.includes(fc.id);
    const fg = new THREE.Group();
    fg.position.set(fc.x, fc.y, fc.z);
    fg.visible = !collected;
    const gem = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.56, 1)),
      trackMat(new THREE.MeshStandardMaterial({ color: '#6CF5FF', emissive: '#53FC96', emissiveIntensity: 1.8, roughness: 0.08, metalness: 0.88 }))
    );
    gem.scale.set(0.75, 1.25, 0.75);
    const ring = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.95, 0.045, 8, 32)),
      trackMat(new THREE.MeshBasicMaterial({ color: '#FF9EDB' }))
    );
    const sprite = new THREE.Sprite(
      trackMat(new THREE.SpriteMaterial({ map: cyanGlowTex, transparent: true, opacity: 0.78, depthWrite: false, blending: THREE.AdditiveBlending }))
    );
    sprite.scale.set(3.2, 3.2, 1);
    fg.add(gem, ring, sprite);
    root.add(fg);

    fragments.set(fc.id, { id: fc.id, group: fg, ring, baseY: fc.y, collected });
    interactables.push({
      id: fc.id,
      label: FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment',
      prompt: `Collect ${FRAGMENT_CLUES[fc.id]?.name ?? 'Iris Fragment'}`,
      x: fc.x,
      y: fc.y,
      z: fc.z,
      radius: 3.4,
      type: 'fragment',
      payload: { fragmentId: fc.id },
      active: !collected,
    });
  });

  // -------------------------------------------------------------------------
  // 13. SURREAL SKY DETAILS: Upside-Down Architecture, Broken Stairs & Floating Rocks
  // -------------------------------------------------------------------------
  const floatingRocks: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2 + i * 0.4;
    const dist = 36 + Math.random() * 82;
    let rx = Math.cos(a) * dist;
    let rz = -34 + Math.sin(a) * dist;
    // Keep waterfall sightline corridor completely clear
    if (Math.abs(rx + 24) < 12 && rz > -62 && rz < -28) rx += 18;
    const ry = -6 + Math.random() * 34;
    const mesh = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.8 + Math.random() * 2.4, 0)), rockMat);
    mesh.position.set(rx, ry, rz);
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    root.add(mesh);
    floatingRocks.push({ mesh, baseY: ry, phase: Math.random() * 6.28 });
  }

  // Upside-down floating ruined arches in the distance
  [
    { x: -56, y: 28, z: -74, r: 0.4 },
    { x: 58, y: 31, z: -84, r: -0.5 },
  ].forEach((u) => {
    const ug = new THREE.Group();
    ug.position.set(u.x, u.y, u.z);
    ug.rotation.set(Math.PI, u.r, 0.14);
    for (let p = -1; p <= 1; p += 2) {
      const col = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.4, 11, 1.4)), stonePathMat);
      col.position.set(p * 4.5, 5.5, 0);
      ug.add(col);
    }
    const lintel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(12.2, 2.2, 2.4)), stonePathMat);
    ug.add(lintel);
    root.add(ug);
  });

  // Floating broken sky staircases leading nowhere
  for (let i = 0; i < 12; i++) {
    const st = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.35, 1.35)), stonePathMat);
    st.position.set(22 + i * 1.4, 8.5 + i * 1.25, -48 - i * 1.35);
    st.rotation.y = 0.65;
    root.add(st);
  }

  // -------------------------------------------------------------------------
  // Softer, lusher dreamy grass blades
  const totalGrass = quality === 'low' ? 1600 : quality === 'medium' ? 3400 : 6200;
  const bladeGeo = trackGeo(new THREE.PlaneGeometry(0.11, 0.52, 1, 3));
  bladeGeo.translate(0, 0.26, 0);
  // Taper tip to a point
  const bp = bladeGeo.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i);
    bp.setX(i, bp.getX(i) * (1 - (y / 0.52) * 0.84));
  }
  const seeds = new Float32Array(totalGrass);
  for (let i = 0; i < totalGrass; i++) seeds[i] = Math.random();
  bladeGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

  const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, totalGrass);
  let gi = 0;
  const grassTargets = islands.filter((isl) => ['origin', 'archive', 'workshop', 'wishing-well', 'unknown'].includes(isl.id));
  const perIsland = Math.floor(totalGrass / grassTargets.length);
  grassTargets.forEach((isl) => {
    for (let k = 0; k < perIsland && gi < totalGrass; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (isl.radius - 1.4);
      const gx = isl.x + Math.cos(a) * r;
      const gz = isl.z + Math.sin(a) * r;
      const norm = r / isl.radius;
      const gy = isl.y + Math.cos(norm * Math.PI * 0.5) * 0.35;
      dummy.position.set(gx, gy, gz);
      dummy.rotation.set(0, Math.random() * Math.PI, 0);
      const s = 0.72 + Math.random() * 0.75;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      grassInst.setMatrixAt(gi++, dummy.matrix);
    }
  });
  grassInst.count = gi;
  grassInst.instanceMatrix.needsUpdate = true;
  root.add(grassInst);

  // Small glowing flowers scattered on the islands
  const flowerCount = quality === 'low' ? 60 : quality === 'medium' ? 120 : 180;
  const flGeo = trackGeo(new THREE.OctahedronGeometry(0.18, 0));
  const flMat = trackMat(new THREE.MeshBasicMaterial({ color: '#FFFFFF' }));
  const flowerInst = new THREE.InstancedMesh(flGeo, flMat, flowerCount);
  let fi = 0;
  grassTargets.forEach((isl) => {
    const num = Math.floor(flowerCount / grassTargets.length);
    for (let k = 0; k < num && fi < flowerCount; k++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2 + Math.sqrt(Math.random()) * (isl.radius - 3);
      const norm = r / isl.radius;
      dummy.position.set(isl.x + Math.cos(a) * r, isl.y + Math.cos(norm * Math.PI * 0.5) * 0.35 + 0.36, isl.z + Math.sin(a) * r);
      dummy.scale.set(1, 0.75, 1);
      dummy.updateMatrix();
      flowerInst.setMatrixAt(fi, dummy.matrix);
      cTmp.set(k % 3 === 0 ? '#FF9EDB' : k % 2 === 0 ? '#6CF5FF' : '#C6B5FF');
      flowerInst.setColorAt(fi, cTmp);
      fi++;
    }
  });
  flowerInst.count = fi;
  flowerInst.instanceMatrix.needsUpdate = true;
  if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
  root.add(flowerInst);

  // Glowing Butterflies with animated wings
  const butterflies: ButterflyInstance[] = [];
  const wingGeo = trackGeo(new THREE.PlaneGeometry(0.28, 0.22));
  const bCount = quality === 'low' ? 16 : 34;
  for (let i = 0; i < bCount; i++) {
    const bg = new THREE.Group();
    const wMat = trackMat(
      new THREE.MeshBasicMaterial({ color: i % 2 ? '#6CF5FF' : '#FF9EDB', side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    const lw = new THREE.Mesh(wingGeo, wMat);
    lw.position.x = -0.14;
    const rw = new THREE.Mesh(wingGeo, wMat);
    rw.position.x = 0.14;
    bg.add(lw, rw);
    const origin = new THREE.Vector3((Math.random() - 0.5) * 28, 1.8 + Math.random() * 4.5, -2 + (Math.random() - 0.5) * 26);
    if (i > bCount * 0.65) origin.set(0 + (Math.random() - 0.5) * 14, 3.2 + Math.random() * 3, -56 + (Math.random() - 0.5) * 14);
    bg.position.copy(origin);
    root.add(bg);
    butterflies.push({ group: bg, leftWing: lw, rightWing: rw, origin, phase: Math.random() * 6.28, speed: 0.4 + Math.random() * 0.5, radius: 2 + Math.random() * 4 });
  }

  // Fireflies & drifting tree petals
  const fireflyCount = quality === 'low' ? 140 : quality === 'medium' ? 260 : 380;
  const ffPos = new Float32Array(fireflyCount * 3);
  const ffCol = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    ffPos[i * 3] = (Math.random() - 0.5) * 120;
    ffPos[i * 3 + 1] = 1 + Math.random() * 20;
    ffPos[i * 3 + 2] = -38 + (Math.random() - 0.5) * 130;
    const c = i % 3 === 0 ? new THREE.Color('#FF9EDB') : i % 2 === 0 ? new THREE.Color('#6CF5FF') : new THREE.Color('#C6B5FF');
    ffCol[i * 3] = c.r;
    ffCol[i * 3 + 1] = c.g;
    ffCol[i * 3 + 2] = c.b;
  }
  const ffGeo = trackGeo(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  ffGeo.setAttribute('color', new THREE.BufferAttribute(ffCol, 3));
  const fireflies = new THREE.Points(
    ffGeo,
    trackMat(new THREE.PointsMaterial({ size: 0.62, map: pinkGlowTex, vertexColors: true, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending }))
  );
  root.add(fireflies);

  // Rising Wish Stars (launched whenever user sends/copies a wish from Island 04!)
  const wishOrbs: WishStarOrb[] = [];
  const launchWishStar = (wishCount = 1) => {
    for (let k = 0; k < Math.min(3, Math.max(1, wishCount)); k++) {
      const orb = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.45, 0)),
        trackMat(new THREE.MeshBasicMaterial({ color: k % 2 ? '#FF9EDB' : '#E8F4FF' }))
      );
      const start = new THREE.Vector3(0, 3.6, -56);
      const target = new THREE.Vector3((Math.random() - 0.5) * 160, 75 + Math.random() * 65, -100 - Math.random() * 90);
      orb.position.copy(start);
      root.add(orb);
      wishOrbs.push({ mesh: orb, startPos: start, targetPos: target, progress: -k * 0.12, settled: false });
    }
  };

  let doorUnlockProgress = initiallyUnlocked ? 1 : 0;
  let doorOpening = false;
  let doorSpotIdx = 0;

  const setFragmentCollected = (id: string) => {
    const f = fragments.get(id);
    if (f) {
      f.collected = true;
      f.group.visible = false;
    }
    const inter = interactables.find((it) => it.id === id);
    if (inter) inter.active = false;

    const total = Array.from(fragments.values()).filter((v) => v.collected).length;
    doorSockets.forEach((sock, idx) => {
      const sm = sock.material as THREE.MeshStandardMaterial;
      sm.emissiveIntensity = idx < total ? 2.1 : 0.08;
      sm.color.set(idx < total ? '#6CF5FF' : '#272947');
    });
  };

  const unlockUnknownDoor = (animate = true) => {
    doorOpening = true;
    sanctuaryGroup.visible = true;
    const cIdx = colliders.indexOf(doorCollider);
    if (cIdx >= 0) colliders.splice(cIdx, 1);
    const dInt = interactables.find((i) => i.id === 'unknown-door');
    if (dInt) dInt.active = false;
    const sInt = interactables.find((i) => i.id === 'sanctuary-core');
    if (sInt) sInt.active = true;
    if (!animate) {
      doorUnlockProgress = 1;
      doorLeft.position.x = -3.8;
      doorRight.position.x = 3.8;
      doorLeft.visible = false;
      doorRight.visible = false;
    }
    unknownGateLight.intensity = 5.0;
    unknownGateLight.color.set('#FF9EDB');
  };

  const shiftingDoorState = { group: shiftingGroup, interactable: shiftingInteractable, spotIdx: 0, cooldown: 0 };

  const forwardVec = new THREE.Vector3();
  const toVec = new THREE.Vector3();

  const update = (t: number, dt: number, playerPos: THREE.Vector3, playerYaw: number) => {
    skyMat.uniforms.uTime.value = t;
    oceanMat.uniforms.uTime.value = t;
    waterfallMat.uniforms.uTime.value = t;
    grassMat.uniforms.uTime.value = t;
    grassMat.uniforms.uPlayerPos.value.copy(playerPos);

    // Subtle rotation of stars & constellation
    starField.rotation.y = t * 0.008;
    constLineMat.opacity = 0.28 + Math.sin(t * 0.85) * 0.16;

    // Massive mysterious eyeball gently phasing behind clouds & looking at player
    const eyePhase = Math.sin(t * 0.18);
    scleraMat.opacity = Math.max(0.06, 0.22 + eyePhase * 0.14);
    giantIrisMat.opacity = Math.max(0.1, 0.34 + eyePhase * 0.22);
    giantEyeGroup.lookAt(playerPos.x, Math.max(4, playerPos.y), playerPos.z);

    // Clouds drifting slowly
    for (const c of clouds) {
      c.sprite.position.x = c.baseX + Math.sin(t * 0.045 * c.speed + c.phase) * 14;
    }

    // Shooting stars
    for (const s of shootingStars) {
      s.delay -= dt;
      if (s.delay <= 0 && s.timer < 0) {
        s.timer = 1.6;
        s.mesh.position.set(110 + Math.random() * 40, 75 + Math.random() * 40, -135 + Math.random() * 35);
      }
      if (s.timer >= 0) {
        s.timer -= dt;
        s.mesh.position.addScaledVector(s.vel, dt);
        const m = s.mesh.material as THREE.MeshBasicMaterial;
        m.opacity = Math.sin((s.timer / 1.6) * Math.PI) * 0.9;
        if (s.timer < 0) {
          m.opacity = 0;
          s.delay = 6 + Math.random() * 10;
        }
      }
    }

    // Floating rocks bobbing
    for (const fr of floatingRocks) {
      fr.mesh.position.y = fr.baseY + Math.sin(t * 0.55 + fr.phase) * 0.7;
      fr.mesh.rotation.y += dt * 0.06;
    }

    // Orbiting workshop tech & backwards clock hands!
    techOrbitGroup.rotation.y = t * 0.22;
    minuteHand.rotation.z = t * 0.65; // Positive Z rotates COUNTER-CLOCKWISE when facing viewer!
    hourHand.rotation.z = t * 0.08;

    // Astronaut gentle zero-G drift facing outward/toward visitor
    astroGroup.position.y = 7.6 + Math.sin(t * 0.75) * 0.65;
    astroGroup.rotation.z = Math.sin(t * 0.42) * 0.14;
    astroGroup.rotation.y = -0.85 + Math.sin(t * 0.24) * 0.45;

    // Sanctuary crystals
    if (sanctuaryGroup.visible) {
      coreCrystal.rotation.y = t * 0.85;
      coreCrystal.position.y = 3.8 + Math.sin(t * 1.4) * 0.35;
      sRing1.rotation.z = t * 0.6;
      sRing1.rotation.x = Math.sin(t * 0.4) * 0.4;
      sRing2.rotation.y = -t * 0.5;
    }

    // Animated iris fragments
    fragments.forEach((f, idx) => {
      if (f.collected) return;
      const offset = idx.length;
      f.group.position.y = f.baseY + Math.sin(t * 2.1 + offset) * 0.26;
      f.group.rotation.y = t * 1.15;
      f.ring.rotation.x = t * 1.6;
    });

    // Butterflies
    for (const b of butterflies) {
      const a = t * b.speed + b.phase;
      b.group.position.set(
        b.origin.x + Math.cos(a) * b.radius,
        b.origin.y + Math.sin(a * 1.8) * 0.8,
        b.origin.z + Math.sin(a * 0.7) * b.radius
      );
      b.group.rotation.y = -a;
      const flap = Math.sin(t * 14 + b.phase) * 0.95;
      b.leftWing.rotation.y = flap;
      b.rightWing.rotation.y = -flap;
    }

    // Fireflies drift
    fireflies.position.y = Math.sin(t * 0.4) * 0.8;
    fireflies.rotation.y = t * 0.015;

    // Player forward horizontal unit vector
    forwardVec.set(-Math.sin(playerYaw), 0, -Math.cos(playerYaw)).normalize();

    // Easter Egg #3: Quantum Staircase materializes while looking away!
    for (const qs of quantumSteps) {
      toVec.set(qs.slab.cx - playerPos.x, 0, qs.slab.cz - playerPos.z).normalize();
      const lookingAt = forwardVec.dot(toVec);
      const dist = Math.hypot(qs.slab.cx - playerPos.x, qs.slab.cz - playerPos.z);
      // Visible & solid once player looks away OR gets very close (so walking across doesn't drop them!)
      const shouldShow = lookingAt < 0.35 || dist < 10;
      const targetA = shouldShow ? 1 : 0;
      qs.visibleAlpha += (targetA - qs.visibleAlpha) * Math.min(1, dt * 4.5);
      qs.slab.active = qs.visibleAlpha > 0.3;
      const mat = qs.mesh.material as THREE.MeshStandardMaterial;
      mat.opacity = qs.visibleAlpha;
      mat.transparent = qs.visibleAlpha < 0.99;
      qs.mesh.visible = qs.visibleAlpha > 0.03;
    }

    // Easter Egg #7: Shifting Door teleports when player looks away (>105°)
    shiftingDoorState.cooldown = Math.max(0, shiftingDoorState.cooldown - dt);
    toVec.set(shiftingGroup.position.x - playerPos.x, 0, shiftingGroup.position.z - playerPos.z);
    const doorDist = toVec.length();
    if (doorDist > 1) {
      toVec.divideScalar(doorDist);
      if (forwardVec.dot(toVec) < -0.35 && shiftingDoorState.cooldown <= 0 && doorDist < 42) {
        doorSpotIdx = (doorSpotIdx + 1) % doorSpots.length;
        shiftingGroup.position.copy(doorSpots[doorSpotIdx]);
        shiftingInteractable.x = doorSpots[doorSpotIdx].x;
        shiftingInteractable.y = doorSpots[doorSpotIdx].y + 1.5;
        shiftingInteractable.z = doorSpots[doorSpotIdx].z;
        shiftingDoorState.spotIdx = doorSpotIdx;
        shiftingDoorState.cooldown = 8;
      }
    }

    // Locked Door cinematic split when unlocked
    if (doorOpening && doorUnlockProgress < 1) {
      doorUnlockProgress = Math.min(1, doorUnlockProgress + dt * 0.42);
      const ease = 1 - Math.pow(1 - doorUnlockProgress, 3);
      doorLeft.position.x = -1.44 - ease * 3.1;
      doorRight.position.x = 1.44 + ease * 3.1;
      if (doorUnlockProgress >= 1) {
        doorLeft.visible = false;
        doorRight.visible = false;
      }
    }

    // Wish stars soaring into the sky vault
    for (const w of wishOrbs) {
      if (w.settled) {
        const s = 0.7 + Math.sin(t * 2.5 + w.targetPos.x) * 0.25;
        w.mesh.scale.setScalar(s);
        continue;
      }
      w.progress += dt * 0.24;
      if (w.progress < 0) continue;
      const p = Math.min(1, w.progress);
      const ease = 1 - Math.pow(1 - p, 2.2);
      w.mesh.position.lerpVectors(w.startPos, w.targetPos, ease);
      w.mesh.position.x += Math.sin(p * Math.PI * 3) * (1 - p) * 2.8;
      if (p >= 1) {
        w.settled = true;
      }
    }
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return {
    root,
    islands,
    slabs,
    colliders,
    interactables,
    grassMat,
    skyMat,
    oceanMat,
    waterfallMat,
    fragments,
    doorSockets,
    doorLeft,
    doorRight,
    sanctuaryGroup,
    quantumSteps,
    shiftingDoor: shiftingDoorState,
    unknownGateLight,
    update,
    setFragmentCollected,
    unlockUnknownDoor,
    launchWishStar,
    dispose,
  };
}
