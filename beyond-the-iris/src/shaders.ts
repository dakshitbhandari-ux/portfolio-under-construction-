import * as THREE from 'three';

/**
 * Custom GLSL Shaders & Procedural PBR Textures for Beyond the Iris V2.5
 * Art Direction: Luminous Magical Realism (bridging Hero emerald -> Video sparkle -> Midnight forest)
 */

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function buildNormalFromHeight(heightData: Float32Array, w: number, h: number, strength: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const at = (x: number, y: number) => heightData[((y + h) % h) * w + ((x + w) % w)];

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const invLen = 1 / Math.hypot(dx, dy, 1);
      const idx = (y * w + x) * 4;
      d[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Vertically-fibrous organic tree bark (NO horizontal zebra ripples!)
 */
export function createBarkTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // TubeGeometry maps U along trunk LENGTH and V around CIRCUMFERENCE:
      // stretch ridges along U (constant across x) so bark runs VERTICALLY up the tree!
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const fiber =
        Math.sin(v * 18 + Math.sin(u * 2) * 0.65) * 0.36 +
        Math.sin(v * 37 - Math.cos(u * 3 + v) * 0.45) * 0.22 +
        Math.cos(v * 9 + u) * 0.14 +
        (Math.random() - 0.5) * 0.14;
      const h = Math.max(0, Math.min(1, 0.5 + fiber * 0.52));
      heights[y * size + x] = h;
      const moss = Math.max(0, Math.sin(v * 3.0 + Math.cos(u * 2.0)) * 0.5 - 0.15);
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(48 + h * 44 - moss * 14);
      imgD.data[idx + 1] = Math.round(52 + h * 46 + moss * 34);
      imgD.data[idx + 2] = Math.round(46 + h * 40 + moss * 18);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(212 + (1 - h) * 38);
      imgR.data[idx] = rv;
      imgR.data[idx + 1] = rv;
      imgR.data[idx + 2] = rv;
      imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0);
  rCtx.putImageData(imgR, 0, 0);

  const map = new THREE.CanvasTexture(cDiff);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 2);

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 2);

  const normalMap = buildNormalFromHeight(heights, size, size, 3.2);
  normalMap.repeat.set(3, 2);
  return { map, normalMap, roughnessMap };
}

/**
 * Matte mottled ashlar slate stone (ZERO horizontal stripes for Gate/Well/Sanctuary dais)
 */
export function createStoneTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas'); cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!; const imgD = ctx.createImageData(size, size);
  const cRough = document.createElement('canvas'); cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!; const imgR = rCtx.createImageData(size, size);
  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const row = Math.floor(y / 64);
      const bx = (x + (row % 2) * 64) % 128;
      const by = y % 64;
      const mortar = bx < 3 || by < 3 ? 0.15 : 0;
      const grain =
        Math.sin(x * 0.11 + Math.cos(y * 0.09) * 1.4) * 0.16 +
        Math.cos(y * 0.17 - x * 0.07) * 0.12 +
        (Math.random() - 0.5) * 0.1;
      const h = Math.max(0, Math.min(1, 0.56 + grain - mortar));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(52 + h * 42);
      imgD.data[idx + 1] = Math.round(62 + h * 48);
      imgD.data[idx + 2] = Math.round(72 + h * 54);
      imgD.data[idx + 3] = 255;
      const rv = Math.round(215 + (1 - h) * 38);
      imgR.data[idx] = imgR.data[idx + 1] = imgR.data[idx + 2] = rv; imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0); rCtx.putImageData(imgR, 0, 0);
  const map = new THREE.CanvasTexture(cDiff); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2);
  const roughnessMap = new THREE.CanvasTexture(cRough); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(2, 2);
  const normalMap = buildNormalFromHeight(heights, size, size, 1.4); normalMap.repeat.set(2, 2);
  return { map, normalMap, roughnessMap };
}

/**
 * Balanced organic volcanic basalt rock (no harsh repeating strata stripes)
 */
