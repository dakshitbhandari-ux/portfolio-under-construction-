import * as THREE from 'three';
import type { GardenAssets } from './assets';
import type { GardenSharedUniforms } from './materials';

export interface ForestResult {
  group: THREE.Group;
  deerWorldPos: THREE.Vector3;
  clearingCenter: THREE.Vector3;
  update: (t: number, dt: number, playerPos: THREE.Vector3) => void;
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
 * 02 — BUTTERFLY CLEARING & WHISPERING FOREST (fawn encounter at [-36.82, y, 6.25])
 * Primary encounter: spotted chestnut fawn (parts/Fawn-and-Butterfly.glb) grounded in a sunlit
 * canopy break surrounded by 252 wild wood anemones, lush grass tufts, moss, fallen logs,
 * and a cream butterfly hovering above its nose — rigged via vertex deformation for subtle
 * anatomically believable head/neck tilt, ear twitches, and ribcage breathing!
 * Secondary distant optional sighting: quiet white stag deep among the western trees [-53.8, -5.4].
 */
export function buildForest(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): ForestResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const rng = makeRng(44192);

  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  const fawnX = -36.82;
  const fawnZ = 6.25;
  const fawnY = assets.terrain.getHeight(fawnX, fawnZ);
  const clearingCenter = new THREE.Vector3(fawnX, fawnY, fawnZ);

  // 1. Spotted Chestnut Fawn + Hovering Butterfly (streamed from parts/Fawn-and-Butterfly.glb)
  const fawnAnchor = new THREE.Group();
  fawnAnchor.position.set(fawnX, fawnY - 0.012, fawnZ); // ground hooves firmly into moss!
  group.add(fawnAnchor);

  let fawnButterflyObj: THREE.Object3D | null = null;
  let fawnButterflyBaseY = 1.226;
  let fawnButterflyBaseScaleY = 1.84;

