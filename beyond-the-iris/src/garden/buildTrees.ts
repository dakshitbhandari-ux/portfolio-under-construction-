import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { createFoliageCardMaterial, type GardenSharedUniforms } from './materials';
import type { TreePlacement } from './constants';

export interface TreeBuildResult {
  group: THREE.Group;
  colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }>;
  dispose: () => void;
}

function makeRng(seedStart: number) {
  let s = seedStart;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createTaperedLimb(
  curve: THREE.CatmullRomCurve3,
  segs: number,
  r0: number,
  r1: number,
  radSegs = 8,
  flare = 0.38
): THREE.BufferGeometry {
  const geo = new THREE.TubeGeometry(curve, segs, 1, radSegs, false);
  const pos = geo.attributes.position;
  const pt = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const baseFlare = t < 0.16 ? Math.pow(1 - t / 0.16, 1.8) * r0 * flare : 0;
    const r = r0 + (r1 - r0) * Math.pow(t, 0.78) + baseFlare;
    curve.getPointAt(t, pt);
    for (let j = 0; j <= radSegs; j++) {
      const idx = i * (radSegs + 1) + j;
      v.fromBufferAttribute(pos, idx).sub(pt).normalize().multiplyScalar(r).add(pt);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a single high-detail hero broadleaf woodland oak (used for the dark upper-right
 * trunk flanking the 00-Original.webp tulip bed and nearby park-bike tree — full continuous trunk!).
 */
export function buildHeroOakTree(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  x: number,
  y: number,
  z: number,
  height: number,
  baseRadius: number,
  seed: number,
  leanX = 0,
  leanZ = 0
): { group: THREE.Group; disposables: { geos: THREE.BufferGeometry[]; mats: THREE.Material[] } } {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const barkMat = new THREE.MeshStandardMaterial({
    map: assets.pbr.oakBark.map,
    normalMap: assets.pbr.oakBark.normalMap,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughnessMap: assets.pbr.oakBark.roughnessMap,
    aoMap: assets.pbr.oakBark.aoMap,
    aoMapIntensity: 0.55,
    color: 0x6c5b49,
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.32,
  });
  mats.push(barkMat);

  const canopyMat = createFoliageCardMaterial(assets.proceduralTex.oakSpray, shared, 0x7c8f58, 0.085);
  mats.push(canopyMat);

  // Continuous tall organic curved trunk seated deeply into ground (-0.35m)
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.35, 0),
    new THREE.Vector3(leanX * 0.25, height * 0.22, leanZ * 0.25),
    new THREE.Vector3(leanX * 0.6 + (rng() - 0.5) * 0.35, height * 0.5, leanZ * 0.6 + (rng() - 0.5) * 0.35),
    new THREE.Vector3(leanX + (rng() - 0.5) * 0.5, height * 0.76, leanZ + (rng() - 0.5) * 0.5),
  ]);
  const trunkGeo = createTaperedLimb(trunkCurve, 14, baseRadius, baseRadius * 0.34, 12, 0.48);
  geos.push(trunkGeo);
  const trunk = new THREE.Mesh(trunkGeo, barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Exposed flared roots climbing smoothly into leaf litter
  const rootCount = 5;
  for (let i = 0; i < rootCount; i++) {
    const a = (i / rootCount) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const len = baseRadius * (2.6 + rng() * 1.4);
    const rc = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * baseRadius * 0.52, baseRadius * 1.1, Math.sin(a) * baseRadius * 0.52),
      new THREE.Vector3(Math.cos(a) * len * 0.48, baseRadius * 0.35, Math.sin(a) * len * 0.48),
      new THREE.Vector3(Math.cos(a) * len, -0.22, Math.sin(a) * len),
    ]);
    const rGeo = createTaperedLimb(rc, 6, baseRadius * 0.32, 0.05, 7, 0.0);
    geos.push(rGeo);
    const rm = new THREE.Mesh(rGeo, barkMat);
    rm.castShadow = true;
    rm.receiveShadow = true;
    group.add(rm);
  }

  // Primary spreading limbs + layered alpha-cutout leaf spray clusters (NO icosphere blobs!)
  const cardGeo = new THREE.PlaneGeometry(3.4, 3.4);
  geos.push(cardGeo);
  const branchCount = 6;
  const sprayMatrices: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < branchCount; i++) {
    const tAttach = 0.48 + (i / branchCount) * 0.48;
    const origin = trunkCurve.getPointAt(Math.min(1, tAttach));
    const a = (i / branchCount) * Math.PI * 2 + rng() * 0.7;
    const bLen = height * (0.34 + rng() * 0.22);
    const mid = origin.clone().add(new THREE.Vector3(Math.cos(a) * bLen * 0.55, bLen * 0.34, Math.sin(a) * bLen * 0.55));
    const end = origin.clone().add(new THREE.Vector3(Math.cos(a) * bLen, bLen * (0.38 + rng() * 0.28), Math.sin(a) * bLen));
    const bc = new THREE.CatmullRomCurve3([origin, mid, end]);
    const bGeo = createTaperedLimb(bc, 7, baseRadius * 0.32, 0.045, 7, 0.0);
    geos.push(bGeo);
    const bm = new THREE.Mesh(bGeo, barkMat);
    bm.castShadow = true;
    group.add(bm);

    // Leaf spray cards clustered organically around mid-to-end of each limb
    const cards = 10;
    for (let c = 0; c < cards; c++) {
      const f = 0.45 + rng() * 0.65;
      const p = bc.getPointAt(Math.min(1, f));
      dummy.position.set(
        p.x + (rng() - 0.5) * 2.1,
        p.y + (rng() - 0.35) * 1.4,
        p.z + (rng() - 0.5) * 2.1
      );
      dummy.rotation.set(
        (rng() - 0.5) * 1.4,
        rng() * Math.PI * 2,
        (rng() - 0.5) * 1.1
      );
      const sc = 0.72 + rng() * 0.72;
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      sprayMatrices.push(dummy.matrix.clone());
    }
  }
  // Crown crest cards
  const apex = trunkCurve.getPointAt(1);
  for (let c = 0; c < 14; c++) {
    dummy.position.set(
      apex.x + (rng() - 0.5) * 3.8,
      apex.y + rng() * 2.6,
      apex.z + (rng() - 0.5) * 3.8
    );
    dummy.rotation.set((rng() - 0.5) * 1.4, rng() * Math.PI * 2, (rng() - 0.5) * 0.9);
    const sc = 0.8 + rng() * 0.75;
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    sprayMatrices.push(dummy.matrix.clone());
  }

  const inst = new THREE.InstancedMesh(cardGeo, canopyMat, sprayMatrices.length);
  sprayMatrices.forEach((m, i) => inst.setMatrixAt(i, m));
  inst.instanceMatrix.needsUpdate = true;
  inst.castShadow = true;
  inst.receiveShadow = true;
  group.add(inst);

  return { group, disposables: { geos, mats } };
}

