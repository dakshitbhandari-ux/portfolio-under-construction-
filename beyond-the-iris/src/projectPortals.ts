import * as THREE from 'three';
import { ARCHIVE_PORTAL_THEMES } from './constants';
import type { ArchiveThemeId, PortfolioProject } from './types';

/**
 * On-demand lazy themed 3D project universe rooms for The Archive's 4 portals:
 * - novawave: futuristic blue digital ocean city + holographic leaderboards
 * - kairo: emerald & gold Art Deco kingdom arches + golden trophy pedestal
 * - lowstack: ultraviolet crystal cavern + progression rings + collectibles
 * - clashframe: futuristic esports championship arena + orange/cyan spotlights + giant trophy
 * Each room is constructed only on entry and disposed cleanly on return!
 */

export interface ProjectUniverseHandle {
  scene: THREE.Scene;
  themeId: ArchiveThemeId;
  update: (t: number) => void;
  dispose: () => void;
}

export function createProjectUniverse(
  project: PortfolioProject,
  assetBase = './'
): ProjectUniverseHandle {
  const themeId: ArchiveThemeId =
    project.id === 'novawave' ||
    project.id === 'kairo' ||
    project.id === 'lowstack' ||
    project.id === 'clashframe'
      ? project.id
      : 'novawave';

  const cfg = ARCHIVE_PORTAL_THEMES[themeId];
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(cfg.bg);
  scene.fog = new THREE.FogExp2(cfg.fog, 0.018);

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const trG = <T extends THREE.BufferGeometry>(g: T): T => { geos.push(g); return g; };
  const trM = <T extends THREE.Material>(m: T): T => { mats.push(m); return m; };

  scene.add(new THREE.HemisphereLight(cfg.secondary, cfg.bg, 1.35));
  const key = new THREE.DirectionalLight('#F4F8FF', 1.8);
  key.position.set(12, 22, 16);
  scene.add(key);

  const accA = new THREE.PointLight(cfg.primary, 4.5, 42, 1.3);
  accA.position.set(-10, 6, -8);
  const accB = new THREE.PointLight(cfg.secondary, 4.2, 42, 1.3);
  accB.position.set(10, 6, -8);
  scene.add(accA, accB);

  // Reflective themed floor
  const floor = new THREE.Mesh(
    trG(new THREE.CircleGeometry(48, 64)),
    trM(new THREE.MeshStandardMaterial({ color: '#0B121D', roughness: 0.24, metalness: 0.65 }))
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  const floorRing = new THREE.Mesh(
    trG(new THREE.TorusGeometry(9.6, 0.08, 12, 72)),
    trM(new THREE.MeshBasicMaterial({ color: cfg.primary }))
  );
  floorRing.rotation.x = Math.PI / 2;
  floorRing.position.y = 0.05;
  scene.add(floorRing);

  // Central floating project showcase screen displaying real project thumbnail
  const frame = new THREE.Mesh(
    trG(new THREE.BoxGeometry(8.6, 5.2, 0.22)),
    trM(new THREE.MeshStandardMaterial({ color: '#141B26', roughness: 0.28, metalness: 0.85 }))
  );
  frame.position.set(0, 4.4, -10.5);
  scene.add(frame);

  const border = new THREE.Mesh(
    trG(new THREE.BoxGeometry(8.9, 5.5, 0.14)),
    trM(new THREE.MeshBasicMaterial({ color: cfg.primary, transparent: true, opacity: 0.65 }))
  );
  border.position.set(0, 4.4, -10.65);
  scene.add(border);

  const screenMat = trM(new THREE.MeshBasicMaterial({ color: '#121826' }));
  const imgUrl = project.desktopWebp || project.desktopFallback;
  if (imgUrl) {
    new THREE.TextureLoader().load(
      imgUrl.startsWith('http') ? imgUrl : `${assetBase}${imgUrl}`,
      (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        screenMat.map = t;
        screenMat.color.set('#FFFFFF');
        screenMat.needsUpdate = true;
        texs.push(t);
      },
      undefined,
      () => {}
    );
  }
  const screen = new THREE.Mesh(trG(new THREE.PlaneGeometry(8.2, 4.8)), screenMat);
  screen.position.set(0, 4.4, -10.36);
  scene.add(screen);

  const animated: THREE.Object3D[] = [];

  if (themeId === 'novawave') {
    // Digital blue city towers + rising energy streams + floating reward cubes
    const towerMat = trM(new THREE.MeshStandardMaterial({ color: '#0A1A36', emissive: '#103B8A', emissiveIntensity: 0.42, roughness: 0.3, metalness: 0.7 }));
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const dist = 16 + (i % 3) * 6;
      const h = 5 + (i % 5) * 4.2;
      const tw = new THREE.Mesh(trG(new THREE.BoxGeometry(1.9, h, 1.9)), towerMat);
      tw.position.set(Math.cos(a) * dist, h * 0.5, Math.sin(a) * dist - 6);
      scene.add(tw);
    }
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const idx = i % 3;
      const orb = new THREE.Mesh(
        trG(new THREE.OctahedronGeometry(0.55, 0)),
        trM(new THREE.MeshStandardMaterial({ color: '#60A5FA', emissive: '#2077F8', emissiveIntensity: 0.85, roughness: 0.2 }))
      );
      // Frame the left & right wings so the central NovaWave screen stays 100% unobstructed!
      orb.position.set(side * (6.2 + idx * 1.4), 2.1 + idx * 1.35, -7.8 - idx * 0.6);
      scene.add(orb);
      animated.push(orb);
    }
  } else if (themeId === 'kairo') {
    // Emerald & gold Art Deco arches + golden trophy monoliths
    const goldMat = trM(new THREE.MeshStandardMaterial({ color: '#EDCF77', emissive: '#624E1E', emissiveIntensity: 0.28, roughness: 0.24, metalness: 0.92 }));
    const emMat = trM(new THREE.MeshStandardMaterial({ color: '#082E24', emissive: '#0F6248', emissiveIntensity: 0.36, roughness: 0.38 }));
    for (let i = -2; i <= 2; i++) {
      const arch = new THREE.Mesh(trG(new THREE.TorusGeometry(6.8, 0.28, 12, 48, Math.PI)), goldMat);
      arch.position.set(i * 4.5, 0, -14 - Math.abs(i) * 2.5);
      scene.add(arch);
    }
    [-5.5, 5.5].forEach((tx) => {
      const ped = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.9, 1.2, 2.6, 8)), emMat);
      ped.position.set(tx, 1.3, -7.2);
      const cup = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.85, 0.3, 1.4, 16)), goldMat);
      cup.position.set(tx, 3.6, -7.2);
      scene.add(ped, cup);
      animated.push(cup);
    });
  } else if (themeId === 'lowstack') {
    // Ultraviolet crystal realm + orbiting progression rings
    const cMat = trM(new THREE.MeshPhysicalMaterial({ color: '#C4B5FD', emissive: '#7C3AED', emissiveIntensity: 0.65, roughness: 0.14, clearcoat: 1.0 }));
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const dist = 12 + (i % 3) * 4;
      const h = 2.6 + (i % 4) * 1.4;
      const shard = new THREE.Mesh(trG(new THREE.OctahedronGeometry(0.85, 0)), cMat);
      shard.scale.set(0.65, h * 0.55, 0.65);
      shard.position.set(Math.cos(a) * dist, 1.8 + (i % 3) * 1.6, Math.sin(a) * dist - 8);
      scene.add(shard);
      animated.push(shard);
    }
    const r1 = new THREE.Mesh(trG(new THREE.TorusGeometry(6.2, 0.08, 10, 64)), trM(new THREE.MeshBasicMaterial({ color: '#EC4899' })));
    r1.position.set(0, 4.4, -10.5);
    scene.add(r1);
    animated.push(r1);
  } else {
    // CLASHFRAME orange vs cyan esports championship arena + giant abstract trophy silhouette
    const orangeMat = trM(new THREE.MeshBasicMaterial({ color: '#FF5722' }));
    const cyanMat = trM(new THREE.MeshBasicMaterial({ color: '#00D9FF' }));
    const goldMat = trM(new THREE.MeshStandardMaterial({ color: '#FFD466', emissive: '#6E4C14', emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.94 }));
    [-1, 1].forEach((side) => {
      const beam = new THREE.Mesh(
        trG(new THREE.ConeGeometry(2.6, 20, 24, 1, true)),
        trM(new THREE.MeshBasicMaterial({ color: side < 0 ? '#FF5722' : '#00D9FF', transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }))
      );
      beam.position.set(side * 10.5, 10, -10);
      beam.rotation.z = side * 0.28;
      scene.add(beam);
      const pillar = new THREE.Mesh(trG(new THREE.BoxGeometry(0.32, 9, 0.32)), side < 0 ? orangeMat : cyanMat);
      pillar.position.set(side * 7.8, 4.5, -10.6);
      scene.add(pillar);
    });
    // Sculpted futuristic esports championship trophy placed cleanly BELOW central screen sightline
    const trophyGroup = new THREE.Group();
    trophyGroup.position.set(0, 0.05, -5.2);
    const baseStep = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.95, 1.15, 0.35, 16)), trM(new THREE.MeshStandardMaterial({ color: '#14171D', roughness: 0.3, metalness: 0.85 })));
    baseStep.position.y = 0.18;
    const stem = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.24, 0.42, 0.72, 16)), goldMat);
    stem.position.y = 0.7;
    const bowl = new THREE.Mesh(trG(new THREE.CylinderGeometry(0.84, 0.3, 0.92, 24)), goldMat);
    bowl.position.y = 1.45;
    const rim = new THREE.Mesh(trG(new THREE.TorusGeometry(0.84, 0.07, 10, 32)), goldMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 1.91;
    const handleL = new THREE.Mesh(trG(new THREE.TorusGeometry(0.42, 0.06, 8, 24, Math.PI * 1.15)), goldMat);
    handleL.position.set(-0.78, 1.5, 0); handleL.rotation.z = Math.PI * 0.44;
    const handleR = handleL.clone(); handleR.position.x = 0.78; handleR.rotation.z = -Math.PI * 0.44;
    const star = new THREE.Mesh(trG(new THREE.OctahedronGeometry(0.32, 0)), trM(new THREE.MeshBasicMaterial({ color: '#FFE6A3' })));
    star.position.y = 2.15;
    trophyGroup.add(baseStep, stem, bowl, rim, handleL, handleR, star);
    scene.add(trophyGroup);
    animated.push(trophyGroup);
  }

  // Soft ambient dust ring
  const dustCount = 180;
  const dp = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 4 + Math.random() * 24;
    dp[i * 3] = Math.cos(a) * r;
    dp[i * 3 + 1] = 0.5 + Math.random() * 12;
    dp[i * 3 + 2] = Math.sin(a) * r - 8;
  }
  const dGeo = trG(new THREE.BufferGeometry());
  dGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dGeo, trM(new THREE.PointsMaterial({ color: cfg.secondary, size: 0.16, transparent: true, opacity: 0.72, depthWrite: false, blending: THREE.AdditiveBlending })));
  scene.add(dust);

  const update = (t: number) => {
    dust.rotation.y = t * 0.04;
    animated.forEach((obj, i) => {
      obj.rotation.y = t * (0.45 + (i % 3) * 0.2);
      if (themeId !== 'kairo' && obj.position.y > 0.5) {
        obj.position.y += Math.sin(t * 1.4 + i) * 0.0025;
      }
    });
    floorRing.scale.setScalar(1 + Math.sin(t * 1.2) * 0.015);
  };

  const dispose = () => {
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    texs.forEach((t) => t.dispose());
  };

  return { scene, themeId, update, dispose };
}
