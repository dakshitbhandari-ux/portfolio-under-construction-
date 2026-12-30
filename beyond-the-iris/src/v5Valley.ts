import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { getTerrainHeight, getTerrainSlope, getTrailCenterX, getTrailFactor, WATER_LEVEL } from './terrain';
import type { Interactable, QualityPreset } from './types';

/**
 * PHOTOREALISTIC SURREALISM — Continuous Mountain Valley Builder (V5 Pass 2)
 * Real CC0 Poly Haven photogrammetry PBR textures (`assets/beyond-the-iris/cc0/`)
 * and `night_sky.hdr` with physically tuned matte roughness & open fjord sightline.
 */

export interface V5ValleyHandles {
  root: THREE.Group;
  interactables: Interactable[];
  waterMat: THREE.ShaderMaterial;
  waterfallMat: THREE.ShaderMaterial;
  flowerMat: THREE.ShaderMaterial;
  grassMat: THREE.ShaderMaterial;
  skyMat: THREE.ShaderMaterial;
  setAwakeningProgress: (p: number) => void;
  setParallelMode: (otherSide: boolean) => void;
  setUnknownRestoration: (fragCount: number) => void;
  setFlowerWave: (p: number) => void;
  setFragmentCollected: (fragId: string) => void;
  benchWorldPos: THREE.Vector3;
  colliders: { x: number; z: number; radius: number; minY: number; maxY: number }[];
  update: (t: number, dt: number, playerPos: THREE.Vector3) => void;
  dispose: () => void;
}

export const V5_DESTINATIONS = {
  origin: { id: 'origin', label: 'The Origin', subtitle: 'Ancient Oak & Ridge Overlook', x: 0, z: 14, radius: 18, color: '#DCE7ED' },
  archive: { id: 'archive', label: 'The Archive', subtitle: 'Cliff Observatory & Portals', x: -34, z: -26, radius: 14, color: '#78DCE8' },
  workshop: { id: 'workshop', label: 'The Workshop', subtitle: 'River Timber Cabin', x: 26, z: -22, radius: 14, color: '#E8BC79' },
  well: { id: 'wishing-well', label: 'The Wishing Well', subtitle: 'Moonlit Lake Pier', x: -8, z: -56, radius: 12, color: '#DCE7ED' },
  unknown: { id: 'unknown', label: 'The Unknown', subtitle: 'Misty Basalt Peak', x: 14, z: -94, radius: 16, color: '#647986' },
} as const;

export const V5_FRAGMENTS = [
  { id: 'frag-origin', name: 'Fragment I — Root', clue: 'Beneath the ancient oak roots on the left overlook ridge.', x: -8.2, z: 9.6 },
  { id: 'frag-archive', name: 'Fragment II — Arch', clue: 'Inside the stone observatory overlooking the waterfall.', x: -30.0, z: -23.0 },
  { id: 'frag-waterfall', name: 'Fragment III — Mist', clue: 'Along the wet rocks beside the Archive cascade.', x: -21.5, z: -31.5 },
  { id: 'frag-workshop', name: 'Fragment IV — Craft', clue: 'On the porch steps of the timber Workshop cabin.', x: 22.8, z: -18.5 },
  { id: 'frag-astronaut', name: 'Fragment V — Echo', clue: 'At the edge of the Wishing Well wooden pier.', x: -5.2, z: -48.0 },
] as const;

function makeSoftSpriteTex(inner: string, outer: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 1, 64, 64, 64);
  g.addColorStop(0, inner); g.addColorStop(0.28, inner + '88'); g.addColorStop(0.6, outer); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.needsUpdate = true; return t;
}

/** Dense irregular Scots pine bough spray texture (zero cones, zero bare sticks!) */
function makePineBoughTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!; ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = '#1E1A16'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(128, 246); ctx.quadraticCurveTo(124, 130, 128, 16); ctx.stroke();
  for (let b = 0; b < 46; b++) {
    const t = b / 45;
    const y = 238 - t * 212;
    const spread = (1 - t * 0.62) * 112;
    const side = b % 2 === 0 ? -1 : 1;
    ctx.strokeStyle = '#1C1A16'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(128, y); ctx.lineTo(128 + side * spread, y - 10 - Math.random() * 14); ctx.stroke();
    for (let n = 0; n < 24; n++) {
      const f = n / 23;
      const nx = 128 + side * spread * f;
      const ny = y - 10 * f + (Math.random() - 0.5) * 7;
      const len = 12 + Math.random() * 18;
      const ang = side * (0.15 + Math.random() * 1.25) - Math.PI * 0.5;
      const shades = ['#0A1511', '#0E1C16', '#13241C', '#182D23', '#0D1914'];
      ctx.strokeStyle = shades[(b + n) % shades.length];
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + Math.cos(ang) * len, ny + Math.sin(ang) * len); ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; return tex;
}

/** Dense natural oak foliage cluster spray texture */
function makeOakLeafSprayTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!; ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = '#1E1A16'; ctx.lineWidth = 2.6;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86); ctx.stroke();
  }
  for (let i = 0; i < 92; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.62) * 102;
    const lx = 128 + Math.cos(a) * r;
    const ly = 128 + Math.sin(a) * r;
    const sz = 10 + Math.random() * 16;
    const cols = ['#0B1812', '#112119', '#16291F', '#1C3226', '#0E1C15'];
    ctx.fillStyle = cols[i % cols.length];
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(Math.random() * Math.PI * 2);
    ctx.beginPath(); ctx.ellipse(0, 0, sz, sz * 0.54, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.needsUpdate = true; return tex;
}