export function createRockTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const strata =
        Math.sin(u * 3 + Math.cos(v * 4)) * 0.24 +
        Math.cos(v * 5 - Math.sin(u * 3)) * 0.22 +
        Math.sin(u * 11 + v * 9) * 0.1 +
        (Math.random() - 0.5) * 0.12;
      const h = Math.max(0, Math.min(1, 0.52 + strata * 0.45));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(42 + h * 40);
      imgD.data[idx + 1] = Math.round(52 + h * 46);
      imgD.data[idx + 2] = Math.round(62 + h * 50);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(220 + (1 - h) * 32);
      imgR.data[idx] = rv;
      imgR.data[idx + 1] = rv;
      imgR.data[idx + 2] = rv;
      imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0);
  rCtx.putImageData(imgR, 0, 0);

  const map = new THREE.CanvasTexture(cDiff);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  const normalMap = buildNormalFromHeight(heights, size, size, 2.2);
  normalMap.repeat.set(2, 2);
  return { map, normalMap, roughnessMap };
}

/**
 * Rich mossy dark-emerald forest soil (matte, zero grey sheen)
 */
export function createGroundTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const moss =
        Math.sin(u * 4 + Math.cos(v * 3)) * 0.3 +
        Math.cos(v * 7 - Math.sin(u * 5)) * 0.22 +
        (Math.random() - 0.5) * 0.24;
      const h = Math.max(0, Math.min(1, 0.5 + moss * 0.52));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(14 + h * 26);
      imgD.data[idx + 1] = Math.round(36 + h * 54);
      imgD.data[idx + 2] = Math.round(30 + h * 38);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(234 + (1 - h) * 20);
      imgR.data[idx] = rv;
      imgR.data[idx + 1] = rv;
      imgR.data[idx + 2] = rv;
      imgR.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgD, 0, 0);
  rCtx.putImageData(imgR, 0, 0);

  const map = new THREE.CanvasTexture(cDiff);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(6, 6);

  const normalMap = buildNormalFromHeight(heights, size, size, 1.4);
  normalMap.repeat.set(6, 6);
  return { map, normalMap, roughnessMap };
}

/**
 * Alpha-tested organic leaf-spray cluster for lush canopies (NO cracked icospheres!)
 */
export function createFoliageSprayTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Draw dense radiating soft emerald/jade oval leaves fanning from center
  const count = 42;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 16 + Math.random() * 76;
    const cx = 128 + Math.cos(a) * dist;
    const cy = 128 + Math.sin(a) * dist;
    const rx = 24 + Math.random() * 20;
    const ry = 12 + Math.random() * 11;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a + (Math.random() - 0.5) * 0.4);
    const shade = i % 4 === 0 ? '#3E8F78' : i % 3 === 0 ? '#246652' : '#134234';
    ctx.fillStyle = shade;
    ctx.globalAlpha = 0.85 + Math.random() * 0.15;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Gossamer iridescent veined butterfly wing alpha texture
 */
