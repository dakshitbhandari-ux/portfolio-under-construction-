import * as THREE from 'three';
import type { GardenAssets } from './assets';
import type { GardenSharedUniforms } from './materials';

export interface CottageResult {
  group: THREE.Group;
  doorPos: THREE.Vector3;
  diaryPos: THREE.Vector3;
  recordPos: THREE.Vector3;
  isDoorOpen: () => boolean;
  toggleDoor: () => boolean;
  isRecordPlaying: () => boolean;
  toggleRecord: () => boolean;
  isInside: (p: THREE.Vector3) => boolean;
  colliders: Array<{ x: number; z: number; radius: number; minY: number; maxY: number }>;
  update: (t: number, dt: number) => void;
  dispose: () => void;
}

/**
 * Generates tasteful warm sepia/golden-hour vintage framed photographs (NO stock watermarks!).
 */
function makeVintagePhotoTex(variant: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  if (variant === 0) {
    g.addColorStop(0, '#c4ab82');
    g.addColorStop(0.55, '#8c7250');
    g.addColorStop(1, '#362d22');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 192);
    // Himalayan ridge silhouette memory
    ctx.fillStyle = '#4e4234';
    ctx.beginPath(); ctx.moveTo(0, 140); ctx.lineTo(52, 86); ctx.lineTo(108, 120); ctx.lineTo(164, 72); ctx.lineTo(222, 108); ctx.lineTo(256, 92); ctx.lineTo(256, 192); ctx.lineTo(0, 192); ctx.fill();
    ctx.fillStyle = 'rgba(255,244,210,0.4)';
    ctx.beginPath(); ctx.arc(164, 62, 22, 0, Math.PI * 2); ctx.fill();
  } else {
    g.addColorStop(0, '#d0b892');
    g.addColorStop(0.6, '#6e6548');
    g.addColorStop(1, '#282619');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 192);
    // Tulip blooms silhouette
    for (let i = 0; i < 18; i++) {
      const x = 14 + i * 13;
      const y = 128 + Math.sin(i * 1.8) * 18;
      ctx.strokeStyle = '#2c2c1c';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x, 192); ctx.lineTo(x + (i % 2 === 0 ? 4 : -4), y); ctx.stroke();
      ctx.fillStyle = i % 3 === 0 ? '#e3b857' : i % 3 === 1 ? '#c4755e' : '#853c34';
      ctx.beginPath(); ctx.ellipse(x + (i % 2 === 0 ? 4 : -4), y, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Subtle aged paper vignette
  const v = ctx.createRadialGradient(128, 96, 40, 128, 96, 160);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(28,18,10,0.48)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 256, 192);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 03 — FORGOTTEN COTTAGE (matching Valley-Layout.glb box: x[-37.75..-30.25], z[-35.9..-30.1])
 * Enterable vintage weathered-plank cabin with hinged wooden door, porch, stone chimney,
 * sheer billowing curtains, desk, open diary (lake sketch), framed memories,
 * ticking pendulum wall clock, and interactive spinning vinyl record player!
 */