/**
 * Populates all 116 authored valley tree placements from Valley-Layout.glb
 * using efficient GPU Instancing across two distinct silhouettes:
 * 1. Broadleaf Woodland Oak (warm olive layered cutout leaf-spray cards)
 * 2. Himalayan Deodar / Fir Conifer (tiered radiating bough-spray cards, zero cones!)
 */
export function buildValleyForest(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  placements: TreePlacement[],
  excludeZones: Array<{ x: number; z: number; r: number }> = []
): TreeBuildResult {
  const group = new THREE.Group();
  const colliders: TreeBuildResult['colliders'] = [];
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const barkMat = new THREE.MeshStandardMaterial({
    map: assets.pbr.oakBark.map,
    normalMap: assets.pbr.oakBark.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: assets.pbr.oakBark.roughnessMap,
    color: 0x73624f,
    roughness: 0.9,
    metalness: 0.0,
    envMapIntensity: 0.34,
  });
  const oakCanopyMat = createFoliageCardMaterial(assets.proceduralTex.oakSpray, shared, 0x768952, 0.07);
  const pineCanopyMat = createFoliageCardMaterial(assets.proceduralTex.pineSpray, shared, 0x596d49, 0.055);
  mats.push(barkMat, oakCanopyMat, pineCanopyMat);

  // Shared tapered trunk geometry (normalized height 1, radius bottom 0.34 -> top 0.08)
  const trunkGeo = new THREE.CylinderGeometry(0.085, 0.34, 1.0, 9, 5);
  trunkGeo.translate(0, 0.45, 0);
  // Slight organic trunk flare near base
  const tPos = trunkGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const py = tPos.getY(i);
    if (py < 0.14) {
      const f = 1 + Math.pow(1 - py / 0.14, 1.5) * 0.48;
      tPos.setX(i, tPos.getX(i) * f);
      tPos.setZ(i, tPos.getZ(i) * f);
    }
  }
  trunkGeo.computeVertexNormals();
  const leafCardGeo = new THREE.PlaneGeometry(3.3, 3.3);
  const boughGeo = new THREE.PlaneGeometry(3.1, 2.2);
  geos.push(trunkGeo, leafCardGeo, boughGeo);

  const trunkMats: THREE.Matrix4[] = [];
  const oakCardMats: THREE.Matrix4[] = [];
  const pineCardMats: THREE.Matrix4[] = [];
  const oakColors: THREE.Color[] = [];
  const pineColors: THREE.Color[] = [];

  const dummy = new THREE.Object3D();
  const rng = makeRng(202612);

  for (let i = 0; i < placements.length; i++) {
    const p = placements[i];
    // Never place trees inside cottage, lake, trail centre, ancient tree, or hero photo sightline
    if (assets.terrain.isInsideCottageFootprint(p.x, p.z, 2.6)) continue;
    if (assets.terrain.isInsideLake(p.x, p.z, 1.8)) continue;
    if (assets.terrain.getTrailDistance(p.x, p.z) < 2.25) continue;
    if (excludeZones.some((ez) => Math.hypot(p.x - ez.x, p.z - ez.z) < ez.r)) continue;

    const gy = assets.terrain.getHeight(p.x, p.z);
    const h = Math.max(7.2, Math.min(18.5, p.height * (0.95 + rng() * 0.25)));
    const rBase = Math.max(0.55, Math.min(1.5, p.radius * 0.34));
    const isConifer = p.x < -20 ? rng() < 0.42 : p.x > 25 ? rng() < 0.56 : rng() < 0.34;

    // Trunk
    dummy.position.set(p.x, gy - 0.12, p.z);
    dummy.rotation.set((rng() - 0.5) * 0.06, rng() * Math.PI * 2, (rng() - 0.5) * 0.06);
    dummy.scale.set(rBase * 1.15, h * (isConifer ? 0.92 : 0.72), rBase * 1.15);
    dummy.updateMatrix();
    trunkMats.push(dummy.matrix.clone());

    colliders.push({ x: p.x, z: p.z, radius: Math.max(0.32, rBase * 0.34), minY: gy, maxY: gy + 3.0 });

    const tintShift = 0.8 + rng() * 0.36;
    if (isConifer) {
      // Himalayan deodar tiered radiating boughs
      const tiers = 6;
      for (let tier = 0; tier < tiers; tier++) {
        const tf = tier / (tiers - 1);
        const ty = gy + h * (0.28 + tf * 0.64);
        const tierR = p.radius * (1.25 - tf * 0.78) + 0.55;
        const bCount = tier < 4 ? 5 : 4;
        for (let b = 0; b < bCount; b++) {
          const ang = (b / bCount) * Math.PI * 2 + tier * 0.8 + rng() * 0.3;
          dummy.position.set(
            p.x + Math.cos(ang) * tierR * 0.52,
            ty + (rng() - 0.5) * 0.35,
            p.z + Math.sin(ang) * tierR * 0.52
          );
          dummy.rotation.set(0.32 + tf * 0.25, -ang + Math.PI * 0.5, (rng() - 0.5) * 0.16);
          const sc = (0.72 + (1 - tf) * 0.78) * (0.85 + rng() * 0.3);
          dummy.scale.set(sc * 1.1, sc, 1);
          dummy.updateMatrix();
          pineCardMats.push(dummy.matrix.clone());
          pineColors.push(new THREE.Color(0.86 * tintShift, 0.94 * tintShift, 0.82 * tintShift));
        }
      }
    } else {
      // Broadleaf woodland oak canopy cards
      const cards = 11;
      const spread = Math.max(2.1, p.radius * 1.15);
      for (let c = 0; c < cards; c++) {
        const ca = (c / cards) * Math.PI * 2 + rng() * 0.7;
        const cr = Math.pow(rng(), 0.6) * spread;
        const cy = gy + h * (0.56 + rng() * 0.42);
        dummy.position.set(p.x + Math.cos(ca) * cr, cy, p.z + Math.sin(ca) * cr);
        dummy.rotation.set((rng() - 0.5) * 1.25, rng() * Math.PI * 2, (rng() - 0.5) * 0.9);
        const sc = 0.85 + rng() * 0.88;
        dummy.scale.set(sc, sc, 1);
        dummy.updateMatrix();
        oakCardMats.push(dummy.matrix.clone());
        oakColors.push(new THREE.Color(0.88 * tintShift, 0.96 * tintShift, 0.76 * tintShift));
      }
    }
  }

  // Add outer perimeter rolling wooded hills + dense treeline skirt beyond [-60..60, -45..45]
  // so flat sky horizon NEVER leaks beneath tree trunks!
  const skirtMat = new THREE.MeshStandardMaterial({
    color: 0x26301b,
    roughness: 0.96,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  mats.push(skirtMat);
  const skirtGeo = new THREE.CylinderGeometry(102, 57, 25, 64, 4, true, Math.PI * 0.22, Math.PI * 1.56);
  // Gap facing east (+X) so Edge of Dreams Himalayan vista remains wide open!
  skirtGeo.rotateY(Math.PI * 0.5);
  skirtGeo.translate(0, -2.2, 0);
  const sp = skirtGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    const px = sp.getX(i);
    const py = sp.getY(i);
    const pz = sp.getZ(i);
    if (py > 0) {
      const wave = Math.sin(px * 0.08 + pz * 0.06) * 2.8 + Math.cos(px * 0.17 - pz * 0.14) * 1.4;
      sp.setY(i, py + wave);
    }
  }
  skirtGeo.computeVertexNormals();
  geos.push(skirtGeo);
  const skirtMesh = new THREE.Mesh(skirtGeo, skirtMat);
  group.add(skirtMesh);

  // Add outer perimeter treeline ring beyond [-60..60, -45..45] so valley edges stay hidden naturally
  const perimeterCount = 88;
  for (let i = 0; i < perimeterCount; i++) {
    const a = (i / perimeterCount) * Math.PI * 2;
    const ex = Math.cos(a) * (58 + rng() * 14);
    const ez = Math.sin(a) * (44 + rng() * 12);
    // Keep east Edge of Dreams mountain viewpoint open!
    if (ex > 34 && Math.abs(ez - 1) < 24) continue;
    const gy = assets.terrain.getHeight(Math.max(-59, Math.min(59, ex)), Math.max(-44, Math.min(44, ez)));
    const h = 11 + rng() * 9;
    dummy.position.set(ex, gy - 0.8, ez);
    dummy.rotation.set(0, rng() * Math.PI * 2, 0);
    dummy.scale.set(1.2 + rng() * 0.5, h * 0.78, 1.2 + rng() * 0.5);
    dummy.updateMatrix();
    trunkMats.push(dummy.matrix.clone());
    for (let c = 0; c < 8; c++) {
      dummy.position.set(ex + (rng() - 0.5) * 4.8, gy + h * (0.42 + rng() * 0.52), ez + (rng() - 0.5) * 4.8);
      dummy.rotation.set((rng() - 0.5) * 1.1, rng() * Math.PI * 2, (rng() - 0.5) * 0.7);
      const sc = 1.2 + rng() * 0.9;
      dummy.scale.set(sc, sc, 1);
      dummy.updateMatrix();
      oakCardMats.push(dummy.matrix.clone());
      oakColors.push(new THREE.Color(0.54, 0.64, 0.44));
    }
  }

  const trunkInst = new THREE.InstancedMesh(trunkGeo, barkMat, trunkMats.length);
  trunkMats.forEach((m, i) => trunkInst.setMatrixAt(i, m));
  trunkInst.instanceMatrix.needsUpdate = true;
  trunkInst.castShadow = true;
  trunkInst.receiveShadow = true;
  group.add(trunkInst);

  if (oakCardMats.length > 0) {
    const oakInst = new THREE.InstancedMesh(leafCardGeo, oakCanopyMat, oakCardMats.length);
    oakCardMats.forEach((m, i) => {
      oakInst.setMatrixAt(i, m);
      oakInst.setColorAt(i, oakColors[i]);
    });
    oakInst.instanceMatrix.needsUpdate = true;
    if (oakInst.instanceColor) oakInst.instanceColor.needsUpdate = true;
    oakInst.castShadow = false;
    oakInst.receiveShadow = true;
    group.add(oakInst);
  }

  if (pineCardMats.length > 0) {
    const pineInst = new THREE.InstancedMesh(boughGeo, pineCanopyMat, pineCardMats.length);
    pineCardMats.forEach((m, i) => {
      pineInst.setMatrixAt(i, m);
      pineInst.setColorAt(i, pineColors[i]);
    });
    pineInst.instanceMatrix.needsUpdate = true;
    if (pineInst.instanceColor) pineInst.instanceColor.needsUpdate = true;
    pineInst.castShadow = false;
    pineInst.receiveShadow = true;
    group.add(pineInst);
  }

  return {
    group,
    colliders,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
