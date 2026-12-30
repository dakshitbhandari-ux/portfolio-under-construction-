import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { SUN_DIRECTION_RAW } from './constants';

export interface GardenSharedUniforms {
  uTime: { value: number };
  uSunDir: { value: THREE.Vector3 };
  uPlayerPos: { value: THREE.Vector3 };
  uWindStrength: { value: number };
  uGlowBoost: { value: number };
}

export function createSharedUniforms(): GardenSharedUniforms {
  return {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(...SUN_DIRECTION_RAW).normalize() },
    uPlayerPos: { value: new THREE.Vector3(-9, 1.35, 32) },
    uWindStrength: { value: 1.0 },
    uGlowBoost: { value: 1.0 },
  };
}

/**
 * Photographic Tulip / Spear Leaf / Star Flower material matched directly to
 * Photographic-views/01-Front-South.png:
 * - Deep moody woodland shadow pockets around outer edges and lower foreground row
 * - Radiant HDR backlit peach-gold/butter-gold subsurface glow inside sunlit canopy pools
 *   (drives REAL selective UnrealBloomPass + Pro-Mist halation!)
 * - Crisp wet-dew specular sun ribbons along spear leaves & sparkling white star flowers
 * - Individual wind sway pinned at stem base + gentle player parting
 */
