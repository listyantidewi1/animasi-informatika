import * as THREE from 'three';
import { scene } from './dunia.js';
import { P, RW, NB, LUAS } from './kota.js';

// Lampu lalu lintas: siklus 22 detik (hijau 7, kuning 3, merah sisanya).
// Sumbu z bergeser setengah siklus, jadi ada 1 detik semua merah di setiap pergantian.
export function nyala(t, sumbu) {
  let c = t % 22;
  if (sumbu === 'z') c = (c + 11) % 22;
  return c < 7 ? 'g' : c < 10 ? 'y' : 'r';
}

const WARNA_LAMPU = { r: 0xff2a1a, y: 0xffb020, g: 0x30ff70 };
const bola = { x: {}, z: {} };
export const mobil = [];

function pasangLampuLaluLintas() {
  const titik = [];
  for (let i = 1; i < NB; i++) for (let j = 1; j < NB; j++) titik.push([i * P, j * P]);
  const tiangLampu = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.07, 3.6),
    new THREE.MeshStandardMaterial({ color: 0x333333 }), titik.length * 2);
  const bentuk = new THREE.SphereGeometry(0.16, 12, 8), m4 = new THREE.Matrix4();
  for (const sumbu of ['x', 'z']) {
    ['r', 'y', 'g'].forEach((w, n) => {
      const bahan = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: WARNA_LAMPU[w] });
      const im = new THREE.InstancedMesh(bentuk, bahan, titik.length);
      titik.forEach(([x, z], k) => {
        const ox = sumbu === 'x' ? -RW - 0.6 : RW + 0.6, oz = sumbu === 'x' ? RW + 0.6 : -RW - 0.6;
        im.setMatrixAt(k, m4.makeTranslation(x + ox, 3.4 - n * 0.36, z + oz));
        if (n === 0) tiangLampu.setMatrixAt(k * 2 + (sumbu === 'x' ? 0 : 1), m4.makeTranslation(x + ox, 1.8, z + oz));
      });
      bola[sumbu][w] = bahan;
      scene.add(im);
    });
  }
  scene.add(tiangLampu);
}

function buatMobil(warna) {
  const g = new THREE.Group();
  const cat = new THREE.MeshStandardMaterial({ color: warna, metalness: 0.5, roughness: 0.35 });
  const kaca = new THREE.MeshStandardMaterial({ color: 0x0c1016, metalness: 0.6, roughness: 0.1 });
  const badan = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.75, 4.3), cat);
  badan.position.y = 0.6;
  const kabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 2.2), kaca);
  kabin.position.set(0, 1.25, 0.2);
  const depan = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.15, 0.05),
    new THREE.MeshStandardMaterial({ emissive: 0xfff3d6, emissiveIntensity: 2 }));
  depan.position.set(0, 0.7, -2.16);
  const belakang = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.15, 0.05),
    new THREE.MeshStandardMaterial({ emissive: 0xff2010, emissiveIntensity: 2 }));
  belakang.position.set(0, 0.75, 2.16);
  g.add(badan, kabin, depan, belakang);
  scene.add(g);
  return g;
}

// Posisi dunia, kecepatan, dan kotak tabrakan mobil dari jaraknya di sepanjang jalan
function posisikan(c) {
  const x = c.sumbu === 'x' ? c.s : c.lat, z = c.sumbu === 'x' ? c.lat : c.s;
  c.vx = c.sumbu === 'x' ? c.v * c.arah : 0;
  c.vz = c.sumbu === 'z' ? c.v * c.arah : 0;
  c.mesh.position.set(x, 0, z);
  const px = c.sumbu === 'x' ? 2.15 : 0.9, pz = c.sumbu === 'x' ? 0.9 : 2.15;
  c.kotak = { x0: x - px, x1: x + px, z0: z - pz, z1: z + pz };
}

export function buatLaluLintas() {
  pasangLampuLaluLintas();
  const warna = [0xb8bcc2, 0x8b1e1e, 0x1e3a8b, 0x2b2b2b, 0xe8e8e8, 0x3aa0a0];
  for (let k = 0; k < 16; k++) {
    const sumbu = k % 2 ? 'x' : 'z', jalan = (k * 3) % (NB + 1), arah = k % 4 < 2 ? 1 : -1;
    const lat = sumbu === 'x' ? jalan * P - arah * 1.75 : jalan * P + arah * 1.75;
    const mesh = buatMobil(warna[k % warna.length]);
    mesh.rotation.y = sumbu === 'x' ? -arah * Math.PI / 2 : (arah > 0 ? Math.PI : 0);
    const c = { sumbu, jalan, arah, lat, s: (k * 53) % LUAS, v: 8, mesh };
    posisikan(c);
    mobil.push(c);
  }
}

export function langkahLaluLintas(dt, t, M) {
  for (const c of mobil) {
    let vMaks = 10;
    const lampu = nyala(t, c.sumbu);
    // Berhenti di garis putih bila lampu merah, atau kuning yang masih jauh
    for (let k = 1; k < NB; k++) {
      const d = (k * P - c.arah * (RW + 1.5) - c.s) * c.arah;
      if (d > 0 && d < 40 && (lampu === 'r' || (lampu === 'y' && d > 6))) {
        vMaks = Math.min(vMaks, Math.sqrt(6 * Math.max(0, d - 0.5)));
      }
    }
    // Menjaga jarak dengan mobil di depan dan dengan motor pemain
    for (const o of mobil) {
      if (o === c || o.sumbu !== c.sumbu || o.jalan !== c.jalan || o.arah !== c.arah) continue;
      const jarak = (o.s - c.s) * c.arah;
      if (jarak > 0 && jarak < 30) vMaks = Math.min(vMaks, Math.sqrt(8 * Math.max(0, jarak - 6.5)));
    }
    const ms = c.sumbu === 'x' ? M.x : M.z, mLat = c.sumbu === 'x' ? M.z : M.x;
    const jarakMotor = (ms - c.s) * c.arah;
    if (Math.abs(mLat - c.lat) < 1.6 && jarakMotor > 0 && jarakMotor < 25) {
      vMaks = Math.min(vMaks, Math.sqrt(10 * Math.max(0, jarakMotor - 4)));
    }
    c.v = c.v < vMaks ? Math.min(vMaks, c.v + 2.5 * dt) : Math.max(vMaks, c.v - 7 * dt);
    c.s += c.v * c.arah * dt;
    if (c.s > LUAS + 30) c.s -= LUAS + 60;
    if (c.s < -30) c.s += LUAS + 60;

    posisikan(c);
  }
  for (const sumbu of ['x', 'z']) {
    const aktif = nyala(t, sumbu);
    for (const w of ['r', 'y', 'g']) bola[sumbu][w].emissiveIntensity = w === aktif ? 3 : 0.05;
  }
}

// Menerobos lampu merah: masuk perempatan saat lampu sumbu kita merah
let diPerempatan = false;
export function terobosMerah(M, t) {
  const i = Math.round(M.x / P), j = Math.round(M.z / P);
  const dalam = i > 0 && i < NB && j > 0 && j < NB &&
    Math.abs(M.x - i * P) < RW && Math.abs(M.z - j * P) < RW;
  const baruMasuk = dalam && !diPerempatan;
  diPerempatan = dalam;
  if (!baruMasuk || M.u < 2) return false;
  const sumbu = Math.abs(Math.sin(M.psi)) > Math.abs(Math.cos(M.psi)) ? 'x' : 'z';
  return nyala(t, sumbu) === 'r';
}
