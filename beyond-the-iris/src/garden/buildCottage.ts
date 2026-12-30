import * as THREE from 'three';
import type { GardenAssets } from './assets';
import { FOXGLOVE_COTTAGE } from './constants';
import type { GardenSharedUniforms } from './materials';

export interface CottageResult {
  group: THREE.Group;
  doorPos: THREE.Vector3;
  diaryPos: THREE.Vector3;
  recordPos: THREE.Vector3;
  isDoorOpen: () => boolean;
  getDoorOpenRatio: () => number;
  toggleDoor: () => boolean;
  isRecordPlaying: () => boolean;
  toggleRecord: () => boolean;
  isInside: (p: THREE.Vector3) => boolean;
  colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }>;
  update: (t: number, dt: number) => void;
  dispose: () => void;
}

/**
 * 03 — FOXGLOVE COTTAGE (single authoritative transform at [-37.0, 2.1, -34.7])
 * Integrates parts/Foxglove-Cottage.glb (offset cross-gables, overlapping slate roof tiles,
 * aged oak timber framing, cream lime plaster, flower balconies, climbing roses, bookshelves,
 * hearth firelight, oak table, diary, mantle clock, and brass gramophone) while preserving:
 * - Working hinged wooden front door fitted cleanly into the south doorway (world z = -31.74, width 1.20m)
 * - Semi-transparent leaded window glass + sheer billowing curtains so warm interior objects show depth
 * - Animated ticking clock hands/pendulum, flickering hearth firelight, open diary, and spinning vinyl record!
 */