export function createTulipMaterial(
  shared: GardenSharedUniforms,
  kind: 'petal' | 'foliage' | 'star'
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: kind === 'petal' ? 0.48 : kind === 'star' ? 0.36 : 0.28,
    metalness: 0.0,
    envMapIntensity: kind === 'petal' ? 0.14 : 0.26,
  });

  const isPetal = kind === 'petal';
  const isStar = kind === 'star';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uSunDir = shared.uSunDir;
    shader.uniforms.uPlayerPos = shared.uPlayerPos;
    shader.uniforms.uWindStrength = shared.uWindStrength;
    shader.uniforms.uGlowBoost = shared.uGlowBoost;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uTime;
        uniform vec3 uPlayerPos;
        uniform float uWindStrength;
        varying vec3 vGardenWorldPos;
        varying float vLocalH;
        `
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vec3 instOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          instOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          instOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        float hMask = clamp((transformed.y - 0.015) * ${isStar ? '3.4' : isPetal ? '2.1' : '2.8'}, 0.0, 1.0);
        float bend = hMask * hMask;
        float ph = instOrigin.x * 1.13 + instOrigin.z * 0.91;
        float gust = sin(uTime * 1.05 + ph + sin(uTime * 0.34 + ph * 0.45) * 1.5);
        float micro = sin(uTime * 2.25 + instOrigin.x * 3.1 - instOrigin.z * 2.7) * 0.32;
        float amp = ${isPetal ? '0.032' : isStar ? '0.018' : '0.038'} * uWindStrength * bend;
        transformed.x += (gust + micro) * amp;
        transformed.z += (cos(uTime * 0.85 + ph * 1.2) + micro * 0.7) * amp * 0.65;

        vec2 toPlant = instOrigin.xz - uPlayerPos.xz;
        float pDist = length(toPlant);
        if (pDist > 0.001 && pDist < 1.1 && abs(instOrigin.y - uPlayerPos.y) < 1.8) {
          float push = (1.0 - pDist / 1.1);
          push = push * push * ${isPetal ? '0.16' : '0.13'} * bend;
          vec2 pDir = toPlant / pDist;
          #ifdef USE_INSTANCING
            vec3 localDir = normalize((vec4(pDir.x, 0.0, pDir.y, 0.0) * modelMatrix * instanceMatrix).xyz + vec3(0.0001));
            transformed.x += localDir.x * push;
            transformed.z += localDir.z * push;
          #else
            transformed.x += pDir.x * push;
            transformed.z += pDir.y * push;
          #endif
          transformed.y -= push * 0.14;
        }
        vLocalH = transformed.y;
        `
      )
      .replace(
        '#include <worldpos_vertex>',
        /* glsl */ `
        #include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vGardenWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vGardenWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        `
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform float uGlowBoost;
        varying vec3 vGardenWorldPos;
        varying float vLocalH;

        float gHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float gNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x),
                     mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        `
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        vec3 gView = normalize(cameraPosition - vGardenWorldPos);
        vec3 gSun = normalize(uSunDir);
        vec3 gNorm = normalize(normal);

        // Dramatic woodland canopy sun-pools matching 01-Front-South.png!
        // Bright oblique sun slices through the middle salmon drift, center-left yellows,
        // and right/left garden corridors while outer edges & bottom ivory/oxblood row stay dark!
        float canopyA = gNoise(vGardenWorldPos.xz * 0.28 + vec2(2.1, -0.5));
        float canopyB = gNoise(vGardenWorldPos.xz * 0.92 - vec2(0.4, 2.7));
        float dapple = smoothstep(0.36, 0.78, canopyA * 0.65 + canopyB * 0.35);

        float heroMidSalmon = exp(-dot(vGardenWorldPos.xz - vec2(-8.65, 27.45), vGardenWorldPos.xz - vec2(-8.65, 27.45)) / 4.2);
        float heroYellowMid = exp(-dot(vGardenWorldPos.xz - vec2(-9.15, 28.55), vGardenWorldPos.xz - vec2(-9.15, 28.55)) / 3.8);
        float rightGardenPool = exp(-dot(vGardenWorldPos.xz - vec2(-3.5, 28.1), vGardenWorldPos.xz - vec2(-3.5, 28.1)) / 7.5);
        float trailRightPool = exp(-dot(vGardenWorldPos.xz - vec2(-13.8, 28.4), vGardenWorldPos.xz - vec2(-13.8, 28.4)) / 6.8);
        float leftBedPoolA = exp(-dot(vGardenWorldPos.xz - vec2(-11.8, 34.4), vGardenWorldPos.xz - vec2(-11.8, 34.4)) / 7.0);
        float leftBedPoolB = exp(-dot(vGardenWorldPos.xz - vec2(-17.4, 32.0), vGardenWorldPos.xz - vec2(-17.4, 32.0)) / 7.5);
        float pools = max(max(heroMidSalmon * 1.15, heroYellowMid * 0.88),
                          max(max(rightGardenPool, trailRightPool), max(leftBedPoolA, leftBedPoolB)));
        float sunlitMask = clamp(dapple * 0.38 + pools * 0.86, 0.06, 1.0);

        // Dark vignette shadow dip on very bottom-most foreground rim (ivory & oxblood tulips stay moody!)
        float frontShade = smoothstep(29.95, 28.95, vGardenWorldPos.z);
        float heroZone = exp(-dot(vGardenWorldPos.xz - vec2(-8.6, 28.2), vGardenWorldPos.xz - vec2(-8.6, 28.2)) / 18.0);
        float shadeScale = mix(1.0, mix(0.32, 1.0, frontShade), heroZone);

        float backLit = pow(clamp(dot(-gView, gSun), 0.0, 1.0), 1.9);
        float rimLit = pow(1.0 - abs(dot(gNorm, gView)), 2.0);
        float topCup = smoothstep(0.24, 0.48, vLocalH);

        vec3 baseCol = vec3(0.5);
        #ifdef USE_COLOR
          baseCol = vColor.rgb;
        #endif

        float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));
        vec3 richCol = pow(max(baseCol, vec3(0.001)), vec3(1.18));
        richCol = mix(vec3(luma * 0.58), richCol, 1.24);

        // Velvety dark olive-charcoal grounding AO at stem bases
        float baseAO = mix(0.11, 0.92, smoothstep(0.0, 0.30, vLocalH));
        diffuseColor.rgb = richCol * baseAO * mix(0.14, 0.56, sunlitMask) * shadeScale;

        float isPetalMask = ${
          isPetal
            ? 'smoothstep(0.025, 0.14, baseCol.r - baseCol.g * 0.42) * smoothstep(0.16, 0.31, vLocalH)'
            : '0.0'
        };

        ${
          isPetal
            ? /* glsl */ `
          // Silky calibrated backlit glow matching 01-Front-South.png (creamy peach-gold halo, zero whiteout!)
          float isDarkRed = 1.0 - smoothstep(0.08, 0.22, luma);
          float sssCore = (backLit * 1.25 + rimLit * 0.46) * sunlitMask * isPetalMask * shadeScale;
          float cupHotspot = smoothstep(0.32, 0.86, sssCore * (0.70 + topCup * 0.72));
          vec3 petalWarm = mix(richCol * vec3(1.55, 1.04, 0.65), richCol * vec3(1.25, 0.46, 0.30), isDarkRed * 0.65);
          vec3 coreHighlight = mix(petalWarm, vec3(1.32, 1.04, 0.76), cupHotspot * 0.56 * (1.0 - isDarkRed * 0.85));
          totalEmissiveRadiance += min(coreHighlight * sssCore * mix(0.58, 0.16, isDarkRed) * uGlowBoost, vec3(1.22));

          // Delicate golden upper rim catch on translucent cups
          float edgeRim = pow(1.0 - abs(dot(gNorm, gView)), 3.2) * backLit * sunlitMask * topCup * shadeScale;
          totalEmissiveRadiance += vec3(1.15, 0.96, 0.64) * edgeRim * mix(0.38, 0.12, isDarkRed);
          `
            : isStar
              ? /* glsl */ `
          // Backlit white meadow star flowers catch twinkling golden morning-dew starbursts!
          float whiteTip = smoothstep(0.12, 0.38, luma);
          float cell = gHash(floor(vGardenWorldPos.xz * 24.0) + floor(vGardenWorldPos.yy * 14.0));
          float twk = 0.72 + 0.28 * sin(uTime * 1.6 + vGardenWorldPos.x * 13.7 + vGardenWorldPos.z * 9.3);
          float pin = smoothstep(0.55, 0.92, cell) * (0.4 + backLit * 1.35) * whiteTip * twk;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28, 0.30, 0.18), whiteTip * 0.45);
          totalEmissiveRadiance += vec3(0.92, 0.84, 0.54) * (pin * 0.62 + backLit * sunlitMask * whiteTip * 0.22) * uGlowBoost;
          `
              : /* glsl */ `
          // Dark velvety olive spear leaves with CRISP GOLDEN-WHITE WET DEW specular streaks (01-Front-South.png!)
          float tipH = smoothstep(0.08, 0.34, vLocalH);
          diffuseColor.rgb *= vec3(0.42, 0.50, 0.30);
          vec3 hVec = normalize(gSun + gView);
          float bladeSpec = pow(max(dot(gNorm, hVec), 0.0), 34.0);
          float bladeGlint = pow(max(dot(gNorm, hVec), 0.0), 96.0);
          float dewCell = gHash(floor(vGardenWorldPos.xz * 20.0) + floor(vGardenWorldPos.yy * 16.0));
          float dewMask = smoothstep(0.42, 0.92, dewCell) * tipH * shadeScale;
          float backEdge = rimLit * backLit * tipH * sunlitMask * shadeScale;
          // Warm wet sheen ribbons along leaf edges catching oblique low sun (strictly calibrated!)
          totalEmissiveRadiance += vec3(0.18, 0.20, 0.06) * backLit * sunlitMask * tipH * 0.34;
          totalEmissiveRadiance += vec3(0.76, 0.70, 0.46) * (bladeSpec * 0.28 + bladeGlint * 0.78 + backEdge * 0.44) * dewMask;
          `
        }
        `
      );
  };
  mat.customProgramCacheKey = () => `tulip-${kind}-v3-photo`;
  return mat;
}

