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

function rumahTeks(malam) {
  return kanvas(256, 256, (g) => {
    g.fillStyle = malam ? '#000' : '#fff';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = malam ? '#ffd9a0' : '#3a4652';
    g.fillRect(30, 110, 60, 60);
    g.fillRect(166, 110, 60, 60);
    g.fillStyle = malam ? '#000' : '#6b4a2e';
    g.fillRect(104, 120, 48, 136);
  });
}

function papanNama(nama, warna) {
  return kanvas(512, 96, (g) => {
    g.fillStyle = warna;
    g.fillRect(0, 0, 512, 96);
    g.fillStyle = '#fff';
    g.font = 'bold 46px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(nama, 256, 50);
  });
}

const NAMA_TOKO = [
  ['Martabak Bang Udin', '#b3261e'], ['Toko Telur Makmur', '#d08a12'],
  ['Kedai Kopi Senja', '#4a2c1a'], ['Fotokopi Jaya', '#1f5fa8'],
  ['Warung Bu Sri', '#2e7d32'], ['Toko Roti Melati', '#a0527a'],
  ['Nasi Goreng Mas Yanto', '#c2410c'],
];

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

// Titik berhenti di depan bangunan: di tepi jalan, setelah trotoar
function titikDepan(u) {
  return [u.x + u.arah[0] * (u.w / 2 + SW + 1.3), u.z + u.arah[1] * (u.d / 2 + SW + 1.3)];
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

function isiRumah(daftar) {
  const bahan = new THREE.MeshStandardMaterial({
    map: rumahTeks(false), emissiveMap: rumahTeks(true),
    emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.9,
  });
  bahanJendela.push(bahan);
  const genteng = new THREE.MeshStandardMaterial({ color: 0xa0442a, roughness: 0.8 });
  const limas = new THREE.ConeGeometry(0.75, 1, 4);
  limas.rotateY(Math.PI / 4);
  const badan = new THREE.InstancedMesh(kotak, [bahan, bahan, genteng, genteng, bahan, bahan], daftar.length);
  const atap = new THREE.InstancedMesh(limas, genteng, daftar.length);
  const nomor = {};
  daftar.forEach((u, k) => {
    badan.setMatrixAt(k, m4.compose(pos(u.x, 2, u.z), q0, pos(u.w - 0.4, 4, u.d - 0.4)));
    badan.setColorAt(k, warna.setHex(WARNA_CAT[(k * 3) % WARNA_CAT.length]));
    atap.setMatrixAt(k, m4.compose(pos(u.x, 5.2, u.z), q0, pos(u.w, 2.4, u.d)));
    nomor[u.jalan] = (nomor[u.jalan] || 0) + 1;
    rumah.push({ nama: `${u.jalan} No. ${nomor[u.jalan]}`, titik: titikDepan(u) });
  });
  scene.add(badan, atap);
}

// Tujuh toko pesanan, masing-masing dengan papan nama dan kanopi
function pasangToko(daftar) {
  const pilihan = daftar.filter((u, k) => k % 9 === 4).slice(0, NAMA_TOKO.length);
  pilihan.forEach((u, k) => {
    const [nama, cat] = NAMA_TOKO[k];
    const putar = Math.atan2(u.arah[0], u.arah[1]);
    const depanX = u.x + u.arah[0] * u.w / 2, depanZ = u.z + u.arah[1] * u.d / 2;
    const papan = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.3),
      new THREE.MeshBasicMaterial({ map: papanNama(nama, cat) }));
    papan.position.set(depanX + u.arah[0] * 0.06, 4.1, depanZ + u.arah[1] * 0.06);
    papan.rotation.y = putar;
    const kanopi = new THREE.Mesh(new THREE.BoxGeometry(8, 0.15, 1.6),
      new THREE.MeshStandardMaterial({ color: cat }));
    kanopi.position.set(depanX + u.arah[0] * 0.8, 3.2, depanZ + u.arah[1] * 0.8);
    kanopi.rotation.y = putar;
    scene.add(papan, kanopi);
    toko.push({ nama, titik: titikDepan(u), jalan: u.jalan });
  });
}

