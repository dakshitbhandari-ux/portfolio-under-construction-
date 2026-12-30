import * as THREE from 'three';
import { getTerrainHeight, getTrailCenterX } from './terrain';

/**
 * REAL-TIME 16:9 CYCLING CINEMATIC (V5 — Shots 1 to 4, 0–16s)
 * Articulated adult male cyclist + spoked bicycle + headlamp slicing wet forest trail.
 * Seamlessly transitions directly into first-person spawn at the ridge overlook!
 */

export const RIDE_DURATION = 16.0;
export const OVERLOOK_SPAWN = {
  x: 0,
  z: 14.0,
  yaw: 0,
  pitch: -0.045,
};

export interface CinematicRideHandles {
  riderGroup: THREE.Group;
  parkedBikeGroup: THREE.Group;
  headLight: THREE.SpotLight;
  applyAt: (
    sec: number,
    camera: THREE.PerspectiveCamera,
    valleySetAwakening: (p: number) => void
  ) => void;
  setRideActive: (active: boolean) => void;
  dispose: () => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smooth(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function createCinematicRide(scene: THREE.Scene): CinematicRideHandles {
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  // Materials — non-glossy dark matte atmospheric fabrics & brushed dark alloy
  const frameMat = trM(new THREE.MeshStandardMaterial({ color: '#14191D', roughness: 0.48, metalness: 0.65, envMapIntensity: 0.25 }));
  const tireMat = trM(new THREE.MeshStandardMaterial({ color: '#0D0F12', roughness: 0.96, metalness: 0.0, envMapIntensity: 0.1 }));
  const rimMat = trM(new THREE.MeshStandardMaterial({ color: '#465058', roughness: 0.36, metalness: 0.78, envMapIntensity: 0.28 }));
  const spokeMat = trM(new THREE.MeshStandardMaterial({ color: '#64707A', roughness: 0.4, metalness: 0.75, envMapIntensity: 0.25 }));
  const leatherMat = trM(new THREE.MeshStandardMaterial({ color: '#1A1614', roughness: 0.94, metalness: 0.0, envMapIntensity: 0.1 }));
  const jacketMat = trM(new THREE.MeshStandardMaterial({ color: '#151B19', roughness: 0.96, metalness: 0.0, envMapIntensity: 0.08 }));
  const pantsMat = trM(new THREE.MeshStandardMaterial({ color: '#0F1317', roughness: 0.98, metalness: 0.0, envMapIntensity: 0.06 }));
  const skinMat = trM(new THREE.MeshStandardMaterial({ color: '#6C5447', roughness: 0.92, metalness: 0.0, envMapIntensity: 0.08 }));
  const hairMat = trM(new THREE.MeshStandardMaterial({ color: '#100F0D', roughness: 0.96, metalness: 0.0, envMapIntensity: 0.06 }));
  const headLampMat = trM(new THREE.MeshBasicMaterial({ color: '#FFF7E0' }));
  const tailLampMat = trM(new THREE.MeshBasicMaterial({ color: '#D93B3B' }));

  const wheelRadius = 0.35;
  const wheelGeo = trG(new THREE.TorusGeometry(wheelRadius, 0.032, 10, 32));
  const rimGeo = trG(new THREE.TorusGeometry(wheelRadius - 0.028, 0.012, 8, 28));
  const hubGeo = trG(new THREE.CylinderGeometry(0.024, 0.024, 0.09, 10));
  hubGeo.rotateX(Math.PI / 2);
  const spokeGeo = trG(new THREE.CylinderGeometry(0.0028, 0.0028, wheelRadius * 1.9, 4));

  const buildWheel = () => {
    const w = new THREE.Group();
    w.add(new THREE.Mesh(wheelGeo, tireMat));
    w.add(new THREE.Mesh(rimGeo, rimMat));
    w.add(new THREE.Mesh(hubGeo, rimMat));
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Mesh(spokeGeo, spokeMat);
      sp.rotation.z = (i / 12) * Math.PI;
      w.add(sp);
    }
    return w;
  };

  const buildTube = (a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) => {
    const dir = b.clone().sub(a);
    const len = dir.length();
    const g = trG(new THREE.CylinderGeometry(r, r, len, 8));
    const m = new THREE.Mesh(g, mat);
    m.position.copy(a.clone().add(b).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return m;
  };

  // Bike coordinates: local -Z is FORWARD! Wheel base: rear z = +0.54, front z = -0.54
  const makeBikeRig = (withLights: boolean) => {
    const bike = new THREE.Group();
    const rearW = buildWheel();
    rearW.position.set(0, wheelRadius, 0.54);
    const frontW = buildWheel();
    frontW.position.set(0, wheelRadius, -0.54);
    // Align wheels along Z axis (Torus defaults in XY plane -> rotate Y 90 deg!)
    rearW.rotation.y = Math.PI / 2;
    frontW.rotation.y = Math.PI / 2;

    const bb = new THREE.Vector3(0, 0.31, 0.1);       // bottom bracket
    const seatTop = new THREE.Vector3(0, 0.86, 0.25); // seat clamp
    const headTop = new THREE.Vector3(0, 0.88, -0.37);// head tube top
    const headBot = new THREE.Vector3(0, 0.72, -0.41);// head tube bottom
    const rearAxleL = new THREE.Vector3(-0.05, wheelRadius, 0.54);
    const rearAxleR = new THREE.Vector3(0.05, wheelRadius, 0.54);
    const frontAxleL = new THREE.Vector3(-0.05, wheelRadius, -0.54);
    const frontAxleR = new THREE.Vector3(0.05, wheelRadius, -0.54);

    bike.add(rearW, frontW);
    bike.add(
      buildTube(bb, seatTop, 0.018, frameMat),
      buildTube(bb, headBot, 0.021, frameMat),
      buildTube(seatTop.clone().add(new THREE.Vector3(0, -0.05, -0.01)), headTop, 0.017, frameMat),
      buildTube(headBot, headTop, 0.022, frameMat),
      buildTube(rearAxleL, new THREE.Vector3(-0.04, bb.y, bb.z), 0.011, frameMat),
      buildTube(rearAxleR, new THREE.Vector3(0.04, bb.y, bb.z), 0.011, frameMat),
      buildTube(rearAxleL, seatTop.clone().add(new THREE.Vector3(-0.03, -0.06, 0)), 0.009, frameMat),
      buildTube(rearAxleR, seatTop.clone().add(new THREE.Vector3(0.03, -0.06, 0)), 0.009, frameMat),
      buildTube(frontAxleL, headBot.clone().add(new THREE.Vector3(-0.03, 0, 0)), 0.013, frameMat),
      buildTube(frontAxleR, headBot.clone().add(new THREE.Vector3(0.03, 0, 0)), 0.013, frameMat),
      // Seatpost & saddle
      buildTube(seatTop, new THREE.Vector3(0, 0.99, 0.28), 0.014, rimMat),
    );
    const saddle = new THREE.Mesh(trG(new THREE.BoxGeometry(0.14, 0.045, 0.26)), leatherMat);
    saddle.position.set(0, 1.0, 0.28);
    bike.add(saddle);

    // Stem & wide gravel handlebars
    bike.add(buildTube(headTop, new THREE.Vector3(0, 0.96, -0.44), 0.015, rimMat));
    const bar = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.013, 0.013, 0.62, 10)), frameMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 0.96, -0.44);
    bike.add(bar);
    [-0.29, 0.29].forEach((gx) => {
      const grip = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.017, 0.017, 0.13, 10)), leatherMat);
      grip.rotation.z = Math.PI / 2;
      grip.position.set(gx, 0.96, -0.44);
      bike.add(grip);
    });

    // Crankset + pedals
    const crankGroup = new THREE.Group();
    crankGroup.position.copy(bb);
    const ring = new THREE.Mesh(trG(new THREE.TorusGeometry(0.088, 0.008, 6, 20)), rimMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = 0.05;
    crankGroup.add(ring);
    const armL = new THREE.Mesh(trG(new THREE.BoxGeometry(0.016, 0.17, 0.024)), rimMat);
    armL.position.set(-0.075, -0.085, 0);
    const armR = new THREE.Mesh(trG(new THREE.BoxGeometry(0.016, 0.17, 0.024)), rimMat);
    armR.position.set(0.075, 0.085, 0);
    const pedalL = new THREE.Mesh(trG(new THREE.BoxGeometry(0.09, 0.022, 0.08)), frameMat);
    pedalL.position.set(-0.115, -0.17, 0);
    const pedalR = new THREE.Mesh(trG(new THREE.BoxGeometry(0.09, 0.022, 0.08)), frameMat);
    pedalR.position.set(0.115, 0.17, 0);
    crankGroup.add(armL, armR, pedalL, pedalR);
    bike.add(crankGroup);

    // Subtle tiny front headlamp + red rear beacon
    if (withLights) {
      const lamp = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.026, 0.022, 0.06, 10)), headLampMat);
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(0, 0.94, -0.49);
      bike.add(lamp);

      const tail = new THREE.Mesh(trG(new THREE.BoxGeometry(0.045, 0.024, 0.018)), tailLampMat);
      tail.position.set(0, 0.92, 0.34);
      bike.add(tail);
    }

    return { bike, rearW, frontW, crankGroup, bb };
  };

  // Active Rider + Bike Group
  const riderGroup = new THREE.Group();
  const rig = makeBikeRig(true);
  riderGroup.add(rig.bike);

  // Softly feathered volumetric headlamp beam (GLSL edge & distance fade — ZERO hard arc!)
  const coneGeo = trG(new THREE.ConeGeometry(2.8, 16.0, 24, 1, true));
  coneGeo.rotateX(Math.PI / 2);
  coneGeo.translate(0, 0, -8.0);
  const coneMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        float distFade = pow(clamp(vUv.y, 0.0, 1.0), 1.8) * smoothstep(1.0, 0.85, vUv.y);
        float edgeFade = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.78), distFade * edgeFade * 0.16);
      }
    `,
  }));
  const beamCone = new THREE.Mesh(coneGeo, coneMat);
  beamCone.position.set(0, 0.93, -0.5);
  beamCone.rotation.x = -0.11;
  riderGroup.add(beamCone);

  const headLight = new THREE.SpotLight('#FFE8C2', 14.0, 38, Math.PI * 0.24, 0.72, 1.35);
  headLight.position.set(0, 0.98, -0.5);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, 0.05, -14.0);
  riderGroup.add(headLight, headTarget);
  headLight.target = headTarget;

  // Articulated Adult Male Cyclist (natural seated athletic posture)
  const pelvis = new THREE.Group();
  pelvis.position.set(0, 1.03, 0.26);
  const pelvisMesh = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.115, 0.14, 6, 12)), pantsMat);
  pelvisMesh.rotation.z = Math.PI / 2;
  pelvis.add(pelvisMesh);

  const torso = new THREE.Group();
  torso.position.set(0, 0.08, -0.02);
  torso.rotation.x = -0.58; // natural forward lean toward gravel bars
  const chest = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.148, 0.34, 8, 14)), jacketMat);
  chest.position.set(0, 0.26, 0);
  chest.scale.set(1.12, 1, 0.78);
  torso.add(chest);
  // Subtle jacket collar & shoulders
  const shoulders = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.085, 0.3, 6, 12)), jacketMat);
  shoulders.rotation.z = Math.PI / 2;
  shoulders.position.set(0, 0.45, -0.01);
  torso.add(shoulders);
  // Contoured waxed canvas backpack (rounded capsule silhouette, NO brick box!)
  const pack = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.11, 0.22, 8, 14)), leatherMat);
  pack.scale.set(1.05, 1.0, 0.62);
  pack.position.set(0, 0.29, 0.14);
  pack.rotation.x = 0.06;
  torso.add(pack);
  // Subtle jacket hood resting neatly behind collar covering neck gap
  const hood = new THREE.Mesh(trG(new THREE.SphereGeometry(0.13, 12, 10)), jacketMat);
  hood.scale.set(1.08, 0.78, 1.15);
  hood.position.set(0, 0.56, 0.02);
  torso.add(hood);

  // Arms reaching forward directly onto handlebar grips
  const makeArm = (side: -1 | 1) => {
    const upper = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.044, 0.25, 5, 10)), jacketMat);
    upper.position.set(side * 0.2, 0.38, -0.11);
    upper.rotation.set(0.95, 0, side * -0.16);
    const fore = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.036, 0.24, 5, 10)), jacketMat);
    fore.position.set(side * 0.25, 0.27, -0.29);
    fore.rotation.set(1.38, 0, side * -0.06);
    const hand = new THREE.Mesh(trG(new THREE.SphereGeometry(0.036, 8, 8)), skinMat);
    hand.position.set(side * 0.27, 0.22, -0.4);
    torso.add(upper, fore, hand);
  };
  makeArm(-1); makeArm(1);

  // Head & dark natural hair silhouette
  const neck = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.048, 0.056, 0.1, 10)), skinMat);
  neck.position.set(0, 0.54, -0.02);
  const head = new THREE.Mesh(trG(new THREE.SphereGeometry(0.112, 16, 14)), skinMat);
  head.scale.set(0.9, 1.06, 0.96);
  head.position.set(0, 0.65, -0.04);
  head.rotation.x = 0.44; // chin up looking forward down the wet forest trail
  const hair = new THREE.Mesh(trG(new THREE.SphereGeometry(0.118, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62)), hairMat);
  hair.position.set(0, 0.67, -0.03);
  hair.rotation.x = 0.22;
  torso.add(neck, head, hair);

  pelvis.add(torso);
  riderGroup.add(pelvis);

  // Simple 2-bone IK articulated legs synced accurately to crank angle!
  const makeLeg = (side: -1 | 1) => {
    const hip = new THREE.Vector3(side * 0.115, 0.98, 0.25);
    const thighLen = 0.44;
    const shinLen = 0.43;
    const thigh = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.062, thighLen - 0.08, 6, 10)), pantsMat);
    const shin = new THREE.Mesh(trG(new THREE.CapsuleGeometry(0.048, shinLen - 0.08, 6, 10)), pantsMat);
    const boot = new THREE.Mesh(trG(new THREE.BoxGeometry(0.085, 0.075, 0.21)), leatherMat);
    riderGroup.add(thigh, shin, boot);

    const placeLimb = (mesh: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) => {
      const d = b.clone().sub(a);
      mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    };

    return (crankAng: number) => {
      const ang = crankAng + (side > 0 ? 0 : Math.PI);
      const foot = new THREE.Vector3(
        side * 0.12,
        rig.bb.y + Math.sin(ang) * 0.17 + 0.04,
        rig.bb.z + Math.cos(ang) * 0.17
      );
      const diff = foot.clone().sub(hip);
      const dist = Math.min(thighLen + shinLen - 0.02, Math.max(0.18, diff.length()));
      // Law of cosines for forward knee bend
      const cosA = (thighLen * thighLen + dist * dist - shinLen * shinLen) / (2 * thighLen * dist);
      const bendA = Math.acos(Math.max(-1, Math.min(1, cosA)));
      const basePitch = Math.atan2(-diff.z, -diff.y);
      const kneeAng = basePitch + bendA * 0.92;
      const knee = new THREE.Vector3(
        side * 0.125,
        hip.y - Math.cos(kneeAng) * thighLen,
        hip.z - Math.sin(kneeAng) * thighLen
      );
      placeLimb(thigh, hip, knee);
      placeLimb(shin, knee, foot);
      boot.position.set(foot.x, foot.y - 0.015, foot.z - 0.03);
    };
  };
  const updateLegL = makeLeg(-1);
  const updateLegR = makeLeg(1);

  scene.add(riderGroup);

  // Permanently parked bicycle leaning calmly beside the relocated Ancient Oak!
  const parkedRig = makeBikeRig(false);
  const parkedBikeGroup = parkedRig.bike;
  const oakSideX = -7.8;
  const oakSideZ = 9.8;
  parkedBikeGroup.position.set(oakSideX, getTerrainHeight(oakSideX, oakSideZ) - 0.02, oakSideZ);
  parkedBikeGroup.rotation.set(0.03, -0.78, 0.16);
  parkedBikeGroup.visible = false;
  scene.add(parkedBikeGroup);

  // Precomputed travel curve from z=76 down the forest trail to oak overlook z=12.5
  const pathPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 32; i++) {
    const f = i / 32;
    const z = lerp(74, 12.6, f);
    const x = f < 0.84 ? getTrailCenterX(z) : lerp(getTrailCenterX(z), -5.8, smooth((f - 0.84) / 0.16));
    pathPts.push(new THREE.Vector3(x, getTerrainHeight(x, z), z));
  }
  const travelCurve = new THREE.CatmullRomCurve3(pathPts);
  const totalLen = travelCurve.getLength();

  const applyAt = (
    rawSec: number,
    camera: THREE.PerspectiveCamera,
    valleySetAwakening: (p: number) => void
  ) => {
    const sec = Math.max(0, Math.min(RIDE_DURATION, rawSec));
    const norm = sec / RIDE_DURATION;

    // Gentle deceleration during final Shot 4 so the bike parks smoothly beside the oak
    const easeU = norm < 0.78 ? norm / 0.78 * 0.9 : 0.9 + smooth((norm - 0.78) / 0.22) * 0.1;
    const pos = travelCurve.getPointAt(Math.min(1, easeU));
    const tang = travelCurve.getTangentAt(Math.min(1, easeU));
    const yaw = Math.atan2(-tang.x, -tang.z);

    // Steering bank angle from horizontal curvature
    const tNext = travelCurve.getTangentAt(Math.min(1, easeU + 0.02));
    const turnRate = (Math.atan2(-tNext.x, -tNext.z) - yaw) * 18;
    const bank = Math.max(-0.18, Math.min(0.18, -turnRate * 0.45));

    riderGroup.position.copy(pos);
    riderGroup.rotation.order = 'YXZ';
    riderGroup.rotation.set(Math.asin(Math.max(-0.3, Math.min(0.3, tang.y))) * 0.8, yaw, bank);

    const dist = easeU * totalLen;
    const wheelAng = -dist / wheelRadius;
    rig.rearW.rotation.x = wheelAng;
    rig.frontW.rotation.x = wheelAng;
    const crankAng = wheelAng * 0.46;
    rig.crankGroup.rotation.x = crankAng;
    updateLegL(crankAng);
    updateLegR(crankAng);

    // Subtle organic breathing torso bob when pedalling
    torso.rotation.x = -0.58 + Math.sin(crankAng * 2) * 0.025;
    pelvis.rotation.z = Math.sin(crankAng) * 0.032;

    // Gradually illuminate meadow wildflowers & fireflies across Shot 2
    const awaken = smooth((sec - 3.6) / 4.2);
    valleySetAwakening(0.28 + awaken * 0.72);

    // Four cinematic shots matching V5 storyboard!
    const bob = (1 - smooth((sec - 12) / 3)) * (Math.sin(sec * 11.2) * 0.018 + Math.cos(sec * 7.4) * 0.012);
    const camPos = new THREE.Vector3();
    const lookAt = new THREE.Vector3();
    let targetFov = 48;

    const rightVec = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
    const fwdVec = tang.clone().setY(0).normalize();

    if (sec < 4.0) {
      // Shot 1 — The Forest (0–4s): Wider 35mm rear-offset tracking shot
      const p = sec / 4.0;
      camPos
        .copy(pos)
        .addScaledVector(fwdVec, lerp(-4.9, -4.3, p))
        .addScaledVector(rightVec, lerp(0.95, 0.72, p));
      camPos.y += 1.62 + bob;
      lookAt.copy(pos).addScaledVector(fwdVec, 6.8);
      lookAt.y += 1.05;
      targetFov = lerp(46, 50, p);
      riderGroup.visible = true;
      parkedBikeGroup.visible = false;
    } else if (sec < 8.0) {
      // Shot 2 — The Awakening (4–8s): Smooth sideways sweep staying cleanly inside trail clearing!
      const p = smooth((sec - 4.0) / 4.0);
      camPos
        .copy(pos)
        .addScaledVector(fwdVec, lerp(-4.3, -3.4, p))
        .addScaledVector(rightVec, lerp(0.72, 1.48, p));
      camPos.y += lerp(1.62, 1.85, p) + bob;
      lookAt.copy(pos).addScaledVector(fwdVec, lerp(6.8, 5.4, p));
      lookAt.y += lerp(1.05, 1.2, p);
      targetFov = lerp(50, 52, p);
      riderGroup.visible = true;
      parkedBikeGroup.visible = false;
    } else if (sec < 12.2) {
      // Shot 3 — The Impossible Valley (8–12.2s): Pull up directly over open cliff edge vista!
      const p = smooth((sec - 8.0) / 4.2);
      const vistaCam = new THREE.Vector3(0.4, getTerrainHeight(0, 14) + 3.2, 15.2);
      const startCam = pos.clone().addScaledVector(fwdVec, -3.4).addScaledVector(rightVec, 1.48);
      startCam.y += 1.85;
      camPos.lerpVectors(startCam, vistaCam, p);
      lookAt.set(-1.5, 1.4, -46);
      targetFov = lerp(52, 60, p);
      riderGroup.visible = true;
      parkedBikeGroup.visible = false;
    } else {
      // Shot 4 — Arrival (12.2–16s): Smooth settle straight into exact first-person overlook!
      const p = smooth((sec - 12.2) / 3.8);
      const startCam = new THREE.Vector3(0.4, getTerrainHeight(0, 14) + 3.2, 15.2);
      const spawnY = getTerrainHeight(OVERLOOK_SPAWN.x, OVERLOOK_SPAWN.z) + 1.72;
      const endCam = new THREE.Vector3(OVERLOOK_SPAWN.x, spawnY, OVERLOOK_SPAWN.z);
      const endLook = new THREE.Vector3(0, spawnY - 0.9, OVERLOOK_SPAWN.z - 32);
      camPos.lerpVectors(startCam, endCam, p);
      lookAt.lerpVectors(new THREE.Vector3(-1.5, 1.4, -46), endLook, p);
      targetFov = lerp(60, 66, p);
      riderGroup.visible = p <= 0.78;
      parkedBikeGroup.visible = p > 0.78;
    }

    camera.position.copy(camPos);
    camera.lookAt(lookAt);
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
  };

  const setRideActive = (active: boolean) => {
    riderGroup.visible = active;
    parkedBikeGroup.visible = !active;
  };

  const dispose = () => {
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  };

  return { riderGroup, parkedBikeGroup, headLight, applyAt, setRideActive, dispose };
}