/**
 * Radiant Backlit Olive-Gold Dew Hedge Wall (replaces dark flat cutout bushes in Round 5!).
 * Matches the unforgettable upper-third shimmering golden-green foliage wall in 01-Front-South.png:
 * - Deep charcoal-olive forest shadow across the top edge
 * - Luminous golden-olive sunlit bush bank directly behind the tall red tulips
 * - Hundreds of crisp HDR sunlit morning-dew pinpoints masked strictly to real leaf pixels!
 */
export function createBacklitHedgeMaterial(
  map: THREE.Texture,
  shared: GardenSharedUniforms
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    map,
    alphaTest: 0.34,
    side: THREE.DoubleSide,
    roughness: 0.62,
    metalness: 0.0,
    color: 0x3b4822,
    envMapIntensity: 0.18,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uSunDir = shared.uSunDir;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHWPos;\nvarying vec2 vHUv;')
      .replace(
        '#include <worldpos_vertex>',
        /* glsl */ `
        #include <worldpos_vertex>
        vHUv = uv;
        #ifdef USE_INSTANCING
          vHWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vHWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        `
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform float uTime;
        uniform vec3 uSunDir;
        varying vec3 vHWPos;
        varying vec2 vHUv;
        float hHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float hNoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hHash(i), hHash(i + vec2(1.0, 0.0)), f.x),
                     mix(hHash(i + vec2(0.0, 1.0)), hHash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        `
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        vec3 hV = normalize(cameraPosition - vHWPos);
        float hBack = pow(clamp(dot(-hV, normalize(uSunDir)), 0.0, 1.0), 1.6);

        // Bright golden-olive crown band sitting ~1.4..2.8m above terrain behind the tall red tulips,
        // fading rapidly into dark shadowed woodland above!
        float band = smoothstep(0.18, 0.48, vHUv.y) * smoothstep(0.96, 0.56, vHUv.y);
        float sunBreak = smoothstep(0.28, 0.78, hNoise(vHWPos.xz * 0.45 + vec2(1.2, 0.6)) * 0.65 + hNoise(vHWPos.xy * 1.1) * 0.35);
        // Strong backlit glow pockets mimicking left/center-right sunlit hedge crests in 01-Front-South.png!
        float crestGlowA = exp(-pow((vHWPos.x + 11.4) / 2.6, 2.0)) * 1.0;
        float crestGlowB = exp(-pow((vHWPos.x + 6.8) / 2.1, 2.0)) * 1.15;
        float crestGlowC = exp(-pow((vHWPos.x + 1.8) / 2.8, 2.0)) * 0.92;
        float crestGlowD = exp(-pow((vHWPos.x + 16.5) / 3.0, 2.0)) * 0.85;
        float crest = max(max(crestGlowA, crestGlowB), max(crestGlowC, crestGlowD));

        vec3 oliveGlow = vec3(0.20, 0.22, 0.09) * band * (0.32 + sunBreak * 0.85 + crest * 0.82) * (0.48 + hBack * 0.58);

        // Soft circular optical bokeh dew highlights in card-local UV space -> PERFECT circles from ALL 360° angles!
        vec2 gp1 = vHUv * vec2(17.0, 15.0) + vec2(hHash(floor(vHWPos.xz)) * 3.1, 0.0);
        vec2 c1 = floor(gp1); vec2 f1 = fract(gp1) - 0.5;
        float r1 = hHash(c1 + floor(vHWPos.xz * 0.5));
        vec2 off1 = vec2(hHash(c1 + 3.1) - 0.5, hHash(c1 + 7.4) - 0.5) * 0.42;
        float b1 = exp(-dot(f1 - off1, f1 - off1) * 32.0) * smoothstep(0.62, 0.94, r1);

        vec2 gp2 = vHUv * vec2(32.0, 28.0) - vec2(hHash(floor(vHWPos.zx)) * 2.4, 0.0);
        vec2 c2 = floor(gp2); vec2 f2 = fract(gp2) - 0.5;
        float r2 = hHash(c2 + floor(vHWPos.zx * 0.7));
        vec2 off2 = vec2(hHash(c2 + 5.7) - 0.5, hHash(c2 + 11.2) - 0.5) * 0.42;
        float b2 = exp(-dot(f2 - off2, f2 - off2) * 36.0) * smoothstep(0.58, 0.92, r2);

        float tw = 0.78 + 0.22 * sin(uTime * 1.7 + r1 * 42.0);
        float dewSpark = (b1 * 0.85 + b2 * 0.95) * band * (0.30 + sunBreak * 0.88 + crest * 0.92) * tw;

        diffuseColor.rgb *= mix(0.24, 0.58, band * sunBreak);
        totalEmissiveRadiance += min(oliveGlow + vec3(1.18, 1.08, 0.68) * dewSpark, vec3(1.12));
        `
      );
  };
  mat.customProgramCacheKey = () => 'backlit-dew-hedge-v1';
  return mat;
}

