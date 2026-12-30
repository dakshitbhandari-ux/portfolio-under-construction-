import * as THREE from 'three';
import type { GardenAssets } from './assets';
import type { GardenSharedUniforms } from './materials';

export interface RidgeAndEndingResult {
  group: THREE.Group;
  benchPos: THREE.Vector3;
  gatewayPos: THREE.Vector3;
  getBenchCameraPose: (outPos: THREE.Vector3, outLook: THREE.Vector3) => void;
  update: (t: number, dt: number, playerPos: THREE.Vector3) => { doorwayReveal: number };
  dispose: () => void;
}

/**
 * 06 — EDGE OF DREAMS (arrival [51, 5.14, 1], gateway [52.9, 5.16..8.91, 1.0])
 * High mountain ridge viewpoint above a sea of moving sunlit clouds looking out across
 * layered Kumaon / Himalayan foothills, with a weathered wooden bench and a mysterious
 * stone doorway whose centre gradually transforms into the exact emerald-gold iris!
 */
export function buildRidgeAndEnding(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): RidgeAndEndingResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  const gb = assets.terrain.data.gatewayBox;
  const gx = (gb.minX + gb.maxX) * 0.5; // 52.9
  const gz = (gb.minZ + gb.maxZ) * 0.5; // 1.0
  const gy = assets.terrain.getHeight(gx, gz);

  // 1. Multi-layered sweeping Kumaon / Himalayan Foothill Ridges (smooth natural FBM silhouettes, ZERO pyramid cones!)
  const makeRidgeArc = (distX: number, spanZ: number, baseH: number, peakH: number, colorHex: string, seed: number, fogMix: number, snowStart: number) => {
    const segs = 128;
    const g = new THREE.PlaneGeometry(spanZ, 80, segs, 14);
    g.rotateX(-Math.PI * 0.5);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i); // along ridge Z span
      const pz = pos.getZ(i); // ridge thickness
      const u = px / (spanZ * 0.5);
      const ridgeCrest = Math.exp(-Math.pow(pz / 24.0, 2.0));
      // Broad layered Himalayan saddles + crisp rocky ridge facets (NOT smooth sand dunes!)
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
    const mat = trM(new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uHaze: { value: new THREE.Color('#c8a278') },
        uFogMix: { value: fogMix },
        uSnowStart: { value: snowStart },
        uSunDir: shared.uSunDir,
      },
      vertexShader: `varying vec3 vN, vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `
        uniform vec3 uColor, uHaze, uSunDir; uniform float uFogMix, uSnowStart; varying vec3 vN, vW;
        void main(){
          float ndl = max(dot(normalize(vN), normalize(uSunDir)), 0.0);
          float alt = smoothstep(-8.0, 26.0, vW.y);
          vec3 c = uColor * mix(0.55, 1.05, alt) * (0.62 + ndl * 0.65);
          float snow = smoothstep(uSnowStart, uSnowStart + 16.0, vW.y) * smoothstep(0.35, 0.85, normalize(vN).y);
          c = mix(c, vec3(0.96, 0.86, 0.72), snow * 0.72);
          float lowMist = 1.0 - smoothstep(-10.0, 8.0, vW.y);
          c = mix(c, uHaze, clamp(uFogMix + lowMist * 0.45, 0.0, 0.92));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }));
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set(distX, -14, 0);
    mesh.rotation.y = Math.PI * 0.5;
    group.add(mesh);
  };

  makeRidgeArc(118, 320, -2, 24, '#24352f', 1.4, 0.22, 32.0);
  makeRidgeArc(175, 420, 0, 38, '#2d3f4d', 3.9, 0.36, 22.0);
  makeRidgeArc(242, 520, 2, 56, '#3e4f62', 6.8, 0.50, 18.0);
  makeRidgeArc(310, 620, 6, 72, '#536275', 9.2, 0.62, 16.0);

  // 2. Eastern forested ridge drop-off + sweeping billowy Sea of Clouds (eliminates flat terrain cutoff!)
  const cliffSlopeGeo = trG(new THREE.PlaneGeometry(86, 170, 20, 24));
  cliffSlopeGeo.rotateX(-Math.PI * 0.5);
  const cPos = cliffSlopeGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const lx = cPos.getX(i); // -43..+43 -> world x 57..143
    const lz = cPos.getZ(i);
    const t = (lx + 43) / 86;
    const baseRim = assets.terrain.getHeight(58.5, Math.max(-44, Math.min(44, lz))) - 0.35;
    const drop = baseRim * (1 - t) - t * t * 22.0 + Math.sin(lz * 0.14 + t * 5.0) * 0.85 * t;
    cPos.setY(i, drop);
  }
  cliffSlopeGeo.computeVertexNormals();
  const cliffSlopeMat = trM(new THREE.MeshStandardMaterial({
    color: 0x1d2618,
    roughness: 0.96,
    metalness: 0.0,
  }));
  const cliffSlope = new THREE.Mesh(cliffSlopeGeo, cliffSlopeMat);
  cliffSlope.position.set(100, 0, 0);
  group.add(cliffSlope);

  const cloudMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: shared.uTime },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; varying vec2 vUv;
      float ch(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float cn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y); }
      float cfbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*cn(p); p*=2.04; a*=0.5; } return v; }
      void main(){
        vec2 uv = vUv * vec2(6.5, 8.0) + vec2(uTime * 0.016, uTime * 0.007);
        float d1 = cfbm(uv);
        float d2 = cfbm(uv * 2.1 - vec2(uTime * 0.009, 0.0));
        float d = d1 * 0.68 + d2 * 0.32;
        float nearFade = smoothstep(0.0, 0.14, vUv.x);
        float farFade = smoothstep(1.0, 0.72, vUv.x);
        float sideFade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
        float blanket = mix(0.46, 1.0, smoothstep(0.24, 0.74, d));
        float alpha = blanket * nearFade * farFade * sideFade * 0.88;
        vec3 shadowCol = vec3(0.46, 0.48, 0.54);
        vec3 litCol = vec3(0.98, 0.89, 0.74);
        vec3 crestCol = vec3(1.0, 0.95, 0.86);
        vec3 col = mix(shadowCol, litCol, smoothstep(0.28, 0.70, d));
        col = mix(col, crestCol, smoothstep(0.66, 0.88, d) * 0.65);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  }));
  const seaGeo = trG(new THREE.PlaneGeometry(230, 340));
  seaGeo.rotateX(-Math.PI * 0.5);
  const sea1 = new THREE.Mesh(seaGeo, cloudMat);
  sea1.position.set(168, 1.3, 0);
  const sea2 = new THREE.Mesh(seaGeo, cloudMat);
  sea2.position.set(176, 2.75, 6);
  group.add(sea1, sea2);

  // 3. Weathered wooden bench overlooking the clouds & Himalayan horizon
  const plankMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    normalMap: assets.pbr.weatheredPlanks.normalMap,
    color: 0xa88a68,
    roughness: 0.88,
  }));
  const benchPos = new THREE.Vector3(50.2, assets.terrain.getHeight(50.2, 4.6), 4.6);
  const bench = new THREE.Group();
  bench.position.copy(benchPos);
  bench.rotation.y = -Math.PI * 0.5 + 0.14; // facing east toward mountain vista!
  const bSeat = new THREE.Mesh(trG(new THREE.BoxGeometry(1.75, 0.06, 0.48)), plankMat);
  bSeat.position.y = 0.46;
  bSeat.castShadow = !isLowQuality;
  const bBack = new THREE.Mesh(trG(new THREE.BoxGeometry(1.75, 0.44, 0.06)), plankMat);
  bBack.position.set(0, 0.76, -0.22);
  bBack.rotation.x = -0.15;
  bench.add(bSeat, bBack);
  [-0.7, 0.7].forEach((bx) => {
    const legF = new THREE.Mesh(trG(new THREE.BoxGeometry(0.08, 0.46, 0.08)), plankMat);
    legF.position.set(bx, 0.23, 0.16);
    const legB = new THREE.Mesh(trG(new THREE.BoxGeometry(0.08, 0.94, 0.08)), plankMat);
    legB.position.set(bx, 0.47, -0.2);
    bench.add(legF, legB);
  });
  // Subtle warm sunset rim light kissing the weathered wooden bench facing the Himalayan peaks!
  const benchGlow = new THREE.PointLight(0xffcb84, 3.8, 8.5, 1.8);
  benchGlow.position.set(benchPos.x - 1.2, benchPos.y + 1.8, benchPos.z + 0.8);
  group.add(benchGlow);
  group.add(bench);

  // 4. Mysterious Stone Doorway (matching Valley-Layout.glb gatewayBox)
  //    Whose interior gradually transforms into the exact emerald-gold iris!
  const stoneMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.stoneWall.map,
    normalMap: assets.pbr.stoneWall.normalMap,
    roughnessMap: assets.pbr.stoneWall.roughnessMap,
    color: 0x9b9282,
    roughness: 0.9,
  }));
  const archGroup = new THREE.Group();
  archGroup.position.set(gx, gy, gz);
  const doorH = 3.55;
  const doorW = 2.15;
  const pillarGeo = trG(new THREE.BoxGeometry(0.46, doorH, 0.48));
  const leftP = new THREE.Mesh(pillarGeo, stoneMat);
  leftP.position.set(0, doorH * 0.5, -doorW * 0.5);
  leftP.castShadow = !isLowQuality;
  const rightP = new THREE.Mesh(pillarGeo, stoneMat);
  rightP.position.set(0, doorH * 0.5, doorW * 0.5);
  rightP.castShadow = !isLowQuality;
  const lintel = new THREE.Mesh(trG(new THREE.BoxGeometry(0.54, 0.44, doorW + 0.85)), stoneMat);
  lintel.position.set(0, doorH + 0.18, 0);
  lintel.castShadow = !isLowQuality;
  const threshold = new THREE.Mesh(trG(new THREE.BoxGeometry(0.68, 0.16, doorW + 0.9)), stoneMat);
  threshold.position.set(0, 0.08, 0);
  archGroup.add(leftP, rightP, lintel, threshold);

  // Transforming Procedural Living Iris portal plane inside stone doorway
  // (matches the exact emerald-gold optical stroma & warm tulip bokeh reflection from the entrance eye!)
  const irisMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: shared.uTime,
      uReveal: { value: 0.0 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uReveal;
      varying vec2 vUv;

      float iHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float iNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(iHash(i), iHash(i + vec2(1.0, 0.0)), f.x),
                   mix(iHash(i + vec2(0.0, 1.0)), iHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float iFbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 3; i++) { v += a * iNoise(p); p *= 2.03; a *= 0.5; }
        return v;
      }

      void main() {
        vec2 p = vUv - 0.5;
        // Aspect-correct to doorway (1.9 × 3.43m) so the iris renders as a PERFECT crisp circle!
        vec2 pc = vec2(p.x, p.y * 1.805);
        float r = length(pc);
        float ang = atan(pc.y, pc.x);

        float pupilR = 0.145 + sin(uTime * 1.15) * 0.008;
        float irisOuter = 0.43;
        float irisNorm = clamp((r - pupilR) / max(0.001, irisOuter - pupilR), 0.0, 1.0);

        // Organic fibrous emerald-gold stroma matching the homepage entrance iris!
        float f1 = iFbm(vec2(cos(ang) * 8.0, sin(ang) * 8.0) + r * 4.2);
        float f2 = iNoise(vec2(ang * 28.0 + f1 * 2.0, r * 16.0));
        float f3 = iNoise(vec2(ang * 54.0 - r * 3.5, r * 11.0));
        float fibres = f2 * 0.65 + f3 * 0.35;
        float crypts = smoothstep(0.26, 0.78, iFbm(vec2(ang * 7.0, r * 7.5)));

        vec3 collGold    = vec3(0.66, 0.50, 0.24);
        vec3 midEmerald  = vec3(0.11, 0.30, 0.21);
        vec3 deepEmerald = vec3(0.035, 0.12, 0.085);
        vec3 limbalDark  = vec3(0.015, 0.028, 0.024);

        vec3 stroma = mix(collGold, midEmerald, smoothstep(0.0, 0.28, irisNorm));
        stroma = mix(stroma, deepEmerald, smoothstep(0.28, 0.80, irisNorm));
        stroma *= (0.56 + fibres * 0.86) * (0.68 + crypts * 0.44);
        stroma = mix(stroma, limbalDark, smoothstep(0.84, 1.0, irisNorm));

        // Deep velvet pupil holding subtle circular tulip-garden bokeh memory + corneal catchlight
        vec2 pupUv = pc / max(0.001, pupilR);
        float bY = exp(-dot(pupUv - vec2(-0.22, -0.24), pupUv - vec2(-0.22, -0.24)) * 22.0);
        float bP = exp(-dot(pupUv - vec2(0.18, -0.14), pupUv - vec2(0.18, -0.14)) * 26.0);
        vec3 pupilCol = vec3(0.016, 0.020, 0.016)
          + vec3(0.95, 0.76, 0.24) * bY * 0.48
          + vec3(0.88, 0.48, 0.36) * bP * 0.42;

        float pupilMask = smoothstep(pupilR - 0.012, pupilR + 0.016, r);
        vec3 eyeCol = mix(pupilCol, stroma, pupilMask);

        // Soft corneal catchlight
        float glint = exp(-dot(pc - vec2(-0.14, 0.13), pc - vec2(-0.14, 0.13)) * 58.0);
        eyeCol += vec3(0.86, 0.91, 0.94) * glint * 0.46;

        float irisCircle = smoothstep(irisOuter + 0.02, irisOuter - 0.025, r);
        vec3 warmVeil = vec3(0.88, 0.74, 0.48) * exp(-r * r * 7.5) * 0.65;
        float rev = smoothstep(0.10, 0.85, uReveal);
        vec3 col = mix(warmVeil, eyeCol * 1.15, irisCircle * rev);

        float edgeMask = smoothstep(0.5, 0.44, abs(p.x)) * smoothstep(0.5, 0.45, abs(p.y));
        float alpha = edgeMask * clamp(irisCircle * (0.28 + rev * 0.68) + exp(-r * r * 8.0) * 0.24, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  }));
  const irisPlane = new THREE.Mesh(trG(new THREE.PlaneGeometry(doorW - 0.25, doorH - 0.12)), irisMat);
  irisPlane.rotation.y = -Math.PI * 0.5;
  irisPlane.position.set(0, doorH * 0.5 + 0.04, 0);
  archGroup.add(irisPlane);
  group.add(archGroup);

  const gatewayPos = new THREE.Vector3(gx, gy + 1.6, gz);
  let reveal = 0;

  const getBenchCameraPose = (outPos: THREE.Vector3, outLook: THREE.Vector3) => {
    outPos.set(benchPos.x + 0.1, benchPos.y + 1.24, benchPos.z);
    outLook.set(gx + 65, gy + 6.5, gz + 2);
  };

  const update = (t: number, dt: number, playerPos: THREE.Vector3) => {
    const dist = Math.hypot(playerPos.x - gx, playerPos.z - gz);
    const targetReveal = Math.max(0.45, Math.min(1.0, 1 - (dist - 5.5) / 14.0));
    reveal += (targetReveal - reveal) * Math.min(1, dt * 1.8);
    irisMat.uniforms.uReveal.value = reveal;
    // Gentle luminous pulse when visitor stands close
    if (dist < 6.0) {
      irisPlane.scale.setScalar(1 + Math.sin(t * 1.3) * 0.012);
    }
    return { doorwayReveal: reveal };
  };

  return {
    group,
    benchPos,
    gatewayPos,
    getBenchCameraPose,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
