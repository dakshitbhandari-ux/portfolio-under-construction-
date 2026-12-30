import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { HERO_BED_ANCHOR, type BedInstanceTuple } from './constants';
import { createBacklitHedgeMaterial, createTulipMaterial, type GardenSharedUniforms } from './materials';
import { buildHeroOakTree } from './buildTrees';

export interface ButterflyAgent {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  homePos: THREE.Vector3;
  pos: THREE.Vector3;
  target: THREE.Vector3;
  phase: number;
  speed: number;
  isGuide: boolean;
  guideProgress: number;
  guideActive: boolean;
}

export interface FlowerGardenResult {
  group: THREE.Group;
  butterflies: ButterflyAgent[];
  triggerGuideButterfly: () => void;
  colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }>;
  tulipCount: number;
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

function resolveProtoName(rawName: string, assets: GardenAssets): string | null {
  if (assets.tulips.meshes.has(rawName)) return rawName;
  const grpKey = rawName.split(' ')[0] as keyof GardenAssets['tulips']['byGroup'];
  const list = assets.tulips.byGroup[grpKey];
  if (!list || list.length === 0) return null;
  const numMatch = rawName.match(/(\d+)/);
  const idx = numMatch ? parseInt(numMatch[1], 10) % list.length : 0;
  return list[idx];
}