/**
 * Dual-scale splat terrain material blending Poly Haven CC0 forest floor trail,
 * deep dark shaded humus beneath flower beds, damp lake-shore moss, and hillside stone.
 */
export function createTerrainMaterial(
  assets: GardenAssets,
  maskTex: THREE.DataTexture,
  shared: GardenSharedUniforms
): THREE.ShaderMaterial {
  const { forestFloor, forestLeaves, moss, darkRock } = assets.pbr;
  return new THREE.ShaderMaterial({
    uniforms: {
      uTrailMap: { value: forestFloor.map },
      uTrailRough: { value: forestFloor.roughnessMap },
      uLeavesMap: { value: forestLeaves.map },
      uLeavesRough: { value: forestLeaves.roughnessMap },
      uMossMap: { value: moss.map },
      uRockMap: { value: darkRock.map },
      uMaskTex: { value: maskTex },
      uSunDir: shared.uSunDir,
      uTime: shared.uTime,
      uFogColor: { value: new THREE.Color('#272b1d') },
      uFogDensity: { value: 0.011 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec2 vMaskUv;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vWNorm = normalize(mat3(modelMatrix) * normal);
        vMaskUv = vec2((wp.x + 60.0) / 120.0, (wp.z + 45.0) / 90.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTrailMap, uLeavesMap, uMossMap, uRockMap, uMaskTex;
      uniform sampler2D uTrailRough, uLeavesRough;
      uniform vec3 uSunDir, uFogColor;
      uniform float uFogDensity, uTime;
      varying vec3 vWPos, vWNorm;
      varying vec2 vMaskUv;

      float tHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float tNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(tHash(i), tHash(i + vec2(1.0, 0.0)), f.x),
                   mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }

      void main() {
        vec4 mask = texture2D(uMaskTex, clamp(vMaskUv, 0.0, 1.0));
        float trailM = mask.r;
        float shoreM = mask.g;
        float ridgeM = mask.b;
        float gardenM = mask.a;

        vec2 uvA = vWPos.xz * 0.28;
        vec2 uvB = mat2(0.8, -0.6, 0.6, 0.8) * (vWPos.xz * 0.082);

        vec3 trailCol = mix(texture2D(uTrailMap, uvA * 1.15).rgb, texture2D(uTrailMap, uvB * 1.6).rgb, 0.36);
        trailCol = mix(trailCol * vec3(1.08, 0.92, 0.68), vec3(0.20, 0.14, 0.09), 0.26);

        vec3 leafCol = mix(texture2D(uLeavesMap, uvA * 1.4).rgb, texture2D(uLeavesMap, uvB).rgb, 0.42);
        leafCol *= mix(vec3(0.32, 0.38, 0.22), vec3(0.10, 0.12, 0.06), gardenM);

        vec3 mossCol = mix(texture2D(uMossMap, uvA * 1.15).rgb, texture2D(uMossMap, uvB * 1.35).rgb, 0.36);
        mossCol *= vec3(0.38, 0.52, 0.25);

        vec3 rockCol = mix(texture2D(uRockMap, uvA * 0.7).rgb, texture2D(uRockMap, uvB * 0.95).rgb, 0.45);
        rockCol *= vec3(0.62, 0.56, 0.48);

        float slope = 1.0 - clamp(vWNorm.y, 0.0, 1.0);
        float microNoise = tNoise(vWPos.xz * 0.65);

        vec3 albedo = mix(leafCol, mossCol, clamp(shoreM * 0.85 + microNoise * 0.26 * (1.0 - ridgeM), 0.0, 0.92));
        albedo = mix(albedo, rockCol, clamp(ridgeM * 0.78 + smoothstep(0.18, 0.48, slope) * 0.9, 0.0, 1.0));
        float trailEdge = smoothstep(0.10, 0.84, trailM + (microNoise - 0.5) * 0.22);
        albedo = mix(albedo, trailCol, trailEdge);

        if (vWPos.y < 0.92) {
          float depth = clamp((0.92 - vWPos.y) / 1.8, 0.0, 1.0);
          albedo *= mix(vec3(0.62, 0.64, 0.56), vec3(0.08, 0.12, 0.14), depth);
        }

        vec3 N = normalize(vWNorm);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWPos);
        float dapple = smoothstep(0.28, 0.76, tNoise(vWPos.xz * 0.36 + vec2(2.1, -0.5)) * 0.68 + tNoise(vWPos.xz * 1.25 - vec2(0.4, 2.7)) * 0.32);
        float ndl = max(dot(N, L), 0.0);
        vec3 sunCol = vec3(1.52, 1.08, 0.54);
        vec3 skyFill = vec3(0.20, 0.24, 0.20);
        vec3 groundBounce = vec3(0.07, 0.08, 0.05);
        vec3 hemi = mix(groundBounce, skyFill, N.y * 0.5 + 0.5);

        vec3 lit = albedo * (hemi * 0.95 + sunCol * ndl * mix(0.22, 1.06, dapple));

        // Subtle warm bounce on south-facing approaches (cottage porch!)
        float softBounce = max(dot(N, vec3(0.0, 0.45, 0.89)), 0.0) * 0.16;
        lit += albedo * vec3(0.95, 0.76, 0.48) * softBounce;

        float rgh = mix(texture2D(uLeavesRough, uvA * 1.4).r, texture2D(uTrailRough, uvA).r, trailEdge);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), mix(18.0, 56.0, 1.0 - rgh)) * mix(0.055, 0.015, trailEdge) * dapple;
        lit += sunCol * spec * smoothstep(0.4, 0.9, N.y);

        float dist = length(cameraPosition - vWPos);
        float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        float sunScatter = pow(max(dot(-V, L), 0.0), 4.0) * 0.42;
        vec3 fogCol = mix(uFogColor, vec3(0.68, 0.52, 0.30), sunScatter);
        lit = mix(lit, fogCol, clamp(fogF, 0.0, 0.9));

        gl_FragColor = vec4(lit, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

/**
 * Vintage Kodak Portra / Black Pro-Mist optical film grading ShaderPass
 * (applied after UnrealBloomPass to recreate 01-Front-South.png's soft lifted olive shadows,
 * warm golden highlight veil, subtle oval lens vignette, and zero sterile digital contrast!).
 */
export const FilmMistShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.34 },
    uMist: { value: 0.22 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uVignette, uMist;
    varying vec2 vUv;
    void main() {
      vec2 px = vUv - 0.5;
      // Subtle 5-tap optical lens diffusion veil ONLY on warm highlights (Black Pro-Mist 1/2 feel!)
      vec2 off = vec2(0.0022, 0.0032);
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      vec3 soft = (
        texture2D(tDiffuse, vUv + vec2(off.x, 0.0)).rgb +
        texture2D(tDiffuse, vUv - vec2(off.x, 0.0)).rgb +
        texture2D(tDiffuse, vUv + vec2(0.0, off.y)).rgb +
        texture2D(tDiffuse, vUv - vec2(0.0, off.y)).rgb
      ) * 0.25;
      float hiMask = smoothstep(0.28, 0.85, dot(soft, vec3(0.299, 0.587, 0.114)));
      vec3 col = mix(c, soft * vec3(1.06, 1.01, 0.90), hiMask * uMist * 1.4);

      // Lifted warm olive-charcoal film shadow floor (eliminates sterile digital blacks!)
      col = col * vec3(1.03, 1.01, 0.94) + vec3(0.018, 0.020, 0.012);

      // Subtle nostalgic edge vignette focusing eye on the sunlit tulips
      float vig = 1.0 - smoothstep(0.42, 0.88, length(px * vec2(1.08, 1.12))) * uVignette;
      col *= vig;

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export function createGoldenSkyMaterial(shared: GardenSharedUniforms): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: shared.uTime,
      uSunDir: shared.uSunDir,
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      float sHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float sNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(sHash(i), sHash(i + vec2(1.0, 0.0)), f.x),
                   mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float sFbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * sNoise(p); p *= 2.04; a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        vec3 s = normalize(uSunDir);
        float h = clamp(d.y, -0.2, 1.0);

        vec3 zenith = vec3(0.11, 0.20, 0.34);
        vec3 midSky = vec3(0.32, 0.39, 0.44);
        vec3 horizon = vec3(0.78, 0.57, 0.34);
        vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.28, h));
        col = mix(col, zenith, smoothstep(0.22, 0.85, h));

        float sunCos = max(dot(d, s), 0.0);
        col += vec3(0.95, 0.60, 0.24) * pow(sunCos, 5.0) * 0.52;
        col += vec3(1.0, 0.82, 0.48) * pow(sunCos, 38.0) * 0.65;
        col += vec3(1.0, 0.94, 0.72) * smoothstep(0.9985, 0.9996, sunCos) * 1.45;

        float opp = max(dot(d, -s), 0.0);
        col += vec3(0.36, 0.26, 0.28) * pow(opp, 3.0) * (1.0 - smoothstep(0.0, 0.35, h)) * 0.55;

        if (d.y > 0.01) {
          vec2 cUv = d.xz / (d.y + 0.16) * 0.72 + vec2(uTime * 0.0055, uTime * 0.002);
          float c1 = sFbm(cUv * 1.2);
          float c2 = sFbm(cUv * 2.6 - vec2(uTime * 0.003, 0.0));
          float density = smoothstep(0.46, 0.80, c1 * 0.72 + c2 * 0.28) * smoothstep(0.01, 0.2, d.y);
          vec3 cloudShadow = vec3(0.24, 0.28, 0.35);
          vec3 cloudLit = mix(vec3(0.96, 0.78, 0.56), vec3(1.0, 0.80, 0.48), pow(sunCos, 2.0));
          col = mix(col, mix(cloudShadow, cloudLit, smoothstep(0.3, 0.82, c2 + sunCos * 0.35)), density * 0.72);
        }

        if (d.y < 0.0) {
          col = mix(vec3(0.22, 0.22, 0.16), vec3(0.06, 0.08, 0.05), smoothstep(0.0, -0.22, d.y));
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
}

export function createFoliageCardMaterial(
  map: THREE.Texture,
  shared: GardenSharedUniforms,
  tintHex = 0x7a8d54,
  swayAmp = 0.065
): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({
    map,
    color: tintHex,
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 0.84,
    metalness: 0.0,
    envMapIntensity: 0.2,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uSunDir = shared.uSunDir;
    shader.uniforms.uWindStrength = shared.uWindStrength;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nuniform float uWindStrength;\nvarying vec3 vFolWPos;')
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vec3 fo = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #ifdef USE_INSTANCING
          fo = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif
        float wph = fo.x * 0.43 + fo.z * 0.37;
        float sway = sin(uTime * 0.85 + wph + transformed.y * 0.5) * ${swayAmp.toFixed(3)} * uWindStrength;
        transformed.x += sway;
        transformed.z += cos(uTime * 0.67 + wph * 1.3) * ${(swayAmp * 0.6).toFixed(3)} * uWindStrength;
        `
      )
      .replace(
        '#include <worldpos_vertex>',
        /* glsl */ `
        #include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vFolWPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vFolWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif
        `
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSunDir;\nvarying vec3 vFolWPos;')
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        vec3 fV = normalize(cameraPosition - vFolWPos);
        float fBack = pow(clamp(dot(-fV, normalize(uSunDir)), 0.0, 1.0), 2.8);
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.1, 0.88, 0.36) * fBack * 0.24;
        `
      );
  };
  mat.customProgramCacheKey = () => `foliage-card-${swayAmp.toFixed(3)}`;
  return mat;
}
