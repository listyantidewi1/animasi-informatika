import * as THREE from 'three';
import { scene } from './dunia.js';
import { toko, rumah } from './kota.js';
import { BARANG, guncangPaket } from './paket.js';
import { pesan } from './hud.js';

export const misi = { pesanan: null, uang: 0, bintang: [], antar: 0 };
const PELANGGAN = ['Bu Ani', 'Pak Hendra', 'Mbak Rina', 'Pak RT Joko', 'Mas Dimas', 'Bu Sumi', 'Oma Lina', 'Kak Tari'];
const pilihAcak = (daftar) => daftar[Math.floor(Math.random() * daftar.length)];

// Penanda tujuan: cincin di jalan dan sinar yang terlihat dari jauh
const penanda = new THREE.Group();
const cincin = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.7, 48),
  new THREE.MeshBasicMaterial({ color: 0xff9a2a, side: THREE.DoubleSide }));
cincin.rotation.x = -Math.PI / 2;
cincin.position.y = 0.06;
const sinar = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 2.4, 30, 24, 1, true),
  new THREE.MeshBasicMaterial({
    color: 0xff9a2a, transparent: true, opacity: 0.18, side: THREE.DoubleSide,
    depthWrite: false, blending: THREE.AdditiveBlending,
  }));
sinar.position.y = 15;
penanda.add(cincin, sinar);
penanda.visible = false;
scene.add(penanda);

function taruhPenanda(titik, warna) {
  penanda.position.set(titik[0], 0, titik[1]);
  cincin.material.color.setHex(warna);
  sinar.material.color.setHex(warna);
  penanda.visible = true;
}

// Pesanan baru: barang dari toko yang sesuai, diantar ke rumah yang cukup jauh
export function pesananBaru() {
  const barang = pilihAcak(BARANG);
  const dari = toko.find((t) => t.nama === barang.toko);
  let ke = pilihAcak(rumah);
  while (Math.hypot(ke.titik[0] - dari.titik[0], ke.titik[1] - dari.titik[1]) < 90) ke = pilihAcak(rumah);
  misi.pesanan = { barang, dari, ke, pelanggan: pilihAcak(PELANGGAN), dimuat: false, kondisi: 100, waktu: 0, batas: 0 };
  misi.pesanan.tujuan = dari.titik;
  taruhPenanda(dari.titik, 0xff9a2a);
}

export function langkahMisi(M, dt) {
  const p = misi.pesanan;
  if (!p) return;
  p.waktu += dt;
  if (p.dimuat) p.guncang = guncangPaket(p, M, dt);
  p.jarak = Math.hypot(M.x - p.tujuan[0], M.z - p.tujuan[1]);
  if (p.jarak > 3 || Math.hypot(M.u, M.v) > 1) return;
  if (!p.dimuat) {
    p.dimuat = true;
    p.waktu = 0;
    p.batas = Math.round((Math.hypot(p.ke.titik[0] - M.x, p.ke.titik[1] - M.z) * 1.4) / 7 + 15);
    p.tujuan = p.ke.titik;
    taruhPenanda(p.ke.titik, 0x5ad0ff);
    pesan(`${p.barang.nama} diambil. Antar ke Rumah ${p.pelanggan}!`);
  } else {
    selesaikan(p);
  }
}

// Bintang turun karena paket rusak atau terlambat; bayaran ikut kondisi paket
function selesaikan(p) {
  const telat = Math.max(0, p.waktu - p.batas);
  const bintang = Math.max(1, Math.min(5, Math.round(5 - (100 - p.kondisi) / 20 - telat / 15)));
  const tip = bintang === 5 ? 3000 : 0;
  const bayar = Math.round((p.barang.bayar * p.kondisi) / 100 / 500) * 500 + tip;
  misi.uang += bayar;
  misi.bintang.push(bintang);
  misi.antar += 1;
  misi.pesanan = null;
  penanda.visible = false;
  pesan(`${'★'.repeat(bintang)}  +Rp${bayar.toLocaleString('id-ID')}`);
  setTimeout(pesananBaru, 2500);
}

// Benturan di atas 5,2 m/s (±19 km/j) membuat motor jatuh; paket rusak sebanding dv²
export function benturan(M, dv) {
  if (dv > 5.2) {
    M.jatuh = 1.8 + 0.12 * dv;
    M.phi = 0.1;
    pesan('Tabrakan!');
  }
  const p = misi.pesanan;
  if (p && p.dimuat) p.kondisi = Math.max(0, p.kondisi - Math.min(60, (dv > 5.2 ? 1.2 : 0.9) * dv * dv));
}

export function denda(jumlah) {
  misi.uang -= jumlah;
  pesan(`Menerobos lampu merah! Denda Rp${jumlah.toLocaleString('id-ID')}`);
}
