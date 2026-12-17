import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { scene } from './dunia.js';

// Tabung dari titik a ke titik b: dipakai untuk lengan dan kaki pengendara
function tabung(a, b, r, bahan) {
  const pa = new THREE.Vector3(...a), pb = new THREE.Vector3(...b);
  const panjang = pa.distanceTo(pb);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, panjang, 4, 8), bahan);
  mesh.position.copy(pa).add(pb).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pb.sub(pa).normalize());
  return mesh;
}

export function buatModelMotor() {
  const akar = new THREE.Group();
  const badan = new THREE.Group();
  akar.add(badan);
  scene.add(akar);

  // Mas Adit: jaket biru dongker, celana gelap
  const jaket = new THREE.MeshStandardMaterial({ color: 0x1d2a4a, roughness: 0.8 });
  const celana = new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.9 });
  const kulit = new THREE.MeshStandardMaterial({ color: 0xc08a64, roughness: 0.7 });
  badan.add(tabung([0, 0.98, 0.22], [0, 1.45, 0.08], 0.2, jaket));
  badan.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), kulit).translateY(1.68).translateZ(0.06));
  for (const s of [-1, 1]) {
    badan.add(tabung([s * 0.24, 1.42, 0.08], [s * 0.3, 1.02, -0.36], 0.07, jaket));
    badan.add(tabung([s * 0.14, 0.92, 0.22], [s * 0.2, 0.86, -0.18], 0.09, celana));
    badan.add(tabung([s * 0.2, 0.86, -0.18], [s * 0.22, 0.36, -0.12], 0.07, celana));
  }

  // Motor bebek dan helm putih dari film "Paket Terakhir Malam Ini" (glTF)
  const mdl = { akar, badan, rodaDepan: null, rodaBelakang: null };
  const pemuat = new GLTFLoader();
  pemuat.load('/model/motor_bebek.glb', (gltf) => {
    badan.add(gltf.scene);
    mdl.rodaDepan = gltf.scene.getObjectByName('Roda_Depan');
    mdl.rodaBelakang = gltf.scene.getObjectByName('Roda_Belakang');
  });
  pemuat.load('/model/helm.glb', (gltf) => {
    const helm = gltf.scene;
    const pusat = new THREE.Box3().setFromObject(helm).getCenter(new THREE.Vector3());
    helm.position.set(-pusat.x, 1.74 - pusat.y, 0.06 - pusat.z);
    badan.add(helm);
  });

  // Lampu depan motor, menyala saat malam
  mdl.lampu = new THREE.SpotLight(0xfff1d6, 0, 45, 0.55, 0.5, 1.2);
  mdl.lampu.position.set(0, 1.0, -0.9);
  mdl.lampu.target.position.set(0, -0.5, -14);
  badan.add(mdl.lampu, mdl.lampu.target);
  return mdl;
}

export function perbaruiModel(mdl, M, dt) {
  mdl.akar.position.set(M.x, M.y, M.z);
  mdl.akar.rotation.y = M.psi;
  mdl.badan.rotation.z = M.phi;
  const putar = (M.u * dt) / 0.29;
  if (mdl.rodaDepan) mdl.rodaDepan.rotation.x -= putar;
  if (mdl.rodaBelakang) mdl.rodaBelakang.rotation.x -= putar;
}
