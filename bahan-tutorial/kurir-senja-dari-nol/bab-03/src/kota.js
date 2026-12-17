import * as THREE from 'three';
import { scene } from './dunia.js';

// Ukuran kota (meter): jarak antarjalan P, setengah lebar jalan RW, lebar trotoar SW
export const P = 70, RW = 5, SW = 3, NB = 4, LUAS = NB * P;
export const JALAN_X = ['Jl. Melati', 'Jl. Kenanga', 'Jl. Cempaka', 'Jl. Anggrek', 'Jl. Dahlia'];
export const JALAN_Z = ['Jl. Mawar', 'Jl. Teratai', 'Jl. Kamboja', 'Jl. Asoka', 'Jl. Seruni'];
export const dinding = [];
export const tiang = [];
export const toko = [];
export const rumah = [];
export const lampuJalan = [];
export const polisiTidur = [];
export const bahanJendela = [];

// Angka acak yang selalu sama untuk seed yang sama (mulberry32)
export function acak(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = acak(2026);

const pemuat = new THREE.TextureLoader();
export function tekstur(nama, ux, uy, warna = false) {
  const t = pemuat.load(`/tekstur/${nama}.jpg`);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(ux, uy);
  t.anisotropy = 8;
  if (warna) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const bahanAspal = new THREE.MeshStandardMaterial({
  map: tekstur('aspal_warna', 90, 90, true),
  normalMap: tekstur('aspal_normal', 90, 90),
  roughnessMap: tekstur('aspal_kasar', 90, 90),
  color: 0x9a9a9a,
});
const bahanTrotoar = new THREE.MeshStandardMaterial({
  map: tekstur('paving_warna', 18, 18, true),
  normalMap: tekstur('paving_normal', 18, 18),
  roughnessMap: tekstur('paving_kasar', 18, 18),
});

function kanvas(w, h, gambar) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  gambar(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Fasad ruko: siang (map) dan jendela menyala (emissiveMap)
function fasad(varian, malam) {
  return kanvas(256, 256, (g) => {
    g.fillStyle = malam ? '#000' : '#f2ede4';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3; i++) {
      const nyala = (i + varian) % 3 !== 0;
      g.fillStyle = malam ? (nyala ? '#ffd9a0' : '#000') : '#33404c';
      g.fillRect(24 + i * 76, 30, 56, 60);
    }
    g.fillStyle = malam ? '#8a5a2c' : (varian === 1 ? '#8a8f96' : '#2a2622');
    g.fillRect(16, 140, 224, 116);
    if (!malam) {
      g.fillStyle = '#0003';
      for (let y = 146; y < 256; y += 8) g.fillRect(16, y, 224, 2);
    }
  });
}

// Satu blok: deretan bangunan di keempat tepinya, menghadap jalan
function petakBlok(i, j) {
  const x0 = i * P + RW + SW, x1 = (i + 1) * P - RW - SW;
  const z0 = j * P + RW + SW, z1 = (j + 1) * P - RW - SW;
  const D = 12, daftar = [];
  for (let k = 0; k < 6; k++) {
    const x = x0 + 4.5 + k * 9;
    daftar.push({ x, z: z0 + D / 2, w: 9, d: D, arah: [0, -1], jalan: JALAN_X[j] });
    daftar.push({ x, z: z1 - D / 2, w: 9, d: D, arah: [0, 1], jalan: JALAN_X[j + 1] });
  }
  for (let k = 0; k < 3; k++) {
    const z = z0 + D + 5 + k * 10;
    daftar.push({ x: x0 + D / 2, z, w: D, d: 10, arah: [-1, 0], jalan: JALAN_Z[i] });
    daftar.push({ x: x1 - D / 2, z, w: D, d: 10, arah: [1, 0], jalan: JALAN_Z[i + 1] });
  }
  dinding.push({ x0, x1, z0, z1 });
  return daftar;
}

const kotak = new THREE.BoxGeometry(1, 1, 1);
const bahanAtap = new THREE.MeshStandardMaterial({ color: 0x4a4440, roughness: 0.9 });
const WARNA_CAT = [0xf3e6c8, 0xd9e4ea, 0xf0d2c0, 0xe2ead2, 0xeeeeee];
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), warna = new THREE.Color();
const pos = (x, y, z) => new THREE.Vector3(x, y, z);

// Ratusan ruko digambar dengan InstancedMesh: satu bentuk, satu draw call
function isiRuko(daftar, varian) {
  const bahan = new THREE.MeshStandardMaterial({
    map: fasad(varian, false), emissiveMap: fasad(varian, true),
    emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.85,
  });
  bahanJendela.push(bahan);
  const im = new THREE.InstancedMesh(kotak, [bahan, bahan, bahanAtap, bahanAtap, bahan, bahan], daftar.length);
  daftar.forEach((u, k) => {
    u.h = 7 + Math.floor(rnd() * 3) * 3;
    im.setMatrixAt(k, m4.compose(pos(u.x, u.h / 2, u.z), q0, pos(u.w, u.h, u.d)));
    im.setColorAt(k, warna.setHex(WARNA_CAT[k % WARNA_CAT.length]));
  });
  scene.add(im);
}

export function bangunKota() {
  const tanah = new THREE.Mesh(new THREE.PlaneGeometry(LUAS + 400, LUAS + 400), bahanAspal);
  tanah.rotation.x = -Math.PI / 2;
  tanah.position.set(LUAS / 2, 0, LUAS / 2);
  scene.add(tanah);
  const ruko = [[], [], []];
  for (let i = 0; i < NB; i++) {
    for (let j = 0; j < NB; j++) {
      const trotoar = new THREE.Mesh(new THREE.BoxGeometry(P - 2 * RW, 0.15, P - 2 * RW), bahanTrotoar);
      trotoar.position.set(i * P + P / 2, 0.075, j * P + P / 2);
      scene.add(trotoar);
      for (const u of petakBlok(i, j)) ruko[Math.floor(rnd() * 3)].push(u);
    }
  }
  ruko.forEach((daftar, varian) => isiRuko(daftar, varian));
}
