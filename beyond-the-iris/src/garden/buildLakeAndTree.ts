import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { MIRROR_LAKE_BOUNDS } from './constants';
import type { GardenSharedUniforms } from './materials';

export interface LakeAndTreeResult {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  dockPos: THREE.Vector3;
  swingSeatWorldPos: THREE.Vector3;
  readingBenchBookPos: THREE.Vector3;
  triggerRipple: (wx: number, wz: number) => number;
  getRippleCount: () => number;
  isConstellationAwakened: () => boolean;
  setRisingLeaves: (rising: boolean) => void;
  setLowQuality: (low: boolean) => void;
  getSwingCameraPose: (t: number, outPos: THREE.Vector3, outLook: THREE.Vector3) => void;
  renderReflection: (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hideFarGroup?: THREE.Object3D | null
  ) => void;
  colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }>;
  update: (t: number, dt: number) => void;
  dispose: () => void;
}

interface AnimatedFish {
  mesh: THREE.Mesh;
  homeX: number;
  homeZ: number;
  depthY: number;
  orbitRx: number;
  orbitRz: number;
  speed: number;
  dir: number;
  phase: number;
  wobbleFreq: number;
  baseScale: number;
}

function makeRng(seedStart: number) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * 04 — THE LILY POND / MIRROR LAKE (center [7, -10], waterY = 0.92, Larch Jetty x[-5.62..1.345], z[-10.14..-7.86])
 * - Crystal-clear teal foreground water at the jetty revealing river pebbles, animated Voronoi caustics,
 *   and 34 swimming orange/white koi & dark inkfish beneath overlapping lily pads & ivory flowers with yellow stamens.
 * - Blends smoothly farther out into dark reflected woodland silhouettes + impossible daylight reflection of night stars.
 * - Ripples briefly pull the night stars inward toward the visitor; three disturbances awaken a 3-star constellation.
 *
 * 05 — THE MEMORY OAK (root [28.0, 1.9524, -27.0], carved Reading Bench [27.8, 2.066, -29.51], Cedar Swing [23.66, 2.48, -26.95])
 * - Twisted oak trunk, branching roots settling into soil, broad canopy, twin ropes visibly anchored to the heavy bough,
 *   functional cedar swing with leaves rising gently upward while seated, and open book on carved bench facing the pond & hills.
 */