export function createButterflyWingTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);

  const g = ctx.createLinearGradient(0, 64, 128, 24);
  g.addColorStop(0, 'rgba(255, 230, 163, 0.96)');
  g.addColorStop(0.5, 'rgba(120, 220, 232, 0.88)');
  g.addColorStop(1, 'rgba(61, 224, 168, 0.65)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(10, 66);
  ctx.bezierCurveTo(22, 16, 108, 6, 118, 42);
  ctx.bezierCurveTo(124, 62, 74, 70, 56, 72);
  ctx.bezierCurveTo(96, 86, 84, 122, 42, 108);
  ctx.bezierCurveTo(18, 98, 12, 82, 10, 66);
  ctx.fill();

  ctx.strokeStyle = 'rgba(228, 245, 255, 0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(12, 66); ctx.quadraticCurveTo(64, 34, 108, 40);
  ctx.moveTo(14, 68); ctx.quadraticCurveTo(56, 56, 94, 58);
  ctx.moveTo(16, 70); ctx.quadraticCurveTo(46, 88, 66, 102);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Crisp syntax-highlighted code monitor texture (zero placeholder horizontal bars!)
 */
export function createCodeTexture(variant: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#070E18';
  ctx.fillRect(0, 0, 640, 400);

  // Subtle top bar + file tab
  ctx.fillStyle = '#0D1726';
  ctx.fillRect(0, 0, 640, 38);
  const files = ['DreamWorld.ts', 'irisShader.glsl', 'PortalRig.tsx'];
  ctx.fillStyle = '#3DE0A8';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText(`●  ${files[variant % 3]}`, 20, 24);

  const snippets = [
    [
      ['const ', '#8885C9', 'world = ', '#E4F5FF', 'new ', '#8885C9', 'DreamWorld({', '#FFE6A3'],
      ['  palette: ', '#78DCE8', "'midnight-emerald',", '#3DE0A8'],
      ['  ibl: ', '#78DCE8', 'pmrem.fromScene(twilight),', '#E4F5FF'],
      ['  flowers: ', '#78DCE8', '3200, ', '#FFE6A3', 'reactive: ', '#78DCE8', 'true', '#3DE0A8'],
      ['});', '#FFE6A3'],
      ['', ''],
      ['world.on(', '#E4F5FF', "'fragment:all', ", '#3DE0A8', '() => {', '#FFE6A3'],
      ['  skyEye.awaken();', '#78DCE8'],
      ['  camera.pullBackToIris();', '#E4F5FF'],
      ['});', '#FFE6A3'],
    ],
    [
      ['uniform float ', '#8885C9', 'uTime, uAscend;', '#E4F5FF'],
      ['uniform vec3 ', '#8885C9', 'uPlayerPos;', '#E4F5FF'],
      ['varying float ', '#8885C9', 'vGlow;', '#78DCE8'],
      ['', ''],
      ['void ', '#8885C9', 'main() {', '#FFE6A3'],
      ['  float d = ', '#E4F5FF', 'length(wp.xz - uPlayerPos.xz);', '#78DCE8'],
      ['  float bloom = ', '#E4F5FF', 'smoothstep(5.5, 0.9, d);', '#3DE0A8'],
      ['  wp.y += ', '#E4F5FF', 'uAscend * (18.0 + aSeed * 32.0);', '#FFE6A3'],
      ['  gl_FragColor = ', '#E4F5FF', 'vec4(col * vGlow, alpha);', '#78DCE8'],
      ['}', '#FFE6A3'],
    ],
    [
      ['export function ', '#8885C9', 'IrisPortal() {', '#FFE6A3'],
      ['  const ', '#8885C9', 'pupil = usePupilTracking({', '#E4F5FF'],
      ['    blinkInterval: ', '#78DCE8', '[4000, 9000],', '#3DE0A8'],
      ['    reflectForest: ', '#78DCE8', 'true', '#3DE0A8'],
      ['  });', '#E4F5FF'],
      ['', ''],
      ['  return ', '#8885C9', '<canvas className="iris" />', '#78DCE8'],
      ['}', '#FFE6A3'],
    ],
  ];

  ctx.font = '500 18px "JetBrains Mono", monospace';
  const lines = snippets[variant % 3];
  lines.forEach((tokens, li) => {
    let x = 28;
    const y = 84 + li * 30;
    ctx.fillStyle = 'rgba(228,245,255,0.22)';
    ctx.fillText(String(li + 1).padStart(2, ' '), 8, y);
    x = 46;
    for (let t = 0; t < tokens.length; t += 2) {
      const txt = tokens[t];
      const col = tokens[t + 1] || '#E4F5FF';
      ctx.fillStyle = col;
      ctx.fillText(txt, x, y);
      x += ctx.measureText(txt).width;
    }
  });

  ctx.strokeStyle = 'rgba(61, 224, 168, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 636, 396);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Simple luminous twilight environment scene for PMREM PBR reflections
 */
export function buildTwilightEnvScene(): THREE.Scene {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#0E1E2C');
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(20, 16, 12),
    new THREE.MeshBasicMaterial({ color: '#1B3A4A', side: THREE.BackSide })
  );
  s.add(dome);
  const skyPanel = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshBasicMaterial({ color: '#8ED1EC', side: THREE.DoubleSide }));
  skyPanel.position.set(0, 11, -8);
  skyPanel.rotation.x = Math.PI * 0.4;
  s.add(skyPanel);
  const jadeBounce = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshBasicMaterial({ color: '#1B5E4B', side: THREE.DoubleSide }));
  jadeBounce.position.set(0, -10, 0);
  jadeBounce.rotation.x = -Math.PI * 0.5;
  s.add(jadeBounce);
  const goldAccent = new THREE.Mesh(new THREE.SphereGeometry(3.2, 8, 8), new THREE.MeshBasicMaterial({ color: '#FFE6A3' }));
  goldAccent.position.set(10, 4, 8);
  s.add(goldAccent);
  return s;
}

