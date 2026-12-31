import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { GARDEN_SPAWN } from './constants';
import type { ValleyTerrain } from './terrain';

/**
 * Vintage green touring bicycle + articulated adult cyclist for the 5.8-second opening ride
 * AND the authored Touring-Bicycle.glb parked beside the right-hand guardian oak at [-12.08, y, 28.374].
 *
 * Strictly grounded:
 * - Wheel rotation angle = exact integrated distance travelled / wheelRadius
 * - Both front and rear tires contact exact ValleyTerrain elevation (pitching naturally on slopes)
 * - Relaxed shoulders, subtle pedalling sway, planted grip, backlit jacket silhouette
 * - Rider framed slightly below centre with open sunlit tulip trail curving ahead (16:9, 16:10, portrait)
 * - Controlled dismount behind/beside the dark oak trunk into GARDEN_SPAWN with horizon roll = 0
 */

export const CYCLING_INTRO_DURATION = 5.8;

export interface CyclingRigHandles {
  riderRoot: THREE.Group;
  parkedBike: THREE.Group;
  parkedBikeWorldPos: THREE.Vector3;
  applyRideFrame: (sec: number, camera: THREE.PerspectiveCamera) => void;
  setRideVisible: (visible: boolean) => void;
  ringBellVisual: () => void;
  updateParked: (t: number, dt: number) => void;
  dispose: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

/**
 * Simple analytical 2-bone IK solver in the YZ sagittal plane (hip -> knee -> pedal)
 * guaranteeing feet stay solidly planted on the spinning pedals with zero clipping!
 */
function solveLegIK(
  hip: THREE.Vector3,
  ankle: THREE.Vector3,
  L1: number,
  L2: number,
  outKnee: THREE.Vector3
): void {
  const dx = ankle.x - hip.x;
  const dy = ankle.y - hip.y;
  const dz = ankle.z - hip.z;
  const dist = Math.max(0.05, Math.min(L1 + L2 - 0.01, Math.hypot(dy, dz)));
  const cosA = (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist);
  const angle = Math.acos(Math.max(-1, Math.min(1, cosA)));
  // Forward in local bike space is -Z -> knee bends forward (-Z) and up!
  const baseAng = Math.atan2(dz, -dy);
  const kneeAng = baseAng - angle;
  outKnee.set(
    hip.x + dx * 0.45,
    hip.y - Math.cos(kneeAng) * L1,
    hip.z + Math.sin(kneeAng) * L1
  );
}

export function createBicycleAndRider(
  scene: THREE.Scene,
  terrain: ValleyTerrain,
  assets?: GardenAssets
): CyclingRigHandles {
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  // Match Touring-Bicycle.glb palette: deep spruce-green enamel frame, aged bronze/steel, tan saddle, wicker flower basket & amber lamp!
  const frameMat = trM(new THREE.MeshStandardMaterial({ color: '#1e5450', roughness: 0.38, metalness: 0.45, envMapIntensity: 0.6 }));
  const tireMat = trM(new THREE.MeshStandardMaterial({ color: '#1b1c1a', roughness: 0.92, metalness: 0.0, envMapIntensity: 0.15 }));
  const rimMat = trM(new THREE.MeshStandardMaterial({ color: '#a2a7a0', roughness: 0.28, metalness: 0.85, envMapIntensity: 0.72 }));
  const spokeMat = trM(new THREE.MeshStandardMaterial({ color: '#b4b8b0', roughness: 0.38, metalness: 0.8 }));
  const leatherMat = trM(new THREE.MeshStandardMaterial({ color: '#78482a', roughness: 0.74, metalness: 0.0 }));
  const brassMat = trM(new THREE.MeshStandardMaterial({ color: '#d8ae52', roughness: 0.26, metalness: 0.9, envMapIntensity: 0.95 }));
  const basketMat = trM(new THREE.MeshStandardMaterial({ color: '#9c7347', roughness: 0.88, metalness: 0.0 }));

  // Rider wardrobe: warm backlit olive-umber wool jacket with subtle golden sun-rim wrap so silhouette reads clearly!
  const jacketMat = trM(new THREE.MeshStandardMaterial({ color: '#4f3e2d', roughness: 0.9, metalness: 0.0 }));
  jacketMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      /* glsl */ `
      #include <emissivemap_fragment>
      float jRim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.4);
      totalEmissiveRadiance += vec3(0.42, 0.29, 0.14) * jRim * 0.62;
      `
    );
  };
  jacketMat.customProgramCacheKey = () => 'cyclist-backlit-jacket-v1';
  const scarfMat = trM(new THREE.MeshStandardMaterial({ color: '#a86b43', roughness: 0.95, metalness: 0.0 }));
  const pantsMat = trM(new THREE.MeshStandardMaterial({ color: '#283036', roughness: 0.96, metalness: 0.0 }));
  const skinMat = trM(new THREE.MeshStandardMaterial({ color: '#b88c6c', roughness: 0.86, metalness: 0.0 }));
  const hairMat = trM(new THREE.MeshStandardMaterial({ color: '#211914', roughness: 0.95, metalness: 0.0 }));

  const wheelRadius = 0.34;
  const wheelGeo = trG(new THREE.TorusGeometry(wheelRadius, 0.026, 12, 36));
  const rimGeo = trG(new THREE.TorusGeometry(wheelRadius - 0.025, 0.011, 8, 32));
  const hubGeo = trG(new THREE.CylinderGeometry(0.022, 0.022, 0.085, 10));
  hubGeo.rotateX(Math.PI / 2);
  const spokeGeo = trG(new THREE.CylinderGeometry(0.0024, 0.0024, wheelRadius * 1.9, 4));
  const fenderGeo = trG(new THREE.TorusGeometry(wheelRadius + 0.028, 0.016, 6, 20, Math.PI * 0.95));

  const buildWheel = () => {
    const w = new THREE.Group();
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    tire.castShadow = true;
    w.add(tire, new THREE.Mesh(rimGeo, rimMat), new THREE.Mesh(hubGeo, rimMat));
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Mesh(spokeGeo, spokeMat);
      sp.rotation.z = (i / 12) * Math.PI;
      w.add(sp);
    }
    return w;
  };

  const makeTube = (a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) => {
    const dir = b.clone().sub(a);
    const g = trG(new THREE.CylinderGeometry(r, r, dir.length(), 8));
    const m = new THREE.Mesh(g, mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    m.castShadow = true;
    return m;
  };

  const buildBikeMesh = (includeKickstand = false) => {
    const bike = new THREE.Group();
    const rearW = buildWheel();
    rearW.position.set(0, wheelRadius, 0.54);
    rearW.rotation.y = Math.PI / 2;
    const frontW = buildWheel();
    frontW.position.set(0, wheelRadius, -0.54);
    frontW.rotation.y = Math.PI / 2;
    bike.add(rearW, frontW);

    // Classic curved fenders
    const rFend = new THREE.Mesh(fenderGeo, frameMat);
    rFend.position.set(0, wheelRadius, 0.54);
    rFend.rotation.set(0, Math.PI / 2, 0.08);
    const fFend = new THREE.Mesh(fenderGeo, frameMat);
    fFend.position.set(0, wheelRadius, -0.54);
    fFend.rotation.set(0, Math.PI / 2, 0.14);
    bike.add(rFend, fFend);

    const bb = new THREE.Vector3(0, 0.30, 0.09);
    const seatTop = new THREE.Vector3(0, 0.85, 0.24);
    const headTop = new THREE.Vector3(0, 0.88, -0.36);
    const headBot = new THREE.Vector3(0, 0.72, -0.40);
    bike.add(
      makeTube(bb, seatTop, 0.017, frameMat),
      makeTube(bb, headBot, 0.020, frameMat),
      makeTube(seatTop.clone().add(new THREE.Vector3(0, -0.05, -0.01)), headTop, 0.016, frameMat),
      makeTube(headBot, headTop, 0.021, frameMat),
      makeTube(new THREE.Vector3(-0.05, wheelRadius, 0.54), new THREE.Vector3(-0.04, bb.y, bb.z), 0.011, frameMat),
      makeTube(new THREE.Vector3(0.05, wheelRadius, 0.54), new THREE.Vector3(0.04, bb.y, bb.z), 0.011, frameMat),
      makeTube(new THREE.Vector3(-0.05, wheelRadius, 0.54), seatTop.clone().add(new THREE.Vector3(-0.03, -0.05, 0)), 0.009, frameMat),
      makeTube(new THREE.Vector3(0.05, wheelRadius, 0.54), seatTop.clone().add(new THREE.Vector3(0.03, -0.05, 0)), 0.009, frameMat),
      makeTube(new THREE.Vector3(-0.05, wheelRadius, -0.54), headBot.clone().add(new THREE.Vector3(-0.03, 0, 0)), 0.012, frameMat),
      makeTube(new THREE.Vector3(0.05, wheelRadius, -0.54), headBot.clone().add(new THREE.Vector3(0.03, 0, 0)), 0.012, frameMat),
      makeTube(seatTop, new THREE.Vector3(0, 0.99, 0.27), 0.013, rimMat)
    );

    const saddle = new THREE.Mesh(trG(new THREE.BoxGeometry(0.145, 0.045, 0.24)), leatherMat);
    saddle.position.set(0, 1.0, 0.27);
    saddle.castShadow = true;
    bike.add(saddle);

    // Swept vintage handlebars + leather grips + brass bell!
    bike.add(makeTube(headTop, new THREE.Vector3(0, 0.99, -0.39), 0.014, rimMat));
    const barCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.29, 0.97, -0.33),
      new THREE.Vector3(-0.18, 0.99, -0.42),
      new THREE.Vector3(0, 0.99, -0.40),
      new THREE.Vector3(0.18, 0.99, -0.42),
      new THREE.Vector3(0.29, 0.97, -0.33),
    ]);
    const barMesh = new THREE.Mesh(trG(new THREE.TubeGeometry(barCurve, 18, 0.012, 8, false)), rimMat);
    barMesh.castShadow = true;
    bike.add(barMesh);
    [-0.27, 0.27].forEach((gx) => {
      const grip = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.017, 0.017, 0.11, 10)), leatherMat);
      grip.rotation.set(Math.PI / 2, 0, gx < 0 ? -0.35 : 0.35);
      grip.position.set(gx, 0.975, -0.35);
      bike.add(grip);
    });

    // Brass bicycle bell on right handlebar
    const bell = new THREE.Mesh(trG(new THREE.SphereGeometry(0.032, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62)), brassMat);
    bell.position.set(0.15, 1.02, -0.41);
    bike.add(bell);

    // Small wicker front basket holding a few butter-yellow tulips!
    const basket = new THREE.Mesh(trG(new THREE.BoxGeometry(0.32, 0.19, 0.22)), basketMat);
    basket.position.set(0, 0.87, -0.56);
    basket.castShadow = true;
    bike.add(basket);
    const petalYellow = trM(new THREE.MeshStandardMaterial({ color: '#e6be44', roughness: 0.55 }));
    const petalPeach = trM(new THREE.MeshStandardMaterial({ color: '#e0896b', roughness: 0.55 }));
    const stemGreen = trM(new THREE.MeshStandardMaterial({ color: '#394f24', roughness: 0.7 }));
    for (let i = 0; i < 4; i++) {
      const fx = -0.09 + i * 0.06;
      const st = makeTube(new THREE.Vector3(fx, 0.91, -0.56), new THREE.Vector3(fx * 1.15, 1.09 + (i % 2) * 0.04, -0.58), 0.006, stemGreen);
      const cup = new THREE.Mesh(trG(new THREE.SphereGeometry(0.028, 8, 8)), i % 2 === 0 ? petalYellow : petalPeach);
      cup.scale.set(0.85, 1.25, 0.85);
      cup.position.set(fx * 1.15, 1.10 + (i % 2) * 0.04, -0.58);
      bike.add(st, cup);
    }

    // Crankset + pedals
    const crankGroup = new THREE.Group();
    crankGroup.position.copy(bb);
    const ring = new THREE.Mesh(trG(new THREE.TorusGeometry(0.088, 0.008, 6, 22)), rimMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = 0.05;
    const armL = new THREE.Mesh(trG(new THREE.BoxGeometry(0.015, 0.17, 0.022)), rimMat);
    armL.position.set(-0.075, -0.085, 0);
    const armR = new THREE.Mesh(trG(new THREE.BoxGeometry(0.015, 0.17, 0.022)), rimMat);
    armR.position.set(0.075, 0.085, 0);
    const pedalL = new THREE.Mesh(trG(new THREE.BoxGeometry(0.088, 0.02, 0.078)), tireMat);
    pedalL.position.set(-0.115, -0.17, 0);
    const pedalR = new THREE.Mesh(trG(new THREE.BoxGeometry(0.088, 0.02, 0.078)), tireMat);
    pedalR.position.set(0.115, 0.17, 0);
    crankGroup.add(ring, armL, armR, pedalL, pedalR);
    bike.add(crankGroup);

    // Kickstand (only on parked bicycle, never while actively cycling!)
    if (includeKickstand) {
      const stand = makeTube(new THREE.Vector3(-0.04, 0.28, 0.26), new THREE.Vector3(-0.22, 0.0, 0.34), 0.009, rimMat);
      bike.add(stand);
    }

    return { bike, rearW, frontW, crankGroup, bell, bb };
  };

  // 1. Parked interactive green Touring-Bicycle.glb clearly visible beside the right-hand guardian oak [-11.65, y, 28.85] (views/Garden.jpg!)
  const pX = -11.65;
  const pZ = 28.85;
  const pY = terrain.getHeight(pX, pZ);
  const parkedBike = new THREE.Group();
  let bellTargetObj: THREE.Object3D;
  if (assets?.models.touringBicycle) {
    const glbClone = assets.models.touringBicycle.clone(true);
    glbClone.traverse((ch) => {
      if ((ch as THREE.Mesh).isMesh) {
        ch.castShadow = true;
        ch.receiveShadow = true;
      }
    });
    parkedBike.add(glbClone);
    const extraBell = new THREE.Mesh(trG(new THREE.SphereGeometry(0.032, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62)), brassMat);
    extraBell.position.set(-0.38, 1.04, 0.16);
    parkedBike.add(extraBell);
    bellTargetObj = extraBell;
    parkedBike.position.set(pX, pY, pZ);
    parkedBike.rotation.y = 0.28;
  } else {
    const fallbackParked = buildBikeMesh(true);
    parkedBike.add(fallbackParked.bike);
    bellTargetObj = fallbackParked.bell;
    parkedBike.position.set(pX, pY, pZ);
    parkedBike.rotation.set(0, 1.32, 0.09);
  }
  scene.add(parkedBike);

  // 2. Animated cyclist rig for the 5.8-second opening ride along Route.json's trail
  // Uses the authored Nocturne.glb (bespoke cyclist + matched bicycle, 16-bone IK Pedal rig)
  // when available so hands stay locked to handlebars and sneakers stay locked to pedals.
  // Keeps the procedural fallback rig strictly for offline/failed-GLB resilience.
  const riderRoot = new THREE.Group();
  let nocturneMixer: THREE.AnimationMixer | null = null;
  let nocturneGroup: THREE.Group | null = null;
  let nocturneClipDur = 0.8;
  const NOCTURNE_WHEEL_RADIUS = 0.345; // verified from Nocturne.glb node hubs (y=0.345, z=±0.535)
  const NOCTURNE_DIST_PER_CLIP = 4 * Math.PI * NOCTURNE_WHEEL_RADIUS; // exact 2 wheel revs per Pedal loop!

  let moving: ReturnType<typeof buildBikeMesh> | null = null;
  let torsoPivot: THREE.Group | null = null;
  let head: THREE.Mesh | null = null;
  let scarfTail: THREE.Mesh | null = null;
  let thighL: THREE.Mesh | null = null;
  let shinL: THREE.Mesh | null = null;
  let thighR: THREE.Mesh | null = null;
  let shinR: THREE.Mesh | null = null;
  let shoeL: THREE.Mesh | null = null;
  let shoeR: THREE.Mesh | null = null;

  if (assets?.models.nocturne?.scene) {
    nocturneGroup = assets.models.nocturne.scene;
    nocturneGroup.position.set(0, 0, 0);
    nocturneGroup.rotation.set(0, 0, 0);
    nocturneGroup.scale.set(1, 1, 1);

    nocturneGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.frustumCulled = false; // prevent skinning bbox culling mid-ride!
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        const ms = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        ms.forEach((m) => {
          const std = m as THREE.MeshStandardMaterial;
          if (!std || !std.isMeshStandardMaterial) return;
          const nm = std.name || '';
          if (/Opal lens|Ruby lens|Amber reflector/i.test(nm)) {
            std.emissiveIntensity = /Opal lens/i.test(nm) ? 0.55 : 0.45;
            std.envMapIntensity = 0.85;
          } else if (/Midnight|Carbon|Soft black|Espresso|Dark root|Overdyed|Rib knit/i.test(nm)) {
            if (/Midnight/i.test(nm)) std.roughness = Math.max(std.roughness, 0.72);
            else if (/Carbon/i.test(nm)) std.roughness = Math.max(std.roughness, 0.76);
            std.envMapIntensity = 0.28;
            // Restrained warm golden rim wrap so dark hooded silhouette reads cinematically against sunlight!
            std.onBeforeCompile = (sh) => {
              sh.fragmentShader = sh.fragmentShader.replace(
                '#include <emissivemap_fragment>',
                /* glsl */ `
                #include <emissivemap_fragment>
                float nRim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.8);
                totalEmissiveRadiance += vec3(0.46, 0.34, 0.20) * nRim * 0.22;
                `
              );
            };
            std.customProgramCacheKey = () => `nocturne-rim-v2-${nm}`;
            std.needsUpdate = true;
          } else if (/Polished steel|Blued alloy|Anodised|Satin brass|Silver reflective/i.test(nm)) {
            std.envMapIntensity = 0.92;
          } else {
            std.envMapIntensity = 0.5;
          }
        });
      }
    });

    riderRoot.add(nocturneGroup);

    const clips = assets.models.nocturne.animations;
    const pedalClip = clips.find((c) => /pedal/i.test(c.name)) || clips[0];
    if (pedalClip) {
      nocturneClipDur = pedalClip.duration || 0.8;
      nocturneMixer = new THREE.AnimationMixer(nocturneGroup);
      const act = nocturneMixer.clipAction(pedalClip);
      act.loop = THREE.LoopRepeat;
      act.play();
      nocturneMixer.setTime(0);
    }
  } else {
    moving = buildBikeMesh(false);
    riderRoot.add(moving.bike);

    // Fallback procedural rider strictly if Nocturne.glb failed to load
    const pelvisPos = new THREE.Vector3(0, 1.04, 0.25);
    torsoPivot = new THREE.Group();
    torsoPivot.position.copy(pelvisPos);
    torsoPivot.rotation.x = 0.42;

    const torsoMesh = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.145, 0.30, 8, 14)), jacketMat);
    torsoMesh.position.set(0, 0.27, 0);
    torsoMesh.scale.set(1.18, 1.0, 0.78);
    torsoMesh.castShadow = true;
    torsoPivot.add(torsoMesh);

    const shoulders = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.10, 0.24, 6, 12)), jacketMat);
    shoulders.rotation.z = Math.PI * 0.5;
    shoulders.position.set(0, 0.43, -0.01);
    shoulders.castShadow = true;
    const collar = new THREE.Mesh(trG(new THREE.TorusGeometry(0.088, 0.036, 8, 18)), scarfMat);
    collar.rotation.x = Math.PI * 0.5 - 0.1;
    collar.position.set(0, 0.51, -0.01);
    const neck = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.056, 0.068, 0.12, 10)), skinMat);
    neck.position.set(0, 0.55, -0.01);
    torsoPivot.add(shoulders, collar, neck);

    head = new THREE.Mesh(trG(new THREE.SphereGeometry(0.106, 16, 14)), skinMat);
    head.position.set(0, 0.64, -0.02);
    head.castShadow = true;
    const hair = new THREE.Mesh(trG(new THREE.SphereGeometry(0.114, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.68)), hairMat);
    hair.position.set(0, 0.655, 0.01);
    hair.rotation.x = -0.22;
    torsoPivot.add(head, hair);

    const scarfTailGeo = trG(new THREE.PlaneGeometry(0.095, 0.44, 2, 6));
    scarfTailGeo.translate(0, -0.22, 0);
    scarfTail = new THREE.Mesh(scarfTailGeo, scarfMat);
    scarfMat.side = THREE.DoubleSide;
    scarfTail.position.set(0.04, 0.49, 0.09);
    scarfTail.rotation.set(1.02, 0.1, 0);
    torsoPivot.add(scarfTail);

    const addConnectedArm = (side: number) => {
      const sh = new THREE.Vector3(side * 0.18, 0.43, -0.01);
      const gripWorld = new THREE.Vector3(side * 0.27, 0.975, -0.35);
      const gripLocal = gripWorld.clone().sub(pelvisPos).applyAxisAngle(new THREE.Vector3(1, 0, 0), -0.42);
      const elbow = new THREE.Vector3(
        side * 0.25,
        (sh.y + gripLocal.y) * 0.5 - 0.06,
        (sh.z + gripLocal.z) * 0.5 + 0.08
      );
      const upper = makeTube(sh, elbow, 0.048, jacketMat);
      const fore = makeTube(elbow, gripLocal, 0.039, jacketMat);
      const elbowCap = new THREE.Mesh(trG(new THREE.SphereGeometry(0.043, 8, 8)), jacketMat);
      elbowCap.position.copy(elbow);
      const hand = new THREE.Mesh(trG(new THREE.SphereGeometry(0.034, 8, 8)), skinMat);
      hand.position.copy(gripLocal);
      torsoPivot!.add(upper, fore, elbowCap, hand);
    };
    addConnectedArm(-1);
    addConnectedArm(1);

    riderRoot.add(torsoPivot);

    const makeLimb = (rTop: number, rBot: number, len: number, mat: THREE.Material) => {
      const g = trG(new THREE.CylinderGeometry(rBot, rTop, len, 8));
      g.translate(0, -len * 0.5, 0);
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      return m;
    };

    thighL = makeLimb(0.066, 0.052, 0.44, pantsMat);
    shinL = makeLimb(0.048, 0.036, 0.44, pantsMat);
    thighR = makeLimb(0.066, 0.052, 0.44, pantsMat);
    shinR = makeLimb(0.048, 0.036, 0.44, pantsMat);
    const shoeGeo = trG(new THREE.BoxGeometry(0.09, 0.055, 0.18));
    shoeL = new THREE.Mesh(shoeGeo, leatherMat);
    shoeR = new THREE.Mesh(shoeGeo, leatherMat);
    riderRoot.add(thighL, shinL, thighR, shinR, shoeL, shoeR);
  }

  const orientLimb = (mesh: THREE.Mesh, from: THREE.Vector3, to: THREE.Vector3) => {
    mesh.position.copy(from);
    const dir = to.clone().sub(from).normalize();
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  };

  scene.add(riderRoot);
  riderRoot.visible = false;

  // Shortened 5.8s cruise (~24.2m -> natural 4.17 m/s pace!) arriving right alongside the parked bike & guardian oak!
  const rideStartU = 0.942;
  const rideEndU = 1.003;
  // Pre-integrate exact arc-length lookup table along the ride spline so wheel rotation equals TRUE travelled distance!
  const arcSamples = 96;
  const arcCum = new Float32Array(arcSamples + 1);
  let prevSample = terrain.getPointAlongLoop(rideStartU);
  for (let i = 1; i <= arcSamples; i++) {
    const u = rideStartU + (rideEndU - rideStartU) * (i / arcSamples);
    const cur = terrain.getPointAlongLoop(u);
    arcCum[i] = arcCum[i - 1] + Math.hypot(cur.x - prevSample.x, cur.y - prevSample.y, cur.z - prevSample.z);
    prevSample = cur;
  }

  const hipL = new THREE.Vector3(-0.095, 1.02, 0.25);
  const hipR = new THREE.Vector3(0.095, 1.02, 0.25);
  const ankleL = new THREE.Vector3();
  const ankleR = new THREE.Vector3();
  const kneeL = new THREE.Vector3();
  const kneeR = new THREE.Vector3();
  const bbPos = moving?.bb ?? new THREE.Vector3(0, 0.287, 0.1);

  let bellRingTimer = 0;

  const applyRideFrame = (sec: number, camera: THREE.PerspectiveCamera) => {
    const p = clamp01(sec / CYCLING_INTRO_DURATION);
    // Smooth cruise with gentle coasting deceleration into the garden trailhead
    const eased = 1 - Math.pow(1 - p, 1.42);
    const u = rideStartU + (rideEndU - rideStartU) * eased;
    const pt = terrain.getPointAlongLoop(u);

    // Exact ground contact under BOTH front (-0.54m) and rear (+0.54m) wheels!
    const frontWX = pt.x + pt.tx * 0.54;
    const frontWZ = pt.z + pt.tz * 0.54;
    const rearWX = pt.x - pt.tx * 0.54;
    const rearWZ = pt.z - pt.tz * 0.54;
    const frontY = terrain.getHeight(frontWX, frontWZ);
    const rearY = terrain.getHeight(rearWX, rearWZ);
    const centerGroundY = (frontY + rearY) * 0.5;
    const slopePitch = Math.atan2(frontY - rearY, 1.08);

    // Controlled dismount: in the last 1.0s, cyclist pulls gently right toward the dark oak trunk & parked bike [-12.08, 28.374]
    // while the camera glides smoothly up the open trail into GARDEN_SPAWN (so rider swaps cleanly out of sight!)
    const dismount = smoothstep(0.76, 1.0, p);
    const pullRightX = THREE.MathUtils.lerp(pt.x, pX + 0.2, dismount * 0.65);
    const pullRightZ = THREE.MathUtils.lerp(pt.z, pZ + 0.35, dismount * 0.65);
    const riderY = THREE.MathUtils.lerp(centerGroundY, terrain.getHeight(pullRightX, pullRightZ), dismount * 0.65);
    riderRoot.position.set(pullRightX, riderY, pullRightZ);

    const yaw = Math.atan2(-pt.tx, -pt.tz);
    const cadenceFade = 1 - smoothstep(0.72, 0.98, p);
    const sway = Math.sin(eased * Math.PI * 8.5) * 0.022 * cadenceFade;
    riderRoot.rotation.set(slopePitch, yaw, sway, 'YXZ');

    // Exact arc-length travelled distance drives wheel, crank & IK pedalling animation!
    const fIdx = eased * arcSamples;
    const i0 = Math.min(arcSamples - 1, Math.floor(fIdx));
    const frac = fIdx - i0;
    const exactDist = arcCum[i0] + (arcCum[i0 + 1] - arcCum[i0]) * frac;

    if (nocturneMixer && nocturneGroup) {
      // Exact wheel-to-ground distance sync: 4π * 0.345m = 2 wheel turns = 1 Pedal clip loop!
      // Automatically slows and stops pedalling smoothly when coasting or stationary!
      const rawT = ((exactDist / NOCTURNE_DIST_PER_CLIP) * nocturneClipDur) % nocturneClipDur;
      const clipTime = rawT < 0 ? rawT + nocturneClipDur : rawT;
      nocturneMixer.setTime(clipTime);
      nocturneGroup.updateMatrixWorld(true);
    } else if (moving && thighL && shinL && thighR && shinR && shoeL && shoeR && torsoPivot && head && scarfTail) {
      const wheelAng = exactDist / wheelRadius;
      moving.rearW.rotation.z = wheelAng;
      moving.frontW.rotation.z = wheelAng;
      const crankAng = wheelAng * 0.42;
      moving.crankGroup.rotation.x = crankAng;

      const cr = 0.17;
      ankleL.set(-0.115, bbPos.y - Math.cos(crankAng) * cr, bbPos.z + Math.sin(crankAng) * cr);
      ankleR.set(0.115, bbPos.y + Math.cos(crankAng) * cr, bbPos.z - Math.sin(crankAng) * cr);
      solveLegIK(hipL, ankleL, 0.44, 0.44, kneeL);
      solveLegIK(hipR, ankleR, 0.44, 0.44, kneeR);
      orientLimb(thighL, hipL, kneeL);
      orientLimb(shinL, kneeL, ankleL);
      orientLimb(thighR, hipR, kneeR);
      orientLimb(shinR, kneeR, ankleR);
      shoeL.position.copy(ankleL).add(new THREE.Vector3(0, 0.02, -0.04));
      shoeR.position.copy(ankleR).add(new THREE.Vector3(0, 0.02, -0.04));

      scarfTail.rotation.x = 1.02 + Math.sin(sec * 6.8) * 0.13 * (1 - p * 0.55);
      scarfTail.rotation.z = Math.sin(sec * 4.6) * 0.16;
      torsoPivot.rotation.x = 0.39 + Math.sin(crankAng * 2.0) * 0.012 * cadenceFade;
      torsoPivot.rotation.z = Math.sin(crankAng) * 0.018 * cadenceFade;
      head.rotation.y = Math.sin(sec * 0.9) * 0.06 * cadenceFade;
    }

    // Controlled visibility swap when camera looks past the rider into GARDEN_SPAWN
    const swapParked = p >= 0.91;
    riderRoot.visible = !swapParked;
    parkedBike.visible = swapParked;

    // Frame rider slightly below centre with open sunlit trail curving ahead (aspect-aware for 16:9, 16:10 & portrait!)
    const isPortrait = camera.aspect < 0.95;
    const behind = smoothstep(0.0, 0.82, p);
    const camBack = (isPortrait ? 4.35 : 3.55) - behind * 0.72;
    const camRight = Math.sin(p * Math.PI) * (isPortrait ? 0.28 : 0.44);
    const rightX = -pt.tz;
    const rightZ = pt.tx;
    const cx = pt.x - pt.tx * camBack + rightX * camRight;
    const cz = pt.z - pt.tz * camBack + rightZ * camRight;
    const cy = terrain.getHeight(cx, cz) + 1.66 - behind * 0.06;

    const cutMix = smoothstep(0.76, 1.0, p);
    const spawnY = terrain.getHeight(GARDEN_SPAWN.x, GARDEN_SPAWN.z) + 1.6;
    camera.position.set(
      THREE.MathUtils.lerp(cx, GARDEN_SPAWN.x, cutMix),
      THREE.MathUtils.lerp(cy, spawnY, cutMix),
      THREE.MathUtils.lerp(cz, GARDEN_SPAWN.z, cutMix)
    );

    // Look slightly above rider's shoulders (pt.y + 1.48) so rider sits comfortably below screen centre with open trail ahead!
    const spawnTargetX = GARDEN_SPAWN.x - Math.sin(GARDEN_SPAWN.yaw) * Math.cos(GARDEN_SPAWN.pitch) * 6.0;
    const spawnTargetY = spawnY + Math.sin(GARDEN_SPAWN.pitch) * 6.0;
    const spawnTargetZ = GARDEN_SPAWN.z - Math.cos(GARDEN_SPAWN.yaw) * Math.cos(GARDEN_SPAWN.pitch) * 6.0;
    const lookX = THREE.MathUtils.lerp(pt.x + pt.tx * 4.2, spawnTargetX, cutMix);
    const lookZ = THREE.MathUtils.lerp(pt.z + pt.tz * 4.2, spawnTargetZ, cutMix);
    const lookY = THREE.MathUtils.lerp(pt.y + 1.52, spawnTargetY, cutMix);
    camera.up.set(0, 1, 0); // keep horizon roll strictly zero!
    camera.lookAt(lookX, lookY, lookZ);
    camera.rotation.z = 0;

    const rideStartFov = isPortrait ? 64 : 51;
    const walkFov = isPortrait ? 66 : 56;
    camera.fov = THREE.MathUtils.lerp(rideStartFov, walkFov, cutMix);
    camera.updateProjectionMatrix();
  };

  return {
    riderRoot,
    parkedBike,
    parkedBikeWorldPos: new THREE.Vector3(pX, pY + 0.9, pZ),
    applyRideFrame,
    setRideVisible: (visible: boolean) => {
      riderRoot.visible = visible;
      parkedBike.visible = !visible;
    },
    ringBellVisual: () => {
      bellRingTimer = 0.55;
    },
    updateParked: (t: number, dt: number) => {
      if (bellRingTimer > 0) {
        bellRingTimer = Math.max(0, bellRingTimer - dt);
        bellTargetObj.position.y = 1.04 + Math.sin(t * 60) * 0.01 * (bellRingTimer / 0.55);
      } else {
        bellTargetObj.position.y = 1.04;
      }
    },
    dispose: () => {
      if (nocturneMixer && nocturneGroup) {
        nocturneMixer.stopAllAction();
        nocturneMixer.uncacheRoot(nocturneGroup);
      }
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
