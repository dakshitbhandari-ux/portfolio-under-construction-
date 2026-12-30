import * as THREE from 'three';
import type { GardenAssets } from './assets';
import type { GardenSharedUniforms } from './materials';
import { buildHeroOakTree } from './buildTrees';

export interface LakeAndTreeResult {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
  dockPos: THREE.Vector3;
  swingSeatWorldPos: THREE.Vector3;
  triggerRipple: (wx: number, wz: number) => void;
  setRisingLeaves: (rising: boolean) => void;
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

function makeRng(seedStart: number) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * 04 — MIRROR LAKE (center [7, -10], waterY = 0.92, dock x[-4.93..0.33], z[-10.2..-7.8])
 * Reflects real banks, trees, and dock via an actual mirrored reflection camera render target
 * blended seamlessly with a deep starry NIGHT SKY while the valley overhead remains golden afternoon!
 * Interactive click/touch water ripples (`uRipples[8]`).
 *
 * 05 — ANCIENT TREE (trunk at [28, y, -27], ~15.5m gnarled oak)
 * Wide exposed roots, swaying hanging vines, wooden rope swing — when seated beneath it,
 * falling golden leaves gently reverse and float upwards toward the canopy!
 */
export function buildLakeAndTree(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): LakeAndTreeResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const colliders: LakeAndTreeResult['colliders'] = [];
  const rng = makeRng(77103);

  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  const lx = assets.terrain.lakeCenterX; // 7
  const lz = assets.terrain.lakeCenterZ; // -10
  const waterY = assets.terrain.waterY;  // 0.92

