import * as THREE from 'three';

/**
 * Custom GLSL Shaders & Procedural PBR Textures for Beyond the Iris V2
 * Art Direction: Cinematic Magical Realism
 *   Deep Space      #030609
 *   Midnight Blue   #080F21
 *   Forest Emerald  #123B2D
 *   Moonlight       #E4F5FF
 *   Starlight Gold  #FFE6A3
 *   Celestial Cyan  #78DCE8
 *   Dream Lavender  #8885C9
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
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function createBarkTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = size;
  cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const ridge =
        Math.sin(u * 14 + Math.sin(v * 2) * 1.4) * 0.45 +
        Math.sin(u * 29 - Math.cos(v * 3) * 0.9) * 0.25 +
        Math.sin(v * 7 + u * 5) * 0.12 +
        (Math.random() - 0.5) * 0.18;
      const h = Math.max(0, Math.min(1, 0.5 + ridge * 0.5));
      heights[y * size + x] = h;
      const moss = Math.max(0, Math.sin(u * 3 + v * 2.1) * Math.cos(v * 4 - u) - 0.35);
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(30 + h * 36 - moss * 12);
      imgD.data[idx + 1] = Math.round(34 + h * 42 + moss * 34);
      imgD.data[idx + 2] = Math.round(38 + h * 36 + moss * 18);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(180 + (1 - h) * 68);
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
  map.repeat.set(2, 4);

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 4);

  const normalMap = buildNormalFromHeight(heights, size, size, 3.8);
  normalMap.repeat.set(2, 4);
  return { map, normalMap, roughnessMap };
}

export function createRockTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = size;
  cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const strata =
        Math.sin(v * 8 + Math.sin(u * 3) * 0.8) * 0.34 +
        Math.cos(u * 6 - v * 5) * 0.28 +
        Math.sin(u * 19 + v * 17) * 0.14 +
        (Math.random() - 0.5) * 0.14;
      const h = Math.max(0, Math.min(1, 0.5 + strata * 0.55));
      heights[y * size + x] = h;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(12 + h * 26);
      imgD.data[idx + 1] = Math.round(18 + h * 30);
      imgD.data[idx + 2] = Math.round(28 + h * 38);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(150 + (1 - h) * 86);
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

  const normalMap = buildNormalFromHeight(heights, size, size, 4.2);
  normalMap.repeat.set(3, 2);
  return { map, normalMap, roughnessMap };
}

export function createGroundTextures(): PBRTextureSet {
  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = size;
  cDiff.height = size;
  const ctx = cDiff.getContext('2d')!;
  const imgD = ctx.createImageData(size, size);

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const rCtx = cRough.getContext('2d')!;
  const imgR = rCtx.createImageData(size, size);

  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const moss =
        Math.sin(u * 5 + Math.cos(v * 4)) * 0.3 +
        Math.cos(v * 9 - Math.sin(u * 6)) * 0.2 +
        (Math.random() - 0.5) * 0.32;
      const h = Math.max(0, Math.min(1, 0.5 + moss * 0.52));
      heights[y * size + x] = h;
      const sparkle = Math.random() > 0.996 ? 1 : 0;
      const idx = (y * size + x) * 4;
      imgD.data[idx] = Math.round(4 + h * 10 + sparkle * 45);
      imgD.data[idx + 1] = Math.round(16 + h * 32 + sparkle * 72);
      imgD.data[idx + 2] = Math.round(12 + h * 20 + sparkle * 64);
      imgD.data[idx + 3] = 255;

      const rv = Math.round(224 + (1 - h) * 30);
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

  const normalMap = buildNormalFromHeight(heights, size, size, 2.2);
  normalMap.repeat.set(6, 6);
  return { map, normalMap, roughnessMap };
}

export function createDreamSkyMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeepSpace: { value: new THREE.Color('#030609') },
      uMidnight: { value: new THREE.Color('#080F21') },
      uEmerald: { value: new THREE.Color('#123B2D') },
      uMoonlight: { value: new THREE.Color('#E4F5FF') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uLavender: { value: new THREE.Color('#8885C9') },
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
      uniform vec3 uLavender;
      uniform vec3 uGold;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.04;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        // Darkness-rich magical-realism night gradient
        vec3 col = mix(uDeepSpace, uMidnight, smoothstep(0.0, 0.45, h));
        col = mix(col, uDeepSpace * 0.72, smoothstep(0.62, 1.0, h));

        // Subtle emerald/midnight atmospheric horizon haze
        float horizonGlow = exp(-pow((dir.y - 0.03) * 5.8, 2.0));
        col += mix(uEmerald * 0.72, uMidnight * 1.15, 0.45) * horizonGlow * 0.52;
        col += uLavender * horizonGlow * (0.09 + uFragmentRatio * 0.08);

        // Delicate high-altitude nebula wisps (restrained, photographic)
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.42);
        float neb1 = fbm(uvSky * 1.35 + vec2(uTime * 0.008, -uTime * 0.005));
        float neb2 = fbm(uvSky * 2.4 - vec2(uTime * 0.006, uTime * 0.01));
        float veil = smoothstep(0.46, 0.9, neb1) * smoothstep(0.04, 0.42, dir.y) * smoothstep(0.92, 0.34, dir.y);
        col += mix(uEmerald, uCyan, neb2) * veil * 0.14;
        col += uLavender * smoothstep(0.58, 0.94, neb2) * veil * 0.1;

        // Luminous moonlight & crescent planet halo
        float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonlight * pow(moonDot, 16.0) * (0.2 + uFragmentRatio * 0.14);
        col += uCyan * pow(moonDot, 5.5) * (0.08 + uFragmentRatio * 0.07);
        col += uGold * pow(moonDot, 22.0) * (0.04 + uFragmentRatio * 0.1);

        // Lower abyss fade matching atmospheric mist
        float below = smoothstep(0.02, -0.35, dir.y);
        col = mix(col, uDeepSpace, below * 0.85);

        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum * 0.82), uDesaturate);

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
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uLightDir;
      uniform vec3 uLitColor;
      uniform vec3 uAtmoColor;
      uniform vec3 uGoldTint;
      uniform float uFragmentRatio;
      uniform float uDesaturate;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        vec3 l = normalize(uLightDir);

        float ndl = dot(n, l);
        float crescent = smoothstep(-0.08, 0.58, ndl);
        float bands = sin(vUv.y * 42.0 + sin(vUv.x * 9.0) * 1.6) * 0.08 + 0.92;
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.4);

        vec3 lit = mix(uLitColor, uGoldTint, uFragmentRatio * 0.38) * bands;
        vec3 darkSide = vec3(0.025, 0.045, 0.095);
        vec3 col = mix(darkSide, lit, crescent);
        col += uAtmoColor * rim * (0.38 + crescent * 0.48);

        float alpha = clamp(crescent * 0.94 + rim * 0.65 + 0.14, 0.0, 0.96);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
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
      uDeep: { value: new THREE.Color('#030609') },
      uShallow: { value: new THREE.Color('#0A1C26') },
      uCyan: { value: new THREE.Color('#78DCE8') },
      uMoon: { value: new THREE.Color('#E4F5FF') },
      uGold: { value: new THREE.Color('#FFE6A3') },
      uRipples: { value: ripples },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 0.65) * cos(p.z * 0.048 + uTime * 0.52) * 0.24;
        float w2 = sin((p.x + p.z) * 0.095 - uTime * 0.85) * 0.14;
        p.y += w1 + w2;
        vWave = w1 + w2;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uMoonDir;
      uniform vec3 uDeep;
      uniform vec3 uShallow;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
      uniform vec3 uGold;
      uniform vec4 uRipples[4];
      uniform float uDesaturate;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 uv = vWorldPos.xz * 0.068;
        float n1 = noise(uv + vec2(uTime * 0.055, uTime * 0.035));
        float n2 = noise(uv * 2.3 - vec2(uTime * 0.075, -uTime * 0.045));
        float caustic = smoothstep(0.7, 0.96, n1 * 0.55 + n2 * 0.45);

        float rippleSum = 0.0;
        for (int i = 0; i < 4; i++) {
          float age = uTime - uRipples[i].z;
          if (age > 0.0 && age < 4.5 && uRipples[i].w > 0.01) {
            float d = length(vWorldPos.xz - uRipples[i].xy);
            float ring = sin((d - age * 8.5) * 2.4) * exp(-pow(d - age * 8.5, 2.0) * 0.045);
            rippleSum += ring * (1.0 - age / 4.5) * uRipples[i].w;
          }
        }

        vec3 normal = normalize(vec3(
          (n1 - 0.5) * 0.2 + vWave * 0.12 + rippleSum * 0.35,
          1.0,
          (n2 - 0.5) * 0.2 + rippleSum * 0.35
        ));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.6);

        vec3 reflDir = reflect(-viewDir, normal);
        float moonSpec = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 56.0);
        float moonPath = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 9.0);

        vec3 col = mix(uDeep, uShallow, 0.35 + fresnel * 0.5);
        col = mix(col, uCyan * 0.46, fresnel * 0.34);
        col += uCyan * caustic * 0.14;
        col += uCyan * abs(rippleSum) * 0.42;
        col += uMoon * moonPath * 0.18;
        col += mix(uMoon, uGold, 0.25) * moonSpec * 1.15;

        float dist = length(vWorldPos.xz - cameraPosition.xz);
        float fog = smoothstep(82.0, 290.0, dist);
        col = mix(col, vec3(0.03, 0.055, 0.11), fog);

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
      uBaseColor: { value: new THREE.Color('#06110D') },
      uMidColor: { value: new THREE.Color('#123B2D') },
      uTipColor: { value: new THREE.Color('#64A49A') },
      uMoonTip: { value: new THREE.Color('#BFE8EE') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      varying float vH;
      varying float vSeed;
      varying float vProx;
      attribute float aSeed;

      void main() {
        vH = uv.y;
        vSeed = aSeed;

        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

        float wind = sin(uTime * 1.45 + instWorld.x * 0.36 + instWorld.z * 0.32 + aSeed * 6.28);
        float gust = cos(uTime * 0.62 + instWorld.z * 0.18);
        float bend = pow(uv.y, 1.65);
        pos.x += (wind * 0.18 + gust * 0.08) * bend;
        pos.z += (cos(uTime * 1.2 + instWorld.x * 0.34) * 0.11) * bend;

        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        vProx = smoothstep(4.2, 0.6, pd) * step(abs(instWorld.y - uPlayerPos.y), 2.5);
        if (pd < 2.25 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 2.25) * bend * 0.72;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push;
          pos.z += dir.y * push;
          pos.y -= push * 0.28;
        }

        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor;
      uniform vec3 uMidColor;
      uniform vec3 uTipColor;
      uniform vec3 uMoonTip;
      uniform float uDesaturate;
      varying float vH;
      varying float vSeed;
      varying float vProx;

      void main() {
        vec3 tip = mix(uTipColor, uMoonTip, step(0.68, vSeed) * 0.7);
        vec3 col = mix(uBaseColor, uMidColor, smoothstep(0.0, 0.6, vH));
        col = mix(col, tip, smoothstep(0.58, 1.0, vH));
        col += tip * pow(vH, 3.0) * (0.1 + vProx * 0.26);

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
      uDesaturate: { value: 0 },
      uCollapse: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      uniform float uPixelRatio;
      uniform float uCollapse;
      attribute vec3 aColor;
      attribute float aSeed;
      attribute float aSize;
      varying vec3 vColor;
      varying float vGlow;

      void main() {
        vColor = aColor;
        vec3 wp = position;
        float d = length(wp.xz - uPlayerPos.xz);
        float stepGlow = smoothstep(5.5, 0.9, d) * step(abs(wp.y - uPlayerPos.y), 2.8);
        float twinkle = 0.55 + 0.45 * sin(uTime * 1.9 + aSeed * 23.0);
        vGlow = 0.46 + twinkle * 0.48 + stepGlow * 1.15;

        wp.y += sin(uTime * 1.2 + aSeed * 15.0) * 0.025;
        vec3 target = vec3(0.0, 10.0, -45.0);
        wp = mix(wp, target, uCollapse * uCollapse);

        vec4 mv = modelViewMatrix * vec4(wp, 1.0);
        float dist = max(1.2, -mv.z);
        gl_PointSize = clamp((aSize * (1.0 + stepGlow * 0.55) * 145.0 * uPixelRatio) / dist, 1.8, 22.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uDesaturate;
      varying vec3 vColor;
      varying float vGlow;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float r = length(uv);
        if (r > 0.5) discard;
        // Soft photographic radial blossom glow with pinpoint bright heart
        float core = exp(-r * r * 38.0);
        float halo = exp(-r * r * 9.5) * 0.48;
        float alpha = clamp(core + halo, 0.0, 1.0);

        vec3 col = mix(vColor, vec3(1.0), core * 0.45) * vGlow;
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha * 0.92);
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
      uDeep: { value: new THREE.Color('#080F21') },
      uDesaturate: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
      uniform vec3 uDeep;
      uniform float uDesaturate;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 s1 = vec2(vUv.x * 7.5, vUv.y * 2.2 + uTime * 1.15);
        vec2 s2 = vec2(vUv.x * 13.0 + 2.1, vUv.y * 3.8 + uTime * 1.85);
        float streak = noise(s1) * 0.6 + noise(s2) * 0.4;
        float foamTop = smoothstep(0.86, 1.0, vUv.y);
        float foamBot = smoothstep(0.32, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);

        vec3 col = mix(uDeep, uCyan * 0.78, smoothstep(0.22, 0.86, streak));
        col = mix(col, uMoon * 0.82, clamp(foamTop * 0.62 + foamBot * 0.48 + pow(streak, 3.0) * 0.22, 0.0, 0.8));

        float alpha = (0.3 + streak * 0.28 + foamTop * 0.16) * edgeFade * (1.0 - foamBot * 0.68);
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(col, vec3(lum), uDesaturate);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createGlowSpriteTexture(innerColor = '#E4F5FF', outerColor = 'rgba(120,220,232,0)'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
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