export function buildCottage(
  assets: GardenAssets,
  shared: GardenSharedUniforms,
  isLowQuality = false
): CottageResult {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const colliders: CottageResult['colliders'] = [];

  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  const b = assets.terrain.data.cottageBox;
  const cx = (b.minX + b.maxX) * 0.5; // -34.0
  const cz = (b.minZ + b.maxZ) * 0.5; // -33.0
  const floorY = 2.14;
  const w = 7.2; // X width
  const d = 5.4; // Z depth
  const wallH = 3.05;

  group.position.set(cx, floorY, cz);

  // Materials (CC0 Poly Haven weathered_planks + japanese_stone_wall!)
  const woodMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    normalMap: assets.pbr.weatheredPlanks.normalMap,
    normalScale: new THREE.Vector2(1.2, 1.2),
    roughnessMap: assets.pbr.weatheredPlanks.roughnessMap,
    aoMap: assets.pbr.weatheredPlanks.aoMap,
    color: 0xc29e74,
    roughness: 0.86,
    side: THREE.DoubleSide,
  }));
  const darkBeamMat = trM(new THREE.MeshStandardMaterial({ color: 0x624932, roughness: 0.9 }));
  const roofMat = trM(new THREE.MeshStandardMaterial({ color: 0x4b4036, roughness: 0.94 }));
  const stoneMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.stoneWall.map,
    normalMap: assets.pbr.stoneWall.normalMap,
    roughnessMap: assets.pbr.stoneWall.roughnessMap,
    color: 0x9e9586,
    roughness: 0.92,
  }));
  const interiorWallMat = trM(new THREE.MeshStandardMaterial({
    map: assets.pbr.weatheredPlanks.map,
    color: 0x9c8266,
    roughness: 0.9,
    side: THREE.DoubleSide,
  }));
  const brassMat = trM(new THREE.MeshStandardMaterial({ color: 0xc9a04e, roughness: 0.28, metalness: 0.88 }));
  const vinylMat = trM(new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.24, metalness: 0.3 }));
  const paperMat = trM(new THREE.MeshStandardMaterial({ color: 0xf0e4c8, roughness: 0.88 }));
  const glassMat = trM(new THREE.MeshPhysicalMaterial({
    color: 0xdbe6dc,
    roughness: 0.14,
    transparent: true,
    opacity: 0.26,
  }));

  // Stone foundation & wooden interior floor + front south porch
  const foundation = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 0.3, 0.72, d + 0.3)), stoneMat);
  foundation.position.set(0, -0.36, 0);
  foundation.receiveShadow = true;
  group.add(foundation);

  const porch = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 0.3, 0.16, 1.85)), woodMat);
  porch.position.set(0, -0.05, d * 0.5 + 0.9);
  porch.receiveShadow = true;
  group.add(porch);

  // Two gentle front porch steps facing the trail (-34, -28)
  const step = new THREE.Mesh(trG(new THREE.BoxGeometry(2.1, 0.14, 0.45)), stoneMat);
  step.position.set(0, -0.14, d * 0.5 + 2.02);
  step.receiveShadow = true;
  group.add(step);

  // Porch posts & eaves beam
  [-3.35, -1.35, 1.35, 3.35].forEach((px) => {
    const post = new THREE.Mesh(trG(new THREE.BoxGeometry(0.14, 2.55, 0.14)), darkBeamMat);
    post.position.set(px, 1.25, d * 0.5 + 1.65);
    post.castShadow = !isLowQuality;
    group.add(post);
  });
  const porchBeam = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 0.5, 0.16, 0.18)), darkBeamMat);
  porchBeam.position.set(0, 2.52, d * 0.5 + 1.65);
  group.add(porchBeam);

  // Interior floor planks
  const floor = new THREE.Mesh(trG(new THREE.BoxGeometry(w, 0.08, d)), interiorWallMat);
  floor.position.set(0, 0.02, 0);
  floor.receiveShadow = true;
  group.add(floor);

  // Solid interior timber ceiling plank seal (eliminates daylight sky strip above back wall!)
  const ceiling = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 0.16, 0.12, d + 0.16)), darkBeamMat);
  ceiling.position.set(0, wallH - 0.02, 0);
  group.add(ceiling);

  // Braided warm vintage rug with woven border detail
  const rugCanvas = document.createElement('canvas');
  rugCanvas.width = 256; rugCanvas.height = 192;
  const rctx = rugCanvas.getContext('2d')!;
  rctx.fillStyle = '#6d3c2e'; rctx.fillRect(0, 0, 256, 192);
  rctx.strokeStyle = '#c4a474'; rctx.lineWidth = 8; rctx.strokeRect(14, 14, 228, 164);
  rctx.strokeStyle = '#3b241c'; rctx.lineWidth = 3; rctx.strokeRect(26, 26, 204, 140);
  for (let i = 0; i < 192; i += 6) {
    rctx.fillStyle = i % 12 === 0 ? 'rgba(255,232,196,0.06)' : 'rgba(20,10,6,0.08)';
    rctx.fillRect(30, i, 196, 2);
  }
  const rugTex = new THREE.CanvasTexture(rugCanvas);
  rugTex.colorSpace = THREE.SRGBColorSpace;
  texs.push(rugTex);
  const rug = new THREE.Mesh(trG(new THREE.BoxGeometry(2.9, 0.022, 2.05)), trM(new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96 })));
  rug.position.set(0, 0.07, 0.25);
  rug.receiveShadow = true;
  group.add(rug);

  // Walls (0.18m thick) leaving doorway opening on south wall (+Z) and side windows
  const addWall = (px: number, py: number, pz: number, bw: number, bh: number, bd: number) => {
    const m = new THREE.Mesh(trG(new THREE.BoxGeometry(bw, bh, bd)), woodMat);
    m.position.set(px, py, pz);
    m.castShadow = !isLowQuality;
    m.receiveShadow = true;
    group.add(m);
  };
  // Back wall (-Z)
  addWall(0, wallH * 0.5, -d * 0.5, w, wallH, 0.18);
  // West wall (-X) with window opening (center z=0)
  addWall(-w * 0.5, wallH * 0.5, -1.75, 0.18, wallH, 1.9);
  addWall(-w * 0.5, wallH * 0.5, 1.75, 0.18, wallH, 1.9);
  addWall(-w * 0.5, 0.52, 0, 0.18, 1.04, 1.6);
  addWall(-w * 0.5, 2.62, 0, 0.18, 0.86, 1.6);
  // East wall (+X) with window opening (center z=0)
  addWall(w * 0.5, wallH * 0.5, -1.75, 0.18, wallH, 1.9);
  addWall(w * 0.5, wallH * 0.5, 1.75, 0.18, wallH, 1.9);
  addWall(w * 0.5, 0.52, 0, 0.18, 1.04, 1.6);
  addWall(w * 0.5, 2.62, 0, 0.18, 0.86, 1.6);
  // Front wall (+Z) flanking 1.15m x 2.18m doorway at x=0
  addWall(-2.08, wallH * 0.5, d * 0.5, 3.04, wallH, 0.18);
  addWall(2.08, wallH * 0.5, d * 0.5, 3.04, wallH, 0.18);
  addWall(0, 2.62, d * 0.5, 1.16, 0.88, 0.18);

  // Corner timber trims
  [
    [-w * 0.5, -d * 0.5], [w * 0.5, -d * 0.5],
    [-w * 0.5, d * 0.5], [w * 0.5, d * 0.5],
  ].forEach(([tx, tz]) => {
    const trim = new THREE.Mesh(trG(new THREE.BoxGeometry(0.24, wallH + 0.08, 0.24)), darkBeamMat);
    trim.position.set(tx, wallH * 0.5, tz);
    group.add(trim);
  });

  // Gable roof slopes + porch overhang
  const slopeGeo = trG(new THREE.BoxGeometry(w + 1.2, 0.18, 4.15));
  const roofBack = new THREE.Mesh(slopeGeo, roofMat);
  roofBack.position.set(0, 3.72, -1.62);
  roofBack.rotation.x = 0.44;
  roofBack.castShadow = !isLowQuality;
  const roofFront = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 1.2, 0.18, 5.2)), roofMat);
  roofFront.position.set(0, 3.45, 2.02);
  roofFront.rotation.x = -0.40;
  roofFront.castShadow = !isLowQuality;
  const ridgeBeam = new THREE.Mesh(trG(new THREE.BoxGeometry(w + 1.3, 0.22, 0.22)), darkBeamMat);
  ridgeBeam.position.set(0, 4.55, 0);
  // Gable triangular end walls
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-d * 0.5, 0);
  gableShape.lineTo(0, 1.5);
  gableShape.lineTo(d * 0.5, 0);
  gableShape.closePath();
  const gableGeo = trG(new THREE.ShapeGeometry(gableShape));
  const gableW = new THREE.Mesh(gableGeo, woodMat);
  gableW.rotation.y = Math.PI * 0.5;
  gableW.position.set(-w * 0.5, wallH, 0);
  const gableE = new THREE.Mesh(gableGeo, woodMat);
  gableE.rotation.y = -Math.PI * 0.5;
  gableE.position.set(w * 0.5, wallH, 0);
  group.add(roofBack, roofFront, ridgeBeam, gableW, gableE);

  // Stone chimney on east gable
  const chimney = new THREE.Mesh(trG(new THREE.BoxGeometry(0.95, 5.4, 0.95)), stoneMat);
  chimney.position.set(w * 0.5 + 0.15, 2.6, -1.1);
  chimney.castShadow = !isLowQuality;
  group.add(chimney);

  // Window mullions + billowing sheer vertex-animated curtains!
  const curtainMat = trM(new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: { uTime: shared.uTime },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float free = (1.0 - uv.y);
        p.z += sin(uTime * 1.45 + uv.x * 5.0 + uv.y * 2.0) * 0.12 * free * free;
        p.x += cos(uTime * 1.1 + uv.y * 3.0) * 0.04 * free;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        float weave = 0.9 + 0.1 * sin(vUv.x * 75.0) * sin(vUv.y * 65.0);
        vec3 col = vec3(0.95, 0.90, 0.80) * weave;
        gl_FragColor = vec4(col, 0.68);
      }
    `,
  }));
  [-1, 1].forEach((side) => {
    const wx = side * (w * 0.5);
    const pane = new THREE.Mesh(trG(new THREE.PlaneGeometry(1.55, 1.15)), glassMat);
    pane.rotation.y = Math.PI * 0.5;
    pane.position.set(wx, 1.62, 0);
    group.add(pane);
    const mullionV = new THREE.Mesh(trG(new THREE.BoxGeometry(0.06, 1.2, 0.06)), darkBeamMat);
    mullionV.position.set(wx, 1.62, 0);
    const mullionH = new THREE.Mesh(trG(new THREE.BoxGeometry(0.06, 0.06, 1.6)), darkBeamMat);
    mullionH.position.set(wx, 1.62, 0);
    group.add(mullionV, mullionH);

    // Sheer curtain hanging on inner window frame
    const curtainGeo = trG(new THREE.PlaneGeometry(0.76, 1.38, 10, 14));
    const curtain = new THREE.Mesh(curtainGeo, curtainMat);
    curtain.rotation.y = side * -Math.PI * 0.5;
    curtain.position.set(wx - side * 0.16, 1.62, -0.34);
    const curtain2 = curtain.clone();
    curtain2.position.z = 0.34;
    group.add(curtain, curtain2);
  });

  // Hinged interactive paneled wooden door + warm door casing & small paned window
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.56, 0.06, d * 0.5);
  const doorPanel = new THREE.Mesh(trG(new THREE.BoxGeometry(1.12, 2.14, 0.08)), trM(new THREE.MeshStandardMaterial({ color: 0x7a5436, roughness: 0.84 })));
  doorPanel.position.set(0.56, 1.07, 0);
  doorPanel.castShadow = !isLowQuality;
  // Recessed panels + brass knob + warm amber paned window with wooden cross-mullions
  const lowerTrim = new THREE.Mesh(trG(new THREE.BoxGeometry(0.84, 0.72, 0.025)), darkBeamMat);
  lowerTrim.position.set(0.56, 0.56, 0.046);
  const warmPaneMat = trM(new THREE.MeshStandardMaterial({ color: 0xc89a5b, emissive: 0xa86722, emissiveIntensity: 0.24, roughness: 0.52 }));
  const doorWin = new THREE.Mesh(trG(new THREE.PlaneGeometry(0.56, 0.54)), warmPaneMat);
  doorWin.position.set(0.56, 1.56, 0.048);
  const doorMulV = new THREE.Mesh(trG(new THREE.BoxGeometry(0.036, 0.56, 0.024)), darkBeamMat);
  doorMulV.position.set(0.56, 1.56, 0.054);
  const doorMulH = new THREE.Mesh(trG(new THREE.BoxGeometry(0.58, 0.036, 0.024)), darkBeamMat);
  doorMulH.position.set(0.56, 1.56, 0.054);
  const knob = new THREE.Mesh(trG(new THREE.SphereGeometry(0.045, 10, 10)), brassMat);
  knob.position.set(0.96, 1.02, 0.08);
  const knobIn = knob.clone();
  knobIn.position.z = -0.08;
  doorPivot.add(doorPanel, lowerTrim, doorWin, doorMulV, doorMulH, knob, knobIn);
  group.add(doorPivot);

  // Door frame casing
  [-0.6, 0.6].forEach((fx) => {
    const j = new THREE.Mesh(trG(new THREE.BoxGeometry(0.11, 2.26, 0.24)), darkBeamMat);
    j.position.set(fx, 1.15, d * 0.5 + 0.02);
    group.add(j);
  });
  const dHead = new THREE.Mesh(trG(new THREE.BoxGeometry(1.36, 0.14, 0.26)), darkBeamMat);
  dHead.position.set(0, 2.26, d * 0.5 + 0.03);
  group.add(dHead);

  // Two cozy glowing front windows + flower planter boxes flanking the door!
  const planterMat = trM(new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.9 }));
  const boxYellow = trM(new THREE.MeshStandardMaterial({ color: 0xe6be44, roughness: 0.55 }));
  const boxPeach = trM(new THREE.MeshStandardMaterial({ color: 0xd98064, roughness: 0.55 }));
  const boxStem = trM(new THREE.MeshStandardMaterial({ color: 0x3b5224, roughness: 0.8 }));
  [-2.05, 2.05].forEach((fx) => {
    const wf = new THREE.Mesh(trG(new THREE.BoxGeometry(1.24, 1.08, 0.08)), darkBeamMat);
    wf.position.set(fx, 1.62, d * 0.5 + 0.09);
    const wp = new THREE.Mesh(trG(new THREE.PlaneGeometry(1.06, 0.90)), warmPaneMat);
    wp.position.set(fx, 1.62, d * 0.5 + 0.135);
    const mv = new THREE.Mesh(trG(new THREE.BoxGeometry(0.045, 0.96, 0.04)), darkBeamMat);
    mv.position.set(fx, 1.62, d * 0.5 + 0.14);
    const mh = new THREE.Mesh(trG(new THREE.BoxGeometry(1.12, 0.045, 0.04)), darkBeamMat);
    mh.position.set(fx, 1.62, d * 0.5 + 0.14);
    const box = new THREE.Mesh(trG(new THREE.BoxGeometry(1.22, 0.2, 0.26)), planterMat);
    box.position.set(fx, 1.02, d * 0.5 + 0.22);
    group.add(wf, wp, mv, mh, box);
    for (let k = -2; k <= 2; k++) {
      const st = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.008, 0.01, 0.24, 5)), boxStem);
      st.position.set(fx + k * 0.2, 1.2, d * 0.5 + 0.24);
      const bl = new THREE.Mesh(trG(new THREE.SphereGeometry(0.036, 7, 7)), k % 2 === 0 ? boxYellow : boxPeach);
      bl.scale.set(0.85, 1.2, 0.85);
      bl.position.set(fx + k * 0.2, 1.33, d * 0.5 + 0.24);
      group.add(st, bl);
    }
  });

  // Warm inviting brass porch lantern hanging beside the door casting cozy amber light!
  const lanternBulb = new THREE.Mesh(trG(new THREE.SphereGeometry(0.09, 10, 10)), warmPaneMat);
  lanternBulb.position.set(0.95, 2.08, d * 0.5 + 0.34);
  const lanternCap = new THREE.Mesh(trG(new THREE.ConeGeometry(0.14, 0.12, 6)), darkBeamMat);
  lanternCap.position.set(0.95, 2.18, d * 0.5 + 0.34);
  const porchLight = new THREE.PointLight(0xffbe6b, 3.2, 11.5, 1.7);
  porchLight.position.set(0.55, 2.15, d * 0.5 + 1.15);
  group.add(lanternBulb, lanternCap, porchLight);

  // Interior warm amber sunlit lantern fill so cottage interior reads warmly & nostalgically
  const warmLight = new THREE.PointLight(0xffcb82, 5.2, 10.5, 1.6);
  warmLight.position.set(0, 2.25, -0.4);
  group.add(warmLight);

  // Worn wooden desk against north back wall + open diary + brass reading lamp!
  const deskGroup = new THREE.Group();
  deskGroup.position.set(-1.35, 0.06, -1.9);
  const deskTop = new THREE.Mesh(trG(new THREE.BoxGeometry(1.85, 0.06, 0.85)), woodMat);
  deskTop.position.set(0, 0.78, 0);
  deskTop.castShadow = true;
  deskGroup.add(deskTop);
  [[-0.82, -0.34], [0.82, -0.34], [-0.82, 0.34], [0.82, 0.34]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(trG(new THREE.BoxGeometry(0.07, 0.76, 0.07)), darkBeamMat);
    leg.position.set(lx, 0.38, lz);
    deskGroup.add(leg);
  });
  // Open nostalgic diary on desk
  const diaryCover = new THREE.Mesh(trG(new THREE.BoxGeometry(0.46, 0.025, 0.32)), trM(new THREE.MeshStandardMaterial({ color: 0x5c3626, roughness: 0.9 })));
  diaryCover.position.set(-0.2, 0.825, 0.05);
  const diaryPages = new THREE.Mesh(trG(new THREE.BoxGeometry(0.42, 0.022, 0.28)), paperMat);
  diaryPages.position.set(-0.2, 0.842, 0.05);
  deskGroup.add(diaryCover, diaryPages);

  // Vintage wooden chair tucked slightly out from desk
  const seat = new THREE.Mesh(trG(new THREE.BoxGeometry(0.48, 0.05, 0.46)), darkBeamMat);
  seat.position.set(-0.2, 0.46, 0.72);
  const back = new THREE.Mesh(trG(new THREE.BoxGeometry(0.48, 0.56, 0.05)), darkBeamMat);
  back.position.set(-0.2, 0.75, 0.92);
  deskGroup.add(seat, back);
  [[-0.2, 0.52], [0.2, 0.52], [-0.2, 0.92], [0.2, 0.92]].forEach(([lx, lz]) => {
    const l = new THREE.Mesh(trG(new THREE.BoxGeometry(0.05, 0.46, 0.05)), darkBeamMat);
    l.position.set(-0.2 + lx, 0.23, lz);
    deskGroup.add(l);
  });
  group.add(deskGroup);

  // Side table + vintage interactive record player!
  const sideTable = new THREE.Group();
  sideTable.position.set(1.85, 0.06, -1.85);
  const stTop = new THREE.Mesh(trG(new THREE.BoxGeometry(1.15, 0.06, 0.72)), woodMat);
  stTop.position.set(0, 0.74, 0);
  sideTable.add(stTop);
  [[-0.48, -0.28], [0.48, -0.28], [-0.48, 0.28], [0.48, 0.28]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(trG(new THREE.BoxGeometry(0.06, 0.72, 0.06)), darkBeamMat);
    leg.position.set(lx, 0.36, lz);
    sideTable.add(leg);
  });
  // Record player plinth + spinning vinyl + brass tonearm
  const plinth = new THREE.Mesh(trG(new THREE.BoxGeometry(0.48, 0.09, 0.42)), darkBeamMat);
  plinth.position.set(0, 0.815, 0);
  const vinylDisc = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.165, 0.165, 0.008, 32)), vinylMat);
  vinylDisc.position.set(-0.02, 0.866, 0);
  const label = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.052, 0.052, 0.011, 20)), trM(new THREE.MeshStandardMaterial({ color: 0xc26e44, roughness: 0.5 })));
  label.position.y = 0.001;
  vinylDisc.add(label);
  const toneArmPivot = new THREE.Group();
  toneArmPivot.position.set(0.18, 0.89, -0.14);
  const arm = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.006, 0.006, 0.24, 6)), brassMat);
  arm.rotation.x = Math.PI * 0.5;
  arm.position.set(0, 0, 0.11);
  toneArmPivot.add(arm);
  sideTable.add(plinth, vinylDisc, toneArmPivot);
  group.add(sideTable);

  // Framed vintage photographs on back wall
  for (let i = 0; i < 2; i++) {
    const pt = makeVintagePhotoTex(i);
    texs.push(pt);
    const frame = new THREE.Mesh(trG(new THREE.BoxGeometry(0.76, 0.58, 0.04)), darkBeamMat);
    frame.position.set(-1.8 + i * 1.1, 1.78, -d * 0.5 + 0.12);
    const img = new THREE.Mesh(trG(new THREE.PlaneGeometry(0.64, 0.46)), trM(new THREE.MeshBasicMaterial({ map: pt })));
    img.position.set(-1.8 + i * 1.1, 1.78, -d * 0.5 + 0.145);
    group.add(frame, img);
  }

  // Ticking vintage wall clock with painted roman ticks, hands & brass pendulum!
  const clockCanvas = document.createElement('canvas');
  clockCanvas.width = clockCanvas.height = 256;
  const cctx = clockCanvas.getContext('2d')!;
  cctx.fillStyle = '#efe4c8'; cctx.beginPath(); cctx.arc(128, 128, 124, 0, Math.PI * 2); cctx.fill();
  cctx.strokeStyle = '#3b2e22'; cctx.lineWidth = 6; cctx.stroke();
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI * 0.5;
    cctx.beginPath();
    cctx.moveTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90);
    cctx.lineTo(128 + Math.cos(a) * (h % 3 === 0 ? 112 : 104), 128 + Math.sin(a) * (h % 3 === 0 ? 112 : 104));
    cctx.lineWidth = h % 3 === 0 ? 6 : 3;
    cctx.stroke();
  }
  const clockTex = new THREE.CanvasTexture(clockCanvas);
  clockTex.colorSpace = THREE.SRGBColorSpace;
  texs.push(clockTex);

  const clockFrame = new THREE.Mesh(trG(new THREE.BoxGeometry(0.46, 0.88, 0.14)), darkBeamMat);
  clockFrame.position.set(1.65, 1.72, -d * 0.5 + 0.16);
  const clockFace = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 28)), trM(new THREE.MeshBasicMaterial({ map: clockTex })));
  clockFace.rotation.x = Math.PI * 0.5;
  clockFace.position.set(1.65, 1.94, -d * 0.5 + 0.23);
  const handMin = new THREE.Mesh(trG(new THREE.BoxGeometry(0.012, 0.12, 0.01)), trM(new THREE.MeshBasicMaterial({ color: 0x1b1815 })));
  handMin.position.set(1.65, 1.98, -d * 0.5 + 0.245);
  const handHr = new THREE.Mesh(trG(new THREE.BoxGeometry(0.016, 0.08, 0.01)), trM(new THREE.MeshBasicMaterial({ color: 0x1b1815 })));
  handHr.position.set(1.68, 1.94, -d * 0.5 + 0.246);
  handHr.rotation.z = -1.2;
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(1.65, 1.76, -d * 0.5 + 0.23);
  const rod = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.006, 0.006, 0.34, 6)), brassMat);
  rod.position.y = -0.17;
  const bob = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.048, 0.048, 0.02, 16)), brassMat);
  bob.rotation.x = Math.PI * 0.5;
  bob.position.y = -0.34;
  pendulumPivot.add(rod, bob);
  group.add(clockFrame, clockFace, handMin, handHr, pendulumPivot);

  // Subtle perimeter wall colliders so player walks cleanly through doorway (NOT through walls!)
  const wallBoxColliders = [
    { x: cx - 2.3, z: cz + d * 0.5, r: 1.05 },
    { x: cx + 2.3, z: cz + d * 0.5, r: 1.05 },
    { x: cx - w * 0.5, z: cz - 1.5, r: 0.75 },
    { x: cx - w * 0.5, z: cz + 1.5, r: 0.75 },
    { x: cx + w * 0.5, z: cz - 1.5, r: 0.75 },
    { x: cx + w * 0.5, z: cz + 1.5, r: 0.75 },
    { x: cx - 2.2, z: cz - d * 0.5, r: 0.85 },
    { x: cx, z: cz - d * 0.5, r: 0.85 },
    { x: cx + 2.2, z: cz - d * 0.5, r: 0.85 },
  ];
  wallBoxColliders.forEach((wc) => {
    colliders.push({ x: wc.x, z: wc.z, radius: wc.r, minY: floorY - 0.5, maxY: floorY + 3.5 });
  });

  let doorOpen = false;
  let doorAngle = 0;
  let recordPlaying = false;

  const doorPos = new THREE.Vector3(cx, floorY + 1.15, cz + d * 0.5 + 0.5);
  const diaryPos = new THREE.Vector3(cx - 1.55, floorY + 0.9, cz - 1.85);
  const recordPos = new THREE.Vector3(cx + 1.85, floorY + 0.95, cz - 1.85);

  const isInside = (p: THREE.Vector3) =>
    Math.abs(p.x - cx) < w * 0.5 - 0.25 && Math.abs(p.z - cz) < d * 0.5 - 0.25 && Math.abs(p.y - floorY) < 2.2;

  const update = (t: number, dt: number) => {
    const targetAng = doorOpen ? -1.48 : 0.0;
    doorAngle += (targetAng - doorAngle) * Math.min(1, dt * 4.5);
    doorPivot.rotation.y = doorAngle;

    pendulumPivot.rotation.z = Math.sin(t * Math.PI) * 0.19;
    handMin.rotation.z = -t * 0.03;

    const targetArm = recordPlaying ? 0.42 : 0.0;
    toneArmPivot.rotation.y += (targetArm - toneArmPivot.rotation.y) * Math.min(1, dt * 4.0);
    if (recordPlaying) {
      vinylDisc.rotation.y += dt * 3.4;
    }
  };

  return {
    group,
    doorPos,
    diaryPos,
    recordPos,
    isDoorOpen: () => doorOpen,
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
    colliders,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      texs.forEach((tx) => tx.dispose());
    },
  };
}