export function buildCottage(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): CottageResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  const cx = FOXGLOVE_COTTAGE.cx; // -37.0
  const cz = FOXGLOVE_COTTAGE.cz; // -34.7
  const floorY = FOXGLOVE_COTTAGE.floorBaseY; // 2.1

  group.position.set(cx, floorY, cz);

  // Materials for interactive overlays (hinged front door, sheer window curtains, spinning vinyl, brass pendulum)
  const doorWoodMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    normalMap: assets.pbr.weatheredPlanks.normalMap,
    color: 0x6b4a2f,
    roughness: 0.82,
  }));
  const darkOakMat = trM(new THREE.MeshStandardMaterial({ color: 0x453120, roughness: 0.88 }));
  const brassMat = trM(new THREE.MeshStandardMaterial({ color: 0xcfa44e, roughness: 0.28, metalness: 0.88 }));
  const vinylMat = trM(new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.22, metalness: 0.32 }));
  const doorGlassMat = trM(new THREE.MeshStandardMaterial({
    color: 0xffe4b5,
    emissive: 0x9c6222,
    emissiveIntensity: 0.2,
    roughness: 0.22,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  }));

  // Lightweight architectural proxy shown only for the split-second while foxglove-cottage.glb streams
  const proxyGroup = new THREE.Group();
  const proxyShell = new THREE.Mesh(
    trG(new THREE.BoxGeometry(7.4, 3.6, 5.9)),
    trM(new THREE.MeshStandardMaterial({ color: 0xdccbb0, roughness: 0.9 }))
  );
  proxyShell.position.set(0, 1.8, 0);
  proxyGroup.add(proxyShell);
  group.add(proxyGroup);

  // Stream & mount authored Foxglove-Cottage.glb, upgrading leaded window panes to show real interior depth!
  void assets.loadLandmarkModel('foxglove-cottage.glb').then((cottageScene) => {
    if (!cottageScene) return;
    proxyGroup.visible = false;
    const inst = cottageScene.clone(true);
    inst.traverse((ch) => {
      if ((ch as THREE.Mesh).isMesh) {
        const m = ch as THREE.Mesh;
        const mn = `${m.parent?.name || ''} ${m.name || ''}`.toLowerCase().replace(/_/g, ' ');
        m.receiveShadow = true;
        m.castShadow = !isLowQuality && !mn.includes('window') && !mn.includes('firelight') && !mn.includes('lantern');

        // Cut true architectural window apertures through the solid Lime plaster wall behind the ground-floor leaded windows
        // so visitors outside look through the glass & sheer curtains into the real 3D bookshelves, gramophone, and firelight!
        if (mn.includes('lime plaster')) {
          const wallMat = (Array.isArray(m.material) ? m.material[0] : m.material).clone() as THREE.MeshStandardMaterial;
          trM(wallMat);
          wallMat.side = THREE.DoubleSide;
          wallMat.onBeforeCompile = (shader) => {
            shader.vertexShader = shader.vertexShader
              .replace('#include <common>', '#include <common>\nvarying vec3 vWallLocal;')
              .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWallLocal = position;');
            shader.fragmentShader = shader.fragmentShader
              .replace('#include <common>', '#include <common>\nvarying vec3 vWallLocal;')
              .replace(
                '#include <clipping_planes_fragment>',
                /* glsl */ `
                #include <clipping_planes_fragment>
                // Cut open only the inner/outer plaster wall sheets (z < 3.07 / |x| < 3.84), preserving the 3D wooden mullions at z >= 3.08!
                bool inFrontWin = vWallLocal.z > 2.72 && vWallLocal.z < 3.07 && vWallLocal.y > 0.93 && vWallLocal.y < 2.29 &&
                                  abs(vWallLocal.x) > 1.43 && abs(vWallLocal.x) < 3.21;
                bool inSideWin  = abs(vWallLocal.x) > 3.52 && abs(vWallLocal.x) < 3.84 && vWallLocal.y > 0.93 && vWallLocal.y < 2.29 &&
                                  abs(vWallLocal.z) > 0.58 && abs(vWallLocal.z) < 2.16;
                if (inFrontWin || inSideWin) discard;
                `
              );
          };
          wallMat.customProgramCacheKey = () => 'kumaon-cottage-plaster-cutout-v1';
          m.material = wallMat;
        }

        // Give leaded windows real optical depth & semi-transparency instead of flat glowing rectangles!
        if (mn.includes('leaded windows')) {
          const glass = trM(new THREE.MeshStandardMaterial({
            color: 0xffdfad,
            emissive: 0xa8641e,
            emissiveIntensity: 0.24,
            roughness: 0.16,
            metalness: 0.10,
            transparent: true,
            opacity: 0.30,
            side: THREE.DoubleSide,
            depthWrite: false,
          }));
          m.material = glass;
        }
      }
    });
    group.add(inst);
  });

  // Sheer billowing interior curtains just inside the front windows for subtle movement & window depth
  const curtainMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: shared.uTime },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float free = (1.0 - uv.y);
        p.z -= sin(uTime * 1.35 + uv.x * 4.5 + uv.y * 2.0) * 0.09 * free * free;
        p.x += cos(uTime * 1.05 + uv.y * 3.0) * 0.03 * free;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float weave = 0.92 + 0.08 * sin(vUv.x * 70.0) * sin(vUv.y * 60.0);
        gl_FragColor = vec4(vec3(0.95, 0.90, 0.80) * weave, 0.42);
      }
    `,
  }));
  const curtainGeo = trG(new THREE.PlaneGeometry(0.62, 1.32, 8, 12));
  [-2.85, -1.45, 1.45, 2.85].forEach((wx) => {
    const cMesh = new THREE.Mesh(curtainGeo, curtainMat);
    cMesh.position.set(wx, 1.62, 2.78);
    group.add(cMesh);
  });

  // Hinged interactive paneled wooden front door inside the south doorway (x in [-0.60, +0.60], z = +2.96)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.59, 0.21, FOXGLOVE_COTTAGE.frontWallOffsetZ);
  const doorW = 1.18;
  const doorH = 2.08;
  const stiles = [
    { x: 0.09, y: doorH * 0.5, w: 0.18, h: doorH, d: 0.07 },
    { x: doorW - 0.09, y: doorH * 0.5, w: 0.18, h: doorH, d: 0.07 },
    { x: doorW * 0.5, y: 0.12, w: doorW - 0.18, h: 0.24, d: 0.07 },
    { x: doorW * 0.5, y: 1.06, w: doorW - 0.18, h: 0.16, d: 0.07 },
    { x: doorW * 0.5, y: doorH - 0.1, w: doorW - 0.18, h: 0.2, d: 0.07 },
    { x: doorW * 0.5, y: 0.60, w: doorW - 0.24, h: 0.76, d: 0.042 },
  ];
  for (const s of stiles) {
    const part = new THREE.Mesh(trG(new THREE.BoxGeometry(s.w, s.h, s.d)), doorWoodMat);
    part.position.set(s.x, s.y, 0);
    part.castShadow = !isLowQuality;
    part.receiveShadow = true;
    doorPivot.add(part);
  }
  // Upper leaded glass window in the front door so you can glimpse the warm music room even before opening!
  const upperPane = new THREE.Mesh(trG(new THREE.PlaneGeometry(0.76, 0.74)), doorGlassMat);
  upperPane.position.set(doorW * 0.5, 1.54, 0);
  const mulV = new THREE.Mesh(trG(new THREE.BoxGeometry(0.032, 0.76, 0.045)), darkOakMat);
  mulV.position.set(doorW * 0.5, 1.54, 0);
  const mulH = new THREE.Mesh(trG(new THREE.BoxGeometry(0.78, 0.032, 0.045)), darkOakMat);
  mulH.position.set(doorW * 0.5, 1.54, 0);
  const knobOut = new THREE.Mesh(trG(new THREE.SphereGeometry(0.042, 10, 10)), brassMat);
  knobOut.position.set(doorW - 0.13, 1.04, 0.065);
  const knobIn = knobOut.clone();
  knobIn.position.z = -0.065;
  doorPivot.add(upperPane, mulV, mulH, knobOut, knobIn);
  group.add(doorPivot);

  // Subtle animated spinning vinyl disc & brass pendulum overlay inside the Music Room
  const vinylDisc = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.145, 0.145, 0.008, 28)), vinylMat);
  vinylDisc.position.set(-0.46, 1.135, -0.22); // sits atop the gramophone platter on the oak table
  const vinylLabel = new THREE.Mesh(
    trG(new THREE.CylinderGeometry(0.046, 0.046, 0.011, 18)),
    trM(new THREE.MeshStandardMaterial({ color: 0xc86d42, roughness: 0.5 }))
  );
  vinylDisc.add(vinylLabel);
  group.add(vinylDisc);

  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0.0, 2.02, -2.26); // hangs visibly in front of the chimney-breast planks below the wall clock!
  const pRod = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.005, 0.005, 0.28, 6)), brassMat);
  pRod.position.y = -0.14;
  const pBob = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.042, 0.042, 0.016, 16)), brassMat);
  pBob.rotation.x = Math.PI * 0.5;
  pBob.position.y = -0.28;
  pendulumPivot.add(pRod, pBob);
  group.add(pendulumPivot);

  // Warm hearth + pendant interior light illuminating the bookshelves, gramophone, and diary naturally through the leaded windows
  const roomLight = new THREE.PointLight(0xffc97e, 11.5, 11.0, 1.55);
  roomLight.position.set(0, 2.15, 0.35);
  group.add(roomLight);

  let doorOpen = false;
  let doorAngle = 0; // 0 closed -> -1.48 rad swung open inward
  let recordPlaying = false;

  // Authoritative world interaction anchors matching Foxglove-Cottage.glb at (-37.0, 2.1, -34.7)
  const doorPos = new THREE.Vector3(cx, floorY + 1.25, cz + FOXGLOVE_COTTAGE.frontWallOffsetZ + 0.25);
  const diaryPos = new THREE.Vector3(cx + 0.42, FOXGLOVE_COTTAGE.interiorFloorY + 0.85, cz - 0.12);
  const recordPos = new THREE.Vector3(cx - 0.48, FOXGLOVE_COTTAGE.interiorFloorY + 0.95, cz - 0.22);

  const isInside = (p: THREE.Vector3) =>
    Math.abs(p.x - cx) < 3.68 &&
    p.z >= cz - 2.95 &&
    p.z <= cz + FOXGLOVE_COTTAGE.frontWallOffsetZ + 0.05 &&
    Math.abs(p.y - FOXGLOVE_COTTAGE.interiorFloorY) < 2.3;

  const update = (t: number, dt: number) => {
    const targetAng = doorOpen ? -1.48 : 0.0;
    doorAngle += (targetAng - doorAngle) * Math.min(1, dt * 4.6);
    doorPivot.rotation.y = doorAngle;

    pendulumPivot.rotation.z = Math.sin(t * Math.PI) * 0.17;
    // Gentle hearth firelight breathing
    roomLight.intensity = 11.2 + Math.sin(t * 7.3) * 0.45 + Math.cos(t * 11.1) * 0.25;

    if (recordPlaying) {
      vinylDisc.rotation.y += dt * 3.5;
    }
  };

  return {
    group,
    doorPos,
    diaryPos,
    recordPos,
    isDoorOpen: () => doorOpen,
    getDoorOpenRatio: () => Math.min(1, Math.abs(doorAngle) / 1.15),
    toggleDoor: () => {
      doorOpen = !doorOpen;
      return doorOpen;
    },
    isRecordPlaying: () => recordPlaying,
    toggleRecord: () => {
      recordPlaying = !recordPlaying;
      return recordPlaying;
    },
    isInside,
    colliders: [], // Handled via exact continuous rectangular wall + doorway + furniture math in controller.ts!
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}
