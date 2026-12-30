import * as THREE from 'three';
import type { LumiState } from './types';

/**
 * LUMI — Original Glowing Celestial Butterfly Companion
 * Implements 8-state behavioral FSM:
 * Idle | Following | Guiding | Landing | Playing | Discovering | Waiting | Returning
 * Avoids camera obstruction, shifts hue per island, and flips into Shadow Lumi on The Other Side.
 */

export interface LumiHandles {
  group: THREE.Group;
  trailPoints: THREE.Points;
  getState: () => LumiState;
  setEnabled: (enabled: boolean) => void;
  setParallelMode: (otherSide: boolean) => void;
  setIslandColor: (hex: string) => void;
  summon: (playerPos: THREE.Vector3, playerYaw: number) => void;
  guideTo: (target: THREE.Vector3 | null) => void;
  flyToEye: (eyePos: THREE.Vector3) => void;
  update: (
    t: number,
    dt: number,
    playerPos: THREE.Vector3,
    playerYaw: number,
    movingSpeed: number,
    stillSeconds: number,
    onChime?: () => void
  ) => void;
  dispose: () => void;
}

export function createLumi(
  wingTex: THREE.Texture,
  glowTex: THREE.Texture,
  initialEnabled = true
): LumiHandles {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshBasicMaterial({ color: '#0A1A22' });
  const wingMat = new THREE.MeshBasicMaterial({
    map: wingTex,
    color: '#FFE6A3',
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.96,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const haloMat = new THREE.SpriteMaterial({
    map: glowTex,
    color: '#FFE6A3',
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const bodyGeo = new THREE.CapsuleGeometry(0.018, 0.14, 4, 6);
  bodyGeo.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeo, bodyMat);

  const wingGeo = new THREE.PlaneGeometry(0.32, 0.34);
  wingGeo.translate(0.16, 0, 0);
  const rightWing = new THREE.Mesh(wingGeo, wingMat);
  const leftWing = new THREE.Mesh(wingGeo, wingMat);
  leftWing.scale.x = -1;

  const halo = new THREE.Sprite(haloMat);
  halo.scale.set(0.95, 0.95, 1);

  const light = new THREE.PointLight('#FFE6A3', 0.9, 6.5, 1.8);
  group.add(body, leftWing, rightWing, halo, light);
  group.position.set(0.6, 2.3, 12.2);
  group.visible = initialEnabled;

  // Delicate luminous particle trail ring buffer
  const trailLen = 36;
  const trailArr = new Float32Array(trailLen * 3);
  for (let i = 0; i < trailLen; i++) {
    trailArr[i * 3] = 0.6;
    trailArr[i * 3 + 1] = 2.3;
    trailArr[i * 3 + 2] = 12.2;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailArr, 3));
  const trailMat = new THREE.PointsMaterial({
    size: 0.14,
    map: glowTex,
    color: '#FFE6A3',
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const trailPoints = new THREE.Points(trailGeo, trailMat);
  trailPoints.visible = initialEnabled;

  let enabled = initialEnabled;
  let state: LumiState = 'Guiding';
  let otherSide = false;
  let trailCursor = 0;
  let trailTimer = 0;
  let stateTimer = 0;
  let chimeCooldown = 0;

  const targetColor = new THREE.Color('#FFE6A3');
  const currentColor = new THREE.Color('#FFE6A3');
  const targetPos = new THREE.Vector3(0.6, 2.3, 12.2);
  const guideTarget: THREE.Vector3 | null = null;
  let customGuide: THREE.Vector3 | null = guideTarget;
  let eyeTarget: THREE.Vector3 | null = null;
  const vel = new THREE.Vector3();
  const desired = new THREE.Vector3();
  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();

  const setEnabled = (on: boolean) => {
    enabled = on;
    group.visible = on;
    trailPoints.visible = on;
  };

  const setParallelMode = (isOther: boolean) => {
    otherSide = isOther;
    if (isOther) {
      targetColor.set('#FF4563');
      wingMat.blending = THREE.NormalBlending;
      wingMat.opacity = 0.88;
      bodyMat.color.set('#050206');
    } else {
      wingMat.blending = THREE.AdditiveBlending;
      wingMat.opacity = 0.96;
      bodyMat.color.set('#0A1A22');
    }
  };

  const setIslandColor = (hex: string) => {
    if (!otherSide) targetColor.set(hex);
  };

  const summon = (playerPos: THREE.Vector3, playerYaw: number) => {
    if (!enabled) return;
    state = 'Returning';
    stateTimer = 2.6;
    customGuide = null;
    fwd.set(-Math.sin(playerYaw), 0, -Math.cos(playerYaw));
    targetPos.copy(playerPos).addScaledVector(fwd, 3.2);
    targetPos.y += 2.05;
  };

  const guideTo = (target: THREE.Vector3 | null) => {
    customGuide = target ? target.clone() : null;
    if (customGuide) {
      state = 'Discovering';
      stateTimer = 7.0;
    }
  };

  const flyToEye = (eyePos: THREE.Vector3) => {
    eyeTarget = eyePos.clone();
    state = 'Returning';
    stateTimer = 6.0;
  };

  const update = (
    t: number,
    dt: number,
    playerPos: THREE.Vector3,
    playerYaw: number,
    movingSpeed: number,
    stillSeconds: number,
    onChime?: () => void
  ) => {
    if (!enabled) return;
    const safeDt = Math.min(dt, 0.05);
    stateTimer = Math.max(0, stateTimer - safeDt);
    chimeCooldown = Math.max(0, chimeCooldown - safeDt);

    // Smooth color interpolation per island / parallel world
    currentColor.lerp(targetColor, Math.min(1, safeDt * 2.2));
    wingMat.color.copy(currentColor);
    haloMat.color.copy(currentColor);
    trailMat.color.copy(currentColor);
    light.color.copy(currentColor);

    fwd.set(-Math.sin(playerYaw), 0, -Math.cos(playerYaw));
    right.set(Math.cos(playerYaw), 0, -Math.sin(playerYaw));

    // Decide FSM transition cleanly
    if (eyeTarget) {
      state = 'Returning';
      desired.copy(eyeTarget);
    } else if (customGuide) {
      const dPlayer = group.position.distanceTo(playerPos);
      if (dPlayer > 14) {
        state = 'Waiting';
        desired.copy(group.position).setY(group.position.y + Math.sin(t * 1.4) * 0.12);
      } else {
        state = group.position.distanceTo(customGuide) < 1.6 ? 'Landing' : 'Discovering';
        desired.copy(customGuide).setY(customGuide.y + (state === 'Landing' ? 0.45 : 0.9 + Math.sin(t * 2.2) * 0.35));
      }
      if (state === 'Landing' && stateTimer <= 0) customGuide = null;
    } else if (stillSeconds > 4.2 && movingSpeed < 0.35) {
      state = 'Playing';
      const orbitA = t * 0.72;
      desired
        .copy(playerPos)
        .addScaledVector(fwd, 3.1 + Math.sin(orbitA) * 0.9)
        .addScaledVector(right, Math.cos(orbitA) * 1.9);
      desired.y = playerPos.y + 1.95 + Math.sin(t * 1.8) * 0.38;
    } else if (movingSpeed > 1.2) {
      state = 'Following';
      // Offset right & ahead so Lumi never obstructs center camera reticle!
      desired
        .copy(playerPos)
        .addScaledVector(fwd, 3.4)
        .addScaledVector(right, 1.45 + Math.sin(t * 0.9) * 0.35);
      desired.y = playerPos.y + 2.0 + Math.sin(t * 2.4) * 0.25;
    } else if (state === 'Returning' && stateTimer > 0) {
      desired.copy(targetPos);
      if (group.position.distanceTo(targetPos) < 1.0 && chimeCooldown <= 0) {
        onChime?.();
        chimeCooldown = 8;
        state = 'Idle';
      }
    } else {
      state = t < 11 ? 'Guiding' : 'Idle';
      desired
        .copy(playerPos)
        .addScaledVector(fwd, 3.8 + Math.sin(t * 0.5) * 0.6)
        .addScaledVector(right, 1.25 + Math.sin(t * 0.85) * 0.65);
      desired.y = playerPos.y + 2.0 + Math.sin(t * 1.9) * 0.3;
    }

    // Soft camera-repulsion guard so Lumi never clips inside lens
    const distCam = group.position.distanceTo(playerPos);
    if (!eyeTarget && distCam < 2.2 && distCam > 0.01) {
      desired.addScaledVector(fwd, 1.6);
    }

    // Smooth organic acceleration + damping
    const pull = desired.sub(group.position);
    const maxAccel = eyeTarget ? 18 : state === 'Following' ? 9.5 : state === 'Landing' ? 4.2 : 6.4;
    vel.addScaledVector(pull, Math.min(maxAccel, pull.length() * 2.8) * safeDt);
    vel.multiplyScalar(Math.pow(0.18, safeDt));
    group.position.addScaledVector(vel, safeDt);

    // Orient toward velocity gracefully
    if (vel.lengthSq() > 0.04) {
      const targetYaw = Math.atan2(vel.x, vel.z);
      group.rotation.y += (targetYaw - group.rotation.y) * Math.min(1, safeDt * 5);
    }

    // Articulated wing beat (calm glide when landing/waiting)
    const flapSpeed = state === 'Landing' ? 4.2 : state === 'Playing' ? 18.5 : 14.5;
    const flapAmp = state === 'Landing' ? 0.35 : 0.92;
    const flap = Math.sin(t * flapSpeed) * flapAmp;
    leftWing.rotation.y = -flap;
    rightWing.rotation.y = flap;
    halo.material.opacity = state === 'Discovering' ? 0.62 : 0.4;

    // Emit trail spark every 0.055s
    trailTimer += safeDt;
    if (trailTimer >= 0.055) {
      trailTimer = 0;
      const attr = trailGeo.attributes.position as THREE.BufferAttribute;
      attr.setXYZ(trailCursor, group.position.x, group.position.y, group.position.z);
      attr.needsUpdate = true;
      trailCursor = (trailCursor + 1) % trailLen;
    }
  };

  const dispose = () => {
    bodyGeo.dispose();
    wingGeo.dispose();
    trailGeo.dispose();
    bodyMat.dispose();
    wingMat.dispose();
    haloMat.dispose();
    trailMat.dispose();
  };

  return {
    group,
    trailPoints,
    getState: () => state,
    setEnabled,
    setParallelMode,
    setIslandColor,
    summon,
    guideTo,
    flyToEye,
    update,
    dispose,
  };
}