export function createDreamSkyMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeepSpace: { value: new THREE.Color('#040912') },
      uMidnight: { value: new THREE.Color('#0E2038') },
      uEmerald: { value: new THREE.Color('#1B5644') },
      uMoonlight: { value: new THREE.Color('#E4F5FF') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uJade: { value: new THREE.Color('#3DE0A8') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uMoonDir;
      uniform vec3 uDeepSpace;
      uniform vec3 uMidnight;
      uniform vec3 uEmerald;
      uniform vec3 uMoonlight;
      uniform vec3 uCyan;
      uniform vec3 uJade;
      uniform vec3 uGold;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vWorldDir;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5; mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        vec3 col = mix(uDeepSpace, uMidnight, smoothstep(0.06, 0.52, h));
        col = mix(col, uDeepSpace * 0.8, smoothstep(0.66, 1.0, h));

        // Layered emerald-teal twilight horizon haze bridging the Hero green eye!
        float horizon = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        col += mix(uEmerald, uMidnight * 1.4, 0.35) * horizon * 0.65;

        // Soft drifting nebula veil (jade + cyan + moonlight)
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.42);
        float n1 = fbm(uvSky * 1.4 + vec2(uTime * 0.008, -uTime * 0.005));
        float n2 = fbm(uvSky * 2.5 - vec2(uTime * 0.006, uTime * 0.01));
        float veil = smoothstep(0.42, 0.88, n1) * smoothstep(0.03, 0.44, dir.y) * smoothstep(0.92, 0.3, dir.y);
        col += mix(uJade * 0.55, uCyan * 0.72, n2) * veil * (0.2 + uFragmentRatio * 0.14);

        // Moonlight & warm gold corona
        float md = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(md, 14.0) * (0.26 + uFragmentRatio * 0.16);
        col += uCyan * pow(md, 4.8) * 0.12;
        col += uGold * pow(md, 20.0) * (0.06 + uFragmentRatio * 0.12);

        // Subtle film dither to kill dark gradient banding
        col += (hash(gl_FragCoord.xy) - 0.5) * 0.012;

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.85), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createCrescentPlanetMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    fog: false,
    uniforms: {
      uLightDir: { value: new THREE.Vector3(0.66, 0.34, 0.66).normalize() },
      uLitColor: { value: new THREE.Color('#E4F5FF') },
      uAtmoColor: { value: new THREE.Color('#78DCE8') },
      uGoldTint: { value: new THREE.Color('#FFE6A3') },
      uFragmentRatio: { value: 0 },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal; varying vec3 vViewPos; varying vec2 vUv;
      void main() {
        vUv = uv; vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir, uLitColor, uAtmoColor, uGoldTint;
      uniform float uFragmentRatio, uDesaturate;
      varying vec3 vNormal, vViewPos; varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal); vec3 v = normalize(vViewPos); vec3 l = normalize(uLightDir);
        float crescent = smoothstep(-0.1, 0.56, dot(n, l));
        float bands = sin(vUv.y * 38.0 + sin(vUv.x * 8.0) * 1.4) * 0.08 + 0.92;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.2);
        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.4) * bands;
        vec3 col = mix(vec3(0.03, 0.06, 0.12), lit, crescent) + uAtmoColor * rim * (0.42 + crescent * 0.45);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(crescent * 0.94 + rim * 0.65 + 0.12, 0.0, 0.96));
      }
    `,
  });
}

export function createGodRayMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#B5EFE8') },
      uOpacity: { value: 0.065 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uOpacity; uniform vec3 uColor; varying vec2 vUv;
      void main() {
        float sideFade = pow(sin(vUv.x * 3.14159), 1.8);
        float vertFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
        float shimmer = 0.78 + 0.22 * sin(uTime * 0.6 + vUv.x * 6.0);
        gl_FragColor = vec4(uColor, sideFade * vertFade * shimmer * uOpacity);
      }
    `,
  });
}