function pasangLampu() {
  for (let j = 0; j <= NB; j++) {
    for (let s = 18; s < LUAS; s += 35) {
      for (const sisi of [-1, 1]) {
        const tepi = j * P + sisi * (RW + 0.5);
        if (tepi > 0 && tepi < LUAS) {
          lampuJalan.push({ x: s, z: tepi, ax: 0, az: -sisi });
          lampuJalan.push({ x: tepi, z: s, ax: -sisi, az: 0 });
        }
      }
    }
  }
  const batang = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.11, 6.5),
    new THREE.MeshStandardMaterial({ color: 0x55595e, metalness: 0.6, roughness: 0.4 }), lampuJalan.length);
  const kepala = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.14, 0.6),
    new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xffe2b0, emissiveIntensity: 0 }), lampuJalan.length);
  bahanJendela.push(kepala.material);
  lampuJalan.forEach((l, k) => {
    batang.setMatrixAt(k, m4.compose(pos(l.x, 3.25, l.z), q0, pos(1, 1, 1)));
    kepala.setMatrixAt(k, m4.compose(pos(l.x + l.ax * 1.2, 6.5, l.z + l.az * 1.2), q0, pos(1, 1, 1)));
    tiang.push({ x: l.x, z: l.z, r: 0.15 });
  });
  scene.add(batang, kepala);
}

function pasangPolisiTidur() {
  const garis = kanvas(64, 256, (g) => {
    for (let y = 0; y < 256; y += 32) {
      g.fillStyle = (y / 32) % 2 ? '#111' : '#f2c21b';
      g.fillRect(0, y, 64, 32);
    }
  });
  const bahan = new THREE.MeshStandardMaterial({ map: garis, roughness: 0.7 });
  for (let k = 1; k < NB; k++) {
    for (const s of [35, 175]) {
      polisiTidur.push({ x: s, z: k * P, sumbu: 'x' });
      polisiTidur.push({ x: k * P, z: s + 70, sumbu: 'z' });
    }
  }
  for (const p of polisiTidur) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 2 * RW), bahan);
    b.position.set(p.x, 0.04, p.z);
    if (p.sumbu === 'z') b.rotation.y = Math.PI / 2;
    scene.add(b);
  }
}

export function bangunKota() {
  const tanah = new THREE.Mesh(new THREE.PlaneGeometry(LUAS + 400, LUAS + 400), bahanAspal);
  tanah.rotation.x = -Math.PI / 2;
  tanah.position.set(LUAS / 2, 0, LUAS / 2);
  scene.add(tanah);
  const ruko = [[], [], []], deretRumah = [];
  for (let i = 0; i < NB; i++) {
    for (let j = 0; j < NB; j++) {
      const trotoar = new THREE.Mesh(new THREE.BoxGeometry(P - 2 * RW, 0.15, P - 2 * RW), bahanTrotoar);
      trotoar.position.set(i * P + P / 2, 0.075, j * P + P / 2);
      scene.add(trotoar);
      for (const u of petakBlok(i, j)) {
        if ((i + j) % 2 === 0) deretRumah.push(u);
        else ruko[Math.floor(rnd() * 3)].push(u);
      }
    }
  }
  ruko.forEach((daftar, varian) => isiRuko(daftar, varian));
  isiRumah(deretRumah);
  pasangToko(ruko.flat());
  pasangLampu();
  pasangPolisiTidur();
}

// Tinggi permukaan di titik (x, z): trotoar 15 cm, polisi tidur 8 cm
export function tinggiTanah(x, z) {
  let h = 0;
  const bx = x - Math.floor(x / P) * P, bz = z - Math.floor(z / P) * P;
  const diKota = x > 0 && x < LUAS && z > 0 && z < LUAS;
  if (diKota && bx > RW && bx < P - RW && bz > RW && bz < P - RW) h = 0.15;
  for (const p of polisiTidur) {
    const maju = p.sumbu === 'x' ? x - p.x : z - p.z;
    const samping = p.sumbu === 'x' ? z - p.z : x - p.x;
    if (Math.abs(maju) < 0.3 && Math.abs(samping) < RW) {
      h = Math.max(h, 0.08 * Math.cos((maju / 0.3) * Math.PI / 2) ** 2);
    }
  }
  return h;
}