export function buildFlowerGarden(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): FlowerGardenResult {
  const group = new THREE.Group();
  const colliders: FlowerGardenResult['colliders'] = [];
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const petalMat = createTulipMaterial(shared, 'petal');
  const foliageMat = createTulipMaterial(shared, 'foliage');
  const starMat = createTulipMaterial(shared, 'star');
  mats.push(petalMat, foliageMat, starMat);

  const buckets = new Map<string, THREE.Matrix4[]>();
  const colors = new Map<string, THREE.Color[]>();
  const pushInst = (protoName: string, mat4: THREE.Matrix4, tint?: THREE.Color) => {
    let arr = buckets.get(protoName);
    if (!arr) {
      arr = [];
      buckets.set(protoName, arr);
      colors.set(protoName, []);
    }
    arr.push(mat4);
    colors.get(protoName)!.push(tint ?? new THREE.Color(1, 1, 1));
  };

  const rng = makeRng(198904);
  const tmpPos = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpScale = new THREE.Vector3();
  const rotAnchor = new THREE.Quaternion();
  const tiltQuat = new THREE.Quaternion();
  const tiltEuler = new THREE.Euler();
  const mat4Tmp = new THREE.Matrix4();
  let tulipCount = 0;

  const bedInstances: BedInstanceTuple[] = assets.terrain.data.heroBedInstances;

  /**
   * Stamps the full dense 1,168-plant Woodland-Tulips.glb bed organically onto the terrain
   * (NO soil rectangle, NO short tree stub), keeping walking trails clear unless requested.
   */
  const placeFullWoodlandBed = (
    cx: number,
    cz: number,
    rotY: number,
    scale: number,
    respectTrail = true,
    keepSkipZones: Array<{ x: number; z: number; r: number }> = [],
    densityStride = 1
  ) => {
    rotAnchor.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
    for (let i = 0; i < bedInstances.length; i += densityStride) {
      const [rawName, tx, _ty, tz, qx, qy, qz, qw, sx, sy, sz] = bedInstances[i];
      const proto = resolveProtoName(rawName, assets);
      if (!proto) continue;

      tmpPos.set(tx * scale, 0, tz * scale).applyQuaternion(rotAnchor);
      const wx = cx + tmpPos.x;
      const wz = cz + tmpPos.z;
      if (respectTrail && assets.terrain.getTrailDistance(wx, wz) < 1.28) continue;
      if (keepSkipZones.some((z) => Math.hypot(wx - z.x, wz - z.z) < z.r)) continue;

      const wy = assets.terrain.getHeight(wx, wz) - 0.025;
      tmpQuat.set(qx, qy, qz, qw).premultiply(rotAnchor);
      tiltEuler.set((rng() - 0.5) * 0.08, (rng() - 0.5) * 0.28, (rng() - 0.5) * 0.08);
      tiltQuat.setFromEuler(tiltEuler);
      tmpQuat.multiply(tiltQuat);

      const hVar = 0.92 + rng() * 0.22;
      const s = scale * (0.94 + rng() * 0.14);
      tmpScale.set(sx * s, sy * s * hVar, sz * s);
      mat4Tmp.compose(new THREE.Vector3(wx, wy, wz), tmpQuat, tmpScale);

      const tint = new THREE.Color().setRGB(
        0.92 + rng() * 0.16,
        0.92 + rng() * 0.14,
        0.88 + rng() * 0.15
      );
      pushInst(proto, mat4Tmp.clone(), tint);
      if (!proto.startsWith('Spear') && !proto.startsWith('Star')) tulipCount++;
    }
  };

  // Hero dark oak tree standing right in the upper-right of the 00-Original / 01-Front-South frame
  const heroRotQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), HERO_BED_ANCHOR.rotY);
  const heroTreeOff = new THREE.Vector3(0.84 * HERO_BED_ANCHOR.scale, 0, -0.72 * HERO_BED_ANCHOR.scale).applyQuaternion(heroRotQ);
  const htx = HERO_BED_ANCHOR.x + heroTreeOff.x;
  const htz = HERO_BED_ANCHOR.z + heroTreeOff.z;
  const hty = assets.terrain.getHeight(htx, htz);

  // Second guardian oak beside the trail where the bicycle is parked
  const parkTreeX = -5.85;
  const parkTreeZ = 30.25;
  const parkTreeY = assets.terrain.getHeight(parkTreeX, parkTreeZ);

  const treeClear = [
    { x: htx, z: htz, r: 0.62 },
    { x: parkTreeX, z: parkTreeZ, r: 0.56 },
  ];

  // 1. Primary Hero Bed matching 01-Front-South.png / 00-Original.webp verbatim!
  placeFullWoodlandBed(HERO_BED_ANCHOR.x, HERO_BED_ANCHOR.z, HERO_BED_ANCHOR.rotY, HERO_BED_ANCHOR.scale, false, treeClear, 1);

  // 2. Full RIGHT-SIDE Tulip Beds (continuing past the oak trunk & right flank of arrival trail!)
  placeFullWoodlandBed(-3.6, 28.1, -0.22, 1.06, true, treeClear, isLowQuality ? 2 : 1);
  placeFullWoodlandBed(-13.8, 28.4, 0.36, 1.04, true, treeClear, isLowQuality ? 2 : 1);
  placeFullWoodlandBed(0.8, 30.6, -0.45, 1.02, true, treeClear, isLowQuality ? 2 : 1);

  // 3. Full LEFT-SIDE Tulip Beds (mirroring the exact same density & lighting along the LEFT flank of the trail!)
  placeFullWoodlandBed(-11.8, 34.4, -0.24, 1.05, true, treeClear, isLowQuality ? 2 : 1);
  placeFullWoodlandBed(-17.4, 32.0, 0.32, 1.04, true, treeClear, isLowQuality ? 2 : 1);
  placeFullWoodlandBed(-22.8, 30.4, 0.56, 1.02, true, treeClear, isLowQuality ? 2 : 1);

  const heroOak = buildHeroOakTree(assets, shared, htx, hty, htz, 14.2, 0.46, 707, -0.22, 0.15);
  group.add(heroOak.group);
  geos.push(...heroOak.disposables.geos);
  mats.push(...heroOak.disposables.mats);
  colliders.push({ x: htx, z: htz, radius: 0.48, minY: hty, maxY: hty + 4.0 });

  const parkOak = buildHeroOakTree(assets, shared, parkTreeX, parkTreeY, parkTreeZ, 12.6, 0.38, 919, 0.35, -0.18);
  group.add(parkOak.group);
  geos.push(...parkOak.disposables.geos);
  mats.push(...parkOak.disposables.mats);
  colliders.push({ x: parkTreeX, z: parkTreeZ, radius: 0.42, minY: parkTreeY, maxY: parkTreeY + 4.0 });

  // 3. Populate natural surrounding irregular tulip drifts seamlessly linking all beds
  const patchScale = isLowQuality ? 0.55 : 1.0;
  const patches = assets.terrain.data.tulipPatches;
  const allColorGroups: Array<'Butter' | 'Apricot' | 'Raspberry' | 'Crimson' | 'Claret' | 'Ivory'> = [
    'Butter', 'Apricot', 'Raspberry', 'Crimson', 'Claret', 'Ivory',
  ];

  const scatterTulipCluster = (
    cx: number,
    cz: number,
    radius: number,
    count: number,
    weights: number[]
  ) => {
    const cum: number[] = [];
    let acc = 0;
    for (const w of weights) {
      acc += w;
      cum.push(acc);
    }
    for (let i = 0; i < count; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = Math.pow(rng(), 0.72) * radius;
      const wx = cx + Math.cos(ang) * dist;
      const wz = cz + Math.sin(ang) * dist;
      if (assets.terrain.getTrailDistance(wx, wz) < 1.32) continue;
      if (Math.hypot(wx - htx, wz - htz) < 0.70) continue;
      if (Math.hypot(wx - parkTreeX, wz - parkTreeZ) < 0.62) continue;
      if (Math.abs(wx - HERO_BED_ANCHOR.x) < 2.3 && Math.abs(wz - HERO_BED_ANCHOR.z) < 1.55) continue;

      const wy = assets.terrain.getHeight(wx, wz) - 0.025;
      const rv = rng() * acc;
      let grpIdx = 0;
      for (let k = 0; k < cum.length; k++) {
        if (rv <= cum[k]) {
          grpIdx = k;
          break;
        }
      }
      const grp = allColorGroups[grpIdx];
      const list = assets.tulips.byGroup[grp];
      const proto = list[Math.floor(rng() * list.length)];
      const sc = 0.88 + rng() * 0.44;
      const tall = grp === 'Raspberry' || grp === 'Crimson' ? 1.18 : 1.0;
      tiltEuler.set((rng() - 0.5) * 0.14, rng() * Math.PI * 2, (rng() - 0.5) * 0.14);
      tmpQuat.setFromEuler(tiltEuler);
      tmpScale.set(sc, sc * (0.9 + rng() * 0.28) * tall, sc);
      mat4Tmp.compose(new THREE.Vector3(wx, wy, wz), tmpQuat, tmpScale);
      pushInst(proto, mat4Tmp.clone(), new THREE.Color(0.92 + rng() * 0.16, 0.92 + rng() * 0.16, 0.88 + rng() * 0.16));
      tulipCount++;

      // Paired lush olive spear leaves so zero bare brown gaps show beneath clusters
      const leafCnt = rng() < 0.85 ? 2 : 1;
      for (let l = 0; l < leafCnt; l++) {
        const lList = assets.tulips.byGroup.Spear;
        const lp = lList[Math.floor(rng() * lList.length)];
        const lx = wx + (rng() - 0.5) * 0.36;
        const lz = wz + (rng() - 0.5) * 0.36;
        tiltEuler.set((rng() - 0.5) * 0.16, rng() * Math.PI * 2, (rng() - 0.5) * 0.16);
        tmpQuat.setFromEuler(tiltEuler);
        const lsc = 0.9 + rng() * 0.55;
        tmpScale.set(lsc, lsc * (0.9 + rng() * 0.45), lsc);
        mat4Tmp.compose(new THREE.Vector3(lx, assets.terrain.getHeight(lx, lz) - 0.02, lz), tmpQuat, tmpScale);
        pushInst(lp, mat4Tmp.clone(), new THREE.Color(0.76 + rng() * 0.26, 0.84 + rng() * 0.22, 0.66 + rng() * 0.22));
      }
      if (rng() < 0.32) {
        const sList = assets.tulips.byGroup.Star;
        const sp = sList[Math.floor(rng() * sList.length)];
        const sx = wx + (rng() - 0.5) * 0.5;
        const sz = wz + (rng() - 0.5) * 0.5;
        tiltEuler.set(0, rng() * Math.PI * 2, 0);
        tmpQuat.setFromEuler(tiltEuler);
        const ssc = 0.9 + rng() * 0.45;
        tmpScale.set(ssc, ssc, ssc);
        mat4Tmp.compose(new THREE.Vector3(sx, assets.terrain.getHeight(sx, sz) - 0.01, sz), tmpQuat, tmpScale);
        pushInst(sp, mat4Tmp.clone(), new THREE.Color(1, 0.97, 0.88));
      }
    }
  };

  for (let i = 0; i < patches.length; i++) {
    const p = patches[i];
    const isNorth = p.z < 28.5;
    const isEast = p.x > -6.5;
    const weights = isNorth
      ? [0.12, 0.26, 0.32, 0.16, 0.10, 0.04]
      : isEast
        ? [0.38, 0.32, 0.10, 0.06, 0.07, 0.07]
        : [0.46, 0.26, 0.08, 0.04, 0.06, 0.10];
    scatterTulipCluster(p.x, p.z, p.r * 1.45, Math.round(14 * patchScale), weights);
  }

  // Deep backdrop drift behind hero bed AND right-side extension bed (dark tall reds + peach!)
  scatterTulipCluster(-9.2, 24.4, 4.4, Math.round(48 * patchScale), [0.06, 0.20, 0.36, 0.22, 0.14, 0.02]);
  scatterTulipCluster(-3.8, 25.0, 4.0, Math.round(44 * patchScale), [0.10, 0.28, 0.32, 0.16, 0.12, 0.02]);
  scatterTulipCluster(-14.6, 25.6, 3.6, Math.round(36 * patchScale), [0.22, 0.32, 0.24, 0.12, 0.08, 0.02]);
  // Right-side trail sweep as visitor walks from Waypoint 01 toward Waypoint 02
  scatterTulipCluster(-18.6, 27.6, 3.8, Math.round(38 * patchScale), [0.36, 0.30, 0.16, 0.06, 0.06, 0.06]);
  // Foreground yellow/ivory extension along cycling arrival trail (east & south-east)
  scatterTulipCluster(-3.6, 33.8, 3.8, Math.round(34 * patchScale), [0.46, 0.26, 0.08, 0.04, 0.06, 0.10]);
  scatterTulipCluster(1.8, 34.4, 4.2, Math.round(32 * patchScale), [0.42, 0.30, 0.10, 0.06, 0.06, 0.06]);

  // DENSE sparkling backlit meadow star-flowers & tall foliage screen framing behind ALL beds (01-Front-South.png!)
  const starBackCount = Math.round(190 * patchScale);
  for (let i = 0; i < starBackCount; i++) {
    const wx = -17.5 + rng() * 21.5;
    const wz = 21.2 + rng() * 5.2;
    if (assets.terrain.getTrailDistance(wx, wz) < 1.3) continue;
    const wy = assets.terrain.getHeight(wx, wz) - 0.015;
    const sList = assets.tulips.byGroup.Star;
    const sp = sList[Math.floor(rng() * sList.length)];
    tiltEuler.set(0, rng() * Math.PI * 2, 0);
    tmpQuat.setFromEuler(tiltEuler);
    const sc = 1.05 + rng() * 0.78;
    tmpScale.set(sc, sc * (1.1 + rng() * 0.45), sc);
    mat4Tmp.compose(new THREE.Vector3(wx, wy, wz), tmpQuat, tmpScale);
    pushInst(sp, mat4Tmp.clone(), new THREE.Color(1, 0.96, 0.82));

    const lList = assets.tulips.byGroup.Spear;
    const lp = lList[Math.floor(rng() * lList.length)];
    tmpScale.set(sc * 1.25, sc * (1.4 + rng() * 0.85), sc * 1.25);
    mat4Tmp.compose(new THREE.Vector3(wx + (rng() - 0.5) * 0.42, wy, wz + (rng() - 0.5) * 0.42), tmpQuat, tmpScale);
    pushInst(lp, mat4Tmp.clone(), new THREE.Color(0.76, 0.88, 0.58));
  }

  // Lush soft curved 3-blade grass tufts filling edges around the beds (zero bare dirt gaps!)
  const makeGrassTuft = () => {
    const pos: number[] = [];
    const col: number[] = [];
    const blades = [
      { ang: 0.0, h: 0.30, lean: 0.08, w: 0.022 },
      { ang: 2.1, h: 0.25, lean: 0.07, w: 0.019 },
      { ang: 4.2, h: 0.28, lean: 0.09, w: 0.020 },
    ];
    for (const b of blades) {
      const ca = Math.cos(b.ang);
      const sa = Math.sin(b.ang);
      const px = -sa * b.w;
      const pz = ca * b.w;
      pos.push(px, 0, pz, -px, 0, -pz, ca * b.lean, b.h, sa * b.lean);
      col.push(0.035, 0.055, 0.018, 0.035, 0.055, 0.018, 0.14, 0.21, 0.06);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    return g;
  };
  const edgeBladeGeo = makeGrassTuft();
  geos.push(edgeBladeGeo);

  const grassCount = isLowQuality ? 750 : 2100;
  const grassMats: THREE.Matrix4[] = [];
  const grassCols: THREE.Color[] = [];
  for (let i = 0; i < grassCount; i++) {
    const wx = -24 + rng() * 38;
    const wz = 18 + rng() * 22;
    const td = assets.terrain.getTrailDistance(wx, wz);
    if (td < 1.24) continue;
    const wy = assets.terrain.getHeight(wx, wz) - 0.02;
    tiltEuler.set((rng() - 0.5) * 0.22, rng() * Math.PI * 2, (rng() - 0.5) * 0.22);
    tmpQuat.setFromEuler(tiltEuler);
    const sc = 0.72 + rng() * 0.88;
    tmpScale.set(sc, sc * (0.72 + rng() * 0.55), sc);
    mat4Tmp.compose(new THREE.Vector3(wx, wy, wz), tmpQuat, tmpScale);
    grassMats.push(mat4Tmp.clone());
    grassCols.push(new THREE.Color(0.72 + rng() * 0.28, 0.80 + rng() * 0.24, 0.60 + rng() * 0.2));
  }
  const grassInst = new THREE.InstancedMesh(edgeBladeGeo, foliageMat, grassMats.length);
  grassMats.forEach((m, i) => {
    grassInst.setMatrixAt(i, m);
    grassInst.setColorAt(i, grassCols[i]);
  });
  grassInst.instanceMatrix.needsUpdate = true;
  if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
  grassInst.receiveShadow = true;
  group.add(grassInst);

  // Build GPU-instanced meshes for every tulip, spear leaf, and star flower prototype
  for (const [protoName, matsList] of buckets.entries()) {
    const geo = assets.tulips.meshes.get(protoName);
    if (!geo || matsList.length === 0) continue;
    const mat = protoName.startsWith('Spear')
      ? foliageMat
      : protoName.startsWith('Star')
        ? starMat
        : petalMat;
    const inst = new THREE.InstancedMesh(geo, mat, matsList.length);
    const cols = colors.get(protoName)!;
    for (let i = 0; i < matsList.length; i++) {
      inst.setMatrixAt(i, matsList[i]);
      inst.setColorAt(i, cols[i]);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    // Trees, hero oaks, cyclist, bicycle, and architecture cast crisp shadows onto the beds;
    // keeping 7,000+ dense plants out of the 2048px shadow pass cuts vertex load ~50% & eliminates petal acne!
    inst.castShadow = false;
    inst.receiveShadow = true;
    group.add(inst);
  }

  // 4. Real CC0 Poly Haven Ferns, Shrubs & Mossy Rocks — GPU-instanced (~5 draw calls instead of ~180!)
  const scatterModel = (
    proto: THREE.Group | null,
    spots: Array<{ x: number; z: number; s: number; rot?: number; sink?: number }>
  ) => {
    if (!proto) return;
    proto.updateMatrixWorld(true);
    const invRoot = proto.matrixWorld.clone().invert();
    const subParts: Array<{ geo: THREE.BufferGeometry; mat: THREE.Material | THREE.Material[]; local: THREE.Matrix4 }> = [];
    proto.traverse((ch) => {
      if ((ch as THREE.Mesh).isMesh) {
        const m = ch as THREE.Mesh;
        subParts.push({
          geo: m.geometry,
          mat: m.material,
          local: m.matrixWorld.clone().premultiply(invRoot),
        });
      }
    });
    if (subParts.length === 0) return;

    const validSpots = spots.filter((sp) => assets.terrain.getTrailDistance(sp.x, sp.z) >= 2.0);
    if (validSpots.length === 0) return;

    const placeDummy = new THREE.Object3D();
    const finalMat = new THREE.Matrix4();
    const spotMatrices = validSpots.map((sp) => {
      const y = assets.terrain.getHeight(sp.x, sp.z) - (sp.sink ?? 0.04);
      placeDummy.position.set(sp.x, y, sp.z);
      placeDummy.rotation.set(0, sp.rot ?? rng() * Math.PI * 2, 0);
      placeDummy.scale.setScalar(sp.s);
      placeDummy.updateMatrix();
      return placeDummy.matrix.clone();
    });

    for (const part of subParts) {
      const inst = new THREE.InstancedMesh(part.geo, part.mat, spotMatrices.length);
      for (let i = 0; i < spotMatrices.length; i++) {
        finalMat.multiplyMatrices(spotMatrices[i], part.local);
        inst.setMatrixAt(i, finalMat);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.castShadow = false;
      inst.receiveShadow = true;
      group.add(inst);
    }
  };

  // Continuous lush dark-olive background shrub hedge wall (hiding bare ground behind oak trunk — 01-Front-South.png!)
  const shrubSpots: Array<{ x: number; z: number; s: number; rot?: number; sink?: number }> = [];
  for (let i = 0; i < 34; i++) {
    shrubSpots.push({
      x: -19.5 + i * 0.85 + (rng() - 0.5) * 0.45,
      z: 22.8 + (rng() - 0.5) * 2.1,
      s: 1.55 + rng() * 1.15,
      sink: 0.16,
    });
  }
  // Second staggered deeper shrub tier so zero sky/dirt gaps slip between bushes!
  for (let i = 0; i < 24; i++) {
    shrubSpots.push({
      x: -18.5 + i * 1.12 + (rng() - 0.5) * 0.6,
      z: 20.6 + (rng() - 0.5) * 1.6,
      s: 2.1 + rng() * 1.1,
      sink: 0.2,
    });
  }
  shrubSpots.push(
    { x: -20.5, z: 26.8, s: 1.6, sink: 0.16 },
    { x: -21.2, z: 30.2, s: 1.35, sink: 0.14 },
    { x: 4.5, z: 27.6, s: 1.65, sink: 0.16 },
    { x: 5.2, z: 30.8, s: 1.5, sink: 0.16 },
    { x: -4.2, z: 37.2, s: 1.35, sink: 0.14 },
    { x: -13.0, z: 36.8, s: 1.25, sink: 0.14 }
  );
  scatterModel(assets.models.shrub, shrubSpots);

  // Radiant backlit golden-olive dew hedge wall behind ALL beds (recreates 01-Front-South.png upper-third shimmer!)
  const hedgeCardMat = createBacklitHedgeMaterial(assets.proceduralTex.birchSpray, shared);
  mats.push(hedgeCardMat);
  const hedgeCardGeo = new THREE.PlaneGeometry(2.3, 2.1);
  geos.push(hedgeCardGeo);
  const hedgeCount = isLowQuality ? 95 : 190;
  const hedgeInst = new THREE.InstancedMesh(hedgeCardGeo, hedgeCardMat, hedgeCount);
  const hDummy = new THREE.Object3D();
  for (let i = 0; i < hedgeCount; i++) {
    const isLeftFlank = i > hedgeCount * 0.72;
    const hx = isLeftFlank ? -25.0 + rng() * 17.0 : -20.5 + rng() * 26.5;
    const hz = isLeftFlank ? 38.0 + rng() * 2.6 : 21.8 + rng() * 3.0;
    const hy = assets.terrain.getHeight(hx, hz) + 0.65 + rng() * 0.85;
    hDummy.position.set(hx, hy, hz);
    hDummy.rotation.set((rng() - 0.5) * 0.35, rng() * Math.PI * 2, (rng() - 0.5) * 0.2);
    const hsc = 0.92 + rng() * 0.82;
    hDummy.scale.set(hsc, hsc, hsc);
    hDummy.updateMatrix();
    hedgeInst.setMatrixAt(i, hDummy.matrix);
    hedgeInst.setColorAt(i, new THREE.Color(0.75 + rng() * 0.35, 0.80 + rng() * 0.32, 0.54 + rng() * 0.22));
  }
  hedgeInst.instanceMatrix.needsUpdate = true;
  if (hedgeInst.instanceColor) hedgeInst.instanceColor.needsUpdate = true;
  hedgeInst.receiveShadow = true;
  group.add(hedgeInst);

  // Subtle wet-dew leaf glints tucked STRICTLY on the real hedge surface & star flowers (zero floating snow!)
  const dewCount = isLowQuality ? 260 : 560;
  const dewPos = new Float32Array(dewCount * 3);
  const dewPhases = new Float32Array(dewCount);
  const dewSizes = new Float32Array(dewCount);
  for (let i = 0; i < dewCount; i++) {
    const dx = -18.5 + rng() * 23.0;
    const dz = 22.8 + rng() * 2.2;
    // Strictly inside the glowing hedge bank height band (0.75..1.75m right behind tall red tulips!)
    const dy = assets.terrain.getHeight(dx, dz) + 0.72 + rng() * 1.05;
    dewPos[i * 3] = dx;
    dewPos[i * 3 + 1] = dy;
    dewPos[i * 3 + 2] = dz;
    dewPhases[i] = rng() * Math.PI * 2;
    dewSizes[i] = 0.52 + Math.pow(rng(), 2.2) * 1.05;
  }
  const dewGeo = new THREE.BufferGeometry();
  dewGeo.setAttribute('position', new THREE.BufferAttribute(dewPos, 3));
  dewGeo.setAttribute('aPhase', new THREE.BufferAttribute(dewPhases, 1));
  dewGeo.setAttribute('aSize', new THREE.BufferAttribute(dewSizes, 1));
  const dewMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: shared.uTime },
    vertexShader: /* glsl */ `
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime;
      varying float vTw;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vTw = 0.52 + 0.48 * sin(uTime * 1.85 + aPhase * 3.1);
        gl_PointSize = clamp(((18.0 + 20.0 * vTw) * aSize) / max(1.0, -mv.z), 1.4, 8.2);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vTw;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float core = exp(-d * d * 28.0);
        float crossS = (exp(-abs(p.x) * 16.0) * exp(-abs(p.y) * 4.5) + exp(-abs(p.y) * 16.0) * exp(-abs(p.x) * 4.5)) * 0.28;
        float a = (core * 1.05 + crossS) * vTw;
        if (a < 0.03) discard;
        gl_FragColor = vec4(0.92, 0.85, 0.56, a * 0.58);
      }
    `,
  });
  geos.push(dewGeo);
  mats.push(dewMat);
  group.add(new THREE.Points(dewGeo, dewMat));

  // Shade ferns tucked gently near oak trunks and bed borders
  const fernSpots: Array<{ x: number; z: number; s: number; sink?: number }> = [];
  for (let i = 0; i < 22; i++) {
    const a = rng() * Math.PI * 2;
    const r = 1.0 + rng() * 4.5;
    fernSpots.push({ x: htx + Math.cos(a) * r, z: htz + Math.sin(a) * r, s: 0.78 + rng() * 0.7, sink: 0.04 });
  }
  for (let i = 0; i < 12; i++) {
    const a = rng() * Math.PI * 2;
    const r = 0.9 + rng() * 2.5;
    fernSpots.push({ x: parkTreeX + Math.cos(a) * r, z: parkTreeZ + Math.sin(a) * r, s: 0.68 + rng() * 0.55, sink: 0.04 });
  }
  scatterModel(assets.models.fern, fernSpots);

  // Buried mossy stones strictly kept well off the 2.2m walking trail
  if (assets.models.rockSet) {
    const rockMeshes: THREE.Mesh[] = [];
    assets.models.rockSet.traverse((c) => { if ((c as THREE.Mesh).isMesh) rockMeshes.push(c as THREE.Mesh); });
    const rockSpots = [
      { x: -12.4, z: 29.8, s: 0.65 },
      { x: -15.4, z: 28.4, s: 0.85 },
      { x: -18.2, z: 25.0, s: 0.95 },
      { x: -26.5, z: 21.0, s: 1.1 },
    ];
    rockSpots.forEach((sp, idx) => {
      if (rockMeshes.length === 0) return;
      if (assets.terrain.getTrailDistance(sp.x, sp.z) < 2.2) return;
      const m = rockMeshes[idx % rockMeshes.length].clone();
      const y = assets.terrain.getHeight(sp.x, sp.z) - 0.16 * sp.s;
      m.position.set(sp.x, y, sp.z);
      m.rotation.set(0, rng() * Math.PI * 2, 0);
      m.scale.setScalar(sp.s);
      m.castShadow = false;
      m.receiveShadow = true;
      group.add(m);
    });
  }

  // 5. Restrained diagonal golden canopy light shafts across the garden beds
  const shaftGeo = new THREE.PlaneGeometry(4.4, 13.0);
  const shaftMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uTime: shared.uTime },
    vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float edge = sin(vUv.x * 3.14159);
        edge = edge * edge;
        float topFade = smoothstep(1.0, 0.72, vUv.y);
        float botFade = smoothstep(0.0, 0.34, vUv.y);
        float shimmer = 0.85 + 0.15 * sin(uTime * 0.4 + vUv.x * 4.5);
        gl_FragColor = vec4(1.0, 0.86, 0.54, edge * topFade * botFade * shimmer * 0.068);
      }
    `,
  });
  geos.push(shaftGeo);
  mats.push(shaftMat);
  [
    { x: -10.2, z: 26.2, ry: -0.25 },
    { x: -4.2, z: 25.4, ry: 0.18 },
    { x: -13.6, z: 27.6, ry: -0.35 },
  ].forEach((sc) => {
    const mesh = new THREE.Mesh(shaftGeo, shaftMat);
    mesh.position.set(sc.x, assets.terrain.getHeight(sc.x, sc.z) + 5.2, sc.z);
    mesh.rotation.set(-0.42, sc.ry, 0.18);
    group.add(mesh);
  });

  // 6. Pale Cream-Lemon Woodland Butterflies (one guide butterfly lifts when bell rings!)
  const wingGeo = new THREE.PlaneGeometry(0.075, 0.075);
  wingGeo.translate(0.037, 0, 0);
  const wingMat = new THREE.MeshBasicMaterial({
    map: assets.proceduralTex.butterflyWing,
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
  });
  geos.push(wingGeo);
  mats.push(wingMat);

  const butterflies: ButterflyAgent[] = [];
  const createButterfly = (home: THREE.Vector3, isGuide = false): ButterflyAgent => {
    const bg = new THREE.Group();
    const lWing = new THREE.Mesh(wingGeo, wingMat);
    const rWing = new THREE.Mesh(wingGeo, wingMat);
    rWing.scale.x = -1;
    bg.add(lWing, rWing);
    bg.position.copy(home);
    group.add(bg);
    return {
      group: bg,
      leftWing: lWing,
      rightWing: rWing,
      homePos: home.clone(),
      pos: home.clone(),
      target: home.clone().add(new THREE.Vector3((rng() - 0.5) * 3, 0.5, (rng() - 0.5) * 3)),
      phase: rng() * Math.PI * 2,
      speed: 0.8 + rng() * 0.6,
      isGuide,
      guideProgress: 0,
      guideActive: false,
    };
  };

  const guideHome = new THREE.Vector3(-8.4, assets.terrain.getHeight(-8.4, 29.0) + 0.52, 29.0);
  butterflies.push(createButterfly(guideHome, true));
  const bfCount = isLowQuality ? 4 : 9;
  for (let i = 0; i < bfCount; i++) {
    const bx = -15.5 + rng() * 18.0;
    const bz = 25.0 + rng() * 8.5;
    butterflies.push(createButterfly(new THREE.Vector3(bx, assets.terrain.getHeight(bx, bz) + 0.7 + rng() * 0.9, bz), false));
  }

  const guideCurve = new THREE.CatmullRomCurve3([
    guideHome.clone(),
    new THREE.Vector3(-12.5, assets.terrain.getHeight(-12.5, 30.2) + 1.35, 30.2),
    new THREE.Vector3(-20.0, assets.terrain.getHeight(-20.0, 29.5) + 1.6, 29.5),
    new THREE.Vector3(-28.5, assets.terrain.getHeight(-28.5, 25.0) + 1.75, 25.0),
    new THREE.Vector3(-37.0, assets.terrain.getHeight(-37.0, 16.5) + 1.6, 16.5),
    new THREE.Vector3(-42.5, assets.terrain.getHeight(-42.5, 7.5) + 1.35, 7.5),
  ]);

  const triggerGuideButterfly = () => {
    const g = butterflies[0];
    if (g) {
      g.guideActive = true;
      if (g.guideProgress > 0.95) g.guideProgress = 0;
    }
  };

  const update = (t: number, dt: number, _playerPos: THREE.Vector3) => {
    for (const bf of butterflies) {
      let flapSpeed = 14.5;
      if (bf.isGuide && bf.guideActive) {
        bf.guideProgress = Math.min(1, bf.guideProgress + dt * 0.045);
        const targetOnPath = guideCurve.getPointAt(bf.guideProgress);
        targetOnPath.y += Math.sin(t * 2.8 + bf.phase) * 0.24;
        targetOnPath.x += Math.cos(t * 1.9 + bf.phase) * 0.35;
        bf.pos.lerp(targetOnPath, Math.min(1, dt * 3.0));
        bf.group.lookAt(guideCurve.getPointAt(Math.min(1, bf.guideProgress + 0.04)));
        if (bf.guideProgress >= 0.99) {
          bf.pos.x += Math.sin(t * 1.3) * dt * 0.6;
          bf.pos.z += Math.cos(t * 1.1) * dt * 0.6;
        }
      } else if (bf.isGuide) {
        flapSpeed = 1.6;
        bf.pos.copy(bf.homePos);
        bf.pos.y += Math.sin(t * 1.2) * 0.015;
      } else {
        if (bf.pos.distanceTo(bf.target) < 0.35 || rng() < dt * 0.35) {
          bf.target.set(
            bf.homePos.x + (rng() - 0.5) * 6.5,
            assets.terrain.getHeight(bf.homePos.x, bf.homePos.z) + 0.45 + rng() * 1.65,
            bf.homePos.z + (rng() - 0.5) * 6.5
          );
        }
        const dir = bf.target.clone().sub(bf.pos).normalize();
        bf.pos.addScaledVector(dir, bf.speed * dt);
        bf.pos.y += Math.sin(t * 4.2 + bf.phase) * dt * 0.32;
        bf.group.lookAt(bf.pos.clone().add(dir));
      }

      bf.group.position.copy(bf.pos);
      const flap = Math.sin(t * flapSpeed + bf.phase) * (bf.isGuide && !bf.guideActive ? 0.52 : 1.05) + 0.15;
      bf.leftWing.rotation.y = -flap;
      bf.rightWing.rotation.y = flap;
    }
  };

  return {
    group,
    butterflies,
    triggerGuideButterfly,
    colliders,
    tulipCount,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
