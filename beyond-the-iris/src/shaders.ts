import * as THREE from 'three';

/**
 * Custom GLSL Shaders for Beyond the Iris
 * Palette:
 *   Deep Midnight  #080B1A
 *   Dream Purple   #7654FF
 *   Soft Lavender  #C6B5FF
 *   Celestial Pink #FF9EDB
 *   Moonlight      #E8F4FF
 *   Magical Cyan   #6CF5FF
 */

export function createDreamSkyMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uMidnight: { value: new THREE.Color('#080B1A') },
      uPurple: { value: new THREE.Color('#4229A6') },
      uLavender: { value: new THREE.Color('#8E74EA') },
      uPink: { value: new THREE.Color('#FF8BD4') },
      uCyan: { value: new THREE.Color('#6CF5FF') },
      uMoonColor: { value: new THREE.Color('#E8F4FF') },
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
      uniform vec3 uMidnight;
      uniform vec3 uPurple;
      uniform vec3 uLavender;
      uniform vec3 uPink;
      uniform vec3 uCyan;
      uniform vec3 uMoonColor;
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
          p = rot * p * 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

        // Surreal dreamy vertical gradient: abyss -> pink horizon -> purple -> midnight zenith
        float horizonGlow = exp(-pow((dir.y - 0.04) * 5.2, 2.0));
        vec3 col = mix(uMidnight * 0.85, uPurple * 0.9, smoothstep(0.18, 0.52, h));
        col = mix(col, uMidnight * 0.58, smoothstep(0.56, 0.95, h));
        col = mix(col, mix(uPink, uLavender, 0.45), horizonGlow * 0.62);

        // Subconscious aurora ribbons flowing overhead
        vec2 uvSky = dir.xz / (abs(dir.y) + 0.45);
        float neb1 = fbm(uvSky * 1.45 + vec2(uTime * 0.014, -uTime * 0.008));
        float neb2 = fbm(uvSky * 2.6 - vec2(uTime * 0.01, uTime * 0.016));
        float auroraBand = smoothstep(0.42, 0.88, neb1) * smoothstep(0.05, 0.45, dir.y) * smoothstep(0.95, 0.3, dir.y);
        col += mix(uPurple, uCyan, neb2) * auroraBand * 0.36;
        col += uPink * smoothstep(0.56, 0.92, neb2) * smoothstep(-0.08, 0.32, dir.y) * 0.22;

        // Luminous moon halo scatter
        float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
        col += uMoonColor * pow(moonDot, 12.0) * 0.28;
        col += uLavender * pow(moonDot, 4.0) * 0.16;
        col += uPink * pow(moonDot, 2.5) * 0.08;

        // Lower abyss fade matching fog
        float below = smoothstep(0.02, -0.35, dir.y);
        col = mix(col, vec3(0.06, 0.04, 0.14), below * 0.78);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createOceanMaterial(moonDir: THREE.Vector3): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMoonDir: { value: moonDir.clone().normalize() },
      uDeep: { value: new THREE.Color('#090C24') },
      uShallow: { value: new THREE.Color('#2D2170') },
      uPink: { value: new THREE.Color('#FF9EDB') },
      uCyan: { value: new THREE.Color('#6CF5FF') },
      uMoon: { value: new THREE.Color('#E8F4FF') },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.06 + uTime * 0.9) * cos(p.z * 0.05 + uTime * 0.7) * 0.32;
        float w2 = sin((p.x + p.z) * 0.11 - uTime * 1.15) * 0.18;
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
      uniform vec3 uPink;
      uniform vec3 uCyan;
      uniform vec3 uMoon;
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
        vec2 uv = vWorldPos.xz * 0.075;
        float n1 = noise(uv + vec2(uTime * 0.08, uTime * 0.05));
        float n2 = noise(uv * 2.2 - vec2(uTime * 0.11, -uTime * 0.07));
        float caustic = smoothstep(0.66, 0.96, n1 * 0.55 + n2 * 0.45);

        vec3 normal = normalize(vec3(
          (n1 - 0.5) * 0.24 + vWave * 0.14,
          1.0,
          (n2 - 0.5) * 0.24
        ));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.2);

        vec3 reflDir = reflect(-viewDir, normal);
        float moonSpec = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 42.0);
        float moonPath = pow(max(dot(reflDir, normalize(uMoonDir)), 0.0), 6.0);

        vec3 col = mix(uDeep, uShallow, 0.35 + fresnel * 0.55);
        col = mix(col, mix(uPink, uCyan, 0.48), fresnel * 0.46);
        col += uCyan * caustic * 0.26;
        col += uMoon * moonPath * 0.26;
        col += uMoon * moonSpec * 1.35;

        // Soft circular distance mist fade
        float dist = length(vWorldPos.xz - cameraPosition.xz);
        float fog = smoothstep(75.0, 290.0, dist);
        col = mix(col, vec3(0.11, 0.08, 0.24), fog);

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
      uBaseColor: { value: new THREE.Color('#13173A') },
      uMidColor: { value: new THREE.Color('#3940A0') },
      uTipColor: { value: new THREE.Color('#77F4FF') },
      uPinkTip: { value: new THREE.Color('#FF9EDB') },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uPlayerPos;
      varying float vH;
      varying float vSeed;
      attribute float aSeed;

      void main() {
        vH = uv.y;
        vSeed = aSeed;

        vec3 pos = position;
        vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

        // Gentle dream-wind wave swaying tips
        float wind = sin(uTime * 1.85 + instWorld.x * 0.42 + instWorld.z * 0.36 + aSeed * 6.28);
        float gust = cos(uTime * 0.72 + instWorld.z * 0.18);
        float bend = pow(uv.y, 1.6);
        pos.x += (wind * 0.2 + gust * 0.09) * bend;
        pos.z += (cos(uTime * 1.5 + instWorld.x * 0.38) * 0.12) * bend;

        // Player step push ripple
        vec2 toPlayer = instWorld.xz - uPlayerPos.xz;
        float pd = length(toPlayer);
        if (pd < 1.9 && abs(instWorld.y - uPlayerPos.y) < 2.2) {
          float push = (1.0 - pd / 1.9) * bend * 0.52;
          vec2 dir = normalize(toPlayer + vec2(0.0001));
          pos.x += dir.x * push;
          pos.z += dir.y * push;
          pos.y -= push * 0.22;
        }

        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor;
      uniform vec3 uMidColor;
      uniform vec3 uTipColor;
      uniform vec3 uPinkTip;
      varying float vH;
      varying float vSeed;

      void main() {
        vec3 tip = mix(uTipColor * 0.85, uPinkTip * 0.82, step(0.62, vSeed) * 0.85);
        vec3 col = mix(uBaseColor, uMidColor * 0.82, smoothstep(0.0, 0.62, vH));
        col = mix(col, tip, smoothstep(0.55, 1.0, vH));
        // Subtle dreamy moonlight edge glow
        col += tip * pow(vH, 3.2) * 0.18;
        gl_FragColor = vec4(col, 1.0);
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
      uCyan: { value: new THREE.Color('#6CF5FF') },
      uLavender: { value: new THREE.Color('#C6B5FF') },
      uMoon: { value: new THREE.Color('#E8F4FF') },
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
      uniform vec3 uLavender;
      uniform vec3 uMoon;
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
        float foamBot = smoothstep(0.28, 0.0, vUv.y);
        float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);

        vec3 col = mix(uLavender * 0.65, uCyan * 0.72, smoothstep(0.25, 0.85, streak));
        col = mix(col, uMoon * 0.78, clamp(foamTop * 0.65 + foamBot * 0.55 + pow(streak, 3.0) * 0.25, 0.0, 0.82));

        float alpha = (0.34 + streak * 0.28 + foamTop * 0.16) * edgeFade * (1.0 - foamBot * 0.62);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createGlowSpriteTexture(innerColor = '#E8F4FF', outerColor = 'rgba(118,84,255,0)'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.28, innerColor + 'B0');
  g.addColorStop(0.6, outerColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}