export function buildLakeAndTree(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  initialLowQuality = false
): LakeAndTreeResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const colliders: LakeAndTreeResult['colliders'] = [];
  const rng = makeRng(77103);

  let isLowQuality = initialLowQuality;

  const trG = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trM = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  const lx = MIRROR_LAKE_BOUNDS.cx; // 7.0
  const lz = MIRROR_LAKE_BOUNDS.cz; // -10.0
  const waterY = MIRROR_LAKE_BOUNDS.waterY; // 0.92

  // -------------------------------------------------------------------------
  // 04. THE LILY POND — Planar Reflection + Clear Teal Foreground -> Night Stars
  // -------------------------------------------------------------------------
  // Keep 256x256 cheaper reflection target on Low quality and 512x512 on Medium/High (linear HalfFloat for OutputPass!)
  const reflRT = new THREE.WebGLRenderTarget(initialLowQuality ? 256 : 512, initialLowQuality ? 256 : 512, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.HalfFloatType,
  });
  const reflCam = new THREE.PerspectiveCamera();
  const reflMatrix = new THREE.Matrix4();
  let reflFrameSkip = 0;

  const ripples: THREE.Vector4[] = Array.from({ length: 8 }, () => new THREE.Vector4(999, 999, -99, 0));
  let rippleIdx = 0;
  let totalRipples = 0;
  let constellationBlend = 0;

  // River pebbles scattered across the shallow foreground pool bed below the jetty
  const pebbleGeo = trG(new THREE.SphereGeometry(0.075, 7, 5));
  pebbleGeo.scale(1.25, 0.42, 0.95);
  const pebbleMat = trM(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.78,
      metalness: 0.04,
    })
  );
  const pebbleCount = 210;
  const pebbleInst = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbleCount);
  const dm = new THREE.Object3D();
  const pebblePalette = [
    new THREE.Color(0x4b5c58),
    new THREE.Color(0x6c6556),
    new THREE.Color(0x3a4a48),
    new THREE.Color(0x7e7666),
    new THREE.Color(0x546152),
  ];
  for (let i = 0; i < pebbleCount; i++) {
    // Cluster pebbles richly in front of the larch jetty & around shallow margins
    const nearJetty = i < 145;
    const px = nearJetty ? -2.2 + rng() * 8.6 : lx + (rng() - 0.5) * 16.5;
    const pz = nearJetty ? -13.6 + rng() * 8.8 : lz + (rng() - 0.5) * 13.0;
    const ell = Math.hypot((px - lx) / 9.2, (pz - lz) / 7.2);
    if (ell > 0.96) {
      dm.scale.setScalar(0.001);
      dm.position.set(lx, 0.4, lz);
    } else {
      const bedY = 0.52 + Math.min(0.2, ell * 0.18);
      dm.position.set(px, bedY, pz);
      dm.rotation.set((rng() - 0.5) * 0.25, rng() * Math.PI * 2, (rng() - 0.5) * 0.25);
      const sc = 0.55 + rng() * 1.35;
      dm.scale.set(sc * (0.85 + rng() * 0.35), sc * (0.7 + rng() * 0.5), sc * (0.85 + rng() * 0.35));
    }
    dm.updateMatrix();
    pebbleInst.setMatrixAt(i, dm.matrix);
    pebbleInst.setColorAt(i, pebblePalette[i % pebblePalette.length]);
  }
  pebbleInst.instanceMatrix.needsUpdate = true;
  if (pebbleInst.instanceColor) pebbleInst.instanceColor.needsUpdate = true;
  group.add(pebbleInst);

  // Lightweight proxy jetty shown only during the split-second before koi-pond.glb streams
  const proxyJettyGroup = new THREE.Group();
  const proxyPlankMat = trM(
    new THREE.MeshStandardMaterial({
      color: 0x6b553f,
      roughness: 0.88,
    })
  );
  const proxyDeck = new THREE.Mesh(trG(new THREE.BoxGeometry(6.9, 0.08, 2.2)), proxyPlankMat);
  proxyDeck.position.set(-2.14, MIRROR_LAKE_BOUNDS.jettyFloorY - 0.04, -9.0);
  proxyJettyGroup.add(proxyDeck);
  group.add(proxyJettyGroup);

  // Animated swimmers populated when koi-pond.glb mounts
  const fishes: AnimatedFish[] = [];
  const fishTimeUniform = { value: 0 };

  // Stream & mount authored koi-pond.glb at pond center (7.0, 0.92, -10.0)
  const pondAnchor = new THREE.Group();
  pondAnchor.position.set(lx, waterY, lz);
  group.add(pondAnchor);

  void assets.loadLandmarkModel('koi-pond.glb').then((pondScene) => {
    if (!pondScene) return;
    proxyJettyGroup.visible = false;
    const inst = pondScene.clone(true);
    inst.updateMatrixWorld(true);

    // Batch repeated static meshes (188 Floating pads, 64 White water lilies, 51 Granite rocks) into InstancedMeshes
    const batchBuckets = new Map<
      string,
      { geo: THREE.BufferGeometry; mat: THREE.Material; matrices: THREE.Matrix4[]; isLily: boolean }
    >();
    const lilyCentersLocal: THREE.Vector3[] = [];
    const toRemove: THREE.Object3D[] = [];
    let fishSeed = 0;

    inst.traverse((ch) => {
      if (!(ch as THREE.Mesh).isMesh) return;
      const m = ch as THREE.Mesh;
      const name = m.name || '';
      const parentName = m.parent?.name || '';
      const fullName = `${parentName} ${name}`.toLowerCase().replace(/_/g, ' ');

      // Hide static Rippling glints mesh in favor of live dynamic shader ripples & glints
      if (fullName.includes('rippling glints') || fullName.includes('ripples')) {
        m.visible = false;
        return;
      }

      // Inject crisp animated teal-gold Voronoi caustics onto the submerged Sunlit pool bed!
      if (fullName.includes('sunlit pool bed')) {
        const baseMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(baseMat);
        baseMat.color.setHex(0x2a6c72);
        baseMat.roughness = 0.88;
        baseMat.onBeforeCompile = (shader) => {
          shader.uniforms.uTime = shared.uTime;
          shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vBedWPos;')
            .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvBedWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
          shader.fragmentShader = shader.fragmentShader
            .replace(
              '#include <common>',
              /* glsl */ `
              #include <common>
              uniform float uTime;
              varying vec3 vBedWPos;
              vec2 cHash2(vec2 p) {
                p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
                return fract(sin(p) * 43758.5453);
              }
              float voronoiCaustic(vec2 p, float t) {
                vec2 n = floor(p);
                vec2 f = fract(p);
                float md1 = 8.0;
                float md2 = 8.0;
                for (int j = -1; j <= 1; j++) {
                  for (int i = -1; i <= 1; i++) {
                    vec2 g = vec2(float(i), float(j));
                    vec2 o = cHash2(n + g);
                    o = 0.5 + 0.42 * sin(t * 1.15 + 6.2831 * o);
                    vec2 r = g + o - f;
                    float d = dot(r, r);
                    if (d < md1) { md2 = md1; md1 = d; }
                    else if (d < md2) { md2 = d; }
                  }
                }
                return smoothstep(0.22, 0.015, sqrt(md2) - sqrt(md1));
              }
              `
            )
            .replace(
              '#include <map_fragment>',
              /* glsl */ `
              #include <map_fragment>
              float c1 = voronoiCaustic(vBedWPos.xz * 1.18 + vec2(uTime * 0.05, -uTime * 0.03), uTime);
              float c2 = voronoiCaustic(vBedWPos.xz * 1.85 - vec2(uTime * 0.035, uTime * 0.045), uTime * 1.2 + 2.1);
              float caus = c1 * 0.68 + c2 * 0.45;
              // Fade caustics gently into deep starry water toward eastern half
              float shallowFactor = 1.0 - smoothstep(1.5, 10.5, vBedWPos.x);
              diffuseColor.rgb = mix(vec3(0.035, 0.14, 0.165), diffuseColor.rgb * vec3(0.45, 0.95, 0.96), 0.72);
              diffuseColor.rgb += vec3(0.30, 0.62, 0.58) * caus * (0.38 + 0.62 * shallowFactor);
              `
            );
        };
        baseMat.customProgramCacheKey = () => 'kumaon-caustic-pool-bed-v1';
        m.material = baseMat;
        m.receiveShadow = true;
        return;
      }

      // Warm glowing amber jetty lamps
      if (fullName.includes('jetty lamps')) {
        const lampMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(lampMat);
        lampMat.emissive = new THREE.Color(0xffb454);
        lampMat.emissiveIntensity = 1.15;
        m.material = lampMat;
        return;
      }

      // Animated swimming Koi & Inkfish (keep strictly underwater & inside pond bank!)
      if (fullName.includes('koi') || fullName.includes('inkfish')) {
        fishSeed++;
        const node = m.parent && m.parent !== inst ? m.parent : m;
        const fishMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(fishMat);
        fishMat.roughness = 0.34;
        const phaseOffset = fishSeed * 1.73;
        fishMat.onBeforeCompile = (shader) => {
          shader.uniforms.uFishTime = fishTimeUniform;
          shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nuniform float uFishTime;')
            .replace(
              '#include <begin_vertex>',
              /* glsl */ `
              #include <begin_vertex>
              // +X is fish nose (+0.235), -X is tail fin (-0.285): smooth travelling S-wave down body & tail!
              float tailWeight = smoothstep(0.16, -0.285, transformed.x);
              float bodyWave = sin(uFishTime * 6.4 + ${phaseOffset.toFixed(3)} - transformed.x * 10.5);
              transformed.z += bodyWave * 0.048 * tailWeight;
              `
            );
        };
        fishMat.customProgramCacheKey = () => `koi-swim-${fishSeed % 7}`;
        m.material = fishMat;
        m.castShadow = false;

        // Compute pondAnchor-local coordinates
        const localPos = new THREE.Vector3();
        node.getWorldPosition(localPos);
        // inst hasn't been offset yet, so localPos is relative to inst root (0,0,0) = pondAnchor!
        const hx = Math.max(-5.8, Math.min(6.2, localPos.x));
        const hz = Math.max(-4.6, Math.min(4.6, localPos.z));
        // Vary depth across -0.145 .. -0.255 below waterY (dorsal fin top +0.099*s stays <= -0.035 strictly below surface!)
        const depthY = -0.145 - (fishSeed % 6) * 0.019;
        const isNearDock = hx < -1.5;
        const orbitRx = isNearDock ? 0.65 + (fishSeed % 4) * 0.28 : 0.95 + (fishSeed % 5) * 0.36;
        const orbitRz = isNearDock ? 0.55 + (fishSeed % 3) * 0.25 : 0.78 + (fishSeed % 4) * 0.32;
        const dir = fishSeed % 2 === 0 ? 1 : -1;
        const speed = 0.22 + (fishSeed % 5) * 0.048;
        const sc = node.scale.x || m.scale.x || 1.0;

        // Reparent mesh directly to pondAnchor for clean direct transform updates
        const fishMesh = new THREE.Mesh(m.geometry, fishMat);
        fishMesh.scale.setScalar(sc);
        pondAnchor.add(fishMesh);
        toRemove.push(m);

        fishes.push({
          mesh: fishMesh,
          homeX: hx,
          homeZ: hz,
          depthY,
          orbitRx,
          orbitRz,
          speed,
          dir,
          phase: fishSeed * 1.19,
          wobbleFreq: 0.7 + (fishSeed % 4) * 0.22,
          baseScale: sc,
        });
        return;
      }

      // Batch Floating pad, White water lily, and Granite shore boulders by prototype class (collapses 303 meshes -> 5 draw calls!)
      const isPad = fullName.includes('floating pad');
      const isLily = fullName.includes('white water lily');
      const isGranite0 = fullName.includes('granite 0');
      const isGranite2 = fullName.includes('granite 2');
      const isGranite5 = fullName.includes('granite 5') || (fullName.includes('granite') && !isGranite0 && !isGranite2);
      if (isPad || isLily || isGranite0 || isGranite2 || isGranite5) {
        const mat = Array.isArray(m.material) ? m.material[0] : m.material;
        const key = isPad ? 'pad' : isLily ? 'lily' : isGranite0 ? 'g0' : isGranite2 ? 'g2' : 'g5';
        let bucket = batchBuckets.get(key);
        if (!bucket) {
          bucket = { geo: m.geometry, mat, matrices: [], isLily };
          batchBuckets.set(key, bucket);
        }
        m.updateWorldMatrix(true, false);
        bucket.matrices.push(m.matrixWorld.clone());
        if (isLily) {
          const wp = new THREE.Vector3().setFromMatrixPosition(m.matrixWorld);
          lilyCentersLocal.push(wp);
        }
        toRemove.push(m);
        return;
      }

      // Remaining hero pond meshes (Larch jetty, Coir and lantern caps, Rushes and cattails)
      m.castShadow = !isLowQuality;
      m.receiveShadow = true;
    });

    toRemove.forEach((obj) => obj.removeFromParent());

    batchBuckets.forEach((bucket) => {
      if (!bucket.matrices.length) return;
      let matToUse = bucket.mat;
      if (bucket.isLily) {
        const petalMat = bucket.mat.clone() as THREE.MeshStandardMaterial;
        trM(petalMat);
        petalMat.color.setHex(0xfbf6ea);
        petalMat.emissive = new THREE.Color(0x282116);
        petalMat.emissiveIntensity = 0.14;
        petalMat.roughness = 0.52;
        matToUse = petalMat;
      }
      const im = new THREE.InstancedMesh(bucket.geo, matToUse, bucket.matrices.length);
      for (let i = 0; i < bucket.matrices.length; i++) {
        im.setMatrixAt(i, bucket.matrices[i]);
      }
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
      im.receiveShadow = true;
      im.castShadow = !isLowQuality && !bucket.isLily;
      pondAnchor.add(im);
    });

    // Crisp golden-yellow stamen crowns inside every ivory water lily (matching Koi.jpg & Section 3.4!)
    if (lilyCentersLocal.length > 0) {
      const stamenGeo = trG(new THREE.SphereGeometry(0.028, 7, 6));
      stamenGeo.scale(1.15, 0.72, 1.15);
      const stamenMat = trM(
        new THREE.MeshStandardMaterial({
          color: 0xf2ba2c,
          emissive: 0x5c3c06,
          emissiveIntensity: 0.25,
          roughness: 0.55,
        })
      );
      const stamenInst = new THREE.InstancedMesh(stamenGeo, stamenMat, lilyCentersLocal.length);
      for (let i = 0; i < lilyCentersLocal.length; i++) {
        const c = lilyCentersLocal[i];
        dm.position.set(c.x, c.y + 0.058, c.z);
        dm.rotation.set(0, i * 0.7, 0);
        dm.scale.setScalar(1.0);
        dm.updateMatrix();
        stamenInst.setMatrixAt(i, dm.matrix);
      }
      stamenInst.instanceMatrix.needsUpdate = true;
      pondAnchor.add(stamenInst);
    }

    pondAnchor.add(inst);
  });

  // Subtle warm lantern glow at the end of the Larch Jetty
  const jettyGlow = new THREE.PointLight(0xffb860, 1.65, 7.5, 1.8);
  jettyGlow.position.set(1.25, 1.92, -9.0);
  group.add(jettyGlow);

  // Water surface mesh & linear shader (clear teal foreground -> dark reflected woodland + night stars!)
  const waterGeo = trG(new THREE.CircleGeometry(10.35, 72));
  waterGeo.rotateX(-Math.PI * 0.5);
  waterGeo.scale(1.0, 1.0, 8.08 / 10.35);

  const waterMat = trM(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: shared.uTime,
        uSunDir: shared.uSunDir,
        uNormalMap: { value: assets.proceduralTex.waterNormal },
        uReflTex: { value: reflRT.texture },
        uReflMatrix: { value: reflMatrix },
        uUseRefl: { value: 1.0 },
        uRipples: { value: ripples },
        uConstellation: { value: 0.0 },
      },
      vertexShader: /* glsl */ `
        uniform mat4 uReflMatrix;
        varying vec3 vWPos;
        varying vec4 vReflUv;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWPos = wp.xyz;
          vReflUv = uReflMatrix * wp;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime, uUseRefl, uConstellation;
        uniform vec3 uSunDir;
        uniform sampler2D uNormalMap, uReflTex;
        uniform vec4 uRipples[8];
        varying vec3 vWPos;
        varying vec4 vReflUv;

        float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

        float segDist(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
          return length(pa - ba * h);
        }

        void main() {
          vec2 uv1 = vWPos.xz * 0.21 + vec2(uTime * 0.014, uTime * 0.008);
          vec2 uv2 = vWPos.xz * 0.34 - vec2(uTime * 0.011, -uTime * 0.015);
          vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
          vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
          vec2 rippleDisp = vec2(0.0);
          float rippleStarPull = 0.0;
          float rippleCrest = 0.0;

          for (int i = 0; i < 8; i++) {
            vec4 rp = uRipples[i];
            float age = uTime - rp.z;
            if (age > 0.0 && age < 6.2) {
              vec2 d = vWPos.xz - rp.xy;
              float dist = length(d) + 0.001;
              float ringR = age * 1.48;
              float env = exp(-abs(dist - ringR) * 2.3) * exp(-age * 0.48);
              float wave = sin((dist - ringR) * 17.5) * env;
              rippleDisp += (d / dist) * wave * 0.16;
              rippleCrest += max(0.0, wave) * 0.85;
              // Inside & along the expanding ripple ring, pull the night-sky stars toward the jetty!
              float wake = smoothstep(ringR + 0.8, max(0.0, ringR - 2.6), dist) * exp(-age * 0.42);
              rippleStarPull = max(rippleStarPull, clamp(env * 1.35 + wake * 0.72, 0.0, 1.0));
            }
          }

          vec3 N = normalize(vec3((n1.x + n2.x) * 0.075 + rippleDisp.x, 1.0, (n1.y + n2.y) * 0.075 + rippleDisp.y));
          vec3 V = normalize(cameraPosition - vWPos);
          vec3 R = reflect(-V, N);
          float fresnel = 0.18 + 0.82 * pow(1.0 - max(dot(N, V), 0.0), 3.0);

          // Distance from Larch Jetty tip (1.1, -9.0): foreground stays crystal-clear teal so pebbles & koi shine through!
          float jettyNear = 1.0 - smoothstep(1.8, 8.6, length((vWPos.xz - vec2(1.1, -9.0)) / vec2(1.05, 0.88)));
          float ellip = length((vWPos.xz - vec2(${lx.toFixed(2)}, ${lz.toFixed(2)})) / vec2(9.85, 7.78));
          float bankShallow = smoothstep(0.76, 0.98, ellip);
          float shallowClarity = clamp(max(jettyNear * 0.92, bankShallow * 0.62) - rippleStarPull * 0.56, 0.0, 0.94);

          // Impossible daylight reflection of a star-filled midnight sky farther out (+ pulled inward by ripples!)
          vec2 pullShift = normalize(vec2(1.2, -9.0) - vWPos.xz + vec2(0.001)) * rippleStarPull * 0.55;
          vec2 starUv = R.xz / (abs(R.y) + 0.25) * 19.0 + N.xz * 0.95 - pullShift;
          vec2 cell = floor(starUv);
          vec2 f = fract(starUv) - 0.5;
          float rnd = wHash(cell);
          vec2 sOff = vec2(wHash(cell + 3.7) - 0.5, wHash(cell + 9.1) - 0.5) * 0.40;
          float twinkle = 0.70 + 0.30 * sin(uTime * 2.1 + rnd * 42.0);
          float starBright = smoothstep(0.912, 0.986, rnd) * exp(-dot(f - sOff, f - sOff) * 34.0) * twinkle;

          vec2 starUv2 = R.xz / (abs(R.y) + 0.22) * 36.0 + N.xz * 0.75 - pullShift * 1.3;
          vec2 cell2 = floor(starUv2);
          vec2 f2 = fract(starUv2) - 0.5;
          float rnd2 = wHash(cell2 + 19.4);
          float starFine = smoothstep(0.885, 0.978, rnd2) * exp(-dot(f2, f2) * 28.0) * 0.62;

          float milkyBand = exp(-pow(R.x * 0.66 - R.z * 0.52 + 0.08, 2.0) * 6.0);
          vec3 nightSky = vec3(0.014, 0.032, 0.072) + vec3(0.11, 0.17, 0.30) * milkyBand * 0.42;
          nightSky += vec3(0.98, 0.94, 0.84) * (starBright * 2.45 + starFine * 1.05);
          nightSky += vec3(0.38, 0.58, 0.88) * (starBright * 0.85 + starFine * 0.48);

          // Three-ripple constellation (three primary motif stars + faint celestial threads out on the pond!)
          if (uConstellation > 0.005) {
            vec2 cp = vWPos.xz + N.xz * 0.28;
            vec2 s1 = vec2(6.15, -10.35);
            vec2 s2 = vec2(7.95, -9.05);
            vec2 s3 = vec2(9.85, -9.75);
            vec2 s4 = vec2(8.55, -7.85);
            vec2 s5 = vec2(10.85, -8.55);
            float cStars =
              exp(-dot(cp - s1, cp - s1) * 14.0) * 1.25 +
              exp(-dot(cp - s2, cp - s2) * 12.0) * 1.45 +
              exp(-dot(cp - s3, cp - s3) * 14.0) * 1.30 +
              exp(-dot(cp - s4, cp - s4) * 22.0) * 0.72 +
              exp(-dot(cp - s5, cp - s5) * 22.0) * 0.68;
            float cLines =
              exp(-segDist(cp, s1, s2) * 20.0) +
              exp(-segDist(cp, s2, s3) * 20.0) +
              exp(-segDist(cp, s2, s4) * 24.0) * 0.65 +
              exp(-segDist(cp, s3, s5) * 24.0) * 0.65;
            float pulse = 0.86 + 0.14 * sin(uTime * 1.8);
            nightSky += (vec3(1.15, 1.02, 0.76) * cStars + vec3(0.38, 0.62, 0.86) * cLines * 0.28) * uConstellation * pulse;
          }

          vec3 deepRefl = nightSky;
          if (uUseRefl > 0.5) {
            vec2 projUv = vReflUv.xy / max(0.001, vReflUv.w) + N.xz * 0.028;
            vec3 realRefl = texture2D(uReflTex, clamp(projUv, 0.002, 0.998)).rgb;
            float lum = dot(realRefl, vec3(0.2126, 0.7152, 0.0722));
            float isSkyRefl = smoothstep(0.11, 0.42, lum);
            // Dark reflected pine/oak silhouettes framing crisp night stars where sky reflects!
            deepRefl = mix(realRefl * vec3(0.34, 0.44, 0.52), nightSky, clamp(isSkyRefl * 0.95 + 0.26, 0.0, 1.0));
          }

          // Clear glacial-teal water body in shallow dock foreground blending smoothly to starry night water farther out
          vec3 tealShallow = vec3(0.024, 0.145, 0.165) + vec3(0.04, 0.16, 0.15) * fresnel;
          vec3 deepWater = mix(vec3(0.012, 0.045, 0.072), deepRefl, clamp(fresnel * 0.90 + 0.22, 0.0, 1.0));
          vec3 col = mix(deepWater, tealShallow, shallowClarity * 0.84);
          // Even in the clear foreground, keep subtle reflected starlight glints when ripples pull stars inward
          col += nightSky * rippleStarPull * 0.45;

          // Subtle late-afternoon sun glint + pale ripple ring sheen (linear space for OutputPass!)
          vec3 H = normalize(normalize(uSunDir) + V);
          col += vec3(0.95, 0.78, 0.48) * pow(max(dot(N, H), 0.0), 130.0) * 0.36;
          col += vec3(0.32, 0.52, 0.54) * rippleCrest * 0.28;

          float edgeFade = smoothstep(1.03, 0.89, ellip);
          float targetAlpha = mix(0.91, 0.26, shallowClarity);
          gl_FragColor = vec4(col, edgeFade * targetAlpha);
        }
      `,
    })
  );

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(lx, waterY, lz);
  waterMesh.renderOrder = 2;
  waterMesh.name = 'MirrorLakeSurface';
  group.add(waterMesh);

  // -------------------------------------------------------------------------
  // 05. THE MEMORY OAK ([28.0, 1.9524, -27.0], Reading Bench [27.8, 2.066, -29.51], Swing [23.66, 2.48, -26.95])
  // -------------------------------------------------------------------------
  const atx = 28.0;
  const atz = -27.0;
  const aty = 1.95239;

  const oakAnchor = new THREE.Group();
  oakAnchor.position.set(atx, aty, atz);
  group.add(oakAnchor);

  // Trunk & carved reading bench collision cylinders
  colliders.push({ x: atx, z: atz, radius: 1.52, minY: aty - 0.5, maxY: aty + 6.0 });

  // Swing pivot anchored directly inside the heavy horizontal oak bough at world (23.66, 8.38, -26.95)!
  const swingAnchorWorld = new THREE.Vector3(23.66, 8.38, -26.95);
  const ropeLen = swingAnchorWorld.y - 2.48; // 5.90 m down to cedar seat
  const swingPivot = new THREE.Group();
  swingPivot.position.copy(swingAnchorWorld);
  group.add(swingPivot);

  // Lightweight proxy swing & bench while memory-oak.glb streams
  const proxyOakGroup = new THREE.Group();
  const proxySeat = new THREE.Mesh(
    trG(new THREE.BoxGeometry(1.45, 0.06, 0.48)),
    trM(new THREE.MeshStandardMaterial({ color: 0x8b623c, roughness: 0.85 }))
  );
  proxySeat.position.set(0, -ropeLen, 0);
  proxyOakGroup.add(proxySeat);
  swingPivot.add(proxyOakGroup);

  void assets.loadLandmarkModel('memory-oak.glb').then((oakScene) => {
    if (!oakScene) return;
    proxyOakGroup.visible = false;
    const inst = oakScene.clone(true);
    const toDetach: THREE.Mesh[] = [];

    inst.traverse((ch) => {
      if (!(ch as THREE.Mesh).isMesh) return;
      const m = ch as THREE.Mesh;
      const nm = `${m.parent?.name || ''} ${m.name || ''}`.toLowerCase().replace(/_/g, ' ');

      // Hide static Falling upwards leaf mesh (we animate 140 live rising/falling leaves!)
      if (nm.includes('falling upwards')) {
        m.visible = false;
        return;
      }

      // Extract Swing | ropes and cedar seat so it pivots smoothly around the bough at (23.66, 8.38, -26.95)!
      if (nm.includes('swing')) {
        toDetach.push(m);
        return;
      }

      // Ensure twisted Ancient oak bark grain is readable in cool sky shadow
      if (nm.includes('ancient oak')) {
        const barkMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(barkMat);
        barkMat.roughness = 0.88;
        barkMat.envMapIntensity = 0.52;
        m.material = barkMat;
      }

      m.castShadow = !isLowQuality;
      m.receiveShadow = true;
    });

    for (const swingMesh of toDetach) {
      const swingGeo = trG(swingMesh.geometry.clone());
      // Swing vertices are in world coords [22.885..24.435, 2.412..8.478, -27.436..-26.484];
      // shift them to swingAnchorWorld (23.66, 8.38, -26.95) so rotation.x swings around the bough!
      swingGeo.translate(-swingAnchorWorld.x, -swingAnchorWorld.y, -swingAnchorWorld.z);
      const swingMat = Array.isArray(swingMesh.material) ? swingMesh.material[0] : swingMesh.material;
      const liveSwing = new THREE.Mesh(swingGeo, swingMat);
      liveSwing.castShadow = !isLowQuality;
      liveSwing.receiveShadow = true;
      swingPivot.add(liveSwing);
      swingMesh.removeFromParent();
    }

    oakAnchor.add(inst);
  });

  const swingSeatWorldPos = new THREE.Vector3(23.66, 2.54, -26.95);
  const readingBenchBookPos = new THREE.Vector3(27.80, 2.62, -29.51);

  // Wildflowers & soft meadow grass tufts around the Memory Oak roots & carved Reading Bench (matching Tree.jpg!)
  const meadowGrassGeo = trG(new THREE.ConeGeometry(0.032, 0.34, 4));
  meadowGrassGeo.translate(0, 0.17, 0);
  const meadowGrassMat = trM(new THREE.MeshStandardMaterial({ color: 0x4b632d, roughness: 0.88 }));
  const grassCount = initialLowQuality ? 90 : 200;
  const grassInst = new THREE.InstancedMesh(meadowGrassGeo, meadowGrassMat, grassCount);
  for (let i = 0; i < grassCount; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = 1.6 + rng() * 5.8;
    const gx = atx + Math.cos(ang) * rad;
    const gz = atz + Math.sin(ang) * rad;
    const gy = assets.terrain.getHeight(gx, gz);
    dm.position.set(gx, gy - 0.02, gz);
    dm.rotation.set((rng() - 0.5) * 0.24, rng() * Math.PI * 2, (rng() - 0.5) * 0.24);
    dm.scale.set(0.8 + rng() * 0.7, 0.65 + rng() * 0.85, 0.8 + rng() * 0.7);
    dm.updateMatrix();
    grassInst.setMatrixAt(i, dm.matrix);
  }
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  // 140 golden-amber oak leaves around The Memory Oak — gently falling, then floating UPWARDS when seated!
  const leafCount = initialLowQuality ? 70 : 140;
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, -0.065);
  leafShape.quadraticCurveTo(0.055, -0.02, 0.042, 0.032);
  leafShape.quadraticCurveTo(0.015, 0.072, 0, 0.088);
  leafShape.quadraticCurveTo(-0.015, 0.072, -0.042, 0.032);
  leafShape.quadraticCurveTo(-0.055, -0.02, 0, -0.065);
  const leafGeo = trG(new THREE.ShapeGeometry(leafShape));
  const leafMat = trM(
    new THREE.MeshStandardMaterial({
      color: 0xc89a3e,
      emissive: 0x3b280b,
      emissiveIntensity: 0.16,
      side: THREE.DoubleSide,
      roughness: 0.7,
    })
  );
  const leafInst = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  const leafState = Array.from({ length: leafCount }, () => ({
    x: atx - 1.5 + (rng() - 0.5) * 14.5,
    y: aty + 0.35 + rng() * 10.5,
    z: atz + (rng() - 0.5) * 13.5,
    ph: rng() * Math.PI * 2,
    spd: 0.42 + rng() * 0.52,
    spin: (rng() - 0.5) * 2.3,
  }));
  group.add(leafInst);

  let leavesRising = false;
  let leafDirBlend = -1; // -1 falling, +1 floating upwards!

  const triggerRipple = (wx: number, wz: number): number => {
    ripples[rippleIdx].set(wx, wz, shared.uTime.value, 1.0);
    rippleIdx = (rippleIdx + 1) % ripples.length;
    totalRipples += 1;
    return totalRipples;
  };

  // Real-time planar reflection camera pass (culls distant flower garden; uses cheaper half-rate 256px target on Low quality!)
  const renderReflection = (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hideFarGroup?: THREE.Object3D | null
  ) => {
    if (isLowQuality) {
      reflFrameSkip = (reflFrameSkip + 1) % 3;
      if (reflFrameSkip !== 0) return;
    }
    reflCam.copy(camera);
    reflCam.position.y = 2 * waterY - camera.position.y;
    const look = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).add(camera.position);
    look.y = 2 * waterY - look.y;
    reflCam.up.set(0, 1, 0);
    reflCam.lookAt(look);
    reflCam.updateMatrixWorld();
    reflCam.updateProjectionMatrix();

    reflMatrix.set(0.5, 0.0, 0.0, 0.5, 0.0, 0.5, 0.0, 0.5, 0.0, 0.0, 0.5, 0.5, 0.0, 0.0, 0.0, 1.0);
    reflMatrix.multiply(reflCam.projectionMatrix);
    reflMatrix.multiply(reflCam.matrixWorldInverse);

    const prevTarget = renderer.getRenderTarget();
    const prevVis = waterMesh.visible;
    const prevPebbles = pebbleInst.visible;
    const prevFarVis = hideFarGroup ? hideFarGroup.visible : false;
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    waterMesh.visible = false;
    pebbleInst.visible = false;
    if (hideFarGroup) hideFarGroup.visible = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(reflRT);
    renderer.clear();
    renderer.render(scene, reflCam);
    renderer.setRenderTarget(prevTarget);
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    waterMesh.visible = prevVis;
    pebbleInst.visible = prevPebbles;
    if (hideFarGroup) hideFarGroup.visible = prevFarVis;
  };

  const setLowQuality = (low: boolean) => {
    if (isLowQuality === low) return;
    isLowQuality = low;
    const sz = low ? 256 : 512;
    reflRT.setSize(sz, sz);
  };

  const getSwingCameraPose = (t: number, outPos: THREE.Vector3, outLook: THREE.Vector3) => {
    const swingAngle = Math.sin(t * 0.92) * 0.21;
    swingPivot.rotation.x = swingAngle;
    swingPivot.updateMatrixWorld(true);
    const localHead = new THREE.Vector3(0, -ropeLen + 0.98, 0.16);
    localHead.applyMatrix4(swingPivot.matrixWorld);
    outPos.copy(localHead);
    // Framed view through foliage down to The Lily Pond & across to the Kumaon hills!
    outLook.set(lx + 1.5, waterY + 2.1, lz - 1.5);
  };

  const update = (t: number, dt: number) => {
    fishTimeUniform.value = t;

    // Smoothly illuminate the 3-star pond constellation once 3 disturbances occur
    const targetConst = totalRipples >= 3 ? 1.0 : 0.0;
    if (constellationBlend !== targetConst) {
      constellationBlend += (targetConst - constellationBlend) * Math.min(1, dt * 1.15);
      waterMat.uniforms.uConstellation.value = constellationBlend;
    }

    // Update all 34 swimming koi & inkfish along smooth underwater paths inside the elliptical bank!
    for (let i = 0; i < fishes.length; i++) {
      const f = fishes[i];
      const ang = t * (f.speed / Math.max(0.45, (f.orbitRx + f.orbitRz) * 0.5)) * f.dir + f.phase;
      const wob = Math.sin(t * f.wobbleFreq + f.phase) * 0.18;
      let fx = f.homeX + Math.cos(ang) * f.orbitRx + Math.sin(ang * 2.0) * 0.14;
      let fz = f.homeZ + Math.sin(ang) * f.orbitRz + wob;

      // Velocity tangent for natural nose-first heading (+X is nose!)
      const dAng = 0.04 * f.dir;
      let nx = f.homeX + Math.cos(ang + dAng) * f.orbitRx + Math.sin((ang + dAng) * 2.0) * 0.14;
      let nz = f.homeZ + Math.sin(ang + dAng) * f.orbitRz + wob;

      // Keep every fish strictly inside the pond bank ellipse & clear of shallow margins
      const maxRx = 7.75;
      const maxRz = 5.95;
      const ell = Math.hypot(fx / maxRx, fz / maxRz);
      if (ell > 0.92) {
        const s = 0.92 / ell;
        fx *= s;
        fz *= s;
      }
      const ellNext = Math.hypot(nx / maxRx, nz / maxRz);
      if (ellNext > 0.92) {
        const s = 0.92 / ellNext;
        nx *= s;
        nz *= s;
      }

      // Subtle vertical glide strictly below waterY (dorsal fin top <= -0.035 below surface, belly above pool bed!)
      const fy = Math.min(-0.135, Math.max(-0.26, f.depthY + Math.sin(t * 0.8 + f.phase) * 0.015));
      f.mesh.position.set(fx, fy, fz);

      const vx = nx - fx;
      const vz = nz - fz;
      if (vx * vx + vz * vz > 1e-7) {
        f.mesh.rotation.set(0, Math.atan2(-vz, vx), Math.sin(t * 2.4 + f.phase) * 0.035);
      }
    }

    // Gentle breeze sway on empty cedar swing
    if (!leavesRising) {
      swingPivot.rotation.x = Math.sin(t * 0.84) * 0.045;
    }

    // Rising vs falling leaves smooth reversal around The Memory Oak
    const targetDir = leavesRising ? 1.0 : -1.0;
    leafDirBlend += (targetDir - leafDirBlend) * Math.min(1, dt * 1.6);

    for (let i = 0; i < leafCount; i++) {
      const ls = leafState[i];
      ls.y += ls.spd * dt * leafDirBlend * (leavesRising ? 1.15 : 0.62);
      ls.x += Math.sin(t * 0.7 + ls.ph) * dt * 0.38;
      ls.z += Math.cos(t * 0.6 + ls.ph * 1.2) * dt * 0.32;
      if (ls.y < aty + 0.12) ls.y = aty + 10.8;
      if (ls.y > aty + 11.4) ls.y = aty + 0.25;
      dm.position.set(ls.x, ls.y, ls.z);
      dm.rotation.set(t * ls.spin + ls.ph, t * 0.8 + ls.ph, Math.sin(t + ls.ph) * 0.7);
      dm.scale.setScalar(1);
      dm.updateMatrix();
      leafInst.setMatrixAt(i, dm.matrix);
    }
    leafInst.instanceMatrix.needsUpdate = true;
  };

  return {
    group,
    waterMesh,
    dockPos: new THREE.Vector3(0.85, MIRROR_LAKE_BOUNDS.jettyFloorY + 0.05, -9.0),
    swingSeatWorldPos,
    readingBenchBookPos,
    triggerRipple,
    getRippleCount: () => totalRipples,
    isConstellationAwakened: () => totalRipples >= 3,
    setRisingLeaves: (rising: boolean) => {
      leavesRising = rising;
    },
    setLowQuality,
    getSwingCameraPose,
    renderReflection,
    colliders,
    update,
    dispose: () => {
      reflRT.dispose();
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