/** Crossed 3-blade tapered triangular grass tuft (ZERO flat cardboard planks!) */
function makeGrassTuftGeo(): THREE.BufferGeometry {
  const pos: number[] = [];
  const uv: number[] = [];
  const angles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const lean = 0.055 + i * 0.018;
    const h = 0.28 + (i % 2) * 0.09;
    const hw = 0.028;
    const px = -sa * hw;
    const pz = ca * hw;
    // Left base, right base, slightly curved narrow pointed tip
    pos.push(
      px, 0, pz,
      -px, 0, -pz,
      ca * lean, h, sa * lean
    );
    uv.push(0, 0, 1, 0, 0.5, 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}

function createTaperedBranch(curve: THREE.CatmullRomCurve3, segs: number, r0: number, r1: number, radSegs = 8): THREE.BufferGeometry {
  const geo = new THREE.TubeGeometry(curve, segs, 1, radSegs, false);
  const pos = geo.attributes.position;
  const pt = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const r = r0 + (r1 - r0) * Math.pow(t, 0.78) + (t < 0.14 ? (1 - t / 0.14) * r0 * 0.42 : 0);
    curve.getPointAt(t, pt);
    for (let j = 0; j <= radSegs; j++) {
      const idx = i * (radSegs + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(pt).normalize().multiplyScalar(r).add(pt);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildV5Valley(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  quality: QualityPreset,
  assetBase = './'
): V5ValleyHandles {
  const root = new THREE.Group();
  const interactables: Interactable[] = [];
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };
  const trT = <T extends THREE.Texture>(t: T): T => { texs.push(t); return t; };

  const tl = new THREE.TextureLoader();
  const loadPBR = (prefix: string, repX = 8, repY = 8) => {
    const mk = (suf: string, srgb: boolean) => {
      const tx = trT(tl.load(`${assetBase}assets/beyond-the-iris/cc0/${prefix}_${suf}.jpg`));
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
      tx.repeat.set(repX, repY);
      tx.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      if (srgb) tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    };
    return { map: mk('albedo', true), normalMap: mk('normal', false), roughnessMap: mk('rough', false) };
  };

  const mossPBR = loadPBR('forest_floor', 20, 20);
  const mudPBR = loadPBR('brown_mud_leaves_01', 12, 12);
  const rockPBR = loadPBR('dark_rock', 6, 6);
  const barkPBR = loadPBR('bark_brown_01', 2, 4);
  const stonePBR = loadPBR('japanese_stone_wall', 3, 2);

  // Subtle low-intensity night sky IBL so damp surfaces never turn glossy chrome!
  let envRT: THREE.WebGLRenderTarget | null = null;
  new RGBELoader().load(`${assetBase}assets/beyond-the-iris/cc0/night_sky.hdr`, (hdr) => {
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    envRT = pmrem.fromEquirectangular(hdr);
    scene.environment = envRT.texture;
    (scene as THREE.Scene & { environmentIntensity?: number }).environmentIntensity = 0.28;
    hdr.dispose();
    pmrem.dispose();
  }, undefined, () => {});

  const pineTex = trT(makePineBoughTexture());
  const oakTex = trT(makeOakLeafSprayTexture());
  const mistTex = trT(makeSoftSpriteTex('#C8D8E2', 'rgba(72,96,112,0)'));
  const sparkTex = trT(makeSoftSpriteTex('#F4F1DD', 'rgba(232,188,121,0)'));

  // -------------------------------------------------------------------------
  // 1. Photographic Night Sky Dome with Crisp Crescent Moon & Milky Way
  //    (No ugly grey SphereGeometry disc eclipsed inside white bloom!)
  // -------------------------------------------------------------------------
  const moonDir = new THREE.Vector3(-0.18, 0.34, -0.92).normalize();
  const skyMat = trM(new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir },
      uParallel: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uParallel; uniform vec3 uMoonDir; varying vec3 vDir;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*n(p); p*=2.05; a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir);
        vec3 zenith = mix(vec3(0.014, 0.025, 0.044), vec3(0.04, 0.01, 0.02), uParallel);
        vec3 horizon = mix(vec3(0.068, 0.115, 0.138), vec3(0.20, 0.04, 0.07), uParallel);
        vec3 col = mix(horizon, zenith, smoothstep(-0.02, 0.56, d.y));
        // Subtle natural Milky Way dust lane
        float band = exp(-pow((d.x * 0.72 - d.y * 0.42 + d.z * 0.3), 2.0) * 14.0) * smoothstep(0.0, 0.35, d.y);
        float cloud = fbm(vec2(d.x * 4.5 + uTime * 0.004, d.y * 4.5 + d.z * 3.0));
        col += mix(vec3(0.08, 0.12, 0.16), vec3(0.20, 0.23, 0.26), cloud) * band * 0.48;
        // Thin cirrus wisps
        float cirrus = smoothstep(0.58, 0.88, fbm(d.xz / (abs(d.y) + 0.32) * 1.4 + vec2(uTime * 0.006, 0.0))) * smoothstep(0.04, 0.38, d.y);
        col += vec3(0.14, 0.19, 0.24) * cirrus * 0.22;

        // Crisp photographic pale-silver crescent moon rendered directly in sky shader!
        vec3 mDir = normalize(uMoonDir);
        vec3 mRight = normalize(cross(vec3(0.0, 1.0, 0.0), mDir));
        vec3 mUp = cross(mDir, mRight);
        vec2 mp = vec2(dot(d - mDir, mRight), dot(d - mDir, mUp));
        float mAng = max(dot(d, mDir), 0.0);
        // Atmospheric silver corona
        col += mix(vec3(0.68, 0.78, 0.86), vec3(0.88, 0.22, 0.26), uParallel) * (pow(mAng, 24.0) * 0.2 + pow(mAng, 180.0) * 0.36);
        // Crescent mask (outer disc minus offset shadow disc)
        float outerR = 0.042;
        float outerDisc = smoothstep(outerR + 0.003, outerR - 0.002, length(mp));
        float shadowDisc = smoothstep(0.036, 0.041, length(mp - vec2(-0.015, 0.013)));
        float crescent = outerDisc * shadowDisc * step(0.5, mAng);
        vec3 moonCol = mix(vec3(0.92, 0.95, 0.97), vec3(0.95, 0.32, 0.36), uParallel);
        col = mix(col, moonCol, crescent);
        col += (h(gl_FragCoord.xy) - 0.5) * 0.01;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  }));
  root.add(new THREE.Mesh(trG(new THREE.SphereGeometry(380, 48, 32)), skyMat));

  // Crisp pinpoint starfield
  const starN = quality === 'low' ? 1400 : 3000;
  const sPos = new Float32Array(starN * 3);
  const sCol = new Float32Array(starN * 3);
  for (let i = 0; i < starN; i++) {
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(Math.random() * 0.9 + 0.06);
    const r = 300 + Math.random() * 60;
    sPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    sPos[i * 3 + 1] = r * Math.cos(ph) + 8;
    sPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const br = 0.5 + Math.random() * 0.5;
    sCol[i * 3] = br * 0.94; sCol[i * 3 + 1] = br * 0.96; sCol[i * 3 + 2] = br;
  }
  const starGeo = trG(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  root.add(new THREE.Points(starGeo, trM(new THREE.PointsMaterial({ size: 0.9, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false, fog: false }))));

  // Crisp balanced night lighting (readable dark green pine needles, zero blowouts!)
  root.add(new THREE.HemisphereLight('#6E8EA2', '#182920', 0.96));
  const moonLight = new THREE.DirectionalLight('#C8D8E4', 1.45);
  moonLight.position.set(-48, 86, -120);
  if (quality === 'high' || quality === 'cinematic') {
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(quality === 'cinematic' ? 2048 : 1024, quality === 'cinematic' ? 2048 : 1024);
    moonLight.shadow.camera.left = -90; moonLight.shadow.camera.right = 90;
    moonLight.shadow.camera.top = 90; moonLight.shadow.camera.bottom = -90;
    moonLight.shadow.camera.near = 10; moonLight.shadow.camera.far = 280;
    moonLight.shadow.bias = -0.0006;
  }
  root.add(moonLight);

  const rimLight = new THREE.DirectionalLight('#4B6474', 0.18);
  rimLight.position.set(35, 28, 95);
  root.add(rimLight);

  // -------------------------------------------------------------------------
  // 3. Continuous Eroded FBM Valley Terrain — Matte Highland Moss & Damp Trail
  // -------------------------------------------------------------------------
  const segs = quality === 'low' ? 96 : quality === 'medium' ? 140 : 180;
  const terrGeo = trG(new THREE.PlaneGeometry(260, 260, segs, segs));
  terrGeo.rotateX(-Math.PI / 2);
  const tPos = terrGeo.attributes.position;
  const tCol = new Float32Array(tPos.count * 3);
  const cMoss = new THREE.Color('#233429');
  const cMud = new THREE.Color('#2D251E');
  const cRock = new THREE.Color('#343A3F');
  const cTmp = new THREE.Color();

  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i) - 18;
    const y = getTerrainHeight(x, z);
    tPos.setXYZ(i, x, y, z);
    const slope = getTerrainSlope(x, z);
    const trail = getTrailFactor(x, z);
    const rockMix = Math.max(0, Math.min(1, (slope - 0.34) * 2.5));
    cTmp.copy(cMoss).lerp(cMud, trail * 0.85).lerp(cRock, rockMix);
    if (y < WATER_LEVEL + 0.8) cTmp.lerp(cRock, 0.6);
    tCol[i * 3] = cTmp.r; tCol[i * 3 + 1] = cTmp.g; tCol[i * 3 + 2] = cTmp.b;
  }
  terrGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3));
  terrGeo.computeVertexNormals();

  const terrMat = trM(new THREE.MeshStandardMaterial({
    vertexColors: true,
    color: '#6E7F70',
    map: mossPBR.map,
    normalMap: mossPBR.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: mossPBR.roughnessMap,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.16,
  }));
  const terrain = new THREE.Mesh(terrGeo, terrMat);
  terrain.receiveShadow = true;
  root.add(terrain);

  // Subtle damp earth cycling track (roughness 0.88 so no chocolate plastic gloss!)
  const trailPts: THREE.Vector3[] = [];
  for (let z = 78; z >= 12; z -= 2) {
    const tx = getTrailCenterX(z);
    trailPts.push(new THREE.Vector3(tx, getTerrainHeight(tx, z) + 0.05, z));
  }
  const trailGeo = trG(new THREE.BufferGeometry());
  const trV: number[] = []; const trUV: number[] = []; const trI: number[] = [];
  trailPts.forEach((p, idx) => {
    const w = 1.9;
    trV.push(p.x - w, p.y, p.z, p.x + w, p.y, p.z);
    trUV.push(0, idx * 0.4, 1, idx * 0.4);
    if (idx < trailPts.length - 1) {
      const a = idx * 2;
      trI.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  });
  trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(trV, 3));
  trailGeo.setAttribute('uv', new THREE.Float32BufferAttribute(trUV, 2));
  trailGeo.setIndex(trI);
  trailGeo.computeVertexNormals();
  const mudMat = trM(new THREE.MeshStandardMaterial({
    color: '#75685C',
    map: mudPBR.map, normalMap: mudPBR.normalMap, roughnessMap: mudPBR.roughnessMap,
    roughness: 0.88, metalness: 0.02, envMapIntensity: 0.22,
    polygonOffset: true, polygonOffsetFactor: -1,
  }));
  const trailMesh = new THREE.Mesh(trailGeo, mudMat);
  trailMesh.receiveShadow = true;
  root.add(trailMesh);

  // -------------------------------------------------------------------------
  // 4. Reflective Mountain Fjord Lake & Icelandic Cliff Waterfall
  // -------------------------------------------------------------------------
  const waterMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir },
      uParallel: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; varying vec3 vWp;
      void main(){
        vec3 p = position;
        p.y += sin(p.x * 0.14 + uTime * 0.65) * 0.045 + cos(p.z * 0.18 - uTime * 0.55) * 0.035;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWp = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uParallel; uniform vec3 uMoonDir; varying vec3 vWp;
      float h(vec2 p){ return fract(sin(dot(p, vec2(41.1,289.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec2 uv = vWp.xz * 0.2;
        float n1 = n(uv + vec2(uTime * 0.06, uTime * 0.04));
        float n2 = n(uv * 2.5 - vec2(uTime * 0.05, -uTime * 0.08));
        vec3 normal = normalize(vec3((n1 - 0.5) * 0.14, 1.0, (n2 - 0.5) * 0.14));
        vec3 viewDir = normalize(cameraPosition - vWp);
        float fres = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);
        vec3 refl = reflect(-viewDir, normal);
        vec3 deep = mix(vec3(0.016, 0.034, 0.048), vec3(0.08, 0.015, 0.025), uParallel);
        vec3 skyRef = mix(vec3(0.22, 0.30, 0.36), vec3(0.42, 0.1, 0.14), uParallel);
        vec3 col = mix(deep, skyRef, fres * 0.68);
        col += vec3(0.84, 0.90, 0.93) * pow(max(dot(refl, normalize(uMoonDir)), 0.0), 96.0) * 0.42;
        gl_FragColor = vec4(col, 0.92);
      }
    `,
  }));
  const lake = new THREE.Mesh(trG(new THREE.PlaneGeometry(124, 124, 48, 48)), waterMat);
  lake.rotation.x = -Math.PI / 2; lake.position.set(-2, WATER_LEVEL, -34);
  root.add(lake);

  const waterfallMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uReverse: { value: 0 } },
    vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uReverse; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float dir = 1.0 - 2.0 * uReverse;
        float s1 = n(vec2(vUv.x * 8.0, vUv.y * 2.4 + uTime * 1.6 * dir));
        float s2 = n(vec2(vUv.x * 18.0 + 3.0, vUv.y * 5.0 + uTime * 2.8 * dir));
        float st = s1 * 0.6 + s2 * 0.4;
        float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
        float topBot = smoothstep(1.0, 0.9, vUv.y) * smoothstep(0.0, 0.14, vUv.y);
        vec3 col = mix(vec3(0.32, 0.44, 0.50), vec3(0.88, 0.94, 0.96), smoothstep(0.26, 0.84, st) + smoothstep(0.24, 0.0, vUv.y) * 0.55);
        gl_FragColor = vec4(col, (0.48 + st * 0.44) * edge * topBot);
      }
    `,
  }));
  // Waterfall cascading cleanly off the exposed cliff edge beside the Archive into fjord mist!
  const wf = new THREE.Mesh(trG(new THREE.PlaneGeometry(5.6, 11.4, 4, 8)), waterfallMat);
  wf.position.set(-22.2, 2.0, -33.6); wf.rotation.y = Math.PI * 0.44;
  root.add(wf);
  for (let m = 0; m < 8; m++) {
    const mist = new THREE.Sprite(trM(new THREE.SpriteMaterial({ map: mistTex, transparent: true, opacity: 0.2, depthWrite: false })));
    mist.position.set(-20.6 + (m - 3.5) * 1.5, WATER_LEVEL + 1.4 + (m % 2) * 0.8, -33.8 + (m % 3) * 1.1);
    mist.scale.set(10.5, 4.4, 1); root.add(mist);
  }

  // -------------------------------------------------------------------------
  // 5. Restrained Surreal Landmark: Distant Basalt Floating Massif + Silver Fall
  // -------------------------------------------------------------------------
  const massif = new THREE.Group();
  massif.position.set(14, 34, -158);
  const rockMat = trM(new THREE.MeshStandardMaterial({
    color: '#6B7278', map: rockPBR.map, normalMap: rockPBR.normalMap, normalScale: new THREE.Vector2(1.4, 1.4),
    roughnessMap: rockPBR.roughnessMap, roughness: 0.96, metalness: 0.02, envMapIntensity: 0.18,
  }));
  const massifGeo = trG(new THREE.CylinderGeometry(24, 15, 34, 28, 6));
  const mp = massifGeo.attributes.position;
  for (let i = 0; i < mp.count; i++) {
    const vx = mp.getX(i); const vy = mp.getY(i); const vz = mp.getZ(i);
    const jag = 1 + Math.sin(Math.atan2(vz, vx) * 5 + vy * 0.14) * 0.18 + Math.cos(vy * 0.32) * 0.1;
    mp.setXYZ(i, vx * jag, vy + (vy > 14 ? Math.sin(vx * 0.2) * 1.8 : 0), vz * jag * 0.65);
  }
  massifGeo.computeVertexNormals();
  massif.add(new THREE.Mesh(massifGeo, rockMat));
  const skyFall = new THREE.Mesh(trG(new THREE.PlaneGeometry(3.4, 52)), waterfallMat);
  skyFall.position.set(-2, -16, 15);
  massif.add(skyFall);
  root.add(massif);

  // -------------------------------------------------------------------------
  // 6. Photorealistic Dark Scots Pine Forest & Framing Ancient Oak
  // -------------------------------------------------------------------------
  const barkMat = trM(new THREE.MeshStandardMaterial({
    map: barkPBR.map, normalMap: barkPBR.normalMap, roughnessMap: barkPBR.roughnessMap,
    roughness: 0.98, metalness: 0.0, envMapIntensity: 0.14, color: '#463F38',
  }));
  const pineCardMat = trM(new THREE.MeshStandardMaterial({
    map: pineTex, alphaTest: 0.22, side: THREE.DoubleSide, roughness: 0.94, metalness: 0, envMapIntensity: 0.16, color: '#A4C4B2',
  }));
  const oakCardMat = trM(new THREE.MeshStandardMaterial({
    map: oakTex, alphaTest: 0.22, side: THREE.DoubleSide, roughness: 0.92, metalness: 0, envMapIntensity: 0.16, color: '#9EB8A6',
  }));
  const cardGeo = trG(new THREE.PlaneGeometry(3.8, 3.8));

  // Ancient Oak moved to left edge (-10.5, 8.5) framing the panoramic fjord vista!
  const oak = new THREE.Group();
  const oakY = getTerrainHeight(-10.5, 8.5);
  oak.position.set(-10.5, oakY - 0.15, 8.5);
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(0.28, 3.2, 0.22),
    new THREE.Vector3(-0.32, 6.8, -0.2), new THREE.Vector3(0.14, 9.8, 0.05),
  ]);
  oak.add(new THREE.Mesh(trG(createTaperedBranch(trunkCurve, 22, 1.35, 0.52, 12)), barkMat));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.2;
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.4, 1.4, Math.sin(a) * 0.4),
      new THREE.Vector3(Math.cos(a) * 2.1, 0.4, Math.sin(a) * 2.1),
      new THREE.Vector3(Math.cos(a) * 3.5, -0.25, Math.sin(a) * 3.5),
    ]);
    oak.add(new THREE.Mesh(trG(createTaperedBranch(rc, 8, 0.34, 0.08, 7)), barkMat));
    const bc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.2, 6.6, Math.sin(a) * 0.2),
      new THREE.Vector3(Math.cos(a) * 2.8, 8.6 + (i % 2) * 0.8, Math.sin(a) * 2.8),
      new THREE.Vector3(Math.cos(a) * 5.2, 10.6 + (i % 3) * 0.5, Math.sin(a) * 5.2),
    ]);
    oak.add(new THREE.Mesh(trG(createTaperedBranch(bc, 10, 0.34, 0.07, 7)), barkMat));
  }
  const oakLeaves = new THREE.InstancedMesh(cardGeo, oakCardMat, quality === 'low' ? 90 : 160);
  const dTmp = new THREE.Object3D();
  for (let i = 0; i < oakLeaves.count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.6) * 7.8;
    dTmp.position.set(Math.cos(a) * r, 8.6 + (Math.random() - 0.3) * 4.4, Math.sin(a) * r);
    dTmp.rotation.set((Math.random() - 0.5) * 1.4, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.9);
    const sc = 0.85 + Math.random() * 0.95; dTmp.scale.set(sc, sc, sc); dTmp.updateMatrix();
    oakLeaves.setMatrixAt(i, dTmp.matrix);
  }
  oakLeaves.instanceMatrix.needsUpdate = true;
  oak.add(oakLeaves);
  root.add(oak);

  // Dense Scots Pine Forest (keeps central overlook sightline z: 18 -> -60 WIDE OPEN!)
  const treeSpots: { x: number; y: number; z: number; h: number; rot: number }[] = [];
  const pushTree = (x: number, z: number, minH = 10, maxH = 18) => {
    const y = getTerrainHeight(x, z);
    if (y < WATER_LEVEL + 0.6) return;
    if (getTrailFactor(x, z) > 0.14) return;
    // Open amphitheater vista straight down onto the fjord lake!
    if (Math.abs(x) < 18 && z < 20 && z > -66) return;
    if (Math.hypot(x + 10.5, z - 8.5) < 8) return;
    if (Math.hypot(x + 34, z + 26) < 11) return;
    if (Math.hypot(x - 26, z + 22) < 10) return;
    if (Math.hypot(x + 8, z + 56) < 10) return;
    if (Math.hypot(x - 14, z + 94) < 14) return;
    treeSpots.push({ x, y: y - 0.25, z, h: minH + Math.random() * (maxH - minH), rot: Math.random() * Math.PI * 2 });
  };
  // Corridor framing the forest trail behind the overlook (z: 24..82)
  for (let z = 24; z <= 82; z += 4.2) {
    const cx = getTrailCenterX(z);
    [-1, 1].forEach((side) => {
      pushTree(cx + side * (4.4 + Math.random() * 2.6), z + (Math.random() - 0.5) * 2.2, 12, 20);
      pushTree(cx + side * (9.0 + Math.random() * 5.0), z + (Math.random() - 0.5) * 3.0, 14, 24);
    });
  }
  const slopeTrees = quality === 'low' ? 68 : quality === 'medium' ? 120 : 185;
  for (let i = 0; i < slopeTrees; i++) {
    pushTree((Math.random() - 0.5) * 165, -90 + Math.random() * 145, 9, 20);
  }

  const trunkGeo = trG(new THREE.CylinderGeometry(0.1, 0.34, 1.0, 7));
  trunkGeo.translate(0, 0.5, 0);
  const trunks = new THREE.InstancedMesh(trunkGeo, barkMat, treeSpots.length);
  const boughGeo = trG(new THREE.PlaneGeometry(3.9, 2.9));
  const boughsPerTree = quality === 'low' ? 10 : 16;
  const boughs = new THREE.InstancedMesh(boughGeo, pineCardMat, treeSpots.length * boughsPerTree);
  let bi = 0;
  treeSpots.forEach((sp, i) => {
    dTmp.position.set(sp.x, sp.y, sp.z);
    dTmp.rotation.set((Math.random() - 0.5) * 0.05, sp.rot, (Math.random() - 0.5) * 0.05);
    dTmp.scale.set(0.75 + Math.random() * 0.45, sp.h, 0.75 + Math.random() * 0.45);
    dTmp.updateMatrix();
    trunks.setMatrixAt(i, dTmp.matrix);
    for (let k = 0; k < boughsPerTree; k++) {
      const f = k / (boughsPerTree - 1);
      const y = sp.y + sp.h * (0.18 + f * 0.8);
      const sc = (1.85 - f * 1.15) * (sp.h / 13.5);
      dTmp.position.set(sp.x, y, sp.z);
      dTmp.rotation.set(0.3 - f * 0.14, sp.rot + k * 2.25, (Math.random() - 0.5) * 0.14);
      dTmp.scale.set(sc, sc * 0.96, sc);
      dTmp.updateMatrix();
      boughs.setMatrixAt(bi++, dTmp.matrix);
    }
  });
  trunks.count = treeSpots.length; trunks.instanceMatrix.needsUpdate = true; trunks.castShadow = quality !== 'low';
  boughs.count = bi; boughs.instanceMatrix.needsUpdate = true;
  root.add(trunks, boughs);

  // Matte weathered granite boulders — strictly cleared away from vista & all 5 landmarks!
  const rockGeo = trG(new THREE.SphereGeometry(1, 18, 14));
  const rp = rockGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const x = rp.getX(i); const y = rp.getY(i); const z = rp.getZ(i);
    const d = 1 + Math.sin(x * 3.1 + y * 2.2) * 0.2 + Math.cos(z * 2.8 - x) * 0.16;
    rp.setXYZ(i, x * d, y * d * 0.62, z * d);
  }
  rockGeo.computeVertexNormals();
  const boulderN = quality === 'low' ? 32 : 58;
  const boulders = new THREE.InstancedMesh(rockGeo, rockMat, boulderN);
  let rIdx = 0;
  for (let i = 0; i < boulderN * 2 && rIdx < boulderN; i++) {
    const alongTrail = rIdx < 18;
    const z = alongTrail ? 22 + Math.random() * 54 : -72 + Math.random() * 98;
    const x = alongTrail ? getTrailCenterX(z) + (Math.random() < 0.5 ? -1 : 1) * (3.6 + Math.random() * 3.2) : (Math.random() - 0.5) * 110;
    if (Math.abs(x) < 11 && z < 19 && z > -10) continue; // clear Overlook sightline!
    if (Math.hypot(x + 34, z + 26) < 12) continue;
    if (Math.hypot(x - 26, z + 22) < 11) continue;
    if (Math.hypot(x + 8, z + 56) < 11) continue;
    if (Math.hypot(x + 6, z + 49) < 8) continue;
    if (Math.hypot(x - 14, z + 94) < 12) continue;
    const y = getTerrainHeight(x, z);
    dTmp.position.set(x, y - 0.22, z);
    dTmp.rotation.set(Math.random(), Math.random() * 6.28, Math.random());
    const sc = 0.45 + Math.random() * (alongTrail ? 0.85 : 1.7);
    dTmp.scale.set(sc * 1.25, sc * 0.72, sc);
    dTmp.updateMatrix();
    boulders.setMatrixAt(rIdx++, dTmp.matrix);
  }
  boulders.count = rIdx; boulders.instanceMatrix.needsUpdate = true;
  root.add(boulders);

  // -------------------------------------------------------------------------
  // 7. Tapered 3-Blade Grass Tuft Clusters & Tiny Starlight Wildflowers
  // -------------------------------------------------------------------------
  const grassN = quality === 'low' ? 3200 : quality === 'medium' ? 6000 : 10500;
  const tuftGeo = trG(makeGrassTuftGeo());
  const grassMat = trM(new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uPlayerPos: { value: new THREE.Vector3() } },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform vec3 uPlayerPos; varying float vH;
      void main(){
        vH = uv.y;
        vec3 p = position;
        vec4 iw = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
        p.x += sin(uTime * 1.2 + iw.x * 0.4 + iw.z * 0.32) * 0.1 * uv.y * uv.y;
        float pd = length(iw.xz - uPlayerPos.xz);
        if (pd < 1.8) { vec2 dir = normalize(iw.xz - uPlayerPos.xz + 0.001); p.xz += dir * (1.0 - pd / 1.8) * 0.32 * uv.y; }
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vH;
      void main(){
        vec3 c = mix(vec3(0.025, 0.055, 0.038), vec3(0.11, 0.19, 0.13), vH);
        gl_FragColor = vec4(c, 1.0);
      }
    `,
  }));
  const grass = new THREE.InstancedMesh(tuftGeo, grassMat, grassN);
  let gi = 0;
  for (let i = 0; i < grassN; i++) {
    const along = i < grassN * 0.62;
    const z = along ? 8 + Math.random() * 72 : -62 + Math.random() * 90;
    const x = along ? getTrailCenterX(z) + (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.pow(Math.random(), 0.7) * 12) : (Math.random() - 0.5) * 90;
    const y = getTerrainHeight(x, z);
    if (y < WATER_LEVEL + 0.25 || getTrailFactor(x, z) > 0.65) continue;
    dTmp.position.set(x, y - 0.03, z);
    dTmp.rotation.set(0, Math.random() * Math.PI * 2, 0);
    const s = 0.7 + Math.random() * 0.8; dTmp.scale.set(s, s, s); dTmp.updateMatrix();
    grass.setMatrixAt(gi++, dTmp.matrix);
  }
  grass.count = gi; grass.instanceMatrix.needsUpdate = true;
  root.add(grass);

  // Tiny restrained wildflowers (1.4–4.2px starlight points)
  const flN = quality === 'low' ? 1200 : 2800;
  const flPos = new Float32Array(flN * 3);
  const flCol = new Float32Array(flN * 3);
  const flSeed = new Float32Array(flN);
  const pal = ['#F4F1DD', '#E8BC79', '#A8CFD8', '#DCE7ED'].map((h) => new THREE.Color(h));
  let fi = 0;
  for (let i = 0; i < flN; i++) {
    const along = i < flN * 0.7;
    const z = along ? 8 + Math.random() * 72 : -64 + Math.random() * 88;
    const x = along ? getTrailCenterX(z) + (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.pow(Math.random(), 0.8) * 10) : (Math.random() - 0.5) * 92;
    const y = getTerrainHeight(x, z);
    if (y < WATER_LEVEL + 0.3 || getTrailFactor(x, z) > 0.72) continue;
    flPos[fi * 3] = x; flPos[fi * 3 + 1] = y + 0.14 + Math.random() * 0.14; flPos[fi * 3 + 2] = z;
    const pc = pal[i % pal.length];
    flCol[fi * 3] = pc.r; flCol[fi * 3 + 1] = pc.g; flCol[fi * 3 + 2] = pc.b;
    flSeed[fi] = Math.random(); fi++;
  }
  const flGeo = trG(new THREE.BufferGeometry());
  flGeo.setAttribute('position', new THREE.BufferAttribute(flPos.subarray(0, fi * 3), 3));
  flGeo.setAttribute('aColor', new THREE.BufferAttribute(flCol.subarray(0, fi * 3), 3));
  flGeo.setAttribute('aSeed', new THREE.BufferAttribute(flSeed.subarray(0, fi), 1));
  const flowerMat = trM(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uAwaken: { value: 0.45 }, uWave: { value: 0 }, uParallel: { value: 0 } },
    vertexShader: /* glsl */ `
      uniform float uTime, uAwaken, uWave, uParallel; attribute vec3 aColor; attribute float aSeed; varying vec3 vC; varying float vG;
      void main(){
        vC = mix(aColor, vec3(0.88, 0.22, 0.3), uParallel * 0.85);
        float wd = abs(length(position.xz) - uWave * 110.0);
        float wave = exp(-wd * wd * 0.015) * step(0.01, uWave);
        vG = (0.35 + uAwaken * 0.65) * (0.65 + 0.35 * sin(uTime * 1.4 + aSeed * 18.0)) + wave * 0.9;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(24.0 / max(1.8, -mv.z), 1.4, 4.2);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vC; varying float vG;
      void main(){
        float r = length(gl_PointCoord - 0.5); if (r > 0.5) discard;
        float core = exp(-r * r * 28.0);
        gl_FragColor = vec4(vC * vG, core * 0.85);
      }
    `,
  }));
  root.add(new THREE.Points(flGeo, flowerMat));

  // Subtle low valley mist sheets hovering over fjord water
  const mistBanks: { sp: THREE.Sprite; bx: number; ph: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const sp = new THREE.Sprite(trM(new THREE.SpriteMaterial({ map: mistTex, transparent: true, opacity: 0.14 + Math.random() * 0.1, depthWrite: false })));
    const bx = (Math.random() - 0.5) * 110;
    sp.position.set(bx, WATER_LEVEL + 2.6 + Math.random() * 4.2, -20 - Math.random() * 90);
    sp.scale.set(44 + Math.random() * 34, 10 + Math.random() * 8, 1);
    root.add(sp); mistBanks.push({ sp, bx, ph: Math.random() * 6.28 });
  }

  const ffCount = quality === 'low' ? 40 : 80;
  const ffPos = new Float32Array(ffCount * 3);
  for (let i = 0; i < ffCount; i++) {
    const z = 8 + Math.random() * 68;
    ffPos[i * 3] = getTrailCenterX(z) + (Math.random() - 0.5) * 18;
    ffPos[i * 3 + 1] = getTerrainHeight(ffPos[i * 3], z) + 0.6 + Math.random() * 3.8;
    ffPos[i * 3 + 2] = z;
  }
  const ffGeo = trG(new THREE.BufferGeometry());
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const ffMat = trM(new THREE.PointsMaterial({ size: 0.22, map: sparkTex, color: '#E8BC79', transparent: true, opacity: 0.42, depthWrite: false, blending: THREE.AdditiveBlending }));
  root.add(new THREE.Points(ffGeo, ffMat));

  // -------------------------------------------------------------------------
  // 8. Crafted Grounded Architecture (ZERO neon planes or flat boxes!)
  // -------------------------------------------------------------------------
  const stoneMat = trM(new THREE.MeshStandardMaterial({
    map: stonePBR.map, normalMap: stonePBR.normalMap, roughnessMap: stonePBR.roughnessMap,
    roughness: 0.96, metalness: 0.02, envMapIntensity: 0.16, color: '#6E757A',
  }));
  const timberMat = trM(new THREE.MeshStandardMaterial({
    color: '#2A211B', map: barkPBR.map, roughness: 0.96, envMapIntensity: 0.14,
  }));
  const slateMat = trM(new THREE.MeshStandardMaterial({
    color: '#22282E', roughness: 0.92, metalness: 0.06, envMapIntensity: 0.2,
  }));
  const metalMat = trM(new THREE.MeshStandardMaterial({ color: '#1F2429', roughness: 0.45, metalness: 0.72 }));
  const lanternMat = trM(new THREE.MeshBasicMaterial({ color: '#E8BC79' }));

  const addLantern = (x: number, y: number, z: number, intensity = 2.6) => {
    const g = new THREE.Group(); g.position.set(x, y, z);
    g.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.16, 0.24, 0.16)), lanternMat));
    g.add(new THREE.Mesh(trG(new THREE.ConeGeometry(0.2, 0.12, 4)), metalMat).translateY(0.17));
    const l = new THREE.PointLight('#E8BC79', intensity, 16, 1.5); l.position.y = 0.2; g.add(l);
    root.add(g);
  };

  // (1) THE ORIGIN — Weathered Bench overlooking fjord lake
  const oy = getTerrainHeight(5.2, 9.2);
  const bench = new THREE.Group(); bench.position.set(5.2, oy, 9.2); bench.rotation.y = -0.28;
  bench.add(new THREE.Mesh(trG(new THREE.BoxGeometry(2.2, 0.1, 0.56)), timberMat).translateY(0.46));
  bench.add(new THREE.Mesh(trG(new THREE.BoxGeometry(2.2, 0.46, 0.09)), timberMat).translateY(0.78).translateZ(-0.24));
  [-0.9, 0.9].forEach((lx) => bench.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.12, 0.46, 0.48)), metalMat).translateX(lx).translateY(0.23)));
  root.add(bench);
  interactables.push({ id: 'origin-tree', label: 'Ancient Oak', prompt: 'Read the Creator Note', x: -8.6, y: oakY + 1.5, z: 9.2, radius: 5.5, type: 'origin-tree', active: true });
  interactables.push({ id: 'origin-bench', label: 'Overlook Bench', prompt: 'Sit & overlook the valley', x: 5.2, y: oy + 0.8, z: 9.2, radius: 4.0, type: 'origin-bench', active: true });

  // (2) THE ARCHIVE — Weathered Stone Cliff Observatory with Deep Recessed Arched Alcoves
  const ay = getTerrainHeight(-34, -26);
  const obs = new THREE.Group(); obs.position.set(-34, ay, -26); obs.rotation.y = Math.PI * 0.36;
  obs.add(new THREE.Mesh(trG(new THREE.BoxGeometry(16.6, 6.4, 4.6)), stoneMat).translateY(3.2));
  obs.add(new THREE.Mesh(trG(new THREE.BoxGeometry(17.8, 0.75, 5.4)), slateMat).translateY(6.65));
  obs.add(new THREE.Mesh(trG(new THREE.BoxGeometry(17.4, 0.45, 5.2)), stoneMat).translateY(0.22));
  const portalDefs = [
    { id: 'novawave', label: 'NovaWave', color: '#3B82F6', ox: -5.1 },
    { id: 'kairo', label: 'Kairo', color: '#3DE0A8', ox: -1.7 },
    { id: 'lowstack', label: 'Vexen Lowstack', color: '#8B5CF6', ox: 1.7 },
    { id: 'clashframe', label: 'CLASHFRAME', color: '#FF6B35', ox: 5.1 },
  ];
  const makePortalGlowTex = (hex: string) => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 192;
    const ctx = c.getContext('2d')!;
    const g = ctx.createLinearGradient(0, 192, 0, 0);
    g.addColorStop(0, hex + 'CC'); g.addColorStop(0.55, hex + '38'); g.addColorStop(1, '#080C10');
    ctx.fillStyle = '#070A0D'; ctx.fillRect(0, 0, 128, 192);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 192);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.needsUpdate = true; return trT(tx);
  };
  portalDefs.forEach((pd) => {
    // Deep recessed dark stone alcove + soft atmospheric inner gradient glow
    const alcove = new THREE.Mesh(trG(new THREE.BoxGeometry(2.3, 3.8, 0.3)), trM(new THREE.MeshBasicMaterial({ map: makePortalGlowTex(pd.color) })));
    alcove.position.set(pd.ox, 2.1, 2.22); obs.add(alcove);
    const arch = new THREE.Mesh(trG(new THREE.TorusGeometry(1.22, 0.22, 8, 22, Math.PI)), stoneMat);
    arch.position.set(pd.ox, 3.15, 2.34); obs.add(arch);
    [-1.22, 1.22].forEach((px) => {
      obs.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.42, 3.2, 0.42)), stoneMat).translateX(pd.ox + px).translateY(1.6).translateZ(2.34));
    });
    const pl = new THREE.PointLight(pd.color, 1.6, 8, 2);
    pl.position.set(pd.ox, 1.9, 3.1); obs.add(pl);
    const wp = new THREE.Vector3(pd.ox, 2.0, 3.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI * 0.36).add(obs.position);
    interactables.push({ id: `proj-${pd.id}`, label: pd.label, prompt: `Enter ${pd.label} Portal`, x: wp.x, y: wp.y, z: wp.z, radius: 4.0, type: 'project', payload: { projectId: pd.id }, active: true });
  });
  addLantern(-29.8, ay + 1.8, -22.2, 2.2);
  root.add(obs);

  // (3) THE WORKSHOP — Gable-Roofed Nordic Timber Cabin with Mullioned Warm Windows & Porch
  const wy = getTerrainHeight(26, -22);
  const cabin = new THREE.Group(); cabin.position.set(26, wy, -22); cabin.rotation.y = -0.62;
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(6.8, 3.5, 5.2)), timberMat).translateY(1.95));
  // Wooden front porch deck & support posts
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(7.0, 0.25, 2.0)), timberMat).translateY(0.15).translateZ(3.5));
  [-3.2, 3.2].forEach((px) => cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.18, 3.4, 0.18)), timberMat).translateX(px).translateY(1.85).translateZ(4.2)));
  // Pitched overhanging gable slate roof!
  const roofGeo = trG(new THREE.CylinderGeometry(0.01, 4.9, 6.2, 4, 1));
  roofGeo.rotateY(Math.PI / 4);
  const roofMesh = new THREE.Mesh(roofGeo, slateMat);
  roofMesh.scale.set(1.38, 0.44, 1.24);
  roofMesh.position.set(0, 4.85, 0.4);
  cabin.add(roofMesh);
  // Stone chimney rising beside ridge
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.9, 2.8, 0.9)), stoneMat).translateX(2.0).translateY(4.9).translateZ(-0.8));
  // Mullioned warm glowing cabin window + dark timber door
  const winGlow = new THREE.Mesh(trG(new THREE.PlaneGeometry(1.5, 1.0)), lanternMat);
  winGlow.position.set(1.25, 2.0, 2.63); cabin.add(winGlow);
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(1.56, 0.08, 0.08)), metalMat).translateX(1.25).translateY(2.0).translateZ(2.66));
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.08, 1.06, 0.08)), metalMat).translateX(1.25).translateY(2.0).translateZ(2.66));
  cabin.add(new THREE.Mesh(trG(new THREE.BoxGeometry(1.15, 2.2, 0.14)), metalMat).translateX(-1.1).translateY(1.3).translateZ(2.62));
  addLantern(23.5, wy + 1.85, -18.8, 4.4);
  root.add(cabin);
  interactables.push({ id: 'workshop-builder', label: 'Workshop Cabin', prompt: 'Open Dream Website Studio', x: 23.8, y: wy + 1.5, z: -19.2, radius: 5.5, type: 'workshop-builder', active: true });

  // (4) THE WISHING WELL — Stone Well, Shingled Roof & Clean Timber Lake Pier
  const wly = getTerrainHeight(-8, -56);
  const well = new THREE.Group(); well.position.set(-8, wly, -56);
  well.add(new THREE.Mesh(trG(new THREE.CylinderGeometry(1.65, 1.85, 1.15, 18)), stoneMat).translateY(0.58));
  const wRoof = new THREE.Mesh(trG(new THREE.ConeGeometry(2.55, 1.25, 6)), slateMat);
  wRoof.position.y = 3.55; well.add(wRoof);
  [-1.25, 1.25].forEach((px) => well.add(new THREE.Mesh(trG(new THREE.BoxGeometry(0.18, 2.5, 0.18)), timberMat).translateX(px).translateY(2.05)));
  well.add(new THREE.Mesh(trG(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 8)), metalMat).rotateZ(Math.PI / 2).translateY(2.2));
  addLantern(-8, wly + 2.35, -54.7, 2.8);
  // Wooden pier stretching cleanly across the fjord shoreline with timber pilings
  const pierGroup = new THREE.Group();
  pierGroup.position.set(-5.8, WATER_LEVEL + 0.35, -49.5); pierGroup.rotation.y = 0.2;
  pierGroup.add(new THREE.Mesh(trG(new THREE.BoxGeometry(2.6, 0.22, 11.8)), timberMat));
  [-1.1, 1.1].forEach((px) => [-4.8, -1.5, 1.8, 5.0].forEach((pz) => {
    pierGroup.add(new THREE.Mesh(trG(new THREE.CylinderGeometry(0.12, 0.13, 2.8, 8)), timberMat).translateX(px).translateY(-1.2).translateZ(pz));
  }));
  root.add(well, pierGroup);
  interactables.push({ id: 'wishing-well', label: 'The Wishing Well', prompt: 'Leave a wish & release lantern', x: -8, y: wly + 1.5, z: -56, radius: 5.5, type: 'wishing-well', active: true });

  // (5) THE UNKNOWN — Towering Weathered Megalith Archway with Stepped Plinth & Runes
  const uy = getTerrainHeight(14, -94);
  const gate = new THREE.Group(); gate.position.set(14, uy, -94);
  gate.add(new THREE.Mesh(trG(new THREE.BoxGeometry(11.6, 0.65, 3.8)), rockMat).translateY(0.32));
  gate.add(new THREE.Mesh(trG(new THREE.BoxGeometry(10.0, 0.55, 2.8)), stoneMat).translateY(0.9));
  [-3.6, 3.6].forEach((px) => gate.add(new THREE.Mesh(trG(new THREE.CylinderGeometry(0.95, 1.25, 8.8, 6)), rockMat).translateX(px).translateY(5.0)));
  gate.add(new THREE.Mesh(trG(new THREE.BoxGeometry(10.6, 1.45, 2.1)), stoneMat).translateY(9.5));
  const gateSockets: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const sk = new THREE.Mesh(trG(new THREE.OctahedronGeometry(0.28, 0)), trM(new THREE.MeshBasicMaterial({ color: '#394650' })));
    sk.position.set((i - 2) * 1.45, 9.5, 1.12); gate.add(sk); gateSockets.push(sk);
  }
  root.add(gate);
  interactables.push({ id: 'unknown-door', label: 'The Unknown Gate', prompt: 'Inspect the 5-Fragment Seal', x: 14, y: uy + 1.8, z: -91.5, radius: 5.8, type: 'unknown-door', active: true });

  // Restrained golden-white fragment motes resting at the 5 geographic sites
  const fragMeshes = new Map<string, THREE.Mesh>();
  V5_FRAGMENTS.forEach((f) => {
    const fy = getTerrainHeight(f.x, f.z) + 1.2;
    const shard = new THREE.Mesh(trG(new THREE.OctahedronGeometry(0.22, 0)), trM(new THREE.MeshStandardMaterial({ color: '#F4F1DD', emissive: '#E8BC79', emissiveIntensity: 0.72, roughness: 0.25 })));
    shard.position.set(f.x, fy, f.z); root.add(shard);
    fragMeshes.set(f.id, shard);
    interactables.push({ id: f.id, label: f.name, prompt: `Gather ${f.name}`, x: f.x, y: fy, z: f.z, radius: 3.4, type: 'fragment', payload: { fragmentId: f.id }, active: true });
  });

  const setFragmentCollected = (fragId: string) => {
    const m = fragMeshes.get(fragId);
    if (m) m.visible = false;
    const inter = interactables.find((x) => x.id === fragId);
    if (inter) inter.active = false;
  };

  const benchWorldPos = new THREE.Vector3(5.2, oy, 9.2);
  const colliders = [
    { x: -10.5, z: 8.5, radius: 1.4, minY: oakY - 2, maxY: oakY + 12 },
    { x: -34, z: -26, radius: 4.5, minY: ay - 2, maxY: ay + 7 },
    { x: 26, z: -22, radius: 3.5, minY: wy - 2, maxY: wy + 5 },
    { x: -8, z: -56, radius: 1.85, minY: wly - 2, maxY: wly + 4 },
  ];

  const setAwakeningProgress = (p: number) => {
    flowerMat.uniforms.uAwaken.value = p;
    ffMat.opacity = 0.2 + p * 0.52;
  };
  const setParallelMode = (other: boolean) => {
    skyMat.uniforms.uParallel.value = other ? 1 : 0;
    waterMat.uniforms.uParallel.value = other ? 1 : 0;
    flowerMat.uniforms.uParallel.value = other ? 1 : 0;
    waterfallMat.uniforms.uReverse.value = other ? 1 : 0;
  };
  const setUnknownRestoration = (count: number) => {
    gateSockets.forEach((s, i) => {
      (s.material as THREE.MeshBasicMaterial).color.set(i < count ? '#E8BC79' : '#394650');
    });
  };
  const setFlowerWave = (p: number) => { flowerMat.uniforms.uWave.value = p; };

  const update = (t: number, _dt: number, playerPos: THREE.Vector3) => {
    skyMat.uniforms.uTime.value = t;
    waterMat.uniforms.uTime.value = t;
    waterfallMat.uniforms.uTime.value = t;
    flowerMat.uniforms.uTime.value = t;
    grassMat.uniforms.uTime.value = t;
    grassMat.uniforms.uPlayerPos.value.copy(playerPos);
    mistBanks.forEach((m) => { m.sp.position.x = m.bx + Math.sin(t * 0.06 + m.ph) * 8; });
    fragMeshes.forEach((m, id) => {
      if (!m.visible) return;
      m.rotation.y = t * 0.85 + id.length;
      m.position.y += Math.sin(t * 1.6 + id.length) * 0.0014;
    });
  };

  const dispose = () => {
    envRT?.dispose();
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texs.forEach((t) => t.dispose());
  };

  return { root, interactables, waterMat, waterfallMat, flowerMat, grassMat, skyMat, setAwakeningProgress, setParallelMode, setUnknownRestoration, setFlowerWave, setFragmentCollected, benchWorldPos, colliders, update, dispose };
}