  // Apply anatomically grounded vertex animation (hooves y<0.48 locked; chest breathes; neck/head tilt; ears flick!)
  const injectFawnLifeShader = (mat: THREE.Material) => {
    const cloned = mat.clone();
    mats.push(cloned);
    cloned.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shared.uTime;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace(
          '#include <begin_vertex>',
          /* glsl */ `
          #include <begin_vertex>
          // Subtle ribcage breathing (y in 0.45..0.68, hooves y < 0.44 stay 100% locked to ground!)
          float breathMask = smoothstep(0.42, 0.56, transformed.y) * smoothstep(0.76, 0.58, transformed.y);
          float breath = sin(uTime * 1.55) * 0.006 * breathMask;
          transformed.z += sign(transformed.z + 0.0001) * breath;
          transformed.y += breath * 0.4;

          // Smooth neck & head articulation around base-of-neck pivot (0.15, 0.63, 0.0)
          // Shared identically across fawn body, brown eyes & catchlights so eyes never drift!
          float neckW = smoothstep(0.60, 0.84, transformed.y) * smoothstep(-0.02, 0.22, transformed.x);
          if (neckW > 0.001) {
            vec3 pivot = vec3(0.15, 0.63, 0.0);
            vec3 rel = transformed - pivot;
            // Gentle curious upward nod toward butterfly + subtle side-to-side listening tilt
            float nod = (sin(uTime * 0.92) * 0.045 + sin(uTime * 2.1) * 0.012) * neckW;
            float yawTilt = sin(uTime * 0.58 + 0.7) * 0.055 * neckW;
            float cn = cos(nod), sn = sin(nod);
            rel = vec3(rel.x * cn - rel.y * sn, rel.x * sn + rel.y * cn, rel.z);
            float cy = cos(yawTilt), sy = sin(yawTilt);
            rel = vec3(rel.x * cy + rel.z * sy, rel.y, -rel.x * sy + rel.z * cy);
            transformed = pivot + rel;
          }

          // Independent delicate ear flicks on outer ear pinnae (y > 0.88, x < 0.27, |z| > 0.055)
          float earW = smoothstep(0.87, 0.98, transformed.y) * smoothstep(0.28, 0.16, transformed.x) * smoothstep(0.045, 0.10, abs(transformed.z));
          if (earW > 0.001) {
            float side = sign(transformed.z);
            float pulse = pow(max(0.0, sin(uTime * 1.35 + side * 1.7)), 10.0);
            transformed.x -= pulse * 0.028 * earW;
            transformed.z += side * pulse * 0.016 * earW;
          }
          `
        );
    };
    cloned.customProgramCacheKey = () => `fawn-life-${cloned.uuid.slice(0, 6)}`;
    return cloned;
  };

  void assets.loadLandmarkModel('fawn-and-butterfly.glb').then((fawnScene) => {
    if (!fawnScene) return;
    const instance = fawnScene.clone(true);
    instance.traverse((ch) => {
      if ((ch as THREE.Mesh).isMesh) {
        const m = ch as THREE.Mesh;
        m.castShadow = !isLowQuality;
        m.receiveShadow = true;
        if (m.name.toLowerCase().includes('butterfly') || m.parent?.name.toLowerCase().includes('butterfly')) {
          fawnButterflyObj = m;
          fawnButterflyBaseY = m.position.y || 1.226;
          fawnButterflyBaseScaleY = m.scale.y || 1.84;
        } else if (!Array.isArray(m.material)) {
          m.material = injectFawnLifeShader(m.material);
        }
      }
    });
    fawnAnchor.add(instance);
  });

  // 2. Surround the Fawn with 252 authored Wood Anemones (cream, blush, pale lavender) + lush meadow grass & moss!
  if (assets.models.anemonesAndLamps && assets.extras.anemones.length > 0) {
    const anemoneVariants: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material } | null> = [null, null, null];
    assets.models.anemonesAndLamps.traverse((ch) => {
      if ((ch as THREE.Mesh).isMesh) {
        const m = ch as THREE.Mesh;
        if (m.name.includes('fff8cc')) anemoneVariants[0] = { geo: m.geometry, mat: m.material as THREE.Material };
        else if (m.name.includes('ffcfce')) anemoneVariants[1] = { geo: m.geometry, mat: m.material as THREE.Material };
        else if (m.name.includes('a9a3ee')) anemoneVariants[2] = { geo: m.geometry, mat: m.material as THREE.Material };
      }
    });
    const buckets: Array<Array<[number, number, number, number, number, number]>> = [[], [], []];
    for (const [v, ax, ay, az, qy, qw, sc] of assets.extras.anemones) {
      if (buckets[v]) buckets[v].push([ax, ay, az, qy, qw, sc]);
    }
    const aDummy = new THREE.Object3D();
    buckets.forEach((arr, vi) => {
      const proto = anemoneVariants[vi];
      if (!proto || arr.length === 0) return;
      const inst = new THREE.InstancedMesh(proto.geo, proto.mat, arr.length);
      arr.forEach(([ax, _ay, az, qy, qw, sc], idx) => {
        aDummy.position.set(ax, assets.terrain.getHeight(ax, az) - 0.015, az);
        aDummy.quaternion.set(0, qy, 0, qw);
        aDummy.scale.setScalar(sc);
        aDummy.updateMatrix();
        inst.setMatrixAt(idx, aDummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      inst.receiveShadow = true;
      group.add(inst);
    });
  }

  // Dense lush woodland grass tufts & fallen autumn leaves carpeting Butterfly Clearing around the fawn
  const clearGrassGeo = trG(new THREE.BufferGeometry());
  {
    const pos: number[] = [];
    const col: number[] = [];
    const blades = [
      { a: 0.0, h: 0.32, l: 0.08, w: 0.024 },
      { a: 2.1, h: 0.27, l: 0.07, w: 0.020 },
      { a: 4.2, h: 0.30, l: 0.09, w: 0.022 },
    ];
    for (const b of blades) {
      const ca = Math.cos(b.a), sa = Math.sin(b.a);
      pos.push(-sa * b.w, 0, ca * b.w, sa * b.w, 0, -ca * b.w, ca * b.l, b.h, sa * b.l);
      col.push(0.10, 0.16, 0.05, 0.10, 0.16, 0.05, 0.28, 0.42, 0.13);
    }
    clearGrassGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    clearGrassGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    clearGrassGeo.computeVertexNormals();
  }
  const clearGrassMat = trM(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, side: THREE.DoubleSide }));
  const cgCount = isLowQuality ? 420 : 1100;
  const cgInst = new THREE.InstancedMesh(clearGrassGeo, clearGrassMat, cgCount);
  const cgDm = new THREE.Object3D();
  for (let i = 0; i < cgCount; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.pow(rng(), 0.62) * 7.8;
    const gx = fawnX + Math.cos(a) * r;
    const gz = fawnZ + Math.sin(a) * r;
    if (assets.terrain.getTrailDistance(gx, gz) < 1.25) {
      cgDm.scale.setScalar(0);
    } else {
      cgDm.position.set(gx, assets.terrain.getHeight(gx, gz) - 0.02, gz);
      cgDm.rotation.set((rng() - 0.5) * 0.2, rng() * Math.PI * 2, (rng() - 0.5) * 0.2);
      const sc = 0.8 + rng() * 0.85;
      cgDm.scale.set(sc, sc * (0.8 + rng() * 0.5), sc);
    }
    cgDm.updateMatrix();
    cgInst.setMatrixAt(i, cgDm.matrix);
  }
  cgInst.instanceMatrix.needsUpdate = true;
  cgInst.receiveShadow = true;
  group.add(cgInst);

  // Mossy fallen logs & bark texture
  const barkMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.oakBark.map,
    normalMap: assets.pbr.oakBark.normalMap,
    roughnessMap: assets.pbr.oakBark.roughnessMap,
    color: 0x5c5244,
    roughness: 0.94,
  }));
  const mossCapMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.moss.map,
    normalMap: assets.pbr.moss.normalMap,
    roughness: 0.96,
    color: 0x627d42,
  }));

  const logs = [
    { x: -38.5, z: 14.5, len: 4.8, r: 0.28, ry: 0.65 },
    { x: -45.2, z: 1.8, len: 5.4, r: 0.34, ry: -0.45 },
    { x: -50.8, z: 9.2, len: 4.2, r: 0.26, ry: 1.1 },
    { x: -34.2, z: -6.5, len: 5.1, r: 0.3, ry: 0.25 },
  ];
  for (const lg of logs) {
    const gy = assets.terrain.getHeight(lg.x, lg.z);
    const logGeo = trG(new THREE.CylinderGeometry(lg.r * 0.85, lg.r * 1.1, lg.len, 10));
    logGeo.rotateZ(Math.PI * 0.5);
    const log = new THREE.Mesh(logGeo, barkMat);
    log.position.set(lg.x, gy + lg.r * 0.42, lg.z);
    log.rotation.set(0.03, lg.ry, (rng() - 0.5) * 0.08);
    log.castShadow = !isLowQuality;
    log.receiveShadow = true;
    group.add(log);

    // Subtle moss strip along upper ridge of fallen log
    const capGeo = trG(new THREE.CylinderGeometry(lg.r * 0.72, lg.r * 0.82, lg.len * 0.78, 8, 1, false, 0, Math.PI));
    capGeo.rotateZ(Math.PI * 0.5);
    const cap = new THREE.Mesh(capGeo, mossCapMat);
    cap.position.set(lg.x, gy + lg.r * 0.72, lg.z);
    cap.rotation.copy(log.rotation);
    cap.receiveShadow = true;
    group.add(cap);
  }

  // Scatter ferns, shrubs & buried mossy stones throughout Whispering Forest via GPU Instancing!
  const scatter = (
    proto: THREE.Group | null,
    count: number,
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number,
    s0: number,
    s1: number,
    sink = 0.05
  ) => {
    if (!proto) return;
    proto.updateMatrixWorld(true);
    const invRoot = proto.matrixWorld.clone().invert();
    const subParts: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material | THREE.Material[]; local: THREE.Matrix4 }> = [];
    proto.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        const m = c as THREE.Mesh;
        subParts.push({ geo: m.geometry, mat: m.material, local: m.matrixWorld.clone().premultiply(invRoot) });
      }
    });
    if (subParts.length === 0) return;

    const dm = new THREE.Object3D();
    const spotMats: THREE.Matrix4[] = [];
    for (let i = 0; i < count; i++) {
      const x = minX + rng() * (maxX - minX);
      const z = minZ + rng() * (maxZ - minZ);
      if (assets.terrain.getTrailDistance(x, z) < 1.55) continue;
      if (assets.terrain.isInsideCottageFootprint(x, z, 2.5)) continue;
      dm.position.set(x, assets.terrain.getHeight(x, z) - sink, z);
      dm.rotation.set(0, rng() * Math.PI * 2, 0);
      dm.scale.setScalar(s0 + rng() * (s1 - s0));
      dm.updateMatrix();
      spotMats.push(dm.matrix.clone());
    }
    if (spotMats.length === 0) return;

    const fm = new THREE.Matrix4();
    for (const part of subParts) {
      const inst = new THREE.InstancedMesh(part.geo, part.mat, spotMats.length);
      for (let i = 0; i < spotMats.length; i++) {
        fm.multiplyMatrices(spotMats[i], part.local);
        inst.setMatrixAt(i, fm);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.castShadow = false;
      inst.receiveShadow = true;
      group.add(inst);
    }
  };
  scatter(assets.models.fern, isLowQuality ? 18 : 34, -55, -27, -20, 24, 0.7, 1.35, 0.04);
  scatter(assets.models.shrub, isLowQuality ? 12 : 22, -55, -25, -22, 26, 0.85, 1.55, 0.14);

  if (assets.models.rockSet) {
    const rMeshes: THREE.Mesh[] = [];
    assets.models.rockSet.traverse((c) => { if ((c as THREE.Mesh).isMesh) rMeshes.push(c as THREE.Mesh); });
    if (rMeshes.length > 0) {
      const buckets: THREE.Matrix4[][] = rMeshes.map(() => []);
      const rDm = new THREE.Object3D();
      for (let i = 0; i < (isLowQuality ? 10 : 18); i++) {
        const x = -54 + rng() * 28;
        const z = -18 + rng() * 42;
        if (assets.terrain.getTrailDistance(x, z) < 1.8) continue;
        const sc = 0.55 + rng() * 1.1;
        rDm.position.set(x, assets.terrain.getHeight(x, z) - 0.18 * sc, z);
        rDm.rotation.set(0, rng() * Math.PI * 2, 0);
        rDm.scale.setScalar(sc);
        rDm.updateMatrix();
        buckets[i % rMeshes.length].push(rDm.matrix.clone());
      }
      rMeshes.forEach((rm, bi) => {
        const arr = buckets[bi];
        if (arr.length === 0) return;
        const inst = new THREE.InstancedMesh(rm.geometry, rm.material, arr.length);
        arr.forEach((m, idx) => inst.setMatrixAt(idx, m));
        inst.instanceMatrix.needsUpdate = true;
        inst.receiveShadow = true;
        group.add(inst);
      });
    }
  }

  // Sunlit forest dust motes strictly localized inside the mossy clearing shafts (NOT uniform everywhere!)
  const moteCount = isLowQuality ? 40 : 95;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    const a = rng() * Math.PI * 2;
    const r = Math.pow(rng(), 0.7) * 9.5;
    const x = clearingCenter.x + Math.cos(a) * r;
    const z = clearingCenter.z + Math.sin(a) * r;
    motePos[i * 3] = x;
    motePos[i * 3 + 1] = assets.terrain.getHeight(x, z) + 0.5 + rng() * 4.5;
    motePos[i * 3 + 2] = z;
    moteSeeds[i] = rng() * Math.PI * 2;
  }
  const moteGeo = trG(new THREE.BufferGeometry());
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = trM(new THREE.PointsMaterial({
    map: assets.proceduralTex.dustSprite,
    color: 0xffe9b5,
    size: 0.11,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }));
  const motes = new THREE.Points(moteGeo, moteMat);
  group.add(motes);

  // Subtle volumetric forest light shafts in the clearing
  const shaftGeo = trG(new THREE.PlaneGeometry(3.2, 13.0));
  const shaftMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uTime: shared.uTime },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime; varying vec2 vUv;
      void main(){
        float e = sin(vUv.x * 3.14159);
        float a = e * e * smoothstep(1.0, 0.7, vUv.y) * smoothstep(0.0, 0.35, vUv.y) * (0.045 + 0.01 * sin(uTime * 0.4 + vUv.x * 3.0));
        gl_FragColor = vec4(1.0, 0.89, 0.62, a);
      }
    `,
  }));
  [
    { x: -36.8, z: 6.2, ry: 0.35 },
    { x: -38.8, z: 7.8, ry: -0.2 },
    { x: -35.2, z: 4.8, ry: 0.15 },
  ].forEach((sc) => {
    const s = new THREE.Mesh(shaftGeo, shaftMat);
    s.position.set(sc.x, assets.terrain.getHeight(sc.x, sc.z) + 5.8, sc.z);
    s.rotation.set(-0.38, sc.ry, 0.22);
    group.add(s);
  });

  // -------------------------------------------------------------------------
  // Mysterious White Stag (matte velvety sculptural woodland deer, zero toy sheen!)
  // -------------------------------------------------------------------------
  const deerGroup = new THREE.Group();
  const deerMat = trM(new THREE.MeshStandardMaterial({
    color: 0xe8e1d2,
    roughness: 1.0,
    metalness: 0.0,
    envMapIntensity: 0.06,
    emissive: 0x363124,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.94,
  }));
  // Soften specular completely & add subtle velvety woodland rim-wrap so the stag never looks glossy/plastic!
  deerMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      /* glsl */ `
      #include <emissivemap_fragment>
      float stagRim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2);
      totalEmissiveRadiance += vec3(0.42, 0.38, 0.28) * stagRim * 0.55;
      `
    );
  };
  deerMat.customProgramCacheKey = () => 'velvet-white-stag-v1';
  const hoofMat = trM(new THREE.MeshStandardMaterial({ color: 0x3b342d, roughness: 0.9, transparent: true, opacity: 0.94 }));
  const antlerMat = trM(new THREE.MeshStandardMaterial({ color: 0xbda98c, roughness: 0.85, transparent: true, opacity: 0.94 }));
  const eyeMat = trM(new THREE.MeshStandardMaterial({ color: 0x161310, roughness: 0.25 }));

  // Sculpted tapering barrel torso (deep chest -> slim waist -> smooth haunch)
  const ribCurve = [
    new THREE.Vector2(0.0, -0.58),
    new THREE.Vector2(0.18, -0.52),
    new THREE.Vector2(0.24, -0.34),
    new THREE.Vector2(0.20, -0.04),
    new THREE.Vector2(0.25, 0.28),
    new THREE.Vector2(0.21, 0.48),
    new THREE.Vector2(0.0, 0.56),
  ];
  const bodyGeo = trG(new THREE.LatheGeometry(ribCurve, 16));
  bodyGeo.rotateZ(-Math.PI * 0.5);
  bodyGeo.scale(1.0, 1.08, 0.72);
  const body = new THREE.Mesh(bodyGeo, deerMat);
  body.position.set(0, 1.06, 0);
  body.castShadow = true;
  deerGroup.add(body);

  const tail = new THREE.Mesh(trG(new THREE.ConeGeometry(0.055, 0.2, 8)), deerMat);
  tail.position.set(-0.56, 1.02, 0);
  tail.rotation.z = 2.4;
  deerGroup.add(tail);

  // Graceful sweeping neck + sculpted wedge head + muzzle + branching multi-tine antlers
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0.38, 1.14, 0);
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, -0.04, 0),
    new THREE.Vector3(0.16, 0.24, 0),
    new THREE.Vector3(0.26, 0.52, 0),
  ]);
  const neckGeo = trG(new THREE.TubeGeometry(neckCurve, 10, 1.0, 10, false));
  const np = neckGeo.attributes.position;
  const nPt = new THREE.Vector3();
  const nV = new THREE.Vector3();
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const rad = 0.165 - t * 0.08;
    neckCurve.getPointAt(t, nPt);
    for (let j = 0; j <= 10; j++) {
      const idx = i * 11 + j;
      nV.fromBufferAttribute(np, idx).sub(nPt).normalize();
      np.setXYZ(idx, nPt.x + nV.x * rad * 1.15, nPt.y + nV.y * rad, nPt.z + nV.z * rad * 0.78);
    }
  }
  neckGeo.computeVertexNormals();
  const neck = new THREE.Mesh(neckGeo, deerMat);
  neck.castShadow = true;

  const skull = new THREE.Mesh(trG(new THREE.SphereGeometry(0.088, 12, 10)), deerMat);
  skull.scale.set(1.25, 0.92, 0.85);
  skull.position.set(0.29, 0.57, 0);
  const muzzle = new THREE.Mesh(trG(new THREE.ConeGeometry(0.068, 0.19, 10)), deerMat);
  muzzle.rotation.z = -Math.PI * 0.56;
  muzzle.position.set(0.42, 0.535, 0);
  const nose = new THREE.Mesh(trG(new THREE.SphereGeometry(0.018, 6, 6)), eyeMat);
  nose.position.set(0.51, 0.525, 0);
  const eyeL = new THREE.Mesh(trG(new THREE.SphereGeometry(0.014, 6, 6)), eyeMat);
  eyeL.position.set(0.32, 0.59, 0.066);
  const eyeR = eyeL.clone();
  eyeR.position.z = -0.066;

  [-0.068, 0.068].forEach((ez) => {
    const ear = new THREE.Mesh(trG(new THREE.ConeGeometry(0.032, 0.16, 7)), deerMat);
    ear.scale.set(0.6, 1.0, 1.0);
    ear.position.set(0.21, 0.65, ez);
    ear.rotation.set(ez > 0 ? 0.68 : -0.68, 0, 0.45);
    neckPivot.add(ear);
  });
  [-1, 1].forEach((side) => {
    const ac = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.26, 0.64, side * 0.03),
      new THREE.Vector3(0.21, 0.84, side * 0.16),
      new THREE.Vector3(0.28, 1.06, side * 0.28),
      new THREE.Vector3(0.38, 1.18, side * 0.22),
    ]);
    neckPivot.add(new THREE.Mesh(trG(new THREE.TubeGeometry(ac, 10, 0.012, 6, false)), antlerMat));
    [
      [new THREE.Vector3(0.23, 0.78, side * 0.12), new THREE.Vector3(0.38, 0.88, side * 0.14)],
      [new THREE.Vector3(0.24, 0.94, side * 0.22), new THREE.Vector3(0.36, 1.08, side * 0.28)],
      [new THREE.Vector3(0.26, 1.0, side * 0.26), new THREE.Vector3(0.18, 1.16, side * 0.34)],
    ].forEach(([a, b]) => {
      const tc = new THREE.CatmullRomCurve3([a, b]);
      neckPivot.add(new THREE.Mesh(trG(new THREE.TubeGeometry(tc, 4, 0.008, 5, false)), antlerMat));
    });
  });
  neckPivot.add(neck, skull, muzzle, nose, eyeL, eyeR);
  deerGroup.add(neckPivot);

  // Articulated anatomical stag legs with smooth joint blends (zero flat horizontal knee steps!)
  const legs: THREE.Group[] = [];
  const makeLeg = (lx: number, lz: number, isBack: boolean) => {
    const lg = new THREE.Group();
    lg.position.set(lx, 0.98, lz);
    const hipPt = new THREE.Vector3(0, 0, 0);
    const kneePt = new THREE.Vector3(isBack ? -0.075 : 0.02, -0.44, 0);
    const anklePt = new THREE.Vector3(isBack ? -0.045 : 0.025, -0.94, 0);
    const legCurve = new THREE.CatmullRomCurve3([hipPt, kneePt, anklePt]);
    const lGeo = trG(new THREE.TubeGeometry(legCurve, 14, 1.0, 10, false));
    const lp = lGeo.attributes.position;
    const pt = new THREE.Vector3();
    const vv = new THREE.Vector3();
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const rad = (isBack ? 0.095 : 0.072) * Math.pow(1 - t * 0.72, 1.25);
      legCurve.getPointAt(t, pt);
      for (let j = 0; j <= 10; j++) {
        const idx = i * 11 + j;
        vv.fromBufferAttribute(lp, idx).sub(pt).normalize().multiplyScalar(rad).add(pt);
        lp.setXYZ(idx, vv.x, vv.y, vv.z);
      }
    }
    lGeo.computeVertexNormals();
    const legMesh = new THREE.Mesh(lGeo, deerMat);
    legMesh.castShadow = true;
    const hoof = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.021, 0.028, 0.06, 6)), hoofMat);
    hoof.position.set(anklePt.x, anklePt.y - 0.015, 0);
    lg.add(legMesh, hoof);
    deerGroup.add(lg);
    legs.push(lg);
  };
  makeLeg(0.32, 0.11, false);
  makeLeg(0.32, -0.11, false);
  makeLeg(-0.34, 0.11, true);
  makeLeg(-0.34, -0.11, true);

  // Distant optional sighting: White Stag reserved quietly deep in the north-western pines [-54.2, -18.5] (never behind the fawn!)
  const deerStart = new THREE.Vector3(-54.2, assets.terrain.getHeight(-54.2, -18.5), -18.5);
  const deerRetreat = new THREE.Vector3(-57.8, assets.terrain.getHeight(-57.8, -23.0), -23.0);
  deerGroup.position.copy(deerStart);
  deerGroup.rotation.y = -0.22;
  group.add(deerGroup);

  // Occasional soaring birds circling gently high above the valley
  const birdWingGeo = trG(new THREE.PlaneGeometry(0.46, 0.13));
  birdWingGeo.translate(0.23, 0, 0);
  const birdMat = trM(new THREE.MeshBasicMaterial({ color: 0x262520, side: THREE.DoubleSide }));
  const birds: Array<{ g: THREE.Group; lw: THREE.Mesh; rw: THREE.Mesh; rad: number; h: number; spd: number; ph: number }> = [];
  for (let i = 0; i < 6; i++) {
    const bg = new THREE.Group();
    const lw = new THREE.Mesh(birdWingGeo, birdMat);
    const rw = new THREE.Mesh(birdWingGeo, birdMat);
    rw.scale.x = -1;
    bg.add(lw, rw);
    group.add(bg);
    birds.push({
      g: bg, lw, rw,
      rad: 26 + i * 7,
      h: 17 + (i % 3) * 4.5,
      spd: 0.08 + i * 0.015,
      ph: i * 1.1,
    });
  }

  let retreatProgress = 0;

  const update = (t: number, dt: number, playerPos: THREE.Vector3) => {
    // Animate hovering ivory butterfly above the spotted fawn's nose!
    if (fawnButterflyObj) {
      fawnButterflyObj.position.y = fawnButterflyBaseY + Math.sin(t * 2.4) * 0.032;
      fawnButterflyObj.rotation.z = Math.sin(t * 6.5) * 0.18;
      fawnButterflyObj.scale.y = fawnButterflyBaseScaleY * (0.82 + 0.26 * Math.sin(t * 13.5));
    }

    // Dust motes gently drifting inside clearing light shafts
    const pArr = moteGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < moteCount; i++) {
      let y = pArr.getY(i) + Math.sin(t * 0.7 + moteSeeds[i]) * dt * 0.08 + dt * 0.03;
      const base = assets.terrain.getHeight(pArr.getX(i), pArr.getZ(i));
      if (y > base + 5.2) y = base + 0.5;
      pArr.setY(i, y);
    }
    pArr.needsUpdate = true;

    // White deer: quietly stands in clearing, glances toward visitor, then glides softly into trees when close (< 8m)
    const dDist = playerPos.distanceTo(deerGroup.position);
    if (dDist < 8.5 && retreatProgress < 1) {
      retreatProgress = Math.min(1, retreatProgress + dt * 0.14);
    } else if (dDist > 26 && retreatProgress > 0) {
      retreatProgress = Math.max(0, retreatProgress - dt * 0.05);
    }
    const eased = retreatProgress * retreatProgress * (3 - 2 * retreatProgress);
    const curX = THREE.MathUtils.lerp(deerStart.x, deerRetreat.x, eased);
    const curZ = THREE.MathUtils.lerp(deerStart.z, deerRetreat.z, eased);
    deerGroup.position.set(curX, assets.terrain.getHeight(curX, curZ), curZ);
    const fade = 1 - Math.max(0, (eased - 0.65) / 0.35);
    deerMat.opacity = 0.94 * fade;
    hoofMat.opacity = 0.94 * fade;
    antlerMat.opacity = 0.94 * fade;
    deerGroup.visible = fade > 0.04;

    if (retreatProgress > 0.02 && retreatProgress < 0.98) {
      deerGroup.rotation.y = Math.atan2(-(deerRetreat.z - deerStart.z), deerRetreat.x - deerStart.x);
      legs.forEach((lg, idx) => {
        lg.rotation.z = Math.sin(t * 4.5 + (idx % 2 === 0 ? 0 : Math.PI) + (idx > 1 ? 1.5 : 0)) * 0.22;
      });
    } else {
      neckPivot.rotation.y = Math.sin(t * 0.45) * 0.28 + (dDist < 16 ? 0.35 : 0);
      neckPivot.rotation.z = Math.sin(t * 0.6) * 0.05;
      legs.forEach((lg) => { lg.rotation.z = 0; });
    }

    // Distant soaring birds
    for (const b of birds) {
      const a = t * b.spd + b.ph;
      const bx = -12 + Math.cos(a) * b.rad;
      const bz = -6 + Math.sin(a) * b.rad * 0.78;
      b.g.position.set(bx, b.h + Math.sin(t * 0.9 + b.ph) * 0.6, bz);
      b.g.rotation.y = -a;
      const flap = Math.sin(t * 3.8 + b.ph * 2) * 0.48;
      b.lw.rotation.z = flap;
      b.rw.rotation.z = -flap;
    }
  };

  return {
    group,
    deerWorldPos: deerStart,
    clearingCenter,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