  // -------------------------------------------------------------------------
  // 04. MIRROR LAKE with Real Planar Reflection + Star-Filled Night Sky!
  // -------------------------------------------------------------------------
  const reflSize = isLowQuality ? 256 : 512;
  const reflRT = new THREE.WebGLRenderTarget(reflSize, reflSize, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
  });
  const reflCam = new THREE.PerspectiveCamera();
  const reflMatrix = new THREE.Matrix4();

  const ripples: THREE.Vector4[] = Array.from({ length: 8 }, () => new THREE.Vector4(999, 999, -99, 0));
  let rippleIdx = 0;

  const waterGeo = trG(new THREE.CircleGeometry(10.55, 64));
  waterGeo.rotateX(-Math.PI * 0.5);
  waterGeo.scale(1.0, 1.0, 8.2 / 10.2);

  const waterMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: shared.uTime,
      uSunDir: shared.uSunDir,
      uNormalMap: { value: assets.proceduralTex.waterNormal },
      uReflTex: { value: reflRT.texture },
      uReflMatrix: { value: reflMatrix },
      uUseRefl: { value: isLowQuality ? 0.0 : 1.0 },
      uRipples: { value: ripples },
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
      uniform float uTime, uUseRefl;
      uniform vec3 uSunDir;
      uniform sampler2D uNormalMap, uReflTex;
      uniform vec4 uRipples[8];
      varying vec3 vWPos;
      varying vec4 vReflUv;

      float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

      void main() {
        vec2 uv1 = vWPos.xz * 0.19 + vec2(uTime * 0.015, uTime * 0.008);
        vec2 uv2 = vWPos.xz * 0.31 - vec2(uTime * 0.012, -uTime * 0.017);
        vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
        vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
        vec2 rippleDisp = vec2(0.0);

        for (int i = 0; i < 8; i++) {
          vec4 rp = uRipples[i];
          float age = uTime - rp.z;
          if (age > 0.0 && age < 6.0) {
            vec2 d = vWPos.xz - rp.xy;
            float dist = length(d) + 0.001;
            float ringR = age * 1.45;
            float env = exp(-abs(dist - ringR) * 2.6) * exp(-age * 0.55);
            float wave = sin((dist - ringR) * 18.0) * env;
            rippleDisp += (d / dist) * wave * 0.16;
          }
        }

        vec3 N = normalize(vec3((n1.x + n2.x) * 0.09 + rippleDisp.x, 1.0, (n1.y + n2.y) * 0.09 + rippleDisp.y));
        vec3 V = normalize(cameraPosition - vWPos);
        vec3 R = reflect(-V, N);
        float fresnel = 0.24 + 0.76 * pow(1.0 - max(dot(N, V), 0.0), 3.2);

        // THE 15% SUBTLE SUPERNATURAL DETAIL:
        // Reflected sky inside Mirror Lake is a deep star-filled midnight sky with luminous Milky Way,
        // while the real valley overhead remains bathed in golden afternoon sunlight!
        vec2 starUv = R.xz / (abs(R.y) + 0.24) * 20.0 + N.xz * 1.1;
        vec2 cell = floor(starUv);
        vec2 f = fract(starUv) - 0.5;
        float rnd = wHash(cell);
        vec2 sOff = vec2(wHash(cell + 3.7) - 0.5, wHash(cell + 9.1) - 0.5) * 0.42;
        float twinkle = 0.68 + 0.32 * sin(uTime * 2.2 + rnd * 42.0);
        float starBright = smoothstep(0.915, 0.985, rnd) * exp(-dot(f - sOff, f - sOff) * 36.0) * twinkle;

        vec2 starUv2 = R.xz / (abs(R.y) + 0.22) * 38.0 + N.xz * 0.85;
        vec2 cell2 = floor(starUv2);
        vec2 f2 = fract(starUv2) - 0.5;
        float rnd2 = wHash(cell2 + 19.4);
        float starFine = smoothstep(0.885, 0.975, rnd2) * exp(-dot(f2, f2) * 28.0) * 0.65;

        float milkyBand = exp(-pow(R.x * 0.68 - R.z * 0.52 + 0.08, 2.0) * 6.5);
        vec3 nightSky = vec3(0.022, 0.042, 0.095) + vec3(0.16, 0.22, 0.38) * milkyBand * 0.45;
        nightSky += vec3(1.0, 0.96, 0.88) * (starBright * 3.1 + starFine * 1.25);
        nightSky += vec3(0.45, 0.62, 0.92) * (starBright * 0.95 + starFine * 0.55);

        vec3 bankRefl = nightSky;
        if (uUseRefl > 0.5) {
          vec2 projUv = vReflUv.xy / max(0.001, vReflUv.w) + N.xz * 0.032;
          vec3 realRefl = texture2D(uReflTex, clamp(projUv, 0.002, 0.998)).rgb;
          // Keep silhouettes of real banks/trees/dock reflected darkly while replacing sky with crisp night stars!
          float isSkyRefl = smoothstep(0.16, 0.52, dot(realRefl, vec3(0.299, 0.587, 0.114)));
          bankRefl = mix(realRefl * vec3(0.48, 0.56, 0.68), nightSky, clamp(isSkyRefl * 0.94 + 0.24, 0.0, 1.0));
        }

        // Shallow warm-tinted depth edge + soft shoreline blend
        float ellip = length((vWPos.xz - vec2(${lx.toFixed(2)}, ${lz.toFixed(2)})) / vec2(10.16, 8.03));
        float edgeFade = smoothstep(1.04, 0.86, ellip);
        vec3 deepBody = vec3(0.02, 0.05, 0.085);
        vec3 col = mix(deepBody, bankRefl, clamp(fresnel * 0.92 + 0.15, 0.0, 1.0));

        // Subtle golden afternoon glint along ripple crests to marry real sun with impossible reflection
        vec3 H = normalize(normalize(uSunDir) + V);
        col += vec3(1.0, 0.86, 0.58) * pow(max(dot(N, H), 0.0), 110.0) * 0.55;

        gl_FragColor = vec4(col, edgeFade * 0.96);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }));

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.position.set(lx, waterY, lz);
  waterMesh.name = 'MirrorLakeSurface';
  group.add(waterMesh);

  // Short weathered wooden dock on west shore matching Valley-Layout.glb dockBox
  const plankMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    normalMap: assets.pbr.weatheredPlanks.normalMap,
    roughnessMap: assets.pbr.weatheredPlanks.roughnessMap,
    color: 0x7b634a,
    roughness: 0.9,
  }));
  const db = assets.terrain.data.dockBox; // x[-4.935..0.335], z[-10.2..-7.8], y[1.03..1.15]
  const dockGroup = new THREE.Group();
  const dockLen = db.maxX - db.minX;
  const dockW = db.maxZ - db.minZ;
  const plankCount = 20;
  for (let i = 0; i < plankCount; i++) {
    const px = db.minX + (i + 0.5) * (dockLen / plankCount);
    const pMesh = new THREE.Mesh(trG(new THREE.BoxGeometry((dockLen / plankCount) * 0.9, 0.055, dockW)), plankMat);
    pMesh.position.set(px, db.maxY - 0.025, (db.minZ + db.maxZ) * 0.5 + (rng() - 0.5) * 0.04);
    pMesh.castShadow = !isLowQuality;
    pMesh.receiveShadow = true;
    dockGroup.add(pMesh);
  }
  // Support pilings extending firmly below lakebed
  [-4.4, -2.3, -0.05].forEach((px) => {
    [-10.0, -8.0].forEach((pz) => {
      const post = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.085, 0.095, 2.2, 8)), plankMat);
      post.position.set(px, waterY - 0.25, pz);
      post.castShadow = !isLowQuality;
      dockGroup.add(post);
    });
  });
  group.add(dockGroup);

  // Floating mossy water lilies + real multi-petal lotus blooms (no inverted cones!)
  const padGeo = trG(new THREE.CircleGeometry(0.26, 20, 0.22, Math.PI * 1.86));
  padGeo.rotateX(-Math.PI * 0.5);
  const padMat = trM(new THREE.MeshStandardMaterial({ color: 0x264222, roughness: 0.72, side: THREE.DoubleSide }));
  const lilyPetalMat = trM(new THREE.MeshStandardMaterial({ color: 0xf4ded9, roughness: 0.56, emissive: 0x3b2220, emissiveIntensity: 0.16, side: THREE.DoubleSide }));
  const lilyCoreMat = trM(new THREE.MeshStandardMaterial({ color: 0xe3b84c, roughness: 0.6 }));
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.quadraticCurveTo(0.032, 0.04, 0, 0.105);
  petalShape.quadraticCurveTo(-0.032, 0.04, 0, 0);
  const lilyPetalGeo = trG(new THREE.ShapeGeometry(petalShape));
  for (let i = 0; i < 20; i++) {
    const a = rng() * Math.PI * 2;
    const r = 0.42 + rng() * 0.44;
    const px = lx + Math.cos(a) * r * 9.5;
    const pz = lz + Math.sin(a) * r * 7.2;
    if (px < 1.2 && Math.abs(pz + 9.0) < 2.2) continue;
    const pad = new THREE.Mesh(padGeo, padMat);
    const sc = 0.72 + rng() * 0.68;
    pad.position.set(px, waterY + 0.015, pz);
    pad.rotation.y = rng() * Math.PI * 2;
    pad.scale.setScalar(sc);
    group.add(pad);
    if (i % 3 === 0) {
      const lotus = new THREE.Group();
      lotus.position.set(px + 0.04, waterY + 0.028, pz);
      for (let p = 0; p < 7; p++) {
        const pt = new THREE.Mesh(lilyPetalGeo, lilyPetalMat);
        pt.rotation.y = (p / 7) * Math.PI * 2;
        pt.rotation.x = 0.92;
        lotus.add(pt);
      }
      const core = new THREE.Mesh(trG(new THREE.SphereGeometry(0.022, 6, 6)), lilyCoreMat);
      core.position.y = 0.022;
      lotus.add(core);
      group.add(lotus);
    }
  }

  // Shoreline reeds framing lake banks
  const reedGeo = trG(new THREE.CylinderGeometry(0.008, 0.016, 1.05, 5));
  reedGeo.translate(0, 0.5, 0);
  const reedMat = trM(new THREE.MeshStandardMaterial({ color: 0x4c6131, roughness: 0.85 }));
  const reedCount = isLowQuality ? 60 : 120;
  const reedInst = new THREE.InstancedMesh(reedGeo, reedMat, reedCount);
  const dm = new THREE.Object3D();
  for (let i = 0; i < reedCount; i++) {
    const a = rng() * Math.PI * 2;
    const rx = lx + Math.cos(a) * (10.1 + (rng() - 0.5) * 1.4);
    const rz = lz + Math.sin(a) * (8.0 + (rng() - 0.5) * 1.2);
    if (rx < 0.8 && Math.abs(rz + 9.0) < 2.2) continue;
    dm.position.set(rx, assets.terrain.getHeight(rx, rz) - 0.05, rz);
    dm.rotation.set((rng() - 0.5) * 0.22, rng() * Math.PI * 2, (rng() - 0.5) * 0.22);
    dm.scale.set(1, 0.7 + rng() * 0.7, 1);
    dm.updateMatrix();
    reedInst.setMatrixAt(i, dm.matrix);
  }
  reedInst.instanceMatrix.needsUpdate = true;
  group.add(reedInst);

  // -------------------------------------------------------------------------
  // 05. ANCIENT TREE (center [28, y, -27], ~16m tall with exposed roots & swing)
  // -------------------------------------------------------------------------
  const [atx, atz] = assets.terrain.data.ancientTreeCenterXZ;
  const aty = assets.terrain.getHeight(atx, atz);
  const ancientOak = buildHeroOakTree(assets, shared, atx, aty, atz, 16.5, 1.28, 31415, -0.3, -0.25);
  group.add(ancientOak.group);
  geos.push(...ancientOak.disposables.geos);
  mats.push(...ancientOak.disposables.mats);
  colliders.push({ x: atx, z: atz, radius: 1.38, minY: aty, maxY: aty + 4.5 });

  // Thick horizontal tapered swing bough extending organically into leafy outer twigs (NO open hollow pipe!)
  const boughCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(atx - 0.5, aty + 5.15, atz - 0.3),
    new THREE.Vector3(atx - 2.6, aty + 5.05, atz - 1.3),
    new THREE.Vector3(atx - 4.8, aty + 5.45, atz - 2.3),
    new THREE.Vector3(atx - 6.6, aty + 6.1, atz - 3.2),
  ]);
  const barkMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.oakBark.map,
    normalMap: assets.pbr.oakBark.normalMap,
    roughness: 0.92,
    color: 0x5c5042,
  }));
  const bGeo = trG(new THREE.TubeGeometry(boughCurve, 16, 1.0, 10, false));
  const bp = bGeo.attributes.position;
  const bPt = new THREE.Vector3();
  const bV = new THREE.Vector3();
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const rad = 0.28 * (1 - t * 0.85);
    boughCurve.getPointAt(t, bPt);
    for (let j = 0; j <= 10; j++) {
      const idx = i * 11 + j;
      bV.fromBufferAttribute(bp, idx).sub(bPt).normalize().multiplyScalar(rad).add(bPt);
      bp.setXYZ(idx, bV.x, bV.y, bV.z);
    }
  }
  bGeo.computeVertexNormals();
  const swingBough = new THREE.Mesh(bGeo, barkMat);
  swingBough.castShadow = !isLowQuality;
  group.add(swingBough);
  // Leaf spray clusters crowning the tip of the extended swing bough
  const tipCardMat = trM(new THREE.MeshStandardMaterial({ map: assets.proceduralTex.oakSpray, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85, color: 0x768952 }));
  const tipGeo = trG(new THREE.PlaneGeometry(3.2, 3.2));
  for (let i = 0; i < 6; i++) {
    const pt = boughCurve.getPointAt(0.72 + (i / 6) * 0.28);
    const card = new THREE.Mesh(tipGeo, tipCardMat);
    card.position.set(pt.x + (rng() - 0.5) * 1.4, pt.y + 0.35 + rng() * 0.8, pt.z + (rng() - 0.5) * 1.4);
    card.rotation.set((rng() - 0.5) * 1.2, rng() * Math.PI * 2, (rng() - 0.5) * 0.8);
    group.add(card);
  }

  // Swaying hanging vines
  const vineMat = trM(new THREE.MeshStandardMaterial({ color: 0x43592d, roughness: 0.9, side: THREE.DoubleSide }));
  const vineGeo = trG(new THREE.PlaneGeometry(0.09, 3.4, 1, 6));
  vineGeo.translate(0, -1.7, 0);
  const vines: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const r = 2.2 + rng() * 3.8;
    const v = new THREE.Mesh(vineGeo, vineMat);
    v.position.set(atx + Math.cos(a) * r, aty + 7.2 + rng() * 2.5, atz + Math.sin(a) * r);
    v.rotation.y = rng() * Math.PI * 2;
    v.scale.y = 0.65 + rng() * 0.7;
    group.add(v);
    vines.push(v);
  }

  // Wooden rope swing hanging cleanly from the bough!
  const anchor = boughCurve.getPointAt(0.62);
  const swingPivot = new THREE.Group();
  swingPivot.position.copy(anchor);
  swingPivot.rotation.y = 0.45; // Faces gently toward Mirror Lake!
  const ropeMat = trM(new THREE.MeshStandardMaterial({ color: 0x9c8256, roughness: 0.96 }));
  const ropeLen = Math.max(2.6, anchor.y - (assets.terrain.getHeight(anchor.x, anchor.z) + 0.62));
  [-0.36, 0.36].forEach((rx) => {
    const rope = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.015, 0.015, ropeLen, 6)), ropeMat);
    rope.position.set(rx, -ropeLen * 0.5, 0);
    swingPivot.add(rope);
  });
  const swingSeatMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    normalMap: assets.pbr.weatheredPlanks.normalMap,
    color: 0xb8966b,
    emissive: 0x2b1e10,
    emissiveIntensity: 0.18,
    roughness: 0.84,
  }));
  const seatMesh = new THREE.Mesh(trG(new THREE.BoxGeometry(0.84, 0.055, 0.28)), swingSeatMat);
  seatMesh.position.set(0, -ropeLen, 0);
  seatMesh.castShadow = !isLowQuality;
  swingPivot.add(seatMesh);
  group.add(swingPivot);

  const swingSeatWorldPos = new THREE.Vector3(anchor.x, anchor.y - ropeLen + 0.15, anchor.z);

  // Falling organic oak-leaf silhouettes around the Ancient Tree — SLOWLY FLOAT UPWARDS when seated!
  const leafCount = isLowQuality ? 65 : 140;
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, -0.065);
  leafShape.quadraticCurveTo(0.055, -0.02, 0.042, 0.032);
  leafShape.quadraticCurveTo(0.015, 0.072, 0, 0.088);
  leafShape.quadraticCurveTo(-0.015, 0.072, -0.042, 0.032);
  leafShape.quadraticCurveTo(-0.055, -0.02, 0, -0.065);
  const leafGeo = trG(new THREE.ShapeGeometry(leafShape));
  const leafMat = trM(new THREE.MeshStandardMaterial({
    color: 0xc29842,
    emissive: 0x453210,
    emissiveIntensity: 0.2,
    side: THREE.DoubleSide,
    roughness: 0.72,
  }));
  const leafInst = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  const leafState = Array.from({ length: leafCount }, () => ({
    x: atx + (rng() - 0.5) * 14,
    y: aty + 0.3 + rng() * 11.5,
    z: atz + (rng() - 0.5) * 14,
    ph: rng() * Math.PI * 2,
    spd: 0.45 + rng() * 0.55,
    spin: (rng() - 0.5) * 2.5,
  }));
  group.add(leafInst);

  let leavesRising = false;
  let leafDirBlend = -1; // -1 falling, +1 rising gently!

  const triggerRipple = (wx: number, wz: number) => {
    ripples[rippleIdx].set(wx, wz, shared.uTime.value, 1.0);
    rippleIdx = (rippleIdx + 1) % ripples.length;
  };

  // Gentle real-time reflection camera pass (mirrors main camera across y = waterY)
  const renderReflection = (
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    hideFarGroup?: THREE.Object3D | null
  ) => {
    if (isLowQuality) return;
    reflCam.copy(camera);
    reflCam.position.y = 2 * waterY - camera.position.y;
    const look = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).add(camera.position);
    look.y = 2 * waterY - look.y;
    reflCam.up.set(0, 1, 0);
    reflCam.lookAt(look);
    reflCam.updateMatrixWorld();
    reflCam.updateProjectionMatrix();

    reflMatrix.set(
      0.5, 0.0, 0.0, 0.5,
      0.0, 0.5, 0.0, 0.5,
      0.0, 0.0, 0.5, 0.5,
      0.0, 0.0, 0.0, 1.0
    );
    reflMatrix.multiply(reflCam.projectionMatrix);
    reflMatrix.multiply(reflCam.matrixWorldInverse);

    const prevTarget = renderer.getRenderTarget();
    const prevVis = waterMesh.visible;
    const prevFarVis = hideFarGroup ? hideFarGroup.visible : false;
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    waterMesh.visible = false;
    if (hideFarGroup) hideFarGroup.visible = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(reflRT);
    renderer.clear();
    renderer.render(scene, reflCam);
    renderer.setRenderTarget(prevTarget);
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    waterMesh.visible = prevVis;
    if (hideFarGroup) hideFarGroup.visible = prevFarVis;
  };

  const getSwingCameraPose = (t: number, outPos: THREE.Vector3, outLook: THREE.Vector3) => {
    const swingAngle = Math.sin(t * 0.95) * 0.24;
    swingPivot.rotation.x = swingAngle;
    const localHead = new THREE.Vector3(0, -ropeLen + 0.92, 0.08);
    localHead.applyMatrix4(swingPivot.matrixWorld);
    outPos.copy(localHead);
    // Look smoothly out across Mirror Lake & late-afternoon valley
    outLook.set(lx - 2, waterY + 2.4, lz + 2);
  };

  const update = (t: number, dt: number) => {
    // Gentle breeze sway on hanging vines
    for (let i = 0; i < vines.length; i++) {
      vines[i].rotation.z = Math.sin(t * 0.8 + i * 1.3) * 0.08;
    }
    // Natural empty swing idle motion
    if (!leavesRising) {
      swingPivot.rotation.x = Math.sin(t * 0.85) * 0.06;
    }
    // Rising vs falling leaves smooth reversal
    const targetDir = leavesRising ? 1.0 : -1.0;
    leafDirBlend += (targetDir - leafDirBlend) * Math.min(1, dt * 1.6);

    for (let i = 0; i < leafCount; i++) {
      const ls = leafState[i];
      ls.y += ls.spd * dt * leafDirBlend * (leavesRising ? 1.15 : 0.65);
      ls.x += Math.sin(t * 0.7 + ls.ph) * dt * 0.42;
      ls.z += Math.cos(t * 0.6 + ls.ph * 1.2) * dt * 0.35;
      if (ls.y < aty + 0.1) ls.y = aty + 11.2;
      if (ls.y > aty + 12.2) ls.y = aty + 0.25;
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
    dockPos: new THREE.Vector3(-0.3, db.maxY + 0.1, -9.0),
    swingSeatWorldPos,
    triggerRipple,
    setRisingLeaves: (rising: boolean) => { leavesRising = rising; },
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
