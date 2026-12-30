import * as THREE from 'three';
import type { GardenAssets } from './assets';
import type { GardenSharedUniforms } from './materials';

export interface RidgeAndEndingResult {
  group: THREE.Group;
  benchPos: THREE.Vector3;
  gatewayPos: THREE.Vector3;
  setConstellationAwakened: (awakened: boolean) => void;
  getBenchCameraPose: (outPos: THREE.Vector3, outLook: THREE.Vector3) => void;
  update: (t: number, dt: number, playerPos: THREE.Vector3) => { doorwayReveal: number };
  dispose: () => void;
}

/**
 * 06 — THE IRIS / EDGE OF DREAMS (arrival [48.5, 5.2, 1.5], sculpture [53.0, 5.323, 1.0])
 * High Kumaon ridge viewpoint above a drifting sea of sunlit clouds overlooking layered
 * Himalayan ridges, with a distinct weathered ridge lookout bench and the curled copper
 * spiral Iris Sculpture (`iris-sculpture.glb`) featuring teal verdigris patina, radial fibres,
 * a star-filled pupil repeating the 3-ripple pond constellation, and a tiny corneal reflection
 * of the opening golden/peach tulips appearing as the visitor approaches.
 */
export function buildRidgeAndEnding(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): RidgeAndEndingResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const trG = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trM = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  const sx = 53.0;
  const sz = 1.0;
  const sy = 5.323;

  // 1. Multi-layered sweeping Kumaon / Himalayan Foothill Ridges (linear output for single-pass OutputPass!)
  const makeRidgeArc = (
    distX: number,
    spanZ: number,
    baseH: number,
    peakH: number,
    colorHex: string,
    seed: number,
    fogMix: number,
    snowStart: number
  ) => {
    const segs = 128;
    const g = new THREE.PlaneGeometry(spanZ, 80, segs, 14);
    g.rotateX(-Math.PI * 0.5);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const pz = pos.getZ(i);
      const u = px / (spanZ * 0.5);
      const ridgeCrest = Math.exp(-Math.pow(pz / 24.0, 2.0));
      const f1 = Math.sin(u * 2.4 + seed) * 0.44 + 0.48;
      const f2 = (1.0 - Math.abs(Math.sin(u * 6.2 - seed * 1.1))) * 0.34;
      const f3 = (1.0 - Math.abs(Math.cos(u * 13.7 + seed * 2.2))) * 0.16;
      const f4 = Math.sin(u * 29.0 - seed * 0.7) * 0.055;
      const profile = Math.max(0.08, f1 + f2 + f3 + f4);
      const edgeDrop = Math.max(0.18, 1.0 - Math.pow(Math.abs(u), 3.0) * 0.65);
      pos.setY(i, baseH + profile * peakH * ridgeCrest * edgeDrop);
    }
    g.computeVertexNormals();
    trG(g);
    const mat = trM(
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(colorHex) },
          uHaze: { value: new THREE.Color('#c6a47e') },
          uFogMix: { value: fogMix },
          uSnowStart: { value: snowStart },
          uSunDir: shared.uSunDir,
        },
        vertexShader: `varying vec3 vN, vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor, uHaze, uSunDir;
          uniform float uFogMix, uSnowStart;
          varying vec3 vN, vW;
          void main(){
            float ndl = max(dot(normalize(vN), normalize(uSunDir)), 0.0);
            float alt = smoothstep(-8.0, 28.0, vW.y);
            vec3 c = uColor * mix(0.55, 1.06, alt) * (0.58 + ndl * 0.62);
            float snow = smoothstep(uSnowStart, uSnowStart + 16.0, vW.y) * smoothstep(0.35, 0.85, normalize(vN).y);
            c = mix(c, vec3(0.94, 0.84, 0.70), snow * 0.70);
            float lowMist = 1.0 - smoothstep(-10.0, 9.0, vW.y);
            c = mix(c, uHaze, clamp(uFogMix + lowMist * 0.44, 0.0, 0.90));
            gl_FragColor = vec4(c, 1.0);
          }
        `,
      })
    );
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set(distX, -14, 0);
    mesh.rotation.y = Math.PI * 0.5;
    group.add(mesh);
  };

  makeRidgeArc(118, 320, -2, 24, '#24342d', 1.4, 0.24, 32.0);
  makeRidgeArc(175, 420, 0, 38, '#2d3e4b', 3.9, 0.38, 22.0);
  makeRidgeArc(242, 520, 2, 56, '#3e4e60', 6.8, 0.52, 18.0);
  makeRidgeArc(310, 620, 6, 72, '#536273', 9.2, 0.64, 16.0);

  // 2. Eastern forested ridge drop-off + sweeping billowy Sea of Clouds
  const cliffSlopeGeo = trG(new THREE.PlaneGeometry(86, 170, 20, 24));
  cliffSlopeGeo.rotateX(-Math.PI * 0.5);
  const cPos = cliffSlopeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const lx = cPos.getX(i);
    const lz = cPos.getZ(i);
    const t = (lx + 43) / 86;
    const baseRim = assets.terrain.getHeight(58.5, Math.max(-44, Math.min(44, lz))) - 0.35;
    const drop = baseRim * (1 - t) - t * t * 22.0 + Math.sin(lz * 0.14 + t * 5.0) * 0.85 * t;
    cPos.setY(i, drop);
  }
  cliffSlopeGeo.computeVertexNormals();
  const cliffSlopeMat = trM(
    new THREE.MeshStandardMaterial({
      color: 0x222c1d,
      roughness: 0.96,
      metalness: 0.0,
    })
  );
  const cliffSlope = new THREE.Mesh(cliffSlopeGeo, cliffSlopeMat);
  cliffSlope.position.set(100, 0, 0);
  group.add(cliffSlope);

  const cloudMat = trM(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: shared.uTime },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; varying vec2 vUv;
        float ch(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float cn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y); }
        float cfbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*cn(p); p*=2.04; a*=0.5; } return v; }
        void main(){
          vec2 uv = vUv * vec2(6.5, 8.0) + vec2(uTime * 0.014, uTime * 0.006);
          float d1 = cfbm(uv);
          float d2 = cfbm(uv * 2.1 - vec2(uTime * 0.008, 0.0));
          float d = d1 * 0.68 + d2 * 0.32;
          float nearFade = smoothstep(0.0, 0.16, vUv.x);
          float farFade = smoothstep(1.0, 0.72, vUv.x);
          float sideFade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
          float blanket = mix(0.42, 1.0, smoothstep(0.24, 0.74, d));
          float alpha = blanket * nearFade * farFade * sideFade * 0.84;
          vec3 shadowCol = vec3(0.32, 0.35, 0.40);
          vec3 litCol = vec3(0.78, 0.67, 0.52);
          vec3 crestCol = vec3(0.92, 0.84, 0.72);
          vec3 col = mix(shadowCol, litCol, smoothstep(0.28, 0.70, d));
          col = mix(col, crestCol, smoothstep(0.66, 0.88, d) * 0.60);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
  );
  const seaGeo = trG(new THREE.PlaneGeometry(230, 340));
  seaGeo.rotateX(-Math.PI * 0.5);
  const sea1 = new THREE.Mesh(seaGeo, cloudMat);
  sea1.position.set(168, 1.3, 0);
  const sea2 = new THREE.Mesh(seaGeo, cloudMat);
  sea2.position.set(176, 2.75, 6);
  group.add(sea1, sea2);

  // 3. Rustic Mountain-Ridge Split-Log Lookout Bench (visually distinct from the carved bronze-inlaid oak reading bench!)
  const plankMat = trM(
    new THREE.MeshStandardMaterial({
      map: assets.pbr.weatheredPlanks.map,
      normalMap: assets.pbr.weatheredPlanks.normalMap,
      color: 0x8d765c,
      roughness: 0.92,
    })
  );
  const stoneSupportMat = trM(
    new THREE.MeshStandardMaterial({
      map: assets.pbr.stoneWall.map,
      normalMap: assets.pbr.stoneWall.normalMap,
      color: 0x76726a,
      roughness: 0.94,
    })
  );
  const benchPos = new THREE.Vector3(52.35, assets.terrain.getHeight(52.35, 5.45), 5.45);
  const bench = new THREE.Group();
  bench.position.copy(benchPos);
  bench.rotation.y = -Math.PI * 0.5 + 0.18; // angled east-southeast toward open Himalayan vista!
  const bSlab = new THREE.Mesh(trG(new THREE.BoxGeometry(1.85, 0.09, 0.52)), plankMat);
  bSlab.position.y = 0.45;
  bSlab.castShadow = !isLowQuality;
  bSlab.receiveShadow = true;
  bench.add(bSlab);
  [-0.68, 0.68].forEach((bx) => {
    const cairn = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.18, 0.23, 0.42, 7)), stoneSupportMat);
    cairn.position.set(bx, 0.21, 0);
    cairn.castShadow = !isLowQuality;
    bench.add(cairn);
  });
  group.add(bench);

  // 4. Weathered Copper & Teal Verdigris Spiral Iris Sculpture (`iris-sculpture.glb` at [53.0, 5.323, 1.0])
  const sculptureAnchor = new THREE.Group();
  sculptureAnchor.position.set(sx, sy, sz);
  group.add(sculptureAnchor);

  // Lightweight proxy spiral ring while iris-sculpture.glb streams
  const proxyIris = new THREE.Mesh(
    trG(new THREE.TorusGeometry(1.85, 0.34, 12, 32)),
    trM(new THREE.MeshStandardMaterial({ color: 0x5c6e62, roughness: 0.55, metalness: 0.65 }))
  );
  proxyIris.rotation.y = Math.PI * 0.5;
  proxyIris.position.set(0, 2.6, 0);
  sculptureAnchor.add(proxyIris);

  void assets.loadLandmarkModel('iris-sculpture.glb').then((irisScene) => {
    if (!irisScene) return;
    proxyIris.visible = false;
    const inst = irisScene.clone(true);

    inst.traverse((ch) => {
      if (!(ch as THREE.Mesh).isMesh) return;
      const m = ch as THREE.Mesh;
      const nm = `${m.parent?.name || ''} ${m.name || ''}`.toLowerCase().replace(/_/g, ' ');
      m.receiveShadow = true;
      m.castShadow = !isLowQuality && !nm.includes('constellation') && !nm.includes('fins');

      // Upgrade bright orange bronze coil into weathered Himalayan hammered copper with teal verdigris patina!
      if (nm.includes('verdigris') || nm.includes('copper')) {
        const copperMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(copperMat);
        copperMat.metalness = 0.54;
        copperMat.roughness = 0.42;
        copperMat.envMapIntensity = 1.25;
        copperMat.onBeforeCompile = (shader) => {
          shader.vertexShader = shader.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vPatinaPos;\nvarying vec3 vPatinaWNormal;')
            .replace(
              '#include <worldpos_vertex>',
              '#include <worldpos_vertex>\nvPatinaPos = transformed;\nvPatinaWNormal = normalize(mat3(modelMatrix) * objectNormal);'
            );
          shader.fragmentShader = shader.fragmentShader
            .replace(
              '#include <common>',
              /* glsl */ `
              #include <common>
              varying vec3 vPatinaPos;
              varying vec3 vPatinaWNormal;
              float pHash(vec3 p) {
                p = fract(p * 0.3183099 + 0.1);
                p *= 17.0;
                return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
              }
              float pNoise(vec3 x) {
                vec3 i = floor(x), f = fract(x);
                f = f * f * (3.0 - 2.0 * f);
                return mix(
                  mix(mix(pHash(i + vec3(0,0,0)), pHash(i + vec3(1,0,0)), f.x),
                      mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
                  mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x),
                      mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z);
              }
              `
            )
            .replace(
              '#include <color_fragment>',
              /* glsl */ `
              #include <color_fragment>
              // Apply after <color_fragment> so vertex COLOR_0 orange doesn't multiply out the green/blue verdigris channels!
              float n1 = pNoise(vPatinaPos * 2.2);
              float n2 = pNoise(vPatinaPos * 6.5);
              float rainUp = clamp(vPatinaWNormal.y * 0.5 + 0.5, 0.0, 1.0);
              float outerRim = smoothstep(1.05, 2.65, length(vPatinaPos.xy - vec2(0.0, 2.6)));
              float patinaMask = smoothstep(0.32, 0.70, n1 * 0.56 + n2 * 0.44 + rainUp * 0.22 + outerRim * 0.18);
              vec3 agedCopper = mix(diffuseColor.rgb * 1.15, vec3(0.74, 0.38, 0.20), 0.52);
              vec3 tealVerdigris = mix(vec3(0.16, 0.44, 0.40), vec3(0.29, 0.60, 0.53), n2);
              diffuseColor.rgb = mix(agedCopper, tealVerdigris, patinaMask * 0.78);
              `
            )
            .replace(
              '#include <roughnessmap_fragment>',
              /* glsl */ `
              #include <roughnessmap_fragment>
              float rn = pNoise(vPatinaPos * 2.2) * 0.60 + pNoise(vPatinaPos * 6.5) * 0.40;
              float pMaskR = smoothstep(0.30, 0.68, rn + clamp(vPatinaWNormal.y * 0.5 + 0.5, 0.0, 1.0) * 0.22);
              roughnessFactor = mix(0.36, 0.78, pMaskR);
              `
            )
            .replace(
              '#include <metalnessmap_fragment>',
              /* glsl */ `
              #include <metalnessmap_fragment>
              float mn = pNoise(vPatinaPos * 2.2) * 0.60 + pNoise(vPatinaPos * 6.5) * 0.40;
              float pMaskM = smoothstep(0.30, 0.68, mn + clamp(vPatinaWNormal.y * 0.5 + 0.5, 0.0, 1.0) * 0.22);
              metalnessFactor = mix(0.56, 0.14, pMaskM);
              `
            );
        };
        copperMat.customProgramCacheKey = () => 'kumaon-verdigris-copper-v2';
        m.material = copperMat;
        return;
      }

      // Restrained translucent sea-glass radial fins (no harsh neon white spikes!)
      if (nm.includes('radial glass fins')) {
        const finMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(finMat);
        finMat.color.setHex(0x6da69c);
        finMat.emissive = new THREE.Color(0x163834);
        finMat.emissiveIntensity = 0.22;
        finMat.roughness = 0.28;
        finMat.metalness = 0.15;
        finMat.transparent = true;
        finMat.opacity = 0.68;
        m.material = finMat;
        return;
      }

      // Restrained starlight points inside sculpture pupil
      if (nm.includes('constellation')) {
        const starMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
        trM(starMat);
        starMat.emissive = new THREE.Color(0xffe9c2);
        starMat.emissiveIntensity = 0.55;
        m.material = starMat;
      }
    });

    sculptureAnchor.add(inst);
  });

  // 5. Optical Pupil Disc flush across the sculpture's dark pupil (world [52.125, 7.938, 1.006], facing west -X):
  //    - Echoes fine radial emerald-gold iris fibres around the pupil collar
  //    - Repeats the 3-star pond constellation inside the star-filled pupil
  //    - Reveals a tiny curved reflection of the opening golden/peach tulips as the visitor approaches!
  const pupilDiscMat = trM(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: shared.uTime,
        uApproach: { value: 0.0 },
        uConstellation: { value: 0.35 },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uApproach, uConstellation;
        varying vec2 vUv;

        float iHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float segD(vec2 p, vec2 a, vec2 b) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
          return length(pa - ba * h);
        }

        void main() {
          vec2 p = (vUv - 0.5) * 2.0; // -1..1 across pupil radius 0.94 m
          float r = length(p);
          if (r > 1.0) discard;
          float ang = atan(p.y, p.x);

          // Fine radial copper-gold & teal-emerald iris collarette fibres hugging the outer rim (r = 0.76..1.0)
          float fibreWave = 0.5 + 0.5 * sin(ang * 76.0 + sin(r * 18.0) * 1.4);
          float fibreFine = 0.5 + 0.5 * cos(ang * 138.0 - r * 12.0);
          float collarMask = smoothstep(0.70, 0.84, r) * smoothstep(1.0, 0.93, r);
          vec3 fibreCol = mix(vec3(0.08, 0.30, 0.28), vec3(0.62, 0.44, 0.20), fibreWave * 0.65 + fibreFine * 0.35);

          // Deep velvet star-filled pupil repeating the 3-note pond constellation!
          vec3 col = vec3(0.010, 0.016, 0.024);
          vec2 sUv = p * 8.5;
          vec2 sc = floor(sUv);
          vec2 sf = fract(sUv) - 0.5;
          float rnd = iHash(sc);
          float st = smoothstep(0.89, 0.985, rnd) * exp(-dot(sf, sf) * 32.0) * (0.72 + 0.28 * sin(uTime * 2.0 + rnd * 30.0));
          col += vec3(0.85, 0.88, 0.96) * st * 0.75 * smoothstep(0.84, 0.65, r);

          // Exact 3-star + 2-companion constellation repeated from The Lily Pond!
          vec2 c1 = vec2(-0.34, -0.14);
          vec2 c2 = vec2(-0.04,  0.10);
          vec2 c3 = vec2( 0.28, -0.03);
          vec2 c4 = vec2( 0.08,  0.31);
          vec2 c5 = vec2( 0.44,  0.17);
          float cGlow =
            exp(-dot(p - c1, p - c1) * 260.0) * 1.2 +
            exp(-dot(p - c2, p - c2) * 230.0) * 1.45 +
            exp(-dot(p - c3, p - c3) * 260.0) * 1.25 +
            exp(-dot(p - c4, p - c4) * 380.0) * 0.75 +
            exp(-dot(p - c5, p - c5) * 380.0) * 0.70;
          float cFilaments =
            exp(-segD(p, c1, c2) * 58.0) +
            exp(-segD(p, c2, c3) * 58.0) +
            exp(-segD(p, c2, c4) * 70.0) * 0.6 +
            exp(-segD(p, c3, c5) * 70.0) * 0.6;
          col += (vec3(1.05, 0.94, 0.72) * cGlow + vec3(0.36, 0.62, 0.82) * cFilaments * 0.24) * uConstellation;

          // Tiny curved corneal reflection of the opening woodland tulips appearing as the visitor approaches!
          if (uApproach > 0.005) {
            vec2 tp = (p - vec2(-0.16, -0.22)) * vec2(2.35, 2.45);
            float winMask = smoothstep(0.96, 0.42, length(tp));
            float canopyGlow = exp(-dot(tp - vec2(0.05, 0.36), tp - vec2(0.05, 0.36)) * 4.4);
            vec3 tulipScene = vec3(0.035, 0.068, 0.028) + vec3(0.68, 0.50, 0.18) * canopyGlow * 0.62;

            // Crisp tulip cup silhouettes + upright olive stems swaying gently in corneal curvature
            float sway = sin(uTime * 1.5) * 0.022;
            vec2 centers[7];
            centers[0] = vec2(-0.34 + sway, -0.06);
            centers[1] = vec2(-0.16 - sway,  0.02);
            centers[2] = vec2( 0.02 + sway, -0.10);
            centers[3] = vec2( 0.20 - sway,  0.00);
            centers[4] = vec2( 0.36 + sway, -0.12);
            centers[5] = vec2(-0.06,  0.16);
            centers[6] = vec2( 0.14,  0.18);

            for (int k = 0; k < 7; k++) {
              vec2 d = tp - centers[k];
              // Stem below cup
              float stem = smoothstep(0.022, 0.006, abs(d.x - d.y * 0.08)) * smoothstep(0.02, -0.04, d.y) * smoothstep(-0.46, -0.10, d.y);
              tulipScene = mix(tulipScene, vec3(0.14, 0.28, 0.09), stem * 0.85);
              // Sculpted 3-petal tulip cup silhouette (wider softly notched crown, tapered base)
              vec2 cd = vec2(d.x * (1.35 - d.y * 1.4), d.y * 0.95);
              float cup = smoothstep(0.115, 0.045, length(cd));
              vec3 cupCol = (k == 0 || k == 2)
                ? vec3(1.05, 0.84, 0.22)
                : (k == 1 || k == 3)
                  ? vec3(0.98, 0.52, 0.36)
                  : (k == 4)
                    ? vec3(0.96, 0.92, 0.82)
                    : vec3(0.62, 0.13, 0.19);
              tulipScene = mix(tulipScene, cupCol, cup * 0.94);
            }

            col = mix(col, tulipScene, winMask * uApproach * 0.90);
          }

          col = mix(col, fibreCol, collarMask * 0.88);

          // Crisp subtle corneal catchlight upper-left
          float glint = exp(-dot(p - vec2(-0.34, 0.36), p - vec2(-0.34, 0.36)) * 68.0);
          col += vec3(0.86, 0.90, 0.94) * glint * 0.38;

          float alpha = smoothstep(1.0, 0.88, r) * (0.76 + 0.18 * uApproach);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
  );

  const pupilDisc = new THREE.Mesh(trG(new THREE.CircleGeometry(0.95, 48)), pupilDiscMat);
  pupilDisc.rotation.y = -Math.PI * 0.5; // faces west (-X) toward the approaching visitor!
  pupilDisc.position.set(sx - 0.875, sy + 2.615, sz + 0.006);
  pupilDisc.renderOrder = 3;
  group.add(pupilDisc);

  // Reachable ending threshold directly in front of the copper spiral pedestal
  const gatewayPos = new THREE.Vector3(50.35, assets.terrain.getHeight(50.35, 1.0) + 1.4, 1.0);
  let reveal = 0;
  let constellationTarget = 0.38; // Subtle etched stars by default; glows brightly (1.0) if awakened at The Lily Pond!

  const getBenchCameraPose = (outPos: THREE.Vector3, outLook: THREE.Vector3) => {
    outPos.set(benchPos.x + 0.08, benchPos.y + 1.22, benchPos.z);
    outLook.set(sx + 65, sy + 6.0, sz + 4.0);
  };

  const update = (_t: number, dt: number, playerPos: THREE.Vector3) => {
    const dist = Math.hypot(playerPos.x - sx, playerPos.z - sz);
    // Approaching within 11m -> 3.6m smoothly reveals the tiny reflection of the opening tulips inside the pupil!
    const targetApproach = Math.max(0.0, Math.min(1.0, 1.0 - (dist - 3.6) / 7.4));
    reveal += (targetApproach - reveal) * Math.min(1, dt * 2.2);
    pupilDiscMat.uniforms.uApproach.value = reveal;

    const curConst = pupilDiscMat.uniforms.uConstellation.value as number;
    pupilDiscMat.uniforms.uConstellation.value = curConst + (constellationTarget - curConst) * Math.min(1, dt * 1.6);

    return { doorwayReveal: reveal };
  };

  return {
    group,
    benchPos,
    gatewayPos,
    setConstellationAwakened: (awakened: boolean) => {
      constellationTarget = awakened ? 1.0 : 0.38;
    },
    getBenchCameraPose,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
