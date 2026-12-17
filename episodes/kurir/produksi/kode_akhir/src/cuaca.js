import * as THREE from 'three';
import { scene, camera, renderer, matahari, cahayaLangit, aturMatahari } from './dunia.js';
import { lampuJalan, bahanJendela, bahanAspal } from './kota.js';

export const cuaca = { malam: 0, targetMalam: 0, hujan: false, mu: 0.85 };
addEventListener('keydown', (e) => {
  if (e.code === 'KeyN') cuaca.targetMalam = cuaca.targetMalam ? 0 : 1;
  if (e.code === 'KeyH') cuaca.hujan = !cuaca.hujan;
});

let genangan, hujan, tetes, langitMalam;
const N = 3000;

export function pasangCuaca() {
  // Langit malam: kubah biru tua di dalam langit senja, makin pekat saat malam tiba
  const k = document.createElement('canvas');
  k.width = 2; k.height = 256;
  const gk = k.getContext('2d'), lg = gk.createLinearGradient(0, 0, 0, 256);
  lg.addColorStop(0, '#060b1c');
  lg.addColorStop(0.45, '#16224a');
  lg.addColorStop(0.5, '#3a3350');
  lg.addColorStop(1, '#100c14');
  gk.fillStyle = lg;
  gk.fillRect(0, 0, 2, 256);
  const tk = new THREE.CanvasTexture(k);
  tk.colorSpace = THREE.SRGBColorSpace;
  langitMalam = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16),
    new THREE.MeshBasicMaterial({ map: tk, side: THREE.BackSide, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  scene.add(langitMalam);

  // Genangan cahaya di bawah lampu jalan: lingkaran bergradasi yang dijumlahkan ke warna aspal
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d'), rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, '#fff');
  rg.addColorStop(1, '#000');
  g.fillStyle = rg;
  g.fillRect(0, 0, 128, 128);
  genangan = new THREE.InstancedMesh(new THREE.CircleGeometry(7, 32),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c), color: 0xffb860, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }), lampuJalan.length);
  const m4 = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
  lampuJalan.forEach((l, k) => {
    m4.setPosition(l.x + l.ax * 2.5, 0.17, l.z + l.az * 2.5);
    genangan.setMatrixAt(k, m4);
  });
  scene.add(genangan);

  // Hujan: 3.000 garis pendek yang jatuh di sekitar kamera
  tetes = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - 0.5) * 50, y = Math.random() * 20, z = (Math.random() - 0.5) * 50;
    tetes.set([x, y, z, x, y - 0.5, z], i * 6);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(tetes, 3));
  hujan = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xaabbcc, transparent: true, opacity: 0.5 }));
  hujan.frustumCulled = false;
  hujan.visible = false;
  scene.add(hujan);
}

const senja = new THREE.Color(0xc89880), gelap = new THREE.Color(0x141c33);
let malamLalu = -1;

export function langkahCuaca(dt, lampuMotor) {
  // Senja ke malam pelan-pelan, sekitar 4 detik
  const beda = cuaca.targetMalam - cuaca.malam;
  cuaca.malam += Math.sign(beda) * Math.min(Math.abs(beda), dt / 4);
  const m = cuaca.malam;
  // Warna langit ikut berubah tiap frame (murah); potret pantulannya hanya
  // diambil ulang di awal, tengah, dan akhir peralihan (mahal)
  const potret = m !== malamLalu && (m === 0 || m === 1 || (m - 0.5) * (malamLalu - 0.5) <= 0);
  if (m !== malamLalu) aturMatahari(6 - 9 * m, potret);
  malamLalu = m;
  langitMalam.material.opacity = m;
  langitMalam.position.copy(camera.position);
  matahari.intensity = 3 * (1 - m);
  cahayaLangit.intensity = 0.8 - 0.35 * m;
  scene.fog.color.copy(senja).lerp(gelap, m);
  renderer.toneMappingExposure = 0.55 + 0.25 * m;
  for (const b of bahanJendela) b.emissiveIntensity = 1.2 * m;
  genangan.material.opacity = 0.6 * m;
  lampuMotor.intensity = 80 * m;

  // Hujan: aspal basah lebih licin dan lebih mengilap
  cuaca.mu = cuaca.hujan ? 0.55 : 0.85;
  bahanAspal.roughness = cuaca.hujan ? 0.3 : 1;
  bahanAspal.color.setHex(cuaca.hujan ? 0x6a6a6a : 0x9a9a9a);
  hujan.visible = cuaca.hujan;
  if (!cuaca.hujan) return;
  hujan.position.set(camera.position.x, 0, camera.position.z);
  for (let i = 0; i < N; i++) {
    let y = tetes[i * 6 + 1] - 22 * dt;
    if (y < 0) y += 20;
    tetes[i * 6 + 1] = y;
    tetes[i * 6 + 4] = y - 0.5;
  }
  hujan.geometry.attributes.position.needsUpdate = true;
}