export function createIrisVortexMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float a = atan(p.y, p.x);
        // Organic FBM iris fibers (zero uniform toothpaste-wheel spokes, zero hard backing disc!)
        float n1 = noise(vec2(a * 6.5, r * 4.2 - uTime * 0.25));
        float n2 = noise(vec2(a * 14.0 + 3.1, r * 9.0 + uTime * 0.18));
        float fibers = 0.45 + 0.55 * (n1 * 0.65 + n2 * 0.35);
        float irisBand = smoothstep(0.18, 0.38, r) * smoothstep(0.95, 0.42, r);
        float innerRim = exp(-pow((r - 0.32) * 8.0, 2.0)) * 0.65;
        vec3 col = mix(vec3(0.08, 0.42, 0.34), vec3(0.24, 0.88, 0.66), fibers);
        col = mix(col, vec3(0.47, 0.86, 0.91), smoothstep(0.55, 0.88, n1) * 0.6);
        col += vec3(1.0, 0.9, 0.64) * innerRim;
        col *= irisBand * 1.15 + innerRim * 0.6;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        float alpha = clamp((irisBand * fibers + innerRim * 0.5) * smoothstep(1.0, 0.62, r), 0.0, 0.88);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createSplashPoolMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform vec3 uCyan, uMoon; varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;
        float ring = 0.5 + 0.5 * sin(r * 22.0 - uTime * 3.2);
        float edge = smoothstep(1.0, 0.28, r);
        vec3 col = mix(vec3(0.05, 0.16, 0.22), uCyan, ring * 0.45 * edge);
        col = mix(col, uMoon, smoothstep(0.45, 0.0, r) * 0.42);
        gl_FragColor = vec4(col, edge * 0.82);
      }
    `,
  });
}

export function createOceanMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  const ripples = [
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
    new THREE.Vector4(0, 0, -100, 0),
  ];
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeep: { value: new THREE.Color('#040A14') },
      uShallow: { value: new THREE.Color('#0D2733') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uRipples: { value: ripples },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; varying vec3 vWorldPos; varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 0.65) * cos(p.z * 0.048 + uTime * 0.52) * 0.24;
        float w2 = sin((p.x + p.z) * 0.095 - uTime * 0.85) * 0.14;
        p.y += w1 + w2; vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate;
      uniform vec3 uMoonDir, uDeep, uShallow, uCyan, uMoon, uGold;
      uniform vec4 uRipples[4];
      varying vec3 vWorldPos; varying float vWave;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 uv = vWorldPos.xz * 0.068;
        float n1 = noise(uv + vec2(uTime * 0.055, uTime * 0.035));
        float n2 = noise(uv * 2.3 - vec2(uTime * 0.075, -uTime * 0.045));
        float caustic = smoothstep(0.68, 0.96, n1 * 0.55 + n2 * 0.45);
        float rippleSum = 0.0;
        for (int i = 0; i < 4; i++) {
          float age = uTime - uRipples[i].z;
          if (age > 0.0 && age < 4.5 && uRipples[i].w > 0.01) {
            float d = length(vWorldPos.xz - uRipples[i].xy);
            rippleSum += sin((d - age * 8.5) * 2.4) * exp(-pow(d - age * 8.5, 2.0) * 0.045) * (1.0 - age / 4.5) * uRipples[i].w;
          }
        }
        vec3 normal = normalize(vec3((n1 - 0.5) * 0.2 + vWave * 0.12 + rippleSum * 0.35, 1.0, (n2 - 0.5) * 0.2 + rippleSum * 0.35));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);
        vec3 reflDir = reflect(-viewDir, normal);
        vec3 col = mix(uDeep, uShallow, 0.4 + fresnel * 0.5);
        col = mix(col, uCyan * 0.5, fresnel * 0.36);
        col += uCyan * (caustic * 0.16 + abs(rippleSum) * 0.45);
        col += uMoon * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 9.0) * 0.2;
        col += mix(uMoon, uGold, 0.28) * pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 54.0) * 1.15;
        float fog = smoothstep(85.0, 290.0, length(vWorldPos.xz - cameraPosition.xz));
        col = mix(col, vec3(0.05, 0.11, 0.17), fog);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 0.94);
      }
    `,
    transparent: true,
  });
}

