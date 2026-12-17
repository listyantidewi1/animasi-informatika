const ambil = (id) => document.getElementById(id);
const kecepatan = ambil('kecepatan'), uang = ambil('uang'), kartu = ambil('pesanan');
const isi = ambil('isi'), panah = ambil('panah'), kotakPesan = ambil('pesan');
let sisaPesan = 0;

export function pesan(teks) {
  kotakPesan.textContent = teks;
  sisaPesan = 3;
}

export function perbaruiHud(M, misi, dt) {
  kecepatan.textContent = `${Math.round(Math.abs(M.u) * 3.6)} km/j`;
  uang.textContent = `Rp${misi.uang.toLocaleString('id-ID')}`;
  const p = misi.pesanan;
  if (p) {
    if (p.dimuat) {
      const sisa = Math.max(0, Math.ceil(p.batas - p.waktu));
      kartu.innerHTML = `<b>ANTAR</b> ${p.barang.nama}<br>Rumah ${p.pelanggan}, ${p.ke.nama}<br>${Math.round(p.jarak)} m · sisa ${sisa} detik`;
    } else {
      kartu.innerHTML = `<b>AMBIL</b> ${p.barang.nama}<br>${p.dari.nama}, ${p.dari.jalan}<br>${Math.round(p.jarak)} m`;
    }
    isi.style.width = `${p.kondisi}%`;
    isi.style.background = p.kondisi > 60 ? '#6ee07a' : p.kondisi > 30 ? '#ffc23a' : '#ff5a4a';
    // Panah penunjuk: arah tujuan dilihat dari arah hadap motor
    const dx = p.tujuan[0] - M.x, dz = p.tujuan[1] - M.z;
    const kanan = dx * Math.cos(M.psi) - dz * Math.sin(M.psi);
    const depan = -dx * Math.sin(M.psi) - dz * Math.cos(M.psi);
    panah.style.transform = `translateX(-50%) rotate(${Math.atan2(kanan, depan)}rad)`;
  }
  sisaPesan -= dt;
  kotakPesan.style.opacity = sisaPesan > 0 ? 1 : 0;
}