export function createGrassMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 0, 0) },
      uBaseColor: { value: new THREE.Color('#0B1E18') },
      uMidColor: { value: new THREE.Color('#1B5241') },
      uTipColor: { value: new THREE.Color('#479480') },
      uMoonTip: { value: new THREE.Color('#9CDCC8') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime; uniform vec3 uPlayerPos;
      varying float vH, vSeed, vProx;
      attribute float aSeed;
      void main() {
        vH = uv.y; vSeed = aSeed;
        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float bend = pow(uv.y, 1.55);
        pos.x += (sin(uTime * 1.45 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28) * 0.17 + cos(uTime * 0.62 + instWorld.z * 0.18) * 0.08) * bend;
        pos.z += cos(uTime * 1.2 + instWorld.x * 0.34) * 0.1 * bend;
        // Organic outward natural curve on blade tip
        pos.x += (aSeed - 0.5) * 0.14 * uv.y * uv.y;
        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        vProx = smoothstep(4.2, 0.6, pd) * step(abs(instWorld.y - uPlayerPos.y), 2.5);
        if (pd < 2.25 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 2.25) * bend * 0.72;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push; pos.z += dir.y * push; pos.y -= push * 0.25;
        }
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor, uMidColor, uTipColor, uMoonTip; uniform float uDesaturate;
      varying float vH, vSeed, vProx;
      void main() {
        vec3 tip = mix(uTipColor, uMoonTip, step(0.62, vSeed) * 0.65);
        vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.0, 0.55, vH));
        col = mix(col, tip, smoothstep(0.55, 1.0, vH));
        col += tip * pow(vH, 3.0) * (0.1 + vProx * 0.24);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createFlowerMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPlayerPos: { value: new THREE.Vector3(0, 0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uMaxPx: { value: window.innerWidth <= 640 ? 11.0 : 15.0 },
      uDesaturate: { value: 0 },
      uCollapse: { value: 0 },
      uAscend: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime, uPixelRatio, uMaxPx, uCollapse, uAscend;
      uniform vec3 uPlayerPos;
      attribute vec3 aColor; attribute float aSeed, aSize;
      varying vec3 vColor; varying float vGlow;
      void main() {
        vColor = aColor;
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(5.2, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.58 + 0.42 * sin(uTime * 1.9 + aSeed * 23.0);
        vGlow = 0.42 + twinkle * 0.44 + stepGlow * 1.05 + uAscend * 0.85;
        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025 + uAscend * uAscend * (14.0 + aSeed * 38.0);
        wp = mix(wp, vec3(0.0, 12.0, -45.0), uCollapse * uCollapse);
        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.6, -mv.z);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.4) * 115.0 * uPixelRatio) / dist, 1.8, uMaxPx);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uDesaturate; varying vec3 vColor; varying float vGlow;
      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        float core = exp(-r * r * 42.0);
        float halo = exp(-r * r * 10.5) * 0.42;
        vec3 col = mix(vColor, vec3(1.0), core * 0.5) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, clamp(core + halo, 0.0, 1.0) * 0.88);
      }
    `,
  });
}

export function createWaterfallMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
      uDeep: { value: new THREE.Color('#0E2534') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uDesaturate; uniform vec3 uCyan, uMoon, uDeep; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec2 s1 = vec2(vUv.x * 8.0, vUv.y * 2.5 + uTime * 1.25);
        vec2 s2 = vec2(vUv.x * 15.0 + 2.1, vUv.y * 4.2 + uTime * 2.0);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.84, 1.0, vUv.y);
        float foamBot = smoothstep(0.28, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
        vec3 col = mix(uDeep, uCyan * 0.85, smoothstep(0.2, 0.84, streak));
        col = mix(col, uMoon * 0.9, clamp(foamTop * 0.7 + foamBot * 0.52 + pow(streak, 2.8) * 0.24, 0.0, 0.86));
        float alpha = (0.34 + streak * 0.32 + foamTop * 0.22) * edgeFade * (1.0 - foamBot * 0.62);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createGlowSpriteTexture(innerColor = '#E4F5FF', outerColor = 'rgba(120,220,232,0)'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.26, innerColor + 'AA');
  g.addColorStop(0.58, outerColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
